const fs = require("node:fs");
const path = require("node:path");
const { name, experience, skills, linkedin, portfolio, url, summary } = require("../src/data/resume.json");

const job = experience[0];
const jobTitle = job.roles[0].position;
const profile = {
  "@context": "https://schema.org",
  "@type": "Person",
  name, jobTitle, url,
  worksFor: { "@type": "Organization", name: job.company },
  sameAs: [linkedin, portfolio],
  knowsAbout: Object.values(skills).flat(),
};

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}

const title = escapeHtml([name, jobTitle, "Résumé"].join(" | "));
const metadata = [
  '<title>' + title + '</title>',
  '<link rel="canonical" href="' + escapeHtml(url) + '">',
  '<meta name="description" content="' + escapeHtml(summary) + '">',
  '<meta property="og:title" content="' + title + '">',
  '<meta property="og:description" content="' + escapeHtml(summary) + '">',
  '<meta property="og:url" content="' + escapeHtml(url) + '">',
  '<script type="application/ld+json">' + JSON.stringify(profile).replaceAll("<", "\\u003c") + '</script>',
].join("\n");
const file = path.resolve(process.env.BUILD_PATH || "build", "index.html");
const html = fs.readFileSync(file, "utf8");
fs.writeFileSync(file, html.replace(/<title>.*?<\/title>/, () => metadata));
