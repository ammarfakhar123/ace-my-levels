import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { createRequire } from 'module';

const require = createRequire('C:/Users/muham/OneDrive/Desktop/acemylevels/package.json');
const pdfjs = require('C:/Users/muham/OneDrive/Desktop/acemylevels/node_modules/pdfjs-dist/legacy/build/pdf.mjs');
const OPS = pdfjs.OPS;

const ROOT_DIR = 'C:/Users/muham/OneDrive/Desktop/acemylevels';
const OUT_PUBLIC_DIR = path.join(ROOT_DIR, 'public/question-bank');
const OUT_DATA_FILE = path.join(ROOT_DIR, 'lib/content/question-bank-data.mjs');

const UNITS_CONFIG = [
  {
    unitNumber: 1,
    unitSlug: 'forces-and-motion',
    chapterNumber: 1,
    chapterSlug: 'forces-and-motion',
    title: 'Forces and Motion',
    shortTitle: 'Unit 1 · Forces & Motion',
    specCode: '4WPH1 · Topic 1 (Spec 1.1 – 1.33P)',
    specRange: '1.1 – 1.33P',
    expectedQuestions: 53,
    pdfPath: 'C:/Users/muham/.gemini/antigravity/brain/baed78bd-5d13-4c4b-b3d8-b7508986e079/.user_uploaded/media_1796469564193_f114bd78.pdf',
    seoSummary:
      'Practice 53 Edexcel IGCSE & O Level Physics exam questions on Forces and Motion covering distance-time and velocity-time graphs, F = ma, Hooke’s law, momentum, Newton’s third law, and moments with spec tags and mark totals.',
    subtopicNoteLinks: {
      A: ['units-movement-and-position'],
      B: ['forces-and-shape', 'forces-and-motion'],
      C: ['momentum-and-newtons-third-law'],
      D: ['moments-and-centre-of-gravity'],
    },
  },
  {
    unitNumber: 2,
    unitSlug: 'electricity',
    chapterNumber: 2,
    chapterSlug: 'electricity',
    title: 'Electricity',
    shortTitle: 'Unit 2 · Electricity',
    specCode: '4WPH1 · Topic 2 (Spec 2.1 – 2.28P)',
    specRange: '2.1 – 2.28P',
    expectedQuestions: 48,
    pdfPath: 'C:/Users/muham/.gemini/antigravity/brain/baed78bd-5d13-4c4b-b3d8-b7508986e079/.user_uploaded/media_1796469570833_815df27d.pdf',
    seoSummary:
      'Practice 48 topic-sorted Physics exam questions on Electricity covering domestic mains safety, P = IV, E = IVt, series and parallel circuits, I-V graphs, LDRs, thermistors, and static electric charge.',
    subtopicNoteLinks: {
      A: ['mains-electricity'],
      B: ['energy-and-voltage-in-circuits'],
      C: ['electric-charge'],
    },
  },
  {
    unitNumber: 4,
    unitSlug: 'energy-resources-and-transfers',
    chapterNumber: 4,
    chapterSlug: 'energy-resources-and-transfers',
    title: 'Energy Resources and Energy Transfers',
    shortTitle: 'Unit 4 · Energy & Work',
    specCode: '4WPH1 · Topic 3 (Spec 3.1 – 3.19P)',
    specRange: '3.1 – 3.19P',
    expectedQuestions: 47,
    pdfPath: 'C:/Users/muham/.gemini/antigravity/brain/baed78bd-5d13-4c4b-b3d8-b7508986e079/.user_uploaded/media_1796469577768_56161c9f.pdf',
    seoSummary:
      'Solve 47 structured Physics exam questions on Energy Resources and Energy Transfers covering energy stores, efficiency, conduction, convection, radiation, work done, GPE, KE, power, and electricity generation.',
    subtopicNoteLinks: {
      A: ['energy-transfers-and-efficiency'],
      B: ['energy-transfers-and-efficiency', 'thermal-energy-transfer'],
      C: ['work-and-power'],
      D: ['energy-resources-electricity-generation'],
    },
  },
  {
    unitNumber: 5,
    unitSlug: 'solids-liquids-and-gases',
    chapterNumber: 5,
    chapterSlug: 'solids-liquids-and-gases',
    title: 'Solids, Liquids and Gases',
    shortTitle: 'Unit 5 · Density & State',
    specCode: '4WPH1 · Topic 4 (Spec 4.1 – 4.14P)',
    specRange: '4.1 – 4.14P',
    expectedQuestions: 40,
    pdfPath: 'C:/Users/muham/.gemini/antigravity/brain/baed78bd-5d13-4c4b-b3d8-b7508986e079/.user_uploaded/media_1796469646797_d230db54.pdf',
    seoSummary:
      'Practice 40 exam-board questions on Solids, Liquids and Gases covering density experiments, fluid pressure p = hρg, heating curves, specific heat capacity Q = mcΔT, and particle arrangement.',
    subtopicNoteLinks: {
      A: ['density-and-pressure'],
      B: ['change-of-state'],
    },
  },
];

// --- PNG Encoder Helpers ---
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcInput = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([len, t, data, crc]);
}

function encodeRgbPng(width, height, rgbBuf) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB color type
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowOut = y * (stride + 1);
    raw[rowOut] = 0; // filter None
    rgbBuf.copy(raw, rowOut + 1, y * stride, (y + 1) * stride);
  }

  const compressed = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function toRgbBuffer(imgObj) {
  const { width, height, kind, data } = imgObj;
  const out = Buffer.alloc(width * height * 3, 255);
  if (kind === 2) {
    // RGB_24BPP
    const src = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
    src.copy(out, 0, 0, Math.min(src.length, out.length));
  } else if (kind === 3) {
    // RGBA_32BPP: flatten against white
    for (let i = 0, j = 0; i < width * height; i++, j += 3) {
      const s = i * 4;
      const a = data[s + 3] / 255;
      out[j] = Math.round(data[s] * a + 255 * (1 - a));
      out[j + 1] = Math.round(data[s + 1] * a + 255 * (1 - a));
      out[j + 2] = Math.round(data[s + 2] * a + 255 * (1 - a));
    }
  } else if (kind === 1) {
    // GRAYSCALE_1BPP
    const rowBytes = Math.ceil(width / 8);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const bit = (data[y * rowBytes + (x >> 3)] >> (7 - (x & 7))) & 1;
        const v = bit ? 255 : 0;
        const j = (y * width + x) * 3;
        out[j] = v;
        out[j + 1] = v;
        out[j + 2] = v;
      }
    }
  }
  return { width, height, rgb: out };
}

function resizeRgbWidth(srcRgb, srcW, srcH, dstW) {
  if (srcW === dstW) return { width: srcW, height: srcH, rgb: srcRgb };
  const dstH = Math.max(1, Math.round((srcH * dstW) / srcW));
  const out = Buffer.alloc(dstW * dstH * 3);
  for (let y = 0; y < dstH; y++) {
    const sy = Math.min(srcH - 1, Math.floor((y * srcH) / dstH));
    for (let x = 0; x < dstW; x++) {
      const sx = Math.min(srcW - 1, Math.floor((x * srcW) / dstW));
      const si = (sy * srcW + sx) * 3;
      const di = (y * dstW + x) * 3;
      out[di] = srcRgb[si];
      out[di + 1] = srcRgb[si + 1];
      out[di + 2] = srcRgb[si + 2];
    }
  }
  return { width: dstW, height: dstH, rgb: out };
}

function isRowWhite(rgb, width, row) {
  const start = row * width * 3;
  const end = start + width * 3;
  for (let i = start; i < end; i += 3) {
    if (rgb[i] < 246 || rgb[i + 1] < 246 || rgb[i + 2] < 246) return false;
  }
  return true;
}

/**
 * Stitch vertical image strips belonging to one question slice on a page
 * and collapse large blank white answer boxes (> 28px) to neat 14px dividers
 * while preserving every line, dotted rule, diagram, graph, and question text.
 */
function stitchAndCompactStrips(strips) {
  if (!strips.length) return null;
  // Choose standard column width (~1031-1052px)
  const widths = strips.map((s) => s.obj.width).filter((w) => w >= 300);
  const targetWidth = widths.length ? Math.min(1060, Math.max(960, widths[0])) : strips[0].obj.width;

  const blocks = [];
  for (let i = 0; i < strips.length; i++) {
    const cur = strips[i];
    const conv = toRgbBuffer(cur.obj);
    const scaled = resizeRgbWidth(conv.rgb, conv.width, conv.height, targetWidth);
    blocks.push(scaled);
    if (i < strips.length - 1) {
      const next = strips[i + 1];
      const gapPt = cur.pdfY - (next.pdfY + next.pdfH);
      if (gapPt > 4) {
        const gapPx = Math.min(18, Math.round(gapPt * 1.4));
        blocks.push({ width: targetWidth, height: gapPx, rgb: Buffer.alloc(targetWidth * gapPx * 3, 255) });
      }
    }
  }

  const rawHeight = blocks.reduce((acc, b) => acc + b.height, 0);
  const combined = Buffer.alloc(targetWidth * rawHeight * 3, 255);
  let yOff = 0;
  for (const b of blocks) {
    b.rgb.copy(combined, yOff * targetWidth * 3);
    yOff += b.height;
  }

  // Compact vertical blank-white runs (> 26 rows -> keep 14 rows; trim leading/trailing > 8 rows -> keep 6 rows)
  const keepRows = [];
  let r = 0;
  while (r < rawHeight) {
    if (!isRowWhite(combined, targetWidth, r)) {
      keepRows.push(r);
      r++;
      continue;
    }
    let end = r + 1;
    while (end < rawHeight && isRowWhite(combined, targetWidth, end)) end++;
    const runLen = end - r;
    const isEdge = r === 0 || end === rawHeight;
    const maxKeep = isEdge ? 6 : 16;
    const keep = Math.min(runLen, maxKeep);
    for (let k = 0; k < keep; k++) keepRows.push(r + k);
    r = end;
  }

  if (keepRows.length === 0) return null;
  const finalBuf = Buffer.alloc(targetWidth * keepRows.length * 3, 255);
  const stride = targetWidth * 3;
  for (let outY = 0; outY < keepRows.length; outY++) {
    const srcStart = keepRows[outY] * stride;
    combined.copy(finalBuf, outY * stride, srcStart, srcStart + stride);
  }

  return {
    width: targetWidth,
    height: keepRows.length,
    png: encodeRgbPng(targetWidth, keepRows.length, finalBuf),
  };
}

function mul(m1, m2) {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
}

function getPdfObj(page, name) {
  const pool = name.startsWith('g_') ? page.commonObjs : page.objs;
  if (pool.has(name)) return Promise.resolve(pool.get(name));
  return new Promise((res) => {
    const t = setTimeout(() => res(null), 1000);
    pool.get(name, (val) => {
      clearTimeout(t);
      res(val);
    });
  });
}

function groupLines(items) {
  const map = new Map();
  for (const item of items) {
    if (!item.str || !item.str.trim()) continue;
    const y = Math.round(item.transform[5] / 2) * 2;
    if (!map.has(y)) map.set(y, []);
    map.get(y).push({ x: Math.round(item.transform[4]), str: item.str });
  }
  return [...map.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([y, arr]) => ({
      y,
      text: arr
        .sort((a, b) => a.x - b.x)
        .map((i) => i.str)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim(),
    }));
}

function cleanSpecString(raw) {
  return raw
    .replace(/^Spec\s+/i, '')
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseQHeader(text) {
  // Formats seen:
  // "Q2 Spec 1.3 · 1.5 · 1.6 | Original Q3"
  // "Q8 Spec 1.30P · 1.31P | Unit 1 doc: Ch 5 Q3"
  // "Q5 Spec 1.3 · 1.4 | Original Q9 | Part (a) only"
  // "Spec 3.1 | Unit 4 doc: Ch 16 Q7 | Part (a) only Q2" (when Q2 & Spec wrapped to same/nearby line)
  let working = text.trim();
  let label = '';
  const leadQ = working.match(/^(Q\d+)\s+(.*)$/i);
  if (leadQ) {
    label = leadQ[1].toUpperCase();
    working = leadQ[2].trim();
  } else {
    const trailQ = working.match(/^(.*)\s+(Q\d+)$/i);
    if (trailQ) {
      working = trailQ[1].trim();
      label = trailQ[2].toUpperCase();
    }
  }
  const parts = working.split('|').map((s) => s.trim()).filter(Boolean);
  const specsPart = parts.find((p) => /^Spec\s+/i.test(p)) || '';
  const sourcePart = parts.find((p) => /^(Original|Unit\s+\d+\s+doc)/i.test(p)) || '';
  const trimNote = parts.filter((p) => p !== specsPart && p !== sourcePart).join(' | ');
  return {
    label,
    specPoints: specsPart ? cleanSpecString(specsPart) : [],
    sourceRef: sourcePart,
    trimmedNote: trimNote || null,
  };
}

function extractObjectivesFromRawItems(items, learnersY, stopY) {
  // Left-margin spec codes (e.g. "1.20", "3.18P") vs right-column objective descriptions
  const codes = [];
  const spans = [];
  for (const it of items) {
    if (!it.str || !it.str.trim()) continue;
    const x = it.transform[4];
    const y = it.transform[5];
    if (y >= learnersY - 2 || y <= stopY + 2) continue;
    const txt = it.str.trim();
    if (x < 78 && /^\d+\.\d+P?$/.test(txt)) {
      codes.push({ code: txt, y });
    } else if (x >= 80) {
      spans.push({ x, y, str: it.str });
    }
  }
  codes.sort((a, b) => b.y - a.y);
  if (!codes.length) return [];

  const grouped = codes.map((c) => ({ code: c.code, y: c.y, lines: new Map() }));
  for (const sp of spans) {
    // Find nearest code in vertical Y
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < grouped.length; i++) {
      const d = Math.abs(sp.y - grouped[i].y);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    const target = grouped[bestIdx];
    // Cluster baseline within 4pt so superscripts like ² don't split ahead of baseline
    let lineKey = null;
    for (const k of target.lines.keys()) {
      if (Math.abs(k - sp.y) <= 4.5) {
        lineKey = k;
        break;
      }
    }
    if (lineKey === null) {
      lineKey = sp.y;
      target.lines.set(lineKey, []);
    }
    target.lines.get(lineKey).push({ x: sp.x, str: sp.str });
  }

  return grouped
    .map((g) => {
      const text = [...g.lines.entries()]
        .sort((a, b) => b[0] - a[0])
        .map(([, arr]) =>
          arr
            .sort((a, b) => a.x - b.x)
            .map((i) => i.str)
            .join('')
            .replace(/\s+/g, ' ')
            .trim()
        )
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      return { code: g.code, text };
    })
    .filter((o) => o.text);
}

async function extractUnit(config, dataOnly = false) {
  const unitOutDir = path.join(OUT_PUBLIC_DIR, config.unitSlug);
  fs.mkdirSync(unitOutDir, { recursive: true });

  const data = new Uint8Array(fs.readFileSync(config.pdfPath));
  const doc = await pdfjs.getDocument({ data, verbosity: 0 }).promise;

  // 1. Parse Cover Summary Table (Page 1)
  const p1 = await doc.getPage(1);
  const p1Lines = groupLines((await p1.getTextContent()).items);
  const coverSubtopics = [];
  for (let i = 0; i < p1Lines.length; i++) {
    const txt = p1Lines[i].text;
    const m = txt.match(/^([A-D])\s+(.+?)\s+(Spec\s+[\d.P\s·–-]+)\s+(\d+)\s+(\d+)$/i);
    if (m) {
      coverSubtopics.push({
        letter: m[1].toUpperCase(),
        title: m[2].trim(),
        specSummary: m[3].trim(),
        questionCount: parseInt(m[4], 10),
        totalMarks: parseInt(m[5], 10),
      });
    } else if (/^Spec\s+[\d.P\s·–-]+\s+\d+\s+\d+$/i.test(txt) && i + 1 < p1Lines.length && /^[A-D]\s+/.test(p1Lines[i + 1].text)) {
      const mSpec = txt.match(/^(Spec\s+[\d.P\s·–-]+?)\s+(\d+)\s+(\d+)$/i);
      const mTitle = p1Lines[i + 1].text.match(/^([A-D])\s+(.+)$/i);
      if (mSpec && mTitle) {
        coverSubtopics.push({
          letter: mTitle[1].toUpperCase(),
          title: mTitle[2].trim(),
          specSummary: mSpec[1].trim(),
          questionCount: parseInt(mSpec[2], 10),
          totalMarks: parseInt(mSpec[3], 10),
        });
      }
    } else if (/^[A-D]$/i.test(txt) && i + 1 < p1Lines.length) {
      const next = p1Lines[i + 1].text;
      const mNext = next.match(/^(.+?)\s+(Spec\s+[\d.P\s·–-]+)\s+(\d+)\s+(\d+)$/i);
      if (mNext) {
        coverSubtopics.push({
          letter: txt.toUpperCase(),
          title: mNext[1].trim(),
          specSummary: mNext[2].trim(),
          questionCount: parseInt(mNext[3], 10),
          totalMarks: parseInt(mNext[4], 10),
        });
      }
    }
  }

  const subtopicsMap = new Map();
  for (const cs of coverSubtopics) {
    subtopicsMap.set(cs.letter, {
      ...cs,
      noteSlugs: config.subtopicNoteLinks[cs.letter] || [],
      objectives: [],
      questions: [],
    });
  }

  // 2. Walk Pages 2..N sequentially
  let currentSubtopicLetter = null;
  let currentQuestion = null;
  let globalQCounter = 0;

  for (let p = 2; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    const rawLines = groupLines(tc.items).filter(
      (l) =>
        !/^Edexcel IGCSE Physics/i.test(l.text) &&
        !/Topic Question Bank$/i.test(l.text) &&
        !/^\d+$/.test(l.text)
    );

    // Skip source selection appendix pages (Unit 5 P69-P70)
    if (rawLines.some((l) => /^(Additional questions\s*[–-]\s*)?Source and selection table/i.test(l.text))) {
      continue;
    }

    // Merge split Qn + Spec header lines that sit within 4pt vertically (already mostly merged by round/2)
    const lines = [];
    for (let i = 0; i < rawLines.length; i++) {
      const cur = rawLines[i];
      if (/^Q\d+$/i.test(cur.text) && i + 1 < rawLines.length && Math.abs(rawLines[i + 1].y - cur.y) <= 6 && /^Spec\s+/i.test(rawLines[i + 1].text)) {
        lines.push({ y: cur.y, text: `${cur.text} ${rawLines[i + 1].text}` });
        i++;
      } else if (/^Spec\s+.*\|/i.test(cur.text) && i + 1 < rawLines.length && Math.abs(rawLines[i + 1].y - cur.y) <= 6 && /^Q\d+$/i.test(rawLines[i + 1].text)) {
        lines.push({ y: cur.y, text: `${rawLines[i + 1].text} ${cur.text}` });
        i++;
      } else {
        lines.push(cur);
      }
    }

    // Detect subtopic banner if present on page
    const specLineIdx = lines.findIndex((l) => /^Spec\s+[\d.P\s·–-]+\s+•\s+\d+\s+questions/i.test(l.text));
    let minSubtopicObjectiveY = Infinity;
    if (specLineIdx !== -1) {
      let letter = null;
      for (let k = Math.max(0, specLineIdx - 2); k <= specLineIdx; k++) {
        const mL = lines[k].text.match(/^([A-D])$/i);
        if (mL) letter = mL[1].toUpperCase();
      }
      if (!letter && specLineIdx > 0) {
        const mPrefix = lines[specLineIdx - 1].text.match(/^([A-D])\s+/i);
        if (mPrefix) letter = mPrefix[1].toUpperCase();
      }
      if (letter && subtopicsMap.has(letter)) {
        currentSubtopicLetter = letter;
        const stObj = subtopicsMap.get(letter);
        // Extract learning objectives between "Learners should be able to:" and first Q header / footer
        const learnersLine = lines.find((l) => /^Learners should be able to:/i.test(l.text));
        if (learnersLine) {
          const firstQLine = lines.find(
            (l) =>
              l.y < learnersLine.y &&
              (/^Q\d+\s+Spec/i.test(l.text) ||
                /^Spec\s+.*\|/i.test(l.text) ||
                /^\(Total for/i.test(l.text))
          );
          const stopY = firstQLine ? firstQLine.y + 12 : 40;
          stObj.objectives = extractObjectivesFromRawItems(tc.items, learnersLine.y, stopY);
        }
      }
    }

    // Extract image placements
    const opList = await page.getOperatorList();
    let ctm = [1, 0, 0, 1, 0, 0];
    const stack = [];
    const pageImages = [];
    for (let i = 0; i < opList.fnArray.length; i++) {
      const fn = opList.fnArray[i];
      const args = opList.argsArray[i];
      if (fn === OPS.save) stack.push([...ctm]);
      else if (fn === OPS.restore) ctm = stack.pop() || [1, 0, 0, 1, 0, 0];
      else if (fn === OPS.transform) ctm = mul(ctm, args);
      else if (fn === OPS.paintImageXObject || fn === OPS.paintInlineImageXObject) {
        const name = args[0];
        const obj = typeof name === 'string' ? await getPdfObj(page, name) : name;
        if (!obj || obj.width <= 2 || obj.height <= 2) continue;
        pageImages.push({
          obj,
          pdfX: ctm[4],
          pdfY: ctm[5],
          pdfW: ctm[0],
          pdfH: ctm[3],
          topY: ctm[5] + ctm[3],
          centerY: ctm[5] + ctm[3] / 2,
        });
      }
    }

    // Collect markers on this page
    const markers = [];
    for (const l of lines) {
      if (/^Q\d+\s+Spec\b/i.test(l.text) || /^Spec\b.*\|\s*(Original|Unit\s+\d+\s+doc)/i.test(l.text)) {
        markers.push({ type: 'qheader', y: l.y, info: parseQHeader(l.text) });
      } else {
        const tm = l.text.match(/^\(Total for (question|selected parts)\s*=\s*(\d+)\s*marks?\)/i);
        if (tm) {
          markers.push({
            type: 'total',
            y: l.y,
            marks: parseInt(tm[2], 10),
            trimmed: tm[1].toLowerCase() === 'selected parts',
          });
        }
      }
    }

    // Build vertical stream on page (descending y)
    const events = [
      ...markers.map((m) => ({ kind: m.type, y: m.y, payload: m })),
      ...pageImages.map((img) => ({ kind: 'image', y: img.centerY, payload: img })),
    ].sort((a, b) => b.y - a.y);

    const perQuestionPageImages = new Map(); // questionRef -> image[]

    for (const ev of events) {
      if (ev.kind === 'qheader') {
        globalQCounter++;
        const stObj = subtopicsMap.get(currentSubtopicLetter);
        const subtopicIndex = stObj.questions.length + 1;
        const parsed = ev.payload.info;
        const qId = `${currentSubtopicLetter}${subtopicIndex}`;
        const qObj = {
          id: qId,
          unitNumber: config.unitNumber,
          unitSlug: config.unitSlug,
          subtopicLetter: currentSubtopicLetter,
          subtopicTitle: stObj.title,
          indexInUnit: globalQCounter,
          indexInSubtopic: subtopicIndex,
          label: parsed.label || `Q${subtopicIndex}`,
          specPoints: parsed.specPoints,
          sourceRef: parsed.sourceRef,
          trimmedNote: parsed.trimmedNote,
          marks: 0,
          trimmed: Boolean(parsed.trimmedNote),
          startPage: p,
          endPage: p,
          images: [],
        };
        stObj.questions.push(qObj);
        currentQuestion = qObj;
      } else if (ev.kind === 'image') {
        if (!currentQuestion) {
          throw new Error(`Image on ${config.title} page ${p} before any question header!`);
        }
        if (!perQuestionPageImages.has(currentQuestion)) {
          perQuestionPageImages.set(currentQuestion, []);
        }
        perQuestionPageImages.get(currentQuestion).push(ev.payload);
      } else if (ev.kind === 'total') {
        if (currentQuestion) {
          currentQuestion.marks = ev.payload.marks;
          currentQuestion.trimmed = currentQuestion.trimmed || ev.payload.trimmed;
          currentQuestion.endPage = p;
        }
      }
    }

    // Render stitched PNG per (question, page) slice
    for (const [qObj, imgs] of perQuestionPageImages.entries()) {
      const sliceNum = qObj.images.length + 1;
      const filename = `${qObj.id.toLowerCase()}_p${sliceNum}.png`;
      const outPath = path.join(unitOutDir, filename);
      if (dataOnly && fs.existsSync(outPath)) {
        const hdr = fs.readFileSync(outPath).subarray(16, 24);
        qObj.images.push({
          src: `/question-bank/${config.unitSlug}/${filename}`,
          width: hdr.readUInt32BE(0),
          height: hdr.readUInt32BE(4),
          pdfPage: p,
        });
        continue;
      }
      imgs.sort((a, b) => b.topY - a.topY);
      const stitched = stitchAndCompactStrips(imgs);
      if (!stitched) continue;
      fs.writeFileSync(outPath, stitched.png);
      qObj.images.push({
        src: `/question-bank/${config.unitSlug}/${filename}`,
        width: stitched.width,
        height: stitched.height,
        pdfPage: p,
      });
    }
  }

  const subtopics = [...subtopicsMap.values()];
  const actualCount = subtopics.reduce((sum, st) => sum + st.questions.length, 0);
  const actualMarks = subtopics.reduce((sum, st) => sum + st.questions.reduce((s, q) => s + q.marks, 0), 0);
  const missingImages = subtopics.flatMap((st) => st.questions.filter((q) => q.images.length === 0));
  const zeroMarks = subtopics.flatMap((st) => st.questions.filter((q) => q.marks === 0));

  console.log(
    `Unit ${config.unitNumber} (${config.title}): extracted ${actualCount}/${config.expectedQuestions} Qs, ${actualMarks} total marks, missingImgs=${missingImages.length}, zeroMarks=${zeroMarks.length}`
  );
  for (const st of subtopics) {
    const stMarks = st.questions.reduce((s, q) => s + q.marks, 0);
    console.log(
      `  ${st.letter}. ${st.title}: ${st.questions.length}/${st.questionCount} Qs, ${stMarks}/${st.totalMarks} marks, ${st.objectives.length} objectives`
    );
  }

  return {
    unitNumber: config.unitNumber,
    unitSlug: config.unitSlug,
    chapterNumber: config.chapterNumber,
    chapterSlug: config.chapterSlug,
    title: config.title,
    shortTitle: config.shortTitle,
    specCode: config.specCode,
    specRange: config.specRange,
    totalQuestions: actualCount,
    totalMarks: actualMarks,
    seoSummary: config.seoSummary,
    subtopics,
  };
}

const DATA_ONLY = process.argv.includes('--data-only');
if (!DATA_ONLY && fs.existsSync(OUT_PUBLIC_DIR)) {
  fs.rmSync(OUT_PUBLIC_DIR, { recursive: true, force: true });
}
fs.mkdirSync(OUT_PUBLIC_DIR, { recursive: true });

const units = [];
for (const cfg of UNITS_CONFIG) {
  units.push(await extractUnit(cfg, DATA_ONLY));
}

const fileContent = `// Auto-generated by scripts/import-notes/extract-question-bank.mjs
// Contains Edexcel IGCSE / O Level Physics Topic Question Bank metadata & image sheets across 4 units (188 questions).

export const QUESTION_BANK_UNITS = ${JSON.stringify(units, null, 2)};
`;

fs.writeFileSync(OUT_DATA_FILE, fileContent, 'utf8');
console.log(`\nSaved ${units.reduce((a, u) => a + u.totalQuestions, 0)} questions across ${units.length} units to ${OUT_DATA_FILE}`);
