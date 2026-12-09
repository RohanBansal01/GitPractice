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
GITHUB = "https://github.com/RohanBansal01/GitPractice/blob/master/"

def slug(name):
    return name.removesuffix("/README.md") if name.endswith("/README.md") else name.removesuffix(".md")

def main():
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
            source = "\n[Explore the learning experience](/GitPractice/) · [Open the interactive playground](/GitPractice/playground/)\n\n" + source
        dest = DOCS / ("introduction.md" if name == "README.md" else slug(name).lower() + ".md")
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text("---\ntitle: " + json.dumps(title) + "\ndescription: " + json.dumps("Learn " + title + " with GitPractice, a free Git and GitHub guide.") + "\n---\n\n" + source, encoding="utf-8")
    assert len(list(DOCS.rglob("*.md"))) == len(PATHS) + 5
    shutil.copyfile(WEB / "home.mdx", DOCS / "index.mdx")
    shutil.copyfile(WEB / "course.mdx", DOCS / "course.mdx")
    (DOCS / "learn.mdx").write_text("---\ntitle: Learning experience\ntemplate: splash\n---\n\n[Visit the GitPractice homepage](/GitPractice/)\n", encoding="utf-8")
    shutil.copyfile(WEB / "playground.mdx", DOCS / "playground.mdx")
    for asset in ["favicon.svg", "git-cheat-sheet.txt"]:
        shutil.copyfile(WEB / "assets" / asset, PUBLIC / asset)
    for name in ["llms.txt", "llms-full.txt", "codemeta.json", "CITATION.cff", "LICENSE", "social-preview.svg"]:
        shutil.copyfile(SOURCE / name, PUBLIC / name)

if __name__ == "__main__":
    main()
