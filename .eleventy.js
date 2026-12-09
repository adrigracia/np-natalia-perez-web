const markdownIt = require("markdown-it")({ html: false, breaks: false, linkify: false });

// Los enlaces externos (http/https) de cualquier texto en markdown se abren
// en una pestaña nueva, igual que ya hacían los enlaces de legal.html y
// politicas-centro.html antes de pasar por el CMS.
const defaultLinkOpen = markdownIt.renderer.rules.link_open || function (tokens, idx, options, env, self) {
  return self.renderToken(tokens, idx, options);
};
markdownIt.renderer.rules.link_open = function (tokens, idx, options, env, self) {
  const href = tokens[idx].attrGet("href") || "";
  if (/^https?:\/\//.test(href)) {
    tokens[idx].attrSet("target", "_blank");
    tokens[idx].attrSet("rel", "noopener");
  }
  return defaultLinkOpen(tokens, idx, options, env, self);
};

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

  // Igual que "markdownify", pero cada párrafo generado lleva la clase que
  // se le pase como segundo argumento. Hace falta cuando el CSS necesita
  // que cada párrafo sea su propio elemento con esa clase (como en
  // "informativa__text", donde display:contents en el contenedor hace que
  // cada párrafo se trate como un hijo directo del flex de la sección).
  eleventyConfig.addFilter("markdownifyParrafos", function (value, className) {
    var atributo = className ? ' class="' + className + '"' : "";
    return (value || "")
      .split(/\n\s*\n/)
      .map(function (parrafo) {
        return "<p" + atributo + ">" + markdownIt.renderInline(parrafo.trim()) + "</p>";
      })
      .join("\n");
  });

  // Busca dentro de "secciones" (la lista de bloques de una página) el
  // bloque de un tipo concreto, por ejemplo {{ paginas.home.secciones | seccion: "hero" }}.
  eleventyConfig.addFilter("seccion", function (secciones, tipo) {
    return (secciones || []).find(function (s) { return s.type === tipo; }) || {};
  });

  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/public": "public" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });
  eleventyConfig.addPassthroughCopy({ "src/admin-sveltia": "admin-sveltia" });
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
