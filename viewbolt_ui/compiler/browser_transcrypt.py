from .hybrid.router import transform_hybrid_imports
from .hybrid.bridge import generate_bridge_source
from .unpacking_transformer import transform_unpacking
from .browser_contexts import BrowserContexts, ExplicitFileReads, bind_open, mark_file_reads
from .async_comprehensions import transform_async_comprehensions
from .exception_transformer import transform_exception_operations
from .legacy_imports import normalize_legacy_imports
from .library_transformer import transform_library_imports
from .library_validation import validate_application_libraries
from .module_dependencies import validate_module_dependencies
from .async_imports import imported_async_classes
from .async_imports import (
    imported_async_bindings,
    request_aliases,
    discover_async_exports
)
from .module_imports import normalize_module_imports
from .build_cache import python_files
from .page_discovery import page_details
import time
from .build_cache import (
    build_fingerprint,
    restore_build,
    save_build
)

import ast
import subprocess
import sys
import tempfile
import shutil
import uuid
from pathlib import Path




def expand_page_files(source, base_dir, active=None, locations=None):
    base_dir = Path(base_dir).resolve()
    active = set() if active is None else active

    tree = ast.parse(source)
    functions = []

    aliases = {"streamlit", "viewbolt", "st"}

    for node in tree.body:
        if isinstance(node, ast.Import):
            for alias in node.names:
                if alias.name in ("streamlit", "viewbolt"):
                    aliases.add(alias.asname or alias.name)

    for node in list(ast.walk(tree)):
        if not isinstance(node, ast.Call):
            continue

        if not isinstance(node.func, ast.Attribute):
            continue

        if node.func.attr != "Page":
            continue

        if not isinstance(node.func.value, ast.Name):
            continue

        if node.func.value.id not in aliases:
            continue

        if not node.args:
            continue

        first = node.args[0]

        if not isinstance(first, ast.Constant):
            continue

        if not isinstance(first.value, str):
            continue

        page_path = (base_dir / first.value).resolve()

        if not page_path.is_relative_to(base_dir):
            raise ValueError("Page must be inside application directory")

        if page_path.suffix != ".py" or not page_path.is_file():
            raise ValueError(f"Invalid page file: {first.value}")

        if page_path in active:
            raise ValueError(f"Circular page reference: {first.value}")

        page_text = page_path.read_text(encoding="utf-8")
        page_source = expand_page_files(
            locations.mark(page_text, page_path) if locations else page_text,
            base_dir, active | {page_path}, locations
        )

        page_tree = ast.parse(prepare_source(page_source))

        runner = next(
            n for n in page_tree.body
            if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef))
            and n.name == "runApp"
        )

        function_name = f"_viewbolt_page_{uuid.uuid4().hex}"

        runner.name = function_name

        functions.extend(
            n for n in page_tree.body if n is not runner
        )

        functions.append(runner)

        node.keywords.append(ast.keyword(
            arg="_viewbolt_source",
            value=ast.Constant(first.value)
        ))

        node.args[0] = ast.Name(
            id=function_name,
            ctx=ast.Load()
        )

        if not any(k.arg == "title" for k in node.keywords):
            node.keywords.append(ast.keyword(
                arg="title",
                value=ast.Constant(
                    page_details(page_path)[1]
                )
            ))

        if not any(k.arg == "url_path" for k in node.keywords):
            node.keywords.append(ast.keyword(
                arg="url_path",
                value=ast.Constant(page_details(page_path)[2])
            ))

    tree.body = functions + tree.body

    ast.fix_missing_locations(tree)

    return ast.unparse(tree)



class SessionStateTransformer(ast.NodeTransformer):

    def is_session_state(self, node):
        return (
            isinstance(node, ast.Attribute)
            and node.attr == "session_state"
        )

    def visit_Attribute(self, node):
        node = self.generic_visit(node)

        if self.is_session_state(node.value):
            methods = {
                "get", "keys", "values", "items",
                "update", "clear", "pop", "setdefault"
            }

            if node.attr not in methods:
                return ast.copy_location(
                    ast.Subscript(
                        value=node.value,
                        slice=ast.Constant(node.attr),
                        ctx=node.ctx
                    ),
                    node
                )

        return node

    def visit_Delete(self, node):
        result = []

        for target in node.targets:
            target = self.visit(target)

            if (
                isinstance(target, ast.Subscript)
                and self.is_session_state(target.value)
            ):
                result.append(ast.Expr(
                    value=ast.Call(
                        func=ast.Attribute(
                            value=target.value,
                            attr="pop",
                            ctx=ast.Load()
                        ),
                        args=[target.slice, ast.Constant(None)],
                        keywords=[]
                    )
                ))
            else:
                result.append(ast.Delete(targets=[target]))

        return result


class RequestsTransformer(ast.NodeTransformer):

    METHODS = {
        "get", "post", "put", "patch",
        "delete", "head", "options", "request", "get_many", "request_many",
        "query", "stream"
    }

    def __init__(self, aliases):
        self.aliases = aliases
        self.http_sessions = set()
        self.http_responses = set()
        self.async_functions = set()
        self.async_modules = {}
        self.imported_classes = {}
        self.async_methods = set()
        self.classes = {}
        self.objects = {}
        self.local_objects = None
        self.current_class = None
        self.changed = False

    def is_session_constructor(self, node):
        return (
            isinstance(node, ast.Call)
            and isinstance(node.func, ast.Attribute)
            and node.func.attr in {"Session", "session", "Client", "AsyncClient"}
            and isinstance(node.func.value, ast.Name)
            and node.func.value.id in self.aliases
        )

    def discover_sessions(self, statements):
        nodes = [
            child
            for statement in statements
            for child in ast.walk(statement)
        ]

        while True:
            previous = set(self.http_sessions)

            for node in nodes:

                if isinstance(node, (ast.With, ast.AsyncWith)):
                    for item in node.items:
                        if (
                            item.optional_vars is not None
                            and (
                                self.is_session_constructor(
                                    item.context_expr
                                )
                                or ast.unparse(item.context_expr)
                                in self.http_sessions
                            )
                        ):
                            self.http_sessions.add(
                                ast.unparse(item.optional_vars)
                            )

                if isinstance(node, ast.Assign):
                    value = node.value
                    targets = node.targets
                elif isinstance(node, ast.AnnAssign):
                    value = node.value
                    targets = [node.target]
                else:
                    continue

                if self.is_session_constructor(value) or (
                    value is not None
                    and ast.unparse(value) in self.http_sessions
                ):
                    for target in targets:
                        self.http_sessions.add(
                            ast.unparse(target)
                        )

            if previous == self.http_sessions:
                break

        for node in nodes:
            if isinstance(node, (ast.Assign, ast.AnnAssign)):
                expr = node.value
                targets = node.targets if isinstance(node, ast.Assign) else [node.target]
            elif isinstance(node, ast.withitem) and node.optional_vars is not None:
                expr, targets = node.context_expr, [node.optional_vars]
            else:
                continue
            if isinstance(expr, ast.Await):
                expr = expr.value
            if not (isinstance(expr, ast.Call) and isinstance(expr.func, ast.Attribute)):
                continue
            owner = expr.func.value
            if (expr.func.attr in self.METHODS | {"send"}
                    and (ast.unparse(owner) in self.aliases | self.http_sessions
                         or self.is_session_constructor(owner))):
                self.http_responses.update(ast.unparse(t) for t in targets)

    def is_async_call(self, node):

        if not isinstance(node, ast.Call):
            return False

        if getattr(node, "_sx_file", False):
            return True

        if isinstance(node.func, ast.Name):
            return node.func.id in self.async_functions

        if not isinstance(node.func, ast.Attribute):
            return False

        receiver = node.func.value
        method = node.func.attr

        if method in {"read", "aread", "aclose"} and ast.unparse(receiver) in self.http_responses:
            return True

        if method in self.METHODS or method in {"send", "aclose"}:
            if (
                ast.unparse(receiver) in self.http_sessions
                or self.is_session_constructor(receiver)
            ):
                return True


        try:
            module_name = ast.unparse(receiver)
        except Exception:
            module_name = ""

        if method in self.async_modules.get(
            module_name, set()
        ):
            return True

        if isinstance(receiver, ast.Name):

            name = receiver.id

            if name in self.aliases:
                return method in self.METHODS

            if name == "self":
                return (
                    self.current_class, method
                ) in self.async_methods

            if (
                self.local_objects is not None
                and name in self.local_objects
            ):
                class_name = self.local_objects[name]
            else:
                class_name = self.objects.get(name)

            return (
                class_name, method
            ) in self.async_methods

        if isinstance(receiver, ast.Call):
            return (
                ast.unparse(receiver.func), method
            ) in self.async_methods

        return False


    def is_stream_loop(self, node):

        return (
            isinstance(node, ast.For)
            and isinstance(node.iter, ast.Call)
            and isinstance(node.iter.func, ast.Attribute)
            and node.iter.func.attr in {
                "iter_content", "iter_lines", "iter_text", "iter_bytes", "iter_raw",
                "aiter_lines", "aiter_bytes", "aiter_text", "aiter_raw"
            }
        )

    def visit_For(self, node):

        if not self.is_stream_loop(node):
            return self.generic_visit(node)

        self.changed = True

        suffix = uuid.uuid4().hex

        iterator = "_sx_iterator_" + suffix
        result = "_sx_result_" + suffix
        exhausted = "_sx_exhausted_" + suffix

        loop_body = self.visit_statements(node.body)

        else_body = self.visit_statements(node.orelse)

        template = ast.parse(
            f"""
{iterator} = None
{exhausted} = False

try:
    while True:
        {result} = await {iterator}.advance()

        if {result}.done:
            {exhausted} = True
            break

        pass
finally:
    await {iterator}.finish()
"""
        ).body

        template[0].value = self.visit(node.iter)

        while_node = template[2].body[0]

        assignment = ast.Assign(
            targets=[node.target],
            value=ast.Attribute(
                value=ast.Name(
                    id=result,
                    ctx=ast.Load()
                ),
                attr="value",
                ctx=ast.Load()
            )
        )

        while_node.body = (
            while_node.body[:-1]
            + [assignment]
            + loop_body
        )

        if else_body:
            template.append(
                ast.If(
                    test=ast.Name(
                        id=exhausted,
                        ctx=ast.Load()
                    ),
                    body=else_body,
                    orelse=[]
                )
            )

        self.changed = True

        return template


    def visit_statements(self, statements):

        result = []

        for statement in statements:

            transformed = self.visit(statement)

            if isinstance(transformed, list):
                result.extend(transformed)
            elif transformed is not None:
                result.append(transformed)

        return result

    def resolve_local_objects(self, function):

        candidates = {}

        arguments = (
            function.args.posonlyargs
            + function.args.args
            + function.args.kwonlyargs
        )

        for argument in arguments:
            candidates[argument.arg] = {None}

        if function.args.vararg:
            candidates[function.args.vararg.arg] = {None}

        if function.args.kwarg:
            candidates[function.args.kwarg.arg] = {None}

        assignments = []

        def collect(node):

            if isinstance(node, (
                ast.FunctionDef,
                ast.AsyncFunctionDef,
                ast.ClassDef,
                ast.Lambda
            )):
                return

            if isinstance(node, ast.Assign):
                assignments.append((node.targets, node.value))

            elif isinstance(node, ast.AnnAssign):
                assignments.append(([node.target], node.value))

            for child in ast.iter_child_nodes(node):
                collect(child)

        for statement in function.body:
            collect(statement)

        for targets, value in assignments:
            for target in targets:
                if isinstance(target, ast.Name):
                    candidates.setdefault(target.id, set())

        while True:
            previous = {
                name: set(values)
                for name, values in candidates.items()
            }

            for targets, value in assignments:

                classes = set()

                if isinstance(value, ast.Call):
                    name = ast.unparse(value.func)

                    if (
                        name in self.classes
                        or name in self.imported_classes
                    ):
                        classes.add(name)
                    else:
                        classes.add(None)

                elif isinstance(value, ast.Name):
                    if value.id in candidates:
                        classes.update(candidates[value.id])
                    else:
                        classes.add(self.objects.get(value.id))

                else:
                    classes.add(None)

                for target in targets:
                    if isinstance(target, ast.Name):
                        candidates[target.id].update(classes)

            if previous == candidates:
                break

        return {
            name: next(iter(values))
            if len(values) == 1 else None
            for name, values in candidates.items()
        }

    def contains_async(self, function):

        def scan(node):
            if isinstance(node, (
                ast.FunctionDef,
                ast.AsyncFunctionDef,
                ast.ClassDef,
                ast.Lambda
            )):
                return False

            if (
                isinstance(node, ast.Await)
                or self.is_async_call(node)
                or self.is_stream_loop(node)
            ):
                return True

            return any(
                scan(child)
                for child in ast.iter_child_nodes(node)
            )

        previous_objects = self.local_objects
        self.local_objects = self.resolve_local_objects(function)

        try:
            return any(
                scan(statement)
                for statement in function.body
            )
        finally:
            self.local_objects = previous_objects

    def discover(self, statements):

        mark_file_reads(statements)
        self.discover_sessions(statements)


        self.classes = {
            node.name: node
            for node in statements
            if isinstance(node, ast.ClassDef)
        }

        for class_name, methods in self.imported_classes.items():
            for method in methods:
                self.async_methods.add(
                    (class_name, method)
                )

        nodes = [
            child
            for statement in statements
            for child in ast.walk(statement)
        ]

        candidates = {}

        while True:
            previous = {
                name: set(classes)
                for name, classes in candidates.items()
            }

            for node in nodes:

                if isinstance(node, ast.Assign):
                    value = node.value
                    targets = node.targets

                elif isinstance(node, ast.AnnAssign):
                    value = node.value
                    targets = [node.target]

                else:
                    continue

                classes = set()

                if isinstance(value, ast.Call):
                    class_name = ast.unparse(value.func)

                    if (
                        class_name in self.classes
                        or class_name in self.imported_classes
                    ):
                        classes.add(class_name)

                elif isinstance(value, ast.Name):
                    classes.update(
                        candidates.get(value.id, set())
                    )

                if not classes:
                    continue

                for target in targets:
                    if isinstance(target, ast.Name):
                        candidates.setdefault(
                            target.id, set()
                        ).update(classes)

            if previous == candidates:
                break

        self.objects = {
            name: next(iter(classes))
            for name, classes in candidates.items()
            if len(classes) == 1
        }

        functions = []

        def collect_functions(nodes):
            for node in nodes:
                if isinstance(node, ast.ClassDef):
                    continue

                if isinstance(node, ast.FunctionDef):
                    functions.append(node)

                if isinstance(node, ast.AsyncFunctionDef):
                    continue

                collect_functions(
                    list(ast.iter_child_nodes(node))
                )

        collect_functions(statements)

        while True:

            previous = (
                set(self.async_functions),
                set(self.async_methods)
            )

            for class_name, cls in self.classes.items():

                self.current_class = class_name

                for method in cls.body:

                    if not isinstance(method, ast.FunctionDef):
                        continue

                    if self.contains_async(method):

                        if method.name.startswith("__"):
                            raise ValueError(
                                "HTTP requests inside special methods "
                                "are not supported: " + method.name
                            )

                        self.async_methods.add(
                            (class_name, method.name)
                        )

            self.current_class = None

            for function in functions:

                if self.contains_async(function):
                    self.async_functions.add(function.name)

            if previous == (
                self.async_functions,
                self.async_methods
            ):
                break

    def visit_FunctionDef(self, node):

        previous_objects = self.local_objects
        self.local_objects = self.resolve_local_objects(node)

        try:
            return self.convert_function(node)
        finally:
            self.local_objects = previous_objects

    def convert_function(self, node):

        if self.current_class is not None:

            should_convert = (
                self.current_class, node.name
            ) in self.async_methods

        else:

            should_convert = (
                node.name in self.async_functions
            )

        if not should_convert:
            previous = self.changed

            node.body = self.visit_statements(node.body)

            self.changed = previous

            return node

        previous = self.changed
        self.changed = False

        node.body = self.visit_statements(node.body)

        result = ast.AsyncFunctionDef(
            **{
                field: getattr(node, field)
                for field in node._fields
            }
        )

        self.changed = previous

        return ast.copy_location(result, node)

    def visit_ClassDef(self, node):

        previous = self.current_class
        self.current_class = node.name

        node.body = [
            self.visit(statement)
            if isinstance(statement, (ast.FunctionDef, ast.AsyncFunctionDef))
            else statement
            for statement in node.body
        ]

        self.current_class = previous

        return node

    def visit_AsyncFunctionDef(self, node):
        # Explicit async code owns its awaits. Only lower HTTP iterator/context
        # syntax that Transcrypt cannot directly execute on the browser facade.
        node = ExplicitFileReads().visit(node)
        if not self.aliases:
            return node
        owner = self

        class AsyncHTTP(ast.NodeTransformer):
            def visit_AsyncFor(self, loop):
                if (isinstance(loop.iter, ast.Call) and isinstance(loop.iter.func, ast.Attribute)
                        and loop.iter.func.attr in {"aiter_bytes", "aiter_text", "aiter_lines", "aiter_raw"}):
                    loop = ast.copy_location(ast.For(target=loop.target, iter=loop.iter, body=loop.body,
                                                      orelse=loop.orelse, type_comment=None), loop)
                    return owner.visit_For(loop)
                return self.generic_visit(loop)

            def visit_AsyncWith(self, stmt):
                if not all(isinstance(i.context_expr, ast.Call)
                           and isinstance(i.context_expr.func, ast.Attribute)
                           and i.context_expr.func.attr in {"AsyncClient", "stream"}
                           and ast.unparse(i.context_expr.func.value) in owner.aliases | owner.http_sessions
                           for i in stmt.items):
                    return self.generic_visit(stmt)
                stmt = self.generic_visit(stmt)
                body = stmt.body
                for item in reversed(stmt.items):
                    target = "_sx_async_context_" + uuid.uuid4().hex
                    setup = ast.parse(f"""
{target} = None
{target}_entered = await {target}.__aenter__()
try:
    pass
finally:
    await {target}.__aexit__(None, None, None)
""").body
                    value = item.context_expr
                    if value.func.attr == "stream":
                        value = ast.Await(value=value)
                    setup[0].value = value
                    if item.optional_vars is not None:
                        body = [ast.Assign(targets=[item.optional_vars],
                                           value=ast.Name(id=target + "_entered", ctx=ast.Load())), *body]
                    setup[-1].body = body
                    body = [ast.copy_location(n, stmt) for n in setup]
                return body

        previous = self.changed
        try:
            return AsyncHTTP().visit(node)
        finally:
            self.changed = previous

    def visit_Lambda(self, node):
        return node

    def visit_Await(self, node):
        self.changed = True
        if isinstance(node.value, ast.Call):
            bind_open(node.value)
        return node

    def visit_Call(self, node):

        node = self.generic_visit(node)

        if self.is_async_call(node):
            bind_open(node)

            self.changed = True

            return ast.copy_location(
                ast.Await(value=node),
                node
            )

        return node


class NavigationTransformer(ast.NodeTransformer):

    @staticmethod
    def collect_assignments(statements):
        assignments = []

        def scan(node):
            if isinstance(node, (
                ast.FunctionDef,
                ast.AsyncFunctionDef,
                ast.ClassDef,
                ast.Lambda
            )):
                return

            if isinstance(node, ast.Assign):
                assignments.append(node)

            for child in ast.iter_child_nodes(node):
                scan(child)

        for statement in statements:
            scan(statement)

        return assignments

    def __init__(self, statements):
        self.aliases = set()
        self.navigation_objects = set()
        self.changed = False

        for node in self.collect_assignments(statements):
            if isinstance(node, ast.Assign):
                if (
                    isinstance(node.value, ast.Name)
                    and node.value.id == "__viewbolt_adapter"
                ):
                    for target in node.targets:
                        if isinstance(target, ast.Name):
                            self.aliases.add(target.id)

        for node in self.collect_assignments(statements):
            if isinstance(node, ast.Assign):
                if self.is_navigation(node.value):
                    for target in node.targets:
                        if isinstance(target, ast.Name):
                            self.navigation_objects.add(target.id)

    def is_navigation(self, node):
        return (
            isinstance(node, ast.Call)
            and isinstance(node.func, ast.Attribute)
            and node.func.attr == "navigation"
            and isinstance(node.func.value, ast.Name)
            and node.func.value.id in self.aliases
        )

    def visit_FunctionDef(self, node):
        return node

    def visit_AsyncFunctionDef(self, node):
        return node

    def visit_ClassDef(self, node):
        return node

    def visit_Lambda(self, node):
        return node

    def visit_Await(self, node):
        return node

    def visit_Call(self, node):

        node = self.generic_visit(node)

        if not isinstance(node.func, ast.Attribute):
            return node

        if node.func.attr != "run":
            return node

        receiver = node.func.value

        if (
            isinstance(receiver, ast.Name)
            and receiver.id in self.navigation_objects
        ) or self.is_navigation(receiver):

            self.changed = True

            return ast.copy_location(
                ast.Await(value=node),
                node
            )

        return node


class AsyncArgumentNormalizer(ast.NodeTransformer):

    def __init__(self):
        self.counter = 0

    def normalize_body(self, body):

        result = []

        for statement in body:

            statement = self.visit(statement)

            class ChainedAwaitFinder(ast.NodeTransformer):

                # Never hoist a read from a branch which might be skipped.
                def visit_IfExp(self, node):
                    node.test = self.visit(node.test)
                    return node

                def visit_BoolOp(self, node):
                    node.values[0] = self.visit(node.values[0])
                    return node

                def visit_Call(self, node):
                    node = self.generic_visit(node)
                    if not isinstance(node.func, ast.Attribute):
                        return node
                    # Nested methods also create synchronous wrappers.
                    for i, arg in enumerate(node.args):
                        if isinstance(arg, ast.Await):
                            name = "_sx_file_arg_" + uuid.uuid4().hex
                            result.append(ast.Assign(
                                targets=[ast.Name(id=name, ctx=ast.Store())], value=arg))
                            node.args[i] = ast.Name(id=name, ctx=ast.Load())
                    return node

                def visit_Attribute(self, node):
                    node = self.generic_visit(node)

                    if any(isinstance(n, ast.Await) for n in ast.walk(node.value)):
                        name = "_viewbolt_chain_" + uuid.uuid4().hex

                        result.append(ast.Assign(
                            targets=[
                                ast.Name(id=name, ctx=ast.Store())
                            ],
                            value=node.value
                        ))

                        node.value = ast.Name(
                            id=name,
                            ctx=ast.Load()
                        )

                    return node

            if isinstance(statement, (ast.Return, ast.Assign, ast.Expr)):
                statement = ChainedAwaitFinder().visit(statement)

            if isinstance(statement, (ast.Expr, ast.Assign, ast.Return)):
                call = statement.value
                if isinstance(call, ast.Await):
                    call = call.value
                if not isinstance(call, ast.Call):
                    result.append(statement)
                    continue

                for index, arg in enumerate(call.args):

                    # Transcrypt wraps method calls in a synchronous JS function.
                    # Evaluate nested reads such as write(len(await read_bytes(f)))
                    # in the surrounding async scope before entering that wrapper.
                    if (not isinstance(arg, ast.Starred)
                            and any(isinstance(n, ast.Await) for n in ast.walk(arg))):

                        self.counter += 1
                        name = "_viewbolt_async_" + uuid.uuid4().hex

                        result.append(
                            ast.Assign(
                                targets=[
                                    ast.Name(
                                        id=name,
                                        ctx=ast.Store()
                                    )
                                ],
                                value=arg
                            )
                        )

                        call.args[index] = ast.Name(
                            id=name,
                            ctx=ast.Load()
                        )

                for keyword in call.keywords:

                    if any(isinstance(n, ast.Await) for n in ast.walk(keyword.value)):

                        self.counter += 1
                        name = "_viewbolt_async_" + uuid.uuid4().hex

                        result.append(
                            ast.Assign(
                                targets=[
                                    ast.Name(
                                        id=name,
                                        ctx=ast.Store()
                                    )
                                ],
                                value=keyword.value
                            )
                        )

                        keyword.value = ast.Name(
                            id=name,
                            ctx=ast.Load()
                        )

            result.append(statement)

        return result

    def generic_visit(self, node):

        for field, value in ast.iter_fields(node):

            if isinstance(value, list):

                if value and all(
                    isinstance(item, ast.stmt)
                    for item in value
                ):
                    setattr(
                        node,
                        field,
                        self.normalize_body(value)
                    )

                else:
                    setattr(
                        node,
                        field,
                        [
                            self.visit(item)
                            if isinstance(item, ast.AST)
                            else item
                            for item in value
                        ]
                    )

            elif isinstance(value, ast.AST):

                setattr(
                    node,
                    field,
                    self.visit(value)
                )

        return node




def prepare_module_http(source, async_exports):
    source = normalize_legacy_imports(source)
    tree = ast.parse(source)

    aliases = request_aliases(tree)

    functions, modules = imported_async_bindings(
        tree, async_exports
    )

    transformer = RequestsTransformer(aliases)
    transformer.async_functions.update(functions)
    transformer.async_modules = modules

    transformer.imported_classes = imported_async_classes(
        tree, async_exports
    )

    transformer.discover(tree.body)

    body = []

    for node in tree.body:
        if isinstance(node, ast.Import):
            remaining = []

            for alias in node.names:
                if alias.name in {"requests", "httpx2"}:
                    name = alias.asname or alias.name

                    body.extend(ast.parse(
                        f"{name} = _viewbolt_http_bridge({alias.name!r})"
                    ).body)
                else:
                    remaining.append(alias)

            if remaining:
                body.append(ast.Import(names=remaining))
        else:
            body.append(node)

    tree.body = transformer.visit_statements(body)


    if aliases:
        getter = ast.parse(
            "def _viewbolt_http_bridge(kind):\n"
            "    __pragma__('js', '{}', "
            "'var bridge = globalThis[\"__viewbolt_\" + arguments[0]]; bridge.configureExceptions(Exception, __class__); bridge.configurePythonTypes(dict); return bridge;')"
        ).body[0]

        index = 0

        if (
            tree.body
            and isinstance(tree.body[0], ast.Expr)
            and isinstance(tree.body[0].value, ast.Constant)
            and isinstance(tree.body[0].value.value, str)
        ):
            index = 1

        while (
            index < len(tree.body)
            and isinstance(tree.body[index], ast.ImportFrom)
            and tree.body[index].module == "__future__"
        ):
            index += 1

        tree.body.insert(index, getter)

    tree = BrowserContexts().visit(tree)
    tree = transform_unpacking(tree)
    tree = transform_async_comprehensions(tree)
    tree = AsyncArgumentNormalizer().visit(tree)
    ast.fix_missing_locations(tree)

    return ast.unparse(tree) + "\n"


def prepare_imported_module(source):
    source = normalize_legacy_imports(source)
    source = transform_library_imports(source)
    tree = ast.parse(source)

    tree = SessionStateTransformer().visit(tree)

    aliases = set()
    body = []

    for node in tree.body:
        if isinstance(node, ast.Import):
            remaining = []

            for alias in node.names:
                if alias.name in ("streamlit", "viewbolt"):
                    aliases.add(alias.asname or alias.name)
                else:
                    remaining.append(alias)

            if remaining:
                body.append(ast.Import(names=remaining))
        else:
            body.append(node)

    if not aliases:
        return source

    class AdapterResolver(ast.NodeTransformer):

        def visit_Name(self, node):
            if (
                isinstance(node.ctx, ast.Load)
                and node.id in aliases
            ):
                return ast.copy_location(
                    ast.Call(
                        func=ast.Name(
                            id="_viewbolt_current_adapter",
                            ctx=ast.Load()
                        ),
                        args=[],
                        keywords=[]
                    ),
                    node
                )

            return node

    tree.body = body
    tree = AdapterResolver().visit(tree)

    getter = ast.parse(
        "def _viewbolt_current_adapter():\n"
        "    __pragma__('js', '{}', "
        "'return globalThis.__viewbolt_adapter;')"
    ).body[0]

    index = 0

    if (
        tree.body
        and isinstance(tree.body[0], ast.Expr)
        and isinstance(tree.body[0].value, ast.Constant)
        and isinstance(tree.body[0].value.value, str)
    ):
        index = 1

    while (
        index < len(tree.body)
        and isinstance(tree.body[index], ast.ImportFrom)
        and tree.body[index].module == "__future__"
    ):
        index += 1

    tree.body.insert(index, getter)

    ast.fix_missing_locations(tree)

    return ast.unparse(tree) + "\n"



class FragmentContextTransformer(ast.NodeTransformer):

    def __init__(self, aliases):
        self.aliases = aliases

    def visit_FunctionDef(self, node):
        return self.transform(node)

    def visit_AsyncFunctionDef(self, node):
        return self.transform(node)

    def transform(self, node):

        self.generic_visit(node)

        alias = None

        for decorator in node.decorator_list:

            target = (
                decorator.func
                if isinstance(decorator, ast.Call)
                else decorator
            )

            if (
                isinstance(target, ast.Attribute)
                and isinstance(target.value, ast.Name)
                and target.value.id in self.aliases
                and target.attr in ("fragment", "dialog")
            ):
                alias = target.value.id
                break

        if alias is None:
            return node

        node.body.insert(
            0,
            ast.parse(
                f"{alias} = _viewbolt_fragment_adapter()"
            ).body[0]
        )

        return node


def prepare_source(source, async_exports=None):
    source = normalize_legacy_imports(source)
    source = transform_library_imports(source)
    try:
        tree = ast.parse(source, filename="app.py")
    except SyntaxError as error:
        line = (error.text or "").strip()

        raise ValueError(
            f"Invalid Python Syntax | Line {error.lineno}: "
            f"{error.msg} | {line}"
        ) from None
    tree = SessionStateTransformer().visit(tree)
    ast.fix_missing_locations(tree)

    body = []

    for node in tree.body:
        if isinstance(node, ast.Import):
            for alias in node.names:

                if alias.name in ("streamlit", "viewbolt"):
                    name = alias.asname or alias.name

                    body.append(
                        ast.parse(
                            f"{name} = __viewbolt_adapter"
                        ).body[0]
                    )

                elif alias.name in {"requests", "httpx2"}:
                    name = alias.asname or alias.name

                    body.append(
                        ast.parse(
                            f"{name} = __viewbolt_{alias.name}"
                        ).body[0]
                    )
                elif alias.name in ("math", "random"):
                    name = alias.asname or alias.name
                    body.append(
                        ast.parse(
                            f"{name} = __viewbolt_{alias.name}"
                        ).body[0]
                    )

                elif alias.name == "json":
                   body.append(
        ast.parse(
            f'{alias.asname or "json"} = __viewbolt_json'
        ).body[0]
    )

                else:
                    body.append(ast.Import(names=[alias]))

        else:
            body.append(node)

    imports = []
    statements = []

    for node in body:
        if isinstance(node, (ast.Import, ast.ImportFrom)):
            imports.append(node)
        else:
            statements.append(node)

    runner = ast.parse(
        "def runApp():\n"
        "    __pragma__('js', '{}', "
        "'__viewbolt_adapter = globalThis.__viewbolt_adapter;')"
    ).body[0]

    request_aliases = {
        alias.asname or alias.name
        for node in tree.body
        if isinstance(node, ast.Import)
        for alias in node.names
        if alias.name in {"requests", "httpx2"}
    }

    transformer = RequestsTransformer(request_aliases)

    functions, modules = imported_async_bindings(
        tree, async_exports or {}
    )

    transformer.async_functions.update(functions)
    transformer.async_modules = modules

    transformer.imported_classes = imported_async_classes(
        tree, async_exports or {}
    )

    transformer.discover(statements)

    statements = transformer.visit_statements(statements)

    navigation = NavigationTransformer(statements)

    statements = [
        navigation.visit(node)
        for node in statements
    ]


    streamlit_aliases = {
        alias.asname or alias.name
        for node in tree.body
        if isinstance(node, ast.Import)
        for alias in node.names
        if alias.name in ("streamlit", "viewbolt")
    }

    fragment_transformer = FragmentContextTransformer(
        streamlit_aliases
    )

    statements = [
        fragment_transformer.visit(node)
        for node in statements
    ]

    runner.body.extend(statements)


    if transformer.changed or navigation.changed:
        runner = ast.AsyncFunctionDef(
            **{
                field: getattr(runner, field)
                for field in runner._fields
            }
        )


    runner = BrowserContexts().visit(runner)
    runner = transform_unpacking(runner)
    runner = transform_async_comprehensions(runner)
    runner = AsyncArgumentNormalizer().visit(runner)


    fragment_getter = ast.parse(
        "def _viewbolt_fragment_adapter():\n"
        "    __pragma__('js', '{}', "
        "'return globalThis.__viewbolt_fragment_adapter "
        "|| globalThis.__viewbolt_adapter;')"
    ).body[0]

    tree.body = imports + [fragment_getter, runner]


    ast.fix_missing_locations(tree)

    return ast.unparse(tree)


class EnumerateCompatibilityTransformer(ast.NodeTransformer):

    def visit_For(self, node):
        node = self.generic_visit(node)

        call = node.iter

        if (
            isinstance(call, ast.Call)
            and isinstance(call.func, ast.Name)
            and call.func.id == "enumerate"
        ):
            node.iter = ast.copy_location(
                ast.Call(
                    func=ast.Name(id="list", ctx=ast.Load()),
                    args=[call],
                    keywords=[]
                ),
                call
            )

        return node


def normalize_enumerate(source):
    tree = ast.parse(source)
    tree = EnumerateCompatibilityTransformer().visit(tree)
    return ast.unparse(ast.fix_missing_locations(tree))


def compile_browser_app(
    source, renderer, base_dir=None, app_file=None, *, locations=None
):
    started = time.perf_counter()

    renderer = Path(renderer).resolve()

    base_dir = (
        Path(base_dir).resolve()
        if base_dir is not None
        else renderer.parent / "examples"
    )

    entry_file = (
        Path(app_file).resolve()
        if app_file is not None
        else (base_dir / "app.py").resolve()
    )

    import json
    from .hybrid.packages import bundle_packages
    package_names = {}
    reachable_files = validate_application_libraries(
        source,
        base_dir,
        entry_file,
        python_files(base_dir), package_names
    )
    from .hybrid.package_compat import normalize_submodule_calls
    packages = bundle_packages(package_names)

    hybrid_import_names = set(package_names)
    hybrid_import_names.update(
        key for key in packages["vfs"]
        if key.split(".")[0] in package_names
    )

    # The entry may be supplied entirely in memory.
    reachable_files = [path for path in reachable_files if path.is_file()]

    cache_key = build_fingerprint(
        source + "\\n# Entry: " + str(entry_file) + json.dumps(packages, sort_keys=True),
        base_dir
    )

    from .reactive_entry import advanced_enabled
    from importlib.metadata import PackageNotFoundError, version as dist_version
    from hashlib import sha256
    try:
        versions = dist_version("beniget") + "/" + dist_version("gast")
    except PackageNotFoundError:
        versions = "unavailable"
    planner_key = f"\n# Bindings: {versions} advanced={advanced_enabled()}"
    cache_key = sha256((cache_key + planner_key).encode()).hexdigest()

    build = 'build_' + uuid.uuid4().hex
    output = renderer / 'transcrypt_builds' / build

    output.parent.mkdir(exist_ok=True)

    if locations:
        # Never reuse a production build for a diagnostic run or vice versa.
        # Debug excerpts stay in the temporary development renderer.
        from hashlib import sha256
        cache_key = sha256((cache_key + ":locations-v1").encode()).hexdigest()
    if not (locations and locations.debug) and restore_build(cache_key, output):
        elapsed = (time.perf_counter() - started) * 1000

        print(f"ViewBolt: Compiler cache HIT | {elapsed:.2f} ms")

        return f'./transcrypt_builds/{build}/viewbolt_entry.js'

    print("ViewBolt: Compiler cache MISS")

    # Capture the directive and original line numbers before AST rewrites.
    from .reactive_entry import reactive_exports
    reactive_source = reactive_exports(source, local_files=(base_dir, entry_file, reachable_files))
    original_source = None
    # Page discovery can synthesize a main module. Only real files carry locations.
    if locations and entry_file.is_file() and source == entry_file.read_text(encoding="utf-8"):
        original_source = source
        source = locations.mark(source, entry_file)
    source = expand_page_files(source, base_dir, locations=locations)

    source, hybrid_modules = transform_hybrid_imports(normalize_submodule_calls(source, packages.get("vfs", {})), hybrid_import_names)

    with tempfile.TemporaryDirectory() as temp:
        workspace = Path(temp)

        module_sources = {}
        module_paths = {}

        for module_path in reachable_files:
            relative = module_path.relative_to(base_dir)

            parts = list(relative.with_suffix("").parts)

            if parts[-1] == "__init__":
                parts.pop()

            if not parts:
                continue

            module_name = ".".join(parts)

            module_sources[module_name] = normalize_module_imports(
                module_path.read_text(encoding="utf-8"),
                relative
            )

            module_paths[relative] = module_name

        entry_parts = list(
            entry_file.relative_to(base_dir)
            .with_suffix("").parts
        )

        entry_name = ".".join(entry_parts)

        validation_sources = dict(module_sources)
        validation_sources[entry_name] = source

        validate_module_dependencies(
            validation_sources, entry_name
        )

        async_exports = discover_async_exports(
            module_sources, RequestsTransformer
        )

        for module_path in reachable_files:
            relative = module_path.relative_to(base_dir)

            destination = workspace / relative
            destination.parent.mkdir(
                parents=True, exist_ok=True
            )

            module_source = module_path.read_text(
                encoding="utf-8"
            )

            if locations and module_path.resolve() != entry_file:
                module_source = locations.mark(module_source, module_path)
            module_source = normalize_module_imports(
                module_source, relative
            )

            module_source, required = transform_hybrid_imports(
                normalize_submodule_calls(module_source, packages.get("vfs", {})), hybrid_import_names
            )

            hybrid_modules.update(required)

            module_source = prepare_imported_module(
                module_source
            )

            if module_path.resolve() != entry_file:
                module_source = prepare_module_http(
                    module_source, async_exports
                )

                module_source = transform_exception_operations(
                    module_source
                )

            module_source = normalize_enumerate(module_source)

            destination.write_text(
                module_source,
                encoding="utf-8"
            )

        entry = workspace / 'viewbolt_entry.py'

        entry_prefix = (
            "__pragma__('js', '{}', "
            "'var __viewbolt_adapter; "
            "var __viewbolt_httpx2 = globalThis.__viewbolt_httpx2; __viewbolt_httpx2.configureExceptions(Exception, __class__); __viewbolt_httpx2.configurePythonTypes(dict); "
            "var __viewbolt_requests = globalThis.__viewbolt_requests; __viewbolt_requests.configureExceptions(Exception, __class__); globalThis.__viewbolt_python_exception = Exception; __viewbolt_requests.configurePythonTypes(dict); "
            "var __viewbolt_json = globalThis.__viewbolt_json; __viewbolt_json.configurePythonTypes(dict, ValueError, __class__); var __viewbolt_math = globalThis.__viewbolt_math; __viewbolt_math.configurePythonTypes(ValueError); var __viewbolt_random = globalThis.__viewbolt_random; __viewbolt_random.configurePythonTypes(ValueError, IndexError);')\n"
        )
        prepared = normalize_enumerate(prepare_source(source, async_exports))

        def compile_variant(extra):
            if original_source is not None:
                extra = locations.blocks(extra, original_source, entry_file)
            entry.write_text(
                entry_prefix + transform_exception_operations(prepared + extra),
                encoding="utf-8"
            )
            subprocess.run(
                [
                    sys.executable,
                    '-m', 'transcrypt',
                    '-b', '-n', '-k', '-t', '-o',
                    '-od', str(output),
                    str(entry)
                ],
                check=True,
                capture_output=True,
                text=True
            )

        try:
            try:
                compile_variant(reactive_source)
            except (subprocess.CalledProcessError, ValueError, SyntaxError, TypeError):
                if not reactive_source:
                    raise
                # Retry the untouched runner once. A failure here remains visible.
                shutil.rmtree(output, ignore_errors=True)
                reactive_source = ""
                print("ViewBolt: reactive compilation failed, retrying ordinary runApp")
                compile_variant("\n\nsx_reactive_reason = 'Reactive compilation failed'\n")

            if not (output / 'viewbolt_entry.js').is_file():
                raise RuntimeError('Transcrypt entry module missing')

            if reactive_source and 'sx_reactive_graph =' in reactive_source:
                from .reactive_numeric import numeric_export

                extra_js = numeric_export(reactive_source)
                if extra_js:
                    entry_js = output / 'viewbolt_entry.js'
                    with entry_js.open('a', encoding='utf-8') as bundle:
                        bundle.write(extra_js)

        except subprocess.CalledProcessError as error:
            shutil.rmtree(output, ignore_errors=True)

            details = (
                (error.stderr or "") + "\\n" +
                (error.stdout or "")
            ).strip()

            raise RuntimeError(
                "Python compilation failed: " + details
            ) from None

        except Exception:
            shutil.rmtree(output, ignore_errors=True)
            raise


    if locations:
        locations.finish(output)

    if packages.get("vfs"):
        packages["vfs"]["$timestamp"] = int(cache_key[:12], 16)

    # Collect imports before rewriting, including imports in reachable helpers.
    http_clients = set()
    for text in validation_sources.values():
        for node in ast.walk(ast.parse(text)):
            if isinstance(node, ast.Import):
                names = [a.name for a in node.names]
            elif isinstance(node, ast.ImportFrom) and not node.level:
                names = [node.module or ""]
            else:
                continue
            http_clients.update(name.split(".")[0] for name in names
                                if name.split(".")[0] in {"requests", "httpx2"})

    hybrid_config = {
        "http_clients": sorted(http_clients),
        "packages": packages,
        "enabled": bool(hybrid_modules),
        "modules": sorted(hybrid_modules),
        "source": generate_bridge_source(hybrid_modules, hybrid_import_names)
    }

    (output / "hybrid_config.json").write_text(
        json.dumps(hybrid_config),
        encoding="utf-8"
    )

    if hybrid_modules:
        print(
            "ViewBolt: Hybrid runtime enabled | "
            + ", ".join(sorted(hybrid_modules))
        )

    try:
        if not (locations and locations.debug):
            save_build(cache_key, output)
    except OSError as error:
        print(f"ViewBolt: Cache warning: {error}")

    elapsed = (time.perf_counter() - started) * 1000

    print(f"ViewBolt: Compiled in {elapsed:.2f} ms")

    return f'./transcrypt_builds/{build}/viewbolt_entry.js'