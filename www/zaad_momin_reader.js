/* =====================================================================
   زادِ مومن — مکمل صفحہ بہ صفحہ کتاب ریڈر (قرآن کی طرز پر آہستہ ورق پلٹنا + پنچ زوم)
   ===================================================================== */
(function () {
  if (window.__MUHASABA_ZAAD_MOMIN_V2_LOADED__) return;
  window.__MUHASABA_ZAAD_MOMIN_V2_LOADED__ = true;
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

  /* پرانا الگ بینر کارڈ ہٹا دیں (اب زادِ مومن وظائف کے عام ڈبوں میں شامل ہے) */
  const oldBanner = document.getElementById('wazaif-zaad-momin-card');
  if (oldBanner) oldBanner.remove();

  const oldSt = document.getElementById('zaad-momin-styles');
  if (oldSt) oldSt.remove();
  const st = document.createElement('style');
  st.id = 'zaad-momin-styles';
  st.textContent = `
    #wazaif-zaad-momin-card { display: none !important; }

    @keyframes zmTurnForward {
      0%   { transform: rotateY(0deg); opacity: 1; }
      70%  { opacity: 0.96; }
      100% { transform: rotateY(88deg); opacity: 0.22; }
    }
    @keyframes zmTurnBackward {
      0%   { transform: rotateY(88deg); opacity: 0.28; }
      30%  { opacity: 0.96; }
      100% { transform: rotateY(0deg); opacity: 1; }
    }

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
      -webkit-touch-callout: none;
    }
    #zaad-momin-screen.hidden { display: none !important; }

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
    .zm-top-center { text-align: center; min-width: 0; flex: 1; }
    .zm-top-title {
      font-family: 'GandharaSuls', 'Noto Nastaliq Urdu', 'IBM Plex Sans Arabic', sans-serif;
      font-size: 20px; font-weight: 700; color: #F5DF96; line-height: 1.25;
    }
    .zm-top-sub { font-size: 10px; color: rgba(253, 245, 223, 0.82); margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    /* قرآن و حزب الاعظم کی طرز پر مصحف فریم، سلو موشن ورق پلٹنا اور ہموار پنچ زوم */
    .zm-stage {
      flex: 1;
      position: relative;
      overflow: hidden;
      background: #0D3E26;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8px 8px;
      perspective: 1400px;
      touch-action: none;
    }
    .zm-page-frame {
      position: relative;
      width: 100%;
      max-width: 480px;
      max-height: 100%;
      background: #FCFBF7;
      border-radius: 14px;
      border: 2.2px solid #D8B968;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38);
      padding: 6px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      perspective: 1400px;
    }
    .zm-page-img {
      display: block;
      width: 100%;
      max-height: calc(100vh - 188px);
      object-fit: contain;
      background: #FFFFFF;
      border-radius: 6px;
      transform-origin: center center;
      will-change: transform;
      pointer-events: none;
      -webkit-user-drag: none;
    }
    .zm-flip-leaf {
      position: absolute;
      inset: 6px;
      z-index: 8;
      border-radius: 6px;
      overflow: hidden;
      pointer-events: none;
      transform-origin: right center;
      backface-visibility: hidden;
      will-change: transform, opacity;
      box-shadow: -8px 0 22px rgba(0, 0, 0, 0.28);
      background: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .zm-flip-leaf img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
    }
    .zm-flip-shadow {
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.14) 30%, rgba(0,0,0,0.04) 75%, rgba(0,0,0,0.28) 100%);
      pointer-events: none;
    }
    .zm-flip-leaf.forward {
      animation: zmTurnForward 0.65s cubic-bezier(0.28, 0.72, 0.12, 1) forwards;
    }
    .zm-flip-leaf.backward {
      animation: zmTurnBackward 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    #zaad-momin-screen[data-paper="sepia"] .zm-page-img,
    #zaad-momin-screen[data-paper="sepia"] .zm-flip-leaf img {
      filter: sepia(0.28) contrast(1.06) brightness(0.97);
    }
    #zaad-momin-screen[data-paper="night"] .zm-stage { background: #08120D; }
    #zaad-momin-screen[data-paper="night"] .zm-page-frame { background: #141816; border-color: #2D4A3A; }
    #zaad-momin-screen[data-paper="night"] .zm-page-img,
    #zaad-momin-screen[data-paper="night"] .zm-flip-leaf img {
      filter: invert(0.92) contrast(1.08);
    }

    .zm-loader {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.86);
      color: #0F5132;
      font-size: 13.5px;
      font-weight: 800;
      z-index: 4;
    }
    .zm-loader.hidden { display: none !important; }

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
      direction: ltr; cursor: pointer;
    }
    .zm-slider-wrap { display: flex; align-items: center; gap: 8px; padding: 2px 2px 0; }
    .zm-slider-edge { font-size: 10.5px; font-weight: 800; color: rgba(245, 223, 150, 0.88); min-width: 24px; text-align: center; }
    .zm-range {
      flex: 1; -webkit-appearance: none; appearance: none;
      height: 8px; border-radius: 999px; background: rgba(255, 255, 255, 0.22);
      outline: none; direction: rtl;
    }
    .zm-range::-webkit-slider-thumb {
      -webkit-appearance: none; appearance: none;
      width: 22px; height: 22px; border-radius: 50%;
      background: #E6CB7C; border: 2.5px solid #0B3A23;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4); cursor: pointer;
    }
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
  let zmZoom = 1;
  let zmPanX = 0;
  let zmPanY = 0;
  let zmIsFlipping = false;
  const preloadCache = {};

  function getFileName(bookPage) {
    const fileIdx = Math.max(1, Math.min(TOTAL_BOOK_PAGES + 1, bookPage + 1));
    return 'p' + String(fileIdx).padStart(3, '0') + '.webp';
  }
  function getLocalUrl(bookPage) { return 'zaad_momin_pages/' + getFileName(bookPage); }
  function getFallbackUrl(bookPage) { return FALLBACK_CDN + getFileName(bookPage); }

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
  function saveBookmarks(arr) { localStorage.setItem(KEY_BOOKMARKS, JSON.stringify(arr)); }

  function applyZoomTransform() {
    const img = document.getElementById('zm-page-img');
    const zLbl = document.getElementById('zm-zoom-lbl');
    if (img) {
      img.style.transform = `translate3d(${zmPanX}px, ${zmPanY}px, 0) scale(${zmZoom})`;
    }
    if (zLbl) zLbl.textContent = Math.round(zmZoom * 100) + '%';
  }

  function resetZoom() {
    zmZoom = 1;
    zmPanX = 0;
    zmPanY = 0;
    applyZoomTransform();
  }

  function clampPan() {
    const img = document.getElementById('zm-page-img');
    if (!img || zmZoom <= 1.01) { zmPanX = 0; zmPanY = 0; return; }
    const rect = img.getBoundingClientRect();
    const maxX = Math.max(70, rect.width * 0.45);
    const maxY = Math.max(70, rect.height * 0.45);
    zmPanX = Math.max(-maxX, Math.min(maxX, zmPanX));
    zmPanY = Math.max(-maxY, Math.min(maxY, zmPanY));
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

      <div id="zm-stage" class="zm-stage" oncontextmenu="return false">
        <div id="zm-page-frame" class="zm-page-frame" oncontextmenu="return false">
          <div id="zm-loader" class="zm-loader hidden">صفحہ لوڈ ہو رہا ہے...</div>
          <img id="zm-page-img" class="zm-page-img" alt="زادِ مومن" draggable="false" />
        </div>
      </div>

      <div class="zm-bottom-dock">
        <div class="zm-controls-row">
          <button type="button" id="zm-prev-btn" class="zm-nav-btn" onclick="ZaadMominModule.prevPage()">پچھلا &#8594;</button>
          <button type="button" id="zm-page-pill" class="zm-page-pill" onclick="ZaadMominModule.openJumpModal()">صفحہ ۱ / ۴۲۳</button>
          <div class="zm-zoom-group">
            <button type="button" class="zm-zoom-btn" onclick="ZaadMominModule.adjustZoom(-25)" title="چھوٹا کریں">−</button>
            <span id="zm-zoom-lbl" class="zm-zoom-lbl" onclick="ZaadMominModule.resetZoomView()">100%</span>
            <button type="button" class="zm-zoom-btn" onclick="ZaadMominModule.adjustZoom(25)" title="بڑا کریں">+</button>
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
        if (pill) pill.textContent = (val === 0) ? 'سرورق' : ('صفحہ ' + toUr(val) + ' / ' + toUr(TOTAL_BOOK_PAGES));
        updateSliderTrackBg(val);
      });
      slider.addEventListener('change', function () {
        const val = parseInt(this.value, 10) || 0;
        turnPageSmooth(val, false);
      });
    }
  }

  function updateSliderTrackBg(val) {
    const slider = document.getElementById('zm-page-slider');
    if (!slider) return;
    const pct = Math.round((val / TOTAL_BOOK_PAGES) * 100);
    slider.style.background = `linear-gradient(to left, #E6CB7C 0%, #E6CB7C ${pct}%, rgba(255,255,255,0.22) ${pct}%, rgba(255,255,255,0.22) 100%)`;
  }

  function updateHeaderAndDock() {
    const pill = document.getElementById('zm-page-pill');
    const sub = document.getElementById('zm-top-sub');
    const slider = document.getElementById('zm-page-slider');
    const prevBtn = document.getElementById('zm-prev-btn');
    const nextBtn = document.getElementById('zm-next-btn');
    const bmBtn = document.getElementById('zm-bm-btn');
    const modeBtn = document.getElementById('zm-mode-btn');

    if (pill) pill.textContent = currentPage === 0 ? 'سرورق • صفحہ نمبر' : ('صفحہ ' + toUr(currentPage) + ' / ' + toUr(TOTAL_BOOK_PAGES));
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
    if (bmBtn) bmBtn.textContent = loadBookmarks().includes(currentPage) ? '★' : '☆';
    if (modeBtn) {
      const pm = zmScr.dataset.paper || 'white';
      modeBtn.textContent = pm === 'night' ? '🌙' : (pm === 'sepia' ? '📜' : '☀️');
    }
  }

  function loadImageWithFallback(pageNum, callback) {
    const pre = new Image();
    let done = false;
    const finish = (srcUrl) => {
      if (done) return;
      done = true;
      callback(srcUrl);
    };
    pre.onload = () => finish(pre.src);
    pre.onerror = () => {
      if (!pre.dataset.fb) {
        pre.dataset.fb = '1';
        pre.src = getFallbackUrl(pageNum);
      } else {
        finish(getLocalUrl(pageNum));
      }
    };
    pre.src = getLocalUrl(pageNum);
    setTimeout(() => finish(pre.src || getLocalUrl(pageNum)), 240);
  }

  /* قرآن کی طرز پر آہستہ (سلو موشن) 3D ورق پلٹنا */
  function turnPageSmooth(targetPage, animateFlip) {
    const nextP = Math.max(0, Math.min(TOTAL_BOOK_PAGES, Number(targetPage) || 0));
    const frame = document.getElementById('zm-page-frame');
    const baseImg = document.getElementById('zm-page-img');
    const loader = document.getElementById('zm-loader');
    if (!frame || !baseImg) return;

    if (zmIsFlipping) return;
    const oldPage = currentPage;
    const oldSrc = baseImg.getAttribute('src') || '';
    const shouldFlip = animateFlip && oldSrc && nextP !== oldPage;

    resetZoom();

    if (!shouldFlip) {
      currentPage = nextP;
      localStorage.setItem(KEY_LAST_PAGE, String(currentPage));
      updateHeaderAndDock();
      if (loader) loader.classList.remove('hidden');
      baseImg.dataset.triedFb = '0';
      baseImg.onload = () => { if (loader) loader.classList.add('hidden'); };
      baseImg.onerror = () => {
        if (baseImg.dataset.triedFb === '0') {
          baseImg.dataset.triedFb = '1';
          baseImg.src = getFallbackUrl(currentPage);
        } else if (loader) {
          loader.textContent = 'صفحہ دستیاب نہیں';
        }
      };
      baseImg.src = getLocalUrl(currentPage);
      preloadAround(currentPage);
      return;
    }

    zmIsFlipping = true;
    const direction = nextP > oldPage ? 'forward' : 'backward';

    loadImageWithFallback(nextP, (resolvedNewSrc) => {
      currentPage = nextP;
      localStorage.setItem(KEY_LAST_PAGE, String(currentPage));
      updateHeaderAndDock();

      const prevLeaf = frame.querySelector('.zm-flip-leaf');
      if (prevLeaf) prevLeaf.remove();

      const leaf = document.createElement('div');
      leaf.className = 'zm-flip-leaf ' + direction;

      if (direction === 'forward') {
        baseImg.src = resolvedNewSrc;
        leaf.innerHTML = `<img src="${oldSrc}" alt="" /><div class="zm-flip-shadow"></div>`;
        frame.appendChild(leaf);
      } else {
        leaf.innerHTML = `<img src="${resolvedNewSrc}" alt="" /><div class="zm-flip-shadow"></div>`;
        frame.appendChild(leaf);
      }

      setTimeout(() => {
        if (direction === 'backward') {
          baseImg.src = resolvedNewSrc;
        }
        leaf.remove();
        zmIsFlipping = false;
        preloadAround(currentPage);
      }, 660);
    });
  }

  /* ہاتھ سے ورق پلٹنا (Swipe) + دو انگلیوں سے زوم (Pinch) + ڈبل ٹیپ زوم + کھسکانا (Pan) */
  function bindStageGestures() {
    const stage = document.getElementById('zm-stage');
    if (!stage || stage.dataset.zmBound === '1') return;
    stage.dataset.zmBound = '1';

    let pinchStartDist = 0, pinchStartZoom = 1;
    let dragStartX = 0, dragStartY = 0, panStartX = 0, panStartY = 0;
    let swipeStartX = 0, swipeStartY = 0;
    let isDragging = false, lastTapTs = 0;

    const touchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    stage.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = touchDist(e.touches[0], e.touches[1]) || 1;
        pinchStartZoom = zmZoom;
        isDragging = false;
      } else if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapTs < 280) {
          if (zmZoom > 1.1) resetZoom();
          else { zmZoom = 2.0; zmPanX = 0; zmPanY = 0; applyZoomTransform(); }
          lastTapTs = 0;
          return;
        }
        lastTapTs = now;
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
        dragStartX = e.touches[0].clientX;
        dragStartY = e.touches[0].clientY;
        panStartX = zmPanX;
        panStartY = zmPanY;
        isDragging = true;
      }
    }, { passive: true });

    stage.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const curDist = touchDist(e.touches[0], e.touches[1]);
        zmZoom = Math.max(1, Math.min(3.5, pinchStartZoom * (curDist / pinchStartDist)));
        clampPan();
        applyZoomTransform();
      } else if (e.touches.length === 1 && isDragging && zmZoom > 1.02) {
        e.preventDefault();
        zmPanX = panStartX + (e.touches[0].clientX - dragStartX);
        zmPanY = panStartY + (e.touches[0].clientY - dragStartY);
        clampPan();
        applyZoomTransform();
      }
    }, { passive: false });

    stage.addEventListener('touchend', (e) => {
      if (e.touches.length === 0) {
        if (isDragging && zmZoom <= 1.02 && e.changedTouches.length === 1) {
          const dx = e.changedTouches[0].clientX - swipeStartX;
          const dy = e.changedTouches[0].clientY - swipeStartY;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            if (dx > 0) ZaadMominModule.nextPage();
            else ZaadMominModule.prevPage();
          }
        }
        pinchStartDist = 0;
        isDragging = false;
      }
    }, { passive: true });

    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      ZaadMominModule.adjustZoom(e.deltaY < 0 ? 20 : -20);
    }, { passive: false });

    stage.addEventListener('dblclick', () => {
      if (zmZoom > 1.1) resetZoom();
      else { zmZoom = 2.0; zmPanX = 0; zmPanY = 0; applyZoomTransform(); }
    });
  }

  window.ZaadMominModule = {
    open(startPage) {
      if (!zmScr.innerHTML.trim()) buildReaderShell();
      zmScr.classList.remove('hidden');
      const target = (typeof startPage === 'number') ? startPage : currentPage;
      turnPageSmooth(target, false);
    },
    close() {
      zmModal.classList.add('hidden');
      zmScr.classList.add('hidden');
      resetZoom();
    },
    nextPage() {
      if (currentPage < TOTAL_BOOK_PAGES) turnPageSmooth(currentPage + 1, true);
      else notify('یہ کتاب کا آخری صفحہ ہے۔');
    },
    prevPage() {
      if (currentPage > 0) turnPageSmooth(currentPage - 1, true);
      else notify('یہ کتاب کا پہلا صفحہ ہے۔');
    },
    adjustZoom(deltaPct) {
      zmZoom = Math.max(1, Math.min(3.5, Number((zmZoom + deltaPct / 100).toFixed(2))));
      if (zmZoom <= 1.01) { resetZoom(); return; }
      clampPan();
      applyZoomTransform();
    },
    resetZoomView() { resetZoom(); },
    cyclePaperMode() {
      const cur = zmScr.dataset.paper || 'white';
      const next = cur === 'white' ? 'sepia' : (cur === 'sepia' ? 'night' : 'white');
      zmScr.dataset.paper = next;
      localStorage.setItem(KEY_PAPER_MODE, next);
      updateHeaderAndDock();
      notify(next === 'night' ? 'رات کا موڈ' : (next === 'sepia' ? 'ہلکا کریم کاغذ' : 'صاف سفید کاغذ'));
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
          <input id="zm-jump-inp" type="text" inputmode="numeric" placeholder="صفحہ نمبر لکھیں (مثلاً 200)" value="${currentPage || ''}" style="flex:1; padding:10px 12px; border-radius:12px; border:1.4px solid #C2D6CA; font-family:inherit; font-size:15px; font-weight:800; text-align:center;" onkeydown="if(event.key==='Enter'){ZaadMominModule.submitJump();}" />
          <button type="button" class="btn-primary" style="padding:10px 16px;" onclick="ZaadMominModule.submitJump()">کھولیں</button>
        </div>
        ${bms.length ? `
          <div style="font-size:12.5px; font-weight:800; color:#0F5132; margin-top:4px;">★ محفوظ شدہ نشانات</div>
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
      turnPageSmooth(pg, false);
    }
  };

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
  };
})();
