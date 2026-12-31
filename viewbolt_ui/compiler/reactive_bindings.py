"""Resolve external reads by definition identity on the normalized module.

The keys are statement positions, never line numbers or widget keys. Local
definitions inside a function or comprehension belong to its enclosing
statement. Beniget runs only at compile time and never imports app code.
"""
import ast

from .reactive_flow import Unsupported


class BindingError(Unsupported):
    def __init__(self, node, reason):
        self.line = getattr(node, "lineno", None)
        super().__init__(reason)


class Bindings:
    def __init__(self, tree):
        try:
            import gast
            import beniget
        except ImportError as exc:
            raise Unsupported("Beniget or gast unavailable") from exc

        class StrictChains(beniget.DefUseChains):
            def unbound_identifier(self, name, node):
                raise BindingError(node, "unresolved names " + name)

        module = gast.ast_to_gast(ast.fix_missing_locations(tree))
        if len(module.body) != len(tree.body):
            raise Unsupported("inconsistent statement positions")
        owners = {id(n): i for i, stmt in enumerate(module.body) for n in gast.walk(stmt)}
        du = StrictChains()
        du.visit(module)
        uses = beniget.UseDefChains(du).chains
        self.sources = []
        for i, stmt in enumerate(module.body):
            nodes = list(gast.walk(stmt))
            callees = {id(n.func) for n in nodes if isinstance(n, gast.Call)}
            receivers = {id(n.func.value) for n in nodes if isinstance(n, gast.Call)
                         and isinstance(n.func, gast.Attribute)}
            incoming = {}
            for use in nodes:
                if not isinstance(use, gast.Name) or not isinstance(use.ctx, gast.Load):
                    continue
                origins = {owners.get(id(d.node)) for d in uses.get(use, ())}
                if len(origins) != 1:
                    raise BindingError(use, "ambiguous or missing binding " + use.id)
                owner = next(iter(origins))
                if owner is None:
                    # Only direct calls approved by the syntax validator may
                    # refer to a Python builtin. A builtin is never a data input.
                    if id(use) not in callees:
                        raise BindingError(use, "unresolved names " + use.id)
                    continue
                if owner == i:
                    if any(d.node is use for d in uses.get(use, ())):
                        raise BindingError(use, "unresolved names " + use.id)
                    continue
                if owner > i:
                    raise BindingError(use, "forward reference " + use.id)
                definition = tree.body[owner]
                if isinstance(definition, ast.Import):
                    if id(use) not in receivers:
                        raise BindingError(use, "module used as a value")
                    continue
                if isinstance(definition, ast.FunctionDef):
                    if id(use) not in callees:
                        raise BindingError(use, "helper used as a value")
                elif id(use) in callees and not (
                        isinstance(definition, ast.Assign)
                        and isinstance(definition.value, ast.Lambda)):
                    raise BindingError(use, "shadowed callable " + use.id)
                if incoming.setdefault(use.id, owner) != owner:
                    raise BindingError(use, "conflicting definitions for " + use.id)
            self.sources.append(incoming)

    def block(self, index, tree, slots):
        """Expand transitive helper reads, stopping at existing runtime slots."""
        pending = [index]
        helpers, parents = set(), {}
        while pending:
            for name, pos in self.sources[pending.pop()].items():
                stmt = tree.body[pos]
                if isinstance(stmt, ast.FunctionDef):
                    if pos not in helpers:
                        helpers.add(pos)
                        pending.append(pos)
                elif pos in slots and slots[pos][0] == name:
                    parents[name] = slots[pos][1]
                else:
                    raise Unsupported("missing input slot for " + name)
        reads = tuple(sorted(parents))
        return (reads, tuple(parents[name] for name in reads),
                tuple(tree.body[p] for p in sorted(helpers)))
