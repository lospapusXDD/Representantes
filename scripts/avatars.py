#!/usr/bin/env python3
"""Descarga el busto de Roblox de cada representante y lo guarda como webp local.

Uso:
  python3 scripts/avatars.py gabriel=UsuarioRoblox saeed=OtroUsuario ...
  python3 scripts/avatars.py            # usa los `roblox: '...'` que ya estén en members.js

Hace lo mismo que la web del clan (API oficial y, si falla, el mirror roproxy),
guarda img/avatars/<id>.webp y actualiza `roblox` y `avatar` en members.js.
Requiere: Pillow (pip install pillow).
"""
import io, json, re, sys, time, urllib.request, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
MEMBERS = ROOT / 'members.js'
OUT = ROOT / 'img' / 'avatars'
SIZE = '420x420'


def call(sub, path, body=None):
    for host in (f'https://{sub}.roblox.com', f'https://{sub}.roproxy.com'):
        try:
            data = json.dumps(body).encode() if body is not None else None
            req = urllib.request.Request(host + path, data=data, headers={'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=20) as r:
                return json.load(r)
        except Exception as e:  # noqa: BLE001
            last = e
    print('  ! fallo la API:', last)
    return {}


def bust_url(uid):
    for _ in range(6):
        res = call('thumbnails', f'/v1/users/avatar-bust?userIds={uid}&size={SIZE}&format=Png&isCircular=false')
        item = (res.get('data') or [{}])[0]
        if item.get('state') == 'Completed' and item.get('imageUrl'):
            return item['imageUrl']
        time.sleep(1.5)
    return None



def trim_alpha(img, pad=16):
    """Recorta el margen transparente del busto y lo deja lo más cuadrado posible."""
    bbox = img.split()[-1].getbbox()
    if not bbox:
        return img
    l, t, r, b = bbox
    l, t = max(0, l - pad), max(0, t - pad)
    r, b = min(img.width, r + pad), min(img.height, b + pad)
    w, h = r - l, b - t
    if w < h:
        extra = h - w
        l = max(0, l - extra // 2)
        r = min(img.width, r + extra - extra // 2)
        if r - l < h:
            if l == 0:
                r = min(img.width, l + h)
            elif r == img.width:
                l = max(0, r - h)
    return img.crop((l, t, r, b))


def main():
    from PIL import Image
    src = MEMBERS.read_text(encoding='utf-8')
    wanted = {}
    for arg in sys.argv[1:]:
        if '=' in arg:
            k, v = arg.split('=', 1)
            wanted[k.strip()] = v.strip()
    for m in re.finditer(r"id:\s*'(\w+)'.*?roblox:\s*'([^']*)'", src, re.S):
        wanted.setdefault(m.group(1), m.group(2))
    OUT.mkdir(parents=True, exist_ok=True)
    found, missing = [], []
    for mid, user in wanted.items():
        if not user:
            missing.append((mid, 'sin usuario de Roblox')); continue
        print(f'{mid}: {user}')
        res = call('users', '/v1/usernames/users', {'usernames': [user], 'excludeBannedUsers': False})
        rows = res.get('data') or []
        if not rows:
            missing.append((mid, f'usuario "{user}" no encontrado')); continue
        uid, real = rows[0]['id'], rows[0]['name']
        url = bust_url(uid)
        if not url:
            missing.append((mid, 'sin miniatura disponible')); continue
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30) as r:
            img = Image.open(io.BytesIO(r.read())).convert('RGBA')
        img = trim_alpha(img)
        img.save(OUT / f'{mid}.webp', 'WEBP', quality=88, method=6)
        # actualizar members.js
        pat = re.compile(r"(id:\s*'%s'.*?roblox:\s*)'[^']*'(,\s*avatar:\s*)'[^']*'" % re.escape(mid), re.S)
        src = pat.sub(lambda mm: f"{mm.group(1)}'{real}'{mm.group(2)}'img/avatars/{mid}.webp'", src, count=1)
        found.append((mid, real, uid))
    MEMBERS.write_text(src, encoding='utf-8')
    print('\nOK  :', ', '.join(f'{a} ({b}, id {c})' for a, b, c in found) or '—')
    print('FALTAN:', ', '.join(f'{a} [{b}]' for a, b in missing) or '—')


if __name__ == '__main__':
    main()
