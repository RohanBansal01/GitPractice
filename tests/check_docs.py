"""Check common Markdown link targets and balanced fenced blocks.

This intentionally does not implement the complete GitHub Markdown parser.
External URLs, HTML links and Mermaid rendering need separate validation.
"""
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
errors = []
files = sorted(p for p in ROOT.rglob("*.md") if ".git" not in p.parts)
for path in files:
    fence = None
    for number, line in enumerate(path.read_text(encoding="utf-8-sig").splitlines(), 1):
        marker = re.match(r"^\s{0,3}(`{3,}|~{3,})(.*)$", line)
        if marker:
            token, tail = marker.groups()
            if fence is None:
                fence = token
            elif token[0] == fence[0] and len(token) >= len(fence) and not tail.strip():
                fence = None
            continue
        if fence:
            continue
        for match in re.finditer(r"\]\(([^\s()]+)\)", line):
            url = urlsplit(match.group(1))
            if url.scheme or url.netloc or not url.path:
                continue
            target = (ROOT / unquote(url.path.lstrip("/"))) if url.path.startswith("/") else (path.parent / unquote(url.path))
            if not target.exists():
                errors.append(f"{path.relative_to(ROOT)}:{number}: missing {match.group(1)}")
    if fence:
        errors.append(f"{path.relative_to(ROOT)}: unclosed fence")
print(f"Scanned {len(files)} Markdown files")
for error in errors:
    print(error)
sys.exit(bool(errors))
