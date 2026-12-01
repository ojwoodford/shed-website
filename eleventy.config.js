import path from "node:path";

function toRelativeUrl(targetUrl, currentPageUrl) {
  if (!targetUrl || !targetUrl.startsWith("/") || targetUrl.startsWith("//")) {
    return targetUrl;
  }

  const hashIndex = targetUrl.indexOf("#");
  const hash = hashIndex >= 0 ? targetUrl.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? targetUrl.slice(0, hashIndex) : targetUrl;

  const queryIndex = withoutHash.indexOf("?");
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : "";
  const targetPath = (queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash) || "/";

  const fromDir = currentPageUrl.endsWith("/")
    ? currentPageUrl.slice(0, -1) || "/"
    : path.posix.dirname(currentPageUrl);

  const isDirectoryTarget = targetPath.endsWith("/");
  const normalizedTarget = targetPath === "/" ? "/" : targetPath.replace(/\/$/, "");

  let rel = path.posix.relative(fromDir, normalizedTarget);

  if (rel === "") {
    rel = "./";
  } else {
    if (!rel.startsWith(".")) {
      rel = `./${rel}`;
    }
    if (isDirectoryTarget && !rel.endsWith("/")) {
      rel = `${rel}/`;
    }
  }

  return `${rel}${query}${hash}`;
}

export default function (eleventyConfig) {
  // Rewrite root-based internal/asset URLs (/assets/..., /gallery/, /) to page-relative URLs (./..., ../...)
  // so the built _site works identically via file://, any local HTTP server, GitHub Pages subpaths, and custom domains.
  eleventyConfig.addTransform("relative-urls", function (content) {
    const outputPath = this.page.outputPath || "";
    if (!outputPath.endsWith(".html")) {
      return content;
    }

    const currentPageUrl = this.page.url || "/";
    return content.replace(
      /\b(href|src)="(\/(?!\/)[^"]*)"/g,
      (_match, attr, url) => `${attr}="${toRelativeUrl(url, currentPageUrl)}"`
    );
  });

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
