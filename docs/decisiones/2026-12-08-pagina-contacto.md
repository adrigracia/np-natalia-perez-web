# Página de Contacto

## Qué se pidió

Crear una página de Contacto sencilla, con:

- Formulario (nombre, apellidos, correo, asunto, mensaje — todos
  obligatorios) que envíe lo que se rellene al correo
  `fisioterapianataliaperez@gmail.com`.
- Protección anti-spam "de Google" (reCAPTCHA).
- Casilla obligatoria de aceptación de la política de privacidad: sin
  marcarla no se puede enviar.
- Dentro de la política de privacidad, aclarar qué se hace con los
  datos del formulario (se guardan en una base de datos solo para
  poder responder/recontactar, nunca para publicidad).
- Dirección (`C/ Gremi de Sabaters 67 - Palma`) editable desde el CMS,
  junto con un botón "Ver en Google Maps" que abra la URL.
- Estética en verde (salvia), en línea con el resto del sitio.

## Qué se decidió

- **Hosting: Vercel** (confirmado por la propia usuaria). Al ser un
  sitio estático sin servidor propio, el envío de correo se resuelve
  con una función serverless de Vercel (`api/contact.js`), no con un
  servicio externo de terceros — así no hace falta crear ninguna
  cuenta nueva aparte de lo que ya existe (Google, Vercel).
- **reCAPTCHA v3 (invisible)**, elegido explícitamente por la usuaria
  frente a la casilla "No soy un robot" (v2).
- El correo se envía por **SMTP de Gmail vía `nodemailer`**, usando la
  propia cuenta `fisioterapianataliaperez@gmail.com` como remitente
  (con una "contraseña de aplicación", no la contraseña normal).
- Los 5 campos del formulario son obligatorios (nombre, apellidos,
  correo, asunto, mensaje): no tendría sentido permitir un mensaje
  vacío. Se asume que esto encaja con "todos obligatorios" del
  pedido original, aunque el mensaje original enumeraba "asunto y
  texto" aparte de "todos obligatorios".
- La casilla de aceptación usa el atributo HTML `required` nativo:
  sin JavaScript adicional, el navegador bloquea el envío si no está
  marcada.
- "Contacto" se añadió automáticamente al menú principal (si no, la
  página quedaría sin enlace visible en ningún sitio). Es editable /
  ocultable como cualquier otro enlace del menú, en Navegación → Menú.

## Archivos que cambiaron

- `src/contacto.html` (nuevo): página, formulario y JS de envío
  (reCAPTCHA + `fetch` a `/api/contact`).
- `src/css/contacto.css` (nuevo): estilos, verde salvia para el botón
  de enviar y la casilla.
- `src/_data/paginas/contacto.json` (nuevo): dirección, texto y
  enlace del botón de mapa, editables desde Páginas → Contacto.
- `src/admin/config.yml` y `src/admin-sveltia/config.yml`: nuevo tipo
  `contacto` en Páginas; se bajó el mínimo de `secciones` de 2 a 1
  (Contacto solo necesita una).
- `src/_data/navegacion/menu.json`: nuevo enlace "Contacto" →
  `contacto.html`.
- `src/_includes/nav.html`: el prefijo de página (`index.html`) que se
  añade a los enlaces del menú ahora solo se aplica a anclas (`#...`),
  no a enlaces a páginas completas como `contacto.html` — si no, en
  páginas que no son Home el enlace se habría roto
  (`index.htmlcontacto.html`).
- `src/_data/legal/privacidad.json`: se añadió una aclaración bajo
  "¿Con qué finalidad tratamos tus datos personales?" sobre el uso de
  los datos del formulario de contacto (solo para responder/recontactar,
  nunca para publicidad).
- `api/contact.js` (nuevo): función serverless de Vercel. Valida los
  campos, verifica el token de reCAPTCHA contra la API de Google
  (`siteverify`, umbral de puntuación 0.5) y envía el correo con
  `nodemailer`.
- `vercel.json` (nuevo): `buildCommand: npx eleventy`,
  `outputDirectory: _site`, para que Vercel sepa construir el sitio
  Eleventy y desplegar la función de `/api`.
- `package.json` / `package-lock.json`: se añadió `nodemailer` como
  dependencia de producción (no de desarrollo, hace falta en runtime).

## Qué queda pendiente (requiere acceso que Claude no tiene)

Antes de que el formulario funcione de verdad en producción:

1. **Crear una clave reCAPTCHA v3** en
   [google.com/recaptcha/admin](https://www.google.com/recaptcha/admin)
   para el dominio real de la web. Sustituir el texto
   `TU_CLAVE_PUBLICA_RECAPTCHA_V3` en `src/contacto.html` (aparece dos
   veces) por la **clave pública (site key)**.
2. En el proyecto de Vercel, añadir estas **variables de entorno**:
   - `RECAPTCHA_SECRET_KEY`: la clave secreta de reCAPTCHA (la otra
     mitad del par, del mismo sitio de Google).
   - `SMTP_USER`: `fisioterapianataliaperez@gmail.com`.
   - `SMTP_PASS`: una ["contraseña de aplicación"](https://myaccount.google.com/apppasswords)
     de esa cuenta de Gmail (requiere tener activada la verificación
     en dos pasos). No es la contraseña normal de la cuenta.
3. Probar el envío real una vez desplegado (local no puede probar la
   función serverless completa sin `vercel dev` y las claves reales).

## Otros detalles abiertos

- El correo de contacto que se usa en el formulario
  (`fisioterapianataliaperez@gmail.com`, indicado en esta conversación)
  no coincide exactamente con el que ya aparecía en el texto legal
  existente (`fisioteraoianataliaperez@gmail.com`, con una errata
  aparente). No se ha tocado el texto legal existente por no ser parte
  de lo pedido — si es una errata, avisar para corregirla en ambos
  sitios a la vez.
