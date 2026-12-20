"""Hermetic regression tests for Pi Pita's static-release verifier.

No DNS, real HTTP requests, merchant sessions, or deployment.
Run: python3 -m unittest discover -s scripts -p 'test_verify_static.py' -v
"""
from contextlib import redirect_stdout
from email.message import Message
from hashlib import sha256
from importlib.util import module_from_spec, spec_from_file_location
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase, main
from unittest.mock import patch
from urllib.error import HTTPError
from zipfile import ZipFile
import sys

SCRIPT = Path(__file__).with_name("verify-static.py")
SPEC = spec_from_file_location("pipita_verify_static", SCRIPT)
verifier = module_from_spec(SPEC)
SPEC.loader.exec_module(verifier)


class FakeResponse:
    def __init__(self, payload, *, status=200, content_type="text/html"):
        self.status = status
        self.payload = payload
        self.headers = Message()
        self.headers["Content-Type"] = content_type

    def __enter__(self):
        return self

    def __exit__(self, *ignored):
        return False

    def read(self, maximum):
        return self.payload[:maximum]


class FakeOpener:
    def __init__(self, response):
        self.response = response
        self.request = None

    def open(self, request, timeout):
        self.request = request
        if isinstance(self.response, Exception):
            raise self.response
        return self.response


class StaticReleaseVerifierTests(TestCase):
    def test_release_allowlist_excludes_unreviewed_full_media(self):
        """Original 161-image ZIP includes six unapproved product assignments."""
        self.assertEqual(
            verifier.PACKAGES,
            {
                "65f542e0bbd0e5cce2a4ca1c6978789af7a7ccfbb7fb3d0c08686e80d3fe6346": 9,
                "c6c27648896cf2bf295a57fa7bb59b306530327a6566877c99ccf632d184f110": 155,
            },
        )

    def test_unapproved_zip_rejected(self):
        with TemporaryDirectory() as temp:
            zip_path = Path(temp) / "unapproved.zip"
            with ZipFile(zip_path, "w") as z:
                z.writestr("index.html", "test")
            with self.assertRaisesRegex(ValueError, "Unexpected ZIP checksum"):
                verifier.read_packages([zip_path])

    def test_duplicate_zip_members_rejected_even_when_sha_allowlisted(self):
        with TemporaryDirectory() as temp:
            zip_path = Path(temp) / "duplicate.zip"
            with ZipFile(zip_path, "w") as z:
                z.writestr("styles.css", "A")
                z.writestr("styles.css", "B")
            package = {sha256(zip_path.read_bytes()).hexdigest(): 2}
            with patch.dict(verifier.PACKAGES, package, clear=True):
                with self.assertRaisesRegex(ValueError, "Unexpected or repeated entry"):
                    verifier.read_packages([zip_path])

    def test_approved_zip_verifies_exact_members(self):
        with TemporaryDirectory() as temp:
            zip_path = Path(temp) / "approved.zip"
            with ZipFile(zip_path, "w") as z:
                z.writestr("index.html", b"Pi Pita")
                z.writestr("styles.css", b"body{}")
            package = {sha256(zip_path.read_bytes()).hexdigest(): 2}
            with patch.dict(verifier.PACKAGES, package, clear=True):
                expected = verifier.read_packages([zip_path])
            self.assertEqual(set(expected), {"index.html", "styles.css"})
            self.assertEqual(expected["index.html"], (7, sha256(b"Pi Pita").digest()))

    def test_local_root_requires_exact_bytes(self):
        with TemporaryDirectory() as temp:
            root = Path(temp).resolve()
            (root / "index.html").write_bytes(b"Pi Pita")
            spec = (7, sha256(b"Pi Pita").digest())
            self.assertEqual(verifier.verify("index.html", spec, root=root), "OK")
            (root / "index.html").write_bytes(b"Pi Pita?")
            self.assertEqual(verifier.verify("index.html", spec, root=root), "different bytes")
            (root / "index.html").unlink()
            self.assertEqual(verifier.verify("index.html", spec, root=root), "FileNotFoundError")

    def test_local_root_refuses_escape_and_symlinks(self):
        with TemporaryDirectory() as temp:
            base = Path(temp).resolve()
            root = base / "public"
            root.mkdir()
            (base / "outside.css").write_bytes(b"body{}")
            spec = (6, sha256(b"body{}").digest())
            self.assertEqual(
                verifier.verify("../outside.css", spec, root=root),
                "outside root or non-file",
            )
            (root / "link.css").symlink_to(base / "outside.css")
            self.assertEqual(
                verifier.verify("link.css", spec, root=root),
                "outside root or non-file",
            )

    def test_public_requires_200_correct_mime_and_content(self):
        payload = b"Pi Pita"
        spec = (len(payload), sha256(payload).digest())
        for response, outcome in [
            (FakeResponse(payload), "OK"),
            (FakeResponse(payload + b"!"), "different bytes"),
            (FakeResponse(payload, status=503), "HTTP 503"),
            (FakeResponse(payload, content_type="text/plain"), "wrong content type"),
        ]:
            with self.subTest(expected_result=outcome):
                fake = FakeOpener(response)
                with patch.object(verifier, "build_opener", return_value=fake):
                    self.assertEqual(verifier.verify("index.html", spec, host="pipita.ca"), outcome)
                self.assertEqual(fake.request.full_url, "https://pipita.ca/")
                self.assertEqual(fake.request.get_header("Cache-control"), "no-cache")
                self.assertEqual(fake.request.get_header("Accept-encoding"), "identity")

    def test_public_rejects_redirects(self):
        redirect = HTTPError("https://pipita.ca/", 302, "Moved", {}, None)
        fake = FakeOpener(redirect)
        with patch.object(verifier, "build_opener", return_value=fake):
            self.assertEqual(
                verifier.verify("index.html", (0, sha256(b"").digest()), host="pipita.ca"),
                "HTTP 302",
            )

    def test_public_checks_both_hosts_even_if_one_fails(self):
        calls = []

        def fake_verify(name, spec, root, host):
            calls.append(host)
            return "OK" if host == "pipita.ca" else "HTTP 404"

        with patch.object(verifier, "read_packages", return_value={"index.html": (1, b"0" * 32)}), \
             patch.object(verifier, "verify", side_effect=fake_verify), \
             patch.object(sys, "argv", ["verify-static.py", "--public", "site.zip"]), \
             redirect_stdout(StringIO()) as output:
            exit_code = verifier.main()
        self.assertEqual(exit_code, 1)
        self.assertCountEqual(calls, ["pipita.ca", "www.pipita.ca"])
        self.assertIn("pipita.ca 1/1 verified", output.getvalue())
        self.assertIn("www.pipita.ca 0/1 verified", output.getvalue())


if __name__ == "__main__":
    main()
