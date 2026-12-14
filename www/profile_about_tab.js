 (function () {
  const oldStyle = document.getElementById('profile-about-tab-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'profile-about-tab-styles';
  style.textContent = `
    #profile-tab-screen, #about-tab-screen { flex: 1; display: flex; flex-direction: column; min-height: 100vh; padding-bottom: 86px; background: #F2F6F4; width: 100%; }
    .pa-header { position: sticky; top: 0; z-index: 16; background: #FFFFFF; border-bottom: 1px solid #DFEAE3; padding: 11px 16px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .pa-h-center { flex: 1; text-align: center; min-width: 0; }
    .pa-h-center h2 { font-size: 16px; font-weight: 700; color: #0F5132; line-height: 1.3; }
    .pa-h-center span { display: block; font-size: 11px; color: #64786D; }
    .pa-subtle-edit { width: 32px; height: 32px; border-radius: 9px; border: 1px solid #DCE8E1; background: #F8FBF9; color: #5C7367; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; opacity: 0.85; transition: opacity 0.15s, border-color 0.15s; flex-shrink: 0; }
    .pa-subtle-edit:hover { opacity: 1; border-color: #0F5132; color: #0F5132; }
    .pa-body { padding: 14px 16px; display: flex; flex-direction: column; gap: 11px; flex: 1; width: 100%; max-width: 680px; margin: 0 auto; box-sizing: border-box; }
    .pa-card { background: #FFFFFF; border: 1px solid #E2ECE6; border-radius: 17px; padding: 14px; box-shadow: 0 3px 10px rgba(15,81,50,0.04); }
    .pa-id-top { display: flex; align-items: center; gap: 12px; }
    .pa-avatar { width: 48px; height: 48px; border-radius: 50%; background: #0F5132; color: #FFFFFF; font-size: 19px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .pa-name { font-size: 16.5px; font-weight: 800; color: #162920; }
    .pa-meta { font-size: 12.5px; color: #5B7065; margin-top: 2px; }
    .pa-phone { font-size: 12px; color: #3D574A; margin-top: 3px; font-family: system-ui, -apple-system, sans-serif; direction: ltr; text-align: right; }
    .pa-strip { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    .pa-stat-box { background: #FFFFFF; border: 1px solid #E2ECE6; border-radius: 15px; padding: 11px 12px; text-align: center; box-shadow: 0 2px 8px rgba(15,81,50,0.04); }
    .pa-stat-box span { display: block; font-size: 11.5px; color: #64786D; margin-bottom: 3px; }
    .pa-stat-box strong { font-size: 15px; font-weight: 800; color: #0F5132; }
    .pa-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 2px; border-bottom: 1px dashed #ECF2EE; }
    .pa-row:last-child { border-bottom: none; padding-bottom: 2px; }
    .pa-row:first-child { padding-top: 2px; }
    .pa-row-title { font-size: 13.5px; font-weight: 700; color: #162920; }
    .pa-row-sub { font-size: 11px; color: #64786D; margin-top: 1px; }
    .pa-switch { position: relative; width: 44px; height: 24px; border-radius: 999px; background: #CFDCD4; border: none; cursor: pointer; transition: background 0.18s; flex-shrink: 0; }
    .pa-switch.on { background: #0F5132; }
    .pa-switch::after { content: ''; position: absolute; top: 3px; right: 3px; width: 18px; height: 18px; border-radius: 50%; background: #FFFFFF; transition: transform 0.18s; }
    .pa-switch.on::after { transform: translateX(-20px); }
    .pa-mini-pill { padding: 5px 11px; border-radius: 999px; border: 1px solid #CFE0D6; background: #F4F9F6; color: #3D574A; font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer; }
    .pa-mini-pill.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .pa-logout-btn { background: transparent; border: 1px solid #F2BABA; color: #B42318; border-radius: 10px; padding: 6px 12px; font-family: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .pa-logout-btn:hover { background: #FDECEC; }
    .pa-admin-pass-btn { width: 100%; margin-top: 6px; padding: 9px 12px; border-radius: 11px; border: 1px solid #CFE0D6; background: #F4F9F6; color: #0F5132; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
    .pa-admin-pass-btn:hover { background: #E6F4EC; }
    .pa-brand-head { display: flex; align-items: center; gap: 11px; margin-bottom: 10px; }
    .pa-emblem { width: 42px; height: 42px; border-radius: 12px; background: #E6F4EC; color: #0F5132; font-size: 18px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; border: 1px solid #CBE5D6; flex-shrink: 0; }
    .pa-sec-heading { font-size: 14px; font-weight: 800; color: #0F5132; margin-bottom: 6px; }
    .pa-about-text { font-size: 13.5px; color: #263D31; line-height: 1.95; }
    .pa-about-line { margin-bottom: 5px; }
    .pa-about-line:last-child { margin-bottom: 0; }
    .pa-footer-note { background: #E8F2EC; border: 1px solid #D4E5DB; border-radius: 14px; padding: 10px 13px; text-align: center; font-size: 12px; color: #3A5446; font-weight: 600; }
    .pa-lbl { display: block; font-size: 12px; font-weight: 700; color: #2B4739; margin: 7px 0 4px; }
    .pa-toolbar { display: flex; gap: 6px; margin-bottom: 6px; flex-wrap: wrap; }
    .pa-tool-btn { padding: 4px 10px; border-radius: 8px; border: 1px solid #C6D8CD; background: #F2F7F4; color: #0F5132; font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer; }
    .pa-tool-btn:hover { background: #E1EFE7; }
    .pa-inp, .pa-ta { width: 100%; padding: 9px 11px; border: 1.5px solid #C6D8CD; border-radius: 11px; background: #FAFDFB; font-family: inherit; font-size: 13.5px; color: #162920; outline: none; box-sizing: border-box; }
    .pa-inp:focus, .pa-ta:focus { border-color: #0F5132; background: #FFFFFF; }
    .pa-ta { min-height: 130px; resize: vertical; line-height: 1.8; }
    body.dark-theme #profile-tab-screen, body.dark-theme #about-tab-screen { background: #0E1713 !important; color: #E7F0EB !important; }
    body.dark-theme .pa-header { background: #16241E !important; border-color: #253A30 !important; }
    body.dark-theme .pa-card, body.dark-theme .pa-stat-box, body.dark-theme .pa-footer-note { background: #172620 !important; border-color: #283F34 !important; color: #DCE9E2 !important; }
    body.dark-theme .pa-name, body.dark-theme .pa-row-title { color: #EEF6F2 !important; }
    body.dark-theme .pa-sec-heading { color: #6EE7B7 !important; }
    body.dark-theme .pa-meta, body.dark-theme .pa-phone, body.dark-theme .pa-row-sub, body.dark-theme .pa-lbl { color: #9EB5A9 !important; }
    body.dark-theme .pa-about-text { color: #DCE9E2 !important; }
    body.dark-theme .pa-stat-box strong { color: #6EE7B7 !important; }
    body.dark-theme .pa-emblem, body.dark-theme .pa-mini-pill, body.dark-theme .pa-admin-pass-btn, body.dark-theme .pa-subtle-edit, body.dark-theme .pa-tool-btn { background: #1F332A !important; border-color: #2E4A3D !important; color: #C4EED8 !important; }
    body.dark-theme .pa-mini-pill.active { background: #197A4E !important; color: #FFFFFF !important; }
    body.dark-theme .pa-inp, body.dark-theme .pa-ta { background: #111D18 !important; border-color: #2E4A3D !important; color: #EEF6F2 !important; }
  `;
  document.head.appendChild(style);

  const shell = document.querySelector('.app-shell') || document.body;
  ['profile-tab-screen', 'about-tab-screen', 'pa-pass-modal', 'pa-about-modal', 'pa-admin-info-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const profScr = document.createElement('section');
  profScr.id = 'profile-tab-screen';
  profScr.className = 'hidden';
  profScr.innerHTML = `
    <header class="pa-header">
      <button class="back-btn" onclick="ProfileAboutModule.backHome()">&#8594; ہوم</button>
      <div class="pa-h-center">
        <h2>پروفائل</h2>
        <span>اکاؤنٹ کی تفصیل اور ترتیبات</span>
      </div>
      <span style="width:32px;"></span>
    </header>
    <div id="pa-prof-body" class="pa-body"></div>
  `;
  shell.appendChild(profScr);

  const abtScr = document.createElement('section');
  abtScr.id = 'about-tab-screen';
  abtScr.className = 'hidden';
  abtScr.innerHTML = `
    <header class="pa-header">
      <button class="back-btn" onclick="ProfileAboutModule.backHome()">&#8594; ہوم</button>
      <div class="pa-h-center">
        <h2>اباؤٹ</h2>
        <span>ایپ کا تعارف، مقصد اور ارادہ</span>
      </div>
      <span id="pa-about-edit-slot" style="width:32px; display:inline-flex; justify-content:center;"></span>
    </header>
    <div id="pa-about-body" class="pa-body"></div>
  `;
  shell.appendChild(abtScr);

  const admInfoModal = document.createElement('div');
  admInfoModal.id = 'pa-admin-info-modal';
  admInfoModal.className = 'modal-backdrop hidden';
  admInfoModal.innerHTML = `
    <div class="modal-box">
      <div class="modal-title">ایڈمن پروفائل میں ترمیم</div>
      <label class="pa-lbl">نام</label>
      <input id="pa-adm-name-inp" class="pa-inp" type="text" placeholder="اپنا نام درج کریں..." />
      <label class="pa-lbl">شہر</label>
      <input id="pa-adm-city-inp" class="pa-inp" type="text" placeholder="شہر کا نام (مثلاً: بنگلور)..." />
      <label class="pa-lbl">موبائل نمبر</label>
      <input id="pa-adm-phone-inp" class="pa-inp" style="direction:ltr; text-align:right;" type="tel" placeholder="+91 98450 00000" />
      <div class="modal-actions" style="margin-top:13px;">
        <button class="btn-primary" style="flex:1;" onclick="ProfileAboutModule.saveAdminProfileInfo()">محفوظ کریں</button>
        <button class="btn-outline" onclick="ProfileAboutModule.closeAdminInfoModal()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(admInfoModal);

  const passModal = document.createElement('div');
  passModal.id = 'pa-pass-modal';
  passModal.className = 'modal-backdrop hidden';
  passModal.innerHTML = `
    <div class="modal-box">
      <div class="modal-title">ایڈمن پاس ورڈ / کوڈ تبدیل کریں</div>
      <label class="pa-lbl">موجودہ ایڈمن کوڈ</label>
      <input id="pa-old-code" class="pa-inp" style="direction:ltr; text-align:right;" type="password" placeholder="موجودہ کوڈ درج کریں..." />
      <label class="pa-lbl">نیا ایڈمن کوڈ</label>
      <input id="pa-new-code" class="pa-inp" style="direction:ltr; text-align:right; font-weight:700;" type="text" placeholder="نیا کوڈ درج کریں..." />
      <label class="pa-lbl">نیا کوڈ دوبارہ لکھیں</label>
      <input id="pa-confirm-code" class="pa-inp" style="direction:ltr; text-align:right; font-weight:700;" type="text" placeholder="تأکید کے لیے دوبارہ درج کریں..." />
      <div class="modal-actions" style="margin-top:13px;">
        <button class="btn-primary" style="flex:1;" onclick="ProfileAboutModule.saveAdminCode()">کوڈ محفوظ کریں</button>
        <button class="btn-outline" onclick="ProfileAboutModule.closePassModal()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(passModal);

  const aboutModal = document.createElement('div');
  aboutModal.id = 'pa-about-modal';
  aboutModal.className = 'modal-backdrop hidden';
  aboutModal.innerHTML = `
    <div class="modal-box" style="max-height:90vh; overflow-y:auto;">
      <div class="modal-title">اباؤٹ مضمون میں ترمیم</div>
      <label class="pa-lbl">عنوان</label>
      <input id="pa-abt-title" class="pa-inp" type="text" />
      <label class="pa-lbl">مختصر تعارف</label>
      <input id="pa-abt-sub" class="pa-inp" type="text" />
      <label class="pa-lbl">بنیادی رہنمائی، مقصد اور بنانے کا ارادہ</label>
      <div class="pa-toolbar">
        <button type="button" class="pa-tool-btn" onclick="ProfileAboutModule.wrapBold()"><strong>B بولڈ</strong></button>
        <button type="button" class="pa-tool-btn" onclick="ProfileAboutModule.insertBullet()">• پوائنٹ لگائیں</button>
      </div>
      <textarea id="pa-abt-body-inp" class="pa-ta"></textarea>
      <label class="pa-lbl">ورژن و اسٹوریج نوٹ</label>
      <input id="pa-abt-foot" class="pa-inp" type="text" />
      <div class="modal-actions" style="margin-top:12px; flex-wrap:wrap;">
        <button class="btn-primary" style="flex:1;" onclick="ProfileAboutModule.saveAboutContent()">محفوظ کریں</button>
        <button class="btn-outline" onclick="ProfileAboutModule.resetAboutDefault()">اصل مضمون</button>
        <button class="btn-outline" onclick="ProfileAboutModule.closeAboutModal()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(aboutModal);

  const KEY_SATHIS = 'muhasaba_sathis_v1';
  const KEY_ADMIN_CODE = 'muhasaba_custom_admin_code_v1';
  const KEY_ADMIN_INFO = 'muhasaba_admin_profile_v1';
  const KEY_ABOUT_DATA = 'muhasaba_about_content_v1';
  const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const toUr = v => String(v).replace(/\d/g, d => URDU_DIGITS[Number(d)]);

  const INFO_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;

  const DEFAULT_ABOUT = {
    title: 'محاسبہ زندگی',
    subtitle: 'ذاتی محاسبہ اور اصلاحی باقاعدگی',
    body: '• **مقصد اور بنانے کا ارادہ:** اس ایپ کو بنانے کا بنیادی ارادہ یہ ہے کہ ہر شخص اپنے روزمرہ کے اعمال کا سادہ اور مستقل محاسبہ کر سکے، نماز، تلاوتِ قرآن، اذکار اور قضا میں باقاعدگی پیدا ہو، اور اپنی اصلاح کی فکر زندہ رہے۔\n• **ذاتی و اجتماعی نظم:** ہر فرد کو اپنا ذاتی ریکارڈ نظر آتا ہے، جبکہ ایڈمن کے لیے نگرانی، اجتماعی روداد، مشورہ و رابطہ، اور ساتھیوں کے انتظام کی سہولت رکھی گئی ہے۔\n• **سادگی اور رازداری:** بغیر کسی غیر ضروری پیچیدگی کے ڈیوائس میں محفوظ رہنے والا ایک پرسکون نظام۔',
    footer: 'ورژن 1.0 • مقامی ڈیوائس اسٹوریج'
  };

  function normCode(raw) {
    return String(raw || '').trim().replace(/[۰-۹]/g, d => String(URDU_DIGITS.indexOf(d)));
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatRichText(raw) {
    return String(raw || '')
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(Boolean)
      .map(line => {
        const safe = escapeHtml(line).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        return `<div class="pa-about-line">${safe}</div>`;
      })
      .join('');
  }

  function notify(msg) {
    if (typeof showToast === 'function') showToast(msg);
  }

  function isAdmin() { return (function(){ var s=document.getElementById('admin-section'); if(s) return !s.classList.contains('hidden'); try{ var a=JSON.parse(localStorage.getItem('muhasaba_saved_auth_v1')||'null'); return !!(a && (a.isAdmin===true || String(a.phone||'').replace(/[^0-9]/g,'')==='0000000000')); }catch(e){ return false; } })(); }

  function getActiveAdminCode() {
    const saved = localStorage.getItem(KEY_ADMIN_CODE);
    return saved && normCode(saved) ? normCode(saved) : '0000';
  }

  function readAdminInfo() {
    try {
      const raw = localStorage.getItem(KEY_ADMIN_INFO);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && typeof obj === 'object') return obj;
      }
    } catch (e) {}
    return {};
  }

  function readSathis() {
    try {
      const raw = localStorage.getItem(KEY_SATHIS);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function writeSathis(list) {
    localStorage.setItem(KEY_SATHIS, JSON.stringify(list));
  }

  function readAbout() {
    try {
      const raw = localStorage.getItem(KEY_ABOUT_DATA);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && obj.title) return Object.assign({}, DEFAULT_ABOUT, obj);
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_ABOUT);
  }

  function getTodaySummary() {
    const now = new Date();
    const suf = now.getFullYear() + '_' + String(now.getMonth() + 1).padStart(2, '0') + '_' + String(now.getDate()).padStart(2, '0');
    let fardCount = 0;
    try {
      const raw = localStorage.getItem('muhasaba_v3_day_' + suf);
      if (raw) {
        const d = JSON.parse(raw);
        if (d && d.fard) {
          ['fajr', 'zuhr', 'asr', 'maghrib', 'isha', 'witr'].forEach(k => {
            if (d.fard[k] && d.fard[k].status) fardCount++;
          });
        }
      }
    } catch (e) {}

    let quranDays = 0;
    for (let i = 0; i < 7; i++) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i, 12, 0, 0);
      const s = dt.getFullYear() + '_' + String(dt.getMonth() + 1).padStart(2, '0') + '_' + String(dt.getDate()).padStart(2, '0');
      try {
        const r = localStorage.getItem('muhasaba_v3_day_' + s);
        if (r) {
          const obj = JSON.parse(r);
          if (obj && obj.quran && ((Number(obj.quran.paras) || 0) > 0 || (obj.quran.surahs && Object.values(obj.quran.surahs).some(Boolean)))) {
            quranDays++;
          }
        }
      } catch (e) {}
    }
    return { fardCount, quranDays };
  }

  function hideAllScreens() {
    [
      'home-screen', 'prayers-screen', 'azkar-screen', 'azkar-reader-screen',
      'qaza-screen', 'calendar-screen', 'naseehat-screen', 'naseehat-reader-screen',
      'chat-screen', 'notes-screen', 'notes-editor-screen', 'notes-reader-screen',
      'huqooq-screen', 'huqooq-detail-screen', 'admin-ahwal-screen', 'admin-member-screen',
      'admin-panel-screen', 'admin-ijtimai-screen', 'admin-sathi-screen',
      'record-tab-screen', 'profile-tab-screen', 'about-tab-screen'
    ].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });
  }

  function getResolvedProfileData() {
    const adminMode = isAdmin();
    const nameEl = document.getElementById('welcome-user-name');
    const rawWelcome = nameEl ? nameEl.textContent.trim() : '';
    const sathi = readSathis().find(s => (s.name || '').trim() === rawWelcome);

    if (adminMode) {
      const admSaved = readAdminInfo();
      const cleanDefault = (!rawWelcome || /^خوش آمدید،?\s*منتظم\s*اعلیٰ$/i.test(rawWelcome)) ? 'ایڈمن' : rawWelcome;
      const name = (admSaved.name || (sathi && sathi.name) || cleanDefault).trim();
      const city = (admSaved.city || (sathi && sathi.city) || 'بنگلور').trim();
      const phone = (admSaved.phone || (sathi && sathi.phone) || '').trim();
      return { adminMode, sathi, name, city, phone, roleLabel: 'ایڈمن' };
    }

    const name = ((sathi && sathi.name) || rawWelcome || 'صارف').trim();
    const city = ((sathi && sathi.city) || 'شہر درج نہیں').trim();
    const phone = ((sathi && sathi.phone) || '').trim();
    return { adminMode, sathi, name, city, phone, roleLabel: 'صارف' };
  }

  // نچلی پٹی کے چوتھے بٹن («لاک» / «اباؤٹ») کا SVG آئیکن اور کلک عمل مکمل بدلنا
  let syncGuard = false;
  function normalizeBottomNavAbout() {
    if (syncGuard) return;
    syncGuard = true;
    try {
      const navButtons = Array.from(document.querySelectorAll('button, a, .nav-item, .bottom-nav-item, [role="button"]'));
      navButtons.forEach(el => {
        if (el.closest('#profile-tab-screen, #about-tab-screen, .modal-box')) return;
        const rect = el.getBoundingClientRect();
        const nearBottom = rect.height > 0 && rect.top > window.innerHeight - 140;
        const inNav = !!el.closest('.bottom-nav, .nav-bar, footer, [class*="bottom"], [class*="nav"]');
        if (!inNav && !nearBottom) return;

        const txt = (el.textContent || '').trim();
        const onClickAttr = el.getAttribute('onclick') || '';
        const isFourthLockBtn = /لاک/.test(txt) || /logoutApp/i.test(onClickAttr) || el.getAttribute('data-about-tab') === '1';
        if (!isFourthLockBtn) return;

        el.setAttribute('data-about-tab', '1');
        el.removeAttribute('onclick');
        el.onclick = function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          ProfileAboutModule.openAbout();
        };

        const svgEl = el.querySelector('svg');
        if (svgEl && !svgEl.getAttribute('data-info-icon')) {
          svgEl.outerHTML = INFO_SVG;
          const newSvg = el.querySelector('svg');
          if (newSvg) newSvg.setAttribute('data-info-icon', '1');
        } else if (!svgEl) {
          const firstSpan = el.querySelector('span:first-child, i');
          if (firstSpan && firstSpan !== el && !/اباؤٹ/.test(firstSpan.textContent)) {
            firstSpan.innerHTML = INFO_SVG;
          }
        }

        el.querySelectorAll('span, div, p, small').forEach(sub => {
          if (sub.children.length === 0 && /لاک/.test(sub.textContent)) {
            sub.textContent = 'اباؤٹ';
          }
        });
        el.childNodes.forEach(n => {
          if (n.nodeType === 3 && /لاک/.test(n.nodeValue)) {
            n.nodeValue = n.nodeValue.replace(/لاک/g, 'اباؤٹ');
          }
        });
      });
    } finally {
      syncGuard = false;
    }
  }

  window.ProfileAboutModule = {
    openProfile() {
      hideAllScreens();
      document.getElementById('profile-tab-screen').classList.remove('hidden');
      this.renderProfile();
      window.scrollTo(0, 0);
    },
    openAbout() {
      hideAllScreens();
      document.getElementById('about-tab-screen').classList.remove('hidden');
      this.renderAbout();
      window.scrollTo(0, 0);
    },
    backHome() {
      this.hide();
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
      window.scrollTo(0, 0);
    },
    hide() {
      ['profile-tab-screen', 'about-tab-screen', 'pa-pass-modal', 'pa-about-modal', 'pa-admin-info-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
    },
    renderProfile() {
      const info = getResolvedProfileData();
      const ini = escapeHtml((info.name || 'م').trim().slice(0, 1));
      const darkOn = document.body.classList.contains('dark-theme');
      const sum = getTodaySummary();

      const canChoose = !info.adminMode && !!(info.sathi && info.sathi.canChooseHide);
      const showingToAdmin = canChoose ? !info.sathi.hideFromAdmin : true;

      const editBtnHtml = info.adminMode
        ? `<button class="pa-subtle-edit" title="نام، شہر اور نمبر میں ترمیم" onclick="ProfileAboutModule.openAdminInfoModal()">✎</button>`
        : '';

      const permRowHtml = canChoose ? `
        <div class="pa-row">
          <div>
            <div class="pa-row-title">ایڈمن کو اپنے احوال دکھائیں</div>
            <div class="pa-row-sub">آپ کو اس انتخاب کا اختیار دیا گیا ہے</div>
          </div>
          <div style="display:flex; gap:5px;">
            <button class="pa-mini-pill ${showingToAdmin ? 'active' : ''}" onclick="ProfileAboutModule.setSharePermission(true)">ہاں</button>
            <button class="pa-mini-pill ${!showingToAdmin ? 'active' : ''}" onclick="ProfileAboutModule.setSharePermission(false)">نہیں</button>
          </div>
        </div>
      ` : '';

      const adminCodeRowHtml = info.adminMode ? `
        <div class="pa-row" style="flex-direction:column; align-items:stretch;">
          <div>
            <div class="pa-row-title">ایڈمن پاس ورڈ / کوڈ</div>
            <div class="pa-row-sub">اپنا ذاتی ایڈمن لاگ ان کوڈ تبدیل کریں</div>
          </div>
          <button class="pa-admin-pass-btn" onclick="ProfileAboutModule.openPassModal()">🔑 پاس ورڈ / کوڈ تبدیل کریں</button>
        </div>
      ` : '';

      document.getElementById('pa-prof-body').innerHTML = `
        <div class="pa-card">
          <div class="pa-id-top">
            <span class="pa-avatar" data-no-translate="1">${ini}</span>
            <div style="min-width:0; flex:1;">
              <div class="pa-name" data-no-translate="1">${escapeHtml(info.name)}</div>
              <div class="pa-meta">${escapeHtml(info.city)} • ${escapeHtml(info.roleLabel)}</div>
              <div class="pa-phone">${escapeHtml(info.phone || 'نمبر درج نہیں')}</div>
            </div>
            ${editBtnHtml}
          </div>
        </div>

        <div class="pa-strip">
          <div class="pa-stat-box">
            <span>آج کی نماز</span>
            <strong>${toUr(sum.fardCount)} / ${toUr(6)}</strong>
          </div>
          <div class="pa-stat-box">
            <span>اس ہفتے تلاوت</span>
            <strong>${toUr(sum.quranDays)} دن</strong>
          </div>
        </div>

        <div class="pa-card">
          ${permRowHtml}
          <div class="pa-row">
            <div>
              <div class="pa-row-title">ڈارک موڈ</div>
              <div class="pa-row-sub">رات یا کم روشنی کے لیے پرسکون رنگت</div>
            </div>
            <button class="pa-switch ${darkOn ? 'on' : ''}" aria-label="ڈارک موڈ" onclick="ProfileAboutModule.toggleDark()"></button>
          </div>
          ${adminCodeRowHtml}
          <div class="pa-row">
            <div>
              <div class="pa-row-title">اکاؤنٹ سے باہر نکلیں</div>
              <div class="pa-row-sub">لاگ ان اسکرین پر واپس جائیں</div>
            </div>
            <button class="pa-logout-btn" onclick="ProfileAboutModule.doLogout()">لاگ آؤٹ</button>
          </div>
        </div>
      `;
    },
    openAdminInfoModal() {
      if (!isAdmin()) return;
      const info = getResolvedProfileData();
      document.getElementById('pa-adm-name-inp').value = info.name === 'ایڈمن' ? '' : info.name;
      document.getElementById('pa-adm-city-inp').value = info.city || '';
      document.getElementById('pa-adm-phone-inp').value = info.phone || '';
      document.getElementById('pa-admin-info-modal').classList.remove('hidden');
      setTimeout(() => document.getElementById('pa-adm-name-inp').focus(), 50);
    },
    closeAdminInfoModal() {
      document.getElementById('pa-admin-info-modal').classList.add('hidden');
    },
    saveAdminProfileInfo() {
      if (!isAdmin()) return;
      const name = (document.getElementById('pa-adm-name-inp').value || '').trim();
      const city = (document.getElementById('pa-adm-city-inp').value || '').trim();
      const phone = (document.getElementById('pa-adm-phone-inp').value || '').trim();
      if (!name) {
        notify('براہِ کرم اپنا نام درج کریں۔');
        return;
      }
      localStorage.setItem(KEY_ADMIN_INFO, JSON.stringify({ name, city, phone }));
      const wName = document.getElementById('welcome-user-name');
      if (wName) wName.textContent = name;
      this.closeAdminInfoModal();
      this.renderProfile();
      notify('ایڈمن پروفائل محفوظ ہو گئی۔');
    },
    setSharePermission(show) {
      const nameEl = document.getElementById('welcome-user-name');
      const curName = nameEl ? nameEl.textContent.trim() : '';
      const list = readSathis();
      const me = list.find(s => (s.name || '').trim() === curName);
      if (!me || !me.canChooseHide) return;
      me.hideFromAdmin = !show;
      writeSathis(list);
      this.renderProfile();
      notify(show ? 'اب آپ کے احوال ایڈمن کو نظر آئیں گے۔' : 'آپ کے احوال ایڈمن سے مخفی کر دیے گئے ہیں۔');
    },
    toggleDark() {
      if (typeof toggleDarkMode === 'function') {
        toggleDarkMode();
      } else {
        document.body.classList.toggle('dark-theme');
      }
      this.renderProfile();
    },
    doLogout() {
      this.hide();
      if (typeof logoutApp === 'function') logoutApp();
    },
    openPassModal() {
      if (!isAdmin()) return;
      document.getElementById('pa-old-code').value = '';
      document.getElementById('pa-new-code').value = '';
      document.getElementById('pa-confirm-code').value = '';
      document.getElementById('pa-pass-modal').classList.remove('hidden');
      setTimeout(() => document.getElementById('pa-old-code').focus(), 50);
    },
    closePassModal() {
      document.getElementById('pa-pass-modal').classList.add('hidden');
    },
    saveAdminCode() {
      if (!isAdmin()) return;
      const oldC = normCode(document.getElementById('pa-old-code').value);
      const newC = normCode(document.getElementById('pa-new-code').value);
      const confC = normCode(document.getElementById('pa-confirm-code').value);

      const currentAdmin = getActiveAdminCode();
      if (oldC !== currentAdmin && oldC !== '0000') {
        notify('موجودہ ایڈمن کوڈ درست نہیں ہے۔');
        return;
      }
      if (!newC || newC.length < 4) {
        notify('نیا کوڈ کم از کم ۴ ہندسوں کا رکھیں۔');
        return;
      }
      if (newC !== confC) {
        notify('نیا کوڈ اور دہرائی گئی تأکید آپس میں نہیں مل رہے۔');
        return;
      }

      const takenByOther = readSathis().find(s => s.role !== 'admin' && normCode(s.code) === newC);
      if (takenByOther) {
        notify('یہ کوڈ پہلے سے کسی ساتھی کو دیا گیا ہے؛ دوسرا کوڈ چنیں۔');
        return;
      }

      localStorage.setItem(KEY_ADMIN_CODE, newC);
      const nameEl = document.getElementById('welcome-user-name');
      const curName = nameEl ? nameEl.textContent.trim() : '';
      const list = readSathis();
      const adminRec = list.find(s => s.role === 'admin' && (s.name || '').trim() === curName);
      if (adminRec) {
        adminRec.code = newC;
        writeSathis(list);
      }

      this.closePassModal();
      notify('ایڈمن پاس ورڈ / کوڈ کامیابی سے تبدیل ہو گیا۔');
    },
    renderAbout() {
      const slot = document.getElementById('pa-about-edit-slot');
      if (isAdmin()) {
        slot.innerHTML = `<button class="pa-subtle-edit" title="مضمون میں ترمیم کریں" onclick="ProfileAboutModule.openAboutModal()">✎</button>`;
      } else {
        slot.innerHTML = '';
      }

      const ab = readAbout();
      document.getElementById('pa-about-body').innerHTML = `
        <div class="pa-card">
          <div class="pa-brand-head">
            <span class="pa-emblem">م</span>
            <div>
              <div class="pa-name">${escapeHtml(ab.title)}</div>
              <div class="pa-meta">${escapeHtml(ab.subtitle)}</div>
            </div>
          </div>
          <div class="pa-sec-heading">ایپ کا مقصد اور بنانے کا ارادہ</div>
          <div class="pa-about-text">${formatRichText(ab.body)}</div>
        </div>
        <div class="pa-footer-note">${escapeHtml(ab.footer)}</div>
      `;
    },
    wrapBold() {
      const ta = document.getElementById('pa-abt-body-inp');
      if (!ta) return;
      const start = ta.selectionStart || 0;
      const end = ta.selectionEnd || 0;
      const val = ta.value;
      const sel = val.slice(start, end) || 'اہم بات';
      ta.value = val.slice(0, start) + '**' + sel + '**' + val.slice(end);
      ta.focus();
    },
    insertBullet() {
      const ta = document.getElementById('pa-abt-body-inp');
      if (!ta) return;
      const start = ta.selectionStart || 0;
      const val = ta.value;
      const prefix = (start === 0 || val[start - 1] === '\n') ? '• ' : '\n• ';
      ta.value = val.slice(0, start) + prefix + val.slice(start);
      ta.focus();
    },
    openAboutModal() {
      if (!isAdmin()) return;
      const ab = readAbout();
      document.getElementById('pa-abt-title').value = ab.title;
      document.getElementById('pa-abt-sub').value = ab.subtitle;
      document.getElementById('pa-abt-body-inp').value = ab.body;
      document.getElementById('pa-abt-foot').value = ab.footer;
      document.getElementById('pa-about-modal').classList.remove('hidden');
    },
    closeAboutModal() {
      document.getElementById('pa-about-modal').classList.add('hidden');
    },
    saveAboutContent() {
      if (!isAdmin()) return;
      const title = (document.getElementById('pa-abt-title').value || '').trim();
      const subtitle = (document.getElementById('pa-abt-sub').value || '').trim();
      const body = (document.getElementById('pa-abt-body-inp').value || '').trim();
      const footer = (document.getElementById('pa-abt-foot').value || '').trim();
      if (!title || !body) {
        notify('عنوان اور مضمون خالی نہیں ہونا چاہیے۔');
        return;
      }
      localStorage.setItem(KEY_ABOUT_DATA, JSON.stringify({
        title,
        subtitle: subtitle || DEFAULT_ABOUT.subtitle,
        body,
        footer: footer || DEFAULT_ABOUT.footer
      }));
      this.closeAboutModal();
      this.renderAbout();
      notify('اباؤٹ کا مضمون محفوظ ہو گیا۔');
    },
    resetAboutDefault() {
      if (!confirm('کیا آپ اباؤٹ کا مضمون اصل حالت پر واپس لانا چاہتے ہیں؟')) return;
      localStorage.removeItem(KEY_ABOUT_DATA);
      this.closeAboutModal();
      this.renderAbout();
      notify('اصل مضمون بحال کر دیا گیا۔');
    }
  };

  const origHandleLogin = window.handleLogin;
  if (typeof origHandleLogin === 'function') {
    window.handleLogin = function () {
      const codeInp = document.getElementById('login-code') || document.querySelector('#login-screen input');
      const entered = normCode(codeInp ? codeInp.value : '');
      const activeAdm = getActiveAdminCode();

      if (entered && (entered === activeAdm || (entered === '0000' && activeAdm !== '0000'))) {
        if (entered === '0000' && activeAdm !== '0000') {
          return origHandleLogin.apply(this, arguments);
        }
        const loginScr = document.getElementById('login-screen');
        const homeScr = document.getElementById('home-screen');
        if (loginScr) loginScr.classList.add('hidden');
        if (homeScr) homeScr.classList.remove('hidden');
        const badge = document.getElementById('role-badge');
        if (badge) badge.textContent = 'ایڈمن';
        const admSaved = readAdminInfo();
        const matchedAdmin = readSathis().find(s => s.role === 'admin' && normCode(s.code) === entered);
        const wName = document.getElementById('welcome-user-name');
        if (wName && (admSaved.name || (matchedAdmin && matchedAdmin.name))) {
          wName.textContent = admSaved.name || matchedAdmin.name;
        }
        setTimeout(normalizeBottomNavAbout, 60);
        return;
      }

      if (codeInp && entered !== String(codeInp.value || '').trim()) {
        codeInp.value = entered;
      }
      const res = origHandleLogin.apply(this, arguments);
      setTimeout(normalizeBottomNavAbout, 60);
      return res;
    };
  }

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('button, a, .nav-item, .bottom-nav-item, [data-about-tab="1"]');
    if (!btn) return;
    const txt = (btn.textContent || '').trim();
    const inNav = !!btn.closest('.bottom-nav, .nav-bar, footer, [class*="bottom"], [class*="nav"]');

    if (/^پروفائل(\s|$)/.test(txt) || (inNav && /پروفائل/.test(txt))) {
      e.preventDefault();
      e.stopPropagation();
      ProfileAboutModule.openProfile();
    } else if (btn.getAttribute('data-about-tab') === '1' || /^(اباؤٹ|لاک)(\s|$)|^about$/i.test(txt) || (inNav && /(اباؤٹ|لاک|about)/i.test(txt))) {
      e.preventDefault();
      e.stopPropagation();
      ProfileAboutModule.openAbout();
    } else if (inNav && /^ہوم(\s|$)/.test(txt)) {
      ProfileAboutModule.hide();
    }
  }, true);

  const origOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && /^پروفائل$/i.test(name.trim())) {
      ProfileAboutModule.openProfile();
      return;
    }
    if (name && /^(اباؤٹ|لاک|about)$/i.test(name.trim())) {
      ProfileAboutModule.openAbout();
      return;
    }
    ProfileAboutModule.hide();
    if (typeof origOpenModule === 'function') origOpenModule(name);
  };

  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () {
    ProfileAboutModule.hide();
    if (typeof origLogoutApp === 'function') origLogoutApp();
  };

  var __paObsT = null; const observer = new MutationObserver(() => { if (__paObsT) return; __paObsT = setTimeout(() => { __paObsT = null; normalizeBottomNavAbout(); }, 280); });
  observer.observe(document.body, { childList: true, subtree: true });

  setTimeout(normalizeBottomNavAbout, 100);
  setTimeout(normalizeBottomNavAbout, 400);
  setTimeout(normalizeBottomNavAbout, 1000);
})();