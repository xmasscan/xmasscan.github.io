module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/portfolio.css");
  eleventyConfig.addPassthroughCopy("src/blog.css");
  eleventyConfig.addPassthroughCopy("src/post.css");
  eleventyConfig.addPassthroughCopy("src/resume.pdf");

  // "Dec 17, 2026" style dates (UTC so the day never shifts)
  eleventyConfig.addFilter("readableDate", (date) =>
    date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    })
  );

  // "2026-12-17", for <time datetime="...">
  eleventyConfig.addFilter("isoDate", (date) =>
    date.toISOString().slice(0, 10)
  );

  // post tags without the internal "posts" collection tag
  eleventyConfig.addFilter("postTags", (tags) =>
    [].concat(tags || []).filter((tag) => tag !== "posts")
  );

  return { dir: { input: "src", output: "_site" } };
};
