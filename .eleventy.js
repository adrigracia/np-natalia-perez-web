const markdownIt = require("markdown-it")({ html: false, breaks: false, linkify: false });

module.exports = function (eleventyConfig) {
  // Convierte un campo de texto del CMS (markdown: negrita, enlaces...) a
  // HTML. Se usa en bloques de texto libre como el de la promoción, donde
  // Natalia tiene que poder escribir y dar formato a todo el texto, no solo
  // rellenar datos sueltos.
  eleventyConfig.addFilter("markdownify", function (value) {
    return markdownIt.render(value || "");
  });

  // Igual que "markdownify" pero sin envolver el resultado en <p>: para
  // campos de una sola línea (como el párrafo del hero) donde esa etiqueta
  // ya la pone la propia plantilla.
  eleventyConfig.addFilter("markdownifyInline", function (value) {
    return markdownIt.renderInline(value || "");
  });

  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/public": "public" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });
  eleventyConfig.ignores.add("src/public/**");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
    htmlTemplateEngine: "liquid",
    templateFormats: ["html"],
  };
};
