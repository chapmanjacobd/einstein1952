#!/usr/bin/env python3
"""Bundle the source files into one self-contained HTML file.

Usage:
    python3 build.py [OUTPUT_HTML]

With no argument, writes einstein-1952.html next to this script.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
DEFAULT_OUT = os.path.join(ROOT, "einstein-1952.html")


def read(name: str) -> str:
    with open(os.path.join(SRC, name), "r", encoding="utf-8") as f:
        return f.read()


def main() -> None:
    out_path = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_OUT
    html = read("template.html")
    replacements = {
        "/*__CSS__*/": read("style.css"),
        "/*__MIDI_DATA__*/": read("midi_data.js"),
        "/*__SVG__*/": read("svg.js"),
        "/*__MIDI__*/": read("midi.js"),
        "/*__DATA_ADVISORS__*/": read("data_advisors.js"),
        "/*__DATA_MAIN__*/": read("data_main.js"),
        "/*__DATA_KIBBUTZ__*/": read("data_kibbutz.js"),
        "/*__DATA_END__*/": read("data_end.js"),
        "/*__APP__*/": read("app.js"),
    }
    for key, value in replacements.items():
        if key not in html:
            print("missing placeholder", key, file=sys.stderr)
            sys.exit(1)
        html = html.replace(key, value)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
    words = len(re.findall(r"[A-Za-z’'\-]+", html))
    print(f"wrote {out_path}: {len(html):,} chars, {len(html.encode('utf-8')):,} bytes, ~{words:,} word tokens")
    for name in ["style.css", "midi_data.js", "svg.js", "midi.js", "data_advisors.js", "data_main.js", "data_kibbutz.js", "data_end.js", "app.js"]:
        print(f"  {name}: {len(read(name)):,} chars")


if __name__ == "__main__":
    main()
