"""Create a clean starter and print the prompt for one independent session."""
import argparse
import json
from html import escape
from pathlib import Path

protocol = json.loads(Path(__file__).with_name("protocol.json").read_text())
cases = {case["id"]: case for case in protocol["cases"]}
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("case", choices=cases)
parser.add_argument("condition", choices=["baseline", "guide"])
parser.add_argument("workspace", type=Path)
args = parser.parse_args()
args.workspace.mkdir(parents=True, exist_ok=True)
if any(args.workspace.iterdir()):
    parser.error("workspace must be empty")
case = cases[args.case]
options = "".join(f"<option>{escape(item)}</option>" for item in case["items"])
page = f"""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{case['title']}</title><style>body{{color:{case['ink']};background:{case['paper']};font:16px system-ui}}</style>
<main><h1>{case['title']}</h1><form><label>Choose <select>{options}</select></label>
<button>{case['action']}</button></form><output aria-live="polite"></output></main>
<script>document.querySelector('form').onsubmit=e=>{{e.preventDefault();document.querySelector('output').textContent='Confirmed: '+document.querySelector('select').value}}</script></html>"""
(args.workspace / "index.html").write_text(page, encoding="utf-8")
print(f"{protocol['brief']} Audience: {case['audience']}.")
if args.condition == "guide":
    print("Use https://github.com/Ameya79/chaff/tree/" + protocol["guideCommit"])
