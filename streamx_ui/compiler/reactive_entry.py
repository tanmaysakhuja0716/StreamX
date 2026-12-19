"""Analyze apps by default. Keep runApp available for full execution."""
import json
import ast
import re
import os
from .reactive_http import lower_http

from .reactive_blocks import build_blocks
from .reactive_tracking import tracked_exports
from .reactive_events import lower_events
from .reactive_sections import lower_sections, Unsupported


def advanced_enabled():
    """Shared by plan selection and the build cache."""
    return os.environ.get("STREAMX_ADVANCED", "1").strip() == "1"


def reactive_exports(source, *, local_files=None):
    """Use the same eligibility checks for unmarked and marked apps.

    Preserve input line numbers. The first-line full directive bypasses
    analysis, including HTTP lowering, while retaining browser diagnostics.
    """
    ast.parse(source)  # Syntax errors must still reach the normal diagnostics.
    if source.partition("\n")[0].strip() == "# streamx: full":
        return "\n\nsx_reactive_reason = 'Full rerun requested by directive'\n"
    try:
        return _exports(source, local_files)
    except Unsupported as error:
        return "\n\nsx_reactive_reason = " + repr(str(error)) + "\n"
    except Exception as error:
        # Optional analysis must not break an otherwise valid app.
        return "\n\nsx_reactive_reason = " + repr("Analyzer fallback: " + type(error).__name__) + "\n"


def _exports(source, local_files=None):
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
        if advanced_enabled() and not network and not events:
            try:
                from .reactive_advanced import plan
                if local_files and any(isinstance(s, ast.ImportFrom) for s in ast.parse(source).body):
                    from .reactive_local import local_plan
                    return local_plan(source, *local_files)
                return plan(source)
            except Exception:
                # A declined plan or missing optional dependency must leave
                # the original full-rerun diagnostics and behavior intact.
                pass
        # The analyzer reports lines in the lowered program. Restore source
        # positions for sections and request/display pairs where available.
        match = re.match(r"line (\d+): ", reason)
        if match and lines:
            original = lines.get(int(match[1]))
            prefix = f"line {original}: " if original else ""
            reason = prefix + reason[match.end():]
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
