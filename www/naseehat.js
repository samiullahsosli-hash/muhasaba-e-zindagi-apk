 (function () {
  const oldStyle = document.getElementById('naseehat-module-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'naseehat-module-styles';
  style.textContent = `
    #naseehat-screen, #naseehat-reader-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding-bottom: 40px;
      background: #F6F4EE;
      min-height: 100vh;
      width: 100%;
    }
    .nas-mihrab-wrap { padding: 10px 13px 0; }
    .nas-mihrab-header {
      position: relative;
      background: linear-gradient(160deg, #0D4B2E 0%, #0B4026 58%, #072B19 100%);
      color: #FFFFFF;
      padding: 10px 13px 14px;
      border-radius: 22px;
      border: 1.5px solid rgba(226, 198, 120, 0.58);
      box-shadow: 0 8px 22px rgba(10, 52, 32, 0.18);
      overflow: hidden;
    }
    .nas-mihrab-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
    .nas-mihrab-top { position: relative; z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .nas-hdr-pill {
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
    .nas-hdr-pill.gold { background: #FAF4E3; color: #0F5132; border-color: rgba(212, 180, 94, 0.8); }
    .nas-mihrab-center { position: relative; z-index: 3; text-align: center; padding: 4px 16px 2px; display: flex; flex-direction: column; align-items: center; gap: 2px; }
    .nas-mihrab-title { font-family: 'GandharaSuls', 'IBM Plex Sans Arabic', sans-serif; font-size: 24px; font-weight: 700; color: #FDF5DF; line-height: 1.25; text-shadow: 0 2px 8px rgba(0,0,0,0.25); }
    .nas-mihrab-sub { font-size: 11px; color: rgba(248, 232, 184, 0.9); font-weight: 500; }

    .nas-body { padding: 12px 13px; display: flex; flex-direction: column; gap: 10px; }
    .nas-ribbon-card {
      background: #FFFDFB;
      border: 1px solid #E2DDC9;
      border-right: 4.5px solid #0F5132;
      border-radius: 16px;
      padding: 13px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      box-shadow: 0 3px 10px rgba(15, 55, 35, 0.045);
      transition: border-color 0.14s ease;
    }
    .nas-ribbon-card:hover { border-color: #0F5132; }
    .nas-ribbon-info { flex: 1; min-width: 0; }
    .nas-ribbon-title { font-size: 15px; font-weight: 700; color: #162920; line-height: 1.45; margin-bottom: 5px; }
    .nas-ribbon-meta { display: flex; align-items: center; gap: 8px; font-size: 11.5px; color: #687A70; flex-wrap: wrap; }
    .nas-date-badge { background: #F5EFE0; color: #0F5132; border: 1px solid #DFD2AF; padding: 2px 9px; border-radius: 999px; font-weight: 700; font-size: 11px; }
    .nas-ribbon-arrow { width: 30px; height: 30px; border-radius: 10px; background: #EDF6F1; color: #0F5132; display: inline-flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 700; flex-shrink: 0; }
    .nas-empty-box { background: #FFFDFB; border: 1px dashed #CFC9B4; border-radius: 16px; padding: 28px 16px; text-align: center; color: #687A70; font-size: 13.5px; line-height: 1.8; }

    .nas-reader-card {
      background: #FFFDF9;
      border: 1.2px solid #DFD6BE;
      border-top: 4px solid #0F5132;
      border-radius: 18px;
      padding: 18px 16px;
      box-shadow: 0 5px 16px rgba(15, 55, 35, 0.06);
    }
    .nas-reader-title { font-size: 18px; font-weight: 700; color: #0F5132; line-height: 1.5; margin-bottom: 8px; }
    .nas-reader-date { font-size: 12px; color: #687A70; padding-bottom: 12px; margin-bottom: 14px; border-bottom: 1px dashed #DCE8E1; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .nas-reader-text { font-size: 16px; color: #182921; line-height: 2; white-space: pre-wrap; word-break: break-word; }
    .nas-font-tools { display: flex; align-items: center; gap: 5px; }
    .nas-admin-bar { display: flex; gap: 8px; margin-top: 16px; padding-top: 12px; border-top: 1px solid #EBF1EE; }
    .nas-del-btn { flex: 1; padding: 9px; border-radius: 11px; border: 1px solid #F2BABA; background: #FDECEC; color: #A61C1C; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
    .nas-field { width: 100%; padding: 10px 12px; border: 1.5px solid #C6D8CD; border-radius: 12px; font-family: inherit; font-size: 14px; color: #182921; outline: none; margin-bottom: 10px; background: #FFFFFF; }
    .nas-field:focus { border-color: #0F5132; }

    body.dark-theme #naseehat-screen, body.dark-theme #naseehat-reader-screen { background: #0E1914 !important; color: #E7F0EB !important; }
    body.dark-theme .nas-mihrab-header { background: linear-gradient(155deg, #092C1B 0%, #0C3B24 55%, #072215 100%) !important; }
    body.dark-theme .nas-ribbon-card, body.dark-theme .nas-reader-card, body.dark-theme .nas-empty-box { background: #16241E !important; border-color: #283F34 !important; border-right-color: #34B37A !important; }
    body.dark-theme .nas-reader-card { border-top-color: #34B37A !important; }
    body.dark-theme .nas-ribbon-title, body.dark-theme .nas-reader-text { color: #EEF6F2 !important; }
    body.dark-theme .nas-reader-title { color: #62D9A0 !important; }
    body.dark-theme .nas-ribbon-meta, body.dark-theme .nas-reader-date { color: #9EB5A9 !important; border-color: #283F34 !important; }
    body.dark-theme .nas-date-badge, body.dark-theme .nas-ribbon-arrow { background: #1F332A !important; border-color: #2E4A3D !important; color: #BFEBD5 !important; }
  `;
  document.head.appendChild(style);

  const MIHRAB_SVG = `
    <svg class="nas-mihrab-svg" viewBox="0 0 430 130" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="nasMihrabGeo" width="44" height="44" patternUnits="userSpaceOnUse">
          <polygon points="22,3 27,17 41,22 27,27 22,41 17,27 3,22 17,17" fill="none" stroke="#E6C97A" stroke-width="0.65" opacity="0.16"/>
        </pattern>
        <linearGradient id="nasMihrabGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E6C97A" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.03"/>
        </linearGradient>
      </defs>
      <rect width="430" height="130" fill="url(#nasMihrabGeo)" />
      <path d="M 18 130 L 18 86 C 18 64, 48 60, 78 48 C 122 32, 168 22, 215 8 C 262 22, 308 32, 352 48 C 382 60, 412 64, 412 86 L 412 130 Z"
            fill="url(#nasMihrabGlow)" stroke="#E6C97A" stroke-width="1.35" stroke-opacity="0.68"/>
      <path d="M 27 130 L 27 89 C 27 70, 54 66, 84 54 C 126 39, 170 29, 215 16 C 260 29, 304 39, 346 54 C 376 66, 403 70, 403 89 L 403 130"
            fill="none" stroke="#E6C97A" stroke-width="0.7" stroke-opacity="0.38"/>
      <circle cx="215" cy="8" r="2.6" fill="#F2D785" opacity="0.85"/>
    </svg>
  `;

  const shell = document.querySelector('.app-shell') || document.body;
  ['naseehat-screen', 'naseehat-reader-screen', 'nas-editor-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const listScr = document.createElement('section');
  listScr.id = 'naseehat-screen';
  listScr.className = 'hidden';
  listScr.innerHTML = `
    <div class="nas-mihrab-wrap">
      <header class="nas-mihrab-header">
        ${MIHRAB_SVG}
        <div class="nas-mihrab-top">
          <button type="button" class="nas-hdr-pill" onclick="NaseehatModule.backHome()">&#8594; واپس</button>
          <button type="button" id="nas-admin-add-btn" class="nas-hdr-pill gold hidden" onclick="NaseehatModule.openEditor()">+ نئی نصیحت</button>
        </div>
        <div class="nas-mihrab-center">
          <div class="nas-mihrab-title">نصیحتیں و مضامین</div>
          <div class="nas-mihrab-sub">ایڈمن کی جانب سے علمی و اصلاحی باتیں</div>
        </div>
      </header>
    </div>
    <div id="nas-list-body" class="nas-body"></div>
  `;
  shell.appendChild(listScr);

  const readScr = document.createElement('section');
  readScr.id = 'naseehat-reader-screen';
  readScr.className = 'hidden';
  readScr.innerHTML = `
    <div class="nas-mihrab-wrap">
      <header class="nas-mihrab-header">
        ${MIHRAB_SVG}
        <div class="nas-mihrab-top">
          <button type="button" class="nas-hdr-pill" onclick="NaseehatModule.backToList()">&#8594; فہرست</button>
          <div class="nas-font-tools">
            <button type="button" class="nas-hdr-pill" onclick="NaseehatModule.changeFont(-2)">A−</button>
            <button type="button" class="nas-hdr-pill" onclick="NaseehatModule.changeFont(2)">A+</button>
          </div>
        </div>
        <div class="nas-mihrab-center">
          <div class="nas-mihrab-title" style="font-size:21px;">مطالعہ نصیحت</div>
          <div class="nas-mihrab-sub">علمی و اصلاحی مضمون</div>
        </div>
      </header>
    </div>
    <div id="nas-reader-body" class="nas-body"></div>
  `;
  shell.appendChild(readScr);

  const modal = document.createElement('div');
  modal.id = 'nas-editor-modal';
  modal.className = 'modal-backdrop hidden';
  modal.innerHTML = `
    <div class="modal-box">
      <div id="nas-modal-title" class="modal-title">نئی نصیحت یا مضمون بھیجیں</div>
      <input id="nas-inp-title" type="text" class="nas-field" placeholder="عنوان درج کریں..." />
      <textarea id="nas-inp-body" class="modal-textarea" style="min-height:150px;" placeholder="مکمل نصیحت یا مضمون یہاں لکھیں..."></textarea>
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="NaseehatModule.saveItem()">شائع کریں</button>
        <button class="btn-outline" onclick="NaseehatModule.closeEditor()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(modal);

  const KEY_LIST = 'muhasaba_naseehat_list_v1';
  let currentReadId = null;
  let editingId = null;
  let readerFontSize = 16;

  function isAdmin() {
    const sec = document.getElementById('admin-section');
    if (sec && !sec.classList.contains('hidden')) return true;
    const b = document.getElementById('role-badge');
    return !!((function(){ var s=document.getElementById('admin-section'); if(s) return !s.classList.contains('hidden'); try{ var a=JSON.parse(localStorage.getItem('muhasaba_saved_auth_v1')||'null'); return !!(a && (a.isAdmin===true || String(a.phone||'').replace(/[^0-9]/g,'')==='0000000000')); }catch(e){ return false; } })());
  }

  function readList() {
    try {
      const raw = localStorage.getItem(KEY_LIST);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (e) {}
    return [
      {
        id: 'nas_welcome_1',
        title: 'وقت کی قدر اور روزانہ محاسبہ',
        body: 'ہر رات سونے سے پہلے چند منٹ نکال کر اپنے دن بھر کے اعمال کا جائزہ لیں۔ جو نیکیاں نصیب ہوئیں ان پر اللہ تعالیٰ کا شکر ادا کریں، اور جہاں کوتاہی رہ گئی ہو وہاں استغفار کر کے کل کی بہتری کا پختہ ارادہ کریں۔',
        dateStr: getTodayLabel(),
        createdAt: Date.now()
      }
    ];
  }

  function writeList(list) { localStorage.setItem(KEY_LIST, JSON.stringify(list)); }

  function getTodayLabel() {
    const hijriBox = document.getElementById('hijri-date-box');
    const hText = hijriBox && hijriBox.textContent.trim() ? hijriBox.textContent.trim() : '';
    const d = new Date();
    const gText = d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
    return hText ? (hText + ' • ' + gText) : gText;
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function notify(msg) { if (typeof showToast === 'function') showToast(msg); }

  function renderList() {
    const admin = isAdmin();
    const addBtn = document.getElementById('nas-admin-add-btn');
    if (addBtn) addBtn.classList.toggle('hidden', !admin);

    const list = readList().slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    const wrap = document.getElementById('nas-list-body');

    if (!list.length) {
      wrap.innerHTML = `<div class="nas-empty-box">ابھی کوئی نصیحت یا مضمون شائع نہیں کیا گیا۔${admin ? '<br>اوپر <strong>+ نئی نصیحت</strong> دبا کر پہلا مضمون بھیجیں۔' : ''}</div>`;
      return;
    }

    wrap.innerHTML = list.map(item => `
      <div class="nas-ribbon-card" onclick="NaseehatModule.openReader('${item.id}')">
        <div class="nas-ribbon-info">
          <div class="nas-ribbon-title">${escapeHtml(item.title)}</div>
          <div class="nas-ribbon-meta">
            <span class="nas-date-badge">📅 ${escapeHtml(item.dateStr || '')}</span>
          </div>
        </div>
        <span class="nas-ribbon-arrow">&#8592;</span>
      </div>
    `).join('');
  }

  function renderReader() {
    const list = readList();
    const item = list.find(x => x.id === currentReadId);
    if (!item) { NaseehatModule.backToList(); return; }

    const adminControls = isAdmin() ? `
      <div class="nas-admin-bar">
        <button class="btn-outline" style="flex:1;" onclick="NaseehatModule.openEditor('${item.id}')">✎ ترمیم کریں</button>
        <button class="nas-del-btn" onclick="NaseehatModule.deleteItem('${item.id}')">🗑 حذف کریں</button>
      </div>
    ` : '';

    document.getElementById('nas-reader-body').innerHTML = `
      <div class="nas-reader-card">
        <div class="nas-reader-title">${escapeHtml(item.title)}</div>
        <div class="nas-reader-date">
          <span>📅 ${escapeHtml(item.dateStr || '')}</span>
          <span>منجانب: ایڈمن</span>
        </div>
        <div id="nas-reader-text-el" class="nas-reader-text" style="font-size:${readerFontSize}px;">${escapeHtml(item.body)}</div>
        ${adminControls}
      </div>
    `;
  }

  window.NaseehatModule = {
    open() {
      document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
        if (!el.id || el.id === 'lock-screen') return;
        el.classList.add('hidden');
      });
      document.getElementById('naseehat-screen').classList.remove('hidden');
      renderList();
      window.scrollTo(0, 0);
    },
    backHome() {
      this.hide();
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
    },
    hide() {
      ['naseehat-screen', 'naseehat-reader-screen', 'nas-editor-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
    },
    openReader(id) {
      currentReadId = id;
      document.getElementById('naseehat-screen').classList.add('hidden');
      document.getElementById('naseehat-reader-screen').classList.remove('hidden');
      renderReader();
      window.scrollTo(0, 0);
    },
    backToList() {
      document.getElementById('naseehat-reader-screen').classList.add('hidden');
      document.getElementById('naseehat-screen').classList.remove('hidden');
      renderList();
      window.scrollTo(0, 0);
    },
    changeFont(delta) {
      readerFontSize = Math.max(13, Math.min(26, readerFontSize + delta));
      const el = document.getElementById('nas-reader-text-el');
      if (el) el.style.fontSize = readerFontSize + 'px';
    },
    openEditor(id) {
      if (!isAdmin()) return;
      editingId = id || null;
      const titleInp = document.getElementById('nas-inp-title');
      const bodyInp = document.getElementById('nas-inp-body');
      const modalTitle = document.getElementById('nas-modal-title');

      if (editingId) {
        const item = readList().find(x => x.id === editingId);
        if (!item) return;
        modalTitle.textContent = 'نصیحت میں ترمیم کریں';
        titleInp.value = item.title;
        bodyInp.value = item.body;
      } else {
        modalTitle.textContent = 'نئی نصیحت یا مضمون بھیجیں';
        titleInp.value = '';
        bodyInp.value = '';
      }
      document.getElementById('nas-editor-modal').classList.remove('hidden');
    },
    closeEditor() { document.getElementById('nas-editor-modal').classList.add('hidden'); },
    saveItem() {
      if (!isAdmin()) return;
      const title = document.getElementById('nas-inp-title').value.trim();
      const body = document.getElementById('nas-inp-body').value.trim();
      if (!title || !body) { notify('براہِ کرم عنوان اور مضمون دونوں درج کریں۔'); return; }

      const list = readList();
      if (editingId) {
        const idx = list.findIndex(x => x.id === editingId);
        if (idx !== -1) {
          list[idx].title = title;
          list[idx].body = body;
        }
        writeList(list);
        this.closeEditor();
        renderReader();
        notify('نصیحت اپ ڈیٹ ہو گئی۔');
      } else {
        list.unshift({
          id: 'nas_' + Date.now(),
          title,
          body,
          dateStr: getTodayLabel(),
          createdAt: Date.now()
        });
        writeList(list);
        this.closeEditor();
        renderList();
        notify('نئی نصیحت شائع ہو گئی۔');
      }
    },
    deleteItem(id) {
      if (!isAdmin()) return;
      if (!confirm('کیا آپ واقعی اس نصیحت کو حذف کرنا چاہتے ہیں؟')) return;
      writeList(readList().filter(x => x.id !== id));
      this.backToList();
      notify('نصیحت حذف کر دی گئی۔');
    }
  };

  const origOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && name.indexOf('نصیحت') !== -1) { NaseehatModule.open(); return; }
    NaseehatModule.hide();
    if (typeof origOpenModule === 'function') origOpenModule(name);
  };

  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () {
    NaseehatModule.hide();
    if (typeof origLogoutApp === 'function') origLogoutApp();
  };
})();