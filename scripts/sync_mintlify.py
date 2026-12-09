"""Refresh Mintlify section pages from the original GitHub README files."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
DIRS = ["advanced-git", "debugging", "repository-management", "internals", "github", "real-world-scenarios", "docs", "resources"]
for directory in DIRS:
    source = ROOT / directory / "README.md"
    target = source.with_name("index.md")
    content = re.sub(r"\]\(([^)\s]*?)README\.md(?=[)#])", r"](\1index.md", source.read_text(encoding="utf-8"))
    if "--check" in sys.argv:
        if target.read_text(encoding="utf-8") != content:
            raise SystemExit(f"Outdated: {target}")
    else:
        target.write_text(content, encoding="utf-8")
