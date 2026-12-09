/*
 * The machinery both report documents are built from.
 *
 * There are two documents: the English one that is submitted, and an Uzbek
 * translation kept so the work can be checked in the author's first language.
 * Only their words differ, so everything that decides how a page looks lives
 * here and neither build script repeats it.
 *
 * The caption label is the one thing that has to vary beyond the words. Word
 * numbers captions with a SEQ field and collects them into a table of figures
 * by that field's name, so the English document counts "Figure" and the Uzbek
 * one counts "Rasm"; the two sequences stay separate because the names differ.
 */

const fs = require('fs');
const path = require('path');
const {
  AlignmentType, Document, Footer, HeadingLevel, ImageRun, LevelFormat,
  PageBreak, PageNumber, Packer, Paragraph, SectionType, SequentialIdentifier,
  ShadingType, StyleLevel, Table, TableCell, TableRow, TableOfContents, TextRun,
  WidthType,
} = require('docx');

const BODY_FONT = 'Arial';
const CODE_FONT = 'Courier New';
const ROOT = path.resolve(__dirname, '..', '..');

/* ---------- inline formatting -------------------------------------------- */

// Splits a line on **bold** and `code` and returns the runs for it.
function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) {
      out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    }
    const token = m[0];
    if (token.startsWith('**')) {
      out.push(new TextRun({ text: token.slice(2, -2), bold: true, ...base }));
    } else {
      out.push(new TextRun({ text: token.slice(1, -1), font: CODE_FONT, size: 20, ...base }));
    }
    last = m.index + token.length;
  }
  if (last < text.length) {
    out.push(new TextRun({ text: text.slice(last), ...base }));
  }
  return out;
}

function p(text, opts = {}) {
  return new Paragraph({
    children: runs(text),
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 160, line: 276 },
    ...opts,
  });
}

function h1(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_1 });
}

function h2(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2 });
}

function bullet(text) {
  return new Paragraph({
    children: runs(text),
    numbering: { reference: 'report-bullets', level: 0 },
    spacing: { after: 100, line: 276 },
  });
}

function spacer(after = 160) {
  return new Paragraph({ text: '', spacing: { after } });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

/* ---------- figures ------------------------------------------------------ */

/**
 * Counts the figures of each label, so the captions can be numbered here.
 *
 * Word numbers a caption with a SEQ field, which it computes when the document
 * is opened. Every other reader leaves the field empty, and a caption reading
 * "Figure - ..." looks broken to anyone who opens the file in Preview, in a
 * browser or in LibreOffice. The number is therefore written as plain text, and
 * the table of figures collects the Caption style instead of a field name.
 */
const figureCounts = {};

/**
 * A figure is the picture, then its caption, numbered in order of appearance.
 *
 * @param label the word the caption starts with, counted separately per label
 */
function figure(label, file, width, height, caption) {
  figureCounts[label] = (figureCounts[label] || 0) + 1;
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 160, after: 80 },
      children: [new ImageRun({
        type: 'png',
        data: fs.readFileSync(path.join(ROOT, file)),
        transformation: { width, height },
      })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      style: 'Caption',
      spacing: { after: 240 },
      children: [
        new TextRun({ text: label + ' ' + figureCounts[label] + ' — ' + caption }),
      ],
    }),
  ];
}

/* ---------- tables ------------------------------------------------------- */

function cell(text, { bold = false, width, shaded = false } = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: shaded ? { type: ShadingType.CLEAR, fill: 'DCEAFB' } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({
      spacing: { after: 0, line: 240 },
      children: runs(text, bold ? { bold: true } : {}),
    })],
  });
}

function table(columnWidths, rows) {
  return new Table({
    columnWidths,
    width: { size: columnWidths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    rows: rows.map((cells, i) => new TableRow({
      tableHeader: i === 0,
      children: cells.map((text, j) => cell(text, {
        width: columnWidths[j], bold: i === 0, shaded: i === 0,
      })),
    })),
  });
}

/* ---------- cover page and front matter ---------------------------------- */

function coverLine(text, opts = {}) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 120 },
    children: [new TextRun({ text, ...opts })],
  });
}

// The front-matter titles are not Heading 1, or they would list themselves
// inside the table of contents.
function frontTitle(text) {
  return new Paragraph({
    spacing: { before: 0, after: 240 },
    children: [new TextRun({ text, font: BODY_FONT, size: 30, bold: true })],
  });
}

/**
 * Builds the contents and figures lists.
 *
 * @param contentsTitle the heading above the list of sections
 * @param figuresTitle the heading above the list of figures
 * @param label kept so each document states its own caption word
 */
function frontMatter(contentsTitle, figuresTitle, label) {
  return [
    frontTitle(contentsTitle),
    new TableOfContents('Contents', { hyperlink: true, headingStyleRange: '1-2' }),
    pageBreak(),
    frontTitle(figuresTitle),
    // Collected by paragraph style, because the captions above hold no field.
    new TableOfContents('Figures', {
      hyperlink: true,
      stylesWithLevels: [new StyleLevel('Caption', 1)],
    }),
    pageBreak(),
  ];
}

/* ---------- document ----------------------------------------------------- */

const heading = (size, before, after) => ({
  run: { font: BODY_FONT, size, bold: true, color: '000000' },
  paragraph: { spacing: { before, after }, keepNext: true },
});

/**
 * Assembles the document and writes it.
 *
 * @param title the document's own title, as the file's properties record it
 * @param children every paragraph, in order
 * @param outputFile where to write it, relative to the repository root
 */
function write(title, children, outputFile) {
  const doc = new Document({
    creator: 'MOD004883 Component 2',
    title,
    features: { updateFields: true },
    numbering: {
      config: [{
        reference: 'report-bullets',
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: '•',
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 567, hanging: 283 } } },
        }],
      }],
    },
    styles: {
      default: {
        document: { run: { font: BODY_FONT, size: 22, color: '000000' } },
        title: heading(44, 0, 240),
        heading1: heading(30, 320, 160),
        heading2: heading(25, 240, 120),
      },
      paragraphStyles: [{
        // Named explicitly as well as in the document defaults: some readers
        // ignore the defaults and fall back to their own font otherwise.
        id: 'Normal', name: 'Normal', quickFormat: true,
        run: { font: BODY_FONT, size: 22, color: '000000' },
        paragraph: { spacing: { after: 160, line: 276 } },
      }, {
        id: 'Caption', name: 'Caption', basedOn: 'Normal', next: 'Normal',
        quickFormat: true,
        run: { font: BODY_FONT, size: 19, italics: true, color: '333333' },
        paragraph: { alignment: AlignmentType.CENTER, spacing: { after: 240 } },
      }],
    },
    sections: [{
      // The cover carries no page number, as a title page does not.
      properties: { type: SectionType.CONTINUOUS, titlePage: true },
      footers: {
        first: new Footer({ children: [new Paragraph({ text: '' })] }),
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ children: [PageNumber.CURRENT], font: BODY_FONT, size: 18 })],
          })],
        }),
      },
      children,
    }],
  });

  return Packer.toBuffer(doc).then((buffer) => {
    const out = path.join(ROOT, outputFile);
    fs.writeFileSync(out, buffer);
    console.log('written: ' + out);
  });
}

module.exports = {
  ROOT, BODY_FONT, CODE_FONT,
  runs, p, h1, h2, bullet, spacer, pageBreak,
  figure, cell, table, coverLine, frontTitle, frontMatter, write,
  Paragraph, TextRun, PageBreak, Table, TableRow, WidthType, AlignmentType,
};
