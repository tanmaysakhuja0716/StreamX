import ast


def build_dependency_graph(sources):
    graph = {
        name: set()
        for name in sources
    }

    for name, source in sources.items():

        try:
            tree = ast.parse(
                source,
                filename=name + ".py"
            )

        except SyntaxError as error:
            raise ValueError(
                f"Invalid Python Syntax | Module: {name} "
                f"| Line {error.lineno}: {error.msg}"
            ) from None

        for node in tree.body:

            if isinstance(node, ast.Import):

                for alias in node.names:
                    if alias.name in sources:
                        graph[name].add(alias.name)

            elif isinstance(node, ast.ImportFrom):

                module = node.module or ""

                if module in sources:
                    graph[name].add(module)

                for alias in node.names:

                    candidate = module + "." + alias.name

                    if candidate in sources:
                        graph[name].add(candidate)

    return graph


def validate_module_dependencies(sources, entry=None):

    graph = build_dependency_graph(sources)

    visited = set()
    active = set()
    stack = []

    def visit(name):

        if name in active:

            index = stack.index(name)

            cycle = stack[index:] + [name]

            raise ValueError(
                "Invalid ViewBolt Import: Circular dependency | "
                + " -> ".join(cycle)
            )

        if name in visited:
            return

        active.add(name)
        stack.append(name)

        for dependency in sorted(graph[name]):
            visit(dependency)

        stack.pop()
        active.remove(name)
        visited.add(name)

    if entry is not None and entry in graph:
        visit(entry)
    else:
        for name in sorted(graph):
            visit(name)

    return graph
