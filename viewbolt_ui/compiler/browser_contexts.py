"""File read discovery and synchronous context-manager lowering for Transcrypt."""
import ast
import uuid

_READS = {"read_text", "read_bytes", "read_json", "read_csv", "open"}


class _Bound(ast.NodeVisitor):
    """Find local bindings without confusing a helper's parameters with its caller."""
    def __init__(self):
        self.names = set()

    def visit_Name(self, node):
        if isinstance(node.ctx, (ast.Store, ast.Del)):
            self.names.add(node.id)

    def visit_arg(self, node):
        self.names.add(node.arg)

    def visit_FunctionDef(self, node):
        self.names.add(node.name)

    visit_AsyncFunctionDef = visit_ClassDef = visit_FunctionDef

    def visit_Lambda(self, node):
        pass

    def visit_alias(self, node):
        self.names.add(node.asname or node.name.split(".")[0])

    def visit_ExceptHandler(self, node):
        if node.name:
            self.names.add(node.name)
        self.generic_visit(node)


class FileReads(ast.NodeVisitor):
    """Tag calls for the existing async fixed point, including local-module exports."""
    def __init__(self, body):
        self.aliases = set()
        self.builtin_open = True
        bound = _Bound()
        for stmt in body:
            bound.visit(stmt)
            if isinstance(stmt, ast.Import):
                self.aliases.update(a.asname or a.name for a in stmt.names
                                    if a.name in {"viewbolt", "streamlit"})
            elif (isinstance(stmt, ast.Assign) and isinstance(stmt.value, ast.Name)
                  and stmt.value.id == "__viewbolt_adapter"):
                self.aliases.update(t.id for t in stmt.targets if isinstance(t, ast.Name))
        self.builtin_open = "open" not in bound.names

    def visit_FunctionDef(self, node):
        local = _Bound()
        local.visit(node.args)
        for stmt in node.body:
            local.visit(stmt)
        old = self.aliases, self.builtin_open
        self.aliases = self.aliases - local.names
        self.builtin_open = self.builtin_open and "open" not in local.names
        for stmt in node.body:
            self.visit(stmt)
        self.aliases, self.builtin_open = old

    visit_AsyncFunctionDef = visit_FunctionDef

    def visit_Lambda(self, node):
        # Lambdas cannot be converted to async def by RequestsTransformer.
        pass

    def visit_Call(self, node):
        fn = node.func
        if isinstance(fn, ast.Name) and fn.id == "open" and self.builtin_open:
            # Never resolve Python open() to the browser's window.open().
            node._sx_file = True
            node._sx_open = True
        elif (isinstance(fn, ast.Attribute) and fn.attr in _READS
              and isinstance(fn.value, ast.Attribute) and fn.value.attr == "files"):
            base = fn.value.value
            node._sx_file = (
                isinstance(base, ast.Name) and base.id in self.aliases
                or isinstance(base, ast.Call) and isinstance(base.func, ast.Name)
                and base.func.id == "_viewbolt_current_adapter"
            )
        self.generic_visit(node)


def mark_file_reads(body):
    finder = FileReads(body)
    for stmt in body:
        finder.visit(stmt)


def bind_open(call):
    if getattr(call, "_sx_open", False):
        # Modules and the entry runner share the same live adapter.
        call.func = ast.parse(
            """__pragma__('js', '{}', '(globalThis.__viewbolt_adapter.files)').open""",
            mode="eval"
        ).body


class ExplicitFileReads(ast.NodeTransformer):
    """Already-async helpers still need file binding, but never await twice."""
    def visit_Await(self, node):
        if isinstance(node.value, ast.Call):
            bind_open(node.value)
        return node

    def visit_Call(self, node):
        node = self.generic_visit(node)
        if getattr(node, "_sx_file", False):
            bind_open(node)
            return ast.copy_location(ast.Await(value=node), node)
        return node

    def visit_FunctionDef(self, node):
        return node


class BrowserContexts(ast.NodeTransformer):
    """Keep cleanup in finally even for a return, break, or continue."""

    def visit_With(self, node):
        node = self.generic_visit(node)
        if any(isinstance(item.context_expr, ast.Call)
               and isinstance(item.context_expr.func, ast.Name)
               and item.context_expr.func.id == "__pragma__" for item in node.items):
            return node
        body = node.body
        for item in reversed(node.items):
            tag = "_sx_context_" + uuid.uuid4().hex
            # Transcrypt maps JS Error instances to object. Catch both Python
            # exceptions and JS errors. The available JS stack is a traceback proxy.
            setup = ast.parse(f"""
{tag} = None
{tag}_exit = {tag}.__exit__
{tag}_entered = {tag}.__enter__()
{tag}_clean = True
try:
    pass
except (BaseException, object) as {tag}_error:
    {tag}_clean = False
    if not {tag}_exit(type({tag}_error), {tag}_error,
                       {tag}_error.stack if hasattr({tag}_error, 'stack') else None):
        raise
finally:
    if {tag}_clean:
        {tag}_exit(None, None, None)
""").body
            setup[0].value = item.context_expr
            if item.optional_vars is not None:
                body = [ast.Assign(targets=[item.optional_vars],
                                   value=ast.Name(id=tag + "_entered", ctx=ast.Load())), *body]
            setup[-1].body = body
            body = [ast.copy_location(stmt, node) for stmt in setup]
        return body
