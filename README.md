# Los Papus · Representantes

Presentación del equipo de **Los Papus** (clan de Roblox, Colombia): https://lospapusxdd.github.io/Representantes/

Sitio estático, sin build: `index.html` + `style.css` + `app.js` + `members.js`.

## Editar representantes
Todo está en `members.js` (nombre, rol, colores, bio, stats).

## Avatares de Roblox
```bash
pip install pillow
python3 scripts/avatars.py gabriel=UsuarioRoblox saeed=OtroUsuario jero=... juan=... isabella=... akiro=...
```
Descarga el busto de cada uno (API oficial de Roblox, o roproxy si falla), lo guarda en `img/avatars/<id>.webp` y actualiza `roblox`/`avatar` en `members.js`. Si alguien no tiene avatar, se muestra su inicial con su color.

## Rendimiento
Sin canvas ni loader: scroll-snap nativo, fondos con gradientes CSS, solo `transform`/`opacity`, animaciones pausadas fuera de pantalla o con la pestaña oculta, `prefers-reduced-motion` respetado y fuentes locales.
