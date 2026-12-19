"""Optional exports for the first browser experiment. Keep runApp intact."""
import json
import ast
from .reactive_http import lower_http

from .reactive_blocks import build_blocks
from .reactive_tracking import tracked_exports
from .reactive_events import lower_events
from .reactive_sections import lower_sections, Unsupported


def reactive_exports(source):
    if source.partition("\n")[0].strip() != "# streamx: reactive":
        return ""
    ast.parse(source)  # Keep original syntax errors visible.
    try:
        return _exports(source)
    except Unsupported as error:
        return "\n\nsx_reactive_reason = " + repr(str(error)) + "\n"
    except Exception as error:
        # Optional analysis must not break an otherwise valid app.
        return "\n\nsx_reactive_reason = " + repr("Analyzer fallback: " + type(error).__name__) + "\n"


def _exports(source):
    network = lower_http(source)
    lowered, events = lower_events(source) if not network else (network[0], {})
    guards, lines = {}, {}
    if network:
        lines = network[2]
    elif not events:
        try:
            lowered, guards, lines = lower_sections(lowered)
        except Unsupported:
            lowered = source
    program = build_blocks(lowered, session_inputs={
        item["key"]: name for name, item in events.items() if item["role"] == "state"
    })
    reason = program.fallback_reason
    if not reason and not program.graph.inputs and not events and not network:
        reason = "No tracked widgets"
    if reason:
        return "\n\nsx_reactive_reason = " + repr(reason) + "\n"

    # Use an ordinary string across the Transcrypt boundary so keys and
    # null values survive the conversion without Python dictionary methods.
    metadata, functions = tracked_exports(program)
    for node in metadata["nodes"]:
        if network and node["line"] in network[1]:
            node["http"] = network[1][node["line"]]
        node["line"] = lines.get(node["line"], node["line"])
        if node["target"] in guards:
            node["visible_if"] = guards[node["target"]]
        event = events.get(node["target"])
        if event:
            node["event"] = event
            node["kind"] = "widget"
            metadata["inputs"][node["target"]] = node["id"]
    graph = json.dumps(metadata, separators=(",", ":"))
    names = ", ".join(block.name for block in program.blocks)
    return (
        "\n\n" + functions
        + "\n\nsx_reactive_blocks = [" + names + "]"
        + "\nsx_reactive_graph = " + repr(graph) + "\n"
    )
