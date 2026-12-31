import ast
import uuid


class UnpackingTransformer(ast.NodeTransformer):

    def visit_Assign(self, node):
        node = self.generic_visit(node)

        if len(node.targets) != 1:
            return node

        target = node.targets[0]

        if not isinstance(target, (ast.Tuple, ast.List)):
            return node

        elements = target.elts

        stars = [
            i for i, element in enumerate(elements)
            if isinstance(element, ast.Starred)
        ]

        if len(stars) != 1:
            return node

        index = stars[0]
        before = index
        after = len(elements) - index - 1

        temp = "_sx_unpack_" + uuid.uuid4().hex

        statements = ast.parse(
            f"{temp} = list(None)\n"
            f"if len({temp}) < {before + after}:\n"
            f"    raise ValueError('not enough values to unpack')"
        ).body

        statements[0].value.args[0] = node.value

        for i, element in enumerate(elements):

            if isinstance(element, ast.Starred):

                value = ast.parse(
                    f"{temp}[{before}:" +
                    (f"-{after}]" if after else "]"),
                    mode="eval"
                ).body

                destination = element.value

            else:

                position = (
                    i if i < index
                    else i - len(elements)
                )

                value = ast.parse(
                    f"{temp}[{position}]",
                    mode="eval"
                ).body

                destination = element

            statements.append(
                ast.Assign(
                    targets=[destination],
                    value=value
                )
            )

        return [
            ast.copy_location(statement, node)
            for statement in statements
        ]


def transform_unpacking(tree):
    tree = UnpackingTransformer().visit(tree)
    return ast.fix_missing_locations(tree)
