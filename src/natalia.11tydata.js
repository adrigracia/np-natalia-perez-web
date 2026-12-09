module.exports = {
  eleventyComputed: {
    permalink: (data) => (data.paginas.natalia.activo === false ? false : "natalia.html"),
  },
};
