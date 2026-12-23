module.exports = function (eleventyConfig){
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/portfolio.css");
  eleventyConfig.addPassthroughCopy("src/blog.css");
  eleventyConfig.addPassthroughCopy("src/resume.pdf");
  return { dir: {input: "src", output: "_site"} };
}
