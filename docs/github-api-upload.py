"""通过 GitHub REST Git Data API 上传当前 Git HEAD 的全部文件（git push 被代理阻断时使用）。"""
import subprocess, json, base64, urllib.request, urllib.error, time, sys

OWNER, REPO = 'yuean-827', 'paper-walk'
BASE = 'https://api.github.com'

p = subprocess.run(['git', 'credential', 'fill'], input='protocol=https\nhost=github.com\n\n',
                   capture_output=True, text=True, check=True)
creds = dict(l.split('=', 1) for l in p.stdout.strip().splitlines() if '=' in l)
HEADERS = {
    'Authorization': 'Bearer ' + creds['password'],
    'Accept': 'application/vnd.github+json',
    'User-Agent': 'paper-walk-uploader',
    'Content-Type': 'application/json',
}

def api(path, method='GET', body=None, tries=3):
    data = json.dumps(body).encode() if body is not None else None
    for attempt in range(tries):
        r = urllib.request.Request(BASE + path, data=data, headers=HEADERS, method=method)
        try:
            with urllib.request.urlopen(r, timeout=90) as f:
                raw = f.read()
                return f.status, json.loads(raw or '{}')
        except urllib.error.HTTPError as e:
            raw = e.read()
            try: msg = json.loads(raw or '{}')
            except Exception: msg = {'message': raw[:200].decode('utf-8', 'replace')}
            if e.code >= 500 and attempt < tries - 1:
                time.sleep(1.5); continue
            return e.code, msg
        except Exception as e:
            if attempt < tries - 1:
                time.sleep(1.5); continue
            return 0, {'message': str(e)}
    return 0, {'message': 'retries exhausted'}

# 空仓库需先用 Contents API 写入首个文件以初始化 HEAD
s, r = api(f'/repos/{OWNER}/{REPO}/commits')
if s == 409 or (s == 200 and isinstance(r, list) and not r):
    s2, r2 = api(f'/repos/{OWNER}/{REPO}/contents/README.md', 'PUT', {
        'message': 'init',
        'content': base64.b64encode('# 纸间行走 · 立体书地图集\n'.encode()).decode(),
        'branch': 'main',
    })
    print('init:', s2, r2.get('message', 'ok'))
    if s2 not in (201, 200): sys.exit(1)

files = subprocess.run(['git', 'ls-tree', '-r', '--name-only', '-z', 'HEAD'],
                       capture_output=True, check=True).stdout.decode('utf-8').split('\0')
files = [f for f in files if f]
print('files:', len(files))

entries = []
for i, path in enumerate(files, 1):
    with open(path, 'rb') as fh:
        raw = fh.read()
    s, r = api(f'/repos/{OWNER}/{REPO}/git/blobs', 'POST',
               {'content': base64.b64encode(raw).decode(), 'encoding': 'base64'})
    if s not in (201, 200) or 'sha' not in r:
        print('BLOB FAIL', path, s, r.get('message')); sys.exit(1)
    entries.append({'path': path, 'mode': '100644', 'type': 'blob', 'sha': r['sha']})
    if i % 10 == 0 or i == len(files):
        print(f'  blobs {i}/{len(files)}')

s, r = api(f'/repos/{OWNER}/{REPO}/git/trees', 'POST', {'tree': entries})
if s != 201: print('TREE FAIL', s, r); sys.exit(1)
tree_sha = r['sha']
print('tree:', tree_sha[:7])

# 以线上 main 的当前 HEAD 作为父提交，保留仓库历史
s0, r0 = api(f'/repos/{OWNER}/{REPO}/git/ref/heads/main')
parent = r0.get('object', {}).get('sha') if s0 == 200 else None
parents = [parent] if parent else []
print('parent:', (parent or 'root')[:7])

s, r = api(f'/repos/{OWNER}/{REPO}/git/commits', 'POST',
           {'message': '纸间行走·PaperWalk: AI 驱动的互动叙事扩展', 'tree': tree_sha, 'parents': parents})
if s != 201: print('COMMIT FAIL', s, r); sys.exit(1)
commit_sha = r['sha']
print('commit:', commit_sha[:7])

s, r = api(f'/repos/{OWNER}/{REPO}/git/refs/heads/main', 'PATCH',
           {'sha': commit_sha, 'force': True})
print('ref:', s, r.get('message', 'ok'))
if s != 200: sys.exit(1)
print('main 同步完成；Pages 发布请用 docs/github-pages-setup.py')
