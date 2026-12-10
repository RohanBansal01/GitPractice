"""Generate Starlight content without changing the source tutorials."""
from pathlib import Path
import json
import re
import shutil
import posixpath
from urllib.parse import urlsplit
from build_site import PATHS, ROOT, SOURCE, main as build_export

WEB = ROOT / "website"
DOCS = WEB / "src/content/docs"
PUBLIC = WEB / "public"
BASE = "/GitPractice/"
SITE = "https://rohanbansal01.github.io/GitPractice/"
DESCRIPTIONS = {
  "README.md": "GitPractice by Rohan Bansal: a free open-source Git and GitHub learning guide with a roadmap, diagrams, commands and practical labs.",
  "basic-commands.md": "Learn Git commands for beginners: initialize repositories, stage files, commit changes, inspect history and work with remotes.",
  "branching.md": "Understand Git branches, HEAD, fast-forward merges and divergent histories with diagrams and practical examples.",
  "conflicts.md": "Learn how to identify and resolve Git merge conflicts, verify resolutions and abort safely.",
  "disaster-recovery.md": "Recover from Git mistakes using reflog, reset, revert and safe recovery workflows.",
  "git-internals.md": "Understand Git objects, references, HEAD, trees, blobs and repository storage.",
  "git-workflow.md": "Learn collaborative Git workflows, remote branches, fetching, merging and pull requests.",
  "gitpractice-roadmap.md": "Follow a structured Git and GitHub learning roadmap from beginner fundamentals to advanced engineering workflows.",
  "rebasing.md": "Understand Git rebase, rewritten commit history, conflict resolution and safe collaboration.",
  "stashing.md": "Learn Git stash, apply, pop and managing temporary working-tree changes.",
  "advanced-curriculum.md": "Explore advanced Git and GitHub topics including debugging, repository management, internals and production scenarios.",
  "github-tricks.md": "Discover GitHub URL tricks, search qualifiers, keyboard shortcuts, CLI recipes and developer productivity tools.",
  "quality-assurance.md": "Explore reproducible Git labs, automated documentation checks and the scope of GitPractice validation.",
  "advanced-git/README.md": "Practice advanced Git commands including reset, restore, revert, cherry-pick, interactive rebase and tags.",
  "debugging/README.md": "Debug Git history with bisect, blame, log, diff, merge-base, grep and rerere.",
  "repository-management/README.md": "Learn Git worktrees, submodules, subtree, sparse checkout, partial clones, hooks and large file management.",
  "internals/README.md": "Explore Git packfiles, refspecs, index internals, transfer protocols, merge strategies and commit signing.",
  "github/README.md": "Learn GitHub Actions, rulesets, branch protection, pull requests, releases, authentication and APIs.",
  "real-world-scenarios/README.md": "Practice real-world Git recovery scenarios including wrong-branch commits, force pushes, hotfixes and production regressions."
}
GITHUB = "https://github.com/RohanBansal01/GitPractice/blob/master/"

def slug(name):
    """Return a route stem for a repository-relative Markdown path.

    Nested README files map to their parent directory; callers handle the root
    README separately and normalize case when publishing.
    """
    return name.removesuffix("/README.md") if name.endswith("/README.md") else name.removesuffix(".md")

def main():
    """Rebuild generated content and public assets from canonical repository files.

    Deletes and recreates DOCS and PUBLIC, converts headings to frontmatter,
    preserves original title anchors and rewrites links outside fenced examples.
    Run before Astro build; missing source files and count mismatches fail CI.
    """
    build_export()
    for directory in (DOCS, PUBLIC):
        if directory.exists():
            shutil.rmtree(directory)
        directory.mkdir(parents=True)
    for name in PATHS + ["CONTRIBUTING.md", "SECURITY.md", "CODE_OF_CONDUCT.md", "DISCOVERABILITY.md", "AGENTS.md"]:
        source = (ROOT / name).read_text(encoding="utf-8")
        title_match = re.search(r"^# +(.+)$", source, re.M)
        title = title_match.group(1).strip().strip("#").strip() if title_match else slug(name).replace("-", " ").title()
        if title_match:
            anchor = re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-")
            source = source[:title_match.start()] + f'<a id="{anchor}"></a>\n' + source[title_match.end():]
        def rewrite(match):
            """Resolve a Markdown link relative to the current source document.

            Published documents become Pages routes; other existing files link to
            GitHub. Preserve external, absolute and unresolved links for validation.
            """
            link = match.group(1)
            parsed = urlsplit(link)
            if parsed.scheme or parsed.netloc or not parsed.path or link.startswith("/"):
                return match.group(0)
            target = posixpath.normpath(posixpath.join(posixpath.dirname(name), parsed.path))
            if target in PATHS + ["CONTRIBUTING.md", "SECURITY.md", "CODE_OF_CONDUCT.md", "DISCOVERABILITY.md", "AGENTS.md"]:
                url = BASE + "introduction/" if target == "README.md" else BASE + slug(target).lower() + "/"
            elif (ROOT / target).is_file():
                url = GITHUB + target
            else:
                return match.group(0)
            return "](" + url + ("#" + parsed.fragment if parsed.fragment else "") + ")"
        # Do not rewrite examples inside fenced code blocks.
        chunks = re.split(r"(^[ \t]*`{3,}[^\n]*\n.*?^[ \t]*`{3,}[ \t]*$)", source, flags=re.M | re.S)
        source = "".join(chunk if i % 2 else re.sub(r"\]\(([^)\s]+)\)", rewrite, chunk) for i, chunk in enumerate(chunks))
        if name == "README.md":
            source = "\n[Explore the learning experience](/GitPractice/) · [Explore interactive learning platforms](/GitPractice/resources/interactive-platforms/)\n\n" + source
        dest = DOCS / ("introduction.md" if name == "README.md" else slug(name).lower() + ".md")
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text("---\ntitle: " + json.dumps(title) + "\ndescription: " + json.dumps(DESCRIPTIONS.get(name, title + " — GitPractice open-source learning resource by Rohan Bansal.")) + "\n---\n\n" + source, encoding="utf-8")
    assert len(list(DOCS.rglob("*.md"))) == len(PATHS) + 5
    shutil.copyfile(WEB / "home.mdx", DOCS / "index.mdx")
    (DOCS / "learn.mdx").write_text("---\ntitle: Learning experience\ntemplate: splash\n---\n\n[Visit the GitPractice homepage](/GitPractice/)\n", encoding="utf-8")
    for asset in ["favicon.svg", "git-cheat-sheet.txt", "googlec00729fd92996018.html"]:
        shutil.copyfile(WEB / "assets" / asset, PUBLIC / asset)
    (PUBLIC / "robots.txt").write_text("User-agent: *\nAllow: /\nSitemap: " + SITE + "sitemap-index.xml\n", encoding="utf-8")
    for name in ["llms.txt", "llms-full.txt", "codemeta.json", "CITATION.cff", "LICENSE", "social-preview.svg"]:
        shutil.copyfile(SOURCE / name, PUBLIC / name)

if __name__ == "__main__":
    main()
