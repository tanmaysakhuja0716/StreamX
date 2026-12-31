import ast
import re


SECRET_NAMES = re.compile(
    r"(?:^|_)(?:"
    r"api_key|apikey|password|passwd|"
    r"secret|secret_key|private_key|"
    r"access_token|refresh_token|auth_token|"
    r"client_secret|credential|credentials"
    r")(?:$|_)",
    re.IGNORECASE
)


def scan_secrets(source, filename):
    tree = ast.parse(source)
    findings = set()

    def check(name, value, line):
        if not SECRET_NAMES.search(name):
            return

        if not isinstance(value, ast.Constant):
            return

        if not isinstance(value.value, str):
            return

        if not value.value.strip():
            return

        findings.add((line, name))

    for node in ast.walk(tree):

        if isinstance(node, ast.Assign):
            for target in node.targets:
                if isinstance(target, ast.Name):
                    check(
                        target.id,
                        node.value,
                        node.lineno
                    )

        elif isinstance(node, ast.AnnAssign):
            if isinstance(node.target, ast.Name):
                check(
                    node.target.id,
                    node.value,
                    node.lineno
                )

        elif isinstance(node, ast.Dict):
            for key, value in zip(node.keys, node.values):
                if (
                    isinstance(key, ast.Constant)
                    and isinstance(key.value, str)
                ):
                    check(
                        key.value,
                        value,
                        node.lineno
                    )

        elif isinstance(node, ast.keyword):
            if node.arg:
                check(
                    node.arg,
                    node.value,
                    node.lineno
                )

    for line, name in sorted(findings):
        print(
            f"[ViewBolt Security Warning] "
            f"{filename}:{line} - "
            f"Possible hardcoded secret: {name!r}. "
            "Browser code is public. "
            "Keep private credentials on your backend."
        )

    return len(findings)
