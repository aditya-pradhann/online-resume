// Shared by the browser download and the build's direct PDF link.
const { PDFDocument, StandardFonts, PageSizes, rgb } = require("pdf-lib");

async function createResumePdf(resume) {
  const doc = await PDFDocument.create({ updateMetadata: false });
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.08, 0.12, 0.19);
  const blue = rgb(0.05, 0.22, 0.57);
  const margin = 36;
  const [width, height] = PageSizes.A4;
  const lineWidth = width - 2 * margin;
  const title = resume.experience[0].roles[0].position;
  doc.setTitle([resume.name, title].join(" - "));
  doc.setAuthor(resume.name);
  doc.setLanguage("en");
  let page;
  let y;

  function reserve(space) {
    if (!page || y - space < margin) {
      page = doc.addPage(PageSizes.A4);
      y = height - margin;
    }
  }

  function text(value, size = 10.5, font = regular, color = ink, indent = 0) {
    const leading = size * 1.27;
    const lines = [];
    let line = "";
    for (const word of value.split(" ")) {
      const next = line ? line + " " + word : word;
      if (font.widthOfTextAtSize(next, size) > lineWidth - indent && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    lines.push(line);
    reserve(lines.length * leading);
    for (const [index, content] of lines.entries()) {
      const x = margin + (index ? indent : 0);
      page.drawText(content, { x, y: y - size, font, size, color });
      y -= leading;
    }
  }

  function section(label) {
    reserve(70);
    y -= 8;
    text(label, 13, bold, blue);
    y -= 3;
    page.drawLine({
      start: { x: margin, y }, end: { x: width - margin, y },
      thickness: 0.65, color: blue,
    });
    y -= 6;
  }

  text(resume.name, 24, bold);
  text(title, 14, bold, blue);
  y -= 4;
  const domain = url => new URL(url).hostname;
  const linkedin = new URL(resume.linkedin);
  text([resume.email, resume.pdf.phone, domain(resume.portfolio),
    linkedin.hostname.replace(/^www\./, "") + linkedin.pathname].join("  |  "), 10);
  y -= 6;
  text(resume.summary);

  section("Experience");
  for (const job of resume.experience) {
    reserve(64);
    text(job.company + "  |  " + job.location, 12, bold);
    for (const role of job.roles) {
      reserve(48);
      text(role.position + "  |  " + role.duration, 11, bold);
      y -= 3;
      for (const item of role.highlights) {
        text("- " + item, 10.5, regular, ink, 7);
        y -= 2;
      }
      y -= 5;
    }
  }

  section("Skills");
  for (const [group, skills] of Object.entries(resume.skills)) {
    text(group + " - " + skills.join(", "));
  }

  section("Education");
  const { degree, school, duration } = resume.education;
  text(degree + "  |  " + duration, 11, bold);
  text(school);
  return doc.save();
}

module.exports = { createResumePdf };
