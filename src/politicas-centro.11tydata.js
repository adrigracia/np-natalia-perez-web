module.exports = {
  eleventyComputed: {
    permalink: (data) => {
      const secciones = (data.legal && data.legal.politicaCentro && data.legal.politicaCentro.secciones) || [];
      const politica = secciones.find((s) => s.type === "politicaCentro") || {};
      return politica.activo === false ? false : "politicas-centro.html";
    },
  },
};
