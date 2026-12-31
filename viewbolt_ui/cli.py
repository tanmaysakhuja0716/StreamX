import argparse
import sys
from pathlib import Path

from viewbolt_ui import __version__


def main():
    parser = argparse.ArgumentParser(
        prog="viewbolt",
        description="ViewBolt Python Frontend Framework"
    )

    parser.add_argument(
        "--version",
        action="version",
        version=f"ViewBolt {__version__}"
    )

    commands = parser.add_subparsers(dest="command")

    run = commands.add_parser("run")

    run.add_argument("file")
    run.add_argument("--port", type=int, default=8765)
    run.add_argument("--no-browser", action="store_true")
    run.add_argument(
        "--debug",
        action="store_true",
        help="Enable detailed ViewBolt diagnostics"
    )

    build = commands.add_parser(
        "build",
        help="Generate a standalone production website"
    )

    build.add_argument("file")

    build.add_argument(
        "--output", "-o",
        default="dist",
        help="Production output directory"
    )

    build.add_argument(
        "--base-path",
        default="/",
        help="Deployment base path, e.g. /myapp/"
    )

    args = parser.parse_args()

    if args.command == "run":

        from viewbolt_ui.devserver import run_server

        run_server(
            app_file=args.file,
            port=args.port,
            open_browser=not args.no_browser,
            debug=args.debug
        )

    elif args.command == "build":

        from viewbolt_ui.builder import build_app

        try:
            build_app(
                app_file=args.file,
                output=args.output,
                base_path=args.base_path
            )

        except Exception as error:
            parser.exit(
                1,
                f"ViewBolt build failed: {error}\\n"
            )

    else:
        parser.print_help()