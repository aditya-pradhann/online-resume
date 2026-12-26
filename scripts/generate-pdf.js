const fs = require("node:fs/promises");
const path = require("node:path");
const resume = require("../src/data/resume.json");
const { createResumePdf } = require("../src/resumePdf");

async function generate() {
  const file = path.join(__dirname, "../public/static", resume.pdf.filename);
  const bytes = await createResumePdf(resume);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, bytes);
}

generate().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
