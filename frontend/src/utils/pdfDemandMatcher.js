import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { PDFDocument } from 'pdf-lib';

let ocrWorkerPromise = null;

async function getOcrWorker() {
  if (!ocrWorkerPromise) {
    ocrWorkerPromise = (async () => {
      try {
        const { createWorker } = await import('tesseract.js');
        const worker = await createWorker('eng');
        return worker;
      } catch (err) {
        ocrWorkerPromise = null;
        throw err;
      }
    })();
  }
  return ocrWorkerPromise;
}

/**
 * Group PDF.js text items into horizontal lines (top-to-bottom, left-to-right)
 * and return normalized token objects with PDF coordinates.
 */
function normalizeTextItems(items) {
  const tokens = [];
  for (const item of items || []) {
    const raw = (item.str || '').trim();
    if (!raw) continue;
    const x = Array.isArray(item.transform) ? item.transform[4] : (item.x || 0);
    const y = Array.isArray(item.transform) ? item.transform[5] : (item.y || 0);
    tokens.push({ str: raw, x, y });
  }
  // Sort top-to-bottom (higher y first in PDF coordinates), then left-to-right (lower x first)
  tokens.sort((a, b) => {
    if (Math.abs(b.y - a.y) > 4) return b.y - a.y;
    return a.x - b.x;
  });
  return tokens;
}

/**
 * Reconstruct readable lines from sorted PDF.js tokens.
 */
function buildLines(tokens) {
  const lines = [];
  for (const tok of tokens) {
    const lastLine = lines[lines.length - 1];
    if (lastLine && Math.abs(lastLine.y - tok.y) <= 4) {
      lastLine.tokens.push(tok);
    } else {
      lines.push({ y: tok.y, tokens: [tok] });
    }
  }
  return lines.map((line) => {
    line.tokens.sort((a, b) => a.x - b.x);
    return line.tokens.map((t) => t.str).join(' ');
  });
}

const MONTH_MAP = {
  jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
  jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12'
};

/**
 * Normalize a date string (DD-Mon-YY, DD-Mon-YYYY, DD/MM/YYYY, YYYY-MM-DD) to YYYY-MM-DD.
 */
export function parseInvoiceDate(rawDate) {
  const s = (rawDate || '').trim();
  if (!s) return '';

  // YYYY-MM-DD
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  if (m) {
    const year = parseInt(m[1], 10);
    const month = parseInt(m[2], 10);
    const day = parseInt(m[3], 10);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }

  // DD-Mon-YY or DD-Mon-YYYY (e.g. 26-Nov-26, 26-Nov-2026)
  m = s.match(/^(\d{1,2})[-/. ]([A-Za-z]{3})[A-Za-z]*[-/. ](\d{2,4})$/);
  if (m) {
    const day = parseInt(m[1], 10);
    const mon = MONTH_MAP[m[2].toLowerCase()];
    const yearNum = m[3].length === 2 ? 2000 + parseInt(m[3], 10) : parseInt(m[3], 10);
    if (mon && day >= 1 && day <= 31) {
      return `${yearNum}-${mon}-${String(day).padStart(2, '0')}`;
    }
  }

  // DD-MM-YY or DD/MM/YYYY or DD.MM.YYYY
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})$/);
  if (m) {
    const day = parseInt(m[1], 10);
    const month = parseInt(m[2], 10);
    const yearNum = m[3].length === 2 ? 2000 + parseInt(m[3], 10) : parseInt(m[3], 10);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${yearNum}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }

  return '';
}

/**
 * Extract invoice number and invoice date (YYYY-MM-DD) from Page 1 text.
 */
function extractInvoiceMeta(fullText) {
  const text = fullText || '';

  // Invoice number: e.g. FBI/26-27/1901
  const invMatch = text.match(/\b([A-Z]{2,6}\/\d{2}-\d{2}\/\d+)\b/i);
  const invoiceNo = invMatch ? invMatch[1].toUpperCase() : '';

  // Date priority 1: "dt. 26-Nov-26" or "dl. 26-Nov-26" or "Dated 26-Nov-26"
  const dateTokenRegex = '(\\d{1,2}[-/.](?:[A-Za-z]{3}[A-Za-z]*|\\d{1,2})[-/.]\\d{2,4}|\\d{4}[-/.]\\d{1,2}[-/.]\\d{1,2})';
  const dtMatch = text.match(new RegExp(`\\b(?:dt|dl|dated?)[.,:\\s]+${dateTokenRegex}\\b`, 'i'));
  if (dtMatch) {
    const parsed = parseInvoiceDate(dtMatch[1]);
    if (parsed) return { invoiceNo, invoiceDate: parsed };
  }

  // Date priority 2: line right after "Dated" or "Invoice Date"
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (/\b(?:dated|invoice\s*date)\b/i.test(lines[i])) {
      const sameLine = lines[i].match(new RegExp(dateTokenRegex));
      if (sameLine) {
        const parsed = parseInvoiceDate(sameLine[1]);
        if (parsed) return { invoiceNo, invoiceDate: parsed };
      }
      if (i + 1 < lines.length) {
        const nextLine = lines[i + 1].match(new RegExp(dateTokenRegex));
        if (nextLine) {
          const parsed = parseInvoiceDate(nextLine[1]);
          if (parsed) return { invoiceNo, invoiceDate: parsed };
        }
      }
    }
  }

  // Date priority 3: first DD-Mon-YY(YY) date anywhere in header
  const anyMonDate = text.match(/\b(\d{1,2}[-/.][A-Za-z]{3}[-/.]\d{2,4})\b/);
  if (anyMonDate) {
    const parsed = parseInvoiceDate(anyMonDate[1]);
    if (parsed) return { invoiceNo, invoiceDate: parsed };
  }

  return { invoiceNo, invoiceDate: '' };
}

/**
 * Parse a candidate token into { demandNum, demandFull } if it represents a demand ref.
 */
function parseDemandCandidate(rawStr) {
  const cleaned = (rawStr || '').trim().replace(/^#+/, '').replace(/[,.;:|]+$/, '');
  if (!cleaned) return null;
  if (/^\d{1,6}$/.test(cleaned)) {
    return { demandNum: parseInt(cleaned, 10), demandFull: null };
  }
  const demMatch = cleaned.match(/^DEM[-_ ]?(\d{4}|\d{2})[-_ ]?(\d+)$/i);
  if (demMatch) {
    const year = demMatch[1].length === 2 ? `20${demMatch[1]}` : demMatch[1];
    const num = demMatch[2];
    return { demandNum: parseInt(num, 10), demandFull: `DEM-${year}-${num}` };
  }
  return null;
}

/**
 * Extract demand number and invoice number from PDF.js Page 1 text items.
 *
 * Strategy (in order):
 * 1. Regex on reconstructed lines: `dt. DD-Mon-YY <demand_no>`
 * 2. Coordinate fallback: token directly below (or inline with) "Other References"
 * 3. Fallback: explicit `DEM-YYYY-NNN` pattern in page text
 *
 * @param {Array} items - `textContent.items` from PDF.js `page.getTextContent()`
 * @returns {{ demandNum: number | null, demandFull: string | null, invoiceNo: string, method: string | null }}
 */
export function extractDemandFromPageItems(items) {
  const tokens = normalizeTextItems(items);
  const lines = buildLines(tokens);
  const fullText = lines.join('\n');

  const { invoiceNo, invoiceDate } = extractInvoiceMeta(fullText);

  // Method 1: Reference line date followed by demand number (e.g. "FBI/26-27/1901 dt. 26-Nov-26 178")
  for (const line of lines) {
    const m = line.match(/\b(?:dt|dl|dated?)[.,:]?\s*\d{1,2}[-/.](?:[A-Za-z]{3}|\d{1,2})[-/.]\d{2,4}[\s|:,-]+(\d{1,6})\b/i);
    if (m) {
      return {
        demandNum: parseInt(m[1], 10),
        demandFull: null,
        invoiceNo,
        invoiceDate,
        method: 'ref-line'
      };
    }
  }

  // Method 2: Coordinate fallback below "Other References"
  let anchor = null;
  let anchorEndX = 0;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    // Inline token like "Other References: 178" or "Other References 178"
    const inlineMatch = t.str.match(/^other\s+referenc(?:e|es|\(s\))?[:\s-]+(.+)$/i);
    if (inlineMatch) {
      const parsed = parseDemandCandidate(inlineMatch[1]);
      if (parsed) {
        return { ...parsed, invoiceNo, invoiceDate, method: 'other-references-inline' };
      }
      anchor = t;
      anchorEndX = t.x + 80;
      break;
    }
    if (/^other\s+(?:referenc(?:e|es|\(s\))?|ref\.?)\s*:?$/i.test(t.str)) {
      anchor = t;
      anchorEndX = t.x + 80;
      break;
    }
    if (
      /^other$/i.test(t.str) &&
      i + 1 < tokens.length &&
      /^(?:referenc(?:e|es|\(s\))?|ref\.?)\s*:?$/i.test(tokens[i + 1].str) &&
      Math.abs(tokens[i + 1].y - t.y) <= 6
    ) {
      anchor = t;
      anchorEndX = Math.max(t.x + 80, tokens[i + 1].x + 55);
      break;
    }
  }

  if (anchor) {
    let bestCandidate = null;
    let bestScore = Infinity;
    for (const c of tokens) {
      const parsed = parseDemandCandidate(c.str);
      if (!parsed) continue;
      const dy = anchor.y - c.y; // PDF y increases upward, so below = positive dy
      if (dy > 0 && dy < 65 && c.x >= anchor.x - 40 && c.x <= anchorEndX + 90) {
        const dx = Math.abs(c.x - anchor.x);
        const score = dy + dx * 0.25;
        if (score < bestScore) {
          bestScore = score;
          bestCandidate = parsed;
        }
      }
    }
    if (bestCandidate) {
      return {
        ...bestCandidate,
        invoiceNo,
        invoiceDate,
        method: 'other-references-pos'
      };
    }
  }

  // Method 3: Explicit DEM-YYYY-NNN anywhere in page 1 text
  const demMatch = fullText.match(/\bDEM[-_ ]?(\d{4}|\d{2})[-_ ]?(\d+)\b/i);
  if (demMatch) {
    const year = demMatch[1].length === 2 ? `20${demMatch[1]}` : demMatch[1];
    const num = demMatch[2];
    return {
      demandNum: parseInt(num, 10),
      demandFull: `DEM-${year}-${num}`,
      invoiceNo,
      invoiceDate,
      method: 'dem-text'
    };
  }

  return { demandNum: null, demandFull: null, invoiceNo, invoiceDate, method: null };
}

/**
 * Flatten Tesseract.js word objects from either `ocrData.words` (v4/v5) or
 * `ocrData.blocks[].paragraphs[].lines[].words[]` (v6/v7).
 */
function getOcrWords(ocrData) {
  if (Array.isArray(ocrData?.words) && ocrData.words.length > 0) {
    return ocrData.words;
  }
  const blocks = ocrData?.blocks;
  if (!Array.isArray(blocks)) return [];
  const words = [];
  for (const block of blocks) {
    for (const para of block.paragraphs || []) {
      for (const line of para.lines || []) {
        for (const word of line.words || []) {
          words.push(word);
        }
      }
    }
  }
  return words;
}

/**
 * Extract demand number and invoice number from Tesseract.js OCR output.
 */
export function extractDemandFromOcrData(ocrData) {
  const text = ocrData?.text || '';
  const words = getOcrWords(ocrData);

  const { invoiceNo, invoiceDate } = extractInvoiceMeta(text);

  const textLines = text.split(/\r?\n/);

  // Method 1: Regex on OCR text lines
  for (const line of textLines) {
    const m = line.match(/\b(?:dt|dl|dated?)[.,:]?\s*\d{1,2}[-/.][A-Za-z0-9]{2,3}[-/.]\d{2,4}[\s|:,-]+(\d{1,6})\b/i);
    if (m) {
      return {
        demandNum: parseInt(m[1], 10),
        demandFull: null,
        invoiceNo,
        invoiceDate,
        method: 'ocr-ref-line'
      };
    }
  }

  // Method 2: Word bounding-box position below "Other References" (canvas top-down y)
  let anchorBox = null;
  for (let i = 0; i < words.length; i++) {
    const w1 = words[i];
    const wText = (w1.text || '').trim();
    if (/^other\s*referenc/i.test(wText) && w1.bbox) {
      anchorBox = { ...w1.bbox };
      break;
    }
    const w2 = i + 1 < words.length ? words[i + 1] : null;
    const nextText = (w2?.text || '').trim();
    if (/^other$/i.test(wText) && /^(?:referenc|ref\b)/i.test(nextText) && w1.bbox && w2?.bbox) {
      anchorBox = {
        x0: Math.min(w1.bbox.x0, w2.bbox.x0),
        y0: Math.min(w1.bbox.y0, w2.bbox.y0),
        x1: Math.max(w1.bbox.x1, w2.bbox.x1),
        y1: Math.max(w1.bbox.y1, w2.bbox.y1)
      };
      break;
    }
  }

  if (anchorBox) {
    const anchorCenterX = (anchorBox.x0 + anchorBox.x1) / 2;
    let best = null;
    let bestScore = Infinity;
    for (const w of words) {
      if (!w.bbox) continue;
      const parsed = parseDemandCandidate(w.text);
      if (!parsed) continue;
      const dy = w.bbox.y0 - anchorBox.y1;
      const wCenterX = (w.bbox.x0 + w.bbox.x1) / 2;
      const dx = Math.abs(wCenterX - anchorCenterX);
      if (dy >= -5 && dy < 130 && w.bbox.x0 >= anchorBox.x0 - 50 && w.bbox.x0 <= anchorBox.x1 + 90) {
        const score = Math.max(0, dy) + dx * 0.25;
        if (score < bestScore) {
          bestScore = score;
          best = parsed;
        }
      }
    }
    if (best) {
      return {
        ...best,
        invoiceNo,
        invoiceDate,
        method: 'ocr-other-references-pos'
      };
    }
  }

  // Method 2b: Text-line fallback around "Other References"
  for (let i = 0; i < textLines.length; i++) {
    const line = textLines[i];
    const refMatch = line.match(/other\s*(?:referenc\w*|ref\.?)\s*[:|-]?\s*(.*)$/i);
    if (refMatch) {
      const sameLine = parseDemandCandidate(refMatch[1]);
      if (sameLine) {
        return { ...sameLine, invoiceNo, invoiceDate, method: 'ocr-other-references-text' };
      }
      for (let j = i + 1; j <= Math.min(i + 2, textLines.length - 1); j++) {
        const nextParsed = parseDemandCandidate(textLines[j]);
        if (nextParsed) {
          return { ...nextParsed, invoiceNo, invoiceDate, method: 'ocr-other-references-text' };
        }
      }
    }
  }

  // Method 3: Explicit DEM-YYYY-NNN in OCR text
  const demMatch = text.match(/\bDEM[-_ ]?(\d{4}|\d{2})[-_ ]?(\d+)\b/i);
  if (demMatch) {
    const year = demMatch[1].length === 2 ? `20${demMatch[1]}` : demMatch[1];
    const num = demMatch[2];
    return {
      demandNum: parseInt(num, 10),
      demandFull: `DEM-${year}-${num}`,
      invoiceNo,
      invoiceDate,
      method: 'ocr-dem-text'
    };
  }

  return { demandNum: null, demandFull: null, invoiceNo, invoiceDate, method: null };
}

/**
 * Render top 48% of PDF Page 1 to a canvas and run Tesseract OCR with block/word output.
 */
async function ocrPdfPageOneHeader(page) {
  if (typeof document === 'undefined') {
    return { demandNum: null, demandFull: null, invoiceNo: '', invoiceDate: '', method: null };
  }
  const viewport = page.getViewport({ scale: 2.0 });
  const cropHeight = Math.ceil(viewport.height * 0.48);

  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(viewport.width);
  canvas.height = cropHeight;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  await page.render({ canvasContext: ctx, viewport }).promise;

  const worker = await getOcrWorker();
  const { data } = await worker.recognize(canvas, {}, { blocks: true });
  return extractDemandFromOcrData(data);
}

/**
 * Read Page 1 of a PDF File/Blob/Uint8Array and extract demand & invoice references.
 * Tries text extraction first, and falls back to browser OCR if scanned/image-only.
 */
export async function extractDemandFromPdf(fileOrBytes) {
  try {
    const data =
      fileOrBytes instanceof Uint8Array
        ? fileOrBytes
        : new Uint8Array(await fileOrBytes.arrayBuffer());
    const loadingTask = pdfjsLib.getDocument({ data, verbosity: 0 });
    const pdf = await loadingTask.promise;
    const page = await pdf.getPage(1);
    const textContent = await page.getTextContent();
    let result = extractDemandFromPageItems(textContent.items);

    if (result.demandNum === null && !result.demandFull && typeof document !== 'undefined') {
      const ocrResult = await ocrPdfPageOneHeader(page);
      if (ocrResult.demandNum !== null || ocrResult.demandFull) {
        result = ocrResult;
      } else {
        result = {
          ...result,
          invoiceNo: result.invoiceNo || ocrResult.invoiceNo,
          invoiceDate: result.invoiceDate || ocrResult.invoiceDate
        };
      }
    }

    if (typeof pdf.cleanup === 'function') {
      await pdf.cleanup();
    }
    return result;
  } catch (err) {
    console.warn('extractDemandFromPdf error:', err);
    const msg = err?.message || '';
    const browserUnsupported =
      typeof Promise.withResolvers !== 'function' ||
      /withResolvers|is not a function|not supported|WebAssembly/i.test(msg);
    return {
      demandNum: null,
      demandFull: null,
      invoiceNo: '',
      invoiceDate: '',
      method: null,
      browserUnsupported
    };
  }
}

/**
 * Merge multiple PDF Files (or Uint8Arrays) into a single PDF File.
 */
export async function mergePdfFiles(files, outputFileName) {
  const mergedPdf = await PDFDocument.create();
  for (const file of files) {
    const bytes =
      file instanceof Uint8Array
        ? file
        : new Uint8Array(await file.arrayBuffer());
    const srcPdf = await PDFDocument.load(bytes);
    const copiedPages = await mergedPdf.copyPages(srcPdf, srcPdf.getPageIndices());
    for (const page of copiedPages) {
      mergedPdf.addPage(page);
    }
  }
  const mergedBytes = await mergedPdf.save();
  if (typeof File !== 'undefined') {
    return new File([mergedBytes], outputFileName, { type: 'application/pdf' });
  }
  return mergedBytes;
}
