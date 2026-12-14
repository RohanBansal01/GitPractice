"""Check actual generated HTML, not merely successful compilation."""
from html.parser import HTMLParser
from pathlib import Path
from build_starlight import ROOT, PATHS, slug

class Page(HTMLParser):
    """Collect headings, links and fragment targets from the actual publish artifact."""
    def __init__(self, html):
        """Parse a complete HTML string and populate heading, link and ID collections.

        Args:
            html: Generated page markup to parse immediately.
        """
        super().__init__()
        self.h1 = 0
        self.links = []
        self.ids = set()
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        """Collect explicit IDs, legacy named anchors and navigation references.

        Args:
            tag: Element name supplied by HTMLParser.
            attrs: Attribute name/value pairs supplied by HTMLParser.
        """
        attributes = dict(attrs)
        if attributes.get("id"):
            self.ids.add(attributes["id"])
        if tag == "a" and attributes.get("name"):
            self.ids.add(attributes["name"])
        if tag == "h1":
            self.h1 += 1
        if tag == "a":
            self.links.append(dict(attrs).get("href", ""))

dist = ROOT / "website/dist"
for name in PATHS:
    route = "introduction" if name == "README.md" else slug(name).lower()
    path = dist / route / "index.html"
    html = path.read_text(encoding="utf-8")
    page = Page(html)
    assert page.h1 == 1, f"{path}: expected one h1, got {page.h1}"
    assert "/GitPractice/" in page.links, f"{path}: missing home link"
home = (dist / "introduction/index.html").read_text(encoding="utf-8")
for marker in ["Project Overview", "Repository Structure", "Installation and Setup", "Table of Contents"]:
    assert marker in home, f"README introduction missing {marker}"
print("Verified README homepage and single H1 on all learning pages.")

assert not (dist / "playground/index.html").exists()
assert (dist / "favicon.svg").is_file()
assert (dist / "git-cheat-sheet.txt").is_file()
assert (dist / "resources/interactive-platforms/index.html").is_file()

landing = (dist / "index.html").read_text(encoding="utf-8")
assert Page(landing).h1 == 1
for marker in ["Master Git.", "gp-landing", "/GitPractice/introduction/", "/GitPractice/resources/interactive-platforms/"]:
    assert marker in landing, f"Missing landing marker: {marker}"

# Validate local stylesheet and script URLs against the actual publish directory.
from urllib.parse import urlsplit, unquote
class Assets(HTMLParser):
    """Assert that project-relative script and stylesheet URLs resolve in dist.

    External assets and other link relations are outside this check's scope.
    """
    def handle_starttag(self, tag, attrs):
        """Validate local script, stylesheet and modulepreload references.

        Args:
            tag: HTML element name supplied by HTMLParser.
            attrs: Attribute name/value pairs supplied by HTMLParser.

        Raises:
            AssertionError: A project-relative asset is absent from dist.
        """
        a = dict(attrs)
        url = a.get("src") if tag == "script" else a.get("href") if tag == "link" and a.get("rel") in ("stylesheet", "modulepreload") else None
        if url and url.startswith("/GitPractice/"):
            target = dist / unquote(urlsplit(url).path.removeprefix("/GitPractice/"))
            assert target.is_file(), f"Missing published asset: {url}"
for file in dist.rglob("*.html"):
    Assets().feed(file.read_text(encoding="utf-8"))
print("Validated published stylesheet and script paths.")

# Preserve the Google Search Console ownership proof across deployments.
assert (dist / "googlec00729fd92996018.html").read_bytes() == (ROOT / "website/assets/googlec00729fd92996018.html").read_bytes()

for file in dist.rglob("index.html"):
    assert "/GitPractice/playground/" not in Page(file.read_text(encoding="utf-8")).links, file

    html = file.read_text(encoding="utf-8").lower()
    assert "try the playground" not in html, file
    assert "interactive git playground" not in html, file

# Validate internal navigation targets across all generated pages.
for file in dist.rglob("*.html"):
    for href in Page(file.read_text(encoding="utf-8")).links:
        url = urlsplit(href)
        if url.scheme or url.netloc or not url.path.startswith("/GitPractice/"):
            continue
        target = dist / unquote(url.path.removeprefix("/GitPractice/"))
        assert target.is_file() or (target / "index.html").is_file(), f"{file}: broken link {href}"
print("Validated internal navigation destinations.")

# Report actual rendered fragment mismatches separately until legacy anchors are reconciled.
from urllib.parse import urljoin
pages = {file: Page(file.read_text(encoding="utf-8")) for file in dist.rglob("*.html")}
fragment_warnings = []
for file, page in pages.items():
    base = "/GitPractice/" + file.relative_to(dist).as_posix()
    for href in page.links:
        url = urlsplit(urljoin(base, href))
        if url.scheme or url.netloc or not url.fragment or not url.path.startswith("/GitPractice/"):
            continue
        target = dist / unquote(url.path.removeprefix("/GitPractice/"))
        if target.is_dir():
            target = target / "index.html"
        if target in pages and unquote(url.fragment) not in pages[target].ids:
            fragment_warnings.append(f"{file.relative_to(dist)}: {href}")
for warning in sorted(set(fragment_warnings)):
    print("Review rendered fragment:", warning)
print(f"{len(set(fragment_warnings))} rendered fragment warnings (advisory)")
