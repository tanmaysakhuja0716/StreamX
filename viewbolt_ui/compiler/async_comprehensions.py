import ast
import uuid


class AsyncComprehensionTransformer(ast.NodeTransformer):

    def lower_expression(self, value):
        if not isinstance(value, (ast.ListComp, ast.DictComp)):
            return [], value

        if not any(isinstance(n, ast.Await) for n in ast.walk(value)):
            return [], value

        temp = "_sx_inline_" + uuid.uuid4().hex

        assignment = ast.Assign(
            targets=[ast.Name(id=temp, ctx=ast.Store())],
            value=value
        )

        statements = self.visit_Assign(assignment)

        if not isinstance(statements, list):
            return [], value

        return statements, ast.Name(id=temp, ctx=ast.Load())

    def visit_Return(self, node):
        if node.value is None:
            return node

        prefix, node.value = self.lower_expression(node.value)

        if prefix:
            return [*prefix, node]

        return self.generic_visit(node)

    def visit_Expr(self, node):
        if not isinstance(node.value, ast.Call):
            return self.generic_visit(node)

        call = node.value

        if len(call.args) == 1 and not call.keywords:
            prefix, call.args[0] = self.lower_expression(call.args[0])

            if prefix:
                return [*prefix, node]

        if not call.args and len(call.keywords) == 1:
            keyword = call.keywords[0]
            prefix, keyword.value = self.lower_expression(keyword.value)

            if prefix:
                return [*prefix, node]

        return self.generic_visit(node)

    def visit_Assign(self, node):
        node = self.generic_visit(node)

        value = node.value

        if not isinstance(value, (ast.ListComp, ast.DictComp)):
            return node

        if not any(
            isinstance(child, ast.Await)
            for child in ast.walk(value)
        ):
            return node

        if any(g.is_async for g in value.generators):
            return node

        suffix = uuid.uuid4().hex
        helper = "_sx_comp_" + suffix
        result = "_sx_result_" + suffix

        is_dict = isinstance(value, ast.DictComp)

        initial = ast.Assign(
            targets=[ast.Name(id=result, ctx=ast.Store())],
            value=(
                ast.Dict(keys=[], values=[])
                if is_dict
                else ast.List(elts=[], ctx=ast.Load())
            )
        )

        if is_dict:
            key = "_sx_key_" + suffix

            body = [
                ast.Assign(
                    targets=[ast.Name(id=key, ctx=ast.Store())],
                    value=value.key
                ),
                ast.Assign(
                    targets=[
                        ast.Subscript(
                            value=ast.Name(id=result, ctx=ast.Load()),
                            slice=ast.Name(id=key, ctx=ast.Load()),
                            ctx=ast.Store()
                        )
                    ],
                    value=value.value
                )
            ]

        else:
            item = "_sx_item_" + suffix

            body = [
                ast.Assign(
                    targets=[
                        ast.Name(id=item, ctx=ast.Store())
                    ],
                    value=value.elt
                ),
                ast.Expr(
                    value=ast.Call(
                        func=ast.Attribute(
                            value=ast.Name(id=result, ctx=ast.Load()),
                            attr="append",
                            ctx=ast.Load()
                        ),
                        args=[
                            ast.Name(id=item, ctx=ast.Load())
                        ],
                        keywords=[]
                    )
                )
            ]

        for generator in reversed(value.generators):

            for condition in reversed(generator.ifs):
                body = [
                    ast.If(
                        test=condition,
                        body=body,
                        orelse=[]
                    )
                ]

            body = [
                ast.For(
                    target=generator.target,
                    iter=generator.iter,
                    body=body,
                    orelse=[]
                )
            ]

        function = ast.parse(
            f"async def {helper}():\n    pass"
        ).body[0]

        function.body = [
            initial,
            *body,
            ast.Return(
                value=ast.Name(id=result, ctx=ast.Load())
            )
        ]

        node.value = ast.Await(
            value=ast.Call(
                func=ast.Name(id=helper, ctx=ast.Load()),
                args=[],
                keywords=[]
            )
        )

        return [
            ast.copy_location(function, node),
            node
        ]


def transform_async_comprehensions(tree):
    tree = AsyncComprehensionTransformer().visit(tree)
    return ast.fix_missing_locations(tree)
