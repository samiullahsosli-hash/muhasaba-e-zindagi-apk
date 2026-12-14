 (function () {
  const oldStyle = document.getElementById('notes-module-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'notes-module-styles';
  style.textContent = `
    #notes-screen, #notes-editor-screen, #notes-reader-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      padding-bottom: 40px;
      background: #F6F4EE;
      width: 100%;
    }
    .nts-mihrab-wrap { padding: 10px 13px 0; }
    .nts-mihrab-header {
      position: relative;
      background: linear-gradient(160deg, #0D4B2E 0%, #0B4026 58%, #072B19 100%);
      color: #FFFFFF;
      padding: 10px 13px 14px;
      border-radius: 22px;
      border: 1.5px solid rgba(226, 198, 120, 0.58);
      box-shadow: 0 8px 22px rgba(10, 52, 32, 0.18);
      overflow: hidden;
    }
    .nts-mihrab-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
    .nts-mihrab-top { position: relative; z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .nts-hdr-pill {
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
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .nts-hdr-pill.gold { background: #FAF4E3; color: #0F5132; border-color: rgba(212, 180, 94, 0.8); }
    .nts-mihrab-center { position: relative; z-index: 3; text-align: center; padding: 4px 16px 2px; display: flex; flex-direction: column; align-items: center; gap: 2px; }
    .nts-mihrab-title { font-family: 'GandharaSuls', 'IBM Plex Sans Arabic', sans-serif; font-size: 24px; font-weight: 700; color: #FDF5DF; line-height: 1.25; text-shadow: 0 2px 8px rgba(0,0,0,0.25); }
    .nts-mihrab-sub { font-size: 11px; color: rgba(248, 232, 184, 0.9); font-weight: 500; }

    .nts-body { padding: 11px 13px; display: flex; flex-direction: column; gap: 11px; flex: 1; }
    .nts-search-wrap { display: flex; align-items: center; gap: 6px; }
    .nts-search-wrap.hidden { display: none; }
    .nts-search-inp { flex: 1; padding: 9px 13px; border: 1.2px solid #D5CFAF; border-radius: 999px; background: #FFFDFB; font-family: inherit; font-size: 13.5px; color: #162920; outline: none; }
    .nts-search-inp:focus { border-color: #0F5132; }

    .nts-ribbon {
      background: linear-gradient(180deg, #FFFDF8 0%, #FAF4E5 100%);
      border: 1.2px solid #D5BF86;
      border-right: 4px solid #0F5132;
      border-radius: 17px;
      padding: 11px 13px;
      box-shadow: 0 4px 12px rgba(15, 55, 35, 0.05);
    }
    .nts-ribbon-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
    .nts-ribbon-head { font-size: 13.5px; font-weight: 700; color: #0F5132; display: inline-flex; align-items: center; gap: 6px; }
    .nts-ribbon-edit {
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
    .nts-ribbon-line { font-size: 13px; color: #243A2F; line-height: 1.8; white-space: pre-wrap; }

    .nts-add-full {
      width: 100%;
      padding: 12px 16px;
      border: 1.2px solid rgba(212, 180, 94, 0.65);
      border-radius: 999px;
      background: linear-gradient(135deg, #0F5132 0%, #176B44 100%);
      color: #FDF5DF;
      font-family: inherit;
      font-size: 14.5px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 5px 14px rgba(15, 81, 50, 0.2);
    }

    .nts-list { display: flex; flex-direction: column; gap: 10px; }
    .nts-card {
      background: #FFFDFB;
      border: 1px solid #E2DDC9;
      border-right: 4px solid #1E7E52;
      border-radius: 16px;
      padding: 13px 14px;
      cursor: pointer;
      box-shadow: 0 3px 10px rgba(15, 55, 35, 0.045);
    }
    .nts-card:hover { border-color: #0F5132; }
    .nts-card.pinned { border-right-color: #C59326; background: #FFFEFA; }
    .nts-card.from-cal { border-right-color: #B48A1E; }
    .nts-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 5px; }
    .nts-card-title { font-size: 15px; font-weight: 700; color: #162920; line-height: 1.45; }
    .nts-badges-row { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
    .nts-pin-mark { font-size: 11px; color: #B38214; background: #FDF3D6; padding: 2px 7px; border-radius: 999px; font-weight: 700; white-space: nowrap; }
    .nts-cal-mark { font-size: 10.5px; color: #0F5132; background: #E4F4EB; border: 1px solid #C8E4D4; padding: 2px 7px; border-radius: 999px; font-weight: 700; white-space: nowrap; }
    .nts-card-preview { font-size: 13px; color: #5C7065; line-height: 1.65; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 9px; }
    .nts-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .nts-date-pill { font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: #F5EFE0; color: #0F5132; border: 1px solid #DFD2AF; }
    .nts-quick-edit { border: 1px solid #CFE0D6; background: #F5FAF7; color: #0F5132; border-radius: 8px; padding: 3px 9px; font-family: inherit; font-size: 11.5px; font-weight: 700; cursor: pointer; }
    .nts-empty { background: #FFFDFB; border: 1px dashed #CFC9B4; border-radius: 16px; padding: 28px 16px; text-align: center; color: #64786D; font-size: 13.5px; line-height: 1.85; }

    .nts-paper-editor { flex: 1; background: #FFFDF9; border: 1px solid #E5DFD2; border-radius: 20px; padding: 18px 16px; display: flex; flex-direction: column; gap: 10px; box-shadow: 0 6px 18px rgba(15,81,50,0.05); }
    .nts-title-inp { width: 100%; border: none; border-bottom: 1.5px solid #E6ECE8; padding: 6px 2px 10px; background: transparent; font-family: inherit; font-size: 18px; font-weight: 700; color: #0F5132; outline: none; }
    .nts-editor-date-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .nts-editor-date { font-size: 11.5px; color: #567063; font-weight: 600; }
    .nts-pick-date-btn { border: 1px solid #CFE0D6; background: #EDF6F1; color: #0F5132; border-radius: 999px; padding: 3px 10px; font-family: inherit; font-size: 11px; font-weight: 700; cursor: pointer; }
    .nts-body-inp { width: 100%; flex: 1; min-height: 300px; border: none; background: transparent; resize: none; font-family: inherit; font-size: 16px; line-height: 2; color: #182921; outline: none; }
    .nts-editor-foot { display: flex; align-items: center; justify-content: space-between; padding-top: 10px; border-top: 1px dashed #E2E9E5; font-size: 11.5px; color: #6C7F75; }

    .nts-paper-reader { background: #FFFDF9; border: 1px solid #E5DFD2; border-top: 4px solid #0F5132; border-radius: 20px; padding: 20px 17px; box-shadow: 0 6px 20px rgba(15,81,50,0.06); }
    .nts-read-title { font-size: 19px; font-weight: 700; color: #0F5132; line-height: 1.5; margin-bottom: 8px; }
    .nts-read-meta { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; padding-bottom: 12px; margin-bottom: 15px; border-bottom: 1px dashed #DCE6DF; font-size: 11.5px; color: #64786D; }
    .nts-read-body { font-size: 16.5px; line-height: 2.05; color: #182921; white-space: pre-wrap; word-break: break-word; min-height: 120px; }
    .nts-read-actions { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin-top: 18px; padding-top: 14px; border-top: 1px solid #EBF1EE; }
    .nts-act-btn { padding: 9px 6px; border-radius: 11px; border: 1px solid #CFE0D6; background: #F4FAF6; color: #0F5132; font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer; text-align: center; }
    .nts-act-btn.primary { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .nts-act-btn.danger { background: #FDECEC; color: #A61C1C; border-color: #F2BABA; }
    .nts-font-pair { display: flex; align-items: center; gap: 5px; }
    .nts-modal-inp { width: 100%; padding: 10px 12px; border: 1.5px solid #C6D8CD; border-radius: 12px; font-family: inherit; font-size: 14px; color: #182921; outline: none; margin-bottom: 10px; background: #FFFFFF; }

    body.dark-theme #notes-screen, body.dark-theme #notes-editor-screen, body.dark-theme #notes-reader-screen { background: #0E1914 !important; color: #E7F0EB !important; }
    body.dark-theme .nts-mihrab-header { background: linear-gradient(155deg, #092C1B 0%, #0C3B24 55%, #072215 100%) !important; }
    body.dark-theme .nts-ribbon { background: #1B2820 !important; border-color: #3B4B3A !important; border-right-color: #34B37A !important; }
    body.dark-theme .nts-card, body.dark-theme .nts-empty, body.dark-theme .nts-paper-editor, body.dark-theme .nts-paper-reader { background: #16241E !important; border-color: #283F34 !important; }
    body.dark-theme .nts-ribbon-head, body.dark-theme .nts-read-title, body.dark-theme .nts-title-inp { color: #6EE7B7 !important; border-color: #283F34 !important; }
    body.dark-theme .nts-card-title, body.dark-theme .nts-body-inp, body.dark-theme .nts-read-body, body.dark-theme .nts-ribbon-line { color: #EEF6F2 !important; }
    body.dark-theme .nts-card-preview, body.dark-theme .nts-read-meta, body.dark-theme .nts-editor-date, body.dark-theme .nts-editor-foot { color: #9EB5A9 !important; }
    body.dark-theme .nts-date-pill, body.dark-theme .nts-quick-edit, body.dark-theme .nts-act-btn, body.dark-theme .nts-pick-date-btn, body.dark-theme .nts-cal-mark, body.dark-theme .nts-ribbon-edit { background: #1F332A !important; border-color: #2E4A3D !important; color: #C4EED8 !important; }
    body.dark-theme .nts-search-inp { background: #111D18 !important; border-color: #2E4A3D !important; color: #EEF6F2 !important; }
  `;
  document.head.appendChild(style);

  const MIHRAB_SVG = `
    <svg class="nts-mihrab-svg" viewBox="0 0 430 130" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="ntsMihrabGeo" width="44" height="44" patternUnits="userSpaceOnUse">
          <polygon points="22,3 27,17 41,22 27,27 22,41 17,27 3,22 17,17" fill="none" stroke="#E6C97A" stroke-width="0.65" opacity="0.16"/>
        </pattern>
        <linearGradient id="ntsMihrabGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E6C97A" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.03"/>
        </linearGradient>
      </defs>
      <rect width="430" height="130" fill="url(#ntsMihrabGeo)" />
      <path d="M 18 130 L 18 86 C 18 64, 48 60, 78 48 C 122 32, 168 22, 215 8 C 262 22, 308 32, 352 48 C 382 60, 412 64, 412 86 L 412 130 Z"
            fill="url(#ntsMihrabGlow)" stroke="#E6C97A" stroke-width="1.35" stroke-opacity="0.68"/>
      <path d="M 27 130 L 27 89 C 27 70, 54 66, 84 54 C 126 39, 170 29, 215 16 C 260 29, 304 39, 346 54 C 376 66, 403 70, 403 89 L 403 130"
            fill="none" stroke="#E6C97A" stroke-width="0.7" stroke-opacity="0.38"/>
      <circle cx="215" cy="8" r="2.6" fill="#F2D785" opacity="0.85"/>
    </svg>
  `;

  const shell = document.querySelector('.app-shell') || document.body;
  ['notes-screen', 'notes-editor-screen', 'notes-reader-screen', 'nts-ribbon-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const listScr = document.createElement('section');
  listScr.id = 'notes-screen';
  listScr.className = 'hidden';
  listScr.innerHTML = `
    <div class="nts-mihrab-wrap">
      <header class="nts-mihrab-header">
        ${MIHRAB_SVG}
        <div class="nts-mihrab-top">
          <button type="button" class="nts-hdr-pill" onclick="NotesModule.backHome()">&#8594; واپس</button>
          <button type="button" class="nts-hdr-pill gold" onclick="NotesModule.toggleSearch()">🔍 تلاش</button>
        </div>
        <div class="nts-mihrab-center">
          <div class="nts-mihrab-title">میری یادداشت</div>
          <div class="nts-mihrab-sub">ذاتی تحریریں اور اہم باتیں</div>
        </div>
      </header>
    </div>
    <div class="nts-body">
      <div id="nts-search-wrap" class="nts-search-wrap hidden">
        <input id="nts-search-inp" class="nts-search-inp" type="text" placeholder="عنوان، تاریخ یا تحریر میں تلاش کریں..." oninput="NotesModule.renderList()" />
      </div>
      <div id="nts-ribbon-card" class="nts-ribbon"></div>
      <button class="nts-add-full" onclick="NotesModule.openEditor(null)">
        <span style="font-size:19px; line-height:1;">+</span>
        <span>نئی یادداشت لکھیں</span>
      </button>
      <div id="nts-list-wrap" class="nts-list"></div>
    </div>
  `;
  shell.appendChild(listScr);

  const editScr = document.createElement('section');
  editScr.id = 'notes-editor-screen';
  editScr.className = 'hidden';
  editScr.innerHTML = `
    <div class="nts-mihrab-wrap">
      <header class="nts-mihrab-header">
        ${MIHRAB_SVG}
        <div class="nts-mihrab-top">
          <button type="button" class="nts-hdr-pill" onclick="NotesModule.cancelEditor()">&#8594; واپس</button>
          <button type="button" class="nts-hdr-pill gold" onclick="NotesModule.saveNote()">محفوظ کریں</button>
        </div>
        <div class="nts-mihrab-center">
          <div id="nts-editor-heading" class="nts-mihrab-title" style="font-size:21px;">نئی یادداشت</div>
          <div class="nts-mihrab-sub">آرام سے اپنا مضمون لکھیں</div>
        </div>
      </header>
    </div>
    <div class="nts-body">
      <div class="nts-paper-editor">
        <input id="nts-title-inp" class="nts-title-inp" type="text" placeholder="مناسب عنوان لکھیں..." />
        <div class="nts-editor-date-row">
          <div id="nts-editor-date" class="nts-editor-date"></div>
          <button type="button" class="nts-pick-date-btn" onclick="NotesModule.pickEditorDate()">📅 تاریخ بدلیں</button>
        </div>
        <textarea id="nts-body-inp" class="nts-body-inp" placeholder="اپنا مضمون، خیالات یا ضروری یادداشت یہاں لکھیں..." oninput="NotesModule.updateWordCount()"></textarea>
        <div class="nts-editor-foot">
          <span id="nts-word-count">۰ الفاظ</span>
          <span>صرف آپ کے اکاؤنٹ میں محفوظ</span>
        </div>
      </div>
    </div>
  `;
  shell.appendChild(editScr);

  const readScr = document.createElement('section');
  readScr.id = 'notes-reader-screen';
  readScr.className = 'hidden';
  readScr.innerHTML = `
    <div class="nts-mihrab-wrap">
      <header class="nts-mihrab-header">
        ${MIHRAB_SVG}
        <div class="nts-mihrab-top">
          <button type="button" class="nts-hdr-pill" onclick="NotesModule.backToList()">&#8594; فہرست</button>
          <div class="nts-font-pair">
            <button type="button" class="nts-hdr-pill" onclick="NotesModule.changeFont(-2)">A−</button>
            <button type="button" class="nts-hdr-pill" onclick="NotesModule.changeFont(2)">A+</button>
          </div>
        </div>
        <div class="nts-mihrab-center">
          <div class="nts-mihrab-title" style="font-size:21px;">مطالعہ یادداشت</div>
          <div class="nts-mihrab-sub">ذاتی تحریر</div>
        </div>
      </header>
    </div>
    <div id="nts-reader-body" class="nts-body"></div>
  `;
  shell.appendChild(readScr);

  const ribbonModal = document.createElement('div');
  ribbonModal.id = 'nts-ribbon-modal';
  ribbonModal.className = 'modal-backdrop hidden';
  ribbonModal.innerHTML = `
    <div class="modal-box">
      <div class="modal-title">قلم اور یادداشت کا مضمون</div>
      <input id="nts-rib-title-inp" type="text" class="nts-modal-inp" placeholder="عنوان..." />
      <textarea id="nts-rib-body-inp" class="modal-textarea" placeholder="یادداشت کی اہمیت یا رہنمائی لکھیں..."></textarea>
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="NotesModule.saveRibbon()">محفوظ کریں</button>
        <button class="btn-outline" onclick="NotesModule.closeRibbonModal()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(ribbonModal);

  const KEY_RIBBON = 'muhasaba_notes_ribbon_v1';
  const DEFAULT_RIBBON = {
    title: 'قلم اور یادداشت',
    body: 'لکھنے سے باتیں، علمی نکات اور اہم خیالات محفوظ رہتے ہیں۔'
  };
  const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const EN_MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const toUrduDigits = v => String(v).replace(/\d/g, d => URDU_DIGITS[Number(d)]);

  let editingId = null;
  let currentReadId = null;
  let returnToReader = false;
  let returnToCalendar = false;
  let readerFontSize = 16.5;
  let editorSelectedDate = new Date();
  let editorCustomDateStr = '';

  function isAdmin() {
    const sec = document.getElementById('admin-section');
    if (sec && !sec.classList.contains('hidden')) return true;
    const b = document.getElementById('role-badge');
    return !!((function(){ var s=document.getElementById('admin-section'); if(s) return !s.classList.contains('hidden'); try{ var a=JSON.parse(localStorage.getItem('muhasaba_saved_auth_v1')||'null'); return !!(a && (a.isAdmin===true || String(a.phone||'').replace(/[^0-9]/g,'')==='0000000000')); }catch(e){ return false; } })());
  }

  function readRibbon() {
    try {
      const raw = localStorage.getItem(KEY_RIBBON);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && obj.body) return { title: obj.title || DEFAULT_RIBBON.title, body: obj.body };
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_RIBBON);
  }

  function getUserKey() {
    const b = document.getElementById('role-badge');
    if ((function(){ var s=document.getElementById('admin-section'); if(s) return !s.classList.contains('hidden'); try{ var a=JSON.parse(localStorage.getItem('muhasaba_saved_auth_v1')||'null'); return !!(a && (a.isAdmin===true || String(a.phone||'').replace(/[^0-9]/g,'')==='0000000000')); }catch(e){ return false; } })()) return 'muhasaba_notes_v1_admin_0000';
    const nameEl = document.getElementById('welcome-user-name');
    const nm = nameEl && nameEl.textContent.trim() ? nameEl.textContent.trim().replace(/\s+/g, '_') : 'user';
    return 'muhasaba_notes_v1_user_' + nm;
  }

  function readNotes() {
    try {
      const raw = localStorage.getItem(getUserKey());
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (e) {}
    return [];
  }

  function writeNotes(list) { localStorage.setItem(getUserKey(), JSON.stringify(list)); }

  function buildDateStamp(dt) {
    const d = dt instanceof Date ? dt : new Date();
    if (window.CalendarModule && typeof window.CalendarModule.formatHijriFull === 'function') {
      const h = window.CalendarModule.formatHijriFull(d);
      const g = typeof window.CalendarModule.formatGregShort === 'function'
        ? window.CalendarModule.formatGregShort(d)
        : (d.getDate() + ' ' + EN_MONTHS_SHORT[d.getMonth()] + ' ' + d.getFullYear());
      return h + ' • ' + g;
    }
    const hBox = document.getElementById('hijri-date-box');
    const hText = hBox && hBox.textContent.trim() ? hBox.textContent.trim() : '';
    const gText = d.getDate() + ' ' + EN_MONTHS_SHORT[d.getMonth()] + ' ' + d.getFullYear();
    return hText ? (hText + ' • ' + gText) : gText;
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function notify(msg) { if (typeof showToast === 'function') showToast(msg); }

  function hideAllAppScreens() {
    document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
      if (!el.id || el.id === 'lock-screen') return;
      el.classList.add('hidden');
    });
  }

  function renderRibbon() {
    const el = document.getElementById('nts-ribbon-card');
    if (!el) return;
    const rib = readRibbon();
    el.innerHTML = `
      <div class="nts-ribbon-top">
        <div class="nts-ribbon-head"><span style="color:#C4962C;">✦</span> <span>${escapeHtml(rib.title)}</span></div>
        ${isAdmin() ? `<button type="button" class="nts-ribbon-edit" onclick="NotesModule.openRibbonModal()">✎ ترمیم</button>` : ''}
      </div>
      <div class="nts-ribbon-line">${escapeHtml(rib.body)}</div>
    `;
  }

  window.NotesModule = {
    open() {
      returnToCalendar = false;
      hideAllAppScreens();
      document.getElementById('notes-screen').classList.remove('hidden');
      renderRibbon();
      this.renderList();
      window.scrollTo(0, 0);
    },
    backHome() {
      this.hide();
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
    },
    hide() {
      ['notes-screen', 'notes-editor-screen', 'notes-reader-screen', 'nts-ribbon-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
    },
    openRibbonModal() {
      if (!isAdmin()) return;
      const rib = readRibbon();
      document.getElementById('nts-rib-title-inp').value = rib.title;
      document.getElementById('nts-rib-body-inp').value = rib.body;
      document.getElementById('nts-ribbon-modal').classList.remove('hidden');
    },
    closeRibbonModal() { document.getElementById('nts-ribbon-modal').classList.add('hidden'); },
    saveRibbon() {
      if (!isAdmin()) return;
      const title = document.getElementById('nts-rib-title-inp').value.trim() || DEFAULT_RIBBON.title;
      const body = document.getElementById('nts-rib-body-inp').value.trim();
      if (!body) { notify('براہِ کرم مضمون درج کریں۔'); return; }
      localStorage.setItem(KEY_RIBBON, JSON.stringify({ title, body }));
      this.closeRibbonModal();
      renderRibbon();
      notify('مضمون محفوظ ہو گیا۔');
    },
    toggleSearch() {
      const wrap = document.getElementById('nts-search-wrap');
      const inp = document.getElementById('nts-search-inp');
      const willShow = wrap.classList.contains('hidden');
      wrap.classList.toggle('hidden', !willShow);
      if (willShow) inp.focus();
      else { inp.value = ''; this.renderList(); }
    },
    renderList() {
      const q = (document.getElementById('nts-search-inp').value || '').trim().toLowerCase();
      let list = readNotes().slice().sort((a, b) => {
        if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
      if (q) {
        list = list.filter(n =>
          (n.title || '').toLowerCase().includes(q) ||
          (n.body || '').toLowerCase().includes(q) ||
          (n.dateStr || '').toLowerCase().includes(q)
        );
      }

      const wrap = document.getElementById('nts-list-wrap');
      if (!list.length) {
        wrap.innerHTML = `<div class="nts-empty">${
          q ? 'اس تلاش سے کوئی یادداشت نہیں ملی۔' : 'ابھی کوئی یادداشت محفوظ نہیں ہے۔<br>اوپر <strong>+ نئی یادداشت لکھیں</strong> دبا کر پہلی تحریر محفوظ کریں۔'
        }</div>`;
        return;
      }

      wrap.innerHTML = list.map(n => `
        <div class="nts-card ${n.pinned ? 'pinned' : ''} ${n.calDateKey ? 'from-cal' : ''}" onclick="NotesModule.openReader('${n.id}')">
          <div class="nts-card-top">
            <div class="nts-card-title">${escapeHtml(n.title)}</div>
            <div class="nts-badges-row">
              ${n.calDateKey ? '<span class="nts-cal-mark">📅 کیلنڈر</span>' : ''}
              ${n.pinned ? '<span class="nts-pin-mark">📌 اہم</span>' : ''}
            </div>
          </div>
          <div class="nts-card-preview">${escapeHtml(n.body)}</div>
          <div class="nts-card-foot">
            <span class="nts-date-pill">📅 ${escapeHtml(n.dateStr || '')}</span>
            <button class="nts-quick-edit" onclick="event.stopPropagation(); NotesModule.openEditor('${n.id}', false)">✎ ترمیم</button>
          </div>
        </div>
      `).join('');
    },
    openEditor(id, fromReader) {
      editingId = id || null;
      returnToReader = !!fromReader;
      const heading = document.getElementById('nts-editor-heading');
      const tInp = document.getElementById('nts-title-inp');
      const bInp = document.getElementById('nts-body-inp');
      const dEl = document.getElementById('nts-editor-date');

      if (editingId) {
        const note = readNotes().find(n => n.id === editingId);
        if (!note) return;
        heading.textContent = 'یادداشت میں ترمیم';
        tInp.value = note.title || '';
        bInp.value = note.body || '';
        editorCustomDateStr = note.dateStr || buildDateStamp(new Date());
        editorSelectedDate = new Date();
        dEl.textContent = '📅 ' + editorCustomDateStr;
      } else {
        heading.textContent = 'نئی یادداشت';
        tInp.value = '';
        bInp.value = '';
        editorSelectedDate = new Date();
        editorCustomDateStr = buildDateStamp(editorSelectedDate);
        dEl.textContent = '📅 ' + editorCustomDateStr;
      }

      hideAllAppScreens();
      document.getElementById('notes-editor-screen').classList.remove('hidden');
      this.updateWordCount();
      window.scrollTo(0, 0);
      setTimeout(() => tInp.focus(), 60);
    },
    pickEditorDate() {
      if (window.CalendarModule && typeof window.CalendarModule.openPicker === 'function') {
        window.CalendarModule.openPicker({
          initialDate: editorSelectedDate,
          title: 'یادداشت کی تاریخ منتخب کریں',
          onSelect: function (dt) {
            editorSelectedDate = dt;
            editorCustomDateStr = buildDateStamp(dt);
            const dEl = document.getElementById('nts-editor-date');
            if (dEl) dEl.textContent = '📅 ' + editorCustomDateStr;
          }
        });
      }
    },
    updateWordCount() {
      const txt = (document.getElementById('nts-body-inp').value || '').trim();
      const count = txt ? txt.split(/\s+/).length : 0;
      document.getElementById('nts-word-count').textContent = toUrduDigits(count) + ' الفاظ';
    },
    cancelEditor() {
      if (returnToReader && editingId) this.openReader(editingId);
      else this.open();
    },
    saveNote() {
      const title = document.getElementById('nts-title-inp').value.trim();
      const body = document.getElementById('nts-body-inp').value.trim();
      if (!title && !body) { notify('براہِ کرم عنوان یا مضمون درج کریں۔'); return; }
      const finalTitle = title || body.split('\n')[0].slice(0, 36);
      const list = readNotes();
      const nowStamp = buildDateStamp(new Date());

      if (editingId) {
        const idx = list.findIndex(n => n.id === editingId);
        if (idx !== -1) {
          list[idx].title = finalTitle;
          list[idx].body = body;
          if (editorCustomDateStr) list[idx].dateStr = editorCustomDateStr;
          list[idx].updatedStr = nowStamp;
          list[idx].updatedAt = Date.now();
        }
        writeNotes(list);
        notify('ترمیم کامیابی سے محفوظ ہو گئی۔');
        this.openReader(editingId);
      } else {
        list.unshift({
          id: 'nts_' + Date.now(),
          title: finalTitle,
          body,
          dateStr: editorCustomDateStr || nowStamp,
          updatedStr: '',
          pinned: false,
          createdAt: Date.now()
        });
        writeNotes(list);
        notify('یادداشت محفوظ ہو گئی۔');
        this.open();
      }
    },
    saveFromCalendar(opts) {
      if (!opts || !opts.body || !opts.body.trim()) return opts && opts.noteId ? opts.noteId : null;
      const list = readNotes();
      const cleanBody = opts.body.trim();
      const cleanTitle = (opts.title || '').trim() || cleanBody.split('\n')[0].slice(0, 40) || 'تاریخ کی تفصیلی یادداشت';
      const stamp = opts.dateStr || buildDateStamp(new Date());

      if (opts.noteId) {
        const idx = list.findIndex(n => n.id === opts.noteId);
        if (idx !== -1) {
          list[idx].title = cleanTitle;
          list[idx].body = cleanBody;
          list[idx].dateStr = stamp;
          list[idx].calDateKey = opts.dateKey || list[idx].calDateKey || '';
          list[idx].updatedStr = buildDateStamp(new Date());
          list[idx].updatedAt = Date.now();
          writeNotes(list);
          return list[idx].id;
        }
      }

      const newId = 'nts_cal_' + Date.now();
      list.unshift({
        id: newId,
        title: cleanTitle,
        body: cleanBody,
        dateStr: stamp,
        calDateKey: opts.dateKey || '',
        updatedStr: '',
        pinned: false,
        createdAt: Date.now()
      });
      writeNotes(list);
      return newId;
    },
    getNoteById(id) { return id ? (readNotes().find(n => n.id === id) || null) : null; },
    deleteNoteSilent(id) { if (id) writeNotes(readNotes().filter(n => n.id !== id)); },
    openReader(id, fromCal) {
      const note = readNotes().find(n => n.id === id);
      if (!note) { notify('یہ تفصیلی یادداشت موجود نہیں ہے۔'); return; }
      currentReadId = id;
      if (typeof fromCal === 'boolean') returnToCalendar = fromCal;
      hideAllAppScreens();
      document.getElementById('notes-reader-screen').classList.remove('hidden');
      this.renderReader(note);
      window.scrollTo(0, 0);
    },
    renderReader(note) {
      const n = note || readNotes().find(x => x.id === currentReadId);
      if (!n) { this.open(); return; }

      document.getElementById('nts-reader-body').innerHTML = `
        <div class="nts-paper-reader">
          <div class="nts-read-title">${escapeHtml(n.title)}</div>
          <div class="nts-read-meta">
            <span>📅 ${escapeHtml(n.dateStr || '')}</span>
            ${n.calDateKey ? '<span>کیلنڈر سے منسلک تفصیلی مضمون</span>' : (n.updatedStr ? `<span>آخری ترمیم: ${escapeHtml(n.updatedStr)}</span>` : '<span>ذاتی یادداشت</span>')}
          </div>
          <div id="nts-read-text-el" class="nts-read-body" style="font-size:${readerFontSize}px;">${escapeHtml(n.body)}</div>
          <div class="nts-read-actions">
            <button class="nts-act-btn primary" onclick="NotesModule.openEditor('${n.id}', true)">✎ ترمیم</button>
            <button class="nts-act-btn" onclick="NotesModule.togglePin('${n.id}')">${n.pinned ? '📌 ہٹائیں' : '📌 پن کریں'}</button>
            <button class="nts-act-btn" onclick="NotesModule.copyNote('${n.id}')">📋 کاپی</button>
            <button class="nts-act-btn danger" onclick="NotesModule.deleteNote('${n.id}')">🗑 حذف</button>
          </div>
        </div>
      `;
    },
    backToList() {
      if (returnToCalendar && window.CalendarModule && typeof window.CalendarModule.open === 'function') {
        returnToCalendar = false;
        window.CalendarModule.open();
        return;
      }
      this.open();
    },
    changeFont(delta) {
      readerFontSize = Math.max(13, Math.min(26, readerFontSize + delta));
      const el = document.getElementById('nts-read-text-el');
      if (el) el.style.fontSize = readerFontSize + 'px';
    },
    togglePin(id) {
      const list = readNotes();
      const n = list.find(x => x.id === id);
      if (!n) return;
      n.pinned = !n.pinned;
      writeNotes(list);
      this.renderReader(n);
      notify(n.pinned ? 'یادداشت اوپر پن کر دی گئی۔' : 'پن ہٹا دیا گیا۔');
    },
    copyNote(id) {
      const n = readNotes().find(x => x.id === id);
      if (!n) return;
      const fullText = n.title + '\n\n' + n.body;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullText).then(() => notify('مکمل یادداشت کاپی ہو گئی۔')).catch(() => fallbackCopy(fullText));
      } else {
        fallbackCopy(fullText);
      }
      function fallbackCopy(t) {
        const ta = document.createElement('textarea');
        ta.value = t;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); notify('مکمل یادداشت کاپی ہو گئی۔'); } catch (e) {}
        ta.remove();
      }
    },
    deleteNote(id) {
      if (!confirm('کیا آپ واقعی یہ یادداشت حذف کرنا چاہتے ہیں؟')) return;
      writeNotes(readNotes().filter(n => n.id !== id));
      notify('یادداشت حذف کر دی گئی۔');
      this.open();
    }
  };

  const origOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && /(یادداشت|ڈائری|نوٹ|نوٹس|notes|diary)/i.test(name)) { NotesModule.open(); return; }
    NotesModule.hide();
    if (typeof origOpenModule === 'function') origOpenModule(name);
  };

  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () {
    NotesModule.hide();
    if (typeof origLogoutApp === 'function') origLogoutApp();
  };
})();