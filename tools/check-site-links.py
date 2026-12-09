"""Check that the teaching site and its search results can travel without the research archive."""

import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit


SITE = Path(__file__).resolve().parents[1] / "site"


class PageLinks(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.urls = []
        self.ids = set()
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if attributes.get("id"):
            self.ids.add(attributes["id"])
        for name in ("href", "src", "action"):
            if attributes.get(name):
                self.urls.append(attributes[name])


def main():
    pages = {page: PageLinks(page) for page in SITE.rglob("*.html")}
    # catalog.js is a classic script so the same index works over HTTP and file://.
    catalog_text = (SITE / "data/catalog.js").read_text(encoding="utf-8")
    records = json.loads(catalog_text.split("window.FIELD_GUIDE_CATALOG =", 1)[1].strip().removesuffix(";"))
    checks = [(page, url) for page, parsed in pages.items() for url in parsed.urls]
    for record in records:
        for field in ("url", "media", "demoUrl"):
            if record.get(field):
                checks.append((SITE / "index.html", record[field]))
        checks.extend((SITE / "index.html", checklist["url"]) for checklist in record.get("checklists", []))

    term_ids = {record["id"] for record in records if record["type"] == "term"}
    problems = []
    for origin, url in checks:
        parts = urlsplit(url)
        if parts.scheme in {"http", "https", "mailto", "tel"}:
            continue
        local = unquote(parts.path)
        target = (origin.parent / local).resolve() if local else origin
        if parts.scheme or parts.netloc or local.startswith("/") or not target.is_relative_to(SITE):
            reason = "leaves the portable site"
        elif not target.is_file():
            reason = "missing file"
        elif target in pages and parts.fragment and unquote(parts.fragment) not in pages[target].ids:
            reason = "missing anchor"
        elif target == SITE / "terms/entry/index.html" and parse_qs(parts.query).get("id", [None])[0] not in term_ids:
            reason = "missing term"
        else:
            continue
        problems.append(f"{origin.relative_to(SITE)} -> {url} ({reason})")
    if problems:
        raise SystemExit("\n".join(problems))
    print(f"{len(pages)} pages and {len(records)} catalog entries checked.")


if __name__ == "__main__":
    main()
