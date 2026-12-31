"""Conservative whole-app plan. Never execute the source during analysis."""
import ast
import json
import symtable
import textwrap

from .reactive_analysis import Analysis, Step, _widget_id, check_output
from .reactive_bindings import Bindings
from .reactive_blocks import assemble
from .reactive_flow import SCALAR_CALLS, Unsupported, scalar_signature
from .reactive_tracking import track_branches, tracked_exports
from .reactive_widgets import WIDGETS as INPUTS, OUTPUTS, annotate

PURE = {'len', 'sum', 'range'} | SCALAR_CALLS


class Decline(Exception):
    pass


def need(ok, why=""):
    if not ok:
        raise Decline(why)


def refs(stmt):
    # Function scope keeps comprehension targets local on Python 3.13.
    code = 'def _probe():\n' + textwrap.indent(ast.unparse(stmt), '    ')
    table = symtable.symtable(code, '<scope>', 'exec').get_children()[0]

    def visit(t):
        names = {s.get_name() for s in t.get_symbols()
                 if s.is_global() and s.is_referenced()}
        for child in t.get_children():
            names.update(visit(child))
        return names
    return visit(table)


def method(call, ui):
    if (isinstance(call, ast.Call) and isinstance(call.func, ast.Attribute)
            and isinstance(call.func.value, ast.Name) and call.func.value.id == ui):
        return call.func.attr


def names(target):
    if isinstance(target, ast.Name):
        return [target.id]
    need(isinstance(target, ast.Tuple))
    return [key for item in target.elts for key in names(item)]


def check_region(body, forbidden):
    """Accept closed calculations only. No imported calls or mutation."""
    functions = set()
    for stmt in body:
        for n in ast.walk(stmt):
            if isinstance(n, ast.FunctionDef):
                need(n.name not in forbidden and n.name not in functions)
                need(not n.decorator_list and not n.returns and not getattr(n, 'type_params', ()))
                functions.add(n.name)
            if isinstance(n, ast.Assign) and isinstance(n.value, ast.Lambda):
                need(len(n.targets) == 1 and isinstance(n.targets[0], ast.Name))
                functions.add(n.targets[0].id)
    for stmt in body:
        for n in ast.walk(stmt):
            if isinstance(n, ast.stmt):
                need(isinstance(n, (ast.FunctionDef, ast.Assign, ast.If, ast.For, ast.Return)))
            if isinstance(n, ast.expr):
                need(isinstance(n, (ast.Name, ast.Constant, ast.Call, ast.Compare, ast.BinOp,
                                    ast.BoolOp, ast.UnaryOp, ast.IfExp, ast.Tuple, ast.Subscript,
                                    ast.ListComp, ast.DictComp, ast.GeneratorExp, ast.Lambda)))
            if isinstance(n, ast.arguments):
                need(not (n.defaults or n.kwonlyargs or n.vararg or n.kwarg or n.posonlyargs))
            if isinstance(n, ast.arg):
                need(not n.annotation and n.arg not in forbidden)
            if isinstance(n, ast.Name):
                need(not n.id.startswith('__'))
                if isinstance(n.ctx, ast.Store):
                    need(n.id not in forbidden)
            if isinstance(n, ast.Subscript):
                need(isinstance(n.ctx, ast.Load))
            if isinstance(n, ast.Call):
                need(isinstance(n.func, ast.Name) and n.func.id in PURE | functions,
                     "unsupported or unverified function call")
                need(not n.keywords)
            if isinstance(n, ast.comprehension):
                need(not n.is_async)
            if isinstance(n, ast.Return):
                need(n.value is not None and not isinstance(n.value, (ast.ListComp, ast.DictComp,
                     ast.GeneratorExp, ast.Tuple, ast.Lambda)))


def check_shapes(body, widgets):
    """Prove scalar output for a conservative subset, without running helpers."""
    scalar = "scalar"
    sequence = "sequence"
    mapping = "mapping"
    helper = "helper"

    def expr(node, env):
        def simple(value):
            need(expr(value, env) == scalar)

        if isinstance(node, ast.Name):
            need(node.id in env)
            return env[node.id]
        if isinstance(node, ast.Constant):
            need(type(node.value) in (int, float, str, bool))
        elif isinstance(node, ast.BinOp):
            simple(node.left)
            simple(node.right)
        elif isinstance(node, ast.UnaryOp):
            simple(node.operand)
        elif isinstance(node, ast.Compare):
            simple(node.left)
            for child in node.comparators:
                simple(child)
        elif isinstance(node, ast.BoolOp):
            for child in node.values:
                simple(child)
        elif isinstance(node, ast.IfExp):
            for child in (node.test, node.body, node.orelse):
                simple(child)
        elif isinstance(node, ast.Subscript):
            need(expr(node.value, env) in (sequence, mapping))
            simple(node.slice)
        elif isinstance(node, ast.Call):
            key = node.func.id
            if key in SCALAR_CALLS:
                if key in ('min', 'max') and len(node.args) == 1:
                    need(expr(node.args[0], env) == sequence, "expected a sequence")
                else:
                    need(scalar_signature(key, len(node.args)), "unsupported scalar call")
                    for arg in node.args:
                        simple(arg)
            elif key in ('sum', 'len'):
                need(len(node.args) == 1)
                shape = expr(node.args[0], env)
                need(shape == sequence or (key == 'len' and shape == mapping)
                     or (key == 'sum' and shape == 'generator'))
            else:
                for arg in node.args:
                    simple(arg)
                if key == 'range':
                    need(1 <= len(node.args) <= 3)
                    return sequence
                need(env.get(key) == (helper, len(node.args)))
        elif isinstance(node, (ast.ListComp, ast.DictComp, ast.GeneratorExp)):
            local = env.copy()
            for gen in node.generators:
                need(expr(gen.iter, local) == sequence)
                need(isinstance(gen.target, ast.Name))
                local[gen.target.id] = scalar
                for cond in gen.ifs:
                    need(expr(cond, local) == scalar)
            if isinstance(node, ast.DictComp):
                need(expr(node.key, local) == expr(node.value, local) == scalar)
                return mapping
            need(expr(node.elt, local) == scalar)
            # Generators are single-use. Only accept immediate consumption.
            return 'generator' if isinstance(node, ast.GeneratorExp) else sequence
        else:
            raise Decline()
        return scalar

    # Keep captured bindings stable. Allow scalar accumulators, but do
    # not allow a later assignment to change a captured value's shape.
    def bind(env, name, shape):
        if name in env:
            need(env[name] == shape == scalar)
        env[name] = shape

    def define(node, env):
        local = env.copy()
        for arg in node.args.args:
            local[arg.arg] = scalar
        if isinstance(node, ast.Lambda):
            need(expr(node.body, local) == scalar)
        else:
            need(isinstance(node.body[-1], ast.Return))
            statements(node.body[:-1], local)
            need(expr(node.body[-1].value, local) == scalar)
        return (helper, len(node.args.args))

    def statements(items, env):
        for stmt in items:
            if isinstance(stmt, ast.FunctionDef):
                bind(env, stmt.name, define(stmt, env))
            elif isinstance(stmt, ast.Assign):
                need(len(stmt.targets) == 1)
                key, value = stmt.targets[0], stmt.value
                if isinstance(key, ast.Tuple):
                    need(isinstance(value, ast.Tuple) and len(key.elts) == len(value.elts))
                    need(all(isinstance(k, ast.Name) for k in key.elts))
                    need(all(expr(x, env) == scalar for x in value.elts))
                    for name in names(key):
                        bind(env, name, scalar)
                else:
                    need(isinstance(key, ast.Name))
                    if isinstance(value, ast.Lambda):
                        bind(env, key.id, define(value, env))
                    else:
                        shape = expr(value, env)
                        need(shape in (scalar, sequence, mapping))
                        bind(env, key.id, shape)
            elif isinstance(stmt, ast.For):
                need(not stmt.orelse and isinstance(stmt.target, ast.Name))
                need(expr(stmt.iter, env) == sequence)
                local = env.copy()
                local[stmt.target.id] = scalar
                statements(stmt.body, local)
                # Zero iterations must preserve every existing binding.
                need(all(local[k] == v for k, v in env.items()))
            else:
                raise Decline()

    env = dict.fromkeys(widgets, scalar)
    statements(body, env)
    return {name for name, shape in env.items() if shape == scalar}


def conditional_assignment(stmt):
    """Lower only exhaustive, single-target branches, preserving lazy RHSs."""
    if not isinstance(stmt, ast.If):
        return stmt
    need(len(stmt.body) == len(stmt.orelse) == 1)
    left, right = (conditional_assignment(branch[0])
                   for branch in (stmt.body, stmt.orelse))
    for arm in (left, right):
        need(isinstance(arm, ast.Assign) and len(arm.targets) == 1
             and isinstance(arm.targets[0], ast.Name))
    need(left.targets[0].id == right.targets[0].id)
    value = ast.IfExp(test=stmt.test, body=left.value, orelse=right.value)
    return ast.copy_location(ast.Assign(targets=left.targets, value=value), stmt)


def plan(source, *, local_tree=None, widget_specs=None, line_map=None):
    tree = ast.parse(source) if local_tree is None else local_tree
    widget_specs = widget_specs or {}
    # UI syntax is validated independently of dependency resolution.
    def display_branch(stmt):
        return isinstance(stmt, ast.If) and any(isinstance(n, ast.Expr) for n in ast.walk(stmt))
    tree.body = [stmt if display_branch(stmt) else conditional_assignment(stmt) for stmt in tree.body]
    ast.fix_missing_locations(tree)
    b = tree.body
    need(len(b) >= 4 and isinstance(b[0], ast.Import) and len(b[0].names) == 1)
    alias = b[0].names[0]
    need(alias.name in ('viewbolt', 'streamlit'))
    ui = alias.asname or alias.name
    need(ui not in PURE)
    forbidden = PURE | {ui}
    controls = {i for i, stmt in enumerate(b) if isinstance(stmt, ast.Assign)
                and method(stmt.value, ui) in INPUTS}
    bindings = {}
    for i in sorted(controls):
        stmt = b[i]
        need(len(stmt.targets) == 1 and isinstance(stmt.targets[0], ast.Name))
        key = stmt.targets[0].id
        need(key not in forbidden and key not in bindings)
        bindings[key] = i
    outputs = {i for i, stmt in enumerate(b) if display_branch(stmt) or
               (isinstance(stmt, ast.Expr) and method(stmt.value, ui) in OUTPUTS)}
    region = [i for i in range(1, len(b)) if i not in outputs | controls]
    need(controls and region and outputs)
    body = [b[i] for i in region]
    check_region(body, forbidden)
    scalars = check_shapes(body, bindings)
    try:
        seen = set()
        for pos in sorted(controls):
            call = b[pos].value
            identity = _widget_id(call, method(call, ui))
            need(identity not in seen, "duplicate widget identity")
            seen.add(identity)
        for pos in outputs:
            need(check_output(b[pos], {ui}, {}) == ui)
        sources = Bindings(tree).sources
    except Unsupported as exc:
        raise Decline(str(exc)) from exc
    visible = {meta["disabled_by"] for meta in widget_specs.values() if "disabled_by" in meta}
    need(visible <= scalars)
    for i in outputs:
        reads = set(sources[i])
        need(reads <= scalars, "non-scalar output dependency")
        visible.update(reads - set(bindings))
    need(visible)
    edges = {}
    for i in region:
        stmt = b[i]
        if isinstance(stmt, ast.FunctionDef):
            defined = [stmt.name]
        else:
            need(isinstance(stmt, ast.Assign) and len(stmt.targets) == 1)
            defined = names(stmt.targets[0])
        need(len(set(defined)) == len(defined))
        need(not set(defined).intersection(set(bindings) | forbidden))
        # Each use already points to its defining statement. Only check
        # that it can be supplied in source order by this execution plan.
        need(all(bindings.get(name) == pos and pos < i
                 for name, pos in sources[i].items()), "unavailable input")
        edges[i] = set(sources[i].values())
        bindings.update(dict.fromkeys(defined, i))
    # Only materialize live, input-dependent values. Keep constants and
    # single-use collections inside their consumer as before.
    live = {bindings[name] for name in visible}
    for i in reversed(region):
        if i in live:
            live.update(edges[i])
    need(set(region) <= live, "unused calculation in region")
    dynamic = set(controls)
    consumers = {}
    for i in region:
        for parent in edges[i]:
            consumers.setdefault(parent, set()).add(i)
        if edges[i] & dynamic:
            dynamic.add(i)
    boundaries = {bindings[key]: key for key in visible}
    need(len(boundaries) == len(visible))
    lists = set()
    for i in region:
        stmt = b[i]
        if (i not in dynamic or not isinstance(stmt, ast.Assign)
                or not isinstance(stmt.targets[0], ast.Name)):
            continue
        key = stmt.targets[0].id
        if key in scalars:
            boundaries[i] = key
        elif isinstance(stmt.value, ast.ListComp) and len(consumers.get(i, ())) > 1:
            # Shape checks guarantee flat scalar elements. Collections never
            # enter UI output arguments or the widget input map.
            lists.add(i)
            boundaries[i] = key
    for i, key in boundaries.items():
        stmt = b[i]
        need(isinstance(stmt, ast.Assign) and isinstance(stmt.targets[0], ast.Name))
        need(stmt.targets[0].id == key)

    available = {}
    used = set()
    replacements = {}
    steps, statements, slots = [], [], {}

    def emit(pos, kind, target, reads, adapter):
        reads = tuple(sorted(reads))
        need(all(key in slots for key in reads), "input unavailable at block boundary")
        parents = tuple(slots[key] for key in reads)
        if target is not None:
            slots[target] = len(steps)
            available[pos] = target
        steps.append(Step(b[pos].lineno, kind, target, reads, parents))
        statements.append((b[pos], adapter, ()))

    for i in range(1, len(b)):
        if i in controls:
            need(not sources[i], "dynamic widget inputs")
            emit(i, "widget", b[i].targets[0].id, (), ui)
            continue
        if i in outputs:
            need(all(available.get(pos) == name for name, pos in sources[i].items()))
            emit(i, "output", None, sources[i], ui)
            continue
        if i not in boundaries:
            continue
        target = boundaries[i]
        pending, local, parents = [i], set(), set()
        while pending:
            j = pending.pop()
            if j in available:
                parents.add(available[j])
            elif j not in local:
                local.add(j)
                pending.extend(edges[j])
        inputs = sorted(parents)
        need(inputs)
        # Sharing helper definitions is safe. Never duplicate a hidden
        # calculation or move one across an output (error ordering).
        for j in local:
            if isinstance(b[j], ast.FunctionDef) or isinstance(b[j].value, ast.Lambda):
                continue
            need(j not in used and not any(j < k < i for k in outputs | controls | boundaries.keys()))
        used.update(local)
        replacements[len(steps)] = (target, inputs, [b[j] for j in sorted(local)])
        emit(i, "compute", target, inputs, None)
    need(used == set(region))
    program = assemble(Analysis(tuple(steps)), statements)
    graph, tracked = tracked_exports(program, skip=replacements)
    tracked_blocks = ast.parse(tracked).body
    graph['planner'] = 'advanced'
    annotate(graph, widget_specs)
    functions = []
    for node, block in zip(graph['nodes'], program.blocks):
        node['line'] = (line_map or {}).get(node['line'], node['line'])
        if node['id'] not in replacements:
            functions.append(ast.unparse(tracked_blocks[node["id"]]))
            continue
        target, inputs, local = replacements[node['id']]
        need(node['target'] == target and list(node['reads']) == inputs)
        fn = ast.parse(block.source).body[0]
        need([arg.arg for arg in fn.args.args] == inputs)
        from copy import deepcopy
        fn.body = deepcopy(local) + [ast.Return(value=ast.Name(id=target, ctx=ast.Load()))]
        if bindings[target] in lists:
            node['internal_list'] = True
        track_branches(fn, node)
        functions.append(ast.unparse(ast.fix_missing_locations(fn)))
    return ('\n\n' + '\n\n'.join(functions)
            + '\n\nsx_reactive_blocks = [' + ', '.join(x.name for x in program.blocks) + ']'
            + '\nsx_reactive_graph = ' + repr(json.dumps(graph, separators=(',', ':'))) + '\n')
