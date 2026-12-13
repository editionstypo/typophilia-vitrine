import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/medias");
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

  eleventyConfig.addCollection("billets", (api) =>
    api.getFilteredByGlob("src/journal/*.md").sort((a, b) => b.date - a.date)
  );

  const mois = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
  eleventyConfig.addFilter("dateFr", (d) => {
    const x = new Date(d);
    return `${x.getUTCDate()} ${mois[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("dateIso", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("extrait", (html, n = 40) => {
    const txt = String(html || "").replace(/<figure[\s\S]*?<\/figure>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/\s+/g, " ").trim();
    const mots = txt.split(" ");
    return mots.length > n ? mots.slice(0, n).join(" ") + "…" : txt;
  });
  const version = Date.now().toString(36);
  eleventyConfig.addGlobalData("version", version);
  eleventyConfig.addGlobalData("versionTest", (process.env.PATH_PREFIX || "/") !== "/");
  eleventyConfig.addFilter("head", (arr, n) => arr.slice(0, n));
  eleventyConfig.addFilter("annee", () => new Date().getFullYear());

  return {
    pathPrefix: process.env.PATH_PREFIX || "/",
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
