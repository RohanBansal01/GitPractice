"""Stage public learning documents and generate a consolidated AI text export."""
from pathlib import Path
import json
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "site-source"
# Publication allowlist shared with Starlight. Add new learning documents here and in llms.txt.
PATHS = [
    "README.md",
    "basic-commands.md",
    "branching.md",
    "conflicts.md",
    "disaster-recovery.md",
    "git-internals.md",
    "git-workflow.md",
    "gitpractice-roadmap.md",
    "rebasing.md",
    "stashing.md",
    "advanced-curriculum.md",
    "github-tricks.md",
    "quality-assurance.md",
    "advanced-git/README.md",
    "debugging/README.md",
    "repository-management/README.md",
    "internals/README.md",
    "github/README.md",
    "real-world-scenarios/README.md",
    "docs/README.md",
    "resources/README.md",
    "docs/engineering-foundations.md",
    "docs/engineering-vocabulary.md",
    "docs/git-github-shortcuts.md",
    "docs/git-tools-industry-guide.md",
    "docs/github-markdown.md",
    "docs/pull-request-guidelines.md",
    "docs/tickets-and-issue-tracking.md",
    "resources/cheat-sheets.md",
    "resources/git-tools.md",
    "resources/interactive-platforms.md",
    "resources/official-documentation.md",
    "resources/youtube-playlists.md"
]
BASE = "https://github.com/RohanBansal01/GitPractice/blob/master/"

def main():
    """Recreate staging and export the canonical learning corpus without editing sources.

    Reads PATHS and repository metadata; replaces site-source recursively.
    Produces MkDocs-compatible paths and a consolidated text export with source URLs.
    Missing inputs or inconsistent license/index metadata fail the build.
    """
    if SOURCE.exists():
        shutil.rmtree(SOURCE)
    SOURCE.mkdir()
    parts = ["# GitPractice — consolidated learning documents", (ROOT / "LICENSE").read_text(encoding="utf-8")]
    for name in PATHS:
        content = (ROOT / name).read_text(encoding="utf-8")
        parts.extend([f"\n---\nSource: {BASE}{name}\n", content])
        dest = SOURCE / ("index.md" if name == "README.md" else name)
        dest.parent.mkdir(parents=True, exist_ok=True)
        # MkDocs treats README.md as index.md; avoid duplicate home pages.
        import re
        content = re.sub(r"(?<=\()([^\s()]*?)README\.md(?=[)#])", r"\1index.md", content)
        if name.endswith("/README.md"):
            dest = dest.with_name("index.md")
        dest.write_text(content, encoding="utf-8")
    for name in ["CONTRIBUTING.md", "SECURITY.md", "CODE_OF_CONDUCT.md", "DISCOVERABILITY.md", "LICENSE", "llms.txt", "codemeta.json", "CITATION.cff", "social-preview.svg"]:
        shutil.copyfile(ROOT / name, SOURCE / name)
    (SOURCE / "llms-full.txt").write_text("\n".join(parts), encoding="utf-8")
    # Project Pages robots.txt is not authoritative for the host root.
    (SOURCE / "robots.txt").write_text("User-agent: *\nAllow: /\nSitemap: https://rohanbansal01.github.io/GitPractice/sitemap.xml\n", encoding="utf-8")
    metadata = json.loads((ROOT / "codemeta.json").read_text(encoding="utf-8"))
    assert metadata["license"].endswith("/MIT.html")
    for name in PATHS:
        assert name in (ROOT / "llms.txt").read_text(encoding="utf-8"), name

if __name__ == "__main__":
    main()
