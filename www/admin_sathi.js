(function () {
  const oldStyle = document.getElementById('admin-sathi-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'admin-sathi-styles';
  style.textContent = `
    #admin-sathi-screen { flex: 1; display: flex; flex-direction: column; min-height: 100vh; padding-bottom: 48px; background: #F2F6F4; }
    .sth-header { position: sticky; top: 0; z-index: 16; background: #FFFFFF; border-bottom: 1px solid #DFEAE3; padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .sth-h-center { flex: 1; text-align: center; min-width: 0; }
    .sth-h-center h2 { font-size: 16px; font-weight: 700; color: #0F5132; line-height: 1.3; }
    .sth-h-center span { display: block; font-size: 11px; color: #64786D; }
    .sth-plus-btn { width: 38px; height: 38px; border-radius: 50%; border: none; background: #0F5132; color: #FFFFFF; font-size: 22px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 3px 10px rgba(15,81,50,0.22); line-height: 1; }
    .sth-plus-btn:hover { background: #146C43; }
    .sth-body { padding: 13px 14px; display: flex; flex-direction: column; gap: 11px; flex: 1; }
    .sth-search { width: 100%; padding: 10px 13px; border: 1.5px solid #C6D8CD; border-radius: 13px; background: #FFFFFF; font-family: inherit; font-size: 13.5px; color: #162920; outline: none; }
    .sth-search:focus { border-color: #0F5132; }
    .sth-filters { display: flex; gap: 6px; overflow-x: auto; }
    .sth-chip { padding: 5px 12px; border-radius: 999px; border: 1px solid #CFE0D6; background: #FFFFFF; color: #4A6356; font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    .sth-chip.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .sth-list { display: flex; flex-direction: column; gap: 9px; }
    .sth-card { background: #FFFFFF; border: 1px solid #E2ECE6; border-right: 4px solid #1E7E52; border-radius: 16px; padding: 12px 13px; display: flex; align-items: center; justify-content: space-between; gap: 10px; cursor: pointer; box-shadow: 0 2px 8px rgba(15,81,50,0.04); transition: transform 0.12s, border-color 0.12s; }
    .sth-card:hover { border-color: #0F5132; transform: translateY(-1px); }
    .sth-card.is-admin { border-right-color: #C59326; }
    .sth-card.is-suspended { border-right-color: #B42318; opacity: 0.88; }
    .sth-card-right { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }
    .sth-avatar { width: 40px; height: 40px; border-radius: 50%; background: #E6F4EC; color: #0F5132; font-size: 15px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; border: 1px solid #CBE5D6; }
    .sth-info { min-width: 0; }
    .sth-name { font-size: 15px; font-weight: 700; color: #162920; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sth-phone { font-size: 11.5px; color: #64786D; margin-top: 2px; font-family: system-ui, -apple-system, sans-serif; direction: ltr; text-align: right; }
    .sth-badges { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0; }
    .sth-badge-row { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; justify-content: flex-end; }
    .sth-pill { font-size: 10.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: #EEF4F1; color: #2D4A3B; white-space: nowrap; }
    .sth-pill.role-admin { background: #FDF3D6; color: #9A6700; }
    .sth-pill.role-user { background: #E4F3EA; color: #0F5132; }
    .sth-pill.opt-yes { background: #0F5132; color: #FFFFFF; }
    .sth-pill.opt-no { background: #ECEFED; color: #5E7067; }
    .sth-pill.susp-pill { background: #FDECEC; color: #B42318; }
    .sth-empty { background: #FFFFFF; border: 1px dashed #C7D8CE; border-radius: 16px; padding: 26px 16px; text-align: center; color: #64786D; font-size: 13.5px; line-height: 1.85; }
    .sth-lbl { display: block; font-size: 12px; font-weight: 700; color: #2B4739; margin: 7px 0 4px; }
    .sth-inp { width: 100%; padding: 9px 11px; border: 1.5px solid #C6D8CD; border-radius: 11px; background: #FAFDFB; font-family: inherit; font-size: 13.5px; color: #162920; outline: none; }
    .sth-inp:focus { border-color: #0F5132; background: #FFFFFF; }
    .sth-hint { margin-top: 5px; padding: 6px 9px; border-radius: 9px; font-size: 11.5px; line-height: 1.55; background: #FEF6E4; border: 1px solid #EBD49B; color: #7C5200; }
    .sth-hint.err { background: #FDECEC; border-color: #F2BABA; color: #B42318; }
    .sth-hint.hidden { display: none; }
    .sth-toggle-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 3px; }
    .sth-tbtn { padding: 8px 6px; border-radius: 11px; border: 1.5px solid #CFE0D6; background: #F4F9F6; color: #3D574A; font-family: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .sth-tbtn.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .sth-sub-note { font-size: 11px; color: #64786D; margin-top: 4px; line-height: 1.55; }
    .sth-det-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin: 10px 0 10px; font-size: 12.5px; }
    .sth-det-cell { background: #F5FAF7; border: 1px solid #E1ECE5; border-radius: 10px; padding: 7px 9px; }
    .sth-det-cell span { display: block; font-size: 10.5px; color: #64786D; }
    .sth-det-cell strong { color: #162920; font-size: 13px; }
    .sth-susp-btn { width: 100%; padding: 9px 12px; border-radius: 11px; border: 1.5px solid #E2C575; background: #FDF3D6; color: #8A5A00; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; margin-bottom: 6px; }
    .sth-susp-btn.restore { border-color: #1E7E52; background: #E4F3EA; color: #0F5132; }
    .sth-del-btn { padding: 9px 12px; border-radius: 11px; border: 1px solid #F2BABA; background: #FDECEC; color: #A61C1C; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
    .sth-user-perm-box { margin: 10px 14px; background: #FFFFFF; border: 1px solid #DCE8E1; border-right: 4px solid #0F5132; border-radius: 15px; padding: 11px 13px; display: flex; align-items: center; justify-content: space-between; gap: 10px; box-shadow: 0 2px 8px rgba(15,81,50,0.04); }
    .sth-user-perm-box.hidden { display: none; }
    body.dark-theme #admin-sathi-screen { background: #0E1713 !important; color: #E7F0EB !important; }
    body.dark-theme .sth-header { background: #16241E !important; border-color: #253A30 !important; }
    body.dark-theme .sth-card, body.dark-theme .sth-empty, body.dark-theme .sth-user-perm-box { background: #172620 !important; border-color: #283F34 !important; }
    body.dark-theme .sth-name, body.dark-theme .sth-det-cell strong { color: #EEF6F2 !important; }
    body.dark-theme .sth-phone, body.dark-theme .sth-sub-note, body.dark-theme .sth-lbl { color: #9EB5A9 !important; }
    body.dark-theme .sth-search, body.dark-theme .sth-inp { background: #111D18 !important; border-color: #2E4A3D !important; color: #EEF6F2 !important; }
    body.dark-theme .sth-avatar, body.dark-theme .sth-chip, body.dark-theme .sth-tbtn, body.dark-theme .sth-det-cell { background: #1F332A !important; border-color: #2E4A3D !important; color: #C4EED8 !important; }
    body.dark-theme .sth-chip.active, body.dark-theme .sth-tbtn.active { background: #197A4E !important; color: #FFFFFF !important; }
  `;
  document.head.appendChild(style);

  const shell = document.querySelector('.app-shell') || document.body;
  ['admin-sathi-screen', 'sth-detail-modal', 'sth-form-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const scr = document.createElement('section');
  scr.id = 'admin-sathi-screen';
  scr.className = 'hidden';
  scr.innerHTML = `
    <header class="sth-header">
      <button class="back-btn" onclick="AdminSathiModule.backHome()">&#8594; واپس</button>
      <div class="sth-h-center">
        <h2>نیا ساتھی</h2>
        <span>اکاؤنٹ، کوڈ اور احوال کی اجازت</span>
      </div>
      <button class="sth-plus-btn" title="نیا ساتھی شامل کریں" onclick="AdminSathiModule.openForm(null)">+</button>
    </header>
    <div class="sth-body">
      <input id="sth-search-inp" class="sth-search" type="text" placeholder="نام، شہر یا کوڈ تلاش کریں..." oninput="AdminSathiModule.renderList()" />
      <div class="sth-filters">
        <button class="sth-chip active" id="sth-flt-all" onclick="AdminSathiModule.setFilter('all')">سب</button>
        <button class="sth-chip" id="sth-flt-user" onclick="AdminSathiModule.setFilter('user')">صارفین</button>
        <button class="sth-chip" id="sth-flt-admin" onclick="AdminSathiModule.setFilter('admin')">ایڈمن</button>
        <button class="sth-chip" id="sth-flt-opt" onclick="AdminSathiModule.setFilter('opt')">اختیار یافتہ</button>
        <button class="sth-chip" id="sth-flt-susp" onclick="AdminSathiModule.setFilter('susp')">موقوف</button>
      </div>
      <div id="sth-list" class="sth-list"></div>
    </div>
  `;
  shell.appendChild(scr);

  const detModal = document.createElement('div');
  detModal.id = 'sth-detail-modal';
  detModal.className = 'modal-backdrop hidden';
  detModal.innerHTML = `
    <div class="modal-box">
      <div id="sth-det-title" class="modal-title" data-no-translate="1">ساتھی کی تفصیل</div>
      <div id="sth-det-body"></div>
      <div id="sth-det-susp-wrap"></div>
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="AdminSathiModule.editFromDetail()">ترمیم کریں</button>
        <button class="sth-del-btn" onclick="AdminSathiModule.deleteFromDetail()">مکمل ڈیلیٹ کریں</button>
        <button class="btn-outline" onclick="AdminSathiModule.closeDetail()">بند</button>
      </div>
    </div>
  `;
  shell.appendChild(detModal);

  const formModal = document.createElement('div');
  formModal.id = 'sth-form-modal';
  formModal.className = 'modal-backdrop hidden';
  formModal.innerHTML = `
    <div class="modal-box" style="max-height:90vh; overflow-y:auto;">
      <div id="sth-form-title" class="modal-title">نیا ساتھی شامل کریں</div>

      <label class="sth-lbl">نام</label>
      <input id="sth-f-name" class="sth-inp" type="text" placeholder="پورا نام درج کریں..." oninput="AdminSathiModule.checkLiveConflicts()" />
      <div id="sth-name-hint" class="sth-hint hidden"></div>

      <label class="sth-lbl">شہر</label>
      <input id="sth-f-city" class="sth-inp" type="text" placeholder="شہر کا نام (مثلاً: بنگلور)..." />

      <label class="sth-lbl">موبائل نمبر</label>
      <input id="sth-f-phone" class="sth-inp" style="direction:ltr; text-align:right;" type="tel" placeholder="+91 98450 00000" />

      <label class="sth-lbl">کوڈ (لاگ ان پاس ورڈ)</label>
      <input id="sth-f-code" class="sth-inp" style="direction:ltr; text-align:right; font-weight:700;" type="text" placeholder="مثلاً: 1024" oninput="AdminSathiModule.checkLiveConflicts()" />
      <div id="sth-code-hint" class="sth-hint hidden"></div>

      <label class="sth-lbl">حیثیت</label>
      <div class="sth-toggle-row">
        <button type="button" id="sth-role-user" class="sth-tbtn active" onclick="AdminSathiModule.setFormRole('user')">صارف</button>
        <button type="button" id="sth-role-admin" class="sth-tbtn" onclick="AdminSathiModule.setFormRole('admin')">ایڈمن</button>
      </div>

      <label class="sth-lbl">احوال چھپانے کا اختیار دیں؟</label>
      <div class="sth-toggle-row">
        <button type="button" id="sth-opt-no" class="sth-tbtn active" onclick="AdminSathiModule.setFormOption(false)">نہیں (ایڈمن لازمی دیکھیں)</button>
        <button type="button" id="sth-opt-yes" class="sth-tbtn" onclick="AdminSathiModule.setFormOption(true)">ہاں (ساتھی کو اختیار ملے)</button>
      </div>
      <div class="sth-sub-note">اگر «نہیں» منتخب ہو تو ایڈمن کو احوال خود بخود نظر آئیں گے اور ساتھی کے پاس چھپانے کا آپشن نہیں آئے گا۔</div>

      <label class="sth-lbl">اکاؤنٹ کی حالت</label>
      <div class="sth-toggle-row">
        <button type="button" id="sth-status-active" class="sth-tbtn active" onclick="AdminSathiModule.setFormSuspended(false)">فعال</button>
        <button type="button" id="sth-status-susp" class="sth-tbtn" onclick="AdminSathiModule.setFormSuspended(true)">عارضی موقوف</button>
      </div>

      <div class="modal-actions" style="margin-top:13px;">
        <button class="btn-primary" style="flex:1;" onclick="AdminSathiModule.saveForm()">محفوظ کریں</button>
        <button class="btn-outline" onclick="AdminSathiModule.closeForm()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(formModal);

  const KEY_SATHIS = 'muhasaba_sathis_v1';
  const KEY_CHAT_USERS = 'muhasaba_chat_users_v1';
  const KEY_ADMITTED = 'muhasaba_admitted_users_v1';

  let activeFilter = 'all';
  let viewingId = null;
  let editingId = null;
  let formRole = 'user';
  let formCanChoose = false;
  let formSuspended = false;

  function isAdmin() { return (function(){ var s=document.getElementById('admin-section'); if(s) return !s.classList.contains('hidden'); try{ var a=JSON.parse(localStorage.getItem('muhasaba_saved_auth_v1')||'null'); return !!(a && (a.isAdmin===true || String(a.phone||'').replace(/[^0-9]/g,'')==='0000000000')); }catch(e){ return false; } })(); }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function notify(msg) {
    if (typeof showToast === 'function') showToast(msg);
  }

  function readSathis() {
    try {
      const raw = localStorage.getItem(KEY_SATHIS);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (e) {}
    return [];
  }

  function writeSathis(list) {
    localStorage.setItem(KEY_SATHIS, JSON.stringify(list));
    syncAllRegistries(list);
  }

  function syncAllRegistries(list) {
    try {
      const admitted = list.map(s => ({
        name: s.name,
        city: s.city || '',
        phone: s.phone || '',
        code: s.code,
        role: s.role || 'user',
        canChooseHide: !!s.canChooseHide,
        hideFromAdmin: !!s.hideFromAdmin,
        suspended: !!s.suspended,
        active: !s.suspended
      }));
      localStorage.setItem(KEY_ADMITTED, JSON.stringify(admitted));

      const rawChat = localStorage.getItem(KEY_CHAT_USERS);
      const existingChat = rawChat ? JSON.parse(rawChat) : [];
      const map = new Map();
      if (Array.isArray(existingChat)) {
        existingChat.forEach(u => map.set(u.id, u));
      }
      list.forEach(s => {
        const uid = 'user_' + s.name.trim().replace(/\s+/g, '_');
        const prev = map.get(uid) || {};
        map.set(uid, Object.assign({}, prev, {
          id: uid,
          name: s.name.trim(),
          city: (s.city || '').trim(),
          phone: (s.phone || '').trim(),
          isAdmin: s.role === 'admin',
          canChooseHide: !!s.canChooseHide,
          hideFromAdmin: !!s.hideFromAdmin,
          suspended: !!s.suspended
        }));
      });
      localStorage.setItem(KEY_CHAT_USERS, JSON.stringify(Array.from(map.values())));
    } catch (e) {}
  }

  function suggestNextFreeCode(list) {
    const used = new Set(list.map(x => String(x.code || '').trim()));
    used.add('0000');
    let n = 1001;
    while (used.has(String(n)) && n < 9999) n++;
    return String(n);
  }

  function hideAllAppScreens() {
    [
      'home-screen', 'prayers-screen', 'azkar-screen', 'azkar-reader-screen',
      'qaza-screen', 'calendar-screen', 'naseehat-screen', 'naseehat-reader-screen',
      'chat-screen', 'notes-screen', 'notes-editor-screen', 'notes-reader-screen',
      'huqooq-screen', 'huqooq-detail-screen', 'admin-ahwal-screen', 'admin-member-screen',
      'admin-panel-screen', 'admin-ijtimai-screen', 'admin-sathi-screen'
    ].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });
  }

  function renderUserPrivacySwitch() {
    const home = document.getElementById('home-screen');
    if (!home) return;
    let box = document.getElementById('sth-user-perm-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'sth-user-perm-box';
      box.className = 'sth-user-perm-box hidden';
      home.appendChild(box);
    }
    if (isAdmin()) { box.classList.add('hidden'); return; }

    const nameEl = document.getElementById('welcome-user-name');
    const curName = nameEl ? nameEl.textContent.trim() : '';
    const me = readSathis().find(s => s.name.trim() === curName);
    if (!me || !me.canChooseHide) {
      box.classList.add('hidden');
      return;
    }

    const showing = !me.hideFromAdmin;
    box.classList.remove('hidden');
    box.innerHTML = `
      <div>
        <div style="font-size:13px; font-weight:700; color:#0F5132;">ایڈمن کو اپنے احوال دکھائیں</div>
        <div style="font-size:11px; color:#64786D;">آپ کو ایڈمن کی طرف سے اس انتخاب کا اختیار دیا گیا ہے</div>
      </div>
      <div style="display:flex; gap:5px;">
        <button class="sth-tbtn ${showing ? 'active' : ''}" style="padding:5px 11px; font-size:12px;" onclick="AdminSathiModule.setUserShareChoice(true)">ہاں</button>
        <button class="sth-tbtn ${!showing ? 'active' : ''}" style="padding:5px 11px; font-size:12px;" onclick="AdminSathiModule.setUserShareChoice(false)">نہیں</button>
      </div>
    `;
  }

  window.AdminSathiModule = {
    open() {
      if (!isAdmin()) { notify('یہ حصہ صرف ایڈمن کے لیے ہے۔'); return; }
      hideAllAppScreens();
      document.getElementById('admin-sathi-screen').classList.remove('hidden');
      this.renderList();
      window.scrollTo(0, 0);
    },
    backHome() {
      this.hide();
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
      window.scrollTo(0, 0);
    },
    hide() {
      ['admin-sathi-screen', 'sth-detail-modal', 'sth-form-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
    },
    setFilter(f) {
      activeFilter = f;
      ['all', 'user', 'admin', 'opt', 'susp'].forEach(k => {
        const b = document.getElementById('sth-flt-' + k);
        if (b) b.classList.toggle('active', k === f);
      });
      this.renderList();
    },
    renderList() {
      const q = (document.getElementById('sth-search-inp').value || '').trim().toLowerCase();
      const all = readSathis();
      const filtered = all.filter(s => {
        if (q && !(s.name || '').toLowerCase().includes(q) &&
                 !(s.city || '').toLowerCase().includes(q) &&
                 !(s.code || '').toLowerCase().includes(q)) return false;
        if (activeFilter === 'user') return s.role !== 'admin';
        if (activeFilter === 'admin') return s.role === 'admin';
        if (activeFilter === 'opt') return !!s.canChooseHide;
        if (activeFilter === 'susp') return !!s.suspended;
        return true;
      });

      const wrap = document.getElementById('sth-list');
      if (!filtered.length) {
        wrap.innerHTML = `<div class="sth-empty">${
          all.length
            ? 'اس تلاش یا فلٹر میں کوئی ساتھی نہیں ملا۔'
            : 'ابھی کوئی ساتھی شامل نہیں ہے۔<br>اوپر بائیں کونے میں <strong>+</strong> دبا کر نیا ساتھی شامل کریں۔'
        }</div>`;
        return;
      }

      wrap.innerHTML = filtered.map(s => {
        const isAdm = s.role === 'admin';
        const isSusp = !!s.suspended;
        const title = escapeHtml(s.name) + (s.city ? (' • ' + escapeHtml(s.city)) : '');
        const ini = escapeHtml((s.name || 'س').trim().slice(0, 1));
        return `
          <div class="sth-card ${isSusp ? 'is-suspended' : (isAdm ? 'is-admin' : '')}" onclick="AdminSathiModule.openDetail('${s.id}')">
            <div class="sth-card-right">
              <span class="sth-avatar" data-no-translate="1">${ini}</span>
              <div class="sth-info">
                <div class="sth-name" data-no-translate="1">${title}</div>
                <div class="sth-phone">${s.phone ? escapeHtml(s.phone) : 'نمبر درج نہیں'}</div>
              </div>
            </div>
            <div class="sth-badges">
              <div class="sth-badge-row">
                <span class="sth-pill">کوڈ: ${escapeHtml(s.code)}</span>
                <span class="sth-pill ${isAdm ? 'role-admin' : 'role-user'}">${isAdm ? '★ ایڈمن' : 'صارف'}</span>
                ${isSusp ? '<span class="sth-pill susp-pill">موقوف</span>' : ''}
              </div>
              <span class="sth-pill ${s.canChooseHide ? 'opt-yes' : 'opt-no'}">احوال اختیار: ${s.canChooseHide ? 'ہاں' : 'نہیں'}</span>
            </div>
          </div>
        `;
      }).join('');
    },
    openDetail(id) {
      const s = readSathis().find(x => x.id === id);
      if (!s) return;
      viewingId = id;
      const isSusp = !!s.suspended;
      document.getElementById('sth-det-title').textContent = s.name + (s.city ? (' • ' + s.city) : '');
      document.getElementById('sth-det-body').innerHTML = `
        <div class="sth-det-grid">
          <div class="sth-det-cell"><span>موبائل نمبر</span><strong style="direction:ltr; display:inline-block;">${escapeHtml(s.phone || 'درج نہیں')}</strong></div>
          <div class="sth-det-cell"><span>لاگ ان کوڈ</span><strong>${escapeHtml(s.code)}</strong></div>
          <div class="sth-det-cell"><span>حیثیت</span><strong>${s.role === 'admin' ? 'ایڈمن' : 'صارف'}</strong></div>
          <div class="sth-det-cell"><span>حالت</span><strong>${isSusp ? 'عارضی موقوف' : 'فعال'}</strong></div>
          <div class="sth-det-cell" style="grid-column:1 / -1;"><span>احوال چھپانے کا اختیار</span><strong>${s.canChooseHide ? 'ہاں (اختیار دیا گیا)' : 'نہیں (ایڈمن لازمی دیکھیں)'}</strong></div>
        </div>
      `;
      document.getElementById('sth-det-susp-wrap').innerHTML = `
        <button class="sth-susp-btn ${isSusp ? 'restore' : ''}" onclick="AdminSathiModule.toggleSuspendFromDetail()">
          ${isSusp ? '✓ اکاؤنٹ بحال کریں' : '⏸ عارضی موقوف کریں'}
        </button>
      `;
      document.getElementById('sth-detail-modal').classList.remove('hidden');
    },
    closeDetail() {
      document.getElementById('sth-detail-modal').classList.add('hidden');
    },
    toggleSuspendFromDetail() {
      if (!viewingId) return;
      const list = readSathis();
      const s = list.find(x => x.id === viewingId);
      if (!s) return;
      s.suspended = !s.suspended;
      s.updatedAt = Date.now();
      writeSathis(list);
      this.openDetail(viewingId);
      this.renderList();
      notify(s.suspended ? 'ساتھی کا اکاؤنٹ عارضی طور پر موقوف کر دیا گیا۔' : 'ساتھی کا اکاؤنٹ بحال کر دیا گیا۔');
    },
    editFromDetail() {
      const id = viewingId;
      this.closeDetail();
      this.openForm(id);
    },
    deleteFromDetail() {
      if (!viewingId) return;
      const s = readSathis().find(x => x.id === viewingId);
      const label = s ? s.name : 'اس ساتھی';
      if (!confirm(`کیا آپ «${label}» کا ریکارڈ بالکل ڈیلیٹ کرنا چاہتے ہیں؟ یہ عمل واپس نہیں ہوگا۔`)) return;
      writeSathis(readSathis().filter(x => x.id !== viewingId));
      this.closeDetail();
      this.renderList();
      notify('ساتھی کا ریکارڈ مکمل ڈیلیٹ کر دیا گیا۔');
    },
    setFormRole(r) {
      formRole = r;
      document.getElementById('sth-role-user').classList.toggle('active', r === 'user');
      document.getElementById('sth-role-admin').classList.toggle('active', r === 'admin');
    },
    setFormOption(val) {
      formCanChoose = !!val;
      document.getElementById('sth-opt-no').classList.toggle('active', !formCanChoose);
      document.getElementById('sth-opt-yes').classList.toggle('active', formCanChoose);
    },
    setFormSuspended(susp) {
      formSuspended = !!susp;
      document.getElementById('sth-status-active').classList.toggle('active', !formSuspended);
      document.getElementById('sth-status-susp').classList.toggle('active', formSuspended);
    },
    applyFreeCode(freeCode) {
      const inp = document.getElementById('sth-f-code');
      if (inp) {
        inp.value = freeCode;
        this.checkLiveConflicts();
      }
    },
    checkLiveConflicts() {
      const nameVal = (document.getElementById('sth-f-name').value || '').trim().toLowerCase();
      const codeVal = (document.getElementById('sth-f-code').value || '').trim();
      const others = readSathis().filter(x => x.id !== editingId);

      const nameHint = document.getElementById('sth-name-hint');
      if (!nameVal) {
        nameHint.className = 'sth-hint hidden';
      } else {
        const sameName = others.find(x => (x.name || '').trim().toLowerCase() === nameVal);
        const similarName = !sameName && others.find(x => (x.name || '').trim().toLowerCase().includes(nameVal) || nameVal.includes((x.name || '').trim().toLowerCase()));
        if (sameName) {
          nameHint.className = 'sth-hint';
          nameHint.textContent = `یہ نام پہلے سے موجود ہے: ${sameName.name}${sameName.city ? ' (' + sameName.city + ')' : ''} — کوڈ ${sameName.code}`;
        } else if (similarName) {
          nameHint.className = 'sth-hint';
          nameHint.textContent = `ملتا جلتا نام درج ہے: ${similarName.name}${similarName.city ? ' (' + similarName.city + ')' : ''}`;
        } else {
          nameHint.className = 'sth-hint hidden';
        }
      }

      const codeHint = document.getElementById('sth-code-hint');
      if (!codeVal) {
        codeHint.className = 'sth-hint hidden';
        return;
      }
      const exactCode = others.find(x => String(x.code || '').trim() === codeVal);
      if (exactCode || codeVal === '0000') {
        const owner = codeVal === '0000' ? 'مرکزی ایڈمن' : `${exactCode.name}${exactCode.city ? ' • ' + exactCode.city : ''}`;
        const nextFree = suggestNextFreeCode(others);
        codeHint.className = 'sth-hint err';
        codeHint.innerHTML = `یہ کوڈ <strong>${escapeHtml(codeVal)}</strong> پہلے سے موجود ہے (${escapeHtml(owner)})۔ <button type="button" style="margin-right:6px; padding:2px 8px; border-radius:7px; border:1px solid #0F5132; background:#FFFFFF; color:#0F5132; font-family:inherit; font-size:11px; font-weight:700; cursor:pointer;" onclick="AdminSathiModule.applyFreeCode('${nextFree}')">خالی کوڈ ${nextFree} لیں</button>`;
        return;
      }

      const num = parseInt(codeVal, 10);
      const nearMatch = others.find(x => {
        const cStr = String(x.code || '').trim();
        const cNum = parseInt(cStr, 10);
        if (!isNaN(num) && !isNaN(cNum) && Math.abs(num - cNum) <= 2) return true;
        return cStr.length >= 2 && codeVal.length >= 2 && cStr.slice(0, -1) === codeVal.slice(0, -1);
      });

      if (nearMatch) {
        codeHint.className = 'sth-hint';
        codeHint.textContent = `قریبی کوڈ موجود ہے: کوڈ ${nearMatch.code} (${nearMatch.name}${nearMatch.city ? ' • ' + nearMatch.city : ''}) — البتہ یہ کوڈ ${codeVal} دستیاب ہے`;
      } else {
        codeHint.className = 'sth-hint hidden';
      }
    },
    openForm(id) {
      editingId = id || null;
      const titleEl = document.getElementById('sth-form-title');
      const nameInp = document.getElementById('sth-f-name');
      const cityInp = document.getElementById('sth-f-city');
      const phoneInp = document.getElementById('sth-f-phone');
      const codeInp = document.getElementById('sth-f-code');

      if (editingId) {
        const s = readSathis().find(x => x.id === editingId);
        if (!s) return;
        titleEl.textContent = 'ساتھی کی تفصیل میں ترمیم';
        nameInp.value = s.name || '';
        cityInp.value = s.city || '';
        phoneInp.value = s.phone || '';
        codeInp.value = s.code || '';
        this.setFormRole(s.role || 'user');
        this.setFormOption(!!s.canChooseHide);
        this.setFormSuspended(!!s.suspended);
      } else {
        titleEl.textContent = 'نیا ساتھی شامل کریں';
        nameInp.value = '';
        cityInp.value = '';
        phoneInp.value = '';
        codeInp.value = '';
        this.setFormRole('user');
        this.setFormOption(false);
        this.setFormSuspended(false);
      }
      this.checkLiveConflicts();
      document.getElementById('sth-form-modal').classList.remove('hidden');
      setTimeout(() => nameInp.focus(), 60);
    },
    closeForm() {
      document.getElementById('sth-form-modal').classList.add('hidden');
    },
    saveForm() {
      const name = (document.getElementById('sth-f-name').value || '').trim();
      const city = (document.getElementById('sth-f-city').value || '').trim();
      const phone = (document.getElementById('sth-f-phone').value || '').trim();
      const code = (document.getElementById('sth-f-code').value || '').trim();

      if (!name || !code) {
        notify('براہِ کرم ساتھی کا نام اور کوڈ ضرور درج کریں۔');
        return;
      }
      const list = readSathis();
      const duplicate = list.find(x => x.id !== editingId && String(x.code || '').trim() === code);
      if (duplicate || code === '0000') {
        notify('یہ کوڈ پہلے سے استعمال میں ہے، براہِ کرم دوسرا کوڈ درج کریں۔');
        return;
      }

      if (editingId) {
        const idx = list.findIndex(x => x.id === editingId);
        if (idx !== -1) {
          list[idx] = Object.assign({}, list[idx], {
            name,
            city,
            phone,
            code,
            role: formRole,
            canChooseHide: formCanChoose,
            hideFromAdmin: formCanChoose ? !!list[idx].hideFromAdmin : false,
            suspended: formSuspended,
            updatedAt: Date.now()
          });
        }
      } else {
        list.unshift({
          id: 'sth_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
          name,
          city,
          phone,
          code,
          role: formRole,
          canChooseHide: formCanChoose,
          hideFromAdmin: false,
          suspended: formSuspended,
          createdAt: Date.now(),
          updatedAt: Date.now()
        });
      }

      writeSathis(list);
      this.closeForm();
      this.renderList();
      notify('ساتھی کی معلومات محفوظ ہو گئیں۔');
    },
    setUserShareChoice(showToAdmin) {
      const nameEl = document.getElementById('welcome-user-name');
      const curName = nameEl ? nameEl.textContent.trim() : '';
      const list = readSathis();
      const me = list.find(s => s.name.trim() === curName);
      if (!me || !me.canChooseHide) return;
      me.hideFromAdmin = !showToAdmin;
      writeSathis(list);
      renderUserPrivacySwitch();
      notify(showToAdmin ? 'اب آپ کے احوال ایڈمن کو نظر آئیں گے۔' : 'آپ کے احوال ایڈمن سے مخفی کر دیے گئے ہیں۔');
    }
  };

  const origHandleLogin = window.handleLogin;
  if (typeof origHandleLogin === 'function') {
    window.handleLogin = function () {
      const codeInp = document.getElementById('login-code') || document.querySelector('#login-screen input');
      const entered = codeInp ? String(codeInp.value || '').trim() : '';
      const matched = readSathis().find(s => String(s.code || '').trim() === entered);
      if (matched) {
        if (matched.suspended) {
          notify('آپ کا اکاؤنٹ عارضی طور پر موقوف ہے؛ ایڈمن سے رابطہ کریں۔');
          return;
        }
        const accObj = {
          name: matched.name.trim(),
          phone: (matched.phone || matched.code || '').trim(),
          pass: String(matched.code || '').trim(),
          city: (matched.city || 'بنگلور').trim(),
          isAdmin: matched.role === 'admin'
        };
        try { localStorage.setItem('muhasaba_saved_auth_v1', JSON.stringify(accObj)); } catch (e) {}
        if (typeof window.enterAppWithAccount === 'function') {
          window.enterAppWithAccount(accObj, false);
        } else {
          const loginScr = document.getElementById('login-screen');
          const homeScr = document.getElementById('home-screen');
          if (loginScr) loginScr.classList.add('hidden');
          if (homeScr) homeScr.classList.remove('hidden');
          const badge = document.getElementById('role-badge');
          if (badge) badge.textContent = accObj.isAdmin ? 'ایڈمن' : 'صارف';
          const wName = document.getElementById('welcome-user-name');
          if (wName) wName.textContent = 'خوش آمدید، ' + accObj.name;
          const adminSec = document.getElementById('admin-section');
          if (adminSec) adminSec.classList.toggle('hidden', !accObj.isAdmin);
        }
        setTimeout(renderUserPrivacySwitch, 60);
        return;
      }
      const res = origHandleLogin.apply(this, arguments);
      setTimeout(renderUserPrivacySwitch, 60);
      return res;
    };
  }

  const origOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && /(نیا ساتھی|ساتھی|اکاؤنٹ|پاس ورڈ|sathi|member)/i.test(name)) {
      AdminSathiModule.open();
      return;
    }
    AdminSathiModule.hide();
    if (typeof origOpenModule === 'function') origOpenModule(name);
  };

  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () {
    AdminSathiModule.hide();
    const box = document.getElementById('sth-user-perm-box');
    if (box) box.classList.add('hidden');
    if (typeof origLogoutApp === 'function') origLogoutApp();
  };

  setTimeout(renderUserPrivacySwitch, 100);
})();