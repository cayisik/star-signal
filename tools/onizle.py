#!/usr/bin/env python3
"""dist/ icin onbelleksiz yerel onizleme sunucusu.

    python3 tools/onizle.py [port]     # varsayilan 4173

Her yanita `Cache-Control: no-store` ekler; kosullu istekleri (304) yok sayar.
Boylece kod degistiginde tarayicidaki eski app.js / style.css takili kalmaz.
"""
from __future__ import annotations

import functools
import http.server
import pathlib
import socketserver
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent / "dist"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 4173


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

    def _drop_conditionals(self):
        for name in ("If-Modified-Since", "If-None-Match"):
            if name in self.headers:
                del self.headers[name]

    def do_GET(self):
        self._drop_conditionals()
        super().do_GET()

    def do_HEAD(self):
        self._drop_conditionals()
        super().do_HEAD()


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def main():
    handler = functools.partial(Handler, directory=str(ROOT))
    with Server(("", PORT), handler) as httpd:
        print(f"github-okuma onizleme (onbelleksiz): http://localhost:{PORT}")
        print(f"kok: {ROOT}")
        httpd.serve_forever()


if __name__ == "__main__":
    main()
