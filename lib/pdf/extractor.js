import { extractText, getDocumentProxy } from 'unpdf';

/**
 * Extracts text per page for a bounded range of pages (Vercel serverless-safe).
 * @param {ArrayBuffer|Uint8Array} pdfBuffer
 * @param {number} startPage 1-indexed
 * @param {number} endPage 1-indexed
 */
export async function extractPdfPageRange(pdfBuffer, startPage = 1, endPage = 10) {
  const data = pdfBuffer instanceof Uint8Array ? pdfBuffer : new Uint8Array(pdfBuffer);
  const pdf = await getDocumentProxy(data);
  const totalPages = pdf.numPages;

  const safeStart = Math.max(1, startPage);
  const safeEnd = Math.min(totalPages, endPage);
  const pages = [];

  for (let p = safeStart; p <= safeEnd; p++) {
    const page = await pdf.getPage(p);
    const textContent = await page.getTextContent();
    const text = textContent.items.map((item) => item.str).join(' ').replace(/\s+/g, ' ').trim();
    pages.push({ pageNumber: p, text });
  }

  return {
    totalPages,
    startPage: safeStart,
    endPage: safeEnd,
    hasMore: safeEnd < totalPages,
    pages,
  };
}

/**
 * Converts extracted PDF pages into structured draft content blocks
 * preserving original wording and page references for admin review.
 */
export function structureExtractedPages(pages) {
  const blocks = [];

  for (const { pageNumber, text } of pages) {
    if (!text) continue;

    // Split into logical sentences/sections while preserving exact wording
    const lines = text.split(/(?=(?:\d+\.\d+P?\s+[A-Z])|(?:Example\s+\d+)|(?:Exam tip)|(?:Common exam mistakes))/g);

    for (const segment of lines) {
      const trimmed = segment.trim();
      if (!trimmed || trimmed.length < 4) continue;

      if (/^\d+\.\d+P?\s+/.test(trimmed)) {
        blocks.push({
          block_type: 'heading',
          source_page_number: pageNumber,
          content: { level: 2, text: trimmed.slice(0, 140) },
        });
      } else if (/^Example\s+\d+/i.test(trimmed)) {
        blocks.push({
          block_type: 'worked_example',
          source_page_number: pageNumber,
          content: { title: trimmed.split(/[:.]/)[0], body: trimmed },
        });
      } else if (/^Exam tip/i.test(trimmed)) {
        blocks.push({
          block_type: 'exam_tip',
          source_page_number: pageNumber,
          content: { title: 'Exam Tip', text: trimmed.replace(/^Exam tip\s*/i, '') },
        });
      } else if (/^Common exam mistakes/i.test(trimmed)) {
        blocks.push({
          block_type: 'common_mistakes',
          source_page_number: pageNumber,
          content: { title: 'Common Exam Mistakes', text: trimmed },
        });
      } else {
        blocks.push({
          block_type: 'paragraph',
          source_page_number: pageNumber,
          content: { text: trimmed },
        });
      }
    }
  }

  return blocks;
}

export async function extractFullPdfText(pdfBuffer) {
  const data = pdfBuffer instanceof Uint8Array ? pdfBuffer : new Uint8Array(pdfBuffer);
  const { totalPages, text } = await extractText(data, { mergePages: false });
  return { totalPages, pages: text };
}
