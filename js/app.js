/**
 * هسته منطق وب‌اپلیکیشن بازی کلمه‌سازی اول دبستان
 * نسخه تکمیلی با پشتیبانی از کیبورد، کشیدن و رها کردن (Drag & Drop)، و پیش‌نمایش کلمات
 */

class WordGameApp {
  constructor() {
    this.selectedLetterIds = new Set();
    this.currentMode = 'builder'; // 'builder', 'missing', 'sandbox', 'notebook'
    this.availableWords = [];
    this.currentWord = null;
    this.placedTiles = []; // حروف چیده شده در جورچین
    this.remainingTiles = []; // حروف باقیمانده در مخزن
    this.score = 0;
    this.streak = 0;
    this.discoveredWords = new Set(); // کلمات حل شده ذخیره در حافظه

    // وضعیت بازی جای خالی
    this.missingGame = {
      word: null,
      missingIndex: 0,
      options: []
    };

    // وضعیت کارگاه آزاد
    this.sandboxTiles = [];

    this.init();
  }

  init() {
    this.loadState();
    this.renderCurriculumPresets();
    this.renderLettersGrid();

    // اگر هیچ نشانه‌ای انتخاب نشده بود، پیش‌فرض تا درس ۳ را انتخاب کن
    if (this.selectedLetterIds.size === 0) {
      this.applyLessonPreset(3);
    } else {
      this.updateAvailableWords();
    }

    this.setupEventListeners();
    this.setupKeyboardSupport();
    this.startNewRound();
    this.updateStatsUI();
  }

  // بارگذاری داده‌ها از LocalStorage
  loadState() {
    try {
      const savedLetters = localStorage.getItem('grade1_selected_letters');
      if (savedLetters) {
        const arr = JSON.parse(savedLetters);
        this.selectedLetterIds = new Set(arr);
      }

      const savedWords = localStorage.getItem('grade1_discovered_words');
      if (savedWords) {
        this.discoveredWords = new Set(JSON.parse(savedWords));
      }

      const savedScore = localStorage.getItem('grade1_score');
      if (savedScore) {
        this.score = parseInt(savedScore, 10) || 0;
      }
    } catch (e) {
      console.warn("Storage load error:", e);
    }
  }

  saveState() {
    try {
      localStorage.setItem('grade1_selected_letters', JSON.stringify([...this.selectedLetterIds]));
      localStorage.setItem('grade1_discovered_words', JSON.stringify([...this.discoveredWords]));
      localStorage.setItem('grade1_score', this.score.toString());
    } catch (e) {
      console.warn("Storage save error:", e);
    }
  }

  // تبدیل اعداد به ارقام فارسی
  toPersianDigits(n) {
    if (n === undefined || n === null) return '۰';
    const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return n.toString().replace(/\d/g, x => farsiDigits[x]);
  }

  // =========================================================================
  // موتور هوشمند تعیین شکل صحیح حروف فارسی (اول، وسط، آخر چسبان، آخر تنها)
  // منطبق بر رسم‌الخط کتاب فارسی اول دبستان
  // =========================================================================
  shapeSingleTile(char, connectsPrev, connectsNext) {
    // حروف چهارشکلی کتاب اول دبستان: هـ ـهـ ـه ه | عـ ـعـ ـع ع | غـ ـغـ ـغ غ
    const FOUR_FORM = new Set(['ه', 'ع', 'غ']);
    // حروف دوشکلی (غیرآخر با کشیده، آخر کامل)
    const TWO_FORM = new Set([
      'ب', 'پ', 'ت', 'ث', 'ج', 'چ', 'ح', 'خ',
      'س', 'ش', 'ص', 'ض', 'ف', 'ق', 'ک', 'گ',
      'ل', 'م', 'ن', 'ی'
    ]);

    if (char === 'ای') {
      return connectsNext ? 'ایـ' : 'ای';
    }
    if (char === 'او') {
      return 'او';
    }
    if (FOUR_FORM.has(char)) {
      if (connectsPrev && connectsNext) return 'ـ' + char + 'ـ';
      if (!connectsPrev && connectsNext) return char + 'ـ';
      if (connectsPrev && !connectsNext) return 'ـ' + char;
      return char;
    }
    if (TWO_FORM.has(char)) {
      return connectsNext ? char + 'ـ' : char;
    }
    // حروف تک‌شکلی (آ، ا، د، ذ، ر، ز، ژ، و، ط، ظ)
    return char;
  }

  // محاسبه آرایه شکل صحیح کارت‌های یک کلمه (با در نظر گرفتن نیم‌فاصله مثل لک‌لک و ذره‌بین)
  getShapedTiles(tiles, fullWord = '') {
    const LEFT_JOINERS = new Set([
      'ب', 'پ', 'ت', 'ث', 'ج', 'چ', 'ح', 'خ',
      'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ',
      'ف', 'ق', 'ک', 'گ', 'ل', 'م', 'ن', 'ه', 'ی'
    ]);

    // تشخیص جای نیم‌فاصله یا فاصله در کلمات مرکب (مثل لک‌لک و ذره‌بین)
    const breakAfter = new Array(tiles.length).fill(false);
    if (fullWord) {
      let cursor = 0;
      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        const foundAt = fullWord.indexOf(t, cursor);
        if (foundAt !== -1) {
          cursor = foundAt + t.length;
          const nextCh = fullWord[cursor];
          if (nextCh === '\u200c' || nextCh === ' ') {
            breakAfter[i] = true;
            cursor++;
          }
        }
      }
    }

    return tiles.map((char, idx) => {
      const hasPrev = idx > 0 && !breakAfter[idx - 1];
      const hasNext = idx < tiles.length - 1 && !breakAfter[idx];

      let prevJoins = false;
      if (hasPrev) {
        const prevTile = tiles[idx - 1];
        const prevLastChar = prevTile[prevTile.length - 1];
        prevJoins = LEFT_JOINERS.has(prevLastChar);
      }

      const lastChar = char[char.length - 1];
      const selfJoinsLeft = LEFT_JOINERS.has(lastChar);
      const connectsNext = hasNext && selfJoinsLeft;

      return {
        char: char,
        display: this.shapeSingleTile(char, prevJoins, connectsNext),
        connectsPrev: prevJoins,
        connectsNext: connectsNext
      };
    });
  }

  // تولید دکمه‌های پیش‌تنظیم درس‌های کتاب فارسی
  renderCurriculumPresets() {
    const container = document.getElementById('lesson-presets-container');
    if (!container) return;

    const quickPresets = [
      { label: "درس ۱ (آ، ب)", maxLesson: 1 },
      { label: "تا درس ۲ (اَ، د)", maxLesson: 2 },
      { label: "تا درس ۳ (م، س)", maxLesson: 3 },
      { label: "تا درس ۴ (او، ت)", maxLesson: 4 },
      { label: "تا درس ۵ (ر، ن)", maxLesson: 5 },
      { label: "تا درس ۶ (ای، ز)", maxLesson: 6 },
      { label: "تا درس ۷ (اِ، ش)", maxLesson: 7 },
      { label: "تا درس ۸ (ی، اُ)", maxLesson: 8 },
      { label: "تا درس ۹ (ک، و)", maxLesson: 9 },
      { label: "تا درس ۱۰ (پ، گ)", maxLesson: 10 },
      { label: "تا درس ۱۱ (ف، خ)", maxLesson: 11 },
      { label: "تا درس ۱۲ (ق، ل)", maxLesson: 12 },
      { label: "تا درس ۱۳ (ج، وِ استثنا)", maxLesson: 13 },
      { label: "تا درس ۱۴ (هـ، چ)", maxLesson: 14 },
      { label: "کل نشانه‌های ۱ (تا ۱۵: ژ، خوا)", maxLesson: 15 },
      { label: "تا درس ۱۶ (تشدید)", maxLesson: 16 },
      { label: "تا درس ۱۸ (ص، ذ، ع، ث)", maxLesson: 18 },
      { label: "تا درس ۲۰ (ح، ض، ط)", maxLesson: 20 },
      { label: "تمام ۲۲ درس (تا غ، ظ)", maxLesson: 22 }
    ];

    container.innerHTML = quickPresets.map(preset => `
      <button class="preset-btn" data-lesson="${preset.maxLesson}">
        <span class="icon">📖</span> ${preset.label}
      </button>
    `).join('');

    container.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const maxL = parseInt(btn.dataset.lesson, 10);
        this.applyLessonPreset(maxL);
        window.soundEngine.playPop(580);
      });
    });
  }

  // انتخاب خودکار نشانه‌ها تا یک درس مشخص
  applyLessonPreset(maxLesson) {
    this.selectedLetterIds.clear();
    ALL_LETTERS.forEach(letter => {
      if (letter.lesson <= maxLesson) {
        this.selectedLetterIds.add(letter.id);
      }
    });

    this.saveState();
    this.syncLetterChipsUI();
    this.updateAvailableWords();
    this.startNewRound();
  }

  // رندر شبکه تک‌تک نشانه‌ها جهت انتخاب دستی
  renderLettersGrid() {
    const group1Container = document.getElementById('letters-group-1');
    const group2Container = document.getElementById('letters-group-2');

    if (!group1Container || !group2Container) return;

    const createChip = (letter) => `
      <button class="letter-chip ${this.selectedLetterIds.has(letter.id) ? 'active' : ''} ${letter.isVowel ? 'vowel' : ''}" 
              data-id="${letter.id}" title="${letter.name} (درس ${letter.lesson})">
        <span class="letter-display">${letter.display}</span>
        <span class="letter-name">${letter.id}</span>
      </button>
    `;

    group1Container.innerHTML = ALL_LETTERS.filter(l => l.group === 1).map(createChip).join('');
    group2Container.innerHTML = ALL_LETTERS.filter(l => l.group === 2).map(createChip).join('');

    // ثبت رویداد کلیک روی هر نشانه
    document.querySelectorAll('.letter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const id = chip.dataset.id;
        if (this.selectedLetterIds.has(id)) {
          this.selectedLetterIds.delete(id);
        } else {
          this.selectedLetterIds.add(id);
        }
        window.soundEngine.playPop(480);
        this.saveState();
        this.syncLetterChipsUI();
        this.updateAvailableWords();
        this.startNewRound();
      });
    });
  }

  // همگام‌سازی وضعیت ظاهری چیپ‌های نشانه‌ها
  syncLetterChipsUI() {
    document.querySelectorAll('.letter-chip').forEach(chip => {
      const id = chip.dataset.id;
      if (this.selectedLetterIds.has(id)) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });
  }

  // محاسبه کلماتی که با حروف انتخاب‌شده قابل ساخت هستند
  updateAvailableWords() {
    this.availableWords = WORDS_DATABASE.filter(w => {
      // آیا تمام نشانه‌های مورد نیاز این کلمه در نشانه‌های فعال دانش‌آموز وجود دارد؟
      return w.reqLetters.every(req => this.selectedLetterIds.has(req));
    });

    // به‌روزرسانی برچسب‌ها در رابط کاربری
    const countEl = document.getElementById('active-words-count');
    if (countEl) {
      countEl.textContent = this.toPersianDigits(this.availableWords.length);
    }

    const badgeEl = document.getElementById('letters-count-badge');
    if (badgeEl) {
      badgeEl.textContent = `${this.toPersianDigits(this.selectedLetterIds.size)} نشانه انتخاب شده`;
    }

    // پیش‌نمایش لیست کلمات فعال در مودال تنظیمات
    this.renderSettingsWordListPreview();

    // بررسی خالی بودن
    const warningEl = document.getElementById('no-words-warning');
    if (warningEl) {
      if (this.availableWords.length === 0) {
        warningEl.classList.remove('hidden');
      } else {
        warningEl.classList.add('hidden');
      }
    }

    this.renderNotebook();
  }

  // نمایش لیست کلمات فعال در پنجره تنظیمات برای معلمان و اولیاء
  renderSettingsWordListPreview() {
    const previewContainer = document.getElementById('settings-words-preview-list');
    if (!previewContainer) return;

    if (this.availableWords.length === 0) {
      previewContainer.innerHTML = `<span style="color: #94a3b8; font-size: 0.9rem;">هنوز کلمه‌ای با این نشانه‌ها فعال نشده است.</span>`;
      return;
    }

    previewContainer.innerHTML = this.availableWords.map(w => `
      <span class="preview-word-tag" title="درس ${w.lesson}">
        ${w.emoji} ${w.vocalized || w.word}
      </span>
    `).join(' ');
  }

  setupEventListeners() {
    // تب‌های انتخاب حالت بازی (فقط بخش فارسی)
    document.querySelectorAll('#section-farsi .mode-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        if (mode) {
          this.switchMode(mode);
          window.soundEngine.playPop(520);
        }
      });
    });

    // باز و بسته کردن پنل انتخاب نشانه‌ها (Modal)
    const toggleSettingsBtn = document.getElementById('toggle-settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettingsBtn = document.getElementById('close-settings-btn');

    if (toggleSettingsBtn && settingsModal) {
      toggleSettingsBtn.addEventListener('click', () => {
        settingsModal.classList.add('open');
        window.soundEngine.playPop(600);
      });
    }

    if (closeSettingsBtn && settingsModal) {
      closeSettingsBtn.addEventListener('click', () => {
        settingsModal.classList.remove('open');
        window.soundEngine.playPop(420);
      });
    }

    // دکمه‌های انتخاب همه / پاک کردن همه
    const selectAllBtn = document.getElementById('select-all-letters-btn');
    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', () => {
        ALL_LETTERS.forEach(l => this.selectedLetterIds.add(l.id));
        this.saveState();
        this.syncLetterChipsUI();
        this.updateAvailableWords();
        this.startNewRound();
        window.soundEngine.playPop(650);
      });
    }

    const clearAllBtn = document.getElementById('clear-all-letters-btn');
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', () => {
        this.selectedLetterIds.clear();
        this.saveState();
        this.syncLetterChipsUI();
        this.updateAvailableWords();
        this.startNewRound();
        window.soundEngine.playPop(350);
      });
    }

    // دکمه کلمه بعدی
    const nextBtn = document.getElementById('next-word-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.startNewRound();
        window.soundEngine.playPop(500);
      });
    }

    // دکمه تلفظ کلمه
    const speakerBtn = document.getElementById('speak-btn');
    if (speakerBtn) {
      speakerBtn.addEventListener('click', () => {
        if (this.currentWord) {
          window.soundEngine.speakWord(this.currentWord.word);
        }
      });
    }

    // دکمه راهنما (لامپ جادویی)
    const hintBtn = document.getElementById('hint-btn');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        this.giveHint();
      });
    }

    // دکمه بازنشانی حروف کلمه فعلی
    const resetWordBtn = document.getElementById('reset-word-btn');
    if (resetWordBtn) {
      resetWordBtn.addEventListener('click', () => {
        this.resetCurrentTiles();
        window.soundEngine.playPop(400);
      });
    }

    // دکمه‌های کنترل صوت
    const soundToggle = document.getElementById('toggle-sound-btn');
    if (soundToggle) {
      soundToggle.addEventListener('click', () => {
        const active = window.soundEngine.toggleSound();
        soundToggle.classList.toggle('muted', !active);
        soundToggle.title = active ? "صدا فعال است" : "صدا قطع است";
      });
    }

    const voiceToggle = document.getElementById('toggle-voice-btn');
    if (voiceToggle) {
      voiceToggle.addEventListener('click', () => {
        const active = window.soundEngine.toggleVoice();
        voiceToggle.classList.toggle('muted', !active);
        voiceToggle.title = active ? "تلفظ خودکار فعال است" : "تلفظ خودکار قطع است";
      });
    }

    // دکمه‌های کارگاه کلمه‌سازی آزاد (سفره کلمات)
    const sandboxCheckBtn = document.getElementById('sandbox-check-btn');
    if (sandboxCheckBtn) {
      sandboxCheckBtn.addEventListener('click', () => {
        this.checkSandboxWord();
      });
    }

    const sandboxClearBtn = document.getElementById('sandbox-clear-btn');
    if (sandboxClearBtn) {
      sandboxClearBtn.addEventListener('click', () => {
        this.clearSandbox();
      });
    }
  }

  // پشتیبانی از تایپ با صفحه‌کلید (Keyboard typing)
  setupKeyboardSupport() {
    window.addEventListener('keydown', (e) => {
      // فقط زمانی که مودال باز نیست
      const modal = document.getElementById('settings-modal');
      if (modal && modal.classList.contains('open')) return;

      if (this.currentMode === 'builder') {
        if (e.key === 'Backspace') {
          // بازگرداندن آخرین حرف قرار داده شده
          for (let i = this.placedTiles.length - 1; i >= 0; i--) {
            if (this.placedTiles[i]) {
              this.returnTileFromSlot(i);
              break;
            }
          }
        } else if (e.key === 'Enter') {
          // اگر کلمه کامل شده بود، دکمه کلمه بعدی
          const banner = document.getElementById('celebration-banner');
          if (banner && !banner.classList.contains('hidden')) {
            this.startNewRound();
          }
        } else {
          // تطبیق کلید فشرده شده با حروف مخزن (با اولویت شکل مناسب خانه خالی بعدی)
          const typedChar = e.key;
          const emptyIdx = this.placedTiles.findIndex(t => t === null);
          let matchIndex = -1;
          if (emptyIdx !== -1 && this.currentShapedTiles && this.currentShapedTiles[emptyIdx]) {
            const expectedDisplay = this.currentShapedTiles[emptyIdx].display;
            matchIndex = this.remainingTiles.findIndex(t => t.char === typedChar && t.display === expectedDisplay);
          }
          if (matchIndex === -1) {
            matchIndex = this.remainingTiles.findIndex(t => t.char === typedChar);
          }
          if (matchIndex !== -1) {
            this.placeTile(this.remainingTiles[matchIndex].id);
          }
        }
      }
    });
  }

  switchMode(mode) {
    if (!mode) return;
    this.currentMode = mode;

    document.querySelectorAll('#section-farsi .mode-tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });

    document.querySelectorAll('#section-farsi .game-view-panel').forEach(panel => {
      panel.classList.add('hidden');
    });

    const activePanel = document.getElementById(`view-${mode}`);
    if (activePanel) {
      activePanel.classList.remove('hidden');
    }

    if (mode === 'builder') {
      this.initBuilderRound();
    } else if (mode === 'missing') {
      this.initMissingRound();
    } else if (mode === 'sandbox') {
      this.initSandbox();
    } else if (mode === 'notebook') {
      this.renderNotebook();
    }
  }

  startNewRound() {
    if (this.availableWords.length === 0) return;

    if (this.currentMode === 'builder') {
      this.initBuilderRound();
    } else if (this.currentMode === 'missing') {
      this.initMissingRound();
    }
  }

  // --- حالت ۱: جورچین کلمه‌سازی (Builder) ---
  initBuilderRound() {
    if (this.availableWords.length === 0) return;

    // انتخاب یک کلمه تصادفی با اولویت کلماتی که هنوز حل نشده‌اند
    const unsolved = this.availableWords.filter(w => !this.discoveredWords.has(w.word));
    const pool = unsolved.length > 0 ? unsolved : this.availableWords;
    this.currentWord = pool[Math.floor(Math.random() * pool.length)];

    // آماده‌سازی خانه‌ها و شکل صحیح حروف (اول، وسط، آخر)
    this.currentShapedTiles = this.getShapedTiles(this.currentWord.tiles, this.currentWord.word);
    this.placedTiles = new Array(this.currentShapedTiles.length).fill(null);

    // به هم ریختن حروف (Scramble)
    const shuffled = this.currentShapedTiles.map((item, originalIndex) => ({
      id: Math.random().toString(36).substring(2, 9),
      char: item.char,
      display: item.display,
      originalIndex: originalIndex
    }));

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    this.remainingTiles = shuffled;
    this.renderBuilderUI();
    this.hideCelebration();
  }

  renderBuilderUI() {
    if (!this.currentWord) return;

    // نمایش اطلاعات و راهنمای کلمه
    const emojiEl = document.getElementById('target-emoji');
    const hintEl = document.getElementById('target-hint');
    const lessonEl = document.getElementById('target-lesson-tag');

    if (emojiEl) emojiEl.textContent = this.currentWord.emoji;
    if (hintEl) hintEl.textContent = this.currentWord.hint;
    if (lessonEl) lessonEl.textContent = `درس ${this.toPersianDigits(this.currentWord.lesson)}`;

    // رندر خانه‌های کلمه (Slots)
    const slotsContainer = document.getElementById('word-slots-container');
    if (slotsContainer) {
      slotsContainer.innerHTML = this.placedTiles.map((tile, index) => {
        if (tile) {
          return `
            <div class="word-slot filled bounce-in" data-index="${index}" title="لمس کن تا برگردد">
              <span class="slot-letter">${tile.display}</span>
            </div>
          `;
        } else {
          return `
            <div class="word-slot empty" data-index="${index}">
              <span class="slot-dot">•</span>
            </div>
          `;
        }
      }).join('');

      // بازگرداندن حرف هنگام لمس خانه پر شده
      slotsContainer.querySelectorAll('.word-slot.filled').forEach(slot => {
        slot.addEventListener('click', () => {
          const idx = parseInt(slot.dataset.index, 10);
          this.returnTileFromSlot(idx);
        });
      });

      // پشتیبانی از درگ اند دراپ در خانه‌ها
      slotsContainer.querySelectorAll('.word-slot').forEach(slot => {
        slot.addEventListener('dragover', (e) => e.preventDefault());
        slot.addEventListener('drop', (e) => {
          e.preventDefault();
          const tileId = e.dataTransfer.getData('text/plain');
          if (tileId) this.placeTile(tileId);
        });
      });
    }

    // رندر مخزن حروف باقیمانده (Letter Pool)
    const poolContainer = document.getElementById('letter-pool-container');
    if (poolContainer) {
      poolContainer.innerHTML = this.remainingTiles.map(tile => `
        <button class="tile-btn pop-in" data-tile-id="${tile.id}" draggable="true">
          <span class="tile-char">${tile.display}</span>
        </button>
      `).join('');

      poolContainer.querySelectorAll('.tile-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const tileId = btn.dataset.tileId;
          this.placeTile(tileId);
        });

        btn.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', btn.dataset.tileId);
        });
      });
    }

    // رندر بخش و صداکشی
    this.renderSyllablesAndSounds();
  }

  placeTile(tileId) {
    const tileIndex = this.remainingTiles.findIndex(t => t.id === tileId);
    if (tileIndex === -1) return;

    // پیدا کردن اولین خانه خالی
    const emptySlotIndex = this.placedTiles.findIndex(t => t === null);
    if (emptySlotIndex === -1) return;

    const [tile] = this.remainingTiles.splice(tileIndex, 1);
    this.placedTiles[emptySlotIndex] = tile;

    window.soundEngine.playSnap();
    this.renderBuilderUI();

    // بررسی تکمیل کلمه
    if (!this.placedTiles.includes(null)) {
      this.checkBuilderWord();
    }
  }

  returnTileFromSlot(slotIndex) {
    const tile = this.placedTiles[slotIndex];
    if (!tile) return;

    this.placedTiles[slotIndex] = null;
    this.remainingTiles.push(tile);

    window.soundEngine.playPop(380);
    this.renderBuilderUI();
  }

  resetCurrentTiles() {
    this.placedTiles.forEach(tile => {
      if (tile) this.remainingTiles.push(tile);
    });
    this.placedTiles = new Array(this.currentWord.tiles.length).fill(null);
    this.renderBuilderUI();
  }

  // بررسی درستی کلمه در حالت جورچین (تطابق حرف و شکل درست غیرآخر/آخر)
  checkBuilderWord() {
    const constructedDisplay = this.placedTiles.map(t => t.display).join('|');
    const targetDisplay = this.currentShapedTiles.map(t => t.display).join('|');

    if (constructedDisplay === targetDisplay) {
      this.handleSuccess(this.currentWord);
    } else {
      window.soundEngine.playSoftError();
      const slotsContainer = document.getElementById('word-slots-container');
      if (slotsContainer) {
        slotsContainer.classList.add('shake');
        setTimeout(() => slotsContainer.classList.remove('shake'), 600);
      }
    }
  }

  // کمک جادویی (راهنما)
  giveHint() {
    if (!this.currentWord || !this.currentShapedTiles) return;

    let targetIndex = -1;
    for (let i = 0; i < this.currentShapedTiles.length; i++) {
      const expectedDisplay = this.currentShapedTiles[i].display;
      if (!this.placedTiles[i] || this.placedTiles[i].display !== expectedDisplay) {
        targetIndex = i;
        break;
      }
    }

    if (targetIndex === -1) return;

    if (this.placedTiles[targetIndex]) {
      this.returnTileFromSlot(targetIndex);
    }

    const expectedDisplay = this.currentShapedTiles[targetIndex].display;
    const matchIndex = this.remainingTiles.findIndex(t => t.display === expectedDisplay);

    if (matchIndex !== -1) {
      const [tile] = this.remainingTiles.splice(matchIndex, 1);
      this.placedTiles[targetIndex] = tile;
      window.soundEngine.playHint();
      this.renderBuilderUI();

      if (!this.placedTiles.includes(null)) {
        this.checkBuilderWord();
      }
    }
  }

  // نمایش بخش‌ها و صداکشی کلمه
  renderSyllablesAndSounds() {
    const container = document.getElementById('word-breakdown-container');
    if (!container || !this.currentWord) return;

    const syllablesHtml = this.currentWord.syllables.map(s => `
      <span class="syllable-badge">${s}</span>
    `).join(' <span class="sep">-</span> ');

    const soundsHtml = this.currentWord.sounds.map(s => `
      <span class="sound-badge">${s}</span>
    `).join(' ');

    container.innerHTML = `
      <div class="breakdown-card">
        <div class="breakdown-row">
          <span class="breakdown-title">بخش‌های کلمه:</span>
          <div class="badges-wrapper">${syllablesHtml}</div>
          <span class="count-tag">(${this.toPersianDigits(this.currentWord.syllables.length)} بخش)</span>
        </div>
        <div class="breakdown-row">
          <span class="breakdown-title">صداکشی (صداها):</span>
          <div class="badges-wrapper">${soundsHtml}</div>
          <span class="count-tag">(${this.toPersianDigits(this.currentWord.sounds.length)} صدا)</span>
        </div>
      </div>
    `;
  }

  // --- حالت ۲: حرف گم‌شده (Missing Letter) ---
  initMissingRound() {
    if (this.availableWords.length === 0) return;

    const word = this.availableWords[Math.floor(Math.random() * this.availableWords.length)];
    const shapedTiles = this.getShapedTiles(word.tiles, word.word);
    const missingIdx = Math.floor(Math.random() * shapedTiles.length);
    const targetInfo = shapedTiles[missingIdx];
    const correctDisplay = targetInfo.display;

    const options = [correctDisplay];
    const candidateTiles = new Set();
    ALL_LETTERS.forEach(l => {
      if (this.selectedLetterIds.has(l.id)) {
        const chars = Array.isArray(l.tileChars) ? l.tileChars : [l.id];
        chars.forEach(ch => {
          if (ch && ch !== targetInfo.char) {
            const shapedOpt = this.shapeSingleTile(ch, targetInfo.connectsPrev, targetInfo.connectsNext);
            if (shapedOpt !== correctDisplay) candidateTiles.add(shapedOpt);
          }
        });
      }
    });

    const shuffledOthers = [...candidateTiles].sort(() => Math.random() - 0.5);
    while (options.length < 4 && shuffledOthers.length > 0) {
      options.push(shuffledOthers.pop());
    }

    options.sort(() => Math.random() - 0.5);

    this.missingGame = {
      word: word,
      shapedTiles: shapedTiles,
      missingIndex: missingIdx,
      correctLetter: correctDisplay,
      options: options
    };

    this.renderMissingUI();
  }

  renderMissingUI() {
    const container = document.getElementById('missing-game-container');
    if (!container || !this.missingGame.word) return;

    const { word, shapedTiles, missingIndex, options } = this.missingGame;

    const tilesHtml = shapedTiles.map((item, idx) => {
      if (idx === missingIndex) {
        return `<div class="missing-slot empty-question">؟</div>`;
      } else {
        return `<div class="missing-slot visible">${item.display}</div>`;
      }
    }).join('');

    const optionsHtml = options.map(opt => `
      <button class="missing-option-btn pop-in" data-char="${opt}">
        ${opt}
      </button>
    `).join('');

    container.innerHTML = `
      <div class="missing-card">
        <div class="missing-emoji-clue">${word.emoji}</div>
        <div class="missing-hint-text">${word.hint}</div>
        <div class="missing-slots-row">${tilesHtml}</div>
        <div class="missing-prompt">کدام نشانه در جای خالی قرار می‌گیرد؟</div>
        <div class="missing-options-grid">${optionsHtml}</div>
      </div>
    `;

    container.querySelectorAll('.missing-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.char;
        this.checkMissingChoice(chosen, btn);
      });
    });
  }

  checkMissingChoice(chosen, btnElement) {
    if (chosen === this.missingGame.correctLetter) {
      btnElement.classList.add('correct');
      window.soundEngine.playSuccess();
      window.confetti.burst(window.innerWidth / 2, window.innerHeight / 2, 45);

      this.score += 10;
      this.streak += 1;
      this.discoveredWords.add(this.missingGame.word.word);
      this.saveState();
      this.updateStatsUI();

      setTimeout(() => {
        this.initMissingRound();
      }, 1200);
    } else {
      btnElement.classList.add('wrong');
      window.soundEngine.playSoftError();
      setTimeout(() => {
        btnElement.classList.remove('wrong');
      }, 500);
    }
  }

  // --- حالت ۳: کارگاه کلمه‌سازی آزاد (سفره کلمات - Sandbox) ---
  initSandbox() {
    this.sandboxTiles = [];
    this.renderSandboxUI();
  }

  renderSandboxUI() {
    const workbench = document.getElementById('sandbox-workbench');
    const shelf = document.getElementById('sandbox-letters-shelf');

    if (!workbench || !shelf) return;

    if (this.sandboxTiles.length === 0) {
      workbench.innerHTML = `<span class="workbench-empty-tip">نشانه‌ها را از پایین انتخاب کن و روی میز بچین!</span>`;
    } else {
      const shapedSandbox = this.getShapedTiles(this.sandboxTiles);
      workbench.innerHTML = shapedSandbox.map((item, index) => `
        <div class="sandbox-placed-tile pop-in" data-index="${index}" title="لمس کن تا برداشته شود">
          ${item.display}
        </div>
      `).join('');

      workbench.querySelectorAll('.sandbox-placed-tile').forEach(t => {
        t.addEventListener('click', () => {
          const idx = parseInt(t.dataset.index, 10);
          this.sandboxTiles.splice(idx, 1);
          window.soundEngine.playPop(360);
          this.renderSandboxUI();
        });
      });
    }

    const shelfItems = [];
    const seenTiles = new Set();
    ALL_LETTERS.forEach(letter => {
      if (!this.selectedLetterIds.has(letter.id)) return;
      const chars = Array.isArray(letter.tileChars) ? letter.tileChars : [letter.id];
      chars.forEach(ch => {
        if (ch && !seenTiles.has(ch)) {
          seenTiles.add(ch);
          shelfItems.push({ char: ch, display: letter.display });
        }
      });
    });

    shelf.innerHTML = shelfItems.map(item => `
      <button class="shelf-letter-btn pop-in" data-id="${item.char}">
        <span class="shelf-char">${item.char}</span>
        <span class="shelf-forms">${item.display}</span>
      </button>
    `).join('');

    shelf.querySelectorAll('.shelf-letter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        this.sandboxTiles.push(id);
        window.soundEngine.playSnap();
        this.renderSandboxUI();
      });
    });
  }

  checkSandboxWord() {
    const constructed = this.sandboxTiles.join('');
    const statusEl = document.getElementById('sandbox-result-message');
    if (!statusEl) return;

    if (!constructed) {
      statusEl.textContent = "ابتدا چند نشانه روی میز بچین!";
      statusEl.className = "sandbox-msg warning";
      return;
    }

    const match = WORDS_DATABASE.find(w => w.tiles.join('') === constructed || w.word === constructed);

    if (match) {
      statusEl.textContent = `آفرین قهرمان! کلمه زیبای «${match.word}» ${match.emoji} ساخته شد!`;
      statusEl.className = "sandbox-msg success";
      this.handleSuccess(match);
      setTimeout(() => {
        this.sandboxTiles = [];
        this.renderSandboxUI();
      }, 1800);
    } else {
      statusEl.textContent = `کلمه «${constructed}» در کتاب اول دبستان پیدا نشد، دوباره امتحان کن!`;
      statusEl.className = "sandbox-msg note";
      window.soundEngine.playSoftError();
    }
  }

  clearSandbox() {
    this.sandboxTiles = [];
    const statusEl = document.getElementById('sandbox-result-message');
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.className = "sandbox-msg";
    }
    window.soundEngine.playPop(340);
    this.renderSandboxUI();
  }

  // --- حالت ۴: دفترچه افتخارات (کلمات کشف شده) ---
  renderNotebook() {
    const container = document.getElementById('notebook-words-grid');
    const badgeCount = document.getElementById('notebook-count-badge');
    if (!container) return;

    if (badgeCount) {
      badgeCount.textContent = `${this.toPersianDigits(this.discoveredWords.size)} از ${this.toPersianDigits(this.availableWords.length)}`;
    }

    if (this.discoveredWords.size === 0) {
      container.innerHTML = `
        <div class="notebook-empty-box">
          <span class="empty-icon">🎒</span>
          <p>هنوز کلمه‌ای در بازی نساخته‌ای! به بازی برگرد و اولین ستاره‌ات را بگیر.</p>
        </div>
      `;
      return;
    }

    const words = WORDS_DATABASE.filter(w => this.discoveredWords.has(w.word));

    container.innerHTML = words.map(w => `
      <div class="notebook-word-card pop-in" data-word="${w.word}">
        <span class="card-emoji">${w.emoji}</span>
        <span class="card-word">${w.vocalized || w.word}</span>
        <span class="card-lesson">درس ${this.toPersianDigits(w.lesson)}</span>
        <button class="card-audio-btn" title="شنیدن تلفظ">🔊</button>
      </div>
    `).join('');

    container.querySelectorAll('.notebook-word-card').forEach(card => {
      const wordText = card.dataset.word;
      card.querySelector('.card-audio-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        window.soundEngine.speakWord(wordText);
      });

      card.addEventListener('click', () => {
        window.soundEngine.speakWord(wordText);
      });
    });
  }

  // رسیدگی به پاسخ درست
  handleSuccess(wordObj) {
    this.score += 15;
    this.streak += 1;
    this.discoveredWords.add(wordObj.word);
    this.saveState();
    this.updateStatsUI();

    window.soundEngine.playSuccess();
    window.soundEngine.speakWord(wordObj.word);
    window.confetti.burst(window.innerWidth / 2, window.innerHeight * 0.4, 75);

    if (this.streak > 0 && this.streak % 5 === 0) {
      setTimeout(() => window.soundEngine.playFanfare(), 450);
    }

    this.showCelebration(wordObj);
  }

  showCelebration(wordObj) {
    const banner = document.getElementById('celebration-banner');
    const wordDisplay = document.getElementById('celebration-word');
    const breakdownDisplay = document.getElementById('celebration-breakdown');

    if (banner && wordDisplay) {
      wordDisplay.textContent = `${wordObj.emoji} ${wordObj.vocalized || wordObj.word}`;
      if (breakdownDisplay) {
        breakdownDisplay.textContent = `بخش‌ها: ${wordObj.syllables.join(' - ')} | صداها: ${wordObj.sounds.join(' / ')}`;
      }
      banner.classList.remove('hidden');
      banner.classList.add('pop-in');
    }
  }

  hideCelebration() {
    const banner = document.getElementById('celebration-banner');
    if (banner) {
      banner.classList.add('hidden');
    }
  }

  updateStatsUI() {
    const scoreEl = document.getElementById('user-score-badge');
    const streakEl = document.getElementById('user-streak-badge');

    if (scoreEl) scoreEl.textContent = this.toPersianDigits(this.score);
    if (streakEl) streakEl.textContent = this.toPersianDigits(this.streak);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.app = new WordGameApp();
});
