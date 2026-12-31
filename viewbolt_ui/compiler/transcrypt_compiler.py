
import ast
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT.parent / "examples" / "viewbolt_test.py"
OUTPUT = ROOT / "renderer" / "transcrypt_output"

def compile_logic():
    source = SOURCE.read_text(encoding="utf-8")

    tree = ast.parse(source)

    filtered = []

    for node in tree.body:
        if isinstance(node, ast.Import):
            if all(item.name == "streamlit" for item in node.names):
                continue

        if isinstance(node, ast.ImportFrom):
            raise ValueError("Imports not supported in this test yet")

        filtered.append(node)

    tree.body = filtered

    logic_source = ast.unparse(tree)

    OUTPUT.mkdir(parents=True, exist_ok=True)

    logic_file = ROOT.parent / "examples" / "logic_test.py"
    logic_file.write_text(logic_source, encoding="utf-8")

    subprocess.run(
        [
            "python", "-m", "transcrypt",
            "-b", "-m", "-n",
            str(logic_file)
        ],
        cwd=ROOT,
        check=True
    )

    print("Transcrypt compilation completed!")


if __name__ == "__main__":
    compile_logic()
