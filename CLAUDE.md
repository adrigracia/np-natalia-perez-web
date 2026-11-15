# Natalia Pérez Fisioterapia — notas para Claude

Sitio estático con Eleventy (`src/` → `_site/`). Antes de tocar código:

1. Lee `docs/01-BRIEF.md`, `02-REFERENCIAS.md` y `03-SECCIONES.md`: son
   las decisiones de diseño y contenido ya cerradas del proyecto.
2. Lee **todos** los archivos de `docs/decisiones/`, ordenados por
   fecha: es la bitácora de trabajo entre sesiones (qué se ha pedido,
   qué se ha construido, qué sigue abierto). Al terminar un bloque de
   trabajo con cambios relevantes, añade ahí un archivo nuevo con fecha
   siguiendo `docs/decisiones/README.md`.

## Reglas de trabajo (todas las sesiones, cualquier dispositivo)

- **Nunca tocar `main` ni desplegar la web sin que la usuaria lo pida
  explícitamente.** Todo el trabajo en curso va en ramas `claude/...`,
  con commits locales; solo se hace `git push` cuando se pide de forma
  expresa.
- Mobile-first siempre: revisar primero en móvil, luego tablet/escritorio.
- Build local: `npx eleventy`. Servidor local definido en
  `.claude/launch.json` (puerto 4173). Si se edita `src/css/home.css`,
  subir el número de `?v=N` en el `<link>` de `src/index.html` para
  evitar que el navegador sirva una copia cacheada durante el desarrollo.
