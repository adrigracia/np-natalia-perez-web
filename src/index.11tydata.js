module.exports = {
  eleventyComputed: {
    permalink: (data) => (data.paginas.home.activo === false ? false : "index.html"),
  },
};
