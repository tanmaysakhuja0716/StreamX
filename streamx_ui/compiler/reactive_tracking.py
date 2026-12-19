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


def tracked_exports(program):
    graph = program.graph.to_dict()
    sources = []
    for block, meta in zip(program.blocks, graph["nodes"]):
        fn = ast.parse(block.source).body[0]
        # Helper definitions are separate scopes. Only instrument the call site.
        body = fn.body[-1]
        conditional = any(isinstance(n, (ast.If, ast.IfExp, ast.BoolOp))
                          for n in ast.walk(body))
        if not conditional or not block.step.parents:
            sources.append(block.source)
            continue
        taken = {n.id for n in ast.walk(fn) if isinstance(n, ast.Name)}
        hook = "_sx_read_value"
        while hook in taken:
            hook += "_"
        positions = dict(zip(block.step.reads, block.step.parents))
        fn.args.args.append(ast.arg(arg=hook))
        fn.body[-1] = _Track(positions, hook).visit(body)
        meta["track_reads"] = True
        sources.append(ast.unparse(ast.fix_missing_locations(fn)))
    return graph, "\n\n".join(sources)
