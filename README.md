# Entrepadel · landing page

Web estática (sin build): `index.html`, `aviso-legal.html` y `privacidad.html`.

## Antes de hacerla pública

- [ ] Rellenar los canales de contacto en `index.html`: busca `const CONTACT` (email, WhatsApp, Instagram). Los que queden vacíos no se muestran.
- [ ] Rellenar los huecos de `aviso-legal.html` y `privacidad.html` (titular, NIF, domicilio, email). La LSSI exige el aviso legal desde que la web existe.
- [ ] Repasar los textos con lo que se acuerde con los clubes (precios de ejemplo, condiciones del piloto).

## Publicar en GitHub Pages

En el plan gratuito de GitHub, Pages solo funciona con repositorios **públicos**.

```powershell
cd web
git init -b main
git add .
git commit -m "Landing de Entrepadel"
gh repo create entrepadel-web --public --source . --push
gh api -X POST repos/{owner}/entrepadel-web/pages -f "source[branch]=main" -f "source[path]=/"
```

En 1–2 minutos queda en `https://<usuario>.github.io/entrepadel-web/`.

## Dominio propio (cuando exista)

1. Crea un archivo `CNAME` con el dominio, por ejemplo `entrepadel.es`.
2. En tu proveedor de dominio, apunta el dominio a GitHub Pages (registros A a las IP de GitHub, o CNAME a `<usuario>.github.io` para un `www`).
3. En GitHub, en Settings → Pages, activa "Enforce HTTPS".
