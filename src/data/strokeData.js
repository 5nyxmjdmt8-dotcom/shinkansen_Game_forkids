/**
 * Standard stroke-order path definitions for:
 * - Numbers 1..10 (한국 유아/초등 표준 필순)
 * - Hangul 14 Consonants + 10 Vowels (초등학교 국어 표준 필순)
 * - English Alphabet A..Z (표준 대문자 필순)
 */

function sampleLine(x1, y1, x2, y2, steps = 24) {
  const pts = [];
  const n = Math.max(2, steps);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
  }
  return pts;
}

function samplePoly(...verts) {
  const pts = [];
  for (let i = 0; i < verts.length - 1; i++) {
    const a = verts[i];
    const b = verts[i + 1];
    const dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(8, Math.round(dist * 45));
    const seg = sampleLine(a[0], a[1], b[0], b[1], steps);
    if (i > 0) seg.shift();
    pts.push(...seg);
  }
  return pts;
}

function sampleQuad(x1, y1, cx, cy, x2, y2, steps = 32) {
  const pts = [];
  const n = Math.max(12, steps);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const mt = 1 - t;
    pts.push({
      x: mt * mt * x1 + 2 * mt * t * cx + t * t * x2,
      y: mt * mt * y1 + 2 * mt * t * cy + t * t * y2,
    });
  }
  return pts;
}

function sampleCubic(x1, y1, c1x, c1y, c2x, c2y, x2, y2, steps = 40) {
  const pts = [];
  const n = Math.max(16, steps);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const mt = 1 - t;
    pts.push({
      x:
        mt * mt * mt * x1 +
        3 * mt * mt * t * c1x +
        3 * mt * t * t * c2x +
        t * t * t * x2,
      y:
        mt * mt * mt * y1 +
        3 * mt * mt * t * c1y +
        3 * mt * t * t * c2y +
        t * t * t * y2,
    });
  }
  return pts;
}

function sampleArc(cx, cy, rx, ry, startDeg, endDeg, steps) {
  const pts = [];
  const sweep = Math.abs(endDeg - startDeg);
  const n = Math.max(16, steps || Math.round((sweep / 360) * 64));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const rad = ((startDeg + (endDeg - startDeg) * t) * Math.PI) / 180;
    pts.push({
      x: cx + Math.cos(rad) * rx,
      y: cy + Math.sin(rad) * ry,
    });
  }
  return pts;
}

function chain(...parts) {
  const out = [];
  for (const seg of parts) {
    for (let j = 0; j < seg.length; j++) {
      if (
        out.length > 0 &&
        j === 0 &&
        Math.hypot(
          out[out.length - 1].x - seg[0].x,
          out[out.length - 1].y - seg[0].y
        ) < 0.005
      ) {
        continue;
      }
      out.push(seg[j]);
    }
  }
  return out;
}

function resampleUniform(rawPts, spacing = 0.012) {
  if (!rawPts || rawPts.length < 2) return rawPts || [];
  const cum = [0];
  for (let i = 1; i < rawPts.length; i++) {
    cum.push(
      cum[i - 1] +
        Math.hypot(rawPts[i].x - rawPts[i - 1].x, rawPts[i].y - rawPts[i - 1].y)
    );
  }
  const totalLen = cum[cum.length - 1];
  if (totalLen < 1e-6) return rawPts;

  const count = Math.max(14, Math.round(totalLen / spacing));
  const resampled = [];
  let segIdx = 0;
  for (let i = 0; i <= count; i++) {
    const targetD = (i / count) * totalLen;
    while (segIdx < cum.length - 2 && cum[segIdx + 1] < targetD) {
      segIdx++;
    }
    const d0 = cum[segIdx];
    const d1 = cum[segIdx + 1];
    const localT = d1 > d0 ? (targetD - d0) / (d1 - d0) : 0;
    const p0 = rawPts[segIdx];
    const p1 = rawPts[segIdx + 1];
    resampled.push({
      x: p0.x + (p1.x - p0.x) * localT,
      y: p0.y + (p1.y - p0.y) * localT,
      dist: targetD,
    });
  }
  return resampled;
}

function makeItem(id, label, category, subGroup, rawStrokes) {
  return {
    id,
    label,
    category,
    subGroup: subGroup || '',
    strokes: rawStrokes.map((s) => resampleUniform(s, 0.012)),
  };
}

const NUMBERS = [
  makeItem('num-1', '1', 'numbers', '숫자', [sampleLine(0.5, 0.16, 0.5, 0.84)]),
  makeItem('num-2', '2', 'numbers', '숫자', [
    chain(
      sampleArc(0.5, 0.35, 0.22, 0.19, -155, 25),
      sampleLine(0.7, 0.43, 0.26, 0.82),
      sampleLine(0.26, 0.82, 0.76, 0.82)
    ),
  ]),
  makeItem('num-3', '3', 'numbers', '숫자', [
    chain(
      sampleArc(0.49, 0.33, 0.21, 0.17, -145, 90),
      sampleArc(0.5, 0.67, 0.23, 0.18, -90, 150)
    ),
  ]),
  makeItem('num-4', '4', 'numbers', '숫자', [
    samplePoly([0.58, 0.16], [0.22, 0.63], [0.8, 0.63]),
    sampleLine(0.58, 0.16, 0.58, 0.85),
  ]),
  makeItem('num-5', '5', 'numbers', '숫자', [
    chain(
      sampleLine(0.32, 0.18, 0.28, 0.47),
      sampleCubic(0.28, 0.47, 0.44, 0.38, 0.74, 0.44, 0.74, 0.63),
      sampleCubic(0.74, 0.63, 0.74, 0.84, 0.44, 0.88, 0.26, 0.77)
    ),
    sampleLine(0.32, 0.18, 0.73, 0.18),
  ]),
  makeItem('num-6', '6', 'numbers', '숫자', [
    chain(
      sampleCubic(0.66, 0.18, 0.34, 0.24, 0.25, 0.48, 0.26, 0.65),
      sampleArc(0.5, 0.65, 0.24, 0.19, 180, -180)
    ),
  ]),
  makeItem('num-7', '7', 'numbers', '숫자', [
    samplePoly([0.24, 0.19], [0.76, 0.19], [0.42, 0.84]),
  ]),
  makeItem('num-8', '8', 'numbers', '숫자', [
    chain(
      sampleCubic(0.5, 0.17, 0.26, 0.17, 0.26, 0.46, 0.5, 0.49),
      sampleCubic(0.5, 0.49, 0.76, 0.52, 0.76, 0.84, 0.5, 0.84),
      sampleCubic(0.5, 0.84, 0.24, 0.84, 0.24, 0.52, 0.5, 0.49),
      sampleCubic(0.5, 0.49, 0.74, 0.46, 0.74, 0.17, 0.5, 0.17)
    ),
  ]),
  makeItem('num-9', '9', 'numbers', '숫자', [
    chain(
      sampleArc(0.49, 0.36, 0.22, 0.19, 0, -360),
      sampleCubic(0.71, 0.36, 0.71, 0.62, 0.56, 0.82, 0.34, 0.83)
    ),
  ]),
  makeItem('num-10', '10', 'numbers', '숫자', [
    sampleLine(0.27, 0.19, 0.27, 0.82),
    sampleArc(0.65, 0.505, 0.19, 0.315, -90, -450),
  ]),
];

const HANGUL = [
  makeItem('ko-g', 'ㄱ', 'hangul', '자음', [samplePoly([0.23, 0.24], [0.76, 0.24], [0.76, 0.8])]),
  makeItem('ko-n', 'ㄴ', 'hangul', '자음', [samplePoly([0.25, 0.2], [0.25, 0.78], [0.78, 0.78])]),
  makeItem('ko-d', 'ㄷ', 'hangul', '자음', [
    sampleLine(0.25, 0.22, 0.76, 0.22),
    samplePoly([0.25, 0.22], [0.25, 0.78], [0.78, 0.78]),
  ]),
  makeItem('ko-r', 'ㄹ', 'hangul', '자음', [
    samplePoly([0.24, 0.2], [0.76, 0.2], [0.76, 0.49]),
    sampleLine(0.24, 0.49, 0.76, 0.49),
    samplePoly([0.24, 0.49], [0.24, 0.8], [0.78, 0.8]),
  ]),
  makeItem('ko-m', 'ㅁ', 'hangul', '자음', [
    sampleLine(0.24, 0.22, 0.24, 0.78),
    samplePoly([0.24, 0.22], [0.76, 0.22], [0.76, 0.78]),
    sampleLine(0.24, 0.78, 0.76, 0.78),
  ]),
  makeItem('ko-b', 'ㅂ', 'hangul', '자음', [
    sampleLine(0.26, 0.18, 0.26, 0.8),
    sampleLine(0.74, 0.18, 0.74, 0.8),
    sampleLine(0.26, 0.5, 0.74, 0.5),
    sampleLine(0.26, 0.8, 0.74, 0.8),
  ]),
  makeItem('ko-s', 'ㅅ', 'hangul', '자음', [
    sampleQuad(0.5, 0.18, 0.46, 0.54, 0.22, 0.81),
    sampleQuad(0.47, 0.46, 0.62, 0.64, 0.78, 0.81),
  ]),
  makeItem('ko-ng', 'ㅇ', 'hangul', '자음', [sampleArc(0.5, 0.5, 0.28, 0.28, -90, -450)]),
  makeItem('ko-j', 'ㅈ', 'hangul', '자음', [
    sampleLine(0.22, 0.24, 0.78, 0.24),
    sampleQuad(0.5, 0.24, 0.45, 0.56, 0.22, 0.81),
    sampleQuad(0.47, 0.48, 0.62, 0.65, 0.78, 0.81),
  ]),
  makeItem('ko-ch', 'ㅊ', 'hangul', '자음', [
    sampleLine(0.39, 0.17, 0.61, 0.17),
    sampleLine(0.22, 0.32, 0.78, 0.32),
    sampleQuad(0.5, 0.32, 0.45, 0.6, 0.22, 0.83),
    sampleQuad(0.48, 0.54, 0.63, 0.69, 0.78, 0.83),
  ]),
  makeItem('ko-k', 'ㅋ', 'hangul', '자음', [
    samplePoly([0.23, 0.22], [0.76, 0.22], [0.76, 0.8]),
    sampleLine(0.23, 0.5, 0.76, 0.5),
  ]),
  makeItem('ko-t', 'ㅌ', 'hangul', '자음', [
    sampleLine(0.25, 0.22, 0.76, 0.22),
    sampleLine(0.25, 0.5, 0.73, 0.5),
    samplePoly([0.25, 0.22], [0.25, 0.78], [0.78, 0.78]),
  ]),
  makeItem('ko-p', 'ㅍ', 'hangul', '자음', [
    sampleLine(0.22, 0.24, 0.78, 0.24),
    sampleLine(0.36, 0.24, 0.36, 0.76),
    sampleLine(0.64, 0.24, 0.64, 0.76),
    sampleLine(0.22, 0.76, 0.78, 0.76),
  ]),
  makeItem('ko-h', 'ㅎ', 'hangul', '자음', [
    sampleLine(0.39, 0.16, 0.61, 0.16),
    sampleLine(0.2, 0.3, 0.8, 0.3),
    sampleArc(0.5, 0.62, 0.22, 0.21, -90, -450),
  ]),
  makeItem('ko-a', 'ㅏ', 'hangul', '모음', [
    sampleLine(0.42, 0.16, 0.42, 0.84),
    sampleLine(0.42, 0.5, 0.76, 0.5),
  ]),
  makeItem('ko-ya', 'ㅑ', 'hangul', '모음', [
    sampleLine(0.42, 0.16, 0.42, 0.84),
    sampleLine(0.42, 0.39, 0.76, 0.39),
    sampleLine(0.42, 0.61, 0.76, 0.61),
  ]),
  makeItem('ko-eo', 'ㅓ', 'hangul', '모음', [
    sampleLine(0.24, 0.5, 0.58, 0.5),
    sampleLine(0.58, 0.16, 0.58, 0.84),
  ]),
  makeItem('ko-yeo', 'ㅕ', 'hangul', '모음', [
    sampleLine(0.24, 0.39, 0.58, 0.39),
    sampleLine(0.24, 0.61, 0.58, 0.61),
    sampleLine(0.58, 0.16, 0.58, 0.84),
  ]),
  makeItem('ko-o', 'ㅗ', 'hangul', '모음', [
    sampleLine(0.5, 0.26, 0.5, 0.64),
    sampleLine(0.18, 0.64, 0.82, 0.64),
  ]),
  makeItem('ko-yo', 'ㅛ', 'hangul', '모음', [
    sampleLine(0.38, 0.26, 0.38, 0.64),
    sampleLine(0.62, 0.26, 0.62, 0.64),
    sampleLine(0.18, 0.64, 0.82, 0.64),
  ]),
  makeItem('ko-u', 'ㅜ', 'hangul', '모음', [
    sampleLine(0.18, 0.36, 0.82, 0.36),
    sampleLine(0.5, 0.36, 0.5, 0.74),
  ]),
  makeItem('ko-yu', 'ㅠ', 'hangul', '모음', [
    sampleLine(0.18, 0.36, 0.82, 0.36),
    sampleLine(0.38, 0.36, 0.38, 0.74),
    sampleLine(0.62, 0.36, 0.62, 0.74),
  ]),
  makeItem('ko-eu', 'ㅡ', 'hangul', '모음', [sampleLine(0.18, 0.5, 0.82, 0.5)]),
  makeItem('ko-i', 'ㅣ', 'hangul', '모음', [sampleLine(0.5, 0.16, 0.5, 0.84)]),
];

const ALPHABET = [
  makeItem('en-A', 'A', 'alphabet', '알파벳', [
    sampleLine(0.5, 0.17, 0.22, 0.83),
    sampleLine(0.5, 0.17, 0.78, 0.83),
    sampleLine(0.31, 0.6, 0.69, 0.6),
  ]),
  makeItem('en-B', 'B', 'alphabet', '알파벳', [
    sampleLine(0.28, 0.18, 0.28, 0.82),
    chain(
      sampleLine(0.28, 0.18, 0.54, 0.18),
      sampleArc(0.54, 0.335, 0.19, 0.155, -90, 90),
      sampleLine(0.54, 0.49, 0.28, 0.49)
    ),
    chain(
      sampleLine(0.28, 0.49, 0.56, 0.49),
      sampleArc(0.56, 0.655, 0.21, 0.165, -90, 90),
      sampleLine(0.56, 0.82, 0.28, 0.82)
    ),
  ]),
  makeItem('en-C', 'C', 'alphabet', '알파벳', [sampleArc(0.54, 0.5, 0.29, 0.32, -45, -315)]),
  makeItem('en-D', 'D', 'alphabet', '알파벳', [
    sampleLine(0.28, 0.18, 0.28, 0.82),
    chain(
      sampleLine(0.28, 0.18, 0.46, 0.18),
      sampleArc(0.46, 0.5, 0.31, 0.32, -90, 90),
      sampleLine(0.46, 0.82, 0.28, 0.82)
    ),
  ]),
  makeItem('en-E', 'E', 'alphabet', '알파벳', [
    sampleLine(0.28, 0.18, 0.28, 0.82),
    sampleLine(0.28, 0.18, 0.74, 0.18),
    sampleLine(0.28, 0.5, 0.67, 0.5),
    sampleLine(0.28, 0.82, 0.75, 0.82),
  ]),
  makeItem('en-F', 'F', 'alphabet', '알파벳', [
    sampleLine(0.29, 0.18, 0.29, 0.82),
    sampleLine(0.29, 0.18, 0.75, 0.18),
    sampleLine(0.29, 0.5, 0.67, 0.5),
  ]),
  makeItem('en-G', 'G', 'alphabet', '알파벳', [
    sampleArc(0.52, 0.5, 0.29, 0.32, -40, -355),
    sampleLine(0.52, 0.52, 0.81, 0.52),
  ]),
  makeItem('en-H', 'H', 'alphabet', '알파벳', [
    sampleLine(0.26, 0.18, 0.26, 0.82),
    sampleLine(0.74, 0.18, 0.74, 0.82),
    sampleLine(0.26, 0.5, 0.74, 0.5),
  ]),
  makeItem('en-I', 'I', 'alphabet', '알파벳', [
    sampleLine(0.5, 0.18, 0.5, 0.82),
    sampleLine(0.32, 0.18, 0.68, 0.18),
    sampleLine(0.32, 0.82, 0.68, 0.82),
  ]),
  makeItem('en-J', 'J', 'alphabet', '알파벳', [
    chain(
      sampleLine(0.62, 0.18, 0.62, 0.64),
      sampleArc(0.44, 0.64, 0.18, 0.18, 0, 175)
    ),
    sampleLine(0.36, 0.18, 0.76, 0.18),
  ]),
  makeItem('en-K', 'K', 'alphabet', '알파벳', [
    sampleLine(0.28, 0.18, 0.28, 0.82),
    sampleLine(0.74, 0.18, 0.28, 0.52),
    sampleLine(0.41, 0.43, 0.76, 0.82),
  ]),
  makeItem('en-L', 'L', 'alphabet', '알파벳', [samplePoly([0.29, 0.18], [0.29, 0.82], [0.76, 0.82])]),
  makeItem('en-M', 'M', 'alphabet', '알파벳', [
    sampleLine(0.21, 0.18, 0.21, 0.82),
    sampleLine(0.21, 0.18, 0.5, 0.66),
    sampleLine(0.5, 0.66, 0.79, 0.18),
    sampleLine(0.79, 0.18, 0.79, 0.82),
  ]),
  makeItem('en-N', 'N', 'alphabet', '알파벳', [
    sampleLine(0.25, 0.18, 0.25, 0.82),
    sampleLine(0.25, 0.18, 0.75, 0.82),
    sampleLine(0.75, 0.18, 0.75, 0.82),
  ]),
  makeItem('en-O', 'O', 'alphabet', '알파벳', [sampleArc(0.5, 0.5, 0.29, 0.32, -90, -450)]),
  makeItem('en-P', 'P', 'alphabet', '알파벳', [
    sampleLine(0.29, 0.18, 0.29, 0.82),
    chain(
      sampleLine(0.29, 0.18, 0.54, 0.18),
      sampleArc(0.54, 0.36, 0.21, 0.18, -90, 90),
      sampleLine(0.54, 0.54, 0.29, 0.54)
    ),
  ]),
  makeItem('en-Q', 'Q', 'alphabet', '알파벳', [
    sampleArc(0.5, 0.48, 0.28, 0.3, -90, -450),
    sampleLine(0.56, 0.6, 0.78, 0.83),
  ]),
  makeItem('en-R', 'R', 'alphabet', '알파벳', [
    sampleLine(0.28, 0.18, 0.28, 0.82),
    chain(
      sampleLine(0.28, 0.18, 0.53, 0.18),
      sampleArc(0.53, 0.35, 0.2, 0.17, -90, 90),
      sampleLine(0.53, 0.52, 0.28, 0.52)
    ),
    sampleLine(0.5, 0.52, 0.76, 0.82),
  ]),
  makeItem('en-S', 'S', 'alphabet', '알파벳', [
    chain(
      sampleArc(0.51, 0.34, 0.22, 0.16, -25, -265),
      sampleArc(0.49, 0.66, 0.23, 0.16, -95, 160)
    ),
  ]),
  makeItem('en-T', 'T', 'alphabet', '알파벳', [
    sampleLine(0.2, 0.2, 0.8, 0.2),
    sampleLine(0.5, 0.2, 0.5, 0.82),
  ]),
  makeItem('en-U', 'U', 'alphabet', '알파벳', [
    chain(
      sampleLine(0.26, 0.18, 0.26, 0.58),
      sampleArc(0.5, 0.58, 0.24, 0.24, 180, 0),
      sampleLine(0.74, 0.58, 0.74, 0.18)
    ),
  ]),
  makeItem('en-V', 'V', 'alphabet', '알파벳', [samplePoly([0.23, 0.18], [0.5, 0.82], [0.77, 0.18])]),
  makeItem('en-W', 'W', 'alphabet', '알파벳', [
    samplePoly([0.18, 0.18], [0.34, 0.82], [0.5, 0.34]),
    samplePoly([0.5, 0.34], [0.66, 0.82], [0.82, 0.18]),
  ]),
  makeItem('en-X', 'X', 'alphabet', '알파벳', [
    sampleLine(0.24, 0.18, 0.76, 0.82),
    sampleLine(0.76, 0.18, 0.24, 0.82),
  ]),
  makeItem('en-Y', 'Y', 'alphabet', '알파벳', [
    sampleLine(0.24, 0.18, 0.5, 0.52),
    sampleLine(0.76, 0.18, 0.5, 0.52),
    sampleLine(0.5, 0.52, 0.5, 0.82),
  ]),
  makeItem('en-Z', 'Z', 'alphabet', '알파벳', [
    samplePoly([0.23, 0.2], [0.77, 0.2], [0.23, 0.8], [0.77, 0.8]),
  ]),
];

export const STROKE_DATA = {
  numbers: NUMBERS,
  hangul: HANGUL,
  alphabet: ALPHABET,
};
