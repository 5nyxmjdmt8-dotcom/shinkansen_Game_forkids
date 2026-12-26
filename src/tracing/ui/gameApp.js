import { STROKE_DATA } from '../data/strokeData.js';
import { REWARD_DATA } from '../data/rewardData.js';
import { VoiceRecorder } from '../audio/voiceRecorder.js';
import { AudioManager, VOICE_CATALOG } from '../audio/audioManager.js';
import * as TR from '../graphics/trainRenderer.js';
import { SunsetTimer } from './sunsetTimer.js';

export function initGameApp() {
  const recorder = new VoiceRecorder();
  const audio = new AudioManager(recorder);

  // DOM Elements
  const canvas = document.getElementById('traceCanvas');
  const ctx = canvas.getContext('2d');
  const canvasFrame = document.getElementById('canvasFrame');

  const headerTrainImg = document.getElementById('headerTrainImg');
  const headerTrainName = document.getElementById('headerTrainName');
  const currentCharBadge = document.getElementById('currentCharBadge');
  const currentCharHint = document.getElementById('currentCharHint');
  const strokeStepsEl = document.getElementById('strokeSteps');
  const guideToast = document.getElementById('guideToast');
  const victoryBanner = document.getElementById('victoryBanner');
  const victoryBannerText = document.getElementById('victoryBannerText');
  const charPicker = document.getElementById('charPicker');
  const chkAutoNext = document.getElementById('chkAutoNext');
  const trainDockList = document.getElementById('trainDockList');

  const btnInputPen = document.getElementById('btnInputPen');
  const btnInputAll = document.getElementById('btnInputAll');
  const inputModeChip = document.getElementById('inputModeChip');

  const rewardModal = document.getElementById('rewardModal');
  const rewardTrainImg = document.getElementById('rewardTrainImg');
  const rewardTitle = document.getElementById('rewardTitle');
  const rewardBody = document.getElementById('rewardBody');
  const confettiLayer = document.getElementById('confettiLayer');
  const autoProgressWrap = document.getElementById('autoProgressWrap');
  const autoProgressBar = document.getElementById('autoProgressBar');

  const voiceModal = document.getElementById('voiceModal');
  const koVoiceList = document.getElementById('koVoiceList');
  const enVoiceList = document.getElementById('enVoiceList');
  const voiceTabAI = document.getElementById('voiceTabAI');
  const voiceTabRecord = document.getElementById('voiceTabRecord');
  const chkUseCustomVoice = document.getElementById('chkUseCustomVoice');
  const recCountBadge = document.getElementById('recCountBadge');
  const recStatusMsg = document.getElementById('recStatusMsg');
  const recItemList = document.getElementById('recItemList');
  const timerModal = document.getElementById('timerModal');

  // Default to Apple Pencil Only mode ('pen') for iPad Palm Rejection!
  let savedInputMode = 'pen';
  try {
    const v = localStorage.getItem('trainGame_inputMode');
    if (v === 'pen' || v === 'all') savedInputMode = v;
  } catch (_) {}

  const state = {
    category: 'numbers',
    index: 0,
    trainId: 'n700s',
    trainGroup: 'shinkansen',
    inputMode: savedInputMode, // 'pen' (Apple Pencil Only - Default) | 'all' (Finger + Pencil + Mouse)
    completedIds: new Set(),

    activeStrokeIdx: 0,
    strokeProgressIdx: 0,
    isPointerDown: false,
    activePointerId: null,
    lastTickStep: -1,

    mode: 'tracing', // 'tracing' | 'demo' | 'trainRun' | 'reward'
    demoStrokeIdx: 0,
    demoDist: 0,
    runStrokeIdx: 0,
    runHeadDist: 0,

    particles: [],
    rewardTimers: [],
    autoNextTimer: null,
    canvasCssSize: 480,
  };

  const getItems = () => STROKE_DATA[state.category] || STROKE_DATA.numbers;
  const getCurrentItem = () => getItems()[state.index] || getItems()[0];
  const getCurrentTheme = () => TR.TRAIN_MODELS[state.trainId] || TR.TRAIN_MODELS.n700s;
  const koHex = (ch) => ch.charCodeAt(0).toString(16);

  // =========================================================================
  // Apple Pencil Palm Rejection Mode Toggle
  // =========================================================================
  function updateInputModeUI() {
    const isPenOnly = state.inputMode === 'pen';
    btnInputPen.classList.toggle('active', isPenOnly);
    btnInputAll.classList.toggle('active', !isPenOnly);
    btnInputPen.setAttribute('aria-pressed', String(isPenOnly));
    btnInputAll.setAttribute('aria-pressed', String(!isPenOnly));
    if (inputModeChip) {
      inputModeChip.textContent = isPenOnly ? '✏️ 애플 펜슬 전용 (손바닥 무시 ON)' : '👆 손가락 · 펜슬 겸용';
      inputModeChip.classList.toggle('pen-mode', isPenOnly);
    }
  }

  function setInputMode(mode) {
    state.inputMode = mode === 'all' ? 'all' : 'pen';
    state.isPointerDown = false;
    state.activePointerId = null;
    try {
      localStorage.setItem('trainGame_inputMode', state.inputMode);
    } catch (_) {}
    updateInputModeUI();
  }

  btnInputPen.addEventListener('click', () => {
    audio.unlock();
    audio.playButtonClick();
    setInputMode('pen');
  });

  btnInputAll.addEventListener('click', () => {
    audio.unlock();
    audio.playButtonClick();
    setInputMode('all');
  });

  // =========================================================================
  // Canvas Sizing (HiDPI Crisp for iPad Retina Display)
  // =========================================================================
  function resizeCanvas() {
    const rect = canvasFrame.getBoundingClientRect();
    const cssSize = Math.max(220, Math.floor(Math.min(rect.width, rect.height)));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.canvasCssSize = cssSize;
    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 150));

  // Prevent iPad Safari Scribble / scroll / bounce directly on the tracing canvas
  canvas.addEventListener('touchstart', (ev) => ev.preventDefault(), { passive: false });
  canvas.addEventListener('touchmove', (ev) => ev.preventDefault(), { passive: false });

  // =========================================================================
  // Direct Main-Screen Train Picker Dock
  // =========================================================================
  function updateTrainBranding() {
    const theme = getCurrentTheme();
    headerTrainImg.src = theme.image;
    headerTrainName.textContent = theme.name;
    rewardTrainImg.src = theme.image;
  }

  function renderTrainDock() {
    trainDockList.innerHTML = '';
    const filtered = TR.TRAIN_LIST.filter((t) => t.group === state.trainGroup);

    filtered.forEach((t) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'train-card' + (state.trainId === t.id ? ' selected' : '');
      card.style.setProperty('--train-color', t.stripeMain);
      card.setAttribute('aria-selected', state.trainId === t.id ? 'true' : 'false');

      const dotHtml = t.lineNum
        ? `<span class="line-dot" style="background:${t.stripeMain}">${t.lineNum}</span>`
        : '';

      card.innerHTML =
        `<div class="train-card-img-wrap"><img src="${t.image}" alt="${t.name}" draggable="false" /></div>` +
        `<span class="train-card-name">${dotHtml}${t.shortName}</span>`;

      card.addEventListener('click', () => {
        audio.unlock();
        state.trainId = t.id;
        updateTrainBranding();
        renderTrainDock();
        audio.playButtonClick();
        audio.playClip(`train_${t.id}`, 'ko', undefined, `custom_train_${t.id}`);
      });

      trainDockList.appendChild(card);
    });
  }

  document.querySelectorAll('.tg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.unlock();
      audio.playButtonClick();
      state.trainGroup = btn.getAttribute('data-group');
      document.querySelectorAll('.tg-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderTrainDock();
    });
  });

  // =========================================================================
  // Character Picker & Stroke Dots
  // =========================================================================
  function renderCharPicker() {
    const items = getItems();
    charPicker.innerHTML = '';
    items.forEach((item, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'char-pill' +
        (i === state.index ? ' active' : '') +
        (state.completedIds.has(item.id) ? ' completed' : '');
      btn.textContent = item.label;
      btn.addEventListener('click', () => {
        audio.unlock();
        audio.playButtonClick();
        loadItem(i, true);
      });
      charPicker.appendChild(btn);
    });
    const activePill = charPicker.querySelector('.char-pill.active');
    if (activePill && activePill.scrollIntoView) {
      activePill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  function renderStrokeDots() {
    const item = getCurrentItem();
    strokeStepsEl.innerHTML = '';
    item.strokes.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className =
        'stroke-dot' +
        (idx < state.activeStrokeIdx
          ? ' done'
          : idx === state.activeStrokeIdx && state.mode === 'tracing'
            ? ' active'
            : state.mode === 'trainRun' || state.mode === 'reward'
              ? ' done'
              : '');
      dot.textContent = idx < state.activeStrokeIdx ? '✓' : String(idx + 1);
      strokeStepsEl.appendChild(dot);
    });
  }

  function getHintSubtitle(item) {
    if (item.category === 'numbers') {
      const r = REWARD_DATA.numbers[item.label];
      return `${r.native}, ${r.sino}`;
    }
    if (item.category === 'hangul') {
      const r = REWARD_DATA.hangul[item.label];
      return `${item.subGroup} · ${r.name}`;
    }
    const r = REWARD_DATA.alphabet[item.label];
    return `Alphabet ${item.label} (${r.word})`;
  }

  function speakItemIntro(item) {
    if (item.category === 'numbers') {
      audio.playNumberWithPause(item.label);
    } else if (item.category === 'hangul') {
      const hex = koHex(item.label);
      audio.playClip(`ko_name_${hex}`, 'ko', undefined, `custom_ko_${hex}`);
    } else {
      audio.playClip(`en_letter_${item.label}`, 'en', undefined, `custom_en_${item.label}`);
    }
  }

  function clearRewardTimers() {
    state.rewardTimers.forEach((t) => clearTimeout(t));
    state.rewardTimers = [];
    if (state.autoNextTimer) {
      clearTimeout(state.autoNextTimer);
      state.autoNextTimer = null;
    }
    autoProgressWrap.classList.add('hidden');
    autoProgressBar.style.transition = 'none';
    autoProgressBar.style.width = '0%';
  }

  function loadItem(index, shouldSpeak) {
    clearRewardTimers();
    audio.cancelSpeech();
    rewardModal.classList.add('hidden');
    victoryBanner.classList.add('hidden');

    const items = getItems();
    state.index = ((index % items.length) + items.length) % items.length;
    state.activeStrokeIdx = 0;
    state.strokeProgressIdx = 0;
    state.isPointerDown = false;
    state.activePointerId = null;
    state.lastTickStep = -1;
    state.mode = 'tracing';
    state.particles = [];

    const item = getCurrentItem();
    currentCharBadge.textContent = item.label;
    currentCharHint.textContent = getHintSubtitle(item);
    guideToast.textContent =
      state.inputMode === 'pen'
        ? '✏️ 애플 펜슬로 1번 역부터 따라가 보세요!'
        : '1번 역에서 기차를 따라가 보세요!';
    guideToast.style.opacity = '1';

    renderCharPicker();
    renderStrokeDots();
    if (shouldSpeak) speakItemIntro(item);
  }

  // =========================================================================
  // Sparkle Particles
  // =========================================================================
  function spawnSparkles(nx, ny, count, colors) {
    const palette = colors || ['#FFD700', '#38B6FF', '#FF7A00', '#FFFFFF'];
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.04 + Math.random() * 0.14;
      state.particles.push({
        x: nx,
        y: ny,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1.0,
        decay: 1.4 + Math.random() * 1.1,
        size: 3.5 + Math.random() * 4.5,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
  }

  function updateAndDrawParticles(dt, size) {
    const scale = size / 600;
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= p.decay * dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x * size, p.y * size, p.size * scale * p.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // =========================================================================
  // Pointer Events Tracing with Strict Apple Pencil Palm Rejection
  // =========================================================================
  function isAllowedPointer(ev) {
    if (state.inputMode === 'pen') {
      // Strictly ONLY Apple Pencil / Stylus ('pen')! Palms & fingers ('touch') are ignored completely.
      return ev.pointerType === 'pen';
    }
    return ev.pointerType === 'pen' || ev.pointerType === 'touch' || ev.pointerType === 'mouse';
  }

  function getNormalizedPointer(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - rect.left) / rect.width,
      y: (ev.clientY - rect.top) / rect.height,
    };
  }

  function handleTracePoint(pt, isStart) {
    if (state.mode !== 'tracing') return;
    const item = getCurrentItem();
    const stroke = item.strokes[state.activeStrokeIdx];
    if (!stroke || !stroke.length) return;

    const currentPt = stroke[state.strokeProgressIdx];
    const hitRadius = isStart ? 0.155 : 0.145; // Generous 4-year-old tolerance!

    if (isStart) {
      const dCurr = Math.hypot(pt.x - currentPt.x, pt.y - currentPt.y);
      const lookMax = Math.min(
        stroke.length - 1,
        state.strokeProgressIdx + Math.max(8, Math.floor(stroke.length * 0.2))
      );
      let bestDist = dCurr;
      let bestIdx = state.strokeProgressIdx;
      for (let i = state.strokeProgressIdx; i <= lookMax; i++) {
        const d = Math.hypot(pt.x - stroke[i].x, pt.y - stroke[i].y);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestDist <= hitRadius) {
        state.isPointerDown = true;
        guideToast.style.opacity = '0';
        if (bestIdx > state.strokeProgressIdx) advanceStrokeTo(bestIdx, stroke);
      }
      return;
    }

    if (!state.isPointerDown) return;

    const windowSteps = Math.max(10, Math.floor(stroke.length * 0.22));
    const maxSearchIdx = Math.min(stroke.length - 1, state.strokeProgressIdx + windowSteps);

    let bestIdx = state.strokeProgressIdx;
    let bestDist = Infinity;
    for (let i = state.strokeProgressIdx; i <= maxSearchIdx; i++) {
      const d = Math.hypot(pt.x - stroke[i].x, pt.y - stroke[i].y);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }

    if (bestDist <= hitRadius && bestIdx > state.strokeProgressIdx) {
      advanceStrokeTo(bestIdx, stroke);
    }
  }

  function advanceStrokeTo(newIdx, stroke) {
    state.strokeProgressIdx = newIdx;
    const progress01 = newIdx / (stroke.length - 1);
    const p = stroke[newIdx];

    const tickBucket = Math.floor(progress01 * 8);
    if (tickBucket > state.lastTickStep) {
      state.lastTickStep = tickBucket;
      audio.playTrackTick(progress01);
      spawnSparkles(p.x, p.y, 5);
    }

    // Smooth auto-completion at >= 91% for 4-year-olds!
    if (progress01 >= 0.91) {
      state.strokeProgressIdx = stroke.length - 1;
      state.isPointerDown = false;
      state.lastTickStep = -1;
      const endP = stroke[stroke.length - 1];
      spawnSparkles(endP.x, endP.y, 16, ['#FFD700', '#2ECC71', '#2E8BFF', '#FF7A00']);
      audio.playStrokeDone(state.activeStrokeIdx);

      const item = getCurrentItem();
      if (state.activeStrokeIdx + 1 < item.strokes.length) {
        state.activeStrokeIdx++;
        state.strokeProgressIdx = 0;
        renderStrokeDots();
        guideToast.textContent = `${state.activeStrokeIdx + 1}번 역에서 이어서 달려가요!`;
        guideToast.style.opacity = '1';
      } else {
        startVictoryTrainRun();
      }
    }
  }

  canvas.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    if (!isAllowedPointer(ev)) {
      // Palm Rejection! Silently ignore stray touches; on desktop mouse show subtle hint to switch mode
      if (ev.pointerType === 'mouse' && state.inputMode === 'pen') {
        guideToast.textContent = '✏️ 펜슬 전용 모드! 손가락·마우스는 상단 [손가락 겸용] 선택';
        guideToast.style.opacity = '1';
      }
      return;
    }
    if (state.isPointerDown && state.activePointerId !== ev.pointerId) return;

    audio.unlock();
    if (state.mode === 'demo') state.mode = 'tracing';
    if (state.mode !== 'tracing') return;

    try {
      canvas.setPointerCapture(ev.pointerId);
    } catch (_) {}
    state.activePointerId = ev.pointerId;
    handleTracePoint(getNormalizedPointer(ev), true);
  });

  canvas.addEventListener('pointermove', (ev) => {
    if (!state.isPointerDown || ev.pointerId !== state.activePointerId) return;
    if (!isAllowedPointer(ev)) return;
    ev.preventDefault();
    // Use coalesced events on iPadOS Apple Pencil for silky-smooth 240Hz tracking!
    const events = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev];
    if (events.length) {
      for (const ce of events) {
        handleTracePoint(getNormalizedPointer(ce), false);
      }
    } else {
      handleTracePoint(getNormalizedPointer(ev), false);
    }
  });

  const endPointer = (ev) => {
    if (ev.pointerId === state.activePointerId) {
      state.isPointerDown = false;
      state.activePointerId = null;
    }
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  // =========================================================================
  // Demo Mode & Victory Run & Educational Reward Popup
  // =========================================================================
  function startDemo() {
    if (state.mode === 'trainRun' || state.mode === 'reward') return;
    audio.unlock();
    audio.playButtonClick();
    state.mode = 'demo';
    state.demoStrokeIdx = 0;
    state.demoDist = 0;
    guideToast.textContent = '👀 획순을 잘 보아요!';
    guideToast.style.opacity = '1';
  }

  function startVictoryTrainRun() {
    const item = getCurrentItem();
    const theme = getCurrentTheme();
    state.mode = 'trainRun';
    state.completedIds.add(item.id);
    renderCharPicker();
    renderStrokeDots();

    guideToast.style.opacity = '0';
    const icon = theme.group === 'subway' ? '🚇' : '🚅';
    victoryBannerText.textContent = `${icon} 출발~! ${theme.name} 달려가요!`;
    victoryBanner.classList.remove('hidden');

    state.runStrokeIdx = 0;
    state.runHeadDist = 0;

    audio.playTrainDeparture(theme.group);
    audio.playTrainWhoosh(1.8);

    setTimeout(() => {
      if (state.mode !== 'trainRun') return;
      if (item.category === 'numbers') {
        audio.playNumberWithPause(item.label);
      } else if (item.category === 'hangul') {
        const hex = koHex(item.label);
        audio.playClip(`ko_name_${hex}`, 'ko', undefined, `custom_ko_${hex}`);
      } else {
        audio.playClip(`en_letter_${item.label}`, 'en', undefined, `custom_en_${item.label}`);
      }
    }, 380);
  }

  function showRewardPopup() {
    state.mode = 'reward';
    victoryBanner.classList.add('hidden');
    clearRewardTimers();

    const item = getCurrentItem();
    const theme = getCurrentTheme();

    rewardTrainImg.src = theme.image;
    rewardTrainImg.style.animation = 'none';
    void rewardTrainImg.offsetWidth;
    rewardTrainImg.style.animation = '';

    audio.playSuccessFanfare();
    launchConfetti();

    rewardBody.innerHTML = '';
    if (item.category === 'numbers') buildNumberFruitReward(item);
    else if (item.category === 'hangul') buildHangulWordReward(item);
    else buildAlphabetWordReward(item);

    rewardModal.classList.remove('hidden');
  }

  function buildNumberFruitReward(item) {
    const r = REWARD_DATA.numbers[item.label];
    rewardTitle.textContent = `${item.label} · ${r.fruitName} ${r.counter}`;

    const stage = document.createElement('div');
    stage.className = 'fruit-stage';
    stage.style.background = r.bg;

    const grid = document.createElement('div');
    grid.className = 'fruit-grid';

    const fruitNodes = [];
    for (let i = 0; i < r.count; i++) {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'fruit-item';
      box.innerHTML = `<span>${r.emoji}</span><span class="fruit-num-tag">${i + 1}</span>`;
      box.addEventListener('click', () => {
        audio.playFruitPop(i);
        box.style.transform = 'scale(1.18)';
        setTimeout(() => (box.style.transform = ''), 180);
        audio.playClip(`cnt_${i + 1}`, 'ko');
      });
      grid.appendChild(box);
      fruitNodes.push(box);
    }

    const caption = document.createElement('div');
    caption.className = 'fruit-caption';
    caption.innerHTML = `<strong style="color:${r.color}">${r.fruitName}</strong>가 <strong style="color:${r.color}">${r.counter}</strong> 있어요!`;

    stage.appendChild(grid);
    stage.appendChild(caption);
    rewardBody.appendChild(stage);

    const stepMs = r.count <= 5 ? 290 : 210;
    fruitNodes.forEach((node, idx) => {
      state.rewardTimers.push(
        setTimeout(() => {
          node.classList.add('shown');
          audio.playFruitPop(idx);
        }, 280 + idx * stepMs)
      );
    });

    state.rewardTimers.push(
      setTimeout(() => {
        speakRewardAudio(item).then(() => scheduleAutoNext(3400));
      }, 450 + r.count * stepMs)
    );
  }

  function buildHangulWordReward(item) {
    const r = REWARD_DATA.hangul[item.label];
    rewardTitle.textContent = `${item.label} (${r.name}) · ${r.word}`;

    const card = document.createElement('div');
    card.className = 'word-card';
    card.innerHTML =
      `<div class="word-picture">${r.emoji}</div>` +
      `<div class="word-info">` +
        `<span class="word-letter-chip" style="background:${r.color}">${item.label} · ${r.name}</span>` +
        `<div class="word-main"><span class="hl">${r.word.charAt(0)}</span>${r.word.slice(1)}</div>` +
        `<div class="word-sub">카드를 누르면 다시 읽어줘요! 🔊</div>` +
      `</div>`;
    card.addEventListener('click', () => speakRewardAudio(item));
    rewardBody.appendChild(card);

    state.rewardTimers.push(
      setTimeout(() => {
        speakRewardAudio(item).then(() => scheduleAutoNext(3200));
      }, 350)
    );
  }

  function buildAlphabetWordReward(item) {
    const r = REWARD_DATA.alphabet[item.label];
    rewardTitle.textContent = `${item.label} · ${r.word}`;

    const card = document.createElement('div');
    card.className = 'word-card';
    card.innerHTML =
      `<div class="word-picture">${r.emoji}</div>` +
      `<div class="word-info">` +
        `<span class="word-letter-chip" style="background:${r.color}">Alphabet ${item.label}</span>` +
        `<div class="word-main"><span class="hl">${r.word.charAt(0)}</span>${r.word.slice(1)}</div>` +
        `<div class="word-sub">${r.ko} · 누르면 다시 읽어줘요! 🔊</div>` +
      `</div>`;
    card.addEventListener('click', () => speakRewardAudio(item));
    rewardBody.appendChild(card);

    state.rewardTimers.push(
      setTimeout(() => {
        speakRewardAudio(item).then(() => scheduleAutoNext(3200));
      }, 350)
    );
  }

  function speakRewardAudio(item) {
    if (item.category === 'numbers') {
      const customNumKey = `custom_num_${item.label}`;
      const customRewKey = `custom_num_reward_${item.label}`;
      if (recorder.getPlayableUrl(customNumKey)) {
        return audio.playClipSequence([
          { clipId: 'success', lang: 'ko', pauseMs: 180, customKey: 'custom_success' },
          { clipId: null, lang: 'ko', pauseMs: 220, customKey: customNumKey },
          { clipId: `num_reward_${item.label}`, lang: 'ko', pauseMs: 0, customKey: customRewKey },
        ]);
      }
      return audio.playClipSequence([
        { clipId: 'success', lang: 'ko', pauseMs: 180, customKey: 'custom_success' },
        { clipId: `cnt_${item.label}`, lang: 'ko', pauseMs: 1000 },
        { clipId: `sino_${item.label}`, lang: 'ko', pauseMs: 240 },
        { clipId: `num_reward_${item.label}`, lang: 'ko', pauseMs: 0, customKey: customRewKey },
      ]);
    }
    if (item.category === 'hangul') {
      const hex = koHex(item.label);
      return audio.playClipSequence([
        { clipId: 'success', lang: 'ko', pauseMs: 160, customKey: 'custom_success' },
        { clipId: `ko_name_${hex}`, lang: 'ko', pauseMs: 220, customKey: `custom_ko_${hex}` },
        { clipId: `ko_word_${hex}`, lang: 'ko', pauseMs: 0, customKey: `custom_ko_word_${hex}` },
      ]);
    }
    return audio.playClipSequence([
      { clipId: 'success', lang: 'ko', pauseMs: 160, customKey: 'custom_success' },
      { clipId: `en_letter_${item.label}`, lang: 'en', pauseMs: 220, customKey: `custom_en_${item.label}` },
      { clipId: `en_word_${item.label}`, lang: 'en', pauseMs: 0, customKey: `custom_en_word_${item.label}` },
    ]);
  }

  function scheduleAutoNext(delayMs) {
    if (state.mode !== 'reward' || !chkAutoNext.checked) return;
    if (state.autoNextTimer) clearTimeout(state.autoNextTimer);

    autoProgressWrap.classList.remove('hidden');
    autoProgressBar.style.transition = 'none';
    autoProgressBar.style.width = '0%';
    void autoProgressBar.offsetWidth;
    autoProgressBar.style.transition = `width ${delayMs}ms linear`;
    autoProgressBar.style.width = '100%';

    state.autoNextTimer = setTimeout(() => {
      if (state.mode === 'reward' && chkAutoNext.checked) loadItem(state.index + 1, true);
    }, delayMs);
  }

  function launchConfetti() {
    confettiLayer.innerHTML = '';
    const colors = ['#FF5A5F', '#FFB800', '#2ECC71', '#2E8BFF', '#9B59B6', '#FF7A00'];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = `${1.6 + Math.random() * 1.6}s`;
      piece.style.animationDelay = `${Math.random() * 0.4}s`;
      confettiLayer.appendChild(piece);
    }
  }

  // =========================================================================
  // Voice Picker + Mom & Dad Recording Studio
  // =========================================================================
  function renderVoiceModal() {
    const fill = (container, lang, items) => {
      container.innerHTML = '';
      const activeId = lang === 'ko' ? audio.koVoice : audio.enVoice;
      items.forEach((v) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'voice-option' + (v.id === activeId ? ' selected' : '');
        btn.innerHTML =
          `<div class="voice-opt-left"><span class="voice-emoji">${v.emoji}</span><div><div class="voice-opt-title">${v.name}</div><div class="voice-opt-desc">${v.desc}</div></div></div>` +
          `<span class="voice-opt-badge">${v.id === activeId ? '✓ 선택됨 · ▶' : '▶ 들어보기'}</span>`;
        btn.addEventListener('click', () => {
          audio.unlock();
          audio.setVoice(lang, v.id);
          renderVoiceModal();
          audio.playVoicePreview(v.id);
        });
        container.appendChild(btn);
      });
    };
    fill(koVoiceList, 'ko', VOICE_CATALOG.ko);
    fill(enVoiceList, 'en', VOICE_CATALOG.en);
  }

  let activeRecCat = 'hangul';
  let recordingKey = null;

  function getRecordableRows(cat) {
    if (cat === 'hangul') {
      return STROKE_DATA.hangul.map((it) => {
        const r = REWARD_DATA.hangul[it.label];
        const hex = koHex(it.label);
        return {
          badge: it.label,
          title: `${it.subGroup} · ${r.name} (${r.word})`,
          slots: [
            { key: `custom_ko_${hex}`, pill: '글자 선택', pillClass: '', prompt: `"${r.name}" (하단 한글 선택·완성 시)` },
            { key: `custom_ko_word_${hex}`, pill: '성공 단어', pillClass: 'word-pill', prompt: `"${r.word}" (단어 카드 팝업 시)` },
          ],
        };
      });
    }
    if (cat === 'numbers') {
      return STROKE_DATA.numbers.map((it) => {
        const r = REWARD_DATA.numbers[it.label];
        return {
          badge: it.label,
          title: `${r.native}, ${r.sino} (${r.fruitName})`,
          slots: [
            { key: `custom_num_${it.label}`, pill: '숫자 선택', pillClass: '', prompt: `"${r.native}, ${r.sino}" (하단 숫자 선택 시)` },
            { key: `custom_num_reward_${it.label}`, pill: '과일 안내', pillClass: 'word-pill', prompt: `"${r.fruitName}가 ${r.counter} 있어요!"` },
          ],
        };
      });
    }
    if (cat === 'alphabet') {
      return STROKE_DATA.alphabet.map((it) => {
        const r = REWARD_DATA.alphabet[it.label];
        return {
          badge: it.label,
          title: `${it.label} · ${r.word} (${r.ko})`,
          slots: [
            { key: `custom_en_${it.label}`, pill: '글자 선택', pillClass: '', prompt: `"${it.label}"` },
            { key: `custom_en_word_${it.label}`, pill: '성공 단어', pillClass: 'word-pill', prompt: `"${r.word}"` },
          ],
        };
      });
    }
    if (cat === 'trains') {
      return TR.TRAIN_LIST.map((t) => ({
        badge: t.lineNum ? t.lineNum : '🚅',
        title: t.name,
        slots: [{ key: `custom_train_${t.id}`, pill: '기차 이름', pillClass: '', prompt: `"${t.shortName}"` }],
      }));
    }
    return [
      { badge: '🎉', title: '성공 칭찬 인사', slots: [{ key: 'custom_success', pill: '성공', pillClass: 'word-pill', prompt: '"성공! 참 잘했어요!"' }] },
      { badge: '🌙', title: '타이머 종료 인사', slots: [{ key: 'custom_farewell', pill: '작별 인사', pillClass: 'word-pill', prompt: '"시간이 다 지났어요, 다음에 또 만나요"' }] },
    ];
  }

  function renderRecordingStudio() {
    chkUseCustomVoice.checked = recorder.enabled;
    recCountBadge.textContent = `녹음 ${recorder.recordedKeys.size}개`;
    recItemList.innerHTML = '';

    getRecordableRows(activeRecCat).forEach((row) => {
      const anyRec = row.slots.some((s) => recorder.hasCustom(s.key));
      const anyActive = row.slots.some((s) => recordingKey === s.key);
      const div = document.createElement('div');
      div.className = 'rec-row' + (anyRec ? ' has-rec' : '') + (anyActive ? ' is-recording' : '');

      const top = document.createElement('div');
      top.className = 'rec-row-top';
      top.innerHTML = `<div class="rec-row-label"><span class="rec-char">${row.badge}</span><span class="rec-text">${row.title}</span></div>`;
      div.appendChild(top);

      row.slots.forEach((slot) => {
        const hasRec = recorder.hasCustom(slot.key);
        const isRec = recordingKey === slot.key;
        const slotDiv = document.createElement('div');
        slotDiv.className = 'rec-slot-row';
        slotDiv.innerHTML =
          `<span class="rec-slot-tag"><span class="rec-slot-pill ${slot.pillClass}">${slot.pill}</span><span>${slot.prompt}</span></span>` +
          `<div class="rec-row-btns"></div>`;
        const btnWrap = slotDiv.querySelector('.rec-row-btns');

        if (isRec) {
          const stopBtn = document.createElement('button');
          stopBtn.type = 'button';
          stopBtn.className = 'rec-mini-btn stop';
          stopBtn.textContent = '⏹ 정지';
          stopBtn.addEventListener('click', async () => {
            const res = await recorder.stopRecording();
            recordingKey = null;
            recStatusMsg.classList.remove('recording');
            if (res.ok) {
              recStatusMsg.textContent = '✅ 기기에 영구 저장 완료! 앱을 껐다 켜도 유지됩니다.';
              audio.playCustomDirect(slot.key);
            } else {
              recStatusMsg.textContent = '녹음이 너무 짧아요. 다시 한 번 녹음해 주세요!';
            }
            renderRecordingStudio();
          });
          btnWrap.appendChild(stopBtn);
        } else {
          const recBtn = document.createElement('button');
          recBtn.type = 'button';
          recBtn.className = 'rec-mini-btn record';
          recBtn.textContent = hasRec ? '🔴 다시' : '🔴 녹음';
          recBtn.addEventListener('click', async () => {
            audio.unlock();
            audio.cancelSpeech();
            const res = await recorder.startRecording(slot.key);
            if (res.ok) {
              recordingKey = slot.key;
              recStatusMsg.classList.add('recording');
              recStatusMsg.textContent = `🎙️ 녹음 중... ${slot.prompt} 말씀하시고 ⏹ 정지를 누르세요!`;
            } else {
              recStatusMsg.classList.remove('recording');
              recStatusMsg.textContent = res.error;
            }
            renderRecordingStudio();
          });
          btnWrap.appendChild(recBtn);

          if (hasRec) {
            const playBtn = document.createElement('button');
            playBtn.type = 'button';
            playBtn.className = 'rec-mini-btn play';
            playBtn.textContent = '▶ 듣기';
            playBtn.addEventListener('click', () => {
              audio.unlock();
              audio.playCustomDirect(slot.key);
            });
            btnWrap.appendChild(playBtn);

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'rec-mini-btn del';
            delBtn.textContent = '🗑️';
            delBtn.addEventListener('click', async () => {
              await recorder.deleteRecording(slot.key);
              recStatusMsg.textContent = '녹음을 삭제하고 선생님 목소리로 되돌렸어요.';
              renderRecordingStudio();
            });
            btnWrap.appendChild(delBtn);
          }
        }
        div.appendChild(slotDiv);
      });
      recItemList.appendChild(div);
    });
  }

  // =========================================================================
  // Main 60 FPS Render Loop
  // =========================================================================
  let lastFrameTs = performance.now();

  function drawScenicBoardDecor(size) {
    const scale = size / 600;
    ctx.save();
    ctx.strokeStyle = 'rgba(130, 175, 145, 0.16)';
    ctx.lineWidth = 2 * scale;
    ctx.setLineDash([8 * scale, 8 * scale]);
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.08);
    ctx.lineTo(size * 0.5, size * 0.92);
    ctx.moveTo(size * 0.08, size * 0.5);
    ctx.lineTo(size * 0.92, size * 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    const trees = [
      { x: 0.075, y: 0.085, r: 16 },
      { x: 0.11, y: 0.065, r: 11 },
      { x: 0.92, y: 0.09, r: 15 },
      { x: 0.08, y: 0.915, r: 15 },
      { x: 0.915, y: 0.91, r: 17 },
      { x: 0.875, y: 0.935, r: 12 },
    ];
    trees.forEach((t, i) => {
      ctx.beginPath();
      ctx.arc(t.x * size, t.y * size, t.r * scale, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(104, 194, 108, 0.42)' : 'rgba(138, 212, 122, 0.48)';
      ctx.fill();
    });
    ctx.restore();
  }

  function renderFrame(ts) {
    const dt = Math.min(0.05, (ts - lastFrameTs) / 1000);
    lastFrameTs = ts;
    const timeSec = ts / 1000;
    const size = state.canvasCssSize;

    ctx.clearRect(0, 0, size, size);
    drawScenicBoardDecor(size);

    const item = getCurrentItem();
    const theme = getCurrentTheme();

    item.strokes.forEach((pts, idx) => {
      let trackState = 'future';
      let progIdx = 0;

      if (state.mode === 'trainRun' || state.mode === 'reward') {
        trackState = 'done';
        progIdx = pts.length - 1;
      } else if (state.mode === 'demo') {
        if (idx < state.demoStrokeIdx) {
          trackState = 'done';
          progIdx = pts.length - 1;
        } else if (idx === state.demoStrokeIdx) {
          trackState = 'active';
          for (let k = 0; k < pts.length; k++) {
            if (pts[k].dist <= state.demoDist) progIdx = k;
            else break;
          }
        }
      } else if (idx < state.activeStrokeIdx) {
        trackState = 'done';
        progIdx = pts.length - 1;
      } else if (idx === state.activeStrokeIdx) {
        trackState = 'active';
        progIdx = state.strokeProgressIdx;
      }

      TR.drawRailwayTrack(ctx, pts, size, trackState, progIdx, theme, timeSec);
    });

    if (state.mode === 'tracing' || state.mode === 'demo') {
      item.strokes.forEach((pts, idx) => {
        const currentIdx = state.mode === 'demo' ? state.demoStrokeIdx : state.activeStrokeIdx;
        const bState = idx < currentIdx ? 'done' : idx === currentIdx ? 'active' : 'future';
        if (bState !== 'active') TR.drawStrokeBadge(ctx, pts[0], size, idx + 1, bState, timeSec);
      });
    }

    if (state.mode === 'tracing') {
      const actStroke = item.strokes[state.activeStrokeIdx];
      if (actStroke && actStroke.length) {
        TR.drawTracingLeadTrain(ctx, actStroke, size, state.strokeProgressIdx, state.trainId);
        if (state.strokeProgressIdx < 3) {
          const s0 = TR.sampleAtDist(actStroke, 0);
          TR.drawStrokeBadge(
            ctx,
            { x: actStroke[0].x - Math.cos(s0.angle) * 0.045, y: actStroke[0].y - Math.sin(s0.angle) * 0.045 },
            size,
            state.activeStrokeIdx + 1,
            'active',
            timeSec
          );
        }
      }
    } else if (state.mode === 'demo') {
      const stroke = item.strokes[state.demoStrokeIdx];
      const totalLen = TR.getStrokeTotalLen(stroke);
      state.demoDist += 0.42 * dt;
      if (state.demoDist <= totalLen) {
        const s = TR.sampleAtDist(stroke, state.demoDist);
        TR.drawTracingLeadTrain(
          ctx,
          stroke,
          size,
          Math.min(stroke.length - 1, Math.floor((state.demoDist / Math.max(0.001, totalLen)) * (stroke.length - 1))),
          state.trainId
        );
        ctx.save();
        ctx.beginPath();
        ctx.arc(s.x * size, s.y * size, 24 * (size / 600), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 165, 0, 0.25)';
        ctx.fill();
        ctx.restore();
      } else {
        state.demoStrokeIdx++;
        state.demoDist = 0;
        if (state.demoStrokeIdx >= item.strokes.length) {
          state.mode = 'tracing';
          guideToast.textContent = '이제 직접 따라가 보세요!';
        }
      }
      if (stroke && stroke.length) TR.drawStrokeBadge(ctx, stroke[0], size, state.demoStrokeIdx + 1, 'active', timeSec);
    } else if (state.mode === 'trainRun') {
      const stroke = item.strokes[state.runStrokeIdx];
      const totalLen = TR.getStrokeTotalLen(stroke);
      state.runHeadDist += 0.68 * dt;
      TR.drawArticulatedTrain(ctx, stroke, size, state.runHeadDist, state.trainId);
      if (Math.random() < 0.45 && state.runHeadDist <= totalLen) {
        const s = TR.sampleAtDist(stroke, state.runHeadDist);
        spawnSparkles(s.x, s.y, 1, ['#FFFFFF', theme.accentGlow, '#FFE066']);
      }
      if (state.runHeadDist > totalLen + 0.22) {
        state.runStrokeIdx++;
        state.runHeadDist = 0;
        if (state.runStrokeIdx >= item.strokes.length) showRewardPopup();
      }
    }

    updateAndDrawParticles(dt, size);
    requestAnimationFrame(renderFrame);
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================
  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.unlock();
      audio.playButtonClick();
      const cat = btn.getAttribute('data-category');
      if (cat === state.category) return;
      state.category = cat;
      document.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
      loadItem(0, true);
    });
  });

  document.getElementById('btnPrev').addEventListener('click', () => {
    audio.unlock();
    audio.playButtonClick();
    loadItem(state.index - 1, true);
  });

  document.getElementById('btnNext').addEventListener('click', () => {
    audio.unlock();
    audio.playButtonClick();
    loadItem(state.index + 1, true);
  });

  document.getElementById('btnSpeak').addEventListener('click', () => {
    audio.unlock();
    speakItemIntro(getCurrentItem());
  });

  document.getElementById('btnDemo').addEventListener('click', startDemo);
  document.getElementById('btnReset').addEventListener('click', () => {
    audio.unlock();
    audio.playButtonClick();
    loadItem(state.index, false);
  });

  const btnMute = document.getElementById('btnMute');
  btnMute.addEventListener('click', () => {
    audio.unlock();
    audio.setMuted(!audio.muted);
    btnMute.classList.toggle('muted', audio.muted);
    btnMute.textContent = audio.muted ? '🔕' : '🔔';
  });

  document.querySelectorAll('.vm-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-vtab');
      document.querySelectorAll('.vm-tab').forEach((t) => t.classList.toggle('active', t === tab));
      voiceTabAI.classList.toggle('hidden', target !== 'ai');
      voiceTabRecord.classList.toggle('hidden', target !== 'record');
      if (target === 'record') renderRecordingStudio();
    });
  });

  document.querySelectorAll('.rc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeRecCat = btn.getAttribute('data-rcat');
      document.querySelectorAll('.rc-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderRecordingStudio();
    });
  });

  chkUseCustomVoice.addEventListener('change', () => recorder.setEnabled(chkUseCustomVoice.checked));

  async function closeVoiceModal() {
    if (recorder.isRecording) {
      await recorder.stopRecording();
      recordingKey = null;
    }
    audio.cancelSpeech();
    voiceModal.classList.add('hidden');
  }

  document.getElementById('btnVoice').addEventListener('click', () => {
    audio.unlock();
    audio.playButtonClick();
    renderVoiceModal();
    renderRecordingStudio();
    voiceModal.classList.remove('hidden');
  });
  document.getElementById('btnCloseVoice').addEventListener('click', closeVoiceModal);
  voiceModal.addEventListener('click', (ev) => {
    if (ev.target === voiceModal) closeVoiceModal();
  });

  // Sunset Sleep Timer
  const sunsetTimer = new SunsetTimer(audio, getCurrentTheme, () => {
    clearRewardTimers();
    rewardModal.classList.add('hidden');
    voiceModal.classList.add('hidden');
    timerModal.classList.add('hidden');
    state.isPointerDown = false;
  });

  const openTimerModal = () => {
    audio.unlock();
    audio.playButtonClick();
    timerModal.classList.remove('hidden');
  };
  document.getElementById('btnTimer').addEventListener('click', openTimerModal);
  document.getElementById('visualTimerBar')?.addEventListener('click', openTimerModal);
  document.getElementById('btnCloseTimer').addEventListener('click', () => timerModal.classList.add('hidden'));
  timerModal.addEventListener('click', (ev) => {
    if (ev.target === timerModal) timerModal.classList.add('hidden');
  });

  document.querySelectorAll('.timer-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.unlock();
      audio.playButtonClick();
      sunsetTimer.startMinutes(Number(btn.getAttribute('data-min')));
      timerModal.classList.add('hidden');
    });
  });

  document.getElementById('btnTimerOff').addEventListener('click', () => {
    audio.unlock();
    audio.playButtonClick();
    sunsetTimer.stopTimer();
    timerModal.classList.add('hidden');
  });

  document.getElementById('btnTimerPreview').addEventListener('click', () => {
    audio.unlock();
    timerModal.classList.add('hidden');
    sunsetTimer.triggerSunsetEnding();
  });

  document.getElementById('btnRewardSpeak').addEventListener('click', () => {
    audio.unlock();
    speakRewardAudio(getCurrentItem());
  });
  document.getElementById('btnRewardReplay').addEventListener('click', () => {
    audio.unlock();
    audio.playButtonClick();
    loadItem(state.index, false);
  });
  document.getElementById('btnRewardNext').addEventListener('click', () => {
    audio.unlock();
    audio.playButtonClick();
    loadItem(state.index + 1, true);
  });

  chkAutoNext.addEventListener('change', () => {
    if (!chkAutoNext.checked && state.autoNextTimer) {
      clearTimeout(state.autoNextTimer);
      state.autoNextTimer = null;
      autoProgressWrap.classList.add('hidden');
    }
  });

  // Boot
  recorder.init().then(() => renderRecordingStudio());
  updateInputModeUI();
  updateTrainBranding();
  renderTrainDock();
  resizeCanvas();
  loadItem(0, false);
  requestAnimationFrame(renderFrame);
}
