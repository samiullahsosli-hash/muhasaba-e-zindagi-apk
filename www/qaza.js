 (function () {
  const oldStyle = document.getElementById('qaza-module-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'qaza-module-styles';
  style.textContent = `
    #qaza-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding-bottom: 48px;
      background: #F6F4EE;
      min-height: 100vh;
      width: 100%;
    }

    /* محراب نما سبز و سنہری ہیڈر (ہوم اور وظائف کے ہم آہنگ) */
    .qz-mihrab-wrap { padding: 10px 13px 0; }
    .qz-mihrab-header {
      position: relative;
      background: linear-gradient(160deg, #0D4B2E 0%, #0B4026 58%, #072B19 100%);
      color: #FFFFFF;
      padding: 10px 13px 14px;
      border-radius: 22px;
      border: 1.5px solid rgba(226, 198, 120, 0.58);
      box-shadow: 0 8px 22px rgba(10, 52, 32, 0.18);
      overflow: hidden;
    }
    .qz-mihrab-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }
    .qz-mihrab-top {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .qz-hdr-pill {
      background: rgba(255, 255, 255, 0.14);
      color: #FAF1D8;
      border: 1px solid rgba(230, 201, 122, 0.5);
      border-radius: 999px;
      padding: 4px 12px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .qz-hdr-pill:hover { background: rgba(255, 255, 255, 0.24); }
    .qz-hdr-pill.gold {
      background: #FAF4E3;
      color: #0F5132;
      border-color: rgba(212, 180, 94, 0.8);
    }
    .qz-mihrab-center {
      position: relative;
      z-index: 3;
      text-align: center;
      padding: 4px 18px 2px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }
    .qz-mihrab-title {
      font-family: 'GandharaSuls', 'IBM Plex Sans Arabic', sans-serif;
      font-size: 24px;
      font-weight: 700;
      color: #FDF5DF;
      line-height: 1.25;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    }
    .qz-mihrab-sub {
      font-size: 11px;
      color: rgba(248, 232, 184, 0.9);
      font-weight: 500;
    }

    .qaza-body {
      padding: 10px 13px 16px;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }

    /* قضا کی اہمیت کا کارڈ (مضمون کے مطابق خودکار پھیلنے والا) */
    .qaza-article-card {
      background: linear-gradient(180deg, #FFFDF8 0%, #FAF4E5 100%);
      border: 1.2px solid #D5BF86;
      border-right: 4px solid #0F5132;
      border-radius: 17px;
      padding: 11px 13px;
      box-shadow: 0 4px 14px rgba(15, 55, 35, 0.05);
    }
    .qaza-article-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 5px;
    }
    .qaza-article-title {
      font-size: 13.5px;
      font-weight: 700;
      color: #0F5132;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .qaza-article-body {
      font-size: 13px;
      color: #1F352A;
      line-height: 1.82;
    }
    .qz-art-edit-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: #FFFDF7;
      border: 1px solid rgba(196, 169, 98, 0.8);
      color: #0F5132;
      border-radius: 999px;
      padding: 2px 10px;
      font-family: inherit;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .qz-art-edit-btn:hover { background: #0F5132; color: #FFF7DF; border-color: #0F5132; }

    /* اوپری مجموعی خلاصہ پٹی */
    .qaza-summary-card {
      background: linear-gradient(145deg, #0D4B2E 0%, #0A3E25 60%, #072C1A 100%);
      color: #FFFFFF;
      border: 1.4px solid rgba(226, 198, 120, 0.55);
      border-radius: 18px;
      padding: 12px 13px 11px;
      box-shadow: 0 6px 18px rgba(10, 52, 32, 0.17);
    }
    .qaza-summary-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
    }
    .qaza-sum-box {
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(230, 201, 122, 0.3);
      border-radius: 13px;
      padding: 8px 6px;
      text-align: center;
    }
    .qaza-sum-num {
      font-size: 21px;
      font-weight: 700;
      line-height: 1.25;
      color: #FDF3D0;
      direction: ltr;
    }
    .qaza-sum-lbl {
      font-size: 11.5px;
      color: rgba(255, 250, 236, 0.9);
      margin-top: 1px;
    }
    .qaza-grand-row {
      margin-top: 9px;
      padding-top: 8px;
      border-top: 1px dashed rgba(230, 201, 122, 0.35);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      font-weight: 600;
      color: #F6E2A3;
    }

    /* یکجا فہرست (نمونہ ۱: ہر نماز کے لیے ایک ہی صاف کارڈ) */
    .qaza-unified-list {
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .qaza-u-row {
      background: #FFFDFB;
      border: 1px solid #E2DDC9;
      border-radius: 16px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      box-shadow: 0 3px 10px rgba(15, 55, 35, 0.045);
    }
    .qaza-u-row.roza-row {
      border-color: #D5BE84;
      background: linear-gradient(180deg, #FFFDF9 0%, #FAF4E5 100%);
    }
    .qaza-u-info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .qaza-u-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
    }
    .qaza-u-name-wrap {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .qaza-u-name {
      font-size: 15px;
      font-weight: 700;
      color: #15291F;
      line-height: 1.3;
    }
    .qaza-u-edit-sm {
      width: 22px;
      height: 22px;
      border-radius: 7px;
      border: 1px solid #D8D2BE;
      background: #F8F5EC;
      color: #0F5132;
      font-size: 11px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
    }
    .qaza-u-edit-sm:hover { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .qaza-u-stat {
      font-size: 11.5px;
      font-weight: 700;
      color: #0F5132;
      white-space: nowrap;
    }
    .qaza-u-stat.has-rem { color: #8A4B08; }
    .qaza-u-stat.done { color: #0F5132; }
    .qaza-u-stat.unset { color: #7A8C82; font-weight: 500; }

    .qaza-u-track {
      width: 100%;
      height: 7px;
      background: #EAE6D8;
      border-radius: 999px;
      overflow: hidden;
    }
    .qaza-u-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(270deg, #0F5132 0%, #248256 100%);
      transition: width 0.3s ease;
    }
    .qaza-u-row.roza-row .qaza-u-fill {
      background: linear-gradient(270deg, #B4821B 0%, #DFB555 100%);
    }

    .qaza-u-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .qaza-plus-mini {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      border: 1.2px solid #D5C496;
      background: #FAF5E8;
      color: #0F5132;
      font-size: 18px;
      font-weight: 700;
      line-height: 1;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .qaza-plus-mini:hover { background: #EFE4C8; }
    .qaza-ada-btn {
      padding: 6px 11px;
      height: 32px;
      border-radius: 10px;
      border: 1px solid #0F5132;
      background: linear-gradient(135deg, #0F5132 0%, #156640 100%);
      color: #FFFFFF;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .qaza-ada-btn:hover:not(:disabled) { background: #14633E; }
    .qaza-ada-btn:disabled { opacity: 0.42; cursor: default; }

    .qaza-auto-foot {
      text-align: center;
      font-size: 11.5px;
      color: #566C60;
      padding: 2px 6px;
      line-height: 1.65;
    }

    /* موڈل عناصر */
    .qaza-field { width: 100%; padding: 10px 12px; border: 1.5px solid #C6D8CD; border-radius: 12px; font-family: inherit; font-size: 14px; color: #182921; outline: none; margin-bottom: 10px; background: #FFFFFF; }
    .qaza-field:focus { border-color: #0F5132; }
    .qaza-all-grid { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; max-height: 50vh; overflow-y: auto; }
    .qaza-all-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 10px; border: 1px solid #E4ECE7; border-radius: 11px; background: #FAFBF9; }
    .qaza-all-row label { font-size: 14px; font-weight: 700; color: #182921; }
    .qaza-all-row input { width: 96px; padding: 6px 8px; border-radius: 9px; border: 1.5px solid #C6D8CD; text-align: center; font-family: inherit; font-size: 14.5px; font-weight: 700; color: #0F5132; direction: ltr; outline: none; }
    .qaza-quick-adj { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 12px; }
    .qaza-adj-chip { padding: 7px 4px; border-radius: 9px; border: 1px solid #CFE0D6; background: #F4F8F6; color: #0F5132; font-family: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; direction: ltr; }
    .qaza-reset-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; max-height: 50vh; overflow-y: auto; }
    .qaza-reset-item { display: flex; align-items: center; justify-content: space-between; padding: 9px 12px; border: 1px solid #E4ECE7; border-radius: 12px; background: #FAFBF9; font-size: 13.5px; }
    .qaza-reset-btn-sm { padding: 4px 11px; border-radius: 8px; border: 1px solid #F2BABA; background: #FDECEC; color: #A61C1C; font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer; }
    .qaza-bulk-btn { width: 100%; padding: 10px 12px; border-radius: 11px; border: 1.5px solid #F2BABA; background: #FDECEC; color: #A61C1C; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; text-align: center; }
    .qaza-reset-link-btn {
      width: 100%;
      margin-top: 9px;
      padding: 8px 10px;
      border-radius: 11px;
      border: 1px dashed #E4B2B2;
      background: #FFF7F7;
      color: #A61C1C;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      text-align: center;
    }
    .qaza-confirm-warn { background: #FDECEC; border: 1px solid #F2BABA; color: #8F1818; border-radius: 12px; padding: 12px; font-size: 13.5px; line-height: 1.8; margin-bottom: 12px; text-align: center; }
    .btn-danger { flex: 1; padding: 11px; border: none; border-radius: 12px; background: #B42318; color: #FFFFFF; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; }

    /* ڈارک موڈ */
    body.dark-theme #qaza-screen { background: #0E1914 !important; color: #E7F0EB !important; }
    body.dark-theme .qz-mihrab-header, body.dark-theme .qaza-summary-card {
      background: linear-gradient(155deg, #092C1B 0%, #0C3B24 55%, #072215 100%) !important;
    }
    body.dark-theme .qaza-article-card {
      background: #1B2820 !important;
      border-color: #3B4B3A !important;
      border-right-color: #34B37A !important;
    }
    body.dark-theme .qaza-article-title { color: #7EE3B1 !important; }
    body.dark-theme .qaza-article-body, body.dark-theme .qaza-u-name { color: #EEF6F2 !important; }
    body.dark-theme .qaza-u-row {
      background: #16241E !important;
      border-color: #263C32 !important;
    }
    body.dark-theme .qaza-u-row.roza-row {
      background: #1E2820 !important;
      border-color: #4D4527 !important;
    }
    body.dark-theme .qaza-u-track { background: #22352C !important; }
    body.dark-theme .qaza-u-stat.has-rem { color: #F4D078 !important; }
    body.dark-theme .qaza-u-stat.done { color: #7EE3B1 !important; }
    body.dark-theme .qaza-u-edit-sm, body.dark-theme .qaza-plus-mini, body.dark-theme .qz-art-edit-btn {
      background: #20332A !important;
      border-color: #355244 !important;
      color: #F4DE9E !important;
    }
    body.dark-theme .qaza-auto-foot { color: #9CB2A6 !important; }
    body.dark-theme .qaza-all-row, body.dark-theme .qaza-reset-item {
      background: #16241E !important;
      border-color: #273D32 !important;
      color: #EEF6F2 !important;
    }
    body.dark-theme .qaza-all-row label { color: #EEF6F2 !important; }
    body.dark-theme .qaza-field, body.dark-theme .qaza-all-row input {
      background: #101C16 !important;
      border-color: #2D473A !important;
      color: #FFFFFF !important;
    }
  `;
  document.head.appendChild(style);

  const shell = document.querySelector('.app-shell') || document.body;

  ['qaza-screen', 'qaza-article-modal', 'qaza-edit-item-modal', 'qaza-all-totals-modal', 'qaza-reset-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const scr = document.createElement('section');
  scr.id = 'qaza-screen';
  scr.className = 'hidden';
  scr.innerHTML = `
    <div class="qz-mihrab-wrap">
      <header class="qz-mihrab-header">
        <svg class="qz-mihrab-svg" viewBox="0 0 430 130" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="qzMihrabGeo" width="44" height="44" patternUnits="userSpaceOnUse">
              <polygon points="22,3 27,17 41,22 27,27 22,41 17,27 3,22 17,17" fill="none" stroke="#E6C97A" stroke-width="0.65" opacity="0.16"/>
            </pattern>
            <linearGradient id="qzMihrabGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#E6C97A" stop-opacity="0.14"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.03"/>
            </linearGradient>
          </defs>
          <rect width="430" height="130" fill="url(#qzMihrabGeo)" />
          <path d="M 18 130 L 18 86 C 18 64, 48 60, 78 48 C 122 32, 168 22, 215 8 C 262 22, 308 32, 352 48 C 382 60, 412 64, 412 86 L 412 130 Z"
                fill="url(#qzMihrabGlow)" stroke="#E6C97A" stroke-width="1.35" stroke-opacity="0.68"/>
          <path d="M 27 130 L 27 89 C 27 70, 54 66, 84 54 C 126 39, 170 29, 215 16 C 260 29, 304 39, 346 54 C 376 66, 403 70, 403 89 L 403 130"
                fill="none" stroke="#E6C97A" stroke-width="0.7" stroke-opacity="0.38"/>
          <circle cx="215" cy="8" r="2.6" fill="#F2D785" opacity="0.85"/>
        </svg>

        <div class="qz-mihrab-top">
          <button type="button" class="qz-hdr-pill" onclick="QazaModule.backHome()">&#8594; واپس</button>
          <button type="button" class="qz-hdr-pill gold" onclick="QazaModule.openAllTotalsModal()">✎ کل قضا</button>
        </div>

        <div class="qz-mihrab-center">
          <div class="qz-mihrab-title">میزانِ قضا</div>
          <div class="qz-mihrab-sub">قضا نمازوں اور روزوں کا خودکار حساب</div>
        </div>
      </header>
    </div>
    <div id="qaza-main-body" class="qaza-body"></div>
  `;
  shell.appendChild(scr);

  const artModal = document.createElement('div');
  artModal.id = 'qaza-article-modal';
  artModal.className = 'modal-backdrop hidden';
  artModal.innerHTML = `
    <div class="modal-box">
      <div class="modal-title">میزانِ قضا کا عنوان اور مضمون</div>
      <input id="qaza-art-title-inp" type="text" class="qaza-field" placeholder="عنوان درج کریں" />
      <textarea id="qaza-art-body-inp" class="modal-textarea" placeholder="قضا کی اہمیت یا رہنمائی لکھیں..."></textarea>
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="QazaModule.saveArticle()">محفوظ کریں</button>
        <button class="btn-outline" onclick="QazaModule.closeModals()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(artModal);

  const singleTotalModal = document.createElement('div');
  singleTotalModal.id = 'qaza-edit-item-modal';
  singleTotalModal.className = 'modal-backdrop hidden';
  singleTotalModal.innerHTML = `
    <div class="modal-box">
      <div id="qaza-edit-modal-title" class="modal-title">زندگی کی کل قضا درج کریں</div>
      <div style="font-size:12.5px; color:#687A70; margin-bottom:8px;">اپنی زندگی کی کل بقایا قضا یہاں درج کریں:</div>
      <input id="qaza-edit-val-inp" type="number" min="0" max="100000" class="qaza-field" style="text-align:center; font-size:18px; font-weight:700; direction:ltr;" />
      <div class="qaza-quick-adj">
        <button class="qaza-adj-chip" onclick="QazaModule.adjustTotalModal(-30)">-30</button>
        <button class="qaza-adj-chip" onclick="QazaModule.adjustTotalModal(-10)">-10</button>
        <button class="qaza-adj-chip" onclick="QazaModule.adjustTotalModal(10)">+10</button>
        <button class="qaza-adj-chip" onclick="QazaModule.adjustTotalModal(30)">+30</button>
      </div>
      <div class="qaza-quick-adj" style="margin-top:-6px;">
        <button class="qaza-adj-chip" onclick="QazaModule.adjustTotalModal(-365)">-1 سال</button>
        <button class="qaza-adj-chip" onclick="QazaModule.adjustTotalModal(-100)">-100</button>
        <button class="qaza-adj-chip" onclick="QazaModule.adjustTotalModal(100)">+100</button>
        <button class="qaza-adj-chip" onclick="QazaModule.adjustTotalModal(365)">+1 سال</button>
      </div>
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="QazaModule.saveSingleTotal()">محفوظ کریں</button>
        <button class="btn-outline" onclick="QazaModule.closeModals()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(singleTotalModal);

  const allTotalsModal = document.createElement('div');
  allTotalsModal.id = 'qaza-all-totals-modal';
  allTotalsModal.className = 'modal-backdrop hidden';
  allTotalsModal.innerHTML = `
    <div class="modal-box">
      <div class="modal-title">زندگی کی کل قضا درج کریں</div>
      <div style="font-size:12.5px; color:#687A70; margin-bottom:10px;">ہر نماز اور روزے کی کل بقایا قضا تعداد لکھیں:</div>
      <div id="qaza-all-totals-fields" class="qaza-all-grid"></div>
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="QazaModule.saveAllTotals()">محفوظ کریں</button>
        <button class="btn-outline" onclick="QazaModule.closeModals()">منسوخ</button>
      </div>
      <button type="button" class="qaza-reset-link-btn" onclick="QazaModule.openResetModal()">↺ ری سیٹ کی ترتیبات (انفرادی یا مکمل صفر کریں)</button>
    </div>
  `;
  shell.appendChild(allTotalsModal);

  const resetModal = document.createElement('div');
  resetModal.id = 'qaza-reset-modal';
  resetModal.className = 'modal-backdrop hidden';
  resetModal.innerHTML = `
    <div class="modal-box">
      <div id="qaza-reset-step1">
        <div class="modal-title">ری سیٹ کی ترتیبات</div>
        <div style="font-size:12.5px; color:#687A70; margin-bottom:10px;">انفرادی یا اجتماعی ری سیٹ منتخب کریں (دوہری تصدیق لازمی ہے):</div>
        <div id="qaza-reset-individual-list" class="qaza-reset-list"></div>
        <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
          <button class="qaza-bulk-btn" onclick="QazaModule.askConfirmReset('all_prayers', 'تمام 6 نمازوں (فجر تا وتر)')">تمام 6 نمازیں ری سیٹ کریں</button>
          <button class="qaza-bulk-btn" onclick="QazaModule.askConfirmReset('all_everything', 'تمام قضا نمازوں اور روزوں')">مکمل ریکارڈ (نمازیں اور روزے سب) ری سیٹ کریں</button>
        </div>
        <button class="btn-outline" style="width:100%;" onclick="QazaModule.closeModals()">بند کریں</button>
      </div>
      <div id="qaza-reset-step2" class="hidden">
        <div class="modal-title" style="color:#A61C1C;">دوہری تصدیق ضروری ہے</div>
        <div id="qaza-confirm-msg" class="qaza-confirm-warn"></div>
        <div class="modal-actions">
          <button class="btn-danger" onclick="QazaModule.executeConfirmedReset()">جی ہاں، صفر کریں</button>
          <button class="btn-outline" onclick="QazaModule.cancelConfirmStep()">نہیں، واپس</button>
        </div>
      </div>
    </div>
  `;
  shell.appendChild(resetModal);

  const ITEMS = [
    { key: 'fajr', name: 'فجر', isRoza: false },
    { key: 'zuhr', name: 'ظہر', isRoza: false },
    { key: 'asr', name: 'عصر', isRoza: false },
    { key: 'maghrib', name: 'مغرب', isRoza: false },
    { key: 'isha', name: 'عشاء', isRoza: false },
    { key: 'witr', name: 'وتر', isRoza: false },
    { key: 'roza', name: 'روزے', isRoza: true }
  ];

  const KEY_ARTICLE = 'muhasaba_qaza_article_v1';
  const KEY_DATA_PREFIX = 'muhasaba_qaza_v3_';
  const KEY_AUTOSYNC_PREFIX = 'muhasaba_qaza_autosync_v1_';
  const DEFAULT_ARTICLE = {
    title: 'قضا نمازوں اور روزوں کی اہمیت',
    body: 'نماز کے صفحے پر کسی نماز میں «قضا باقی» نشان لگاتے ہی وہ یہاں خودکار درج ہو جائے گی۔ جب کوئی قضا ادا کر لیں تو یہاں «✓ ادا کی» دبائیں، اور پرانی کوئی قضا یاد آ جائے تو (+) دبا کر اضافہ کر لیں۔'
  };

  let editingTotalKey = null;
  let pendingResetTarget = null;
  let pendingResetLabel = '';

  function isAdmin() {
    const sec = document.getElementById('admin-section');
    if (sec && !sec.classList.contains('hidden')) return true;
    const badge = document.getElementById('role-badge');
    return !!(badge && badge.textContent.trim() === 'ایڈمن');
  }

  function getUserId() {
    if (isAdmin()) return 'admin_0000';
    const nameEl = document.getElementById('welcome-user-name');
    const nm = nameEl ? nameEl.textContent.trim() : 'user';
    return 'user_' + nm.replace(/\s+/g, '_');
  }

  function readArticle() {
    try {
      const raw = localStorage.getItem(KEY_ARTICLE);
      if (raw) {
        const p = JSON.parse(raw);
        return { title: p.title || DEFAULT_ARTICLE.title, body: p.body || DEFAULT_ARTICLE.body };
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_ARTICLE);
  }

  function writeArticle(art) { localStorage.setItem(KEY_ARTICLE, JSON.stringify(art)); }

  function createEmptyData() {
    const base = {}, rem = {};
    ITEMS.forEach(it => { base[it.key] = 0; rem[it.key] = 0; });
    return { base, rem };
  }

  function readData() {
    const empty = createEmptyData();
    try {
      const raw = localStorage.getItem(KEY_DATA_PREFIX + getUserId());
      if (raw) {
        const parsed = JSON.parse(raw);
        ITEMS.forEach(it => {
          empty.base[it.key] = Math.max(0, parseInt(parsed.base && parsed.base[it.key], 10) || 0);
          empty.rem[it.key] = Math.max(0, parseInt(parsed.rem && parsed.rem[it.key], 10) || 0);
          if (empty.rem[it.key] > empty.base[it.key]) empty.base[it.key] = empty.rem[it.key];
        });
      }
    } catch (e) {}
    return empty;
  }

  function writeData(data) { localStorage.setItem(KEY_DATA_PREFIX + getUserId(), JSON.stringify(data)); }

  function readAutoSyncMap() {
    try {
      const raw = localStorage.getItem(KEY_AUTOSYNC_PREFIX + getUserId());
      const obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) { return {}; }
  }

  function writeAutoSyncMap(map) {
    localStorage.setItem(KEY_AUTOSYNC_PREFIX + getUserId(), JSON.stringify(map || {}));
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatMultiline(str) { return escapeHtml(str).replace(/\n/g, '<br>'); }
  function notify(msg) { if (typeof showToast === 'function') showToast(msg); }

  function updateSummaryAndRows(data) {
    const prayerKeys = ['fajr', 'zuhr', 'asr', 'maghrib', 'isha', 'witr'];
    const remPrayers = prayerKeys.reduce((sum, k) => sum + (data.rem[k] || 0), 0);
    const remRoza = data.rem.roza || 0;
    const grandRem = remPrayers + remRoza;

    const pEl = document.getElementById('qaza-sum-prayers');
    const rEl = document.getElementById('qaza-sum-roza');
    const gEl = document.getElementById('qaza-sum-grand');
    if (pEl) pEl.textContent = remPrayers;
    if (rEl) rEl.textContent = remRoza;
    if (gEl) gEl.textContent = grandRem + ' کل باقی';

    ITEMS.forEach(it => {
      const baseVal = data.base[it.key] || 0;
      const remVal = data.rem[it.key] || 0;

      const statEl = document.getElementById('qaza-u-stat-' + it.key);
      const fillEl = document.getElementById('qaza-u-fill-' + it.key);
      const adaBtn = document.getElementById('qaza-ada-btn-' + it.key);

      let pct = 0;
      if (baseVal > 0) {
        pct = Math.round((remVal / baseVal) * 100);
        if (remVal > 0 && pct < 4) pct = 4;
      }

      if (fillEl) fillEl.style.width = pct + '%';
      if (adaBtn) adaBtn.disabled = remVal <= 0;

      if (statEl) {
        statEl.classList.remove('has-rem', 'done', 'unset');
        if (baseVal === 0 && remVal === 0) {
          statEl.textContent = '0 باقی';
          statEl.classList.add('unset');
        } else if (remVal === 0) {
          statEl.textContent = '✓ مکمل ادا (0)';
          statEl.classList.add('done');
        } else {
          statEl.textContent = 'باقی ' + remVal + ' / ' + baseVal;
          statEl.classList.add('has-rem');
        }
      }
    });
  }

  function renderScreen() {
    const admin = isAdmin();
    const article = readArticle();
    const data = readData();
    const adminEditBtn = admin ? `<button type="button" class="qz-art-edit-btn" onclick="QazaModule.openArticleModal()">✎ ترمیم</button>` : '';

    const rowsHtml = ITEMS.map(it => `
      <div class="qaza-u-row ${it.isRoza ? 'roza-row' : ''}">
        <div class="qaza-u-info">
          <div class="qaza-u-top">
            <div class="qaza-u-name-wrap">
              <span class="qaza-u-name">${it.name}</span>
              <button type="button" class="qaza-u-edit-sm" title="${it.name} کی کل قضا درج کریں" onclick="QazaModule.openSingleTotalModal('${it.key}')">✎</button>
            </div>
            <span id="qaza-u-stat-${it.key}" class="qaza-u-stat"></span>
          </div>
          <div class="qaza-u-track">
            <div id="qaza-u-fill-${it.key}" class="qaza-u-fill" style="width:0%;"></div>
          </div>
        </div>
        <div class="qaza-u-actions">
          <button type="button" class="qaza-plus-mini" title="پرانی قضا کا اضافہ کریں (+۱)" onclick="QazaModule.stepQaza('${it.key}', 1)">+</button>
          <button type="button" id="qaza-ada-btn-${it.key}" class="qaza-ada-btn" title="قضا ادا کر لی (−۱)" onclick="QazaModule.stepQaza('${it.key}', -1)">✓ ادا کی</button>
        </div>
      </div>
    `).join('');

    const body = document.getElementById('qaza-main-body');
    body.innerHTML = `
      <div class="qaza-article-card">
        <div class="qaza-article-head">
          <span class="qaza-article-title"><span style="color:#C4962C;">✦</span> ${escapeHtml(article.title)}</span>
          ${adminEditBtn}
        </div>
        <div class="qaza-article-body">${formatMultiline(article.body)}</div>
      </div>

      <div class="qaza-summary-card">
        <div class="qaza-summary-grid">
          <div class="qaza-sum-box">
            <div id="qaza-sum-prayers" class="qaza-sum-num">0</div>
            <div class="qaza-sum-lbl">بقایا قضا نمازیں</div>
          </div>
          <div class="qaza-sum-box">
            <div id="qaza-sum-roza" class="qaza-sum-num">0</div>
            <div class="qaza-sum-lbl">بقایا قضا روزے</div>
          </div>
        </div>
        <div class="qaza-grand-row">
          <span>مجموعی بقایا (نمازیں + روزے)</span>
          <span id="qaza-sum-grand">0 کل باقی</span>
        </div>
      </div>

      <div class="qaza-unified-list">${rowsHtml}</div>

      <div class="qaza-auto-foot">
        نماز کے صفحے پر «قضا باقی» منتخب کرتے ہی یہاں خودکار +۱ درج ہو جائے گا۔
      </div>
    `;

    updateSummaryAndRows(data);
  }

  function hideOtherScreens() {
    document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
      if (!el.id || el.id === 'qaza-screen' || el.id === 'lock-screen') return;
      el.classList.add('hidden');
    });
  }

  window.QazaModule = {
    open() {
      hideOtherScreens();
      const scr = document.getElementById('qaza-screen');
      if (scr) scr.classList.remove('hidden');
      renderScreen();
      window.scrollTo(0, 0);
    },
    backHome() {
      this.hide();
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
    },
    hide() {
      const scr = document.getElementById('qaza-screen');
      if (scr) scr.classList.add('hidden');
      this.closeModals();
    },
    stepQaza(key, delta) {
      const data = readData();
      const curRem = data.rem[key] || 0;
      if (delta < 0 && curRem <= 0) return;
      const nextRem = Math.max(0, Math.min(100000, curRem + delta));
      data.rem[key] = nextRem;
      if (nextRem > (data.base[key] || 0)) {
        data.base[key] = nextRem;
      }
      writeData(data);
      updateSummaryAndRows(data);
    },
    /* نماز کے صفحے سے خودکار قضا اندراج اور واپسی (بغیر دوہرے شمار کے) */
    syncPrayerQaza(dateKey, prayerKey, isQazaNow) {
      const item = ITEMS.find(i => i.key === prayerKey && !i.isRoza);
      if (!item || !dateKey) return;

      const syncKey = String(dateKey) + '::' + prayerKey;
      const syncMap = readAutoSyncMap();
      const alreadySynced = !!syncMap[syncKey];

      if (isQazaNow && !alreadySynced) {
        syncMap[syncKey] = 1;
        writeAutoSyncMap(syncMap);

        const data = readData();
        const nextRem = Math.min(100000, (data.rem[prayerKey] || 0) + 1);
        data.rem[prayerKey] = nextRem;
        if (nextRem > (data.base[prayerKey] || 0)) {
          data.base[prayerKey] = nextRem;
        }
        writeData(data);

        const scr = document.getElementById('qaza-screen');
        if (scr && !scr.classList.contains('hidden')) updateSummaryAndRows(data);
        notify(item.name + ' کی ایک قضا میزانِ قضا میں خودکار درج ہو گئی۔');
      } else if (!isQazaNow && alreadySynced) {
        delete syncMap[syncKey];
        writeAutoSyncMap(syncMap);

        const data = readData();
        data.rem[prayerKey] = Math.max(0, (data.rem[prayerKey] || 0) - 1);
        writeData(data);

        const scr = document.getElementById('qaza-screen');
        if (scr && !scr.classList.contains('hidden')) updateSummaryAndRows(data);
        notify(item.name + ' کی خودکار قضا میزانِ قضا سے ہٹا دی گئی۔');
      }
    },
    openArticleModal() {
      if (!isAdmin()) return;
      const art = readArticle();
      document.getElementById('qaza-art-title-inp').value = art.title;
      document.getElementById('qaza-art-body-inp').value = art.body;
      document.getElementById('qaza-article-modal').classList.remove('hidden');
    },
    saveArticle() {
      if (!isAdmin()) return;
      const title = document.getElementById('qaza-art-title-inp').value.trim();
      const body = document.getElementById('qaza-art-body-inp').value.trim();
      if (!title || !body) { notify('براہِ کرم عنوان اور مضمون دونوں درج کریں۔'); return; }
      writeArticle({ title, body });
      this.closeModals();
      renderScreen();
      notify('عنوان اور مضمون محفوظ ہو گیا۔');
    },
    openSingleTotalModal(key) {
      editingTotalKey = key;
      const item = ITEMS.find(i => i.key === key);
      const data = readData();
      document.getElementById('qaza-edit-modal-title').textContent = (item ? item.name : '') + ' — زندگی کی کل قضا';
      document.getElementById('qaza-edit-val-inp').value = data.rem[key] || 0;
      document.getElementById('qaza-edit-item-modal').classList.remove('hidden');
    },
    adjustTotalModal(delta) {
      const inp = document.getElementById('qaza-edit-val-inp');
      inp.value = Math.max(0, Math.min(100000, (parseInt(inp.value, 10) || 0) + delta));
    },
    saveSingleTotal() {
      if (!editingTotalKey) return;
      const val = Math.max(0, Math.min(100000, parseInt(document.getElementById('qaza-edit-val-inp').value, 10) || 0));
      const data = readData();
      data.base[editingTotalKey] = val;
      data.rem[editingTotalKey] = val;
      writeData(data);
      this.closeModals();
      renderScreen();
      notify('کل قضا محفوظ ہو گئی۔');
    },
    openAllTotalsModal() {
      const data = readData();
      document.getElementById('qaza-all-totals-fields').innerHTML = ITEMS.map(it => `
        <div class="qaza-all-row">
          <label for="qaza-tot-all-${it.key}">${it.name}</label>
          <input id="qaza-tot-all-${it.key}" type="number" min="0" max="100000" value="${data.rem[it.key] || 0}" />
        </div>
      `).join('');
      document.getElementById('qaza-all-totals-modal').classList.remove('hidden');
    },
    saveAllTotals() {
      const data = readData();
      ITEMS.forEach(it => {
        const inp = document.getElementById('qaza-tot-all-' + it.key);
        if (inp) {
          const val = Math.max(0, Math.min(100000, parseInt(inp.value, 10) || 0));
          data.base[it.key] = val;
          data.rem[it.key] = val;
        }
      });
      writeData(data);
      this.closeModals();
      renderScreen();
      notify('زندگی کی کل قضا محفوظ ہو گئی۔');
    },
    openResetModal() {
      this.closeModals();
      const data = readData();
      document.getElementById('qaza-reset-individual-list').innerHTML = ITEMS.map(it => `
        <div class="qaza-reset-item">
          <span><strong>${it.name}</strong> (باقی: ${data.rem[it.key] || 0})</span>
          <button class="qaza-reset-btn-sm" onclick="QazaModule.askConfirmReset('${it.key}', '${it.name}')">صفر کریں</button>
        </div>
      `).join('');
      document.getElementById('qaza-reset-step1').classList.remove('hidden');
      document.getElementById('qaza-reset-step2').classList.add('hidden');
      document.getElementById('qaza-reset-modal').classList.remove('hidden');
    },
    askConfirmReset(targetKey, label) {
      pendingResetTarget = targetKey;
      pendingResetLabel = label;
      document.getElementById('qaza-confirm-msg').innerHTML =
        'کیا آپ واقعی <strong>' + escapeHtml(label) + '</strong> کا ریکارڈ مستقل صفر (0) کرنا چاہتے ہیں؟<br>یہ عمل واپس نہیں ہو سکے گا۔';
      document.getElementById('qaza-reset-step1').classList.add('hidden');
      document.getElementById('qaza-reset-step2').classList.remove('hidden');
    },
    cancelConfirmStep() {
      pendingResetTarget = null;
      document.getElementById('qaza-reset-step2').classList.add('hidden');
      document.getElementById('qaza-reset-step1').classList.remove('hidden');
    },
    executeConfirmedReset() {
      if (!pendingResetTarget) return;
      const data = readData();
      if (pendingResetTarget === 'all_prayers') {
        ['fajr', 'zuhr', 'asr', 'maghrib', 'isha', 'witr'].forEach(k => { data.base[k] = 0; data.rem[k] = 0; });
      } else if (pendingResetTarget === 'all_everything') {
        ITEMS.forEach(it => { data.base[it.key] = 0; data.rem[it.key] = 0; });
      } else {
        data.base[pendingResetTarget] = 0;
        data.rem[pendingResetTarget] = 0;
      }
      writeData(data);
      const doneLbl = pendingResetLabel;
      pendingResetTarget = null;
      this.closeModals();
      renderScreen();
      notify(doneLbl + ' کا ریکارڈ صفر کر دیا گیا۔');
    },
    closeModals() {
      ['qaza-article-modal', 'qaza-edit-item-modal', 'qaza-all-totals-modal', 'qaza-reset-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
    }
  };

  const origOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && name.indexOf('میزان') !== -1) { QazaModule.open(); return; }
    if (typeof origOpenModule === 'function') origOpenModule(name);
  };

  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () {
    QazaModule.hide();
    if (typeof origLogoutApp === 'function') origLogoutApp();
  };
})();