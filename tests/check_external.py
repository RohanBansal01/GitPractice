"""Probe inventoried public HTTPS URLs; record failures without claiming semantic validity."""
import concurrent.futures
import json
import urllib.request
import urllib.error
from pathlib import Path
from urllib.parse import urlsplit

out = Path(__file__).resolve().parents[1] / "audit-output"
urls = json.loads((out / "urls.json").read_text(encoding="utf-8"))
def probe(url):
    """Probe an inventoried URL and return a JSON-serializable outcome dictionary.

    Only allowlisted HTTPS hosts without credentials, explicit ports or known
    placeholders are eligible. Record HTTP status and final destination or an
    error detail. urllib follows redirects; the allowlist applies to initial URLs.
    HTTP success does not establish content relevance or fragment validity.
    """
    try:
        parsed = urlsplit(url)
        port = parsed.port
    except ValueError as error:
        return {"url": url, "status": "manual review", "detail": str(error)}
    # Only probe explicit public documentation hosts. Other URLs need manual review.
    allowed = {"github.com", "docs.github.com", "git-scm.com", "cli.github.com", "github.blog", "raw.githubusercontent.com", "www.youtube.com", "youtube.com", "youtu.be", "github.dev", "gitdiagram.com", "gitingest.com", "gitmcp.io", "deepwiki.com", "github1s.com", "gitreverse.com", "forgithub.com"}
    if parsed.scheme != "https" or parsed.hostname not in allowed or parsed.username or parsed.password or port or any(x in url for x in ("OWNER", "USERNAME", "REPO", "SHA", "PATH", "{", "}")):
        return {"url": url, "status": "manual review"}
    try:
        request = urllib.request.Request(url, headers={"User-Agent": "GitPractice-documentation-audit/1.0"})
        with urllib.request.urlopen(request, timeout=15) as response:
            return {"url": url, "status": response.status, "destination": response.url}
    except (OSError, ValueError) as error:
        return {"url": url, "status": getattr(error, "code", "network error"), "detail": str(error)}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(probe, urls))
(out / "external-results.json").write_text(json.dumps(results, indent=2), encoding="utf-8")
print(f"Recorded {len(results)} URL outcomes; HTTP success does not establish relevance or fragment validity.")
