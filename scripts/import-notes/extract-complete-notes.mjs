import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import { CHAPTERS_PART_1 } from './physics-data-part1.mjs';
import { CHAPTERS_PART_2 } from './physics-data-part2.mjs';

const UPLOAD_DIR =
  'C:/Users/muham/.gemini/antigravity/brain/baed78bd-5d13-4c4b-b3d8-b7508986e079/.user_uploaded';
const DIAGRAMS_ROOT = path.resolve('public/diagrams');

const PDF_BY_SLUG = {
  'units-movement-and-position': 'media_1796401963774_4728f2dd.pdf',
  'forces-and-shape': 'media_1796401963948_f9c99a7a.pdf',
  'forces-and-motion': 'media_1796401963819_3ac3437d.pdf',
  'momentum-and-newtons-third-law': 'media_1796401963834_51a154e9.pdf',
  'moments-and-centre-of-gravity': 'media_1796401963857_8fc9561d.pdf',
  'mains-electricity': 'media_1796401963956_90da0cd4.pdf',
  'energy-and-voltage-in-circuits': 'media_1796401963991_1de2b14f.pdf',
  'electric-charge': 'media_1796401963859_c8bb0188.pdf',
  'waves-properties': 'media_1796401964045_6cf8091b.pdf',
  'electromagnetic-spectrum': 'media_1796401963886_10380036.pdf',
  light: 'media_1796401963882_7727b459.pdf',
  sound: 'media_1796401963801_7bd80a7a.pdf',
  'energy-transfers-and-efficiency': 'media_1796401963919_7d89ac18.pdf',
  'thermal-energy-transfer': 'media_1796401963951_0d5fab94.pdf',
  'work-and-power': 'media_1796401963867_0f057b53.pdf',
  'energy-resources-electricity-generation': 'media_1796402039447_25de6da5.pdf',
  'density-and-pressure': 'media_1796402039499_4227011e.pdf',
  'change-of-state': 'media_1796402039477_7f6564f1.pdf',
};

// Minimal CRC32 + PNG encoder for embedded pdfjs RGB/RGBA/Grayscale image objects
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcBuf), 0);
  return Buffer.concat([len, t, data, crc]);
}
function encodePng(width, height, kind, rawData) {
  // pdfjs ImageKind: 1 = GRAYSCALE_1BPP, 2 = RGB_24BPP, 3 = RGBA_32BPP
  const bytesPerPixel = kind === 3 ? 4 : 3;
  const colorType = kind === 3 ? 6 : 2;
  const rowBytes = width * bytesPerPixel;
  const filtered = Buffer.alloc((rowBytes + 1) * height);

  for (let y = 0; y < height; y++) {
    const destOffset = y * (rowBytes + 1);
    filtered[destOffset] = 0; // filter type 0
    if (kind === 1) {
      for (let x = 0; x < width; x++) {
        const bit = (rawData[(y * Math.ceil(width / 8)) + (x >> 3)] >> (7 - (x & 7))) & 1;
        const val = bit ? 255 : 0;
        const idx = destOffset + 1 + x * 3;
        filtered[idx] = val;
        filtered[idx + 1] = val;
        filtered[idx + 2] = val;
      }
    } else {
      const srcOffset = y * rowBytes;
      Buffer.from(rawData.buffer, rawData.byteOffset + srcOffset, rowBytes).copy(
        filtered,
        destOffset + 1
      );
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = colorType;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(filtered, { level: 6 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function cleanText(s) {
  return s
    .replace(/\s+/g, ' ')
    .replace(/\uFFFD/g, '')
    // Fix pdfjs superscript fallback order for minus signs on powers of 10 or sin^-1
    .replace(/10\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*⁻/g, '10⁻$1')
    .replace(/sin\s*¹\s*⁻/g, 'sin⁻¹')
    .replace(/\b10\s+⁻([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, '10⁻$1')
    .trim();
}

function joinLineItems(items) {
  const sorted = [...items].sort((a, b) => a.x - b.x);
  let out = '';
  let prevEnd = null;
  for (const it of sorted) {
    const str = it.str;
    if (!str) continue;
    // Detect floating minus superscript rendered as separate item overlapping previous token's gap
    if (prevEnd !== null && it.x - prevEnd > 1.5 && !out.endsWith(' ') && !str.startsWith(' ')) {
      out += ' ';
    }
    out += str;
    prevEnd = Math.max(prevEnd ?? 0, it.x + (it.w || str.length * 4));
  }
  return cleanText(out);
}

function isRunningHeaderOrFooter(text, y) {
  if (y > 785) return true; // running page header
  if (y < 52) return true; // bottom footer (author / Page N / phone)
  if (/^IGCSE Physics \| /i.test(text)) return true;
  if (/^Prepared by Zain Ul Qamar/i.test(text)) return true;
  if (/^\+?974\s*66485526$/.test(text)) return true;
  if (/^Page\s+\d+$/i.test(text)) return true;
  return false;
}

function parsePageGeometry(ops) {
  const rects = [];
  const hLines = [];
  const vLines = [];
  const images = [];

  let fill = null;
  let lastClipRect = null;
  const seenRectKeys = new Set();
  const seenLineKeys = new Set();

  for (let i = 0; i < ops.fnArray.length; i++) {
    const fn = ops.fnArray[i];
    const args = ops.argsArray[i];
    const nextFn = ops.fnArray[i + 1];

    if (fn === pdfjs.OPS.setFillRGBColor) {
      fill = Array.from(args).join(',');
    } else if (fn === pdfjs.OPS.constructPath && Array.isArray(args[0])) {
      const subOps = args[0];
      const coords = args[1] || [];

      if (subOps.length === 1 && subOps[0] === pdfjs.OPS.rectangle && coords.length >= 4) {
        const [x, y, w, h] = coords;
        if (nextFn === pdfjs.OPS.eoClip && w > 20 && h > 20 && w < 560 && h < 700) {
          lastClipRect = { x, y, w, h };
        } else if (nextFn === pdfjs.OPS.eoFill && fill && w > 20 && h > 10) {
          const key = `${Math.round(x)}:${Math.round(y)}:${Math.round(w)}:${Math.round(h)}:${fill}`;
          if (!seenRectKeys.has(key)) {
            seenRectKeys.add(key);
            rects.push({ x, y, w, h, fill });
          }
        }
      } else if (
        subOps.length === 2 &&
        subOps[0] === pdfjs.OPS.moveTo &&
        subOps[1] === pdfjs.OPS.lineTo &&
        coords.length >= 4 &&
        nextFn === pdfjs.OPS.stroke
      ) {
        const [x1, y1, x2, y2] = coords;
        if (Math.abs(y1 - y2) <= 1.5 && Math.abs(x2 - x1) > 150) {
          const minX = Math.min(x1, x2);
          const maxX = Math.max(x1, x2);
          const yMid = (y1 + y2) / 2;
          const k = `H:${Math.round(yMid)}:${Math.round(minX)}:${Math.round(maxX)}`;
          if (!seenLineKeys.has(k)) {
            seenLineKeys.add(k);
            hLines.push({ x1: minX, x2: maxX, y: yMid });
          }
        } else if (Math.abs(x1 - x2) <= 1.5 && Math.abs(y2 - y1) > 20) {
          const xMid = (x1 + x2) / 2;
          const minY = Math.min(y1, y2);
          const maxY = Math.max(y1, y2);
          const k = `V:${Math.round(xMid)}:${Math.round(minY)}:${Math.round(maxY)}`;
          if (!seenLineKeys.has(k)) {
            seenLineKeys.add(k);
            vLines.push({ x: xMid, y1: minY, y2: maxY });
          }
        }
      }
    } else if (fn === pdfjs.OPS.paintImageXObject) {
      const name = args[0];
      images.push({ name, rect: lastClipRect });
      lastClipRect = null;
    }
  }

  return { rects, hLines, vLines, images };
}

function detectTables(rects, hLines, vLines) {
  const headerRects = rects.filter((r) => r.fill === '217,226,243' && r.h >= 12 && r.h <= 60);
  // Group header rects by baseline yTop
  const headerGroups = [];
  for (const hr of headerRects.sort((a, b) => b.y - a.y || a.x - b.x)) {
    const g = headerGroups.find((grp) => Math.abs(grp.y - hr.y) <= 4 && Math.abs(grp.h - hr.h) <= 4);
    if (g) g.cells.push(hr);
    else headerGroups.push({ y: hr.y, h: hr.h, cells: [hr] });
  }

  const tables = [];
  for (const grp of headerGroups) {
    grp.cells.sort((a, b) => a.x - b.x);
    const tableLeft = grp.cells[0].x;
    const tableRight = grp.cells[grp.cells.length - 1].x + grp.cells[grp.cells.length - 1].w;
    const headerTop = grp.y + grp.h;

    // Collect horizontal lines belonging to this table (from headerTop downward while contiguous vertical border or spacing <= 110)
    const matchingHLines = hLines
      .filter(
        (l) =>
          l.y <= headerTop + 4 &&
          l.x1 <= tableLeft + 15 &&
          l.x2 >= tableRight - 15
      )
      .sort((a, b) => b.y - a.y);

    // Build contiguous y bounds from matchingHLines
    const rowBounds = [];
    for (const hl of matchingHLines) {
      if (rowBounds.length === 0) {
        rowBounds.push(hl.y);
      } else {
        const prevY = rowBounds[rowBounds.length - 1];
        if (Math.abs(prevY - hl.y) < 1.5) continue;
        // Verify vertical borders span down to hl.y so we don't accidentally swallow next table
        const hasVBorder = vLines.some(
          (vl) =>
            Math.abs(vl.x - tableLeft) <= 4 &&
            vl.y2 >= prevY - 5 &&
            vl.y1 <= hl.y + 5
        );
        if (hasVBorder) {
          rowBounds.push(hl.y);
        } else {
          break;
        }
      }
    }

    if (rowBounds.length < 2) continue;

    // Deduplicate columns
    const colBounds = [];
    for (const c of grp.cells) {
      colBounds.push([c.x, c.x + c.w]);
    }

    tables.push({
      kind: 'table',
      x1: tableLeft,
      x2: tableRight,
      yTop: rowBounds[0],
      yBot: rowBounds[rowBounds.length - 1],
      rowBounds,
      colBounds,
    });
  }
  return tables;
}

function insideRect(item, box, padX = 4, padY = 4) {
  return (
    item.x >= box.x1 - padX &&
    item.x <= box.x2 + padX &&
    item.y >= box.yBot - padY &&
    item.y <= box.yTop + padY
  );
}

async function extractTopicFromPdf(topic, pdfPath, slugDir) {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjs.getDocument({ data, verbosity: 0 }).promise;

  fs.mkdirSync(slugDir, { recursive: true });
  const blocks = [];
  let figCounter = 0;

  for (let pg = 1; pg <= doc.numPages; pg++) {
    const page = await doc.getPage(pg);
    const tc = await page.getTextContent();
    const ops = await page.getOperatorList();
    const { rects, hLines, vLines, images } = parsePageGeometry(ops);

    const rawItems = [];
    for (const it of tc.items) {
      if (!it.str) continue;
      const x = it.transform[4];
      const y = it.transform[5];
      const h = it.height || Math.abs(it.transform[3]) || 10;
      const w = it.width || it.str.length * h * 0.45;
      if (isRunningHeaderOrFooter(it.str.trim(), y)) continue;
      if (!it.str.trim()) continue;
      rawItems.push({ x, y, h, w, f: it.fontName, str: it.str });
    }

    // Cover page (page 1): capture Contents list cleanly
    if (pg === 1) {
      const grouped = [];
      for (const it of rawItems.sort((a, b) => b.y - a.y || a.x - b.x)) {
        const g = grouped.find((r) => Math.abs(r.y - it.y) <= 4);
        if (g) g.items.push(it);
        else grouped.push({ y: it.y, items: [it] });
      }
      const contentsItems = [];
      let inContents = false;
      for (const line of grouped) {
        const txt = joinLineItems(line.items);
        if (/^Contents$/i.test(txt)) {
          inContents = true;
          continue;
        }
        if (inContents && txt.startsWith('•')) {
          contentsItems.push(txt.replace(/^•\s*/, '').trim());
        }
      }
      if (contentsItems.length > 0) {
        blocks.push({
          block_type: 'important_note',
          page: 1,
          content: {
            title: 'Contents',
            items: contentsItems,
          },
        });
      }
      continue;
    }

    // Extract Tables
    const tables = detectTables(rects, hLines, vLines);

    // Extract Callout Boxes (excluding table headers)
    const callouts = [];
    for (const r of rects) {
      if (!['226,239,218', '242,242,242', '252,228,214'].includes(r.fill)) continue;
      if (r.w < 250 || r.h < 18) continue;
      // Skip if inside a detected table
      const inTable = tables.some(
        (t) => r.x >= t.x1 - 5 && r.y >= t.yBot - 5 && r.y + r.h <= t.yTop + 5
      );
      if (inTable) continue;
      callouts.push({
        kind: 'callout',
        fill: r.fill,
        x1: r.x,
        x2: r.x + r.w,
        yTop: r.y + r.h,
        yBot: r.y,
      });
    }

    // Extract Embedded Diagram Images
    const pageDiagrams = [];
    for (const imgInfo of images) {
      if (!imgInfo.rect) continue;
      const imgObj = await new Promise((resolve) => page.objs.get(imgInfo.name, resolve));
      if (!imgObj || !imgObj.data || !imgObj.width || !imgObj.height) continue;
      figCounter++;
      const figName = `p${pg}-fig${figCounter}.png`;
      const pngBuffer = encodePng(imgObj.width, imgObj.height, imgObj.kind, imgObj.data);
      fs.writeFileSync(path.join(slugDir, figName), pngBuffer);
      pageDiagrams.push({
        kind: 'diagram',
        x1: imgInfo.rect.x,
        x2: imgInfo.rect.x + imgInfo.rect.w,
        yTop: imgInfo.rect.y + imgInfo.rect.h,
        yBot: imgInfo.rect.y,
        imageUrl: `/diagrams/${topic.slug}/${figName}`,
        caption: '',
      });
    }

    // Group remaining items NOT inside any table or callout box
    const consumed = new Set();

    // Populate tables verbatim
    for (const t of tables) {
      const tableItems = [];
      rawItems.forEach((it, idx) => {
        if (insideRect(it, t, 6, 4)) {
          consumed.add(idx);
          tableItems.push(it);
        }
      });

      const matrix = [];
      for (let r = 0; r < t.rowBounds.length - 1; r++) {
        const yTop = t.rowBounds[r];
        const yBot = t.rowBounds[r + 1];
        const rowCells = [];
        for (let c = 0; c < t.colBounds.length; c++) {
          const [cx1, cx2] = t.colBounds[c];
          const cellItems = tableItems.filter(
            (it) => it.x >= cx1 - 3 && it.x < cx2 - 2 && it.y <= yTop + 3 && it.y >= yBot - 3
          );
          // Group cell items by visual line y descending
          const lines = [];
          for (const ci of cellItems.sort((a, b) => b.y - a.y || a.x - b.x)) {
            const l = lines.find((ln) => Math.abs(ln.y - ci.y) <= 4);
            if (l) l.items.push(ci);
            else lines.push({ y: ci.y, items: [ci] });
          }
          const cellText = lines.map((ln) => joinLineItems(ln.items)).join(' ').trim();
          rowCells.push(cellText);
        }
        matrix.push(rowCells);
      }

      if (matrix.length >= 2) {
        t.headers = matrix[0];
        t.rows = matrix.slice(1).filter((row) => row.some((cell) => cell.length > 0));
      } else {
        t.headers = matrix[0] || [];
        t.rows = [];
      }
    }

    // Populate callouts verbatim
    for (const cb of callouts) {
      const boxItems = [];
      rawItems.forEach((it, idx) => {
        if (consumed.has(idx)) return;
        if (insideRect(it, cb, 6, 4)) {
          consumed.add(idx);
          boxItems.push(it);
        }
      });
      const lines = [];
      for (const bi of boxItems.sort((a, b) => b.y - a.y || a.x - b.x)) {
        const l = lines.find((ln) => Math.abs(ln.y - bi.y) <= 4);
        if (l) l.items.push(bi);
        else lines.push({ y: bi.y, items: [bi] });
      }
      cb.lines = lines.map((ln) => joinLineItems(ln.items)).filter(Boolean);
    }

    // Remaining free lines
    const freeItems = rawItems.filter((_, idx) => !consumed.has(idx));
    const freeLines = [];
    for (const fi of freeItems.sort((a, b) => b.y - a.y || a.x - b.x)) {
      const l = freeLines.find((ln) => Math.abs(ln.y - fi.y) <= 4);
      if (l) l.items.push(fi);
      else freeLines.push({ y: fi.y, items: [fi] });
    }

    const lineObjects = freeLines
      .map((ln) => {
        const sorted = [...ln.items].sort((a, b) => a.x - b.x);
        const text = joinLineItems(sorted);
        const maxH = Math.max(...sorted.map((s) => s.h));
        const minX = sorted[0].x;
        return { kind: 'line', yTop: ln.y + maxH, yBot: ln.y, y: ln.y, x: minX, h: maxH, text };
      })
      .filter((l) => l.text.length > 0);

    // Attach Figure captions right below diagrams
    for (const diag of pageDiagrams) {
      const capIdx = lineObjects.findIndex(
        (l) => /^Figure\s+\d+:/i.test(l.text) && diag.yBot - l.y >= -6 && diag.yBot - l.y <= 34
      );
      if (capIdx !== -1) {
        diag.caption = lineObjects[capIdx].text;
        lineObjects.splice(capIdx, 1);
      }
    }

    // Merge all elements on page sorted top-to-bottom by yTop
    const elements = [
      ...tables.filter((t) => t.headers.length > 0),
      ...callouts.filter((c) => c.lines.length > 0),
      ...pageDiagrams,
      ...lineObjects,
    ].sort((a, b) => b.yTop - a.yTop);

    // Emit structured blocks in exact reading order
    let i = 0;
    while (i < elements.length) {
      const el = elements[i];

      if (el.kind === 'diagram') {
        blocks.push({
          block_type: 'diagram',
          page: pg,
          content: {
            imageUrl: el.imageUrl,
            caption: el.caption || 'Physics diagram',
            alt: el.caption || `${topic.title} diagram`,
          },
        });
        i++;
        continue;
      }

      if (el.kind === 'table') {
        // Check if immediately preceded by a short bold subheading right above as caption, or keep standalone
        blocks.push({
          block_type: 'table',
          page: pg,
          content: {
            headers: el.headers,
            rows: el.rows,
          },
        });
        i++;
        continue;
      }

      if (el.kind === 'callout') {
        const title = el.lines[0] || '';
        const rest = el.lines.slice(1).join('\n');

        if (el.fill === '252,228,214' || /^Common mistake/i.test(title)) {
          blocks.push({
            block_type: 'common_mistakes',
            page: pg,
            content: {
              title: title || 'Common mistake',
              text: rest || title,
            },
          });
        } else if (el.fill === '242,242,242') {
          if (/^Exam tip/i.test(title)) {
            blocks.push({
              block_type: 'exam_tip',
              page: pg,
              content: {
                title,
                text: rest || title,
              },
            });
          } else {
            blocks.push({
              block_type: 'worked_example',
              page: pg,
              content: {
                title: title || 'Worked Example',
                body: rest || title,
              },
            });
          }
        } else {
          // Green callout (Definition / Equation / Rule / Key idea / Hooke's law / etc.)
          blocks.push({
            block_type: 'definition',
            page: pg,
            content: {
              term: title || 'Key Idea',
              text: rest || title,
            },
          });
        }
        i++;
        continue;
      }

      // Free text lines
      if (el.h >= 14.2) {
        blocks.push({
          block_type: 'heading',
          page: pg,
          content: { level: 2, text: el.text },
        });
        i++;
        continue;
      }

      if (el.h >= 11.4 && el.text.length < 110 && !el.text.startsWith('•') && !/^\d+\./.test(el.text)) {
        blocks.push({
          block_type: 'heading',
          page: pg,
          content: { level: 3, text: el.text },
        });
        i++;
        continue;
      }

      // Bullet list starting with •
      if (el.text.startsWith('•')) {
        const items = [];
        let current = el.text.replace(/^•\s*/, '').trim();
        i++;
        while (i < elements.length && elements[i].kind === 'line') {
          const nxt = elements[i];
          if (nxt.h >= 11.4 && nxt.text.length < 110) break;
          if (/^\d+\./.test(nxt.text)) break;
          if (nxt.text.startsWith('•')) {
            items.push(current);
            current = nxt.text.replace(/^•\s*/, '').trim();
            i++;
          } else if (nxt.x >= 90 && el.y - nxt.y < 140) {
            // Wrapped continuation line of current bullet
            current += ' ' + nxt.text;
            i++;
          } else {
            break;
          }
        }
        items.push(current);
        blocks.push({
          block_type: 'list',
          page: pg,
          content: { items },
        });
        continue;
      }

      // Numbered list starting with "1. " (Method, Common mistakes, Steps)
      if (/^\d+\.\s*/.test(el.text)) {
        const items = [];
        let current = el.text.replace(/^\d+\.\s*/, '').trim();
        i++;
        while (i < elements.length && elements[i].kind === 'line') {
          const nxt = elements[i];
          if (nxt.h >= 11.4 && nxt.text.length < 110) break;
          if (nxt.text.startsWith('•')) break;
          if (/^\d+\.\s*/.test(nxt.text)) {
            items.push(current);
            current = nxt.text.replace(/^\d+\.\s*/, '').trim();
            i++;
          } else if (nxt.x >= 80 && nxt.h < 11.5) {
            current += ' ' + nxt.text;
            i++;
          } else {
            break;
          }
        }
        items.push(current);
        // Check if preceded by Common exam mistakes heading
        const prevBlock = blocks[blocks.length - 1];
        const isMistakes =
          prevBlock?.block_type === 'heading' && /mistake/i.test(prevBlock.content?.text || '');
        blocks.push({
          block_type: isMistakes ? 'common_mistakes' : 'ordered_list',
          page: pg,
          content: isMistakes ? { title: 'Common exam mistakes', items } : { items },
        });
        continue;
      }

      // Regular paragraph
      let para = el.text;
      let prevY = el.y;
      i++;
      while (i < elements.length && elements[i].kind === 'line') {
        const nxt = elements[i];
        if (nxt.h >= 11.4 || nxt.text.startsWith('•') || /^\d+\.\s*/.test(nxt.text)) break;
        if (prevY - nxt.y > 16) break;
        para += ' ' + nxt.text;
        prevY = nxt.y;
        i++;
      }
      blocks.push({
        block_type: 'paragraph',
        page: pg,
        content: { text: para },
      });
    }
  }

  return { blocks, pageCount: doc.numPages, diagramsExtracted: figCounter };
}

async function run() {
  fs.mkdirSync(DIAGRAMS_ROOT, { recursive: true });

  const processChapters = async (chapters) => {
    const out = [];
    for (const ch of chapters) {
      const topics = [];
      for (const t of ch.topics) {
        const pdfFile = PDF_BY_SLUG[t.slug];
        if (!pdfFile) throw new Error(`Missing PDF mapping for ${t.slug}`);
        const pdfPath = path.join(UPLOAD_DIR, pdfFile);
        const slugDir = path.join(DIAGRAMS_ROOT, t.slug);
        const { blocks, pageCount, diagramsExtracted } = await extractTopicFromPdf(t, pdfPath, slugDir);
        console.log(
          `Extracted Ch${ch.chapter_number} | ${t.topic_number} (${t.slug}): ${pageCount}p -> ${blocks.length} blocks, ${diagramsExtracted} diagrams`
        );
        topics.push({
          ...t,
          page_count: pageCount,
          blocks,
        });
      }
      out.push({ ...ch, topics });
    }
    return out;
  };

  const part1 = await processChapters(CHAPTERS_PART_1);
  const part2 = await processChapters(CHAPTERS_PART_2);

  fs.writeFileSync(
    path.resolve('scripts/import-notes/physics-data-part1.mjs'),
    `// Complete verbatim extraction from Zain Ul Qamar's IGCSE Physics Lecture PDFs (Chapters 1 & 2)\n\nexport const CHAPTERS_PART_1 = ${JSON.stringify(part1, null, 2)};\n`,
    'utf8'
  );
  fs.writeFileSync(
    path.resolve('scripts/import-notes/physics-data-part2.mjs'),
    `// Complete verbatim extraction from Zain Ul Qamar's IGCSE Physics Lecture PDFs (Chapters 3, 4 & 5)\n\nexport const CHAPTERS_PART_2 = ${JSON.stringify(part2, null, 2)};\n`,
    'utf8'
  );

  console.log('Done updating physics-data-part1.mjs and physics-data-part2.mjs!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
