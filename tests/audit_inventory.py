"""Inventory Markdown examples and external URLs; do not execute arbitrary snippets."""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
out = root / "audit-output"
out.mkdir(exist_ok=True)
diagrams = out / "diagrams"
diagrams.mkdir(exist_ok=True)
# Remove only generated diagram artifacts so repeated audits cannot retain obsolete examples.
for pattern in ('diagram-*.mmd', 'diagram-*.svg'):
    for stale in diagrams.glob(pattern):
        stale.unlink()
urls = {}
# Inventory examples as data; never execute arbitrary tutorial snippets.
examples = []
# Stable traversal makes numbered diagram files reproducible for an unchanged corpus.
for path in sorted(root.rglob("*.md")):
    if any(part in (".git", "node_modules", "audit-output", "dist", ".astro", "site-source") for part in path.parts):
        continue
    rel = str(path.relative_to(root))
    source = path.read_text(encoding="utf-8-sig")
    for match in re.finditer(r'https?://[^\s<>"\x60)\]]+', source):
        url = match.group().rstrip(".,;")
        urls.setdefault(url, []).append(rel + ":" + str(source.count("\n", 0, match.start()) + 1))
    for match in re.finditer(r"(?m)^ {0,3}(`{3,}|~{3,})([^\n]*)\n([\s\S]*?)^ {0,3}\1[ \t]*$", source):
        lang = match.group(2).strip().lower()
        body = match.group(3)
        item = {"file": rel, "line": source.count("\n", 0, match.start()) + 1, "language": lang, "body": body}
        if lang == "mermaid":
            name = f"diagram-{len(list(diagrams.glob('*.mmd'))):04}.mmd"
            (diagrams / name).write_text(body, encoding="utf-8")
            item["diagram"] = name
        examples.append(item)
# URLs retain source locations; examples retain language and body for manual review.
(out / "urls.json").write_text(json.dumps(urls, indent=2), encoding="utf-8")
(out / "examples.json").write_text(json.dumps(examples, indent=2), encoding="utf-8")
print(f"{len(urls)} unique URL candidates; {len(examples)} fenced examples; {len(list(diagrams.glob('*.mmd')))} diagrams")
