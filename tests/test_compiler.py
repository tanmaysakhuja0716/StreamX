import ast

from viewbolt_ui.compiler.browser_transcrypt import (
    normalize_enumerate,
    NavigationTransformer
)

from viewbolt_ui.compiler.exception_transformer import (
    transform_exception_operations
)


def test_enumerate():
    source = """
for i, item in enumerate(items):
    print(i, item)
"""
    result = normalize_enumerate(source)
    assert "list(enumerate(items))" in result


def test_enumerate_zip():
    source = """
for i, (a, b) in enumerate(zip(x, y)):
    print(i, a, b)
"""
    result = normalize_enumerate(source)
    assert "list(enumerate(zip(x, y)))" in result


def test_enumerate_start():
    source = """
for i, item in enumerate(items, start=1):
    print(i, item)
"""
    result = normalize_enumerate(source)
    assert "list(enumerate(items, start=1))" in result


def test_zip_unchanged():
    source = """
for a, b in zip(x, y):
    print(a, b)
"""
    result = normalize_enumerate(source)
    assert "list(zip" not in result


def test_nested_equality():
    source = "result = [[1, 2]] == [[1, 2]]"
    result = transform_exception_operations(source)
    assert "_sx_deep_equal(" in result


def test_dictionary_lookup():
    source = 'result = data["name"]'
    result = transform_exception_operations(source)
    assert "_sx_checked_getitem(data, " in result


def test_direct_navigation():
    tree = ast.parse("""
st = __viewbolt_adapter
pg = st.navigation(pages)
pg.run()
""")
    transformer = NavigationTransformer(tree.body)
    tree = transformer.visit(tree)

    assert transformer.changed
    assert isinstance(tree.body[-1].value, ast.Await)


def test_conditional_navigation():
    tree = ast.parse("""
st = __viewbolt_adapter
if logged_in:
    pg = st.navigation(private_pages)
else:
    pg = st.navigation(public_pages)
pg.run()
""")
    transformer = NavigationTransformer(tree.body)
    tree = transformer.visit(tree)

    assert transformer.changed
    assert isinstance(tree.body[-1].value, ast.Await)


def test_unrelated_run():
    tree = ast.parse("""
st = __viewbolt_adapter
worker.run()
""")
    transformer = NavigationTransformer(tree.body)
    transformer.visit(tree)

    assert not transformer.changed
