"""Compare Pi Pita release files to a local document root or both HTTPS hosts.

Examples (Python 3.10+, standard library only):
    python3 scripts/verify-static.py --root ./staging site.zip
    python3 scripts/verify-static.py --public site.zip media.zip

The archives are release inputs, never fetched or extracted by this script.
Compare only the files approved for the release. A match certifies file content
only. Inspect routing, merchant availability and the Coolify release separately.
"""
import argparse
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from http.client import HTTPException
from io import BytesIO
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import HTTPRedirectHandler, Request, build_opener
from zipfile import ZipFile

HOSTS = ("pipita.ca", "www.pipita.ca")
PACKAGES = {
    "65f542e0bbd0e5cce2a4ca1c6978789af7a7ccfbb7fb3d0c08686e80d3fe6346": 9,
    # 155 original images, excluding Combo_9 to Combo_12 and both taco photos.
    "c6c27648896cf2bf295a57fa7bb59b306530327a6566877c99ccf632d184f110": 155,
    # The archived 161-image ZIP still contains six disputed product assignments.
    # Do not certify it as an approved release without a separate review.
}
MIME = {
    ".html": {"text/html"}, ".css": {"text/css"},
    ".js": {"application/javascript", "text/javascript"},
    ".svg": {"image/svg+xml"}, ".webp": {"image/webp"},
    ".xml": {"application/xml", "text/xml"}, ".txt": {"text/plain"},
    ".jpg": {"image/jpeg"}, ".png": {"image/png"},
}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def read_packages(paths):
    expected = {}
    for path in paths:
        data = path.read_bytes()
        count = PACKAGES.get(sha256(data).hexdigest())
        if not count:
            raise ValueError(f"Unexpected ZIP checksum: {path.name}")
        with ZipFile(BytesIO(data)) as archive:
            if len(archive.namelist()) != count:
                raise ValueError("Unexpected file count")
            for name in archive.namelist():
                if name in expected or Path(name).suffix not in MIME:
                    raise ValueError(f"Unexpected or repeated entry: {name}")
                payload = archive.read(name)
                expected[name] = len(payload), sha256(payload).digest()
    return expected


def verify(name, expected, root=None, host=None):
    size, digest = expected
    try:
        if root is not None:
            source = (root / name).resolve(strict=True)
            if not source.is_relative_to(root) or not source.is_file():
                return "outside root or non-file"
            with source.open("rb") as f:
                data = f.read(size + 1)
        else:
            path = "" if name == "index.html" else quote(name)
            req = Request(f"https://{host}/{path}", headers={
                "Cache-Control": "no-cache", "Accept-Encoding": "identity",
                "User-Agent": "PiPitaReleaseCheck/1.0",
            })
            with build_opener(NoRedirect).open(req, timeout=15) as response:
                if response.status != 200:
                    return f"HTTP {response.status}"
                if not response.headers.get("Content-Type") or response.headers.get_content_type() not in MIME[Path(name).suffix]:
                    return "wrong content type"
                data = response.read(size + 1)
        return "OK" if len(data) == size and sha256(data).digest() == digest else "different bytes"
    except HTTPError as exc:
        return f"HTTP {exc.code}"
    except (OSError, RuntimeError, HTTPException) as exc:
        return type(exc).__name__


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--root", type=Path, help="local copy of the Pi Pita document root")
    mode.add_argument("--public", action="store_true", help="GET both public domains")
    parser.add_argument("archives", type=Path, nargs="+")
    args = parser.parse_args()
    try:
        files = read_packages(args.archives)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
    root = args.root.resolve() if args.root else None
    failed = False
    for host in HOSTS if args.public else (None,):
        label = host or "local"
        counts = Counter()
        with ThreadPoolExecutor(max_workers=4) as pool:
            checks = {name: pool.submit(verify, name, spec, root, host)
                      for name, spec in files.items()}
            for name, job in checks.items():
                result = job.result()
                counts[result] += 1
                if result != "OK":
                    failed = True
                    print(f"{label} /{name}: {result}")
        print(f"{label} {counts['OK']}/{len(files)} verified. {dict(counts)}")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
