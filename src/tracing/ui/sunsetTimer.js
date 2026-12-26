/**
 * Sunset Mountain Tunnel Sleep Timer, Visual Pie-Clock + Animated Sand Hourglass & Pitch-Black Lock
 */

export class SunsetTimer {
  constructor(audioManager, getThemeFn, onBeforeSleepFn) {
    this.audio = audioManager;
    this.getTheme = getThemeFn;
    this.onBeforeSleep = onBeforeSleepFn || (() => {});

    this.remainingSec = 0;
    this.totalSec = 0;
    this.tickInterval = null;
    this.isEnding = false;
    this.isBlackout = false;
    this.rafId = null;
    this.parentHoldTimer = null;

    this.overlay = document.getElementById('sunsetOverlay');
    this.canvas = document.getElementById('sunsetCanvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.farewellCaption = document.getElementById('sunsetCaption');
    this.blackoutLock = document.getElementById('blackoutLock');
    this.timerBadge = document.getElementById('timerBadge');
    this.btnTimer = document.getElementById('btnTimer');

    this.visualBar = document.getElementById('visualTimerBar');
    this.vtClockSlice = document.getElementById('vtClockSlice');
    this.vtClockHand = document.getElementById('vtClockHand');
    this.hgTopSand = document.getElementById('hgTopSand');
    this.hgBotSand = document.getElementById('hgBotSand');
    this.hgStream = document.getElementById('hgStream');
    this.vtStatusText = document.getElementById('vtStatusText');
    this.vtTimeDigits = document.getElementById('vtTimeDigits');
    this.vtProgressFill = document.getElementById('vtProgressFill');

    this._bindBlackoutEvents();
  }

  formatTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  startMinutes(minutes) {
    this.stopTimer();
    if (!minutes || minutes <= 0) {
      this._updateBadge();
      return;
    }
    this.totalSec = Math.round(minutes * 60);
    this.remainingSec = this.totalSec;
    this._updateBadge();

    this.tickInterval = setInterval(() => {
      this.remainingSec--;
      this._updateBadge();
      if (this.remainingSec <= 0) {
        this.stopTimer();
        this.triggerSunsetEnding();
      }
    }, 1000);
  }

  stopTimer() {
    if (this.tickInterval) {
      clearInterval(this.tickInterval);
      this.tickInterval = null;
    }
    this.remainingSec = 0;
    this.totalSec = 0;
    this._updateBadge();
  }

  _updateBadge() {
    if (this.timerBadge && this.btnTimer) {
      if (this.remainingSec > 0) {
        this.timerBadge.textContent = this.formatTime(this.remainingSec);
        this.btnTimer.classList.add('timer-active');
      } else {
        this.timerBadge.textContent = '타이머';
        this.btnTimer.classList.remove('timer-active');
      }
    }
    this._updateVisualClockAndHourglass();
  }

  _updateVisualClockAndHourglass() {
    if (!this.visualBar) return;
    const wasHidden = this.visualBar.classList.contains('hidden');
    if (this.remainingSec <= 0 || this.totalSec <= 0) {
      this.visualBar.classList.add('hidden');
      if (!wasHidden) window.dispatchEvent(new Event('resize'));
      return;
    }

    this.visualBar.classList.remove('hidden');
    if (wasHidden) window.dispatchEvent(new Event('resize'));

    const frac = Math.max(0, Math.min(1, this.remainingSec / this.totalSec));
    const isUrgent = frac <= 0.2 || this.remainingSec <= 25;
    const isWarn = !isUrgent && frac <= 0.45;
    this.visualBar.classList.toggle('urgent', isUrgent);
    this.visualBar.classList.toggle('warn', isWarn);

    const sandColor = isUrgent ? '#EA580C' : isWarn ? '#F59E0B' : '#22B573';

    if (this.vtClockSlice && this.vtClockHand) {
      const cx = 32;
      const cy = 32;
      const r = 26.5;
      const angleDeg = frac * 360;
      const rad = ((angleDeg - 90) * Math.PI) / 180;
      const endX = cx + r * Math.cos(rad);
      const endY = cy + r * Math.sin(rad);

      if (frac >= 0.999) {
        this.vtClockSlice.setAttribute('d', 'M32,5.5 A26.5,26.5 0 1,1 31.99,5.5 Z');
      } else if (frac <= 0.001) {
        this.vtClockSlice.setAttribute('d', '');
      } else {
        const largeArc = angleDeg > 180 ? 1 : 0;
        this.vtClockSlice.setAttribute(
          'd',
          `M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${largeArc},1 ${endX.toFixed(2)},${endY.toFixed(2)} Z`
        );
      }
      this.vtClockSlice.setAttribute('fill', sandColor);

      const handLen = 21;
      this.vtClockHand.setAttribute('x2', (cx + handLen * Math.cos(rad)).toFixed(2));
      this.vtClockHand.setAttribute('y2', (cy + handLen * Math.sin(rad)).toFixed(2));
    }

    if (this.hgTopSand && this.hgBotSand && this.hgStream) {
      const topH = Math.max(0, 24 * frac);
      this.hgTopSand.setAttribute('y', (34 - topH).toFixed(2));
      this.hgTopSand.setAttribute('height', topH.toFixed(2));
      this.hgTopSand.setAttribute('fill', sandColor);

      const botH = Math.max(0, 24 * (1 - frac));
      this.hgBotSand.setAttribute('y', (58 - botH).toFixed(2));
      this.hgBotSand.setAttribute('height', botH.toFixed(2));
      this.hgBotSand.setAttribute('fill', sandColor);

      this.hgStream.setAttribute('stroke', sandColor);
      this.hgStream.style.opacity = frac > 0.01 ? '1' : '0';
    }

    if (this.vtTimeDigits) this.vtTimeDigits.textContent = this.formatTime(this.remainingSec);
    if (this.vtProgressFill) this.vtProgressFill.style.width = `${(frac * 100).toFixed(1)}%`;
    if (this.vtStatusText) {
      this.vtStatusText.textContent = isUrgent
        ? '🌅 이제 곧 기차가 터널로 자러 갈 시간이에요!'
        : isWarn
          ? '⏳ 모래가 반 넘게 내려왔어요!'
          : '⏳ 기차 놀이 남은 시간';
    }
  }

  _makeTransparentCutout(img) {
    try {
      const natW = img.naturalWidth || 960;
      const natH = img.naturalHeight || 540;
      const w = Math.min(natW, 760);
      const h = Math.round(w * (natH / natW));
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      octx.drawImage(img, 0, 0, w, h);
      const imgData = octx.getImageData(0, 0, w, h);
      const d = imgData.data;

      const alreadyTransparent = d[3] < 20 && d[(w - 1) * 4 + 3] < 20;

      if (!alreadyTransparent) {
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let qHead = 0;
        let qTail = 0;

        const isStudioBg = (idx4, y) => {
          const r = d[idx4];
          const g = d[idx4 + 1];
          const b = d[idx4 + 2];
          const mn = r < g ? (r < b ? r : b) : g < b ? g : b;
          const mx = r > g ? (r > b ? r : b) : g > b ? g : b;
          const sat = mx - mn;
          if (y > h * 0.72) return mn > 165 && sat < 20;
          return mn > 228 && sat < 18;
        };

        const enqueue = (x, y) => {
          const p = y * w + x;
          if (visited[p] || !isStudioBg(p * 4, y)) return;
          visited[p] = 1;
          queue[qTail++] = p;
        };

        for (let x = 0; x < w; x++) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        while (qHead < qTail) {
          const p = queue[qHead++];
          d[p * 4 + 3] = 0;
          const x = p % w;
          const y = (p - x) / w;
          if (x > 0) enqueue(x - 1, y);
          if (x < w - 1) enqueue(x + 1, y);
          if (y > 0) enqueue(x, y - 1);
          if (y < h - 1) enqueue(x, y + 1);
        }

        for (let pass = 0; pass < 2; pass++) {
          const toFade = [];
          for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
              const p = y * w + x;
              const i4 = p * 4;
              if (d[i4 + 3] === 0) continue;
              const touchesClear =
                d[(p - 1) * 4 + 3] === 0 ||
                d[(p + 1) * 4 + 3] === 0 ||
                d[(p - w) * 4 + 3] === 0 ||
                d[(p + w) * 4 + 3] === 0;
              if (touchesClear) {
                const lum = (d[i4] + d[i4 + 1] + d[i4 + 2]) / 3;
                const mn = Math.min(d[i4], d[i4 + 1], d[i4 + 2]);
                const mx = Math.max(d[i4], d[i4 + 1], d[i4 + 2]);
                if (lum > 205 && mx - mn < 24) toFade.push(i4);
              }
            }
          }
          for (const i4 of toFade) d[i4 + 3] = pass === 0 ? 0 : 90;
        }
        octx.putImageData(imgData, 0, 0);
      }

      let minX = w, minY = h, maxX = 0, maxY = 0;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (d[(y * w + x) * 4 + 3] > 35) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX > minX + 20 && maxY > minY + 10) {
        const cw = maxX - minX + 1;
        const ch = maxY - minY + 1;
        const cropped = document.createElement('canvas');
        cropped.width = cw;
        cropped.height = ch;
        cropped.getContext('2d').drawImage(off, minX, minY, cw, ch, 0, 0, cw, ch);
        return cropped;
      }
      return off;
    } catch (_) {
      return img;
    }
  }

  triggerSunsetEnding() {
    if (this.isEnding || this.isBlackout) return;
    this.isEnding = true;
    this.onBeforeSleep();
    this.audio.cancelSpeech();

    const theme = this.getTheme();
    const trainImg = new Image();
    let cutoutCanvas = null;
    const buildCutout = () => {
      if (!cutoutCanvas && trainImg.complete && trainImg.naturalWidth > 0) {
        cutoutCanvas = this._makeTransparentCutout(trainImg);
      }
    };
    trainImg.onload = buildCutout;
    trainImg.src = theme.image;
    buildCutout();

    this.overlay.classList.remove('hidden');
    this.blackoutLock.classList.add('hidden');
    this.farewellCaption.style.opacity = '0';

    this.audio.playGentleLullabyChime();
    setTimeout(() => {
      if (!this.isEnding) return;
      this.audio.playClip('farewell', 'ko', undefined, 'custom_farewell');
    }, 450);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    this.canvas.width = Math.round(W * dpr);
    this.canvas.height = Math.round(H * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const durationMs = 7600;
    const startTs = performance.now();
    const stars = Array.from({ length: 48 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H * 0.52,
      r: 1 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
    }));

    const animate = (now) => {
      if (!this.isEnding) return;
      const p = Math.min(1, (now - startTs) / durationMs);
      this._drawSunsetFrame(W, H, p, cutoutCanvas || trainImg, theme, stars, now / 1000);

      if (p < 0.12) this.farewellCaption.style.opacity = String(p / 0.12);
      else if (p < 0.72) this.farewellCaption.style.opacity = '1';
      else this.farewellCaption.style.opacity = String(Math.max(0, 1 - (p - 0.72) / 0.18));

      if (p < 1) this.rafId = requestAnimationFrame(animate);
      else this._enterBlackoutLock();
    };
    this.rafId = requestAnimationFrame(animate);
  }

  _lerpColor(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    return `rgb(${Math.round(c1[0] + (c2[0] - c1[0]) * k)},${Math.round(c1[1] + (c2[1] - c1[1]) * k)},${Math.round(c1[2] + (c2[2] - c1[2]) * k)})`;
  }

  _drawSunsetFrame(W, H, p, trainImg, theme, stars, timeSec) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, W, H);

    const duskT = Math.min(1, p * 1.15);
    const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.74);
    skyGrad.addColorStop(0, this._lerpColor([64, 52, 118], [8, 10, 24], duskT));
    skyGrad.addColorStop(0.54, this._lerpColor([232, 104, 96], [36, 22, 54], duskT));
    skyGrad.addColorStop(1, this._lerpColor([255, 186, 104], [72, 34, 48], duskT));
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    const starAlpha = p < 0.25 ? p * 2.2 : p < 0.75 ? 0.65 : Math.max(0, 0.65 * (1 - (p - 0.75) / 0.2));
    if (starAlpha > 0.01) {
      for (const s of stars) {
        const tw = 0.55 + 0.45 * Math.sin(timeSec * 3 + s.phase);
        ctx.fillStyle = `rgba(255, 248, 225, ${(starAlpha * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const sunX = W * 0.68;
    const sunY = H * (0.42 + p * 0.26);
    const sunR = Math.min(W, H) * 0.11;
    const halo = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 2.6);
    halo.addColorStop(0, 'rgba(255, 220, 130, 0.85)');
    halo.addColorStop(0.45, 'rgba(255, 136, 76, 0.35)');
    halo.addColorStop(1, 'rgba(255, 100, 70, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 2.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFE4A3';
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = this._lerpColor([118, 68, 102], [22, 16, 36], duskT);
    ctx.beginPath();
    ctx.moveTo(0, H * 0.72);
    ctx.quadraticCurveTo(W * 0.18, H * 0.44, W * 0.38, H * 0.66);
    ctx.quadraticCurveTo(W * 0.56, H * 0.48, W * 0.76, H * 0.62);
    ctx.lineTo(W, H * 0.56);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    const trackY = H * 0.73;
    const tunnelX = W * 0.74;
    const tunnelW = Math.min(W * 0.16, 175);
    const tunnelH = Math.min(H * 0.24, 185);

    ctx.fillStyle = '#333C4D';
    ctx.fillRect(0, trackY, tunnelX + 20, 22);
    ctx.fillStyle = '#242B38';
    for (let px = W * 0.08; px < tunnelX - 20; px += W * 0.16) {
      ctx.fillRect(px, trackY + 20, 26, H - trackY);
    }
    ctx.fillStyle = '#8FA4BC';
    ctx.fillRect(0, trackY - 3, tunnelX + 18, 4);

    ctx.fillStyle = this._lerpColor([46, 40, 66], [10, 10, 18], duskT);
    ctx.beginPath();
    ctx.moveTo(tunnelX - tunnelW * 0.55, H);
    ctx.quadraticCurveTo(tunnelX - tunnelW * 0.1, trackY - tunnelH * 1.45, W * 0.9, trackY - tunnelH * 1.65);
    ctx.lineTo(W, trackY - tunnelH * 1.4);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#05060A';
    ctx.beginPath();
    ctx.moveTo(tunnelX - 18, trackY + 8);
    ctx.lineTo(tunnelX - 18, trackY - tunnelH * 0.48);
    ctx.arc(tunnelX + tunnelW * 0.24, trackY - tunnelH * 0.48, tunnelW * 0.42, Math.PI, 0, false);
    ctx.lineTo(tunnelX + tunnelW * 0.66, trackY + 8);
    ctx.closePath();
    ctx.fill();

    const aspect =
      trainImg && (trainImg.width || trainImg.naturalWidth)
        ? (trainImg.width || trainImg.naturalWidth) / Math.max(1, trainImg.height || trainImg.naturalHeight)
        : 2.6;
    const trainH = Math.min(H * 0.145, 118);
    const trainW = Math.min(W * 0.44, trainH * aspect);
    const moveT = Math.min(1, p / 0.8);
    const trainX = -trainW * 0.35 + moveT * (tunnelX + trainW * 0.52);
    const trainY = trackY - trainH + 2;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, tunnelX + tunnelW * 0.14, H);
    ctx.clip();

    const hlX = trainX + trainW * 0.92;
    const hlY = trainY + trainH * 0.62;
    const beam = ctx.createLinearGradient(hlX, hlY, hlX + 190, hlY);
    beam.addColorStop(0, 'rgba(255, 244, 196, 0.78)');
    beam.addColorStop(1, 'rgba(255, 232, 160, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(hlX, hlY - 10);
    ctx.lineTo(hlX + 190, hlY - 46);
    ctx.lineTo(hlX + 190, hlY + 32);
    ctx.lineTo(hlX, hlY + 12);
    ctx.closePath();
    ctx.fill();

    if (trainImg && (trainImg.tagName === 'CANVAS' || (trainImg.complete && trainImg.naturalWidth > 0))) {
      ctx.save();
      ctx.filter = `brightness(${(0.97 - duskT * 0.25).toFixed(2)}) sepia(${(0.12 + duskT * 0.12).toFixed(2)})`;
      ctx.drawImage(trainImg, trainX, trainY, trainW, trainH);
      ctx.restore();
    } else {
      ctx.fillStyle = theme.bodyTop || '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(trainX, trainY + trainH * 0.2, trainW, trainH * 0.72, 22);
      ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = this._lerpColor([32, 28, 48], [6, 6, 12], duskT);
    ctx.beginPath();
    ctx.moveTo(tunnelX + tunnelW * 0.08, trackY + 26);
    ctx.lineTo(tunnelX + tunnelW * 0.08, trackY - tunnelH * 0.5);
    ctx.quadraticCurveTo(tunnelX + tunnelW * 0.4, trackY - tunnelH * 1.15, W * 0.92, trackY - tunnelH * 1.65);
    ctx.lineTo(W, trackY - tunnelH * 1.45);
    ctx.lineTo(W, H);
    ctx.lineTo(tunnelX + tunnelW * 0.05, H);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = this._lerpColor([110, 102, 122], [28, 28, 38], duskT);
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(tunnelX - 18, trackY + 12);
    ctx.lineTo(tunnelX - 18, trackY - tunnelH * 0.48);
    ctx.arc(tunnelX + tunnelW * 0.24, trackY - tunnelH * 0.48, tunnelW * 0.42, Math.PI, -0.15, false);
    ctx.stroke();

    ctx.fillStyle = this._lerpColor([28, 26, 44], [4, 4, 8], duskT);
    ctx.fillRect(0, trackY + 22, W, H - trackY);

    if (p > 0.62) {
      const fadeAlpha = Math.min(1, (p - 0.62) / 0.34);
      ctx.fillStyle = `rgba(0, 0, 0, ${fadeAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  _enterBlackoutLock() {
    this.isEnding = false;
    this.isBlackout = true;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.audio.cancelSpeech();
    this.blackoutLock.classList.remove('hidden');
  }

  wakeUp() {
    this.isEnding = false;
    this.isBlackout = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.parentHoldTimer) {
      clearTimeout(this.parentHoldTimer);
      this.parentHoldTimer = null;
    }
    this.overlay.classList.add('hidden');
    this.blackoutLock.classList.add('hidden');
    this.audio.cancelSpeech();
  }

  _bindBlackoutEvents() {
    if (!this.blackoutLock) return;
    const blockAll = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
    };
    ['click', 'dblclick', 'contextmenu', 'touchstart', 'touchmove', 'pointermove'].forEach((type) => {
      this.blackoutLock.addEventListener(type, blockAll, { passive: false });
    });

    const startHold = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (this.parentHoldTimer) clearTimeout(this.parentHoldTimer);
      this.parentHoldTimer = setTimeout(() => this.wakeUp(), 3000);
    };
    const cancelHold = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (this.parentHoldTimer) {
        clearTimeout(this.parentHoldTimer);
        this.parentHoldTimer = null;
      }
    };

    this.blackoutLock.addEventListener('pointerdown', startHold, { passive: false });
    this.blackoutLock.addEventListener('pointerup', cancelHold, { passive: false });
    this.blackoutLock.addEventListener('pointercancel', cancelHold, { passive: false });
    this.blackoutLock.addEventListener('pointerleave', cancelHold, { passive: false });

    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && (this.isBlackout || this.isEnding)) {
        this.wakeUp();
      }
    });
  }
}
