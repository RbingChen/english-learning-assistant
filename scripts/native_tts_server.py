#!/usr/bin/env python3
"""Small localhost-only bridge to macOS Premium/Enhanced voices."""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse
import hashlib
import json
import re
import subprocess
import tempfile

HOST = "127.0.0.1"
PORT = 3199
CACHE_DIR = Path(tempfile.gettempdir()) / "everyday-english-native-tts"
CACHE_DIR.mkdir(parents=True, exist_ok=True)


def available_voices():
    result = subprocess.run(["/usr/bin/say", "-v", "?"], capture_output=True, text=True, check=True)
    voices = []
    for line in result.stdout.splitlines():
        match = re.match(r"^(.+?)\s{2,}(en_[A-Z]+)\s+#", line)
        if not match:
            continue
        name, language = match.groups()
        if name.endswith("(Premium)"):
            quality = "premium"
        elif name.endswith("(Enhanced)"):
            quality = "enhanced"
        else:
            continue
        voices.append({"name": name.strip(), "language": language.replace("_", "-"), "quality": quality})
    order = {"premium": 0, "enhanced": 1}
    preferred = ["Serena", "Jamie", "Zoe", "Ava", "Matilda", "Karen", "Lee", "Daniel", "Kate", "Stephanie", "Samantha"]
    def sort_key(voice):
        base = voice["name"].split(" (")[0]
        try:
            name_rank = preferred.index(base)
        except ValueError:
            name_rank = 99
        return order[voice["quality"]], name_rank, voice["language"], voice["name"]
    return sorted(voices, key=sort_key)


def synthesize(text, voice, rate):
    cache_key = hashlib.sha256(f"{voice}\0{rate}\0{text}".encode()).hexdigest()
    wave_path = CACHE_DIR / f"{cache_key}.wav"
    if wave_path.exists():
        return wave_path
    aiff_path = CACHE_DIR / f"{cache_key}.aiff"
    words_per_minute = max(120, min(230, round(190 * rate)))
    subprocess.run(["/usr/bin/say", "-v", voice, "-r", str(words_per_minute), "-o", str(aiff_path), "--", text], check=True)
    subprocess.run(["/usr/bin/afconvert", "-f", "WAVE", "-d", "LEI16@22050", str(aiff_path), str(wave_path)], check=True)
    aiff_path.unlink(missing_ok=True)
    return wave_path


class Handler(BaseHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Cache-Control", "public, max-age=31536000")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        request = urlparse(self.path)
        if request.path == "/health":
            self.send_json({"ok": True})
            return
        if request.path == "/voices":
            self.send_json({"voices": available_voices()})
            return
        if request.path != "/speak":
            self.send_error(404)
            return
        params = parse_qs(request.query)
        text = params.get("text", [""])[0].strip()
        voice = params.get("voice", [""])[0]
        try:
            rate = float(params.get("rate", ["0.92"])[0])
        except ValueError:
            rate = 0.92
        valid_names = {item["name"] for item in available_voices()}
        if not text or len(text) > 5000 or voice not in valid_names:
            self.send_error(400, "Invalid text or voice")
            return
        try:
            audio_path = synthesize(text, voice, rate)
            data = audio_path.read_bytes()
        except (OSError, subprocess.CalledProcessError) as error:
            self.send_error(500, str(error))
            return
        self.send_response(200)
        self.send_header("Content-Type", "audio/wav")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def send_json(self, payload):
        data = json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, format, *args):
        return


if __name__ == "__main__":
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
