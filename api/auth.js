module.exports = function handler(req, res) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;

  if (!clientId) {
    res.status(500).send("Falta configurar GITHUB_OAUTH_CLIENT_ID en Vercel.");
    return;
  }

  const redirectUri = `https://${req.headers.host}/api/callback`;
  const state = Math.random().toString(36).slice(2);

  const url =
    "https://github.com/login/oauth/authorize" +
    `?client_id=${encodeURIComponent(clientId)}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    "&scope=repo,user" +
    `&state=${state}`;

  res.writeHead(302, { Location: url });
  res.end();
};
