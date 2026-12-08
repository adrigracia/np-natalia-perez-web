const nodemailer = require("nodemailer");

const DESTINATARIO = "fisioterapianataliaperez@gmail.com";
const PUNTUACION_MINIMA_RECAPTCHA = 0.5;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function verificarRecaptcha(token) {
  const respuesta = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      secret: process.env.RECAPTCHA_SECRET_KEY,
      response: token,
    }),
  });
  return respuesta.json();
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  const { nombre, apellidos, correo, asunto, mensaje, aceptacion, recaptchaToken } = req.body || {};

  if (!nombre || !apellidos || !correo || !asunto || !mensaje || !recaptchaToken) {
    res.status(400).json({ ok: false, error: "missing_fields" });
    return;
  }

  if (!aceptacion) {
    res.status(400).json({ ok: false, error: "privacy_not_accepted" });
    return;
  }

  if (!EMAIL_REGEX.test(correo)) {
    res.status(400).json({ ok: false, error: "invalid_email" });
    return;
  }

  try {
    const verificacion = await verificarRecaptcha(recaptchaToken);

    if (!verificacion.success || (typeof verificacion.score === "number" && verificacion.score < PUNTUACION_MINIMA_RECAPTCHA)) {
      res.status(400).json({ ok: false, error: "recaptcha_failed" });
      return;
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: DESTINATARIO,
      replyTo: correo,
      subject: `[Web · Contacto] ${asunto}`,
      text: `Nombre: ${nombre} ${apellidos}\nCorreo: ${correo}\nAsunto: ${asunto}\n\n${mensaje}`,
    });

    res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Error al procesar el formulario de contacto:", error);
    res.status(500).json({ ok: false, error: "server_error" });
  }
};
