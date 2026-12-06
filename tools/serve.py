#!/usr/bin/env python3
"""
Servidor local ligero para previsualizar la carpeta site/ con soporte exacto para ES Modules.

Uso:
  uv run --python 3.13 python tools/serve.py
  uv run --python 3.13 python tools/serve.py --port 8080
"""

from __future__ import annotations

import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

SITE_DIR = Path(__file__).resolve().parent.parent / "site"


class LabHTTPHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".svg": "image/svg+xml",
        ".json": "application/json; charset=utf-8",
    }

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()


def main() -> None:
    parser = argparse.ArgumentParser(description="Servidor local de desarrollo para site/.")
    parser.add_argument("--port", type=int, default=8000, help="Puerto local (default: 8000).")
    args = parser.parse_args()

    handler = functools.partial(LabHTTPHandler, directory=str(SITE_DIR))
    server = ThreadingHTTPServer(("127.0.0.1", args.port), handler)
    print(f"Fabrica de Laboratorios lista en: http://127.0.0.1:{args.port}")
    print("Presiona Ctrl+C para detener el servidor.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
