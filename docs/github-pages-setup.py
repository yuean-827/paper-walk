"""把 dist/ 内容作为 gh-pages 分支根目录发布，并开启 GitHub Pages。"""
import subprocess, json, base64, urllib.request, urllib.error, os, sys, time

OWNER, REPO = 'yuean-827', 'paper-walk'
BASE = 'https://api.github.com'
p = subprocess.run(['git', 'credential', 'fill'], input='protocol=https\nhost=github.com\n\n',
                   capture_output=True, text=True, check=True)
c = dict(l.split('=', 1) for l in p.stdout.strip().splitlines() if '=' in l)
H = {'Authorization': 'Bearer ' + c['password'], 'Accept': 'application/vnd.github+json',
     'User-Agent': 'paper-walk-uploader', 'Content-Type': 'application/json'}

def api(path, method='GET', body=None, tries=3):
    data = json.dumps(body).encode() if body is not None else None
    for a in range(tries):
        try:
            r = urllib.request.Request(BASE + path, data=data, headers=H, method=method)
            with urllib.request.urlopen(r, timeout=90) as f:
                return f.status, json.loads(f.read() or '{}')
        except urllib.error.HTTPError as e:
            raw = e.read()
            try: m = json.loads(raw or '{}')
            except Exception: m = {'message': raw[:200].decode('utf-8', 'replace')}
            if e.code >= 500 and a < tries - 1: time.sleep(1.5); continue
            return e.code, m
        except Exception as e:
            if a < tries - 1: time.sleep(1.5); continue
            return 0, {'message': str(e)}
    return 0, {'message': 'retries'}

root = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'dist')
files = []
for dp, dn, fn in os.walk(root):
    for f in fn:
        full = os.path.join(dp, f)
        files.append((os.path.relpath(full, root).replace('\\', '/'), full))
print('dist files:', len(files))

entries = []
for rel, full in files:
    with open(full, 'rb') as fh: raw = fh.read()
    s, r = api(f'/repos/{OWNER}/{REPO}/git/blobs', 'POST',
               {'content': base64.b64encode(raw).decode(), 'encoding': 'base64'})
    if s not in (200, 201): print('blob fail', rel, s, r); sys.exit(1)
    entries.append({'path': rel, 'mode': '100644', 'type': 'blob', 'sha': r['sha']})
print('blobs ok')

s, r = api(f'/repos/{OWNER}/{REPO}/git/trees', 'POST', {'tree': entries})
if s != 201: print('tree fail', s, r); sys.exit(1)
# 以线上 gh-pages 的当前 HEAD 作为父提交，保留发布历史
s0, r0 = api(f'/repos/{OWNER}/{REPO}/git/ref/heads/gh-pages')
parent = r0.get('object', {}).get('sha') if s0 == 200 else None
parents = [parent] if parent else []
print('parent:', (parent or 'root')[:7])

s, r = api(f'/repos/{OWNER}/{REPO}/git/commits', 'POST',
           {'message': 'deploy: paper-walk static build', 'tree': r['sha'], 'parents': parents})
if s != 201: print('commit fail', s, r); sys.exit(1)
sha = r['sha']
print('commit', sha[:7])

# 已有分支用 PATCH 更新，否则 POST 新建
s, r = api(f'/repos/{OWNER}/{REPO}/git/refs/heads/gh-pages', 'PATCH',
           {'sha': sha, 'force': True})
print('ref gh-pages:', s, r.get('message', 'ok'))
if s != 200:
    s, r = api(f'/repos/{OWNER}/{REPO}/git/refs', 'POST',
               {'ref': 'refs/heads/gh-pages', 'sha': sha})
    print('ref gh-pages (create):', s, r.get('message', 'ok'))
    if s not in (200, 201): sys.exit(1)

s, r = api(f'/repos/{OWNER}/{REPO}/pages', 'POST', {'source': {'branch': 'gh-pages', 'path': '/'}})
print('pages:', s, r.get('html_url') or r.get('message'))
s, r = api(f'/repos/{OWNER}/{REPO}/pages')
print('pages source:', s, r.get('source'), r.get('status'))
