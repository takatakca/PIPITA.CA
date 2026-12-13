"""GET-only Pi Pita public diagnostic from GitHub Actions.

No secrets, admin APIs, logins, checkout submission, webhook, purchase or deployment.
A successful diagnostic job does NOT certify production readiness.
"""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import HTTPRedirectHandler, Request, build_opener
import json
import os
import re

HOSTS = ("pipita.ca", "www.pipita.ca")
PATHS = (
    "/", "/healthz", "/menu", "/robots.txt", "/sitemap.xml",
    "/order", "/checkout", "/terms", "/privacy.html",
    "/data-deletion.html", "/api/public/clover-menu", "/api/mobile/v1/catalog",
)
HTML_PATHS = frozenset((
    "/", "/menu", "/order", "/checkout", "/terms",
    "/privacy.html", "/data-deletion.html",
))
MAX_BYTES = 2 * 1024 * 1024

# Match only the other brand; do not print entire page or hydration state.
BMBD_WORD = re.compile(r"\bBMBD\b|bin[\s-]+molle|bmbd\.ca", re.I)
VOID_TAGS = frozenset((
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
))


class BrandReferenceAudit(HTMLParser):
    """Identify public HTML BMBD references as text, attributes or script data."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.counts = {"text_node": 0, "script_data": 0, "style_data": 0, "attribute": 0}
        self.examples = []

    def locate(self, kind, value, start=0, end=0, attr=None, tag=None):
        self.counts[kind] += 1
        # Keep logs finite even when a serialized brand catalog appears in a script.
        if len(self.examples) >= 25:
            return
        before = max(0, start - 65)
        after = min(len(value), end + 90)
        snippet = re.sub(r"\s+", " ", value[before:after]).strip()
        chain = self.stack[-6:]
        where = ">".join(frame["tag"] for frame in chain) or "document"
        anchor = next((frame.get("href") for frame in reversed(chain)
                       if frame["tag"] == "a" and frame.get("href")), None)
        line, column = self.getpos()
        self.examples.append({
            "kind": kind,
            "html_line": line,
            "column": column,
            "element": tag or (chain[-1]["tag"] if chain else None),
            "context": where,
            "attribute": attr,
            "associated_href": (anchor or "")[:180] or None,
            "fragment": snippet[:220],
        })

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        for name, val in attrs:
            if name in ("href", "src", "content", "alt", "title", "aria-label") and val:
                for hit in BMBD_WORD.finditer(val):
                    self.locate("attribute", val, hit.start(), hit.end(),
                                attr=name, tag=tag)
        if tag not in VOID_TAGS:
            self.stack.append({
                "tag": tag,
                "href": attributes.get("href") if tag == "a" else None,
            })

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID_TAGS:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for idx in range(len(self.stack) - 1, -1, -1):
            if self.stack[idx]["tag"] == tag:
                del self.stack[idx:]
                break

    def handle_data(self, data):
        if not BMBD_WORD.search(data):
            return
        names = {frame["tag"] for frame in self.stack}
        kind = ("script_data" if "script" in names else
                "style_data" if "style" in names else "text_node")
        for hit in BMBD_WORD.finditer(data):
            self.locate(kind, data, hit.start(), hit.end())


def audit_bmbd(html):
    parser = BrandReferenceAudit()
    parser.feed(html)
    parser.close()
    return {"counts": parser.counts, "examples": parser.examples}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def inspect(host, path):
    record = {"host": host, "path": path}
    request = Request("https://" + host + path, headers={
        "Accept": "*/*",
        "Accept-Encoding": "identity",
        "Cache-Control": "no-cache",
        "User-Agent": "PiPitaReadOnlyProof/1.0",
    })
    try:
        try:
            with build_opener(NoRedirect).open(request, timeout=8) as response:
                code = response.status
                headers = response.headers
                payload = response.read(MAX_BYTES + 1)
        except HTTPError as error:
            code = error.code
            headers = error.headers
            payload = error.read(MAX_BYTES + 1)
        record["http"] = code
        record["type"] = headers.get("Content-Type")
        record["last_modified"] = headers.get("Last-Modified")
        record["redirect"] = headers.get("Location")
        record["size"] = len(payload)
        record["size_limit_exceeded"] = len(payload) > MAX_BYTES
        if len(payload) <= MAX_BYTES:
            record["sha256"] = sha256(payload).hexdigest()
        if path in HTML_PATHS:
            html = payload.decode("utf-8", errors="replace")
            title = re.search(r"<title[^>]*>(.*?)</title>", html, re.I | re.S)
            record["page"] = {
                "title": unescape(title.group(1).strip())[:160] if title else None,
                "ndg_new_postal": "H3X 2B6" in html,
                "ndg_old_postal": "H4B 2V5" in html,
                "new_phone": bool(re.search(r"450[\s().-]*999[\s().-]*4999", html)),
                "old_phone": bool(re.search(r"514[\s().-]*458[\s().-]*4587", html)),
                "mentions_pi_pita": bool(re.search(r"pi[\s-]*pita", html, re.I)),
                "mentions_bmbd": bool(re.search(r"\bBMBD\b|bin molle", html, re.I)),
            }
            record["bmbd_audit"] = audit_bmbd(html)
        if path == "/api/mobile/v1/catalog" and code == 200:
            # Public capabilities only, never customer records or raw payload.
            try:
                catalog = json.loads(payload.decode("utf-8"))
                checkout = catalog.get("checkout") if isinstance(catalog, dict) else None
                if isinstance(checkout, dict):
                    record["checkout_flags"] = {
                        key: checkout[key]
                        for key in ("onlineOrdering", "card", "interac")
                        if isinstance(checkout.get(key), bool)
                    }
                for key in ("items", "categories", "locations"):
                    if isinstance(catalog, dict) and isinstance(catalog.get(key), list):
                        record[key + "_count"] = len(catalog[key])
            except (ValueError, UnicodeDecodeError):
                record["catalog_parse"] = "not readable JSON in bounded response"
        if path == "/healthz":
            try:
                raw = json.loads(payload.decode("utf-8"))
                record["health"] = {
                    field: raw[field][:120]
                    for field in ("status", "service", "commit", "release_sha", "version")
                    if isinstance(raw, dict) and isinstance(raw.get(field), str)
                }
            except (ValueError, UnicodeDecodeError):
                record["health"] = "not JSON"
    except (OSError, URLError, TimeoutError, ValueError) as error:
        record["network_error"] = type(error).__name__ + ": " + str(error)[:120]
    return record


def main():
    pairs = [(host, path) for host in HOSTS for path in PATHS]
    with ThreadPoolExecutor(max_workers=2) as executor:
        records = list(executor.map(lambda args: inspect(*args), pairs))
    observed = datetime.now(timezone.utc).isoformat()
    for item in records:
        print("PIPITA_PUBLIC_PROOF " + json.dumps(item, ensure_ascii=False))
    count = sum(item.get("http") == 200 for item in records)
    print("PIPITA_PROBE_SUMMARY " + json.dumps({
        "utc": observed, "http_200": count,
        "total": len(records), "other_or_unreachable": len(records) - count,
    }))
    summary = [
        "## Pi Pita — public GET-only diagnostic",
        "",
        "UTC: " + observed + ". No credentials, payment, approval or deployment.",
        "Public HTTP 200: " + str(count) + "/" + str(len(records))
        + "; other/unreachable: " + str(len(records) - count),
        "",
        "| Host | Path | HTTP | SHA-256 first 16 | Health service / commit |",
        "|---|---|---|---|---|",
    ]
    for item in records:
        health = item.get("health")
        h = (str(health.get("service", "—")) + " / "
             + str(health.get("commit", health.get("release_sha", "—")))) \
            if isinstance(health, dict) else "—"
        summary.append("| " + item["host"] + " | " + item["path"] + " | "
                       + str(item.get("http", "ERROR: " + item.get("network_error", "unknown")))
                       + " | " + str(item.get("sha256", "—"))[:16] + " | " + h + " |")
    summary += [
        "", "Diagnostic only. HTTP 200 does NOT prove the active Coolify mapping,",
        "a restorable production backup, rollback, database, or merchant checkout.",
        "",
    ]
    target = os.environ.get("GITHUB_STEP_SUMMARY")
    if target:
        with Path(target).open("a", encoding="utf-8") as file:
            file.write("\n".join(summary))
    # Diagnostic exit 0 means the read-only probe executed, not that LIVE passed.
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
