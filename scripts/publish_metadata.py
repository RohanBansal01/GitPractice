"""Enrich and verify the generated static site before publishing."""
from pathlib import Path
from html.parser import HTMLParser
import json
import re
import xml.etree.ElementTree as ET

DIST = Path(__file__).resolve().parents[1] / "website/dist"
SITE = "https://rohanbansal01.github.io/GitPractice/"
AUTHOR = {"@type": "Person", "name": "Rohan Bansal", "url": "https://github.com/RohanBansal01"}
REPO = "https://github.com/RohanBansal01/GitPractice"

class Metadata(HTMLParser):
    """Collect canonical URLs, description values and title counts for one HTML page."""
    def __init__(self, html):
        """Parse HTML immediately so callers can assert metadata cardinality.

        Args:
            html: Generated page markup to inspect.
        """
        super().__init__()
        self.canonical = []
        self.descriptions = []
        self.titles = 0
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        """Record only tags relevant to canonical and search metadata validation.

        Args:
            tag: Element name supplied by HTMLParser.
            attrs: Attribute name/value pairs supplied by HTMLParser.
        """
        a = dict(attrs)
        if tag == "title":
            self.titles += 1
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a.get("href"))
        if tag == "meta" and a.get("name") == "description":
            self.descriptions.append(a.get("content", ""))

def main():
    """Inject structured metadata and verify canonical URLs and sitemap membership.

    Mutates freshly built dist HTML in place; run once per clean build to avoid
    duplicate JSON-LD. Validate sitemap entries against generated routes and
    require nonempty discovery assets. Does not verify search-engine indexing.
    """
    routes = set()
    for path in DIST.rglob("index.html"):
        relative = path.parent.relative_to(DIST).as_posix()
        url = SITE if relative == "." else SITE + relative + "/"
        html = path.read_text(encoding="utf-8")
        meta = Metadata(html)
        assert meta.titles == 1, path
        assert len(meta.descriptions) == 1 and meta.descriptions[0].strip(), path
        assert meta.canonical == [url], (path, meta.canonical, url)
        title = re.search(r"<title>(.*?)</title>", html, re.S)
        assert title, path
        if url == SITE:
            html = html[:title.start()] + "<title>GitPractice — Learn Git and GitHub from Beginner to Advanced</title>" + html[title.end():]
        from html import unescape
        data = {"@context": "https://schema.org", "@type": "WebSite" if url == SITE else "WebPage",
                "name": "GitPractice — Learn Git and GitHub" if url == SITE else unescape(title.group(1)),
                "url": url, "description": meta.descriptions[0], "author": AUTHOR,
                "inLanguage": "en", "isAccessibleForFree": True}
        if url == SITE:
            data["about"] = {"@type": "CreativeWork", "name": "GitPractice", "url": REPO,
                             "license": "https://spdx.org/licenses/MIT.html", "author": AUTHOR}
        else:
            data["isPartOf"] = {"@type": "WebSite", "name": "GitPractice", "url": SITE}
        payload = json.dumps(data, ensure_ascii=True).replace("<", "\\u003c")
        assert "</head>" in html, path
        html = html.replace("</head>", '<script type="application/ld+json">' + payload + "</script></head>", 1)
        path.write_text(html, encoding="utf-8")
        routes.add(url)
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    index = ET.parse(DIST / "sitemap-index.xml")
    listed = set()
    for loc in index.findall(".//s:loc", ns):
        assert loc.text and loc.text.startswith(SITE), loc.text
        filename = loc.text.removeprefix(SITE)
        assert "/" not in filename and filename.endswith(".xml"), filename
        sitemap = ET.parse(DIST / filename)
        listed.update(node.text for node in sitemap.findall(".//s:loc", ns))
    assert SITE in listed, "Homepage absent from sitemap"
    assert listed <= routes, listed - routes
    assert SITE + "sitemap-index.xml" in (DIST / "robots.txt").read_text(encoding="utf-8")
    for name in ("llms.txt", "llms-full.txt", "codemeta.json", "CITATION.cff"):
        assert (DIST / name).stat().st_size > 0, name
    print(f"Validated metadata on {len(routes)} pages and {len(listed)} sitemap URLs.")

if __name__ == "__main__":
    main()
