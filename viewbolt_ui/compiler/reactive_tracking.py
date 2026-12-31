"""Instrument conditional blocks at export time. Keep direct block API intact."""
import ast


class _Track(ast.NodeTransformer):
    def __init__(self, positions, hook):
        self.positions = positions
        self.hook = hook

    def visit_Name(self, node):
        if isinstance(node.ctx, ast.Load) and node.id in self.positions:
            return ast.copy_location(ast.Call(
                func=ast.Name(id=self.hook, ctx=ast.Load()),
                args=[ast.Constant(self.positions[node.id]), node], keywords=[]
            ), node)
        return node


def track_branches(fn, node):
    """Record only reads performed on this invocation, including captures."""
    if not node["parents"] or not any(
            isinstance(n, (ast.If, ast.IfExp, ast.BoolOp)) for n in ast.walk(fn)):
        return
    positions = dict(zip(node['reads'], node['parents']))
    occupied = set()
    for n in ast.walk(fn):
        if isinstance(n, ast.Name):
            occupied.add(n.id)
            if isinstance(n.ctx, ast.Store) and n.id in positions:
                return
        elif isinstance(n, ast.arg):
            occupied.add(n.arg)
            if n not in fn.args.args and n.arg in positions:
                return
        elif isinstance(n, ast.FunctionDef):
            occupied.add(n.name)
            if n.name in positions:
                return
    hook = '_sx_read_value'
    while hook in occupied:
        hook += '_'
    fn.args.args.append(ast.arg(arg=hook))
    fn.body = [_Track(positions, hook).visit(stmt) for stmt in fn.body]
    node['track_reads'] = True


def tracked_exports(program, *, skip=()):
    graph = program.graph.to_dict()
    sources = []
    for block, meta in zip(program.blocks, graph["nodes"]):
        fn = ast.parse(block.source).body[0]
        # Advanced compute bodies are assembled later. Instrument their
        # complete bodies exactly once, after the helpers are in scope.
        if block.id not in skip and any(
                isinstance(n, (ast.If, ast.IfExp, ast.BoolOp))
                for n in ast.walk(fn.body[-1])):
            track_branches(fn, meta)
        sources.append(ast.unparse(ast.fix_missing_locations(fn))
                       if meta.get("track_reads") else block.source)
    return graph, "\n\n".join(sources)
