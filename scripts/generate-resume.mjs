// Renders both resume PDFs from scripts/resume-content.mjs into /public.
// Run with `npm run resume:generate` after editing the content module.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import PDFDocument from "pdfkit";

import { resumes } from "./resume-content.mjs";
import { tailoredResumes } from "./resume-tailored.mjs";

const projectRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(projectRoot, "public");
// Job-specific resumes stay out of /public so they are never served with the
// site, and out of git (see .gitignore).
const tailoredDir = path.join(projectRoot, "tailored-resumes");

// Type scale follows resume.pdf: a large body size with airy leading so the
// bullets stay easy to read line by line, rather than a dense one-pager.
const PAGE_MARGIN = 40;
const BODY_SIZE = 10.4;
const BODY_LINE_GAP = 3;
// Dark blue palette: navy carries every structural element and every bolded
// keyword, body copy is a blue-tinted near-black that still prints cleanly.
const NAVY = "#12386e";
const INK = "#1c2b45";
const MUTED = "#54627a";
const RULE = "#b9c6db";

/**
 * Content marks emphasis with **double asterisks**. Splits a string into
 * runs so the renderer can alternate regular and bold without leaving the
 * markers in the PDF.
 */
function splitEmphasis(text) {
  return text
    .split("**")
    .map((chunk, index) => ({ text: chunk, bold: index % 2 === 1 }))
    .filter((run) => run.text.length > 0);
}

function renderResume(resume, outputPath) {
  const doc = new PDFDocument({
    size: "A4",
    margins: {
      top: PAGE_MARGIN,
      bottom: PAGE_MARGIN,
      left: PAGE_MARGIN,
      right: PAGE_MARGIN,
    },
    info: {
      Title: `${resume.name} — ${resume.headline}`,
      Author: resume.name,
      Subject: resume.headline,
    },
  });

  const stream = fs.createWriteStream(outputPath);

  doc.pipe(stream);

  const left = doc.page.margins.left;
  const contentWidth =
    doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const pageBottom = doc.page.height - doc.page.margins.bottom;

  // pdfkit only breaks pages mid-flow, so headings and role headers reserve
  // the space they need up front rather than stranding a title at the fold.
  const reserve = (points) => {
    if (doc.y + points > pageBottom) doc.addPage();
  };

  // Never opens a blank page when the cursor is already at the top of one.
  const breakPage = () => {
    if (doc.y > doc.page.margins.top) doc.addPage();
  };

  /**
   * Draws a paragraph, rendering **marked** runs bold (and in `boldColor`)
   * via pdfkit's `continued` chaining so emphasis stays inline.
   */
  const text = (value, options = {}) => {
    const {
      size = BODY_SIZE,
      color = INK,
      boldColor = NAVY,
      lineGap = BODY_LINE_GAP,
      indent = 0,
      align = "left",
      width = contentWidth - indent,
      allBold = false,
    } = options;

    const runs = splitEmphasis(value);
    const startY = doc.y;
    const shared = { width, lineGap, align };

    if (runs.length === 0) return;

    runs.forEach((run, index) => {
      const isBold = allBold || run.bold;

      doc
        .font(isBold ? "Helvetica-Bold" : "Helvetica")
        .fontSize(size)
        .fillColor(isBold && !allBold ? boldColor : color);

      const opts = { ...shared, continued: index < runs.length - 1 };

      if (index === 0) {
        doc.text(run.text, left + indent, startY, opts);
      } else {
        doc.text(run.text, opts);
      }
    });
  };

  // ---- Header (centered) ----
  text(resume.name, { size: 20, color: NAVY, align: "center", allBold: true });
  doc.moveDown(0.15);
  text(resume.headline, { size: 12.5, color: MUTED, align: "center" });
  doc.moveDown(0.3);
  text(resume.contactLine, { size: 9.5, color: MUTED, align: "center" });
  doc.moveDown(0.75);

  for (const section of resume.sections) {
    // Education is short enough to keep whole; the others only need their
    // heading plus a first line or two.
    reserve(section.education ? 110 : 62);

    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor(NAVY)
      .text(section.heading, left, doc.y, {
        width: contentWidth,
        characterSpacing: 0.9,
      });

    const ruleY = doc.y + 3;

    doc
      .moveTo(left, ruleY)
      .lineTo(left + contentWidth, ruleY)
      .lineWidth(0.7)
      .strokeColor(RULE)
      .stroke();
    doc.y = ruleY + 7;

    if (section.paragraph) {
      text(section.paragraph);
      doc.moveDown(0.6);
    }

    for (const role of section.roles ?? []) {
      if (role.pageBreakBefore) breakPage();

      // Title and dates share a baseline: draw the dates right-aligned first,
      // then the title, so the title's wrapping drives the cursor.
      reserve(60);

      const headerY = doc.y;

      doc
        .font("Helvetica")
        .fontSize(10)
        .fillColor(MUTED)
        .text(role.dates, left, headerY + 2.4, {
          width: contentWidth,
          align: "right",
        });
      doc
        .font("Helvetica-Bold")
        .fontSize(12.2)
        .fillColor(NAVY)
        .text(role.title, left, headerY, {
          width: contentWidth - 130,
          lineBreak: false,
        });

      doc.moveDown(0.15);
      text(role.company, { size: 10, color: MUTED });
      doc.moveDown(0.4);

      for (const bullet of role.bullets) {
        reserve(32);

        const bulletY = doc.y;

        doc
          .font("Helvetica")
          .fontSize(BODY_SIZE)
          .fillColor(NAVY)
          .text("•", left + 3, bulletY, { width: 12, lineBreak: false });
        // The dot must not advance the cursor: its text has to start on the
        // same baseline, and it is the wrapped text that drives the flow.
        doc.y = bulletY;
        text(bullet, { indent: 17 });
        doc.moveDown(0.18);
      }

      doc.moveDown(0.4);
    }

    for (const [label, values] of section.skills ?? []) {
      reserve(30);
      text(`**${label}:** ${values}`);
      doc.moveDown(0.3);
    }

    if (section.education) {
      reserve(60);
      text(section.education.school, {
        size: 11.4,
        color: NAVY,
        allBold: true,
      });
      doc.moveDown(0.3);

      for (const [degree, years] of section.education.degrees) {
        const rowY = doc.y;

        doc
          .font("Helvetica")
          .fontSize(10)
          .fillColor(MUTED)
          .text(years, left, rowY, { width: contentWidth, align: "right" });
        doc
          .font("Helvetica")
          .fontSize(BODY_SIZE)
          .fillColor(INK)
          .text(degree, left, rowY, {
            width: contentWidth - 100,
            lineBreak: false,
          });
        doc.moveDown(0.35);
      }
    }

    doc.moveDown(0.35);
  }

  doc.end();

  return new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });
}

async function renderAll(entries, outputDir, label) {
  const names = Object.entries(entries);

  if (names.length === 0) return;
  fs.mkdirSync(outputDir, { recursive: true });

  for (const [key, resume] of names) {
    const outputPath = path.join(outputDir, resume.fileName);

    await renderResume(resume, outputPath);
    const { size } = fs.statSync(outputPath);

    console.log(
      `${key} → ${label}/${resume.fileName} (${(size / 1024).toFixed(1)} KB)`,
    );
  }
}

await renderAll(resumes, publicDir, "public");
await renderAll(tailoredResumes, tailoredDir, "tailored-resumes");
