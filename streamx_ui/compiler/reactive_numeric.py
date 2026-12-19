"""Emit guarded, pure integer loops for eligible reactive compute blocks.

Use only generated identifiers and validated integer literals in JavaScript.
The existing helper validator guarantees definite assignment and local scope.
"""
import ast

from .reactive_flow import Unsupported, validate_helper


class _Skip(Exception):
    pass


def require(condition):
    if not condition:
        raise _Skip


def literal(node):
    require(isinstance(node, ast.Constant) and type(node.value) is int)
    require(0 <= node.value <= 2147483647)
    return str(node.value)


def kernel(fn):
    require(len(fn.body) == 2 and isinstance(fn.body[0], ast.FunctionDef))
    require(isinstance(fn.body[1], ast.Return))
    helper, call = fn.body[0], fn.body[1].value
    validate_helper(helper, {})
    require(isinstance(call, ast.Call) and isinstance(call.func, ast.Name))
    require(call.func.id == helper.name and not call.keywords)
    args = [a.arg for a in fn.args.args]
    params = [a.arg for a in helper.args.args]
    require(len(params) == len(call.args))
    loops = [n for n in ast.walk(helper) if isinstance(n, ast.For)]
    require(len(loops) == 1 and loops[0] in helper.body)
    stores = {n.id for n in ast.walk(helper) if isinstance(n, ast.Name)
              and isinstance(n.ctx, ast.Store)}
    names = {name: f'v{i}' for i, name in enumerate(sorted(stores | set(params)))}

    def expr(node):
        if isinstance(node, ast.Name) and node.id in names:
            return names[node.id]
        if not isinstance(node, ast.BinOp):
            return literal(node)
        left = expr(node.left)
        if isinstance(node.op, (ast.Mod, ast.FloorDiv)):
            divisor = literal(node.right)
            require(divisor != '0')
            if isinstance(node.op, ast.Mod):
                return f'({left}%{divisor})'
            return f'floor({left}/{divisor})'
        op = {ast.Add: '+', ast.Mult: '*'}.get(type(node.op))
        require(op)
        return f'guard({left}{op}{expr(node.right)})'

    def emit(body):
        lines = []
        for s in body:
            if isinstance(s, ast.Assign):
                require(len(s.targets) == 1 and isinstance(s.targets[0], ast.Name))
                lines.append(names[s.targets[0].id] + '=' + expr(s.value) + ';')
            elif isinstance(s, ast.For):
                r = s.iter
                require(isinstance(s.target, ast.Name) and not s.orelse)
                require(isinstance(r, ast.Call) and isinstance(r.func, ast.Name))
                require(r.func.id == 'range' and len(r.args) == 1 and not r.keywords)
                stop = literal(r.args[0])
                require(int(stop) <= 1000000)
                k = names[s.target.id]
                lines.append(f'for({k}=0;{k}<{stop};{k}++)' + '{' + emit(s.body) + '}')
            elif isinstance(s, ast.If) and isinstance(s.test, ast.Compare):
                t = s.test
                require(len(t.ops) == 1)
                op = {ast.Gt: '>', ast.Lt: '<', ast.GtE: '>=', ast.LtE: '<=',
                      ast.Eq: '==='}.get(type(t.ops[0]))
                require(op)
                cond = expr(t.left) + op + expr(t.comparators[0])
                lines.append('if(' + cond + '){' + emit(s.body) + '}else{' + emit(s.orelse) + '}')
            elif isinstance(s, ast.Return):
                lines.append('return ' + expr(s.value) + ';')
            else:
                raise _Skip
        return ''.join(lines)

    init = []
    for param, n in zip(params, call.args):
        if isinstance(n, ast.Name) and n.id in args:
            value = f'guard(a[{args.index(n.id)}])'
        else:
            value = literal(n)
        init.append(names[param] + '=' + value + ';')
    return ('function(a,guard,floor){let ' + ','.join(names.values()) + ';'
            + ''.join(init) + emit(helper.body) + '}')


def numeric_export(source):
    if 'sx_reactive_graph =' not in source:
        return ''
    blocks = []
    for fn in ast.parse(source).body:
        if not isinstance(fn, ast.FunctionDef) or not fn.name.startswith('_sx_block_'):
            continue
        suffix = fn.name[len('_sx_block_'):]
        if not suffix.isdecimal():
            continue
        try:
            code = kernel(fn)
        except (_Skip, Unsupported, RecursionError):
            continue
        blocks.append(f'{int(suffix)}:{code}')
    if not blocks:
        return ''
    return '\nexport const sx_numeric_v1 = {\n' + ',\n'.join(blocks) + '\n};\n'
