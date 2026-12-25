(function () {
  const WORDS = window.WORDS || [];
  const CATEGORIES = window.CATEGORIES || [];
  const SVGS = window.CUSTOM_SVGS || {};

  const PALETTES = [
    ['#C8D433', '#8BA7E8', '#5E508C', '#CFC7EE'], // اللوحة الكلاسيكية
    ['#F2B84B', '#68B6A9', '#E56B6F', '#F4E4C1'],
    ['#9ED072', '#6DAEDB', '#F28F3B', '#9A7AC0'],
    ['#F0A6CA', '#7DCFB6', '#87A0E2', '#FFE066']
  ];

  const MODE_META = {
    word2pic: { label: 'A', name: 'كلمة ← صورة' },
    pic2word: { label: '🖼', name: 'صورة ← كلمة' },
    listen: { label: '♪', name: 'استمع واختر' },
    spell: { label: '✎', name: 'تهجئة الكلمة' },
    mixed: { label: '★', name: 'الوضع المختلط' }
  };

  let state = StorageAPI.load();
  let currentWord = null;
  let roundMode = 'word2pic';
  let options = [];
  let locked = false;
  let peekCurrent = false;
  let roundCount = 0;
  let spellAnswer = [];
  let spellTiles = [];

  const $ = (id) => document.getElementById(id);
  const homeScreen = $('home-screen');
  const gameScreen = $('game-screen');
  const quadBoard = $('quad-board');
  const centerStage = $('center-stage');
  const centerContent = $('center-content');
  const centerTrans = $('center-translation');
  const peekBtn = $('peek-btn');
  const spellBoard = $('spell-board');

  function renderVisual(word) {
    if (word.icon && word.icon.startsWith('svg:')) {
      const key = word.icon.slice(4);
      if (SVGS[key]) return SVGS[key];
    }
    return `<span class="emoji-sticker" aria-hidden="true">${word.icon || '❓'}</span>`;
  }

  function applyPalette(idx) {
    const pal = PALETTES[idx % PALETTES.length];
    pal.forEach((hex, i) => document.documentElement.style.setProperty(`--q${i}`, hex));
  }

  function getPool() {
    if (state.settings.category === 'all') return WORDS;
    const filtered = WORDS.filter((w) => w.cat === state.settings.category);
    return filtered.length >= 4 ? filtered : WORDS;
  }

  function pickNextWord() {
    const pool = getPool();
    const missedInPool = pool.filter((w) => state.missed.includes(w.id) && w.id !== currentWord?.id);
    if (missedInPool.length && Math.random() < 0.35) {
      return missedInPool[Math.floor(Math.random() * missedInPool.length)];
    }
    const unmastered = pool.filter((w) => !state.mastered.includes(w.id) && w.id !== currentWord?.id);
    const source = unmastered.length ? unmastered : pool.filter((w) => w.id !== currentWord?.id);
    return source[Math.floor(Math.random() * source.length)] || pool[0];
  }

  function pickDistractors(target, count = 3) {
    const pool = getPool();
    const chosen = [];
    const usedIcons = new Set([target.icon]);
    const usedAr = new Set([target.ar]);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);

    // تفضيل مشتّتات من نفس القسم أولًا لزيادة التحدي
    const sameCat = shuffled.filter((w) => w.cat === target.cat && w.id !== target.id);
    const candidates = [...sameCat, ...shuffled.filter((w) => w.cat !== target.cat && w.id !== target.id)];

    for (const w of candidates) {
      if (chosen.length >= count) break;
      if (usedIcons.has(w.icon) || usedAr.has(w.ar)) continue;
      usedIcons.add(w.icon);
      usedAr.add(w.ar);
      chosen.push(w);
    }
    return chosen;
  }

  function updateHUD() {
    $('score-value').textContent = state.score;
    $('streak-value').textContent = state.streak;
    $('mastered-mini').textContent = `${state.mastered.length}/${WORDS.length}`;

    const modeInfo = MODE_META[state.settings.mode] || MODE_META.word2pic;
    $('mode-icon').textContent = modeInfo.label;

    const catObj = CATEGORIES.find((c) => c.id === state.settings.category) || CATEGORIES[0];
    $('home-cat-label').textContent = catObj.id === 'all' ? 'الكل (600)' : catObj.name;
    $('game-cat-label').textContent = catObj.name;

    const transOn = state.settings.showTranslation;
    $('home-trans-toggle').setAttribute('aria-pressed', String(transOn));
    $('home-trans-toggle').textContent = `الترجمة أسفل الكلمة: ${transOn ? 'إظهار' : 'إخفاء'}`;
    $('btn-trans-toggle').setAttribute('aria-pressed', String(transOn));
    $('trans-toggle-label').textContent = `الترجمة: ${transOn ? 'إظهار' : 'إخفاء'}`;

    const accShort = state.settings.accent === 'en-GB' ? 'UK' : 'US';
    $('home-accent-label').textContent = accShort;
    $('game-accent-label').textContent = accShort === 'UK' ? '🇬🇧 UK' : '🇺🇸 US';
    $('btn-sound').textContent = state.settings.soundOn ? '🔊 الصوت' : '🔇 صامت';

    updateTranslationDisplay();
  }

  function updateTranslationDisplay() {
    if (!currentWord) return;
    const show = state.settings.showTranslation || peekCurrent;

    if (roundMode === 'spell') {
      const spTrans = $('spell-translation');
      const spPeek = $('spell-peek-btn');
      spTrans.textContent = currentWord.ar;
      spTrans.classList.toggle('hidden', !show);
      spPeek.classList.toggle('hidden', show);
      return;
    }

    centerTrans.textContent = currentWord.ar;
    centerTrans.classList.toggle('hidden', !show);
    peekBtn.classList.toggle('hidden', show);

    // تحديث الترجمة أسفل كلمات نمط صورة ← كلمة أيضًا عند تفعيلها
    if (roundMode === 'pic2word') {
      document.querySelectorAll('.quad-word-ar').forEach((el) => {
        el.classList.toggle('hidden', !state.settings.showTranslation);
      });
    }
  }

  function toast(text) {
    const el = $('toast-pop');
    el.textContent = text;
    el.classList.remove('hidden');
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
    setTimeout(() => el.classList.add('hidden'), 900);
  }

  function registerSuccess() {
    state.score += 1;
    state.streak += 1;
    state.correctTotal += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;

    const modeKey = state.settings.mode;
    if (state.streak > (state.bestByMode[modeKey] || 0)) {
      state.bestByMode[modeKey] = state.streak;
    }
    if (!state.mastered.includes(currentWord.id)) {
      state.mastered.push(currentWord.id);
    }
    state.missed = state.missed.filter((id) => id !== currentWord.id);
    StorageAPI.save(state);

    if (state.streak > 0 && state.streak % 10 === 0) {
      AudioAPI.playMilestone(state.settings.soundOn);
      toast(`رائع! سلسلة ${state.streak} ★`);
    } else {
      AudioAPI.playCorrect(state.settings.soundOn);
    }
    updateHUD();
  }

  function registerWrong() {
    state.streak = 0;
    state.wrongTotal += 1;
    if (!state.missed.includes(currentWord.id)) {
      state.missed.push(currentWord.id);
    }
    StorageAPI.save(state);
    AudioAPI.playWrong(state.settings.soundOn);
    updateHUD();
  }

  function startRound() {
    locked = false;
    peekCurrent = false;
    roundCount += 1;
    currentWord = pickNextWord();

    if (roundCount % 4 === 1) applyPalette(Math.floor(roundCount / 4));

    if (state.settings.mode === 'mixed') {
      const cycle = ['word2pic', 'pic2word', 'listen'];
      roundMode = cycle[roundCount % cycle.length];
    } else {
      roundMode = state.settings.mode;
    }

    if (roundMode === 'spell') {
      quadBoard.classList.add('hidden');
      centerStage.classList.add('hidden');
      spellBoard.classList.remove('hidden');
      setupSpellRound();
      updateHUD();
      AudioAPI.speak(currentWord.en, state.settings.accent, state.settings.soundOn);
      return;
    }

    spellBoard.classList.add('hidden');
    quadBoard.classList.remove('hidden');
    centerStage.classList.remove('hidden');

    const distractors = pickDistractors(currentWord, 3);
    options = [currentWord, ...distractors].sort(() => Math.random() - 0.5);

    // بناء المنتصف
    if (roundMode === 'word2pic') {
      centerContent.className = 'center-word';
      centerContent.textContent = currentWord.en;
    } else if (roundMode === 'pic2word') {
      centerContent.className = 'center-pic-badge';
      centerContent.innerHTML = renderVisual(currentWord);
    } else {
      centerContent.className = 'center-audio-btn';
      centerContent.textContent = '🔊';
    }

    // بناء اللوحات الأربع
    document.querySelectorAll('.quad').forEach((btn, idx) => {
      const w = options[idx];
      btn.className = `quad q${idx}`;
      btn.disabled = false;

      if (roundMode === 'pic2word') {
        btn.innerHTML = `
          <span class="quad-key">${idx + 1}</span>
          <span class="quad-word-en" dir="ltr" lang="en">${w.en}</span>
          <span class="quad-word-ar ${state.settings.showTranslation ? '' : 'hidden'}" dir="rtl">${w.ar}</span>
        `;
      } else {
        btn.innerHTML = `
          <span class="quad-key">${idx + 1}</span>
          <div class="visual-wrap">${renderVisual(w)}</div>
        `;
      }
    });

    updateHUD();
    AudioAPI.speak(currentWord.en, state.settings.accent, state.settings.soundOn);
  }

  function handleChoice(idx) {
    if (locked || roundMode === 'spell') return;
    const btn = document.querySelector(`.quad[data-index="${idx}"]`);
    const picked = options[idx];
    if (!btn || !picked || btn.classList.contains('wrong')) return;

    if (picked.id === currentWord.id) {
      locked = true;
      btn.classList.add('correct');
      if (roundMode === 'listen') {
        centerContent.className = 'center-word';
        centerContent.textContent = currentWord.en;
      }
      registerSuccess();
      setTimeout(startRound, 850);
    } else {
      btn.classList.add('wrong');
      btn.disabled = true;
      registerWrong();
    }
  }

  /* =============== نمط التهجئة =============== */
  function setupSpellRound() {
    $('spell-audio-btn').innerHTML = renderVisual(currentWord);
    const chars = [...currentWord.en];
    spellAnswer = chars.map((ch) => (/[a-z]/i.test(ch) ? '' : ch));
    const letters = chars.filter((ch) => /[a-z]/i.test(ch)).map((ch) => ch.toLowerCase());
    spellTiles = letters
      .map((ch, id) => ({ id, ch, used: false }))
      .sort(() => Math.random() - 0.5);
    renderSpell();
  }

  function renderSpell() {
    const slotsEl = $('spell-slots');
    slotsEl.innerHTML = '';
    spellAnswer.forEach((val, idx) => {
      const targetCh = currentWord.en[idx];
      const div = document.createElement('button');
      div.type = 'button';
      if (!/[a-z]/i.test(targetCh)) {
        div.className = 'spell-slot sep';
        div.textContent = targetCh;
        div.disabled = true;
      } else {
        div.className = 'spell-slot' + (val ? ' filled' : '');
        div.textContent = val;
        div.onclick = () => removeSpellChar(idx);
      }
      slotsEl.appendChild(div);
    });

    const bankEl = $('spell-bank');
    bankEl.innerHTML = '';
    spellTiles.forEach((tile) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'letter-tile';
      btn.textContent = tile.ch;
      btn.disabled = tile.used || locked;
      btn.onclick = () => pickSpellTile(tile.id);
      bankEl.appendChild(btn);
    });
  }

  function pickSpellTile(tileId) {
    if (locked) return;
    const tile = spellTiles.find((t) => t.id === tileId && !t.used);
    const slotIdx = spellAnswer.findIndex((v) => v === '');
    if (!tile || slotIdx === -1) return;
    tile.used = true;
    spellAnswer[slotIdx] = tile.ch;
    renderSpell();
    if (!spellAnswer.includes('')) checkSpellAnswer();
  }

  function removeSpellChar(slotIdx) {
    if (locked) return;
    const ch = spellAnswer[slotIdx];
    if (!ch) return;
    const tile = spellTiles.find((t) => t.used && t.ch === ch);
    if (tile) tile.used = false;
    spellAnswer[slotIdx] = '';
    renderSpell();
  }

  function checkSpellAnswer() {
    const attempt = spellAnswer.join('').toLowerCase();
    const target = currentWord.en.toLowerCase();
    const slotEls = document.querySelectorAll('.spell-slot:not(.sep)');
    if (attempt === target) {
      locked = true;
      slotEls.forEach((el) => el.classList.add('right'));
      registerSuccess();
      AudioAPI.speak(currentWord.en, state.settings.accent, state.settings.soundOn);
      setTimeout(startRound, 1000);
    } else {
      slotEls.forEach((el) => el.classList.add('wrong'));
      registerWrong();
      setTimeout(() => {
        spellTiles.forEach((t) => (t.used = false));
        spellAnswer = [...currentWord.en].map((ch) => (/[a-z]/i.test(ch) ? '' : ch));
        renderSpell();
      }, 550);
    }
  }

  /* =============== النوافذ والأقسام =============== */
  function openModal(id) {
    if (id === 'category-modal') buildCategoryGrid();
    if (id === 'records-modal') buildRecords();
    if (id === 'stats-modal') buildStats();
    if (id === 'mode-modal') {
      document.querySelectorAll('.mode-card').forEach((b) =>
        b.classList.toggle('active', b.dataset.mode === state.settings.mode)
      );
    }
    $(id).classList.remove('hidden');
  }

  function closeModals() {
    document.querySelectorAll('.modal').forEach((m) => m.classList.add('hidden'));
  }

  function buildCategoryGrid() {
    const grid = $('category-grid');
    grid.innerHTML = '';
    CATEGORIES.forEach((c) => {
      const count = c.id === 'all' ? WORDS.length : WORDS.filter((w) => w.cat === c.id).length;
      const done = c.id === 'all'
        ? state.mastered.length
        : WORDS.filter((w) => w.cat === c.id && state.mastered.includes(w.id)).length;
      const btn = document.createElement('button');
      btn.className = 'cat-btn' + (state.settings.category === c.id ? ' active' : '');
      btn.innerHTML = `<span>${c.icon} ${c.name}</span><small>أُتقنت: ${done} / ${count}</small>`;
      btn.onclick = () => {
        state.settings.category = c.id;
        StorageAPI.save(state);
        closeModals();
        updateHUD();
        if (gameScreen.classList.contains('active')) startRound();
      };
      grid.appendChild(btn);
    });
  }

  function buildRecords() {
    const el = $('records-body');
    el.innerHTML = Object.entries(MODE_META).map(([k, meta]) => `
      <div class="stat-box">
        <strong>${state.bestByMode[k] || 0}</strong>
        <span>${meta.label} ${meta.name}</span>
      </div>
    `).join('');
  }

  function buildStats() {
    const total = state.correctTotal + state.wrongTotal;
    const acc = total ? Math.round((state.correctTotal / total) * 100) : 0;
    $('stats-body').innerHTML = `
      <div class="stat-box"><strong>${state.score}</strong><span>إجمالي النقاط</span></div>
      <div class="stat-box"><strong>${state.bestStreak}</strong><span>أطول سلسلة</span></div>
      <div class="stat-box"><strong>${state.mastered.length}/${WORDS.length}</strong><span>كلمات متقَنة</span></div>
      <div class="stat-box"><strong>${acc}%</strong><span>دقة الإجابات</span></div>
    `;
  }

  /* =============== ربط الأحداث =============== */
  function toggleTranslation() {
    state.settings.showTranslation = !state.settings.showTranslation;
    StorageAPI.save(state);
    updateHUD();
  }

  function toggleAccent() {
    state.settings.accent = state.settings.accent === 'en-US' ? 'en-GB' : 'en-US';
    StorageAPI.save(state);
    updateHUD();
    if (currentWord) AudioAPI.speak(currentWord.en, state.settings.accent, state.settings.soundOn);
  }

  $('play-btn').onclick = () => {
    homeScreen.classList.remove('active');
    gameScreen.classList.add('active');
    startRound();
  };

  $('btn-home').onclick = () => {
    gameScreen.classList.remove('active');
    homeScreen.classList.add('active');
    updateHUD();
  };

  $('btn-mode-switch').onclick = () => openModal('mode-modal');
  $('home-trans-toggle').onclick = toggleTranslation;
  $('btn-trans-toggle').onclick = toggleTranslation;
  $('home-accent-toggle').onclick = toggleAccent;
  $('btn-accent').onclick = toggleAccent;

  $('btn-sound').onclick = () => {
    state.settings.soundOn = !state.settings.soundOn;
    StorageAPI.save(state);
    updateHUD();
  };

  $('center-trigger').onclick = () => {
    if (currentWord) AudioAPI.speak(currentWord.en, state.settings.accent, state.settings.soundOn);
  };
  $('spell-audio-btn').onclick = () => {
    if (currentWord) AudioAPI.speak(currentWord.en, state.settings.accent, state.settings.soundOn);
  };

  peekBtn.onclick = () => { peekCurrent = true; updateTranslationDisplay(); };
  $('spell-peek-btn').onclick = () => { peekCurrent = true; updateTranslationDisplay(); };

  document.querySelectorAll('.quad').forEach((b) => {
    b.addEventListener('click', () => handleChoice(Number(b.dataset.index)));
  });

  document.querySelectorAll('.mode-card').forEach((b) => {
    b.onclick = () => {
      state.settings.mode = b.dataset.mode;
      StorageAPI.save(state);
      closeModals();
      startRound();
    };
  });

  $('spell-clear').onclick = () => {
    if (locked) return;
    spellTiles.forEach((t) => (t.used = false));
    spellAnswer = [...currentWord.en].map((ch) => (/[a-z]/i.test(ch) ? '' : ch));
    renderSpell();
  };

  $('spell-hint').onclick = () => {
    if (locked) return;
    const idx = spellAnswer.findIndex((v) => v === '');
    if (idx === -1) return;
    const need = currentWord.en[idx].toLowerCase();
    const tile = spellTiles.find((t) => !t.used && t.ch === need);
    if (tile) pickSpellTile(tile.id);
  };

  $('spell-skip').onclick = () => { if (!locked) startRound(); };

  $('btn-reset-progress').onclick = () => {
    if (confirm('هل تريد مسح جميع النقاط والتقدّم؟')) {
      state = StorageAPI.reset();
      closeModals();
      updateHUD();
    }
  };

  document.querySelectorAll('[data-open]').forEach((el) => {
    el.addEventListener('click', () => openModal(el.dataset.open));
  });
  document.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModals));
  document.querySelectorAll('.modal').forEach((m) => {
    m.addEventListener('click', (e) => { if (e.target === m) closeModals(); });
  });

  document.addEventListener('keydown', (e) => {
    if (!gameScreen.classList.contains('active')) return;
    if (['1', '2', '3', '4'].includes(e.key)) handleChoice(Number(e.key) - 1);
    else if (e.key.toLowerCase() === 'r' && currentWord) {
      AudioAPI.speak(currentWord.en, state.settings.accent, state.settings.soundOn);
    } else if (e.key.toLowerCase() === 't') toggleTranslation();
    else if (e.key.toLowerCase() === 'p') { peekCurrent = true; updateTranslationDisplay(); }
    else if (e.key === 'Escape') closeModals();
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  updateHUD();
})();
