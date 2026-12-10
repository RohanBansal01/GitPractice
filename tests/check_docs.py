"""Check common Markdown link targets and balanced fenced blocks.

This intentionally does not implement the complete GitHub Markdown parser.
Heading fragments are checked heuristically and reported as advisory warnings.
External URLs, HTML links and Mermaid rendering need separate validation.
"""
import re
import unicodedata
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
errors = []
anchor_warnings = []
files = sorted(p for p in ROOT.rglob("*.md") if not {".git", "node_modules", "dist", ".astro"}.intersection(p.relative_to(ROOT).parts))
def anchors(path):
    """Return candidate GitHub-style fragment IDs from a Markdown file.

    Normalize Unicode headings, suffix duplicate slugs and include explicit
    anchors. Ignore fenced examples. This heuristic is advisory, not a full
    GitHub Markdown parser; missing files and unclosed fences fail separately.
    """
    result = set()
    counts = {}
    fence = None
    for line in path.read_text(encoding="utf-8-sig").splitlines():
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
        heading = re.match(r"^\s{0,3}#{1,6}\s+(.+?)\s*$", line)
        if heading:
            value = re.sub(r"\s+#+$", "", heading.group(1)).lower()
            value = "".join(c for c in value if c in "-_ " or unicodedata.category(c)[0] in "LMN")
            slug = value.replace(" ", "-")
            n = counts.get(slug, 0)
            counts[slug] = n + 1
            result.add(slug if n == 0 else f"{slug}-{n}")
        result.update(re.findall(r'<a\s+(?:id|name)=["\']([^"\']+)["\']', line))
    return result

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
            if url.scheme or url.netloc:
                continue
            target = path if not url.path else ((ROOT / unquote(url.path.lstrip("/"))) if url.path.startswith("/") else (path.parent / unquote(url.path)))
            if not target.exists():
                errors.append(f"{path.relative_to(ROOT)}:{number}: missing {match.group(1)}")
            elif url.fragment and target.is_file() and target.suffix.lower() == ".md":
                if unquote(url.fragment) not in anchors(target):
                    anchor_warnings.append(f"{path.relative_to(ROOT)}:{number}: review anchor {match.group(1)}")
    if fence:
        errors.append(f"{path.relative_to(ROOT)}: unclosed fence")
# Curriculum entry points must link directly to their core chapters.
required = {
    "gitpractice-roadmap.md": ["basic-commands.md", "branching.md", "stashing.md", "rebasing.md", "conflicts.md", "git-workflow.md", "git-internals.md", "disaster-recovery.md", "advanced-curriculum.md"],
    "advanced-curriculum.md": ["gitpractice-roadmap.md", "advanced-git/README.md", "debugging/README.md", "repository-management/README.md", "internals/README.md", "github/README.md", "real-world-scenarios/README.md"],
}
for source, destinations in required.items():
    content = (ROOT / source).read_text(encoding="utf-8")
    for destination in destinations:
        if f"]({destination})" not in content:
            errors.append(f"{source}: missing curriculum link {destination}")
if "/GitPractice/playground/" in (ROOT / "README.md").read_text(encoding="utf-8"):
    errors.append("README.md: retired playground link")
print(f"Scanned {len(files)} Markdown files")
for error in errors:
    print(error)
for warning in anchor_warnings:
    print(warning)
print(f'{len(anchor_warnings)} heading-anchor warnings (advisory)')
sys.exit(bool(errors))
