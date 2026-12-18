# Local static server that behaves like the production host: clean URLs, 404.html, security headers.
import http.server, json, os, sys
root = os.path.abspath('dist')
headers = json.load(open('vercel.json'))['headers'][0]['headers']
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=root, **k)
    def log_message(s, *a): pass
    def end_headers(s):
        for h in headers: s.send_header(h['key'], h['value'])
        super().end_headers()
    def send_head(s):
        p = s.path.split('?')[0].split('#')[0]
        f = os.path.join(root, p.lstrip('/'))
        if os.path.isdir(f): f = os.path.join(f, 'index.html')
        if os.path.isfile(f):
            s.path = '/' + os.path.relpath(f, root)
            return super().send_head()
        body = open(os.path.join(root, '404.html'), 'rb').read()
        s.send_response(404); s.send_header('Content-Type', 'text/html; charset=utf-8'); s.send_header('Content-Length', str(len(body))); s.end_headers()
        import io; return io.BytesIO(body)
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1])), H).serve_forever()
