# Entrepadel · web

Web estática, sin build:

| Página | Archivo |
|---|---|
| Home general | `index.html` |
| Para jugadores | `jugadores/index.html` |
| Para entrenadores | `entrenadores/index.html` |
| Para clubes | `clubes/index.html` |
| Aviso legal y privacidad | `aviso-legal.html`, `privacidad.html` |

- Estilos comunes: `assets/site.css`. Script común: `assets/site.js`.
- Ilustraciones: `img/ilustraciones/*.svg`, con el texto convertido a trazos.
- Las cuatro páginas se generan con `marca/_generador/build_web.py`, fuera de esta carpeta: cabecera, pie y textos están ahí. Edita el script y ejecútalo (`python build_web.py`) en vez de tocar los HTML a mano.
- Las ilustraciones salen de `marca/_generador/gen_illus.py`, y `build_web.py` las copia aquí.

## Antes de hacerla pública

- [x] Crear el formulario en Tally (ver abajo) y poner su ID en `assets/site.js` → `tallyFormId`. Publicado: `https://tally.so/r/DqdjQN`.
- [ ] Rellenar el contacto en `assets/site.js` (email, WhatsApp, Instagram). Lo que quede vacío no se muestra.
- [ ] Rellenar los huecos de `aviso-legal.html` y `privacidad.html` (titular, NIF, domicilio, email). La LSSI exige el aviso legal desde que la web existe.
- [ ] Aceptar el acuerdo de tratamiento de datos (DPA) de Tally y guardar una copia (`legal/interno/encargados_tratamiento.md`).

## Formulario de lista de espera (Tally)

La web pasa a Tally el perfil de la persona (`jugador`, `entrenador` o `club`) en un campo oculto, y el formulario enseña solo las preguntas de ese perfil.

1. Crea una cuenta en tally.so y un formulario nuevo: "Entrepadel · Lista de espera".
2. Escribe `/hidden` y añade un bloque de **campos ocultos** con un campo llamado exactamente `perfil`.
3. Preguntas comunes:
   - Nombre: respuesta corta, obligatoria.
   - Email: tipo email, obligatoria.
   - Teléfono: tipo teléfono, opcional.
   - Ciudad o zona: respuesta corta, obligatoria.
4. Añade un bloque de **lógica condicional** por perfil, "si `perfil` **no es** `jugador` → ocultar bloques…" (en Tally, "mostrar bloques" no oculta nada si los bloques no se han marcado antes como ocultos; con "no es → ocultar" no hace falta):
   - **jugador:** Nivel aproximado (desplegable: Iniciación, Intermedio bajo, Intermedio, Intermedio alto, Avanzado, No lo sé). Cuándo podrías entrenar (casillas: Mañanas, Mediodía, Tardes, Fines de semana).
   - **entrenador:** Club o clubes donde das clase (respuesta corta). ¿Tienes titulación? (opción única: Sí, En curso, No).
   - **club:** Nombre del club (corta). Número de pistas (número). Tu cargo (corta).
5. Al final:
   - Comentario: respuesta larga, opcional.
   - Casilla obligatoria: "He leído la política de privacidad", con enlace a `https://unaisdev.github.io/entrepadel-web/privacidad.html`.
   - Casilla opcional, sin marcar: "Quiero recibir novedades de Entrepadel".
6. Página de agradecimiento: "¡Apuntado! Te escribiremos cuando lleguemos a tu zona."
7. Diseño: tipografía Inter, botón `#12553A` con texto blanco, fondo transparente.
8. Publica el formulario. El ID es la parte final del enlace: `https://tally.so/r/AbC123` → `AbC123`.
9. En la configuración del formulario, activa los avisos por email para cada respuesta nueva.

## Probar en local

```powershell
python -m http.server 8765 --directory web
```

Y abre `http://127.0.0.1:8765/`.

## Publicar en GitHub Pages

El repositorio es `unaisdev/entrepadel-web` (público: en el plan gratuito, Pages solo funciona con repositorios públicos). Al hacer push a `main`, en 1–2 minutos se publica en `https://unaisdev.github.io/entrepadel-web/`.

## Dominio propio (cuando exista)

1. Crea un archivo `CNAME` con el dominio, por ejemplo `entrepadel.es`.
2. En tu proveedor de dominio, apunta el dominio a GitHub Pages: registros A a las IP de GitHub, o un CNAME a `unaisdev.github.io` para `www`.
3. En GitHub, en Settings → Pages, activa "Enforce HTTPS".
4. Cambia `SITE` en `marca/_generador/build_web.py` y vuelve a generar las páginas.
