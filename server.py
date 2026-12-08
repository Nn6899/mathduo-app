"""Local development server for MATHDUO (serves static SPA + /api/ai proxy)."""
import http.server
import json
import os
import socketserver
import urllib.error
import urllib.parse
import urllib.request

PORT = int(os.environ.get("PORT", "4173"))
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))


class MathDuoHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def do_POST(self):
        if self.path != "/api/ai":
            self.send_error(404, "Not Found")
            return

        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw.decode("utf-8"))
        except Exception:
            self.send_error(400, "Invalid JSON")
            return

        provider = payload.get("provider", "gemini")
        model = payload.get("model")
        api_key = payload.get("apiKey", "")
        system_prompt = payload.get("systemPrompt", "")
        user_prompt = payload.get("userPrompt", "")
        json_mode = payload.get("jsonMode", False)

        if not api_key:
            self._send_json(400, {"error": "Missing apiKey"})
            return

        try:
            if provider == "gemini":
                m = model or "gemini-2.5-flash"
                url = f"https://generativelanguage.googleapis.com/v1beta/models/{urllib.parse.quote(m)}:generateContent?key={urllib.parse.quote(api_key)}"
                body = {
                    "systemInstruction": {"parts": [{"text": system_prompt}]},
                    "contents": [{"role": "user", "parts": [{"text": user_prompt}]}],
                }
                if json_mode:
                    body["generationConfig"] = {"responseMimeType": "application/json"}
                req = urllib.request.Request(
                    url,
                    data=json.dumps(body).encode("utf-8"),
                    headers={"Content-Type": "application/json"},
                    method="POST",
                )
                with urllib.request.urlopen(req, timeout=30) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                    text = data.get("candidates", [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "")
                    self._send_json(200, {"text": text})
                    return

            endpoint = (
                "https://api.deepseek.com/v1/chat/completions"
                if provider == "deepseek"
                else "https://api.openai.com/v1/chat/completions"
            )
            body = {
                "model": model or ("deepseek-chat" if provider == "deepseek" else "gpt-4o-mini"),
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
            }
            if json_mode:
                body["response_format"] = {"type": "json_object"}
            req = urllib.request.Request(
                endpoint,
                data=json.dumps(body).encode("utf-8"),
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {api_key}",
                },
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                text = data.get("choices", [{}])[0].get("message", {}).get("content", "")
                self._send_json(200, {"text": text})
        except urllib.error.HTTPError as e:
            self._send_json(e.code, {"error": e.read().decode("utf-8", errors="ignore")})
        except Exception as e:
            self._send_json(500, {"error": str(e)})

    def _send_json(self, status, data):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", PORT), MathDuoHandler) as httpd:
        print(f"MATHDUO running at http://127.0.0.1:{PORT}/")
        httpd.serve_forever()
