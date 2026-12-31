def test_installed_package_discovery(tmp_path):
    import json
    import sys
    from viewbolt_ui.builder import build_app
    from viewbolt_ui.compiler.library_registry import LIBRARY_REGISTRY

    site = tmp_path / "installed"
    meta = site / "sx_demo-1.0.dist-info"
    meta.mkdir(parents=True)
    (meta / "METADATA").write_text("Metadata-Version: 2.1\nName: sx-demo\nVersion: 1.0\n")
    (meta / "RECORD").write_text("demo_module.py,,\n")
    (site / "demo_module.py").write_text("def answer(): return 42\n")
    src = tmp_path / "src"
    src.mkdir()
    app = src / "app.py"
    app.write_text("import viewbolt as st\nimport demo_module\nst.write(demo_module.answer())\n")
    sys.path.insert(0, str(site))
    try:
        build = build_app(app, tmp_path / "dist")
        config, = build.rglob("hybrid_config.json")
        packages = json.loads(config.read_text())["packages"]
        assert packages["versions"] == {"demo_module": "1.0"}
        assert "demo_module" in packages["vfs"]
        assert "demo_module" not in LIBRARY_REGISTRY
    finally:
        sys.path.remove(str(site))
