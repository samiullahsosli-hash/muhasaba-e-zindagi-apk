/* =====================================================================
   زادِ مومن — مکمل صفحہ بہ صفحہ کتاب ریڈر (وظائف سیکشن کے اندر)
   - ۴۲۴ صاف و واضح صفحات (سرورق + ۴۲۳ کتابی صفحات)
   - خوبصورت سلائیڈ انداز میں صفحہ پلٹنا (Swipe + پچھلا/اگلا بٹن)
   - نیچے صفحات کی مکمل بار لکیر (Slider Scrubber)
   - قرآن صفحہ کی طرز پر زوم (− / + اور ڈبل ٹیپ / پنچ زوم)
   - صفحہ نمبر سے براہِ راست رسائی + فہرستِ مضامین + بک مارک + آخری صفحہ یادداشت
   ===================================================================== */
(function () {
  if (window.__MUHASABA_ZAAD_MOMIN_LOADED__) return;
  window.__MUHASABA_ZAAD_MOMIN_LOADED__ = true;

  const TOTAL_BOOK_PAGES = 423; // 0 = سرورق (p001.webp), 1..423 = کتابی صفحات (p002..p424.webp)
  const KEY_LAST_PAGE = 'muhasaba_zaad_momin_page_v1';
  const KEY_BOOKMARKS = 'muhasaba_zaad_momin_bm_v1';
  const KEY_PAPER_MODE = 'muhasaba_zaad_momin_mode_v1';
  const FALLBACK_CDN = 'https://muhasaba-e-zindagi.pages.dev/zaad_momin_pages/';

  const UR_D = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const toUr = v => String(v).replace(/\d/g, d => UR_D[Number(d)]);
  const fromUrDigits = s => String(s || '').replace(/[۰-۹]/g, ch => String(UR_D.indexOf(ch))).replace(/[٠-٩]/g, ch => String('٠١٢٣٤٥٦٧٨٩'.indexOf(ch)));
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const notify = m => { if (typeof showToast === 'function') showToast(m); };

  const TOC_CHAPTERS = [
    { page: 0,   title: 'سرورق — زادِ مومن' },
    { page: 3,   title: 'فہرستِ مضامین (مکمل)' },
    { page: 21,  title: 'پیش لفظ اور ضروری ہدایات' },
    { page: 24,  title: 'بیعت، معمولاتِ ذکر اور اصلاحی ہدایات' },
    { page: 52,  title: 'مناجاتِ مقبول کی سات منزلیں (خطبہ)' },
    { page: 53,  title: 'منزلِ اول — بروز ہفتہ' },
    { page: 67,  title: 'منزلِ دوم — بروز اتوار' },
    { page: 81,  title: 'منزلِ سوم — بروز پیر' },
    { page: 94,  title: 'منزلِ چہارم — بروز منگل' },
    { page: 109, title: 'منزلِ پنجم — بروز بدھ' },
    { page: 122, title: 'منزلِ ششم — بروز جمعرات' },
    { page: 135, title: 'منزلِ ہفتم — بروز جمعہ' },
    { page: 147, title: 'منزل (سحر و آسیب سے حفاظت کی آیات)' },
    { page: 158, title: 'چہل درود شریف و صیغ السلام' },
    { page: 173, title: 'پیارے نبی ﷺ کی پیاری سنتیں' },
    { page: 195, title: 'وضو اور مسجد کی سنتیں' },
    { page: 206, title: 'نماز کی ۵۱ سنتیں اور فرض نماز کے بعد کی دعائیں' },
    { page: 220, title: 'کھانے، پینے، سفر اور نکاح کی سنتیں' },
    { page: 252, title: 'بیماری، عیادت، موت اور معاشرت کی سنتیں' },
    { page: 277, title: 'ادعیہ ماثورہ باحوالہ (مسنون دعائیں)' },
    { page: 289, title: 'فرائض، واجبات، سنن و نوافل' },
    { page: 314, title: 'مختصر اعمال، کثیر فضائل اور حفاظتی وظائف' },
    { page: 399, title: 'مناجاتِ منظوم (اردو)' },
    { page: 411, title: 'شجرہ پیرانِ چشت اہلِ بہشت' }
  ];

  /* ========= انداز (CSS) ========= */
  const oldSt = document.getElementById('zaad-momin-styles');
  if (oldSt) oldSt.remove();
  const st = document.createElement('style');
  st.id = 'zaad-momin-styles';
  st.textContent = `
    /* وظائف والے خانے میں «زادِ مومن» کا نمایاں کارڈ */
    .zm-entry-card {
      background: linear-gradient(135deg, #0D4B2E 0%, #13613C 65%, #0A3C24 100%);
      border: 1.4px solid #D9C077;
      border-bottom: 3.5px solid #C59B38;
      border-radius: 17px;
      padding: 13px 14px;
      color: #FFFFFF;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 11px;
      margin: 8px 0 10px;
      box-shadow: 0 6px 18px rgba(10, 52, 32, 0.18);
      grid-column: 1 / -1;
      width: 100%;
      box-sizing: border-box;
      text-align: right;
    }
    .zm-entry-left { display: flex; align-items: center; gap: 11px; min-width: 0; flex: 1; }
    .zm-entry-ico {
      width: 44px; height: 44px; border-radius: 13px;
      background: rgba(244, 222, 158, 0.18);
      border: 1.2px solid rgba(244, 222, 158, 0.65);
      display: flex; align-items: center; justify-content: center;
      font-size: 22px; flex-shrink: 0;
    }
    .zm-entry-title {
      font-size: 16px; font-weight: 800; color: #FDF5DF; line-height: 1.3;
    }
    .zm-entry-sub {
      font-size: 11.5px; color: rgba(255, 250, 235, 0.88); margin-top: 2px; line-height: 1.45;
    }
    .zm-entry-pill {
      background: #E6CB7C; color: #102B1D; font-size: 11.5px; font-weight: 800;
      padding: 5px 11px; border-radius: 999px; white-space: nowrap; flex-shrink: 0;
    }

    /* مکمل کتاب ریڈر اسکرین */
    #zaad-momin-screen {
      position: fixed;
      inset: 0;
      z-index: 210;
      display: flex;
      flex-direction: column;
      background: #0A3822;
      color: #FFFFFF;
      direction: rtl;
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
    }
    #zaad-momin-screen.hidden { display: none !important; }

    /* اوپری سبز و سنہری بار */
    .zm-top-bar {
      background: linear-gradient(180deg, #0D4B2E 0%, #093922 100%);
      border-bottom: 1.5px solid rgba(230, 203, 124, 0.65);
      padding: 9px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-shrink: 0;
      z-index: 10;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.22);
    }
    .zm-top-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 4px;
      padding: 6px 10px; border-radius: 10px;
      border: 1px solid rgba(230, 203, 124, 0.65);
      background: #E6CB7C; color: #0B2618;
      font-family: inherit; font-size: 12px; font-weight: 800;
      cursor: pointer; white-space: nowrap;
    }
    .zm-top-btn.subtle {
      background: rgba(255, 252, 240, 0.14);
      color: #FDF5DF;
    }
    .zm-top-center {
      text-align: center; min-width: 0; flex: 1;
    }
    .zm-top-title {
      font-family: 'GandharaSuls', 'Noto Nastaliq Urdu', 'IBM Plex Sans Arabic', sans-serif;
      font-size: 20px; font-weight: 700; color: #F5DF96; line-height: 1.25;
    }
    .zm-top-sub {
      font-size: 10px; color: rgba(253, 245, 223, 0.82); margin-top: 1px;
    }

    /* وسطی صفحہ ویو پورٹ (سلائیڈ اور زوم کے ساتھ) */
    .zm-stage {
      flex: 1;
      position: relative;
      overflow: auto;
      -webkit-overflow-scrolling: touch;
      background: #0D3E26;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: 8px 6px;
      touch-action: pan-y pinch-zoom;
    }
    .zm-stage.zoomed {
      align-items: flex-start;
      justify-content: flex-start;
      touch-action: pan-x pan-y pinch-zoom;
    }
    .zm-page-frame {
      position: relative;
      background: #FFFFFF;
      border-radius: 12px;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38);
      border: 1.5px solid rgba(230, 203, 124, 0.55);
      overflow: hidden;
      margin: auto;
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
      will-change: transform, opacity;
      max-width: 100%;
    }
    .zm-page-frame.dragging { transition: none !important; }
    .zm-page-img {
      display: block;
      width: 100%;
      height: auto;
      background: #FFFFFF;
      pointer-events: none;
      -webkit-user-drag: none;
    }
    /* کاغذ کے موڈز (سفید / سیپیا / رات موڈ) */
    #zaad-momin-screen[data-paper="sepia"] .zm-page-img {
      filter: sepia(0.28) contrast(1.06) brightness(0.97);
    }
    #zaad-momin-screen[data-paper="night"] .zm-stage {
      background: #08120D;
    }
    #zaad-momin-screen[data-paper="night"] .zm-page-frame {
      background: #141816;
      border-color: #2D4A3A;
    }
    #zaad-momin-screen[data-paper="night"] .zm-page-img {
      filter: invert(0.92) contrast(1.08);
    }

    .zm-loader {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.88);
      color: #0F5132;
      font-size: 13.5px;
      font-weight: 800;
      z-index: 4;
    }
    .zm-loader.hidden { display: none !important; }

    /* نچلا کنٹرول ڈاک (پچھلا / صفحہ نمبر / زوم / اگلا + بار لکیر سلائیڈر) */
    .zm-bottom-dock {
      background: linear-gradient(180deg, #0B4128 0%, #072C1A 100%);
      border-top: 1.5px solid rgba(230, 203, 124, 0.65);
      padding: 8px 10px 11px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex-shrink: 0;
      z-index: 10;
      box-shadow: 0 -4px 14px rgba(0, 0, 0, 0.26);
    }
    .zm-controls-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .zm-nav-btn {
      padding: 7px 11px;
      border-radius: 10px;
      border: 1.2px solid rgba(230, 203, 124, 0.65);
      background: rgba(255, 252, 240, 0.12);
      color: #FDF5DF;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }
    .zm-nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }
    .zm-page-pill {
      padding: 7px 12px;
      border-radius: 12px;
      border: 1.2px solid #F5DF96;
      background: #E6CB7C;
      color: #0A2517;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }
    .zm-zoom-group {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(230, 203, 124, 0.5);
      border-radius: 10px;
      padding: 3px 5px;
    }
    .zm-zoom-btn {
      width: 26px; height: 26px; border-radius: 7px; border: none;
      background: rgba(230, 203, 124, 0.25); color: #FDF5DF;
      font-size: 15px; font-weight: 800; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
    }
    .zm-zoom-lbl {
      font-size: 11px; font-weight: 800; color: #F5DF96; min-width: 34px; text-align: center;
      direction: ltr;
    }

    /* صفحات کی بار لکیر (Slider Bar) */
    .zm-slider-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 2px 2px 0;
    }
    .zm-slider-edge {
      font-size: 10.5px; font-weight: 800; color: rgba(245, 223, 150, 0.88);
      min-width: 24px; text-align: center;
    }
    .zm-range {
      flex: 1;
      -webkit-appearance: none;
      appearance: none;
      height: 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.22);
      outline: none;
      direction: rtl;
    }
    .zm-range::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #E6CB7C;
      border: 2.5px solid #0B3A23;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
      cursor: pointer;
    }

    /* صفحہ نمبر و فہرست موڈل */
    .zm-modal-backdrop {
      position: fixed; inset: 0; z-index: 280;
      background: rgba(5, 22, 13, 0.65); backdrop-filter: blur(3px);
      display: flex; align-items: flex-end; justify-content: center; padding: 12px;
      direction: rtl;
    }
    .zm-modal-backdrop.hidden { display: none !important; }
    .zm-modal-sheet {
      width: 100%; max-width: 430px; max-height: 78vh; overflow-y: auto;
      background: #FFFFFF; color: #0B2015;
      border: 1.5px solid #D4BC7B; border-radius: 22px; padding: 15px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.36);
      display: flex; flex-direction: column; gap: 9px;
    }
    body.dark-theme .zm-modal-sheet { background: #15251D; color: #EEF6F1; border-color: #3F5D4D; }
    .zm-toc-item {
      width: 100%; padding: 10px 12px; border-radius: 12px;
      border: 1px solid #D8E6DE; background: #F7FBF8; color: #091810;
      font-family: inherit; font-size: 13px; font-weight: 800;
      cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 8px;
      text-align: right;
    }
    .zm-toc-pg {
      background: #0F5132; color: #FFFFFF; font-size: 11px; font-weight: 800;
      padding: 2px 9px; border-radius: 999px; white-space: nowrap; flex-shrink: 0;
    }
    body.dark-theme .zm-toc-item { background: #1B2E25; border-color: #2D483B; color: #EEF6F1; }
  `;
  document.head.appendChild(st);

  /* ========= ریڈر اسکرین DOM ========= */
  ['zaad-momin-screen', 'zaad-momin-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const zmScr = document.createElement('section');
  zmScr.id = 'zaad-momin-screen';
  zmScr.className = 'hidden';
  zmScr.dataset.paper = localStorage.getItem(KEY_PAPER_MODE) || 'white';
  document.body.appendChild(zmScr);

  const zmModal = document.createElement('div');
  zmModal.id = 'zaad-momin-modal';
  zmModal.className = 'zm-modal-backdrop hidden';
  zmModal.onclick = e => { if (e.target === zmModal) zmModal.classList.add('hidden'); };
  zmModal.innerHTML = `<div id="zm-modal-box" class="zm-modal-sheet"></div>`;
  document.body.appendChild(zmModal);

  let currentPage = Math.max(0, Math.min(TOTAL_BOOK_PAGES, parseInt(localStorage.getItem(KEY_LAST_PAGE) || '0', 10) || 0));
  let zoomPct = 100;
  const preloadCache = {};

  function getFileName(bookPage) {
    const fileIdx = Math.max(1, Math.min(TOTAL_BOOK_PAGES + 1, bookPage + 1));
    return 'p' + String(fileIdx).padStart(3, '0') + '.webp';
  }

  function getLocalUrl(bookPage) {
    return 'zaad_momin_pages/' + getFileName(bookPage);
  }

  function getFallbackUrl(bookPage) {
    return FALLBACK_CDN + getFileName(bookPage);
  }

  function preloadAround(pg) {
    [pg + 1, pg + 2, pg - 1].forEach(n => {
      if (n < 0 || n > TOTAL_BOOK_PAGES || preloadCache[n]) return;
      const im = new Image();
      im.src = getLocalUrl(n);
      im.onerror = () => {
        if (!im.dataset.fb) { im.dataset.fb = '1'; im.src = getFallbackUrl(n); }
      };
      preloadCache[n] = im;
    });
  }

  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(KEY_BOOKMARKS);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveBookmarks(arr) {
    localStorage.setItem(KEY_BOOKMARKS, JSON.stringify(arr));
  }

  function buildReaderShell() {
    zmScr.innerHTML = `
      <div class="zm-top-bar">
        <button type="button" class="zm-top-btn" onclick="ZaadMominModule.close()">&#8594; واپس</button>
        <div class="zm-top-center">
          <div class="zm-top-title">زادِ مومن</div>
          <div id="zm-top-sub" class="zm-top-sub">صفحہ بہ صفحہ • مطالعہ</div>
        </div>
        <div style="display:flex; align-items:center; gap:5px;">
          <button type="button" class="zm-top-btn subtle" id="zm-bm-btn" onclick="ZaadMominModule.toggleBookmark()" title="نشان">☆</button>
          <button type="button" class="zm-top-btn subtle" id="zm-mode-btn" onclick="ZaadMominModule.cyclePaperMode()" title="کاغذ کا رنگ">☀️</button>
          <button type="button" class="zm-top-btn" onclick="ZaadMominModule.openTocModal()">☰ فہرست</button>
        </div>
      </div>

      <div id="zm-stage" class="zm-stage">
        <div id="zm-page-frame" class="zm-page-frame">
          <div id="zm-loader" class="zm-loader">صفحہ لوڈ ہو رہا ہے...</div>
          <img id="zm-page-img" class="zm-page-img" alt="زادِ مومن" />
        </div>
      </div>

      <div class="zm-bottom-dock">
        <div class="zm-controls-row">
          <button type="button" id="zm-prev-btn" class="zm-nav-btn" onclick="ZaadMominModule.prevPage()">پچھلا &#8594;</button>
          <button type="button" id="zm-page-pill" class="zm-page-pill" onclick="ZaadMominModule.openJumpModal()">صفحہ ۱ / ۴۲۳</button>
          <div class="zm-zoom-group">
            <button type="button" class="zm-zoom-btn" onclick="ZaadMominModule.adjustZoom(-20)" title="چھوٹا کریں">−</button>
            <span id="zm-zoom-lbl" class="zm-zoom-lbl">100%</span>
            <button type="button" class="zm-zoom-btn" onclick="ZaadMominModule.adjustZoom(20)" title="بڑا کریں">+</button>
          </div>
          <button type="button" id="zm-next-btn" class="zm-nav-btn" onclick="ZaadMominModule.nextPage()">&#8592; اگلا</button>
        </div>

        <div class="zm-slider-wrap">
          <span class="zm-slider-edge">۱</span>
          <input id="zm-page-slider" class="zm-range" type="range" min="0" max="${TOTAL_BOOK_PAGES}" value="${currentPage}" />
          <span class="zm-slider-edge">${toUr(TOTAL_BOOK_PAGES)}</span>
        </div>
      </div>
    `;

    bindStageGestures();
    const slider = document.getElementById('zm-page-slider');
    if (slider) {
      slider.addEventListener('input', function () {
        const val = parseInt(this.value, 10) || 0;
        const pill = document.getElementById('zm-page-pill');
        var __zmTxt = (val === 0) ? 'سرورق' : ('صفحہ ' + toUr(val) + ' / ' + toUr(TOTAL_BOOK_PAGES)); if (pill && pill.textContent !== __zmTxt) pill.textContent = __zmTxt;
        updateSliderTrackBg(val);
      });
      slider.addEventListener('change', function () {
        const val = parseInt(this.value, 10) || 0;
        goToPage(val, 0);
      });
    }
  }

  function updateSliderTrackBg(val) {
    const slider = document.getElementById('zm-page-slider');
    if (!slider) return;
    const pct = Math.round((val / TOTAL_BOOK_PAGES) * 100);
    slider.style.background = `linear-gradient(to left, #E6CB7C 0%, #E6CB7C ${pct}%, rgba(255,255,255,0.22) ${pct}%, rgba(255,255,255,0.22) 100%)`;
  }

  function applyZoomUI() {
    const stage = document.getElementById('zm-stage');
    const frame = document.getElementById('zm-page-frame');
    const zLbl = document.getElementById('zm-zoom-lbl');
    if (!stage || !frame) return;
    const baseW = Math.min(window.innerWidth - 14, 520);
    const targetW = Math.round((baseW * zoomPct) / 100);
    frame.style.width = targetW + 'px';
    frame.style.maxWidth = zoomPct > 100 ? 'none' : '100%';
    stage.classList.toggle('zoomed', zoomPct > 100);
    if (zLbl) zLbl.textContent = zoomPct + '%';
  }

  function updateHeaderAndDock() {
    const pill = document.getElementById('zm-page-pill');
    const sub = document.getElementById('zm-top-sub');
    const slider = document.getElementById('zm-page-slider');
    const prevBtn = document.getElementById('zm-prev-btn');
    const nextBtn = document.getElementById('zm-next-btn');
    const bmBtn = document.getElementById('zm-bm-btn');
    const modeBtn = document.getElementById('zm-mode-btn');

    var __zmTxt = currentPage === 0 ? 'سرورق • صفحہ نمبر' : ('صفحہ ' + toUr(currentPage) + ' / ' + toUr(TOTAL_BOOK_PAGES)); if (pill && pill.textContent !== __zmTxt) pill.textContent = __zmTxt;
    if (sub) {
      let chTitle = 'صفحہ بہ صفحہ • مطالعہ';
      for (let i = TOC_CHAPTERS.length - 1; i >= 0; i--) {
        if (currentPage >= TOC_CHAPTERS[i].page) { chTitle = TOC_CHAPTERS[i].title; break; }
      }
      sub.textContent = chTitle;
    }
    if (slider) {
      slider.value = String(currentPage);
      updateSliderTrackBg(currentPage);
    }
    if (prevBtn) prevBtn.disabled = currentPage <= 0;
    if (nextBtn) nextBtn.disabled = currentPage >= TOTAL_BOOK_PAGES;
    if (bmBtn) {
      const bms = loadBookmarks();
      bmBtn.textContent = bms.includes(currentPage) ? '★' : '☆';
    }
    if (modeBtn) {
      const pm = zmScr.dataset.paper || 'white';
      modeBtn.textContent = pm === 'night' ? '🌙' : (pm === 'sepia' ? '📜' : '☀️');
    }
  }

  /* slideDir: +1 = اگلا صفحہ (اردو کتاب: بائیں سے داخل)، -1 = پچھلا صفحہ (دائیں سے داخل)، 0 = سیدھا */
  function goToPage(targetPage, slideDir) {
    const nextP = Math.max(0, Math.min(TOTAL_BOOK_PAGES, Number(targetPage) || 0));
    const frame = document.getElementById('zm-page-frame');
    const img = document.getElementById('zm-page-img');
    const loader = document.getElementById('zm-loader');
    const stage = document.getElementById('zm-stage');
    if (!frame || !img) return;

    currentPage = nextP;
    localStorage.setItem(KEY_LAST_PAGE, String(currentPage));
    updateHeaderAndDock();
    applyZoomUI();

    const loadNewImage = () => {
      if (loader) loader.classList.remove('hidden');
      img.dataset.triedFb = '0';
      img.onload = () => {
        if (loader) loader.classList.add('hidden');
        if (stage) stage.scrollTop = 0;
      };
      img.onerror = () => {
        if (img.dataset.triedFb === '0') {
          img.dataset.triedFb = '1';
          img.src = getFallbackUrl(currentPage);
        } else if (loader) {
          loader.textContent = 'صفحہ دستیاب نہیں (انٹرنیٹ یا آف لائن فائلیں چیک کریں)';
        }
      };
      img.src = getLocalUrl(currentPage);
      preloadAround(currentPage);
    };

    if (slideDir && slideDir !== 0) {
      // خوبصورت سلائیڈ اینیمیشن
      const exitX = slideDir > 0 ? '42%' : '-42%';
      const enterX = slideDir > 0 ? '-42%' : '42%';
      frame.style.transform = `translateX(${exitX})`;
      frame.style.opacity = '0.15';
      setTimeout(() => {
        frame.classList.add('dragging');
        frame.style.transform = `translateX(${enterX})`;
        loadNewImage();
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            frame.classList.remove('dragging');
            frame.style.transform = 'translateX(0)';
            frame.style.opacity = '1';
          });
        });
      }, 130);
    } else {
      frame.style.transform = 'translateX(0)';
      frame.style.opacity = '1';
      loadNewImage();
    }
  }

  /* انگلی سے سلائیڈ کر کے صفحہ پلٹنا + ڈبل ٹیپ زوم + دو انگلیوں سے پنچ زوم */
  function bindStageGestures() {
    const stage = document.getElementById('zm-stage');
    const frame = document.getElementById('zm-page-frame');
    if (!stage || !frame) return;

    let startX = 0, startY = 0, dx = 0, dy = 0, isSwiping = false;
    let pinchStartDist = 0, pinchStartZoom = 100;
    let lastTapTs = 0;

    stage.addEventListener('touchstart', e => {
      if (e.touches.length === 2) {
        isSwiping = false;
        const a = e.touches[0], b = e.touches[1];
        pinchStartDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;
        pinchStartZoom = zoomPct;
        return;
      }
      if (e.touches.length === 1) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        dx = 0; dy = 0;
        isSwiping = (zoomPct <= 105);
        if (isSwiping) frame.classList.add('dragging');
      }
    }, { passive: true });

    stage.addEventListener('touchmove', e => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        const a = e.touches[0], b = e.touches[1];
        const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        const nextZ = Math.round((pinchStartZoom * (dist / pinchStartDist)) / 10) * 10;
        zoomPct = Math.max(80, Math.min(240, nextZ));
        applyZoomUI();
        return;
      }
      if (!isSwiping || e.touches.length !== 1) return;
      dx = e.touches[0].clientX - startX;
      dy = e.touches[0].clientY - startY;
      if (Math.abs(dy) > Math.abs(dx) * 1.25 && Math.abs(dx) < 20) {
        isSwiping = false;
        frame.classList.remove('dragging');
        frame.style.transform = 'translateX(0)';
        return;
      }
      if (Math.abs(dx) > 10) {
        frame.style.transform = `translateX(${dx * 0.45}px)`;
      }
    }, { passive: true });

    stage.addEventListener('touchend', e => {
      if (pinchStartDist > 0 && e.touches.length < 2) {
        pinchStartDist = 0;
        return;
      }
      frame.classList.remove('dragging');
      if (isSwiping && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
        // اردو کتاب (دائیں سے بائیں): بائیں سے دائیں کھسکانے پر اگلا صفحہ، دائیں سے بائیں پر پچھلا صفحہ
        if (dx > 0) {
          if (currentPage < TOTAL_BOOK_PAGES) goToPage(currentPage + 1, 1);
          else { frame.style.transform = 'translateX(0)'; notify('یہ کتاب کا آخری صفحہ ہے۔'); }
        } else {
          if (currentPage > 0) goToPage(currentPage - 1, -1);
          else { frame.style.transform = 'translateX(0)'; notify('یہ کتاب کا پہلا صفحہ ہے۔'); }
        }
      } else {
        frame.style.transform = 'translateX(0)';
        // ڈبل ٹیپ سے زوم 100% <-> 160%
        if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
          const now = Date.now();
          if (now - lastTapTs < 290) {
            zoomPct = (zoomPct <= 110) ? 160 : 100;
            applyZoomUI();
            lastTapTs = 0;
          } else {
            lastTapTs = now;
          }
        }
      }
      isSwiping = false;
      dx = 0; dy = 0;
    }, { passive: true });
  }

  /* ========= عوامی ماڈیول API ========= */
  window.ZaadMominModule = {
    open(startPage) {
      if (!zmScr.innerHTML.trim()) buildReaderShell();
      zmScr.classList.remove('hidden');
      const target = (typeof startPage === 'number') ? startPage : currentPage;
      goToPage(target, 0);
    },
    close() {
      zmModal.classList.add('hidden');
      zmScr.classList.add('hidden');
    },
    nextPage() {
      if (currentPage < TOTAL_BOOK_PAGES) goToPage(currentPage + 1, 1);
      else notify('یہ کتاب کا آخری صفحہ ہے۔');
    },
    prevPage() {
      if (currentPage > 0) goToPage(currentPage - 1, -1);
      else notify('یہ کتاب کا پہلا صفحہ ہے۔');
    },
    adjustZoom(delta) {
      zoomPct = Math.max(80, Math.min(240, zoomPct + delta));
      applyZoomUI();
    },
    cyclePaperMode() {
      const cur = zmScr.dataset.paper || 'white';
      const next = cur === 'white' ? 'sepia' : (cur === 'sepia' ? 'night' : 'white');
      zmScr.dataset.paper = next;
      localStorage.setItem(KEY_PAPER_MODE, next);
      updateHeaderAndDock();
      notify(next === 'night' ? 'رات کا موڈ (Night Mode)' : (next === 'sepia' ? 'ہلکا کریم کاغذ (Sepia)' : 'صاف سفید کاغذ'));
    },
    toggleBookmark() {
      const bms = loadBookmarks();
      const idx = bms.indexOf(currentPage);
      if (idx >= 0) {
        bms.splice(idx, 1);
        notify('اس صفحے کا نشان ہٹا دیا گیا۔');
      } else {
        bms.unshift(currentPage);
        if (bms.length > 25) bms.pop();
        notify('صفحہ ' + (currentPage === 0 ? 'سرورق' : toUr(currentPage)) + ' پر نشان محفوظ ہو گیا۔');
      }
      saveBookmarks(bms);
      updateHeaderAndDock();
    },
    openJumpModal() {
      const bms = loadBookmarks();
      const box = document.getElementById('zm-modal-box');
      if (!box) return;
      box.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #DFEAE3; padding-bottom:8px;">
          <strong style="font-size:15.5px; color:#0F5132;">📄 صفحہ نمبر پر جائیں (۱ تا ${toUr(TOTAL_BOOK_PAGES)})</strong>
          <button type="button" class="zm-top-btn" style="padding:4px 10px;" onclick="document.getElementById('zaad-momin-modal').classList.add('hidden')">بند</button>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <input id="zm-jump-inp" type="text" inputmode="numeric" placeholder="صفحہ نمبر لکھیں (مثلاً 200 یا ۲۰۰)" value="${currentPage || ''}" style="flex:1; padding:10px 12px; border-radius:12px; border:1.4px solid #C2D6CA; font-family:inherit; font-size:15px; font-weight:800; text-align:center;" onkeydown="if(event.key==='Enter'){ZaadMominModule.submitJump();}" />
          <button type="button" class="btn-primary" style="padding:10px 16px;" onclick="ZaadMominModule.submitJump()">کھولیں</button>
        </div>
        ${bms.length ? `
          <div style="font-size:12.5px; font-weight:800; color:#0F5132; margin-top:4px;">★ محفوظ شدہ نشانات (Bookmarks)</div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            ${bms.map(p => `<button type="button" class="zm-top-btn" onclick="ZaadMominModule.jumpTo(${p})">${p === 0 ? 'سرورق' : ('صفحہ ' + toUr(p))}</button>`).join('')}
          </div>` : ''}
      `;
      zmModal.classList.remove('hidden');
      setTimeout(() => {
        const inp = document.getElementById('zm-jump-inp');
        if (inp) { inp.focus(); inp.select(); }
      }, 60);
    },
    submitJump() {
      const inp = document.getElementById('zm-jump-inp');
      if (!inp) return;
      const numStr = fromUrDigits(inp.value).replace(/[^0-9]/g, '');
      if (!numStr) { notify('درست صفحہ نمبر درج کریں۔'); return; }
      const n = parseInt(numStr, 10);
      if (isNaN(n) || n < 0 || n > TOTAL_BOOK_PAGES) {
        notify('براہِ کرم ۰ سے ' + toUr(TOTAL_BOOK_PAGES) + ' کے درمیان نمبر لکھیں۔');
        return;
      }
      this.jumpTo(n);
    },
    openTocModal() {
      const box = document.getElementById('zm-modal-box');
      if (!box) return;
      box.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #DFEAE3; padding-bottom:8px;">
          <strong style="font-size:15.5px; color:#0F5132;">📖 فہرستِ مضامین — زادِ مومن</strong>
          <button type="button" class="zm-top-btn" style="padding:4px 10px;" onclick="document.getElementById('zaad-momin-modal').classList.add('hidden')">بند</button>
        </div>
        <div style="display:flex; flex-direction:column; gap:7px;">
          ${TOC_CHAPTERS.map(ch => `
            <button type="button" class="zm-toc-item" onclick="ZaadMominModule.jumpTo(${ch.page})">
              <span>${esc(ch.title)}</span>
              <span class="zm-toc-pg">${ch.page === 0 ? 'سرورق' : ('صفحہ ' + toUr(ch.page))}</span>
            </button>
          `).join('')}
        </div>
      `;
      zmModal.classList.remove('hidden');
    },
    jumpTo(pg) {
      zmModal.classList.add('hidden');
      goToPage(pg, 0);
    }
  };

  /* ========= وظائف والے خانے میں «زادِ مومن» کارڈ خودکار شامل کرنا ========= */
  function createZaadCardElement() {
    const card = document.createElement('div');
    card.id = 'wazaif-zaad-momin-card';
    card.className = 'zm-entry-card';
    const savedPg = parseInt(localStorage.getItem(KEY_LAST_PAGE) || '0', 10) || 0;
    const progTxt = savedPg > 0 ? ('آخری صفحہ: ' + toUr(savedPg)) : '۴۲۳ صفحات';
    card.innerHTML = `
      <div class="zm-entry-left">
        <div class="zm-entry-ico">📖</div>
        <div style="min-width:0; flex:1;">
          <div class="zm-entry-title">زادِ مومن (مکمل کتاب)</div>
          <div class="zm-entry-sub">مناجاتِ مقبول، منزل، چہل درود، مسنون سنتیں و دعائیں</div>
        </div>
      </div>
      <span class="zm-entry-pill">${progTxt}</span>
    `;
    card.onclick = function (e) {
      e.stopPropagation();
      ZaadMominModule.open();
    };
    return card;
  }

  function findWazaifScreen() {
    const byId = document.getElementById('zikr-screen') || document.getElementById('wazaif-screen')
      || document.getElementById('azkar-screen')
      || document.querySelector('section[id*="wazaif"], section[id*="azkar"], section[id*="zikr"]');
    if (byId) return byId;

    // اگر آئی ڈی مختلف ہو تو اسکرین کے عنوان («وظائف» / «اذکار») سے پہچانیں
    const sections = Array.from(document.querySelectorAll('.app-shell > section, [id$="-screen"]'));
    for (const sec of sections) {
      if (!sec.id || sec.id === 'home-screen' || sec.id === 'aao-namaz-screen' || sec.id === 'zaad-momin-screen') continue;
      const hdr = sec.querySelector('header, h1, h2, .hero-title, .screen-title, [class*="title"]');
      const txt = hdr ? (hdr.textContent || '') : '';
      if (/وظائف|اوراد|مسنون\s*اذکار|صبح\s*و\s*شام/i.test(txt)) return sec;
    }
    return null;
  }

  function injectCardIntoWazaif() {
    const wScr = findWazaifScreen();
    if (!wScr || wScr.classList.contains('hidden')) return;

    const existing = wScr.querySelector('#wazaif-zaad-momin-card');
    if (existing) {
      const savedPg = parseInt(localStorage.getItem(KEY_LAST_PAGE) || '0', 10) || 0;
      const pill = existing.querySelector('.zm-entry-pill');
      var __zmTxt = savedPg > 0 ? ('آخری صفحہ: ' + toUr(savedPg)) : '۴۲۳ صفحات'; if (pill && pill.textContent !== __zmTxt) pill.textContent = __zmTxt;
      return;
    }

    // گرڈ یا کارڈ لسٹ کے اندر سب سے اوپر یا آخر میں خوبصورتی سے رکھیں
    const targetBox = wScr.querySelector('[class*="grid"], [class*="cards"], [class*="list"], [class*="body"], .content') || wScr;
    const card = createZaadCardElement();
    if (targetBox.firstElementChild) {
      targetBox.insertBefore(card, targetBox.firstElementChild);
    } else {
      targetBox.appendChild(card);
    }
  }

  /* اینڈرائیڈ بیک بٹن اور openModule سے ربط */
  const prevBackZm = window.onNativeBackPressed;
  window.onNativeBackPressed = function () {
    if (!zmModal.classList.contains('hidden')) { zmModal.classList.add('hidden'); return 'handled'; }
    if (!zmScr.classList.contains('hidden')) { ZaadMominModule.close(); return 'handled'; }
    if (typeof prevBackZm === 'function') return prevBackZm();
    return 'exit';
  };

  const prevOpenModZm = window.openModule;
  window.openModule = function (name) {
    if (name && /زاد\s*مومن|زادِ\s*مومن|zaad/i.test(name)) {
      ZaadMominModule.open();
      return;
    }
    if (typeof prevOpenModZm === 'function') prevOpenModZm(name);
    setTimeout(injectCardIntoWazaif, 120);
  };

  let __zmObsTimer = null;
    const obs = new MutationObserver(() => { if (__zmObsTimer) return; __zmObsTimer = setTimeout(() => { __zmObsTimer = null; try { injectCardIntoWazaif(); } catch (e) {} }, 200); });
  obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  setTimeout(injectCardIntoWazaif, 400);
  setInterval(() => { try { injectCardIntoWazaif(); } catch (e) {} }, 3500);
})();
