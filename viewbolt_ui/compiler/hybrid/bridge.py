from .router import BRYTHON_MODULES


def generate_bridge_source(modules, packages=()):
    required = sorted(set(modules))

    if not required:
        return ""

    unknown = set(required) - BRYTHON_MODULES.union(packages)

    if unknown:
        raise ValueError(
            f"Unsupported hybrid modules: {unknown}"
        )

    imports = "\n".join(
        f"import {name} as _sx_module_{i}" for i, name in enumerate(required)
    )

    registry = "MODULE_REGISTRY = {" + ", ".join(
        repr(name) + ": " + f"_sx_module_{i}"
        for i, name in enumerate(required)
    ) + "}"

    bridge = '''
    from browser import window
    import json

    objects = {}
    next_id = 0

    def public_name(name):
        if not isinstance(name, str) or name.startswith("_"):
            raise ValueError("Private member access is unsupported")
        return name

    def encode(value):
        global next_id

        if isinstance(value, list):
            return [encode(item) for item in value]

        if isinstance(value, dict):
            return {
                key: encode(item)
                for key, item in value.items()
            }

        try:
            json.dumps(value)
            return value
        except (TypeError, ValueError):
            for object_id, existing in objects.items():
                if existing is value:
                    return {"__viewbolt_object__": object_id}

            next_id += 1
            objects[next_id] = value
            return {"__viewbolt_object__": next_id}

    def decode(value):
        if isinstance(value, dict):
            if "__viewbolt_object__" in value:
                return objects[value["__viewbolt_object__"]]

            return {
                key: decode(item)
                for key, item in value.items()
            }

        if isinstance(value, list):
            return [decode(item) for item in value]

        return value

    def success(result, **extra):
        return json.dumps({
            "success": True,
            "result": result,
            **extra
        })

    def execute_python(payload):
        try:
            data = json.loads(payload)
            operation = data.get("operation", "call")

            if operation == "unary":
                value = decode(data["value"])
                op = data["operator"]

                if op == "neg":
                    return success(encode(-value))

                if op == "pos":
                    return success(encode(+value))

                if op == "abs":
                    return success(encode(abs(value)))

                raise ValueError("Unsupported unary operation")

            if operation == "binary":
                left = decode(data["left"])
                right = decode(data["right"])
                op = data["operator"]

                if op == "add":
                    return success(encode(left + right))

                if op == "eq":
                    return success(encode(left == right))

                if op == "sub":
                    return success(encode(left - right))

                if op == "mul":
                    return success(encode(left * right))

                if op == "div":
                    return success(encode(left / right))

                if op == "floor":
                    return success(encode(left // right))

                if op == "mod":
                    return success(encode(left % right))

                if op == "pow":
                    return success(encode(left ** right))

                if op == "lt":
                    return success(encode(left < right))

                if op == "le":
                    return success(encode(left <= right))

                if op == "gt":
                    return success(encode(left > right))

                if op == "ge":
                    return success(encode(left >= right))

                if op == "iadd":
                    left += right
                    return success(encode(left))

                if op == "isub":
                    left -= right
                    return success(encode(left))

                if op == "imul":
                    left *= right
                    return success(encode(left))

                if op == "idiv":
                    left /= right
                    return success(encode(left))

                if op == "ifloor":
                    left //= right
                    return success(encode(left))

                if op == "imod":
                    left %= right
                    return success(encode(left))

                if op == "ipow":
                    left **= right
                    return success(encode(left))

                raise ValueError("Unsupported binary operation")

            if operation == "count":
                return success(len(objects))

            if operation == "release":
                objects.pop(data["object_id"], None)
                return success(None)

            if "object_id" in data:
                owner = objects[data["object_id"]]
            else:
                owner = MODULE_REGISTRY[data["module"]]

            if operation == "protocol":
                action = data["action"]

                if action == "len":
                    return success(len(owner))

                if action == "str":
                    return success(str(owner))

                if action == "repr":
                    return success(repr(owner))

                if action == "bool":
                    return success(bool(owner))

                if action == "contains":
                    item = decode(data["item"])
                    return success(item in owner)

                if action == "getitem":
                    key = decode(data["key"])
                    return success(encode(owner[key]))

                if action == "setitem":
                    key = decode(data["key"])
                    value = decode(data["value"])
                    owner[key] = value
                    return success(None)

                if action == "iter":
                    return success(encode(iter(owner)))

                if action == "next":
                    try:
                        value = next(owner)

                        return success({
                            "done": False,
                            "value": encode(value)
                        })

                    except StopIteration:
                        return success({
                            "done": True,
                            "value": None
                        })

                raise ValueError(
                    "Unsupported object protocol: " + action
                )



            if operation == "cache_key":
                cls = type(owner)

                if (
                    "decimal" in MODULE_REGISTRY
                    and cls is MODULE_REGISTRY["decimal"].Decimal
                ):
                    return success(["decimal", str(owner)])

                if (
                    "fractions" in MODULE_REGISTRY
                    and cls is MODULE_REGISTRY["fractions"].Fraction
                ):
                    return success([
                        "fraction",
                        str(owner.numerator),
                        str(owner.denominator)
                    ])

                return success(None)

            if operation == "deepcopy":
                import copy
                cloned = copy.deepcopy(owner)
                return success(encode(cloned))

            if operation == "member":
                name = public_name(data["attribute"])
                value = getattr(owner, name)

                if callable(value):
                    return success({"kind": "method"})

                return success({
                    "kind": "value",
                    "value": encode(value)
                })

            if operation == "set":
                name = public_name(data["attribute"])
                setattr(owner, name, decode(data["value"]))
                return success(None)

            args = decode(data.get("args", []))
            kwargs = decode(data.get("kwargs", {}))

            name = public_name(data["function"])
            function = getattr(owner, name)

            result = function(*args, **kwargs)

            return success(
                encode(result),
                updated_args=[encode(arg) for arg in args],
                updated_kwargs={
                    key: encode(value)
                    for key, value in kwargs.items()
                }
            )

        except Exception as error:
            import traceback
            traceback.print_exc()

            return json.dumps({
                "success": False,
                "error": traceback.format_exc(),
                "error_type": type(error).__name__,
                "error_message": str(error),
                "zero_division": isinstance(error, ZeroDivisionError),
                "type_error": isinstance(error, TypeError),
                "value_error": isinstance(error, ValueError)
            })

    window.viewbolt_python = execute_python
    '''


    import textwrap

    return (
        """
import itertools

if not hasattr(itertools, "pairwise"):

    def _sx_pairwise(iterable):
        iterator = iter(iterable)

        try:
            previous = next(iterator)
        except StopIteration:
            return

        for current in iterator:
            yield (previous, current)
            previous = current

    itertools.pairwise = _sx_pairwise

"""
        + imports + chr(10)
        + registry + "\n"
        + textwrap.dedent(bridge)
    )
