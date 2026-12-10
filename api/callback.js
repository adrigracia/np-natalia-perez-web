// "Puente" de autenticación para que Decap/Sveltia CMS puedan iniciar
// sesión con GitHub en un sitio estático (sin este proxy, GitHub no deja
// hacer login directo desde el navegador porque haría falta exponer la
// clave secreta de la OAuth App).
//
// Protocolo esperado por el CMS: esta página, dentro de la ventana
// emergente de login, intercambia el "code" de GitHub por un token de
// acceso y se lo manda a la ventana que la abrió mediante postMessage,
// con el formato exacto "authorization:github:success:{...}".

module.exports = async function handler(req, res) {
  const { code } = req.query || {};

  if (!code) {
    res.status(400).send("Falta el código de autorización de GitHub.");
    return;
  }

  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    res.status(500).send("Falta configurar GITHUB_OAUTH_CLIENT_ID / GITHUB_OAUTH_CLIENT_SECRET en Vercel.");
    return;
  }

  try {
    const respuestaToken = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
    });
    const datosToken = await respuestaToken.json();

    if (!datosToken.access_token) {
      res.status(400).send("GitHub no devolvió un token de acceso válido.");
      return;
    }

    const mensaje = JSON.stringify({ token: datosToken.access_token, provider: "github" });

    res.setHeader("Content-Type", "text/html");
    res.status(200).send(`
      <!doctype html>
      <html lang="es">
        <body>
          <script>
            (function () {
              function enviarToken() {
                window.opener.postMessage(
                  'authorization:github:success:${mensaje}',
                  window.opener.location.origin
                );
              }
              function recibirMensaje(evento) {
                window.removeEventListener("message", recibirMensaje, false);
                enviarToken();
              }
              window.addEventListener("message", recibirMensaje, false);
              window.opener.postMessage("authorizing:github", "*");
            })();
          </script>
        </body>
      </html>
    `);
  } catch (error) {
    console.error("Error en el callback de OAuth con GitHub:", error);
    res.status(500).send("Error al procesar la autenticación con GitHub.");
  }
};
