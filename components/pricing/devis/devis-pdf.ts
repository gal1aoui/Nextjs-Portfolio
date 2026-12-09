import type { PDFFont, PDFPage, RGB } from "pdf-lib";

/**
 * Renders the estimator's result as an A4 PDF devis, in the browser. All
 * text arrives translated and formatted (DevisContent), so this file only
 * lays it out. pdf-lib loads on demand: it never weighs on the page itself.
 */

export const devisTemplates = ["classic", "modern", "minimal"] as const;

export type DevisTemplate = (typeof devisTemplates)[number];

export interface DevisLine {
  description: string;
  days: string;
  rate: string;
  amount: string;
}

export interface DevisContent {
  language: string;
  documentTitle: string;
  title: string;
  number: string;
  date: string;
  issuer: { name: string; lines: string[] };
  clientLabel: string;
  client: string[];
  projectLabel: string;
  project: string;
  timelineLabel: string;
  timeline: string;
  columns: { description: string; days: string; rate: string; amount: string };
  lines: DevisLine[];
  subtotalLabel: string;
  subtotal: string;
  rangeLabel: string;
  range: string;
  details: Array<{ label: string; value: string }>;
  notesTitle: string;
  notes: string[];
  footer: string;
}

interface Theme {
  header: "rule" | "band" | "plain";
  accent: RGB;
  ink: RGB;
  muted: RGB;
  rule: RGB;
  /** Text on the header band (modern). */
  onAccent: RGB;
  onAccentMuted: RGB;
  tableHead: "fill" | "accent" | "plain";
  headFill: RGB;
  zebra: RGB | null;
  totals: "box" | "filled" | "large";
}

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN = 48;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const FOOTER_SPACE = 36;

/** Characters Helvetica (WinAnsi) can draw beyond Latin-1. */
const WIN_ANSI_EXTRAS = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";

/**
 * The standard PDF fonts only cover WinAnsi: French number formatting uses
 * narrow no-break spaces, which become plain spaces; anything else outside
 * the set becomes "?" instead of breaking the whole document.
 */
export function toWinAnsi(text: string) {
  return text.normalize("NFC").replace(/./gu, (char) => {
    const code = char.codePointAt(0) ?? 0;

    // En quad to zero width space, narrow no-break, math and ideographic.
    if (
      (code >= 0x2000 && code <= 0x200b) ||
      code === 0x202f ||
      code === 0x205f ||
      code === 0x3000
    ) {
      return " ";
    }
    // Unicode hyphen and non-breaking hyphen.
    if (code === 0x2010 || code === 0x2011) return "-";

    return code <= 0xff || WIN_ANSI_EXTRAS.includes(char) ? char : "?";
  });
}

function wrap(text: string, font: PDFFont, size: number, width: number) {
  const lines: string[] = [];
  let current = "";

  for (const word of text.split(/\s+/).filter(Boolean)) {
    const candidate = current ? `${current} ${word}` : word;

    if (font.widthOfTextAtSize(candidate, size) <= width) {
      current = candidate;
      continue;
    }
    if (current) lines.push(current);
    current = word;
  }
  if (current) lines.push(current);

  return lines.length ? lines : [""];
}

export async function generateDevisPdf(
  content: DevisContent,
  template: DevisTemplate,
): Promise<Uint8Array> {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");

  const hex = (value: string) =>
    rgb(
      parseInt(value.slice(1, 3), 16) / 255,
      parseInt(value.slice(3, 5), 16) / 255,
      parseInt(value.slice(5, 7), 16) / 255,
    );

  const themes: Record<DevisTemplate, Theme> = {
    classic: {
      header: "rule",
      accent: hex("#12386e"),
      ink: hex("#1c2b45"),
      muted: hex("#5b6678"),
      rule: hex("#c9d3e3"),
      onAccent: hex("#ffffff"),
      onAccentMuted: hex("#dbe4f3"),
      tableHead: "fill",
      headFill: hex("#eef2f8"),
      zebra: null,
      totals: "box",
    },
    modern: {
      header: "band",
      accent: hex("#006fee"),
      ink: hex("#111827"),
      muted: hex("#6b7280"),
      rule: hex("#dbe2ec"),
      onAccent: hex("#ffffff"),
      onAccentMuted: hex("#d6e7ff"),
      tableHead: "accent",
      headFill: hex("#e8f1fe"),
      zebra: hex("#f5f9ff"),
      totals: "filled",
    },
    minimal: {
      header: "plain",
      accent: hex("#111111"),
      ink: hex("#111111"),
      muted: hex("#767676"),
      rule: hex("#e2e2e2"),
      onAccent: hex("#ffffff"),
      onAccentMuted: hex("#eeeeee"),
      tableHead: "plain",
      headFill: hex("#ffffff"),
      zebra: null,
      totals: "large",
    },
  };
  const theme = themes[template];

  const doc = await PDFDocument.create();
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  doc.setTitle(toWinAnsi(content.documentTitle));
  doc.setAuthor(toWinAnsi(content.issuer.name));
  doc.setSubject(toWinAnsi(content.project));
  doc.setCreator("achref-gallaoui.me");
  doc.setLanguage(content.language);

  let page: PDFPage = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;

  const text = (
    value: string,
    x: number,
    top: number,
    size: number,
    options: { font?: PDFFont; color?: RGB; align?: "left" | "right" } = {},
  ) => {
    const font = options.font ?? regular;
    const safe = toWinAnsi(value);
    const left =
      options.align === "right" ? x - font.widthOfTextAtSize(safe, size) : x;

    page.drawText(safe, {
      x: left,
      y: top - size,
      size,
      font,
      color: options.color ?? theme.ink,
    });
  };

  const rule = (top: number, color = theme.rule, thickness = 0.75) =>
    page.drawLine({
      start: { x: MARGIN, y: top },
      end: { x: PAGE_WIDTH - MARGIN, y: top },
      thickness,
      color,
    });

  const label = (value: string, x: number, top: number) =>
    text(value.toUpperCase(), x, top, 7.5, {
      font: bold,
      color: template === "modern" ? theme.accent : theme.muted,
    });

  /** Starts a new page when the next block would run into the footer. */
  const ensureSpace = (height: number) => {
    if (y - height >= MARGIN + FOOTER_SPACE) return;
    page = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    y = PAGE_HEIGHT - MARGIN;
  };

  // --- Header -------------------------------------------------------------

  if (theme.header === "band") {
    const bandHeight = 112;

    page.drawRectangle({
      x: 0,
      y: PAGE_HEIGHT - bandHeight,
      width: PAGE_WIDTH,
      height: bandHeight,
      color: theme.accent,
    });
    text(content.title, MARGIN, PAGE_HEIGHT - 36, 22, {
      font: bold,
      color: theme.onAccent,
    });
    text(content.number, MARGIN, PAGE_HEIGHT - 66, 9.5, {
      color: theme.onAccentMuted,
    });
    text(content.date, MARGIN, PAGE_HEIGHT - 79, 9.5, {
      color: theme.onAccentMuted,
    });
    text(content.issuer.name, PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 36, 13, {
      font: bold,
      color: theme.onAccent,
      align: "right",
    });
    content.issuer.lines.forEach((line, index) =>
      text(line, PAGE_WIDTH - MARGIN, PAGE_HEIGHT - 55 - index * 13, 9.5, {
        color: theme.onAccentMuted,
        align: "right",
      }),
    );
    y = PAGE_HEIGHT - bandHeight - 28;
  } else if (theme.header === "plain") {
    text(content.issuer.name, MARGIN, y, 10, { font: bold });
    content.issuer.lines.forEach((line, index) =>
      text(line, MARGIN, y - 14 - index * 12, 8.5, { color: theme.muted }),
    );
    text(content.number, PAGE_WIDTH - MARGIN, y, 8.5, {
      color: theme.muted,
      align: "right",
    });
    text(content.date, PAGE_WIDTH - MARGIN, y - 13, 8.5, {
      color: theme.muted,
      align: "right",
    });
    // The title clears the issuer block, however many lines it has.
    y -= Math.max(70, 14 + (content.issuer.lines.length - 1) * 12 + 32);
    text(content.title, MARGIN, y, 30, { color: theme.ink });
    y -= 50;
    rule(y, theme.ink, 0.5);
    y -= 24;
  } else {
    text(content.issuer.name, MARGIN, y, 18, { font: bold });
    content.issuer.lines.forEach((line, index) =>
      text(line, MARGIN, y - 24 - index * 13, 9.5, { color: theme.muted }),
    );
    text(content.title, PAGE_WIDTH - MARGIN, y, 15, {
      font: bold,
      color: theme.accent,
      align: "right",
    });
    text(content.number, PAGE_WIDTH - MARGIN, y - 24, 9.5, {
      color: theme.muted,
      align: "right",
    });
    text(content.date, PAGE_WIDTH - MARGIN, y - 37, 9.5, {
      color: theme.muted,
      align: "right",
    });
    // The rule clears the issuer block, however many lines it has.
    y -= Math.max(64, 24 + (content.issuer.lines.length - 1) * 13 + 22);
    rule(y, theme.accent, 1.5);
    y -= 26;
  }

  // --- Client and project -------------------------------------------------

  const columnWidth = (CONTENT_WIDTH - 32) / 2;
  const rightColumn = MARGIN + columnWidth + 32;
  const partiesTop = y;

  label(content.clientLabel, MARGIN, y);
  content.client.forEach((line, index) =>
    text(line, MARGIN, y - 15 - index * 14, 10.5, {
      font: index === 0 ? bold : regular,
      color: index === 0 ? theme.ink : theme.muted,
    }),
  );

  label(content.projectLabel, rightColumn, partiesTop);
  const projectLines = wrap(
    toWinAnsi(content.project),
    bold,
    10.5,
    columnWidth,
  );

  projectLines.forEach((line, index) =>
    text(line, rightColumn, partiesTop - 15 - index * 14, 10.5, {
      font: bold,
    }),
  );

  const timelineTop = partiesTop - 15 - projectLines.length * 14 - 8;

  label(content.timelineLabel, rightColumn, timelineTop);
  text(content.timeline, rightColumn, timelineTop - 15, 10.5);

  y =
    Math.min(
      partiesTop - 15 - content.client.length * 14,
      timelineTop - 15 - 14,
    ) - 24;

  // --- Line items ---------------------------------------------------------

  const amountRight = PAGE_WIDTH - MARGIN - 8;
  const rateRight = amountRight - 92;
  const daysRight = rateRight - 84;
  const descriptionWidth = daysRight - 44 - (MARGIN + 8);
  const headHeight = 24;

  const drawTableHead = () => {
    if (theme.tableHead === "fill") {
      page.drawRectangle({
        x: MARGIN,
        y: y - headHeight,
        width: CONTENT_WIDTH,
        height: headHeight,
        color: theme.headFill,
      });
    }

    const headColor = theme.tableHead === "accent" ? theme.accent : theme.muted;
    const headTop = y - 8.5;
    const head = (value: string, x: number, align?: "right") =>
      text(value.toUpperCase(), x, headTop, 7.5, {
        font: bold,
        color: headColor,
        align,
      });

    head(content.columns.description, MARGIN + 8);
    head(content.columns.days, daysRight, "right");
    head(content.columns.rate, rateRight, "right");
    head(content.columns.amount, amountRight, "right");

    y -= headHeight;
    if (theme.tableHead !== "fill") {
      rule(y, theme.tableHead === "accent" ? theme.accent : theme.ink, 0.75);
    }
  };

  ensureSpace(headHeight + 40);
  drawTableHead();

  content.lines.forEach((line, index) => {
    const descriptionLines = wrap(
      toWinAnsi(line.description),
      regular,
      9.5,
      descriptionWidth,
    );
    const rowHeight = descriptionLines.length * 12 + 11;

    if (y - rowHeight < MARGIN + FOOTER_SPACE) {
      ensureSpace(rowHeight + headHeight);
      drawTableHead();
    }

    if (theme.zebra && index % 2 === 1) {
      page.drawRectangle({
        x: MARGIN,
        y: y - rowHeight,
        width: CONTENT_WIDTH,
        height: rowHeight,
        color: theme.zebra,
      });
    }

    const rowTop = y - 6;

    descriptionLines.forEach((part, partIndex) =>
      text(part, MARGIN + 8, rowTop - partIndex * 12, 9.5),
    );
    text(line.days, daysRight, rowTop, 9.5, {
      color: theme.muted,
      align: "right",
    });
    text(line.rate, rateRight, rowTop, 9.5, {
      color: theme.muted,
      align: "right",
    });
    text(line.amount, amountRight, rowTop, 9.5, { align: "right" });

    y -= rowHeight;
    rule(y);
  });

  // --- Totals ---------------------------------------------------------------

  const totalsWidth = 260;
  const totalsLeft = PAGE_WIDTH - MARGIN - totalsWidth;

  ensureSpace(110);
  y -= 16;

  if (theme.totals === "large") {
    text(content.subtotalLabel, totalsLeft, y, 9, { color: theme.muted });
    text(content.subtotal, PAGE_WIDTH - MARGIN, y, 9.5, { align: "right" });
    y -= 24;
    label(content.rangeLabel, totalsLeft, y);
    y -= 14;
    text(content.range, PAGE_WIDTH - MARGIN, y, 20, { align: "right" });
    y -= 38;
  } else {
    const boxHeight = 70;
    const filled = theme.totals === "filled";

    page.drawRectangle({
      x: totalsLeft,
      y: y - boxHeight,
      width: totalsWidth,
      height: boxHeight,
      color: filled ? theme.accent : undefined,
      borderColor: filled ? undefined : theme.accent,
      borderWidth: filled ? 0 : 1,
    });

    const strong = filled ? theme.onAccent : theme.ink;
    const soft = filled ? theme.onAccentMuted : theme.muted;

    text(content.subtotalLabel, totalsLeft + 14, y - 12, 9, { color: soft });
    text(content.subtotal, PAGE_WIDTH - MARGIN - 14, y - 12, 9.5, {
      color: strong,
      align: "right",
    });
    text(content.rangeLabel, totalsLeft + 14, y - 34, 9, { color: soft });
    text(content.range, PAGE_WIDTH - MARGIN - 14, y - 48, 13, {
      font: bold,
      color: strong,
      align: "right",
    });
    y -= boxHeight + 26;
  }

  // --- Package, care plan ---------------------------------------------------

  ensureSpace(content.details.length * 16 + 10);
  for (const detail of content.details) {
    text(detail.label, MARGIN, y, 9.5, { color: theme.muted });
    text(detail.value, MARGIN + 170, y, 9.5, { font: bold });
    y -= 16;
  }
  y -= 14;

  // --- Notes ----------------------------------------------------------------

  ensureSpace(40);
  label(content.notesTitle, MARGIN, y);
  y -= 16;

  for (const note of content.notes) {
    const lines = wrap(toWinAnsi(note), regular, 9, CONTENT_WIDTH - 14);

    ensureSpace(lines.length * 12.5 + 4);
    text("•", MARGIN, y, 9, { color: theme.accent });
    lines.forEach((line, index) =>
      text(line, MARGIN + 14, y - index * 12.5, 9, { color: theme.muted }),
    );
    y -= lines.length * 12.5 + 5;
  }

  // --- Footer on every page ---------------------------------------------------

  const pages = doc.getPages();

  pages.forEach((current, index) => {
    page = current;
    rule(MARGIN + 22);
    text(content.footer, MARGIN, MARGIN + 14, 8, { color: theme.muted });
    text(
      `${index + 1} / ${pages.length}`,
      PAGE_WIDTH - MARGIN,
      MARGIN + 14,
      8,
      {
        color: theme.muted,
        align: "right",
      },
    );
  });

  return doc.save();
}
