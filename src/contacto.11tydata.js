module.exports = {
  eleventyComputed: {
    permalink: (data) => (data.paginas.contacto.activo === false ? false : "contacto.html"),
  },
};
