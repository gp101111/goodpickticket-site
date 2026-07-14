export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({"src/assets": "assets"});
  eleventyConfig.addPassthroughCopy({"src/images": "images"});
  eleventyConfig.addPassthroughCopy({"src/admin": "admin"});
  eleventyConfig.addPassthroughCopy({"src/robots.txt": "robots.txt"});
  eleventyConfig.addCollection("postsByDate", c => c.getFilteredByTag("post").sort((a,b)=>b.date-a.date));
  eleventyConfig.addFilter("dateKo", d => { d=new Date(d); return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`; });
  return {dir:{input:"src",includes:"_includes",output:"_site"},markdownTemplateEngine:"njk",htmlTemplateEngine:"njk"};
}
