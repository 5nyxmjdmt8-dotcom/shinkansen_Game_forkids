/**
 * Realistic Railroad Track & Articulated Top-Down Train Renderer (ES Module)
 * 13 realistic trains: 6 Shinkansen + KTX, SRT, ITX-새마을호 + Seoul Subway 2,3,5,8호선
 */

export const TRAIN_LIST = [
  { id: 'n700s', group: 'shinkansen', groupLabel: '신칸센', shape: 'bullet', name: 'N700S 노조미', shortName: '노조미', badge: '도카이도 신칸센', image: './images/shinkansen_n700s.jpg', bodyTop: '#FFFFFF', bodySide: '#E5EBF3', bodyShade: '#C6D2E0', stripeMain: '#0047AB', stripeSub: '#0066CC', roofStripe: '#DCE4EE', accentGlow: '#2D8CFF', noseLength: 1.02, lineNum: null },
  { id: 'e5', group: 'shinkansen', groupLabel: '신칸센', shape: 'bullet', name: 'E5 하야부사', shortName: '하야부사', badge: '도호쿠 신칸센', image: './images/shinkansen_e5.jpg', bodyTop: '#00A37E', bodySide: '#008A6A', bodyShade: '#00664F', stripeMain: '#E6007E', stripeSub: '#FFFFFF', roofStripe: '#007C60', accentGlow: '#00C997', noseLength: 1.18, lineNum: null },
  { id: 'e6', group: 'shinkansen', groupLabel: '신칸센', shape: 'bullet', name: 'E6 코마치', shortName: '코마치', badge: '아키타 신칸센', image: './images/shinkansen_e6.jpg', bodyTop: '#DC143C', bodySide: '#B91032', bodyShade: '#8E0B26', stripeMain: '#FFFFFF', stripeSub: '#CBD5E1', roofStripe: '#A50E2C', accentGlow: '#FF3B5C', noseLength: 1.15, lineNum: null },
  { id: 'e7', group: 'shinkansen', groupLabel: '신칸센', shape: 'bullet', name: 'E7 카가야키', shortName: '카가야키', badge: '호쿠리쿠 신칸센', image: './images/shinkansen_e7.jpg', bodyTop: '#3B82F6', bodySide: '#F8F5EE', bodyShade: '#DDD6C7', stripeMain: '#B87333', stripeSub: '#1D4ED8', roofStripe: '#2563EB', accentGlow: '#3B82F6', noseLength: 1.05, lineNum: null },
  { id: 'doctorYellow', group: 'shinkansen', groupLabel: '신칸센', shape: 'bullet', name: '닥터 옐로우', shortName: '닥터옐로우', badge: '행복의 노란 기차', image: './images/shinkansen_doctor_yellow.jpg', bodyTop: '#FFE033', bodySide: '#F7C600', bodyShade: '#D9A500', stripeMain: '#0047AB', stripeSub: '#005AD6', roofStripe: '#E8B800', accentGlow: '#FFB700', noseLength: 1.04, lineNum: null },
  { id: 's500', group: 'shinkansen', groupLabel: '신칸센', shape: 'bullet', name: '500계 코다마', shortName: '코다마', badge: '산요 신칸센', image: './images/shinkansen_500.jpg', bodyTop: '#D8E0EA', bodySide: '#B8C4D2', bodyShade: '#8D9CAE', stripeMain: '#1E40AF', stripeSub: '#3B82F6', roofStripe: '#1D4ED8', accentGlow: '#3B82F6', noseLength: 1.22, lineNum: null },

  { id: 'ktx', group: 'korea', groupLabel: '한국 기차', shape: 'bullet', name: 'KTX-산천', shortName: 'KTX', badge: '한국 고속철도', image: './images/train_ktx.jpg', bodyTop: '#F8FAFC', bodySide: '#DCE5F0', bodyShade: '#B6C4D4', stripeMain: '#0054A6', stripeSub: '#38BDF8', roofStripe: '#CBD5E1', accentGlow: '#0070E0', noseLength: 1.0, lineNum: null },
  { id: 'srt', group: 'korea', groupLabel: '한국 기차', shape: 'bullet', name: 'SRT', shortName: 'SRT', badge: '수서고속철도', image: './images/train_srt.jpg', bodyTop: '#FFFFFF', bodySide: '#ECE8EC', bodyShade: '#CFC6D0', stripeMain: '#6A1B4D', stripeSub: '#9B2C6F', roofStripe: '#6A1B4D', accentGlow: '#A83279', noseLength: 1.0, lineNum: null },
  { id: 'saemaeul', group: 'korea', groupLabel: '한국 기차', shape: 'bullet', name: 'ITX-새마을호', shortName: '새마을호', badge: '코레일 특급열차', image: './images/train_saemaeul.svg', bodyTop: '#E11D38', bodySide: '#E2E8F0', bodyShade: '#B8C4D0', stripeMain: '#C8102E', stripeSub: '#1E293B', roofStripe: '#C8102E', accentGlow: '#EF4444', noseLength: 0.94, lineNum: null },

  { id: 'sub2', group: 'subway', groupLabel: '서울 지하철', shape: 'subway', name: '서울 지하철 2호선', shortName: '2호선', badge: '초록색 순환선', image: './images/train_subway_2.svg', bodyTop: '#F4F7FA', bodySide: '#DCE3EC', bodyShade: '#B4C0CE', stripeMain: '#00A84D', stripeSub: '#35D47D', roofStripe: '#CBD5E1', accentGlow: '#00A84D', noseLength: 0.92, lineNum: '2' },
  { id: 'sub3', group: 'subway', groupLabel: '서울 지하철', shape: 'subway', name: '서울 지하철 3호선', shortName: '3호선', badge: '주황색 지하철', image: './images/train_subway_3.svg', bodyTop: '#F4F7FA', bodySide: '#DCE3EC', bodyShade: '#B4C0CE', stripeMain: '#EF7C1C', stripeSub: '#FF9F4D', roofStripe: '#CBD5E1', accentGlow: '#EF7C1C', noseLength: 0.92, lineNum: '3' },
  { id: 'sub5', group: 'subway', groupLabel: '서울 지하철', shape: 'subway', name: '서울 지하철 5호선', shortName: '5호선', badge: '보라색 지하철', image: './images/train_subway_5.svg', bodyTop: '#F4F7FA', bodySide: '#DCE3EC', bodyShade: '#B4C0CE', stripeMain: '#996CAC', stripeSub: '#C096D4', roofStripe: '#CBD5E1', accentGlow: '#996CAC', noseLength: 0.92, lineNum: '5' },
  { id: 'sub8', group: 'subway', groupLabel: '서울 지하철', shape: 'subway', name: '서울 지하철 8호선', shortName: '8호선', badge: '분홍색 지하철', image: './images/train_subway_8.svg', bodyTop: '#F4F7FA', bodySide: '#DCE3EC', bodyShade: '#B4C0CE', stripeMain: '#E6186C', stripeSub: '#FF5599', roofStripe: '#CBD5E1', accentGlow: '#E6186C', noseLength: 0.92, lineNum: '8' },
];

export const TRAIN_MODELS = Object.fromEntries(TRAIN_LIST.map((t) => [t.id, t]));

export function getStrokeTotalLen(pts) {
  if (!pts || pts.length < 2) return 0;
  return pts[pts.length - 1].dist || 0;
}

export function sampleAtDist(pts, dist) {
  if (!pts || pts.length < 2) return { x: 0.5, y: 0.5, angle: 0 };
  const maxD = pts[pts.length - 1].dist;
  const d = Math.max(0, Math.min(maxD, dist));

  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (pts[mid].dist <= d) lo = mid;
    else hi = mid;
  }

  const p0 = pts[lo];
  const p1 = pts[hi];
  const segLen = p1.dist - p0.dist;
  const t = segLen > 1e-6 ? (d - p0.dist) / segLen : 0;
  const x = p0.x + (p1.x - p0.x) * t;
  const y = p0.y + (p1.y - p0.y) * t;

  const backIdx = Math.max(0, lo - 2);
  const fwdIdx = Math.min(pts.length - 1, hi + 2);
  const angle = Math.atan2(pts[fwdIdx].y - pts[backIdx].y, pts[fwdIdx].x - pts[backIdx].x);

  return { x, y, angle };
}

export function drawRailwayTrack(ctx, pts, size, state, progressIdx, trainTheme, timeSec) {
  if (!pts || pts.length < 2) return;
  const scale = size / 600;
  const trackHalfW = 15 * scale;
  const sleeperHalfW = 23 * scale;
  const ballastW = 54 * scale;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const px = pts[i].x * size;
    const py = pts[i].y * size;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle =
    state === 'done'
      ? 'rgba(182, 206, 224, 0.55)'
      : state === 'active'
        ? 'rgba(205, 198, 186, 0.65)'
        : 'rgba(198, 205, 212, 0.40)';
  ctx.lineWidth = ballastW;
  ctx.stroke();

  ctx.strokeStyle = state === 'done' ? 'rgba(98, 145, 194, 0.25)' : 'rgba(128, 122, 112, 0.22)';
  ctx.lineWidth = ballastW * 0.68;
  ctx.stroke();

  const totalLen = getStrokeTotalLen(pts);
  const numSleepers = Math.max(3, Math.floor(totalLen / 0.032));

  for (let i = 0; i <= numSleepers; i++) {
    const d = (i / numSleepers) * totalLen;
    const s = sampleAtDist(pts, d);
    const isTraced =
      state === 'done' ||
      (state === 'active' && d <= (pts[progressIdx] ? pts[progressIdx].dist : 0));

    const nx = -Math.sin(s.angle);
    const ny = Math.cos(s.angle);
    const cx = s.x * size;
    const cy = s.y * size;

    ctx.beginPath();
    ctx.moveTo(cx - nx * sleeperHalfW, cy - ny * sleeperHalfW);
    ctx.lineTo(cx + nx * sleeperHalfW, cy + ny * sleeperHalfW);
    ctx.lineCap = 'butt';
    ctx.lineWidth = 6.2 * scale;
    ctx.strokeStyle = isTraced
      ? '#7E5A3B'
      : state === 'active'
        ? '#9E7B5B'
        : 'rgba(145, 142, 138, 0.55)';
    ctx.stroke();

    ctx.lineWidth = 2.0 * scale;
    ctx.strokeStyle = isTraced
      ? '#A87D56'
      : state === 'active'
        ? '#BA9674'
        : 'rgba(185, 182, 178, 0.35)';
    ctx.stroke();
  }

  function drawDualRails(startI, endI, railColor, highlightColor, glowColor) {
    if (endI <= startI) return;
    const leftPts = [];
    const rightPts = [];

    for (let i = startI; i <= endI; i++) {
      const pPrev = pts[Math.max(0, i - 1)];
      const pNext = pts[Math.min(pts.length - 1, i + 1)];
      const ang = Math.atan2(pNext.y - pPrev.y, pNext.x - pPrev.x);
      const nx = -Math.sin(ang);
      const ny = Math.cos(ang);
      const px = pts[i].x * size;
      const py = pts[i].y * size;
      leftPts.push({ x: px + nx * trackHalfW, y: py + ny * trackHalfW });
      rightPts.push({ x: px - nx * trackHalfW, y: py - ny * trackHalfW });
    }

    for (const rail of [leftPts, rightPts]) {
      ctx.beginPath();
      for (let i = 0; i < rail.length; i++) {
        if (i === 0) ctx.moveTo(rail[i].x, rail[i].y);
        else ctx.lineTo(rail[i].x, rail[i].y);
      }
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (glowColor) {
        ctx.save();
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 12 * scale;
        ctx.strokeStyle = railColor;
        ctx.lineWidth = 6.2 * scale;
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.strokeStyle = railColor;
        ctx.lineWidth = 5.4 * scale;
        ctx.stroke();
      }

      ctx.strokeStyle = highlightColor;
      ctx.lineWidth = 2.0 * scale;
      ctx.stroke();
    }
  }

  if (state === 'done') {
    drawDualRails(0, pts.length - 1, trainTheme.stripeMain, '#EAF6FF', trainTheme.accentGlow);
  } else if (state === 'active') {
    drawDualRails(0, pts.length - 1, '#6E7C8A', '#D5E0EB', null);
    if (progressIdx > 1) {
      drawDualRails(0, progressIdx, trainTheme.stripeMain, '#FFFFFF', trainTheme.accentGlow);
    }

    const startDist = pts[progressIdx] ? pts[progressIdx].dist : 0;
    const stepDist = 0.11;
    const phase = ((timeSec || 0) * 0.18) % stepDist;
    for (let d = startDist + 0.04 + phase; d < totalLen - 0.03; d += stepDist) {
      const s = sampleAtDist(pts, d);
      ctx.save();
      ctx.translate(s.x * size, s.y * size);
      ctx.rotate(s.angle);
      ctx.beginPath();
      const aw = 7.5 * scale;
      ctx.moveTo(-aw * 0.6, -aw * 0.8);
      ctx.lineTo(aw * 0.75, 0);
      ctx.lineTo(-aw * 0.6, aw * 0.8);
      ctx.strokeStyle = 'rgba(255, 145, 0, 0.92)';
      ctx.lineWidth = 3.6 * scale;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
    }
  } else {
    drawDualRails(0, pts.length - 1, 'rgba(130, 145, 160, 0.55)', 'rgba(225, 234, 242, 0.6)', null);
  }

  if (state === 'active') {
    const endPt = { x: pts[pts.length - 1].x * size, y: pts[pts.length - 1].y * size };
    const pulse = 1 + Math.sin((timeSec || 0) * 5) * 0.08;
    ctx.save();
    ctx.translate(endPt.x, endPt.y);
    ctx.scale(pulse, pulse);
    ctx.beginPath();
    ctx.arc(0, 0, 13 * scale, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 3.5 * scale;
    ctx.strokeStyle = '#FF5252';
    ctx.stroke();

    ctx.fillStyle = '#FFB300';
    ctx.font = `bold ${Math.round(14 * scale)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', 0, 1 * scale);
    ctx.restore();
  }

  ctx.restore();
}

export function drawStrokeBadge(ctx, pt, size, strokeNum, state, timeSec) {
  const scale = size / 600;
  ctx.save();
  ctx.translate(pt.x * size, pt.y * size);

  if (state === 'active') {
    const wave = ((timeSec || 0) * 1.4) % 1;
    ctx.beginPath();
    ctx.arc(0, 0, (22 + wave * 20) * scale, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 136, 0, ${(1 - wave) * 0.65})`;
    ctx.lineWidth = 4 * scale;
    ctx.stroke();
  }

  const r = (state === 'active' ? 20 : 14) * scale;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle =
    state === 'done'
      ? '#2ECC71'
      : state === 'active'
        ? '#FF7A00'
        : 'rgba(130, 146, 165, 0.72)';
  ctx.shadowColor = 'rgba(0,0,0,0.2)';
  ctx.shadowBlur = 6 * scale;
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.lineWidth = 3 * scale;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 ${Math.round((state === 'active' ? 18 : 13) * scale)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state === 'done' ? '✓' : String(strokeNum), 0, 1 * scale);
  ctx.restore();
}

function drawPantograph(ctx, scale, halfW) {
  ctx.fillStyle = '#738290';
  ctx.fillRect(-10 * scale, -halfW * 0.42, 20 * scale, halfW * 0.84);
  ctx.strokeStyle = '#334150';
  ctx.lineWidth = 2.0 * scale;
  ctx.beginPath();
  ctx.moveTo(-6 * scale, -halfW * 0.52);
  ctx.lineTo(-6 * scale, halfW * 0.52);
  ctx.moveTo(-6 * scale, 0);
  ctx.lineTo(8 * scale, 0);
  ctx.moveTo(8 * scale, -halfW * 0.62);
  ctx.lineTo(8 * scale, halfW * 0.62);
  ctx.stroke();
  ctx.strokeStyle = '#E67E22';
  ctx.lineWidth = 2.6 * scale;
  ctx.beginPath();
  ctx.moveTo(8 * scale, -halfW * 0.54);
  ctx.lineTo(8 * scale, halfW * 0.54);
  ctx.stroke();
}

function traceCarHull(ctx, halfL, halfW, carType, isSubway) {
  ctx.beginPath();
  if (isSubway) {
    const rFront = carType === 'lead' ? 7 : 3;
    const rBack = carType === 'tail' ? 7 : 3;
    ctx.moveTo(-halfL + rBack, -halfW);
    ctx.lineTo(halfL - rFront, -halfW);
    ctx.quadraticCurveTo(halfL, -halfW, halfL, -halfW + rFront);
    ctx.lineTo(halfL, halfW - rFront);
    ctx.quadraticCurveTo(halfL, halfW, halfL - rFront, halfW);
    ctx.lineTo(-halfL + rBack, halfW);
    ctx.quadraticCurveTo(-halfL, halfW, -halfL, halfW - rBack);
    ctx.lineTo(-halfL, -halfW + rBack);
    ctx.quadraticCurveTo(-halfL, -halfW, -halfL + rBack, -halfW);
    ctx.closePath();
    return;
  }
  if (carType === 'lead') {
    ctx.moveTo(-halfL, -halfW);
    ctx.lineTo(halfL * 0.22, -halfW);
    ctx.bezierCurveTo(halfL * 0.72, -halfW, halfL * 1.02, -halfW * 0.46, halfL * 1.02, 0);
    ctx.bezierCurveTo(halfL * 1.02, halfW * 0.46, halfL * 0.72, halfW, halfL * 0.22, halfW);
    ctx.lineTo(-halfL, halfW);
    ctx.closePath();
  } else if (carType === 'tail') {
    ctx.moveTo(halfL, -halfW);
    ctx.lineTo(-halfL * 0.22, -halfW);
    ctx.bezierCurveTo(-halfL * 0.72, -halfW, -halfL * 1.02, -halfW * 0.46, -halfL * 1.02, 0);
    ctx.bezierCurveTo(-halfL * 1.02, halfW * 0.46, -halfL * 0.72, halfW, -halfL * 0.22, halfW);
    ctx.lineTo(halfL, halfW);
    ctx.closePath();
  } else {
    const r = 3;
    ctx.moveTo(-halfL + r, -halfW);
    ctx.lineTo(halfL - r, -halfW);
    ctx.quadraticCurveTo(halfL, -halfW, halfL, -halfW + r);
    ctx.lineTo(halfL, halfW - r);
    ctx.quadraticCurveTo(halfL, halfW, halfL - r, halfW);
    ctx.lineTo(-halfL + r, halfW);
    ctx.quadraticCurveTo(-halfL, halfW, -halfL, halfW - r);
    ctx.lineTo(-halfL, -halfW + r);
    ctx.quadraticCurveTo(-halfL, -halfW, -halfL + r, -halfW);
    ctx.closePath();
  }
}

function drawTrainCar(ctx, x, y, angle, scale, theme, carType, headlightsOn) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  const isSubway = theme.shape === 'subway';
  const w = (isSubway ? 33 : 31) * scale;
  const halfW = w * 0.5;
  const baseLen = carType === 'lead' ? (isSubway ? 60 : 66 * theme.noseLength) * scale : 56 * scale;
  const halfL = baseLen * 0.5;

  ctx.save();
  ctx.translate(2 * scale, 4 * scale);
  traceCarHull(ctx, halfL, halfW, carType, isSubway);
  ctx.fillStyle = 'rgba(15, 28, 46, 0.30)';
  ctx.fill();
  ctx.restore();

  if (carType === 'lead' && headlightsOn) {
    ctx.save();
    const grad = ctx.createLinearGradient(halfL * 0.65, 0, halfL + 68 * scale, 0);
    grad.addColorStop(0, 'rgba(255, 252, 220, 0.68)');
    grad.addColorStop(0.5, 'rgba(215, 240, 255, 0.25)');
    grad.addColorStop(1, 'rgba(215, 240, 255, 0)');
    ctx.beginPath();
    ctx.moveTo(halfL * 0.75, -halfW * 0.52);
    ctx.lineTo(halfL + 68 * scale, -halfW * 1.65);
    ctx.lineTo(halfL + 68 * scale, halfW * 1.65);
    ctx.lineTo(halfL * 0.75, halfW * 0.52);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }

  const bodyGrad = ctx.createLinearGradient(0, -halfW, 0, halfW);
  bodyGrad.addColorStop(0.0, theme.bodyShade);
  bodyGrad.addColorStop(0.18, theme.bodySide);
  bodyGrad.addColorStop(0.45, theme.bodyTop);
  bodyGrad.addColorStop(0.55, '#FFFFFF');
  bodyGrad.addColorStop(0.76, theme.bodySide);
  bodyGrad.addColorStop(1.0, theme.bodyShade);

  traceCarHull(ctx, halfL, halfW, carType, isSubway);
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  ctx.save();
  ctx.clip();

  if (isSubway) {
    ctx.fillStyle = theme.stripeMain;
    ctx.fillRect(-halfL, -halfW, baseLen, 5.2 * scale);
    ctx.fillRect(-halfL, halfW - 5.2 * scale, baseLen, 5.2 * scale);

    ctx.fillStyle = '#B8C4D2';
    ctx.fillRect(-halfL * 0.55, -halfW * 0.44, baseLen * 0.36, halfW * 0.88);
    ctx.strokeStyle = '#7E8D9E';
    ctx.lineWidth = 1.2 * scale;
    ctx.strokeRect(-halfL * 0.55, -halfW * 0.44, baseLen * 0.36, halfW * 0.88);

    if (carType === 'lead') {
      ctx.fillStyle = theme.stripeMain;
      ctx.fillRect(halfL * 0.62, -halfW, halfL * 0.4, w);
      ctx.fillStyle = '#142334';
      ctx.fillRect(halfL * 0.52, -halfW * 0.72, halfL * 0.28, halfW * 1.44);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(halfL * 0.88, -halfW * 0.62, 4 * scale, 4.5 * scale);
      ctx.fillRect(halfL * 0.88, halfW * 0.62 - 4.5 * scale, 4 * scale, 4.5 * scale);

      if (theme.lineNum) {
        ctx.save();
        ctx.translate(-halfL * 0.05, 0);
        ctx.rotate(-angle);
        ctx.beginPath();
        ctx.arc(0, 0, 9.5 * scale, 0, Math.PI * 2);
        ctx.fillStyle = theme.stripeMain;
        ctx.fill();
        ctx.lineWidth = 1.8 * scale;
        ctx.strokeStyle = '#FFFFFF';
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${Math.round(12 * scale)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(theme.lineNum, 0, 0.5 * scale);
        ctx.restore();
      }
    } else if (carType === 'middle') {
      drawPantograph(ctx, scale, halfW);
    } else if (carType === 'tail') {
      ctx.fillStyle = theme.stripeMain;
      ctx.fillRect(-halfL, -halfW, halfL * 0.35, w);
      ctx.fillStyle = '#FF3B30';
      ctx.fillRect(-halfL + 1 * scale, -halfW * 0.6, 3.5 * scale, 4 * scale);
      ctx.fillRect(-halfL + 1 * scale, halfW * 0.6 - 4 * scale, 3.5 * scale, 4 * scale);
    }
  } else {
    const stripeEnd = carType === 'lead' ? halfL * 0.58 : carType === 'tail' ? halfL * 0.55 : halfL;
    ctx.fillStyle = theme.stripeMain;
    ctx.fillRect(-halfL, -halfW, stripeEnd + halfL, 4.6 * scale);
    ctx.fillRect(-halfL, halfW - 4.6 * scale, stripeEnd + halfL, 4.6 * scale);

    ctx.fillStyle = theme.stripeSub;
    ctx.fillRect(-halfL, -halfW + 5.2 * scale, stripeEnd + halfL, 1.8 * scale);
    ctx.fillRect(-halfL, halfW - 7.0 * scale, stripeEnd + halfL, 1.8 * scale);

    ctx.fillStyle = theme.roofStripe;
    const roofEnd = carType === 'lead' ? halfL * 0.08 : halfL - 4 * scale;
    ctx.fillRect(-halfL + 4 * scale, -halfW * 0.36, roofEnd - (-halfL + 4 * scale), halfW * 0.72);

    ctx.fillStyle = 'rgba(20, 38, 56, 0.75)';
    const winEnd = carType === 'lead' ? 0 : halfL - 7 * scale;
    for (let wx = -halfL + 7 * scale; wx < winEnd - 4 * scale; wx += 8.2 * scale) {
      ctx.fillRect(wx, -halfW + 1.2 * scale, 5.0 * scale, 2.2 * scale);
      ctx.fillRect(wx, halfW - 3.4 * scale, 5.0 * scale, 2.2 * scale);
    }

    if (carType === 'lead') {
      ctx.beginPath();
      ctx.moveTo(halfL * 0.15, -halfW * 0.44);
      ctx.quadraticCurveTo(halfL * 0.72, -halfW * 0.36, halfL * 0.96, 0);
      ctx.quadraticCurveTo(halfL * 0.72, halfW * 0.36, halfL * 0.15, halfW * 0.44);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(halfL * 0.14, -halfW * 0.56);
      ctx.quadraticCurveTo(halfL * 0.45, -halfW * 0.48, halfL * 0.5, 0);
      ctx.quadraticCurveTo(halfL * 0.45, halfW * 0.48, halfL * 0.14, halfW * 0.56);
      ctx.quadraticCurveTo(halfL * 0.24, 0, halfL * 0.14, -halfW * 0.56);
      ctx.closePath();
      const glassGrad = ctx.createLinearGradient(halfL * 0.14, -halfW * 0.5, halfL * 0.5, halfW * 0.5);
      glassGrad.addColorStop(0, '#0D1B2A');
      glassGrad.addColorStop(0.45, '#294866');
      glassGrad.addColorStop(0.55, '#6B9AC4');
      glassGrad.addColorStop(1, '#0D1B2A');
      ctx.fillStyle = glassGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(halfL * 0.78, 0, halfW * 0.48, -0.75, 0.75);
      ctx.strokeStyle = 'rgba(70, 88, 105, 0.45)';
      ctx.lineWidth = 1.2 * scale;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = '#B8EAFF';
      ctx.shadowBlur = 7 * scale;
      ctx.beginPath();
      ctx.ellipse(halfL * 0.64, -halfW * 0.44, 3.6 * scale, 1.8 * scale, -0.25, 0, Math.PI * 2);
      ctx.ellipse(halfL * 0.64, halfW * 0.44, 3.6 * scale, 1.8 * scale, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    } else if (carType === 'middle') {
      drawPantograph(ctx, scale, halfW);
    } else if (carType === 'tail') {
      ctx.beginPath();
      ctx.moveTo(-halfL * 0.14, -halfW * 0.54);
      ctx.quadraticCurveTo(-halfL * 0.45, -halfW * 0.45, -halfL * 0.48, 0);
      ctx.quadraticCurveTo(-halfL * 0.45, halfW * 0.45, -halfL * 0.14, halfW * 0.54);
      ctx.closePath();
      ctx.fillStyle = '#1B2D40';
      ctx.fill();

      ctx.fillStyle = '#FF3B30';
      ctx.shadowColor = '#FF3B30';
      ctx.shadowBlur = 6 * scale;
      ctx.beginPath();
      ctx.ellipse(-halfL * 0.64, -halfW * 0.42, 3.0 * scale, 1.7 * scale, 0.2, 0, Math.PI * 2);
      ctx.ellipse(-halfL * 0.64, halfW * 0.42, 3.0 * scale, 1.7 * scale, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  ctx.restore();
  traceCarHull(ctx, halfL, halfW, carType, isSubway);
  ctx.strokeStyle = 'rgba(40, 58, 78, 0.55)';
  ctx.lineWidth = 1.4 * scale;
  ctx.stroke();
  ctx.restore();
}

export function drawArticulatedTrain(ctx, pts, size, headDist, trainId) {
  const theme = TRAIN_MODELS[trainId] || TRAIN_MODELS.n700s;
  const scale = size / 600;
  const totalLen = getStrokeTotalLen(pts);
  const carGap = 0.098;
  const cars = [
    { type: 'tail', offset: carGap * 2 },
    { type: 'middle', offset: carGap * 1 },
    { type: 'lead', offset: 0 },
  ];

  for (let i = 0; i < cars.length - 1; i++) {
    const d1 = headDist - cars[i].offset;
    const d2 = headDist - cars[i + 1].offset;
    if (d1 < -0.02 || d2 > totalLen + 0.02) continue;
    const p1 = sampleAtDist(pts, Math.max(0, Math.min(totalLen, d1)));
    const p2 = sampleAtDist(pts, Math.max(0, Math.min(totalLen, d2)));
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p1.x * size, p1.y * size);
    ctx.lineTo(p2.x * size, p2.y * size);
    ctx.strokeStyle = '#2B3642';
    ctx.lineWidth = 22 * scale;
    ctx.stroke();
    ctx.restore();
  }

  for (const car of cars) {
    const d = headDist - car.offset;
    if (d < -0.04 || d > totalLen + 0.04) continue;
    const s = sampleAtDist(pts, Math.max(0, Math.min(totalLen, d)));
    drawTrainCar(ctx, s.x * size, s.y * size, s.angle, scale * 0.96, theme, car.type, car.type === 'lead');
  }
}

export function drawTracingLeadTrain(ctx, pts, size, progressIdx, trainId) {
  const theme = TRAIN_MODELS[trainId] || TRAIN_MODELS.n700s;
  const scale = size / 600;
  const pt = pts[Math.min(pts.length - 1, Math.max(0, progressIdx))];
  const s = sampleAtDist(pts, pt.dist);
  drawTrainCar(ctx, s.x * size, s.y * size, s.angle, scale * 0.88, theme, 'lead', true);
}
