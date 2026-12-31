"""Cache keys for text assets are stable on LF and CRLF checkouts."""
import hashlib

def asset_version(*paths):
    digest = hashlib.sha256()
    for path in paths:
        digest.update(path.read_bytes().replace(b"\r\n", b"\n"))
    return digest.hexdigest()[:12]
