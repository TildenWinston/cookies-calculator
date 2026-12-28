#!/usr/bin/env python3
"""Run the browser regression page with a locally installed Chromium browser."""

import html.parser
import os
import shutil
import subprocess
import tempfile
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class ResultsParser(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_results = False
        self.results = []

    def handle_starttag(self, tag, attrs):
        self.in_results = tag == "pre" and dict(attrs).get("id") == "results"

    def handle_endtag(self, tag):
        if tag == "pre":
            self.in_results = False

    def handle_data(self, data):
        if self.in_results:
            self.results.append(data)


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format_string, *args):
        pass


def find_browser():
    configured = os.environ.get("CHROME_BIN")
    for candidate in (configured, "google-chrome", "chromium", "chromium-browser"):
        if candidate and (Path(candidate).is_file() if os.path.sep in candidate else shutil.which(candidate)):
            return candidate
    raise RuntimeError("Set CHROME_BIN or install Google Chrome/Chromium to run browser tests")


def main():
    browser = find_browser()
    handler = lambda *args, **kwargs: QuietHandler(
        *args, directory=str(Path(__file__).resolve().parents[2]), **kwargs
    )
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()

    with tempfile.TemporaryDirectory(prefix="cookies-calculator-chrome-") as profile:
        try:
            page = "http://127.0.0.1:{}/cookies/tests/save-import.html".format(server.server_port)
            result = subprocess.run(
                [
                    browser,
                    "--headless=new",
                    "--no-sandbox",
                    "--disable-dev-shm-usage",
                    "--disable-gpu",
                    "--no-first-run",
                    "--no-default-browser-check",
                    "--virtual-time-budget=20000",
                    "--user-data-dir={}".format(profile),
                    "--dump-dom",
                    page,
                ],
                check=False,
                capture_output=True,
                text=True,
                timeout=60,
            )
            parser = ResultsParser()
            parser.feed(result.stdout)
            lines = "".join(parser.results).splitlines()
            print("\n".join(lines))
            if result.returncode:
                raise RuntimeError("Browser exited with status {}".format(result.returncode))
            if not lines or any(not line.startswith("PASS ") for line in lines):
                raise RuntimeError("Browser regression checks did not all pass")
        finally:
            server.shutdown()
            server.server_close()


if __name__ == "__main__":
    main()
