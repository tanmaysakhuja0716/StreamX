"""Analyze apps by default. Keep runApp available for full execution."""
import json
import ast
import re
import os
from .reactive_http import lower_http
from .reactive_widgets import normalize_inputs, annotate

from .reactive_blocks import build_blocks
from .reactive_tracking import tracked_exports
from .reactive_events import lower_events
from .reactive_sections import lower_sections, Unsupported


def advanced_enabled():
    """Shared by plan selection and the build cache."""
    return os.environ.get("VIEWBOLT_ADVANCED", "1").strip() == "1"


def reactive_exports(source, *, local_files=None):
    """Use the same eligibility checks for unmarked and marked apps.

    Preserve input line numbers. The first-line full directive bypasses
    analysis, including HTTP lowering, while retaining browser diagnostics.
    """
    ast.parse(source)  # Syntax errors must still reach the normal diagnostics.
    if source.partition("\n")[0].strip() == "# viewbolt: full":
        return "\n\nsx_reactive_reason = 'Full rerun requested by directive'\n"
    try:
        return _exports(source, local_files)
    except Unsupported as error:
        return "\n\nsx_reactive_reason = " + repr(str(error)) + "\n"
    except Exception as error:
        # Optional analysis must not break an otherwise valid app.
        return "\n\nsx_reactive_reason = " + repr("Analyzer fallback: " + type(error).__name__) + "\n"


def _exports(source, local_files=None):
    from .reactive_realtime import lower_realtime
    live = lower_realtime(source)
    network = None if live else lower_http(source)
    guards, lines = {}, {}
    if live:
        lowered, events, lines, live_spec = live
    elif network:
        lowered, events, lines = network[0], {}, network[2]
    else:
        lowered, events = lower_events(source)
    if not (network or events or live):
        try:
            lowered, guards, lines = lower_sections(lowered)
        except Unsupported:
            lowered = source
    specs = {}
    if not network:
        lowered, specs, lines = normalize_inputs(lowered, lines)
        if any(target in guards and "disabled_by" in meta for target, meta in specs.items()):
            raise Unsupported("dynamic disabled on conditional widgets needs full rerun")
    elif any(isinstance(n, ast.Attribute) and n.attr == "button"
             for n in ast.walk(ast.parse(lowered))):
        raise Unsupported("unbound HTTP button needs full rerun")
    callbacks = None
    if not (network or events or guards or live) and advanced_enabled() and (
            "on_click" in lowered or "on_change" in lowered):
        from .reactive_callbacks import lower_callbacks
        callbacks = lower_callbacks(lowered, specs, lines)
        if callbacks:
            lowered, events, lines = callbacks
    program = build_blocks(lowered, session_inputs={
        item["key"]: name for name, item in events.items() if item["role"] == "state"
    }, allow_captures=advanced_enabled())
    reason = program.fallback_reason
    if not reason and not program.graph.inputs and not events and not network and not live:
        reason = "No tracked widgets"
    if reason:
        detail = "region planner disabled" if not advanced_enabled() else "specialized UI plan"
        if advanced_enabled() and not (network or events or guards or live):
            from .reactive_advanced import Decline, plan
            try:
                if local_files and any(isinstance(s, ast.ImportFrom) for s in ast.parse(source).body):
                    from .reactive_local import local_plan
                    return local_plan(lowered, *local_files, widget_specs=specs, line_map=lines)
                return plan(lowered, widget_specs=specs, line_map=lines)
            except (Decline, Unsupported) as exc:
                detail = str(exc) or "unsupported region or value shape"
            except Exception as exc:
                detail = "region planner error " + type(exc).__name__
        # The analyzer reports lines in the lowered program. Restore source
        # positions for sections and request/display pairs where available.
        match = re.match(r"line (\d+): ", reason)
        if match and lines:
            original = lines.get(int(match[1]))
            prefix = f"line {original}: " if original else ""
            reason = prefix + reason[match.end():]
        return ("\n\nsx_reactive_reason = " + repr(reason)
                + "\nsx_reactive_detail = " + repr(detail) + "\n")

    # Use an ordinary string across the Transcrypt boundary so keys and
    # null values survive the conversion without Python dictionary methods.
    metadata, functions = tracked_exports(program)
    if callbacks:
        metadata["planner"] = "callbacks"
    annotate(metadata, specs)
    if live:
        if not all(specs.get(t, {}).get("pulse") for t in live_spec["actions"]):
            raise Unsupported("unbound live action")
        metadata["live"] = live_spec
        metadata["planner"] = "realtime"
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
