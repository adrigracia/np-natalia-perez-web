# Decisiones de trabajo

Carpeta de bitácora para que cualquier sesión de Claude (este Mac, una
sesión en la nube desde `claude.ai/code`, o la que sea) tenga el mismo
contexto sin que haya que repetirlo cada vez. Se sube a GitHub junto con
el resto del código, así que viaja con la rama.

## Cómo usarla

- Un archivo por tema o por sesión de trabajo, con fecha:
  `AAAA-MM-DD-tema-breve.md`.
- Antes de empezar a tocar código en una sesión nueva, lee los archivos
  de aquí (ordenados por fecha) para no repetir decisiones ya tomadas
  ni deshacer algo a propósito.
- Al terminar un bloque de trabajo con cambios relevantes, añade un
  archivo nuevo (no edites los anteriores, son histórico) con:
  - Qué se pidió y qué se decidió.
  - Qué archivos cambiaron y por qué.
  - Qué queda pendiente o abierto.
- Esto es para contexto de trabajo, no sustituye los documentos de
  `docs/01-BRIEF.md`, `02-REFERENCIAS.md` y `03-SECCIONES.md`, que son
  las decisiones de diseño ya cerradas del proyecto.

## Convenciones del proyecto (válidas para cualquier sesión)

- **Nunca tocar `main` ni desplegar sin que la usuaria lo pida
  explícitamente.** Todo el trabajo en curso vive en ramas `claude/...`;
  los commits se hacen localmente y solo se suben (`git push`) cuando se
  pide expresamente.
- La web se publica cuando alguien sube el sitio al hosting a mano (o,
  para una rama, Vercel genera una preview automática al hacer push a
  GitHub) — nunca al fusionar a `main` sin que se pida.
- Mobile-first siempre: cualquier cambio de diseño se revisa primero en
  móvil, luego en tablet/escritorio.
- Para probar en local: `npx eleventy` construye `_site/`, y se sirve
  con el servidor definido en `.claude/launch.json` (puerto 4173).
  Si se edita `src/css/home.css`, el navegador puede servir una copia
  cacheada: el `<link>` en `src/index.html` lleva un parámetro
  `?v=N` justo para forzar la recarga — hay que subir ese número en
  cada cambio de `home.css` mientras se itera en local.
