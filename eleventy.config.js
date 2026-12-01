import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  // Automatically rewrites asset and internal URLs when deployed under a GitHub Pages repository subpath
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Copy static media, logos, JS, and main CSS straight through to _site
  eleventyConfig.addPassthroughCopy("src/assets/images");
  eleventyConfig.addPassthroughCopy("src/assets/logos");
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy("src/assets/css/main.css");

  // Ordered collection of all content sections
  eleventyConfig.addCollection("sections", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/content/sections/*.md")
      .sort((a, b) => (a.data.order || 0) - (b.data.order || 0));
  });

  // Filter sections belonging to a specific page
  eleventyConfig.addFilter("byPageGroup", function (sections, group) {
    return (sections || []).filter((item) => item.data.pageGroup === group);
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
}
