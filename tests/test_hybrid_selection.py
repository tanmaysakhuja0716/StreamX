import json
from viewbolt_ui.builder import build_app


def test_hybrid_selection(tmp_path):
    root = tmp_path / "src"
    root.mkdir()
    normal = root / "normal.py"
    normal.write_text("import viewbolt as st\nimport math, random\nst.write(math.sqrt(25))\n")
    app = root / "app.py"
    app.write_text("import viewbolt as st\nimport decimal\nst.write(str(decimal.Decimal('2.5')))\n")

    def check(entry, label, modules):
        site = build_app(entry, tmp_path / label)
        config, = site.rglob("hybrid_config.json")
        data = json.loads(config.read_text())
        assert data["modules"] == modules, data["modules"]
        assert data["enabled"] == bool(modules)

    check(normal, "normal", [])
    check(app, "hybrid", ["decimal"])
    (root / "unused.py").write_text("invalid syntax!")
    (root / "helper.py").write_text("import heapq\ndef value():\n    return heapq.nsmallest(1, [3, 1])\n")
    app.write_text("import viewbolt as st\nfrom helper import value\nst.write(value())\n")
    check(app, "indirect", ["heapq"])
    check(normal, "again", [])


def test_page_and_package(tmp_path):
    from viewbolt_ui.compiler.library_validation import validate_application_libraries
    files = {
        "app.py": 'import viewbolt as st\np = st.Page("page.py")',
        "page.py": "from pkg.helper import value",
        "pkg/__init__.py": "import decimal",
        "pkg/helper.py": "from .inner import value",
        "pkg/inner.py": "value = 5",
        "unused.py": "import fractions",
    }
    for name, text in files.items():
        path = tmp_path / name
        path.parent.mkdir(exist_ok=True)
        path.write_text(text)
    selected = validate_application_libraries(
        files["app.py"], tmp_path, tmp_path / "app.py", tmp_path.rglob("*.py")
    )
    assert set(selected) == {tmp_path / name for name in files if name != "unused.py"}
