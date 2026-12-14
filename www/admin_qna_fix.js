 (function () {
  window.addEventListener('muhasaba:openMashwara', function () {
    if (window.AdminRabtaModule && typeof window.AdminRabtaModule.open === 'function') {
      window.AdminRabtaModule.open();
    }
  });
})();
/* === PHASE1_START === */
/* =====================================================================
   مرحلہ ۱ پیکج — محاسبۂ زندگی
   1) ہوم اسکرین پر «نوٹیفیکشن / اپڈیٹ» ڈبے کی نئی جگہ (صارف: واجبی حقوق کے نیچے، ایڈمن: احوال کے نیچے)
   2) «مشورہ و پیغامات» (چیٹ) میں پیغام حذف، گفتگو حذف/پوشیدہ اور نام پِن کرنے کا اختیار
   3) مکمل «آؤ نماز سیکھیں» (محراب ہیڈر، مقصدِ کتابچہ کارڈ، ۶ ابواب مع ۴۵ اسباق،
      انگلی سے اصلی دستخط مع واضح نام، الگ الگ سندیں مع PDF/پرنٹ/تصویر/کاپی،
      اور صرف ایڈمن کے لیے ترمیم، پلس بٹن اور سندوں کے مضامین کا پینل)
   ===================================================================== */
(function () {
  if (window.__MUHASABA_PHASE1_LOADED__) return;
  window.__MUHASABA_PHASE1_LOADED__ = true;

  /* =========================================================
     حصہ ۱: ہوم اسکرین پر «نوٹیفیکشن / اپڈیٹ» ڈبے کی درست ترتیب
     ========================================================= */
  function organizeHomeCardsLayout() {
    const bodyWrap = document.querySelector('#home-screen .home-body-wrap');
    if (!bodyWrap) return;

    const notifCard = document.getElementById('home-notif-card');
    const adminSec = document.getElementById('admin-section');
    const ansCard = document.getElementById('home-ans-card');
    const mainGrid = document.getElementById('main-cards-grid');

    /* «آؤ نماز سیکھیں» کارڈ کو 6 ڈبوں والے گرڈ کے نیچے رکھیں (واجبی حقوق سے پہلے یا بعد) */
    if (ansCard && mainGrid && ansCard.parentElement === bodyWrap) {
      /* اگر واجبی حقوق علیحدہ ڈبہ بن کر bodyWrap میں آیا ہو تو اس سے پہلے رکھیں */
      const huqBanner = Array.from(bodyWrap.children).find(el =>
        el !== ansCard && el !== notifCard && el !== adminSec && el !== mainGrid &&
        (/واجبی\s*حقوق|الحقوق\s*الواجبة|Obligatory\s*Rights/.test(el.textContent || '') || el.classList.contains('tile-huqooq-banner'))
      );
      if (huqBanner) {
        if (huqBanner.previousElementSibling !== ansCard) {
          bodyWrap.insertBefore(ansCard, huqBanner);
        }
      } else if (mainGrid.nextElementSibling !== ansCard) {
        mainGrid.insertAdjacentElement('afterend', ansCard);
      }
    }

    /* «فوکس موڈ اور ہوم ویجٹس» اور «نوٹیفیکشن» ہمیشہ منظم ترتیب میں */
    const focusCard = document.getElementById('home-focus-card');
    if (notifCard && notifCard.parentElement === bodyWrap) {
      if (bodyWrap.lastElementChild !== notifCard) {
        bodyWrap.appendChild(notifCard);
      }
      if (focusCard && focusCard.parentElement === bodyWrap && focusCard.nextElementSibling !== notifCard) {
        bodyWrap.insertBefore(focusCard, notifCard);
      }
    }
  }

  function startHomeLayoutObserver() {
    const bodyWrap = document.querySelector('#home-screen .home-body-wrap');
    if (!bodyWrap || bodyWrap.dataset.p1LayoutObs) return;
    bodyWrap.dataset.p1LayoutObs = '1';
    const obs = new MutationObserver(() => {
      organizeHomeCardsLayout();
    });
    obs.observe(bodyWrap, { childList: true });
    const adminSec = document.getElementById('admin-section');
    if (adminSec) {
      const aObs = new MutationObserver(() => organizeHomeCardsLayout());
      aObs.observe(adminSec, { attributes: true, attributeFilter: ['class'] });
    }
    organizeHomeCardsLayout();
  }

  /* =========================================================
     حصہ ۲: «مشورہ و پیغامات» — محراب ہیڈر، دو بٹن (انفرادی چیٹ / گروپ چیٹ)،
     سوائپ، وقت کے حساب سے اوپر نیچے ترتیب، کاپی/ڈیلیٹ، پِن/حذف اور گروپ کنٹرولز
     ========================================================= */
  (function initRabtaChatEnhancer() {
    const KEY_PINNED = 'muhasaba_rabta_pinned_v1';
    const KEY_HIDDEN = 'muhasaba_rabta_hidden_v1';
    const KEY_DEL_MSGS = 'muhasaba_rabta_deleted_msgs_v1';
    const KEY_GRP_CFG = 'muhasaba_rabta_group_cfg_v1';
    const KEY_TIMESTAMPS = 'muhasaba_rabta_last_ts_v1';
    const KEY_THREAD_MSGS = 'muhasaba_rabta_local_msgs_v1';

    const oldSt = document.getElementById('rabta-enhancer-styles');
    if (oldSt) oldSt.remove();
    const st = document.createElement('style');
    st.id = 'rabta-enhancer-styles';
    st.textContent = `
      .rbt-custom-shell {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background: #F6F4EE;
        padding-bottom: 24px;
      }
      body.dark-theme .rbt-custom-shell {
        background: #0E1713;
        color: #EEF6F1;
      }
      .rbt-mihrab-hero {
        position: relative;
        background: linear-gradient(160deg, #0D4B2E 0%, #0B4026 58%, #072B19 100%);
        color: #FFFFFF;
        padding: 15px 14px 20px;
        border-bottom-left-radius: 26px;
        border-bottom-right-radius: 26px;
        border-bottom: 1.8px solid rgba(230, 201, 122, 0.65);
        box-shadow: 0 8px 22px rgba(10, 52, 32, 0.22);
        overflow: hidden;
      }
      .rbt-hero-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
      }
      .rbt-hero-bar {
        position: relative;
        z-index: 5;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .rbt-hero-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 6px 12px;
        border-radius: 999px;
        border: 1px solid rgba(230, 201, 122, 0.65);
        background: rgba(255, 252, 240, 0.95);
        color: #0F5132;
        font-family: inherit;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        white-space: nowrap;
      }
      .rbt-hero-title {
        position: relative;
        z-index: 5;
        text-align: center;
        font-family: 'GandharaSuls', 'Noto Nastaliq Urdu', 'IBM Plex Sans Arabic', sans-serif;
        font-size: 25px;
        font-weight: 700;
        color: #FDF5DF;
        margin-top: 6px;
        line-height: 1.35;
      }
      .rbt-dual-switch {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        padding: 10px 14px 6px;
      }
      .rbt-switch-btn {
        padding: 10px 12px;
        border-radius: 14px;
        border: 1.4px solid #C8D9CF;
        background: #FFFFFF;
        color: #162820;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 800;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        box-shadow: 0 2px 7px rgba(15, 55, 35, 0.05);
        transition: all 0.16s ease;
      }
      .rbt-switch-btn.active {
        background: linear-gradient(135deg, #0F5132 0%, #166A43 100%);
        color: #FFFFFF;
        border-color: #0F5132;
        box-shadow: 0 5px 14px rgba(15, 81, 50, 0.22);
      }
      body.dark-theme .rbt-switch-btn {
        background: #16261E;
        border-color: #2B4538;
        color: #EEF6F1;
      }
      body.dark-theme .rbt-switch-btn.active {
        background: #1C7C4F;
        color: #FFFFFF;
        border-color: #1C7C4F;
      }
      .rbt-list-wrap {
        padding: 6px 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .rbt-member-card {
        background: #FFFFFF;
        border: 1px solid #DCE8E1;
        border-radius: 16px;
        padding: 12px 13px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        cursor: pointer;
        box-shadow: 0 2px 8px rgba(15, 55, 35, 0.04);
      }
      .rbt-member-card.pinned {
        border-right: 4px solid #C59326;
        background: linear-gradient(135deg, #FFFDF6 0%, #FAF3DF 100%);
      }
      body.dark-theme .rbt-member-card {
        background: #16261E;
        border-color: #2B4538;
        color: #EEF6F1;
      }
      .rbt-avatar {
        width: 42px;
        height: 42px;
        border-radius: 50%;
        background: #E7F4EC;
        color: #0F5132;
        border: 1px solid #C6E2D2;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        font-weight: 800;
        flex-shrink: 0;
      }
      .rbt-thread-box {
        padding: 8px 14px 18px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .rbt-bubble {
        max-width: 84%;
        padding: 10px 13px;
        border-radius: 16px;
        font-size: 13.5px;
        font-weight: 600;
        line-height: 1.75;
        word-break: break-word;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
        cursor: pointer;
      }
      .rbt-bubble.mine {
        align-self: flex-start;
        background: #E2F5EA;
        border: 1px solid #B9DEC8;
        color: #09150E;
      }
      .rbt-bubble.theirs {
        align-self: flex-end;
        background: #FFFFFF;
        border: 1px solid #DCE8E1;
        color: #09150E;
      }
      body.dark-theme .rbt-bubble.mine {
        background: #183627;
        border-color: #2D5A43;
        color: #EEF6F1;
      }
      body.dark-theme .rbt-bubble.theirs {
        background: #192A22;
        border-color: #2C463A;
        color: #EEF6F1;
      }
      .rbt-bubble-time {
        display: block;
        font-size: 10px;
        opacity: 0.68;
        margin-top: 3px;
        text-align: left;
        direction: ltr;
      }
      .rbt-composer {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 14px;
        background: #FFFFFF;
        border-top: 1px solid #DCE8E1;
        position: sticky;
        bottom: 0;
        z-index: 12;
      }
      body.dark-theme .rbt-composer {
        background: #15241D;
        border-top-color: #263C32;
      }
      .rbt-composer input {
        flex: 1;
        border: 1.3px solid #C6D8CD;
        border-radius: 999px;
        padding: 9px 14px;
        font-family: inherit;
        font-size: 13.5px;
        color: #09150E;
        background: #FAFDFB;
        outline: none;
      }
      body.dark-theme .rbt-composer input {
        background: #0F1A15;
        border-color: #2A4236;
        color: #EEF6F1;
      }
      .rbt-send-btn {
        padding: 9px 16px;
        border-radius: 999px;
        border: none;
        background: #0F5132;
        color: #FFFFFF;
        font-family: inherit;
        font-size: 13px;
        font-weight: 800;
        cursor: pointer;
      }
      .rbt-send-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .rbt-grp-banner {
        background: #FFFDF5;
        border: 1px solid #DEC992;
        border-radius: 14px;
        padding: 9px 12px;
        font-size: 12px;
        font-weight: 700;
        color: #0F5132;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      body.dark-theme .rbt-grp-banner {
        background: #1B2A22;
        border-color: #3D5446;
        color: #F4DE9E;
      }
      .rbt-pressed-feedback {
        transform: scale(0.985) !important;
        transition: transform 0.12s ease !important;
      }
      .rbt-restore-bar {
        margin: 6px 0;
        padding: 9px 12px;
        border-radius: 12px;
        border: 1px dashed #CBB57F;
        background: #FFFDF7;
        color: #0F5132;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        text-align: center;
        width: 100%;
      }
      .rbt-sheet-backdrop {
        position: fixed;
        inset: 0;
        z-index: 240;
        background: rgba(8, 28, 18, 0.56);
        backdrop-filter: blur(2px);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding: 12px;
      }
      .rbt-sheet-backdrop.hidden { display: none !important; }
      .rbt-sheet-box {
        width: 100%;
        max-width: 420px;
        max-height: 75vh;
        overflow-y: auto;
        background: #FFFFFF;
        border: 1px solid #DCE8E1;
        border-radius: 22px;
        padding: 14px;
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.28);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      body.dark-theme .rbt-sheet-box {
        background: #16261E;
        border-color: #2B4538;
        color: #EEF6F1;
      }
      .rbt-sheet-title {
        font-size: 13.5px;
        font-weight: 800;
        color: #0F5132;
        padding: 4px 6px 8px;
        border-bottom: 1px solid #ECF2EE;
        text-align: center;
      }
      body.dark-theme .rbt-sheet-title { color: #8CE0B3; border-bottom-color: #253A30; }
      .rbt-sheet-opt {
        width: 100%;
        padding: 12px 14px;
        border-radius: 14px;
        border: 1px solid #DFEAE3;
        background: #F9FCFA;
        color: #09150E;
        font-family: inherit;
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
        text-align: right;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .rbt-sheet-opt.danger {
        background: #FFF6F6;
        border-color: #F4C7C7;
        color: #B91C1C;
      }
      .rbt-sheet-cancel {
        width: 100%;
        padding: 11px 14px;
        border-radius: 14px;
        border: 1px solid #CBD8D0;
        background: #FFFFFF;
        color: #3A4F44;
        font-family: inherit;
        font-size: 13px;
        font-weight: 800;
        cursor: pointer;
        text-align: center;
        margin-top: 2px;
      }
      body.dark-theme .rbt-sheet-opt { background: #1B2E25; border-color: #2C463A; color: #EEF6F1; }
      body.dark-theme .rbt-sheet-opt.danger { background: #2C1919; border-color: #5C2C2C; color: #FCA5A5; }
      body.dark-theme .rbt-sheet-cancel { background: #122019; border-color: #2A4236; color: #BFD3C8; }
    `;
    document.head.appendChild(st);

    let sheetBackdrop = document.getElementById('rbt-longpress-sheet');
    if (sheetBackdrop) sheetBackdrop.remove();
    sheetBackdrop = document.createElement('div');
    sheetBackdrop.id = 'rbt-longpress-sheet';
    sheetBackdrop.className = 'rbt-sheet-backdrop hidden';
    sheetBackdrop.onclick = function (e) { if (e.target === sheetBackdrop) closeActionSheet(); };
    sheetBackdrop.innerHTML = `<div id="rbt-sheet-box" class="rbt-sheet-box"></div>`;
    document.body.appendChild(sheetBackdrop);

    function closeActionSheet() { sheetBackdrop.classList.add('hidden'); }

    function openActionSheet(titleText, options) {
      const box = document.getElementById('rbt-sheet-box');
      if (!box) return;
      box.innerHTML = '';
      const head = document.createElement('div');
      head.className = 'rbt-sheet-title';
      head.textContent = titleText;
      box.appendChild(head);
      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rbt-sheet-opt' + (opt.danger ? ' danger' : '');
        const s1 = document.createElement('span'); s1.textContent = opt.label;
        const s2 = document.createElement('span'); s2.textContent = opt.icon || '';
        btn.appendChild(s1);
        if (opt.icon) btn.appendChild(s2);
        btn.onclick = function (e) {
          e.stopPropagation();
          closeActionSheet();
          if (typeof opt.onClick === 'function') opt.onClick();
        };
        box.appendChild(btn);
      });
      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'rbt-sheet-cancel';
      cancelBtn.textContent = 'منسوخ';
      cancelBtn.onclick = function (e) { e.stopPropagation(); closeActionSheet(); };
      box.appendChild(cancelBtn);
      sheetBackdrop.classList.remove('hidden');
    }

    function readJson(key, fb) {
      try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fb; } catch (e) { return fb; }
    }
    function writeJson(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
    function normId(txt) { return String(txt || '').replace(/\s+/g, ' ').trim().slice(0, 80); }

    function isAdminUser() {
      try {
        const raw = localStorage.getItem('muhasaba_saved_auth_v1');
        const acc = raw ? JSON.parse(raw) : null;
        const digits = acc && acc.phone ? String(acc.phone).replace(/[^0-9]/g, '') : '';
        const realAdmin = !!(acc && (acc.isAdmin === true || digits === '0000000000'));
        if (!realAdmin) return false;
        const adminSec = document.getElementById('admin-section');
        if (adminSec) return !adminSec.classList.contains('hidden');
        const badge = document.getElementById('role-badge');
        return !!(badge && /^(ایڈمن|المشرف|Admin)$/i.test(badge.textContent.trim()));
      } catch (e) { return false; }
    }

    function getCurrentAccount() {
      try {
        const raw = localStorage.getItem('muhasaba_saved_auth_v1');
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return { name: 'صارف', phone: 'user' };
    }

    function readGroupCfg() {
      return Object.assign({ isOpen: true, showMembers: true }, readJson(KEY_GRP_CFG, {}));
    }
    function writeGroupCfg(cfg) { writeJson(KEY_GRP_CFG, cfg); }

    async function copyTextToClipboard(txt) {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(txt);
          return true;
        }
      } catch (e) {}
      try {
        const ta = document.createElement('textarea');
        ta.value = txt;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        return true;
      } catch (e) { return false; }
    }

    function attachLongPress(el, onLongPress) {
      if (!el || el.dataset.rbtLpBound === '1') return;
      el.dataset.rbtLpBound = '1';
      let timer = null, startX = 0, startY = 0, triggered = false;
      const clearHold = () => {
        if (timer) { clearTimeout(timer); timer = null; }
        el.classList.remove('rbt-pressed-feedback');
      };
      el.addEventListener('touchstart', function (e) {
        if (!e.touches || !e.touches.length) return;
        triggered = false;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        el.classList.add('rbt-pressed-feedback');
        timer = setTimeout(() => {
          timer = null;
          triggered = true;
          el.classList.remove('rbt-pressed-feedback');
          try { if (navigator.vibrate) navigator.vibrate(25); } catch (err) {}
          onLongPress(e);
        }, 480);
      }, { passive: true });
      el.addEventListener('touchmove', function (e) {
        if (!timer || !e.touches || !e.touches.length) return;
        if (Math.abs(e.touches[0].clientX - startX) > 12 || Math.abs(e.touches[0].clientY - startY) > 12) clearHold();
      }, { passive: true });
      el.addEventListener('touchend', function (e) {
        const wasTriggered = triggered;
        clearHold();
        if (wasTriggered) { e.preventDefault(); e.stopPropagation(); }
      });
      el.addEventListener('touchcancel', clearHold, { passive: true });
      el.addEventListener('contextmenu', function (e) {
        e.preventDefault(); e.stopPropagation(); onLongPress(e);
      });
      el.addEventListener('click', function (e) {
        if (triggered) { triggered = false; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
      }, true);
    }

    /* اسٹوریج سے موجودہ صارفین اور پیغامات نکالنا */
    function collectAllParticipants() {
      const map = new Map();
      const addMember = (id, name, city, lastMsg, ts) => {
        const cleanId = normId(id || name);
        if (!cleanId || /ایڈمن|admin/i.test(name || '')) return;
        const prev = map.get(cleanId) || { id: cleanId, name: name || cleanId, city: city || '', lastMsg: '', ts: 0 };
        if (name) prev.name = name;
        if (city) prev.city = city;
        if (lastMsg && (ts || 0) >= prev.ts) {
          prev.lastMsg = lastMsg;
          prev.ts = ts || prev.ts;
        }
        map.set(cleanId, prev);
      };

      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        if (!/(sathi|member|user|account|rabta|chat|msg|qna)/i.test(k)) continue;
        try {
          const val = JSON.parse(localStorage.getItem(k));
          const scanItem = (item) => {
            if (!item || typeof item !== 'object') return;
            const nm = item.name || item.userName || item.senderName || item.sender || '';
            const ph = item.phone || item.userId || item.senderPhone || nm;
            const city = item.city || item.place || item.area || '';
            const txt = item.text || item.message || item.body || item.question || item.reply || '';
            const ts = Number(item.timestamp || item.time || item.createdAt || item.updatedAt || 0) || 0;
            if (nm && !/^(ایڈمن|مشرف)$/i.test(String(nm).trim())) {
              addMember(ph, String(nm).trim(), String(city).trim(), String(txt || '').trim(), ts);
            }
          };
          if (Array.isArray(val)) val.forEach(scanItem);
          else if (val && typeof val === 'object') {
            Object.keys(val).forEach(sk => {
              if (Array.isArray(val[sk])) val[sk].forEach(scanItem);
              else if (val[sk] && typeof val[sk] === 'object') scanItem(val[sk]);
            });
          }
        } catch (e) {}
      }

      /* حالیہ ٹائم اسٹیمپ اوور رائڈ */
      const tsMap = readJson(KEY_TIMESTAMPS, {});
      map.forEach((v, k) => {
        if (tsMap[k]) {
          v.ts = Math.max(v.ts, Number(tsMap[k].ts) || 0);
          if (tsMap[k].lastMsg) v.lastMsg = tsMap[k].lastMsg;
        }
      });

      /* وقت کے حساب سے ترتیب: جو پیغام/سوال بعد میں آئے وہ سب سے اوپر رہے گا */
      const arr = Array.from(map.values());
      arr.sort((a, b) => (b.ts || 0) - (a.ts || 0));
      return arr;
    }

    function getThreadMessages(threadKey) {
      const store = readJson(KEY_THREAD_MSGS, {});
      const list = Array.isArray(store[threadKey]) ? store[threadKey] : [];
      return list;
    }

    function appendThreadMessage(threadKey, text, fromAdmin) {
      const store = readJson(KEY_THREAD_MSGS, {});
      const list = Array.isArray(store[threadKey]) ? store[threadKey] : [];
      const now = Date.now();
      const d = new Date(now);
      const timeStr = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const msgObj = {
        id: 'm_' + now + '_' + Math.random().toString(36).slice(2, 6),
        text: text.trim(),
        fromAdmin: !!fromAdmin,
        ts: now,
        timeStr
      };
      list.push(msgObj);
      store[threadKey] = list;
      writeJson(KEY_THREAD_MSGS, store);

      const tsMap = readJson(KEY_TIMESTAMPS, {});
      tsMap[threadKey] = { ts: now, lastMsg: text.trim() };
      writeJson(KEY_TIMESTAMPS, tsMap);
      return msgObj;
    }

    let rbtState = {
      tab: 'dm',          // 'dm' = انفرادی چیٹ، 'group' = گروپ چیٹ
      openThreadId: null, // ایڈمن کے لیے منتخب صارف کا id یا 'admin_main'
      openThreadTitle: ''
    };

    function mihrabHeaderHtml(titleText, leftHtml, rightHtml) {
      return `
        <div class="rbt-mihrab-hero">
          <svg class="rbt-hero-svg" viewBox="0 0 430 140" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 16 140 L 16 68 C 16 42, 52 34, 96 20 C 142 6, 180 4, 215 2 C 250 4, 288 6, 334 20 C 378 34, 414 42, 414 68 L 414 140 Z"
                  fill="rgba(230,201,122,0.11)" stroke="#E6C97A" stroke-width="1.3" stroke-opacity="0.72"/>
          </svg>
          <div class="rbt-hero-bar">
            <div>${leftHtml || ''}</div>
            <div>${rightHtml || ''}</div>
          </div>
          <div class="rbt-hero-title">${esc(titleText)}</div>
        </div>
      `;
    }

    function renderRabtaFullUI() {
      const scr = document.getElementById('mashwara-screen') || document.querySelector('[id*="rabta-screen"], [id*="mashwara"]');
      if (!scr) return;

      let customRoot = document.getElementById('rbt-custom-root');
      if (!customRoot) {
        customRoot = document.createElement('div');
        customRoot.id = 'rbt-custom-root';
        customRoot.className = 'rbt-custom-shell';
        scr.innerHTML = '';
        scr.appendChild(customRoot);
      }

      const admin = isAdminUser();
      const acc = getCurrentAccount();
      const gCfg = readGroupCfg();
      const pinned = readJson(KEY_PINNED, []);
      const hiddenMap = readJson(KEY_HIDDEN, {});
      const delMsgs = readJson(KEY_DEL_MSGS, []);

      /* اگر کسی چیٹ تھریڈ کے اندر داخل ہیں تو تھریڈ ویو دکھائیں */
      if (rbtState.openThreadId) {
        const isGroupThread = rbtState.openThreadId === 'group_main';
        const tKey = rbtState.openThreadId;
        const msgs = getThreadMessages(tKey).filter(m => !delMsgs.includes(normId(m.text).slice(0, 120)));
        const canSend = isGroupThread ? (admin || gCfg.isOpen) : true;

        const leftCtrl = isGroupThread
          ? `<button type="button" class="rbt-hero-pill" id="rbt-grp-dots-btn">⋮</button>`
          : `<span class="rbt-hero-pill" style="cursor:default;">${admin ? 'ایڈمن' : 'گفتگو'}</span>`;

        const bubblesHtml = msgs.length
          ? msgs.map(m => {
              const cls = (admin ? m.fromAdmin : !m.fromAdmin) ? 'mine' : 'theirs';
              return `
                <div class="rbt-bubble ${cls}" data-msg-id="${esc(m.id)}" data-msg-raw="${esc(m.text)}">
                  <div>${esc(m.text)}</div>
                  <span class="rbt-bubble-time">${esc(m.timeStr || '')}</span>
                </div>`;
            }).join('')
          : `<div style="text-align:center; padding:26px 12px; color:#52675C; font-size:13px; font-weight:700;">ابھی کوئی پیغام موجود نہیں ہے۔ نیچے لکھ کر گفتگو شروع کریں۔</div>`;

        customRoot.innerHTML = `
          ${mihrabHeaderHtml(
            rbtState.openThreadTitle || (isGroupThread ? 'گروپ چیٹ' : 'انفرادی چیٹ'),
            leftCtrl,
            `<button type="button" class="rbt-hero-pill" onclick="window.__rbtBackToList && window.__rbtBackToList()">&#8594; واپس</button>`
          )}

          ${isGroupThread ? `
            <div style="padding:10px 14px 0;">
              <div class="rbt-grp-banner">
                <span>${gCfg.isOpen ? '🔓 گروپ کھلا ہے (سب پیغام بھیج سکتے ہیں)' : '🔒 گروپ بند ہے (صرف ایڈمن پیغام بھیج سکتے ہیں)'}</span>
                <span>${gCfg.showMembers ? '👥 شرکاء ظاہر' : '🙈 شرکاء مخفی'}</span>
              </div>
            </div>` : ''}

          <div id="rbt-thread-msgs" class="rbt-thread-box">${bubblesHtml}</div>

          <div class="rbt-composer">
            <input id="rbt-msg-inp" type="text" placeholder="${canSend ? 'پیغام یا سوال لکھیں...' : 'گروپ اس وقت بند ہے...'}" ${canSend ? '' : 'disabled'} onkeydown="if(event.key==='Enter'){event.preventDefault(); window.__rbtSendMsg && window.__rbtSendMsg();}" />
            <button type="button" class="rbt-send-btn" ${canSend ? '' : 'disabled'} onclick="window.__rbtSendMsg && window.__rbtSendMsg()">بھیجیں</button>
          </div>
        `;

        /* گروپ کے اندر تین ڈاٹ (⋮) مینو: گروپ بند/کھلا کرنا + شرکاء کے نام ظاہر یا مخفی */
        const grpDots = document.getElementById('rbt-grp-dots-btn');
        if (grpDots) {
          grpDots.onclick = function (e) {
            e.stopPropagation();
            const opts = [];
            if (admin) {
              opts.push({
                label: gCfg.isOpen ? 'گروپ بند کریں' : 'گروپ کھولیں',
                icon: gCfg.isOpen ? '🔒' : '🔓',
                onClick: () => {
                  const cur = readGroupCfg();
                  cur.isOpen = !cur.isOpen;
                  writeGroupCfg(cur);
                  renderRabtaFullUI();
                }
              });
              opts.push({
                label: gCfg.showMembers ? 'شرکاء کے نام مخفی رکھیں' : 'شرکاء کے نام ظاہر کریں',
                icon: gCfg.showMembers ? '🙈' : '👥',
                onClick: () => {
                  const cur = readGroupCfg();
                  cur.showMembers = !cur.showMembers;
                  writeGroupCfg(cur);
                  renderRabtaFullUI();
                }
              });
            }
            if (admin || gCfg.showMembers) {
              const members = collectAllParticipants();
              opts.push({
                label: 'شرکاء کی فہرست (' + members.length + ')',
                icon: '📋',
                onClick: () => {
                  openActionSheet(
                    'گروپ کے شرکاء (' + members.length + ')',
                    (members.length ? members.map(m => m.name + (m.city ? ' • ' + m.city : '')) : ['ابھی کوئی شریک موجود نہیں']).map(n => ({ label: n, icon: '•' }))
                  );
                }
              });
            } else {
              opts.push({ label: 'شرکاء کے نام ایڈمن نے مخفی رکھے ہیں', icon: '🔒' });
            }
            openActionSheet('گروپ چیٹ اختیارات', opts);
          };
        }

        /* ہر میسج پر دبانے سے «کاپی کریں» اور «ڈیلیٹ کریں» */
        customRoot.querySelectorAll('.rbt-bubble').forEach(bEl => {
          const rawTxt = bEl.getAttribute('data-msg-raw') || '';
          const mId = bEl.getAttribute('data-msg-id') || '';
          attachLongPress(bEl, () => {
            openActionSheet('پیغام کے اختیارات', [
              {
                label: 'کاپی کریں',
                icon: '📋',
                onClick: async () => {
                  await copyTextToClipboard(rawTxt);
                  if (typeof showToast === 'function') showToast('پیغام کاپی ہو گیا');
                }
              },
              {
                label: 'ڈیلیٹ کریں',
                icon: '🗑',
                danger: true,
                onClick: () => {
                  const store = readJson(KEY_THREAD_MSGS, {});
                  const arr = Array.isArray(store[tKey]) ? store[tKey] : [];
                  store[tKey] = arr.filter(x => x.id !== mId);
                  writeJson(KEY_THREAD_MSGS, store);
                  const fp = normId(rawTxt).slice(0, 120);
                  const dList = readJson(KEY_DEL_MSGS, []);
                  if (!dList.includes(fp)) { dList.push(fp); writeJson(KEY_DEL_MSGS, dList); }
                  renderRabtaFullUI();
                  if (typeof showToast === 'function') showToast('پیغام ڈیلیٹ کر دیا گیا');
                }
              }
            ]);
          });
        });

        window.__rbtSendMsg = function () {
          const inp = document.getElementById('rbt-msg-inp');
          if (!inp) return;
          const val = inp.value.trim();
          if (!val) return;
          appendThreadMessage(tKey, val, admin);
          inp.value = '';
          renderRabtaFullUI();
        };
        window.__rbtBackToList = function () {
          rbtState.openThreadId = null;
          rbtState.openThreadTitle = '';
          renderRabtaFullUI();
        };
        return;
      }

      /* مرکزی فہرست ویو: محراب ہیڈر + عنوان «سوال و جواب / پیغامات» + دو بٹن (انفرادی چیٹ / گروپ چیٹ) */
      const grpDotsHtml = rbtState.tab === 'group'
        ? `<button type="button" class="rbt-hero-pill" id="rbt-list-grp-dots">⋮</button>`
        : `<span class="rbt-hero-pill" style="cursor:default;">${admin ? 'ایڈمن' : 'صارف'}</span>`;

      customRoot.innerHTML = `
        ${mihrabHeaderHtml(
          'سوال و جواب • پیغامات',
          grpDotsHtml,
          `<button type="button" class="rbt-hero-pill" onclick="window.__rbtCloseScreen && window.__rbtCloseScreen()">&#8594; واپس</button>`
        )}

        <div class="rbt-dual-switch">
          <button type="button" class="rbt-switch-btn ${rbtState.tab === 'dm' ? 'active' : ''}" onclick="window.__rbtSetTab && window.__rbtSetTab('dm')">
            <span>💬</span>
            <span>انفرادی چیٹ</span>
          </button>
          <button type="button" class="rbt-switch-btn ${rbtState.tab === 'group' ? 'active' : ''}" onclick="window.__rbtSetTab && window.__rbtSetTab('group')">
            <span>👥</span>
            <span>گروپ چیٹ</span>
          </button>
        </div>

        <div id="rbt-main-list" class="rbt-list-wrap"></div>
      `;

      const listEl = document.getElementById('rbt-main-list');

      /* سوائپ بائیں/دائیں سے انفرادی چیٹ اور گروپ چیٹ کے درمیان سوئچ */
      let swX = 0, swY = 0;
      customRoot.addEventListener('touchstart', e => {
        if (e.touches && e.touches[0]) { swX = e.touches[0].clientX; swY = e.touches[0].clientY; }
      }, { passive: true });
      customRoot.addEventListener('touchend', e => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - swX;
        const dy = Math.abs(e.changedTouches[0].clientY - swY);
        if (Math.abs(dx) > 75 && dy < 55) {
          rbtState.tab = dx < 0 ? 'group' : 'dm';
          renderRabtaFullUI();
        }
      }, { passive: true });

      const listGrpDots = document.getElementById('rbt-list-grp-dots');
      if (listGrpDots) {
        listGrpDots.onclick = function (e) {
          e.stopPropagation();
          const opts = [];
          if (admin) {
            opts.push({
              label: gCfg.isOpen ? 'گروپ بند کریں' : 'گروپ کھولیں',
              icon: gCfg.isOpen ? '🔒' : '🔓',
              onClick: () => { const c = readGroupCfg(); c.isOpen = !c.isOpen; writeGroupCfg(c); renderRabtaFullUI(); }
            });
            opts.push({
              label: gCfg.showMembers ? 'شرکاء کے نام مخفی رکھیں' : 'شرکاء کے نام ظاہر کریں',
              icon: gCfg.showMembers ? '🙈' : '👥',
              onClick: () => { const c = readGroupCfg(); c.showMembers = !c.showMembers; writeGroupCfg(c); renderRabtaFullUI(); }
            });
          }
          const members = collectAllParticipants();
          if (admin || gCfg.showMembers) {
            opts.push({
              label: 'شرکاء کے نام (' + members.length + ')',
              icon: '👥',
              onClick: () => openActionSheet('شرکاء (' + members.length + ')', (members.length ? members.map(m => m.name) : ['کوئی شریک نہیں']).map(n => ({ label: n, icon: '•' })))
            });
          } else {
            opts.push({ label: 'شرکاء کے نام مخفی ہیں', icon: '🔒' });
          }
          openActionSheet('گروپ چیٹ اختیارات', opts);
        };
      }

      if (rbtState.tab === 'group') {
        const gMsgs = getThreadMessages('group_main');
        const lastG = gMsgs.length ? gMsgs[gMsgs.length - 1].text : (gCfg.isOpen ? 'گروپ گفتگو کھلی ہے — کلک کر کے داخل ہوں' : 'گروپ فی الحال بند ہے');
        const card = document.createElement('div');
        card.className = 'rbt-member-card';
        card.innerHTML = `
          <div style="display:flex; align-items:center; gap:11px; min-width:0; flex:1;">
            <div class="rbt-avatar">👥</div>
            <div style="min-width:0; flex:1;">
              <div style="font-size:15px; font-weight:800; color:#09150E;">اجتماعی گروپ چیٹ</div>
              <div style="font-size:12px; color:#2E4338; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(lastG)}</div>
            </div>
          </div>
          <span style="font-size:11px; font-weight:800; color:#0F5132;">${gCfg.isOpen ? 'کھلا' : 'بند'}</span>
        `;
        card.onclick = () => {
          rbtState.openThreadId = 'group_main';
          rbtState.openThreadTitle = 'اجتماعی گروپ چیٹ';
          renderRabtaFullUI();
        };
        listEl.appendChild(card);
        return;
      }

      /* انفرادی چیٹ: عام صارف کو صرف ایڈمن کا نام دکھے؛ ایڈمن کو تمام شرکاء وقت کے حساب سے اوپر نیچے */
      if (!admin) {
        const myKey = 'dm_' + normId(acc.phone || acc.name || 'user');
        const myMsgs = getThreadMessages(myKey);
        const lastPreview = myMsgs.length ? myMsgs[myMsgs.length - 1].text : 'ایڈمن سے سوال یا مشورہ کرنے کے لیے کلک کریں';
        const adminCard = document.createElement('div');
        adminCard.className = 'rbt-member-card pinned';
        adminCard.innerHTML = `
          <div style="display:flex; align-items:center; gap:11px; min-width:0; flex:1;">
            <div class="rbt-avatar">🕌</div>
            <div style="min-width:0; flex:1;">
              <div style="font-size:15px; font-weight:800; color:#09150E;">ایڈمن • محاسبۂ زندگی</div>
              <div style="font-size:12px; color:#2E4338; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(lastPreview)}</div>
            </div>
          </div>
          <span style="font-size:11px; font-weight:800; color:#0F5132;">سوال و جواب</span>
        `;
        adminCard.onclick = () => {
          rbtState.openThreadId = myKey;
          rbtState.openThreadTitle = 'ایڈمن • محاسبۂ زندگی';
          renderRabtaFullUI();
        };
        listEl.appendChild(adminCard);
        return;
      }

      /* ایڈمن کے لیے تمام شرکاء کی فہرست (نیا سوال/پیغام سب سے اوپر) */
      const allUsers = collectAllParticipants();
      const visibleUsers = [];
      let hiddenCount = 0;

      allUsers.forEach(u => {
        const tKey = 'dm_' + u.id;
        if (hiddenMap[tKey]) { hiddenCount++; return; }
        const tMsgs = getThreadMessages(tKey);
        const latestTs = tMsgs.length ? Math.max(u.ts || 0, tMsgs[tMsgs.length - 1].ts || 0) : (u.ts || 0);
        const preview = tMsgs.length ? tMsgs[tMsgs.length - 1].text : (u.lastMsg || 'کوئی پیغام نہیں');
        visibleUsers.push(Object.assign({}, u, { tKey, latestTs, preview }));
      });

      visibleUsers.sort((a, b) => {
        const aPin = pinned.includes(a.tKey) ? 1 : 0;
        const bPin = pinned.includes(b.tKey) ? 1 : 0;
        if (aPin !== bPin) return bPin - aPin;
        return (b.latestTs || 0) - (a.latestTs || 0);
      });

      if (!visibleUsers.length) {
        listEl.innerHTML = `<div style="text-align:center; padding:24px 12px; color:#4A6055; font-size:13px; font-weight:700;">فہرست میں کوئی نام ظاہر نہیں ہو رہا۔</div>`;
      } else {
        visibleUsers.forEach(u => {
          const isPinned = pinned.includes(u.tKey);
          const card = document.createElement('div');
          card.className = 'rbt-member-card' + (isPinned ? ' pinned' : '');
          const initial = (u.name || 'ص').trim().charAt(0);
          card.innerHTML = `
            <div style="display:flex; align-items:center; gap:11px; min-width:0; flex:1;">
              <div class="rbt-avatar">${esc(initial)}</div>
              <div style="min-width:0; flex:1;">
                <div style="font-size:14.5px; font-weight:800; color:#09150E;">${isPinned ? '📌 ' : ''}${esc(u.name)}${u.city ? ' • ' + esc(u.city) : ''}</div>
                <div style="font-size:12px; color:#2E4338; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(u.preview)}</div>
              </div>
            </div>
            <span style="font-size:11px; font-weight:700; color:#546A5E;">${u.latestTs ? new Date(u.latestTs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}</span>
          `;
          card.onclick = () => {
            rbtState.openThreadId = u.tKey;
            rbtState.openThreadTitle = u.name;
            renderRabtaFullUI();
          };
          attachLongPress(card, () => {
            const curPinned = readJson(KEY_PINNED, []).includes(u.tKey);
            openActionSheet(u.name, [
              {
                label: curPinned ? 'نام اَن پِن کریں' : 'نام پِن کریں (اوپر رکھیں)',
                icon: '📌',
                onClick: () => {
                  const p = readJson(KEY_PINNED, []);
                  const idx = p.indexOf(u.tKey);
                  if (idx >= 0) p.splice(idx, 1); else p.unshift(u.tKey);
                  writeJson(KEY_PINNED, p);
                  renderRabtaFullUI();
                }
              },
              {
                label: 'اس نام کو فہرست سے ڈیلیٹ کریں',
                icon: '🗑',
                danger: true,
                onClick: () => {
                  const hm = readJson(KEY_HIDDEN, {});
                  hm[u.tKey] = { hiddenAt: Date.now() };
                  writeJson(KEY_HIDDEN, hm);
                  renderRabtaFullUI();
                  if (typeof showToast === 'function') showToast('نام فہرست سے حذف کر دیا گیا');
                }
              }
            ]);
          });
          listEl.appendChild(card);
        });
      }

      if (hiddenCount > 0) {
        const rBtn = document.createElement('button');
        rBtn.type = 'button';
        rBtn.className = 'rbt-restore-bar';
        rBtn.textContent = '↺ ' + hiddenCount + ' حذف شدہ نام بحال کریں';
        rBtn.onclick = () => {
          writeJson(KEY_HIDDEN, {});
          renderRabtaFullUI();
        };
        listEl.appendChild(rBtn);
      }

      window.__rbtSetTab = function (tb) {
        rbtState.tab = tb;
        rbtState.openThreadId = null;
        renderRabtaFullUI();
      };
      window.__rbtCloseScreen = function () {
        if (rbtState.openThreadId) {
          rbtState.openThreadId = null;
          renderRabtaFullUI();
          return;
        }
        scr.classList.add('hidden');
        const home = document.getElementById('home-screen');
        if (home) home.classList.remove('hidden');
      };
    }

    let __rbtObsT = null;
    const bodyObs = new MutationObserver(() => {
      if (__rbtObsT) return;
      __rbtObsT = setTimeout(() => {
        __rbtObsT = null;
        const scr = document.getElementById('mashwara-screen') || document.querySelector('[id*="rabta-screen"]');
        if (scr && !scr.classList.contains('hidden')) {
          if (!document.getElementById('rbt-custom-root')) {
            rbtState.openThreadId = null;
            renderRabtaFullUI();
          }
        }
      }, 160);
    });
    bodyObs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  })();

  /* =========================================================
     حصہ ۳: مکمل «آؤ نماز سیکھیں» (وفاق المکاتب کرناٹک نصاب)
     مع سنہری محراب ہیڈر، مقصدِ کتابچہ کارڈ، انگلی سے دستخط + واضح نام،
     الگ الگ سندیں (PDF/پرنٹ/تصویر/کاپی) اور ایڈمن پینل
     ========================================================= */
  const oldAnsSt = document.getElementById('aao-namaz-styles');
  if (oldAnsSt) oldAnsSt.remove();

  const ansStyle = document.createElement('style');
  ansStyle.id = 'aao-namaz-styles';
  ansStyle.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=Noto+Naskh+Arabic:wght@500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap');

    /* اردو و عربی فونٹ کلاسز */
    .ans-font-nastaliq {
      font-family: 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', 'IBM Plex Sans Arabic', serif !important;
      line-height: 2.15 !important;
    }
    .ans-font-naskh {
      font-family: 'Noto Naskh Arabic', 'IBM Plex Sans Arabic', sans-serif !important;
      line-height: 1.9 !important;
    }
    .ans-font-amiri {
      font-family: 'Amiri', 'AlMajeedQuranic', serif !important;
      line-height: 1.95 !important;
    }
    .ans-ar-qalam {
      font-family: 'AlMajeedQuranic', 'Amiri Quran', 'Amiri', serif !important;
    }
    .ans-ar-amiri {
      font-family: 'Amiri', 'Noto Naskh Arabic', serif !important;
    }
    .ans-ar-naskh {
      font-family: 'Noto Naskh Arabic', 'IBM Plex Sans Arabic', sans-serif !important;
    }

    /* ہوم اسکرین پر «آؤ نماز سیکھیں» کا نفیس کارڈ */
    .home-ans-card {
      background: linear-gradient(135deg, #0D4B2E 0%, #13603C 100%);
      border: 1px solid rgba(230, 201, 122, 0.45);
      border-bottom: 3.5px solid #CBB57F;
      border-radius: 16px;
      padding: 12px 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      box-shadow: 0 5px 16px rgba(12, 62, 38, 0.16);
      transition: box-shadow 0.2s ease;
    }
    .home-ans-card:hover { box-shadow: 0 6px 16px rgba(15, 55, 35, 0.11); }
    .home-ans-left { display: flex; align-items: center; gap: 11px; min-width: 0; flex: 1; }
    .home-ans-ico {
      width: 40px; height: 40px; border-radius: 12px;
      background: rgba(255, 255, 255, 0.14);
      color: #F4DE9E; display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; font-size: 19px; border: 1px solid rgba(230,201,122,0.5);
    }
    .home-ans-title { font-size: 15px; font-weight: 800; color: #FFFFFF; }
    .home-ans-sub { font-size: 11.5px; color: rgba(255, 255, 255, 0.86); margin-top: 2px; }
    .home-ans-pill {
      background: #E4CA82; color: #163022; font-size: 11px; font-weight: 800;
      padding: 4px 10px; border-radius: 999px; white-space: nowrap; flex-shrink: 0;
    }

    /* مرکزی اسکرین */
    #aao-namaz-screen {
      flex: 1; display: flex; flex-direction: column;
      padding-bottom: 84px; background: var(--bg-page, #F6F4EE); min-height: 100vh;
    }
    .ans-hero {
      position: relative;
      background: linear-gradient(160deg, #0D4B2E 0%, #0B4026 58%, #072B19 100%);
      color: #FFFFFF;
      padding: 16px 14px 22px;
      border-bottom-left-radius: 26px;
      border-bottom-right-radius: 26px;
      border-bottom: 1.8px solid rgba(230, 201, 122, 0.65);
      box-shadow: 0 9px 24px rgba(10, 52, 32, 0.22);
      overflow: hidden;
    }
    .ans-hero-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
    .ans-hero-top {
      position: relative; z-index: 5;
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      margin-bottom: 12px;
    }
    .ans-hero-btn {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 6px 12px; border-radius: 999px;
      border: 1px solid rgba(230, 201, 122, 0.6);
      background: rgba(255, 252, 240, 0.94); color: #0F5132;
      font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
    }
    .ans-hero-btn.gold { background: #E4CA82; color: #163022; }
    .ans-hero-center { position: relative; z-index: 5; text-align: center; }
    .ans-hero-title {
      font-family: 'GandharaSuls', 'IBM Plex Sans Arabic', sans-serif;
      font-size: 29px; font-weight: 700; color: #FDF5DF; line-height: 1.25;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
    }
    .ans-hero-en {
      font-size: 11px; letter-spacing: 1.4px; color: #E6C97A;
      font-weight: 700; margin-top: 2px; text-transform: uppercase;
    }
    .ans-hero-prog-box {
      position: relative; z-index: 5; margin-top: 12px;
      background: rgba(255, 253, 246, 0.94); color: #162820;
      border: 1.2px solid #DFC682; border-radius: 14px;
      padding: 9px 12px; box-shadow: 0 4px 14px rgba(0,0,0,0.14);
    }
    .ans-prog-row { display: flex; align-items: center; justify-content: space-between; font-size: 12px; font-weight: 800; color: #0F5132; margin-bottom: 6px; }
    .ans-prog-track { width: 100%; height: 8px; border-radius: 999px; background: #E5ECE7; overflow: hidden; }
    .ans-prog-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #0F5132 0%, #C59326 100%); transition: width 0.3s ease; }

    .ans-body { padding: 13px 14px; display: flex; flex-direction: column; gap: 12px; }

    /* پہلے صفحے والا مقصدِ کتابچہ کارڈ — گہرے ابھرتے سیاہ حروف کے ساتھ */
    .ans-intro-card {
      background: linear-gradient(180deg, #F5FBF7 0%, #EBF6EF 100%);
      border: 1.5px solid #0F5132;
      border-radius: 16px;
      padding: 12px 13px;
      box-shadow: 0 4px 12px rgba(15, 55, 35, 0.08);
      position: relative;
    }
    .ans-intro-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 7px; flex-wrap: wrap; }
    .ans-intro-badge {
      font-size: 11.5px; font-weight: 800; color: #0A3B23;
      background: #DCF1E5; border: 1px solid #B5D9C4;
      padding: 2px 10px; border-radius: 999px;
    }
    .ans-intro-ayah {
      font-family: 'AlMajeedQuranic', 'Amiri Quran', 'Amiri', serif;
      font-size: 20px; font-weight: 700; line-height: 1.95; text-align: center;
      color: #071F13; background: rgba(15, 81, 50, 0.08);
      border: 1px solid rgba(15, 81, 50, 0.25); border-radius: 12px;
      padding: 9px 10px; margin-bottom: 7px;
    }
    .ans-intro-tr { font-size: 12.5px; font-weight: 700; color: #0D1F16; text-align: center; line-height: 1.75; margin-bottom: 9px; }
    .ans-intro-text {
      font-size: 13.5px; color: #0A1710; font-weight: 700; line-height: 1.95; text-align: justify;
      padding-top: 8px; border-top: 1px solid rgba(15, 81, 50, 0.22);
    }

    /* ایک قطار میں ۳ ڈبے — مناسب شفاف رنگین پس منظر اور گہرے سیاہ ابھرتے حروف */
    .ans-cat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }
    .ans-cat-card {
      position: relative;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(4px);
      border: 1px solid rgba(15, 81, 50, 0.2);
      border-bottom: 3.5px solid #0F5132;
      border-radius: 14px;
      padding: 22px 5px 9px;
      cursor: pointer;
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px;
      box-shadow: 0 2px 8px rgba(15, 55, 35, 0.06);
      transition: transform 0.14s ease, box-shadow 0.18s ease;
      min-width: 0;
    }
    .ans-cat-card:hover { box-shadow: 0 5px 14px rgba(15, 55, 35, 0.12); }
    .ans-cat-ico {
      width: 34px; height: 34px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.82);
      border: 1px solid rgba(0, 0, 0, 0.07);
      display: flex; align-items: center; justify-content: center; font-size: 17px;
    }
    .ans-cat-title {
      font-size: 13px; font-weight: 800; color: #09150E; line-height: 1.35;
      width: 100%; overflow: hidden; text-overflow: ellipsis;
    }
    .ans-cat-en {
      font-size: 9.5px; font-weight: 600; color: #24382D;
      font-family: system-ui, sans-serif; line-height: 1.2;
      width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .ans-cat-pill {
      font-size: 10.5px; font-weight: 800; padding: 1px 8px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.86); color: #09150E; border: 1px solid rgba(15, 81, 50, 0.28);
      margin-top: 1px;
    }
    .ans-cat-pill.done { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .ans-cat-admin-row {
      position: absolute; top: 4px; left: 4px; right: 4px;
      display: flex; justify-content: space-between; gap: 3px;
    }
    .ans-cat-admin-row .ans-mini-ico-btn {
      width: 20px; height: 20px; font-size: 10px; border-radius: 6px; padding: 0;
    }
    .ans-mini-ico-btn {
      width: 24px; height: 24px; border-radius: 7px;
      border: 1px solid #D3E2D9; background: #FFFDF8; color: #0F5132;
      font-size: 11px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
    }
    .ans-mini-ico-btn.del { color: #B91C1C; border-color: #F2C4C4; background: #FFF5F5; }

    /* سندیں کارڈ (آخری خوبصورت بار) */
    .ans-cert-banner {
      background: linear-gradient(135deg, #0D4B2E 0%, #14633E 65%, #0B3E26 100%);
      border: 1.5px solid #D3BC82; border-radius: 18px;
      padding: 14px 15px; color: #FFFFFF; cursor: pointer;
      display: flex; align-items: center; justify-content: space-between; gap: 11px;
      box-shadow: 0 7px 20px rgba(10, 52, 32, 0.18);
    }
    .ans-cert-banner-left { display: flex; align-items: center; gap: 11px; min-width: 0; }
    .ans-cert-ico {
      width: 44px; height: 44px; border-radius: 13px;
      background: rgba(230, 201, 122, 0.22); border: 1px solid rgba(230, 201, 122, 0.65);
      display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0;
    }
    .ans-cert-b-title { font-size: 15.5px; font-weight: 800; color: #FDF5DF; }
    .ans-cert-b-sub { font-size: 11.5px; color: rgba(255, 248, 228, 0.86); margin-top: 2px; }
    .ans-cert-b-pill {
      background: #E4CA82; color: #163022; font-size: 11.5px; font-weight: 800;
      padding: 5px 11px; border-radius: 999px; white-space: nowrap; flex-shrink: 0;
    }

    .ans-admin-bar { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .ans-dashed-btn {
      width: 100%; padding: 10px 12px; border-radius: 13px;
      border: 1.4px dashed #C7B27A; background: #FFFDF7; color: #0F5132;
      font-family: inherit; font-size: 12.5px; font-weight: 800; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 5px;
    }
    .ans-dashed-btn:hover { background: #FAF3DF; border-style: solid; }

    /* اندرونی اسباق کی فہرست */
    .ans-lesson-list { display: flex; flex-direction: column; gap: 9px; }
    .ans-lesson-row {
      background: linear-gradient(180deg, #FFFFFF 0%, #F7FBF8 100%);
      border: 1.2px solid #C8D9CE; border-radius: 15px;
      padding: 11px 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px;
      box-shadow: 0 2px 8px rgba(15, 55, 35, 0.06); cursor: pointer;
    }
    .ans-lesson-row.signed { border-color: #B9DEC8; background: #FAFDFB; }
    .ans-lesson-right { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }
    .ans-num-badge {
      width: 32px; height: 32px; border-radius: 50%;
      background: #0F5132; color: #FFFFFF; font-size: 13.5px; font-weight: 800;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .ans-lesson-ur { font-size: 15px; font-weight: 800; color: #09150E; line-height: 1.4; }
    .ans-lesson-en { font-size: 11px; font-weight: 600; color: #2B3F34; font-family: system-ui, sans-serif; margin-top: 1px; }

    /* دستخطِ معلم + واضح نام والا باکس */
    .ans-sig-col {
      display: flex; flex-direction: column; align-items: center; gap: 3px; flex-shrink: 0; max-width: 136px;
    }
    .ans-sig-stamp {
      width: 122px; height: 42px; border-radius: 10px;
      background: #FDF9EE; border: 1.1px solid #D3BC82;
      display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 2px;
    }
    .ans-sig-stamp img { max-width: 100%; max-height: 100%; object-fit: contain; }
    .ans-sig-teacher {
      font-size: 11px; font-weight: 800; color: #09150E;
      text-align: center; line-height: 1.35; word-break: break-word;
    }
    .ans-sign-btn {
      padding: 6px 11px; border-radius: 999px;
      border: 1.3px dashed #0F5132; background: #F2FAF5; color: #0F5132;
      font-family: inherit; font-size: 11.5px; font-weight: 800; cursor: pointer; white-space: nowrap;
    }
    .ans-sign-btn:hover { background: #0F5132; color: #FFFFFF; }

    /* سبق کی تفصیل اور دستخط پیڈ */
    .ans-detail-card {
      background: #FFFFFF; border: 1px solid #DFEAE3; border-radius: 18px;
      padding: 15px 14px; display: flex; flex-direction: column; gap: 11px;
      box-shadow: 0 3px 12px rgba(15, 55, 35, 0.05);
    }
    .ans-arabic-box {
      font-family: 'AlMajeedQuranic', 'Amiri Quran', 'Amiri', serif;
      font-size: 23px; font-weight: 700; line-height: 2.1; text-align: center;
      color: #071D12; background: #EEF7F1;
      border: 1.3px solid #C5AD6E; border-radius: 14px;
      padding: 14px 12px;
    }
    .ans-sec-lbl { font-size: 12px; font-weight: 800; color: #0F5132; margin-bottom: 3px; }
    .ans-ur-text { font-size: 15px; font-weight: 700; color: #09150E; line-height: 1.95; white-space: pre-line; }
    .ans-rm-text {
      font-size: 12.5px; color: #475E52; line-height: 1.75; white-space: pre-line;
      direction: ltr; text-align: left; font-family: system-ui, -apple-system, sans-serif;
      background: #FAFBF9; border: 1px solid #E5ECE8; border-radius: 11px; padding: 9px 11px;
    }

    .ans-toolbar-strip {
      display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
      background: #FFFFFF; border: 1px solid #DFEAE3; border-radius: 14px; padding: 7px 10px;
    }
    .ans-seg-mini { display: inline-flex; gap: 4px; background: #F1F6F3; padding: 2px; border-radius: 999px; }
    .ans-seg-mini button {
      border: none; background: transparent; color: #2D463A; font-family: inherit;
      font-size: 11.5px; font-weight: 800; padding: 4px 11px; border-radius: 999px; cursor: pointer;
    }
    .ans-seg-mini button.active { background: #0F5132; color: #FFFFFF; }
    body.dark-theme .ans-toolbar-strip { background: #16261E !important; border-color: #2B4538 !important; }
    body.dark-theme .ans-seg-mini { background: #101D17 !important; }
    body.dark-theme .ans-seg-mini button { color: #B4C8BC !important; }
    body.dark-theme .ans-seg-mini button.active { background: #1C7C4F !important; color: #FFFFFF !important; }

    /* دستخط پیڈ کارڈ */
    .ans-sig-pad-card {
      background: linear-gradient(180deg, #FFFDF8 0%, #FAF3E1 100%);
      border: 1.5px solid #D3BC82; border-radius: 18px;
      padding: 15px 14px; display: flex; flex-direction: column; gap: 10px;
    }
    .ans-canvas-wrap {
      position: relative; width: 100%; height: 150px;
      background: #FFFFFF; border: 1.5px solid #C8D9CF; border-radius: 14px;
      overflow: hidden; touch-action: none;
    }
    .ans-canvas-wrap canvas { width: 100%; height: 100%; display: block; touch-action: none; cursor: crosshair; }
    .ans-canvas-clear {
      position: absolute; top: 8px; left: 8px;
      padding: 3px 10px; border-radius: 999px; border: 1px solid #D5E2DA;
      background: rgba(255,255,255,0.92); color: #365043;
      font-family: inherit; font-size: 11px; font-weight: 700; cursor: pointer; z-index: 4;
    }
    .ans-canvas-hint {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      pointer-events: none; font-size: 12.5px; color: #9BB0A4;
    }

    /* سندوں کی فہرست اور مکمل سند کارڈ */
    .ans-cert-item {
      background: #FFFFFF; border: 1.3px solid #D9C48C; border-radius: 18px;
      padding: 14px; display: flex; flex-direction: column; gap: 10px;
      box-shadow: 0 4px 14px rgba(15, 55, 35, 0.06);
    }
    .ans-cert-item.locked { opacity: 0.72; border-color: #DCE5DF; border-style: dashed; }
    .ans-cert-actions { display: grid; grid-template-columns: 1.2fr 1fr 1fr; gap: 7px; }
    .ans-act-btn {
      padding: 8px 6px; border-radius: 11px; border: 1px solid #C9DAD0;
      background: #F7FBF9; color: #0F5132; font-family: inherit;
      font-size: 11.5px; font-weight: 800; cursor: pointer; text-align: center;
    }
    .ans-act-btn.primary { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .ans-act-btn.gold { background: #E4CA82; color: #163022; border-color: #CBB57F; }

    /* آراستہ مکمل سندِ تکمیل */
    .ans-official-cert {
      background: linear-gradient(180deg, #FFFDF7 0%, #FAF5E7 100%);
      border: 3px solid #0F5132;
      border-radius: 20px;
      padding: 10px;
      box-shadow: 0 10px 28px rgba(10, 52, 32, 0.14);
    }
    .ans-cert-inner-frame {
      border: 1.8px solid #C59326;
      border-radius: 14px;
      padding: 20px 16px;
      text-align: center;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }
    .ans-cert-emblem { font-size: 32px; color: #C59326; }
    .ans-cert-org { font-size: 12px; font-weight: 700; color: #0F5132; }
    .ans-cert-big-title {
      font-family: 'GandharaSuls', 'IBM Plex Sans Arabic', sans-serif;
      font-size: 32px; font-weight: 700; color: #0F5132; line-height: 1.2;
    }
    .ans-cert-ribbon {
      display: inline-block; padding: 5px 18px; border-radius: 999px;
      background: linear-gradient(135deg, #DFC682 0%, #C59326 100%);
      color: #163022; font-size: 13.5px; font-weight: 800;
    }
    .ans-cert-body-txt {
      font-size: 15px; line-height: 2.0; color: #162820; font-weight: 600;
      padding: 8px 6px;
    }
    .ans-cert-foot {
      width: 100%; display: flex; align-items: flex-end; justify-content: space-between;
      gap: 10px; margin-top: 10px; padding-top: 12px;
      border-top: 1px dashed #D3BC82;
    }
    .ans-cert-date-col { text-align: right; font-size: 12px; color: #3E5448; line-height: 1.65; }
    .ans-cert-sig-col { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 3px; }
    .ans-cert-sig-img { max-width: 135px; max-height: 54px; object-fit: contain; }
    .ans-cert-sig-line { width: 130px; height: 1px; background: #B89D5A; }
    .ans-cert-sig-name { font-size: 12px; font-weight: 800; color: #0F5132; }

    /* ڈارک موڈ */
    body.dark-theme .home-ans-card,
    body.dark-theme .ans-cat-card,
    body.dark-theme .ans-lesson-row,
    body.dark-theme .ans-detail-card,
    body.dark-theme .ans-cert-item {
      background: #16261E !important; border-color: #2B4538 !important; color: #EEF6F1 !important;
    }
    body.dark-theme #aao-namaz-screen { background: #0E1713 !important; }
    body.dark-theme .ans-intro-card,
    body.dark-theme .ans-sig-pad-card { background: #182921 !important; border-color: #3E5949 !important; }
    body.dark-theme .ans-hero-prog-box { background: #14241C !important; color: #EEF6F1 !important; border-color: #466151 !important; }
    body.dark-theme .home-ans-title,
    body.dark-theme .ans-cat-title,
    body.dark-theme .ans-lesson-ur,
    body.dark-theme .ans-ur-text,
    body.dark-theme .ans-intro-text,
    body.dark-theme .ans-prog-row,
    body.dark-theme .ans-sec-lbl { color: #EEF6F1 !important; }
    body.dark-theme .ans-intro-ayah,
    body.dark-theme .ans-arabic-box { background: #112019 !important; color: #F4DE9E !important; border-color: #3B5546 !important; }
    body.dark-theme .ans-rm-text { background: #111F18 !important; border-color: #273E32 !important; color: #B4C8BC !important; }
    body.dark-theme .ans-cat-en,
    body.dark-theme .ans-lesson-en,
    body.dark-theme .ans-intro-tr,
    body.dark-theme .home-ans-sub { color: #A6BDB0 !important; }
    body.dark-theme .ans-dashed-btn { background: #1A2C23 !important; border-color: #476253 !important; color: #F4DE9E !important; }
    body.dark-theme .ans-sig-stamp { background: #FFFDF7 !important; }
    body.dark-theme .ans-sig-teacher { color: #8CE0B3 !important; }
  `;
  document.head.appendChild(ansStyle);

  const KEY_ANS_CURRICULUM = 'muhasaba_ans_curriculum_v1';
  const KEY_ANS_LAST_TEACHER = 'muhasaba_ans_last_teacher_v1';
  const UR_D = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const toUr = v => String(v).replace(/\d/g, d => UR_D[Number(d)]);
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const notify = m => { if (typeof showToast === 'function') showToast(m); };

  function isAdminActive() {
    try {
      const raw = localStorage.getItem('muhasaba_saved_auth_v1');
      const acc = raw ? JSON.parse(raw) : null;
      const digits = acc && acc.phone ? String(acc.phone).replace(/[^0-9]/g, '') : '';
      const realAdmin = !!(acc && (acc.isAdmin === true || digits === '0000000000'));
      if (!realAdmin) return false;
      const adminSec = document.getElementById('admin-section');
      if (adminSec) return !adminSec.classList.contains('hidden');
      const badge = document.getElementById('role-badge');
      return !!(badge && /^(ایڈمن|المشرف|Admin)$/i.test(badge.textContent.trim()));
    } catch (e) { return false; }
  }

  function getActiveUserInfo() {
    try {
      const raw = localStorage.getItem('muhasaba_saved_auth_v1');
      if (raw) {
        const acc = JSON.parse(raw);
        return { id: String(acc.phone || 'user').replace(/[^a-zA-Z0-9_]/g, '_'), name: acc.name || 'صارف' };
      }
    } catch (e) {}
    const w = document.getElementById('welcome-user-name');
    const nm = w ? w.textContent.replace(/^خوش\s*آمدید[،,\s]*/i, '').trim() : 'صارف';
    return { id: 'local_user', name: nm || 'صارف' };
  }

  function getSigStoreKey() {
    return 'muhasaba_ans_sigs_v1_' + getActiveUserInfo().id;
  }

  /* ========= کتابچے کا مکمل ۶ ابواب و ۴۵ اسباق پر مشتمل بنیادی نصاب ========= */
  function createDefaultCurriculum() {
    return {
      introAyah: 'حَافِظُوْا عَلَى الصَّلَوٰتِ وَالصَّلٰوةِ الْوُسْطٰى وَقُوْمُوْا لِلّٰهِ قٰنِتِيْنَ',
      introAyahTr: 'تمام نمازوں کا پورا خیال رکھو اور (خاص طور پر) بیچ کی نماز کا، اور اللہ کے سامنے باادب فرمانبردار بن کر کھڑے ہوا کرو۔ (سورۃ البقرۃ)',
      introPurpose: 'اس حصے کا مقصد اپنی نماز کے مکمل اعمال، ذکر و تسبیحات کو درست کرنا ہے۔ چنانچہ سہولت کے وقت اپنی مسجد کے امام صاحب یا کسی عالمِ دین سے مکمل نماز کی تصحیح کرالیں۔ چونکہ نماز دین کی بنیاد اور اس کا ستون ہے، اس لیے تجوید کا مکمل خیال رکھیں، زبر، زیر، پیش اور حروف کی ادائیگی پر پوری توجہ دیں۔ ہر عمل کے اختتام پر استاذِ محترم سے «دستخطِ معلم» کے خانے میں دستخط حاصل کریں اور اپنی نمازوں میں اس کی مشق کرتے رہیں۔',
      categories: [
        {
          id: 'cat_tarkeeb',
          title: 'نماز کی ترکیب',
          en: 'Namaz Ka Tariqa',
          sub: 'سبق نمبر ۱ • ظاہری اعمال کی عملی مشق',
          icon: '🕌',
          color: '#0F5132',
          certWording: 'تصدیق کی جاتی ہے کہ محترم {NAME} صاحب نے «نماز کی ترکیب (سبق نمبر ۱)» کے تمام {COUNT} ظاہری اعمال کی عملی مشق معلمِ محترم کے سامنے کامیابی سے مکمل کر لی ہے۔',
          lessons: [
            { id: 't1', ur: 'صف بندی', en: 'Safbandi', ar: '', descUr: 'دونوں پاؤں کے درمیان چار انگل کا فاصلہ رکھ کر قبلہ رخ سیدھے کھڑے ہونا اور جماعت میں کندھے سے کندھا اور ایڑی سے ایڑی ملا کر صف سیدھی کرنا۔', descRm: 'Qibla rukh seedhe khade hona, donon paun ke darmiyan chaar ungal ka faasla rakhna aur jamaat mein saf bilkul seedhi karna.' },
            { id: 't2', ur: 'تکبیرِ تحریمہ', en: 'Takbeer e Tahreema', ar: 'اَللّٰهُ اَكْبَرُ', descUr: 'دل میں نماز کی نیت کر کے مرد دونوں ہاتھ کانوں کی لو تک (اور خواتین کندھوں تک) اٹھائیں، ہتھیلیاں قبلہ رخ ہوں، اور «اللہ اکبر» کہتے ہوئے ہاتھ باندھ لیں۔', descRm: 'Niyyat kar ke mard donon haath kaanon ki lau tak uthayein aur ALLAHU AKBAR kehte hue haath baandh lein.' },
            { id: 't3', ur: 'قیام', en: 'Qiyaam', ar: '', descUr: 'مرد ناف کے نیچے دایاں ہاتھ بائیں ہاتھ پر رکھیں (انگوٹھے اور چھنگلیا سے کلائی پکڑیں اور بیچ کی تین انگلیاں کلائی پر رکھیں) اور نگاہ سجدے کی جگہ پر ہو۔', descRm: 'Mard naaf ke niche daayan haath baayen haath par baandh kar khade hon aur nigaah sajde ki jagah par rakhein.' },
            { id: 't4', ur: 'رکوع', en: 'Rukoo', ar: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ', descUr: '«اللہ اکبر» کہتے ہوئے جھکیں، دونوں ہاتھوں سے گھٹنوں کو مضبوطی سے پکڑیں، انگلیاں کشادہ رکھیں، کمر اور سر ایک سیدھ میں ہوں، نگاہ قدموں پر ہو۔', descRm: 'ALLAHU AKBAR kehte hue jhukein, ghutnon ko mazbooti se pakdein, kamar aur sar barabar seedh mein rakhein.' },
            { id: 't5', ur: 'قومہ', en: 'Qaumah', ar: 'سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ • رَبَّنَا لَكَ الْحَمْدُ', descUr: 'رکوع سے «سمع اللہ لمن حمدہ» کہتے ہوئے بالکل سیدھے کھڑے ہو جائیں، ہاتھ پہلو میں سیدھے چھوڑ دیں اور اطمینان سے «ربنا لک الحمد» کہیں۔', descRm: 'Rukoo se bilkul seedhe khade ho jayein aur itminaan ke saath Rabbana lakal hamd kahein.' },
            { id: 't6', ur: 'سجدہ', en: 'Sajdah', ar: 'سُبْحَانَ رَبِّيَ الْاَعْلٰى', descUr: '«اللہ اکبر» کہتے ہوئے پہلے گھٹنے، پھر ہاتھ، پھر ناک اور پھر پیشانی زمین پر رکھیں۔ پاؤں کی انگلیوں کے پیٹ قبلہ رخ مڑے ہوں اور کہنیاں زمین سے اٹھی رہیں۔', descRm: 'Pehle ghutne, phir haath, phir naak aur peshani zameen par rakhein; kohniyan zameen se uthi rahein.' },
            { id: 't7', ur: 'جلسہ', en: 'Jalsah', ar: 'اَللّٰهُمَّ اغْفِرْ لِيْ وَارْحَمْنِيْ', descUr: 'دونوں سجدوں کے درمیان دایاں پاؤں کھڑا کر کے بائیں پاؤں پر اطمینان سے بیٹھنا اور دونوں ہاتھ رانوں پر رکھنا۔', descRm: 'Donon sajdon ke darmiyan baayen paun par itminaan se baithna aur daayan paun khada rakhna.' },
            { id: 't8', ur: 'قعدہ', en: 'Qa\'dah', ar: '', descUr: 'دو رکعت اور آخری رکعت کے بعد اطمینان سے بیٹھنا، دونوں ہاتھ رانوں پر رکھنا، اور «لا الہ» پر شہادت کی انگلی اٹھا کر «الا اللہ» پر گرا دینا۔', descRm: 'Doosri aur aakhiri rakaat ke baad baith kar Tashahhud padhna aur laa ilaaha par shahadat ki ungli uthana.' },
            { id: 't9', ur: 'سلام', en: 'Salaam', ar: 'اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ', descUr: 'پہلے دائیں کندھے کی طرف اور پھر بائیں کندھے کی طرف چہرہ پھیرتے ہوئے «السلام علیکم ورحمۃ اللہ» کہہ کر نماز مکمل کرنا۔', descRm: 'Pehle daayen aur phir baayen kandhe ki taraf chehra pher kar Assalaamu Alaikum wa Rahmatullah kehna.' }
          ]
        },
        {
          id: 'cat_kalimat',
          title: 'کلماتِ نماز',
          en: 'Kalimat e Namaz',
          sub: 'سبق نمبر ۲ • تلفظ اور تسبیحات کی درستگی',
          icon: '📿',
          color: '#1D4ED8',
          certWording: 'تصدیق کی جاتی ہے کہ محترم {NAME} صاحب نے «کلماتِ نماز (سبق نمبر ۲)» کے تمام {COUNT} کلمات و تسبیحات صحیح تلفظ کے ساتھ معلم کو سنا کر مکمل کر لیے ہیں۔',
          lessons: [
            { id: 'k1', ur: 'تکبیرِ تحریمہ', en: 'Takbeer e Tahreemah', ar: 'اَللّٰهُ اَكْبَرُ', descUr: 'ترجمہ: اللہ سب سے بڑا ہے۔\n(اس کلمے کو واضح اور صحیح مخارج کے ساتھ ادا کریں۔)', descRm: 'Allaahu Akbar (Allah sab se bada hai).' },
            { id: 'k2', ur: 'رکوع کی تسبیح', en: 'Rukoo ki Tasbeeh', ar: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ', descUr: 'ترجمہ: پاک ہے میرا پروردگار بڑی عظمت والا۔\n(رکوع میں کم از کم تین مرتبہ اطمینان سے پڑھیں۔)', descRm: 'Subhaana Rabbiyal Azeem (kam az kam 3 martaba).' },
            { id: 'k3', ur: 'تسمیع', en: 'Tasmee', ar: 'سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ', descUr: 'ترجمہ: اللہ نے اس بندے کی بات سن لی جس نے اس کی تعریف کی۔\n(رکوع سے اٹھتے ہوئے امام اور منفرد یہ پڑھیں۔)', descRm: 'Sami-Allaahu liman hamidah.' },
            { id: 'k4', ur: 'تحمید (قومہ کی دعا)', en: 'Tahmeed', ar: 'اَللّٰهُمَّ رَبَّنَا وَلَكَ الْحَمْدُ', descUr: 'ترجمہ: اے اللہ! اے ہمارے رب! اور تیرے ہی لیے تمام تعریفیں ہیں۔\n(قومہ میں سیدھے کھڑے ہو کر پڑھیں۔)', descRm: 'Allaahumma Rabbanaa wa lakal hamd.' },
            { id: 'k5', ur: 'سجدے کی تسبیح', en: 'Sajdah ki Tasbeeh', ar: 'سُبْحَانَ رَبِّيَ الْاَعْلٰى', descUr: 'ترجمہ: پاک ہے میرا پروردگار سب سے بلند۔\n(سجدے میں کم از کم تین مرتبہ ٹھہر ٹھہر کر پڑھیں۔)', descRm: 'Subhaana Rabbiyal A\'laa (kam az kam 3 martaba).' },
            { id: 'k6', ur: 'جلسے کی تسبیح', en: 'Jalsa ki Tasbeeh', ar: 'اَللّٰهُمَّ اغْفِرْ لِيْ وَارْحَمْنِيْ وَاهْدِنِيْ وَعَافِنِيْ وَارْزُقْنِيْ', descUr: 'ترجمہ: اے اللہ! میری مغفرت فرما، مجھ پر رحم فرما، مجھے ہدایت دے، عافیت عطا فرما اور رزق عطا فرما۔ (یا مختصر: رَبِّ اغْفِرْ لِيْ)', descRm: 'Allaahummagh-fir lee warhamnee wahdinee wa \'aafinee warzuqnee (ya Rabbigh-fir lee).' },
            { id: 'k7', ur: 'سلام', en: 'Salaam', ar: 'اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ', descUr: 'ترجمہ: تم پر سلامتی ہو اور اللہ کی رحمت۔', descRm: 'Assalaamu \'Alaikum wa Rahmatullaah.' }
          ]
        },
        {
          id: 'cat_duaen',
          title: 'نماز کی دعائیں',
          en: 'Namaz ki Duaen',
          sub: 'سبق نمبر ۳ • صحیح تلفظ اور یادداشت',
          icon: '🤲',
          color: '#D97706',
          certWording: 'تصدیق کی جاتی ہے کہ محترم {NAME} صاحب نے «نماز کی دعائیں (سبق نمبر ۳)» کی تمام {COUNT} مسنون دعائیں صحیح تلفظ اور تجوید کے ساتھ یاد کر کے سنا دی ہیں۔',
          lessons: [
            { id: 'd1', ur: 'ثنا', en: 'Sana', ar: 'سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالٰى جَدُّكَ وَلَا إِلٰهَ غَيْرُكَ', descUr: 'ترجمہ: اے اللہ! تو پاک ہے اپنی تعریف کے ساتھ، تیرا نام بابرکت ہے، تیری شان بہت بلند ہے اور تیرے سوا کوئی معبود نہیں۔', descRm: 'Subhaanakallaahumma wa bihamdika wa tabaarakasmuka wa ta-\'aalaa jadduka wa laa ilaaha ghairuk.' },
            { id: 'd2', ur: 'تعوذ', en: 'Ta\'awwuz', ar: 'اَعُوْذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ', descUr: 'ترجمہ: میں پناہ مانگتا ہوں اللہ کی شیطان مردود سے۔', descRm: 'A\'oozu billaahi minash-shaitaanir-rajeem.' },
            { id: 'd3', ur: 'تسمیہ', en: 'Tasmiyah', ar: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ', descUr: 'ترجمہ: شروع اللہ کے نام سے جو بڑا مہربان، نہایت رحم والا ہے۔', descRm: 'Bismillaahir-Rahmaanir-Raheem.' },
            { id: 'd4', ur: 'التحیات', en: 'Attahiyyat', ar: 'اَلتَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، اَلسَّلَامُ عَلَيْكَ اَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، اَلسَّلَامُ عَلَيْنَا وَعَلٰى عِبَادِ اللّٰهِ الصَّالِحِيْنَ، اَشْهَدُ اَنْ لَّا اِلٰهَ اِلَّا اللّٰهُ وَاَشْهَدُ اَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ', descUr: 'ترجمہ: تمام قولی، بدنی اور مالی عبادتیں اللہ ہی کے لیے ہیں۔ اے نبی! آپ پر سلام اور اللہ کی رحمت و برکات ہوں۔ ہم پر اور اللہ کے تمام نیک بندوں پر سلام ہو۔ میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں اور میں گواہی دیتا ہوں کہ محمد ﷺ اللہ کے بندے اور رسول ہیں۔', descRm: 'Attahiyyaatu lillaahi was-salawaatu wat-tayyibaat, Assalaamu \'alaika ayyuhan-nabiyyu wa rahmatullaahi wa barakaatuh, Assalaamu \'alainaa wa \'alaa \'ibaadillaahis-saaliheen, Ash-hadu allaa ilaaha illallaahu wa ash-hadu anna Muhammadan \'abduhu wa rasooluh.' },
            { id: 'd5', ur: 'درودِ ابراہیمی', en: 'Darood e Ibrahimi', ar: 'اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَّعَلٰى اٰلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلٰى اِبْرَاهِيْمَ وَعَلٰى اٰلِ اِبْرَاهِيْمَ اِنَّكَ حَمِيْدٌ مَّجِيْدٌ ۝ اَللّٰهُمَّ بَارِكْ عَلٰى مُحَمَّدٍ وَّعَلٰى اٰلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلٰى اِبْرَاهِيْمَ وَعَلٰى اٰلِ اِبْرَاهِيْمَ اِنَّكَ حَمِيْدٌ مَّجِيْدٌ', descUr: 'ترجمہ: اے اللہ! رحمت نازل فرما محمد ﷺ پر اور ان کی آل پر، جس طرح تو نے رحمت نازل فرمائی ابراہیم علیہ السلام اور ان کی آل پر، بیشک تو تعریف کیا گیا اور بزرگی والا ہے۔ اے اللہ! برکت نازل فرما محمد ﷺ پر اور ان کی آل پر، جس طرح تو نے برکت نازل فرمائی ابراہیم علیہ السلام اور ان کی آل پر، بیشک تو تعریف کیا گیا اور بزرگی والا ہے۔', descRm: 'Allaahumma salli \'alaa Muhammadinw-wa \'alaa aali Muhammadin kamaa sallaita \'alaa Ibraaheema wa \'alaa aali Ibraaheema innaka Hameedum-Majeed. Allaahumma baarik \'alaa Muhammadinw-wa \'alaa aali Muhammadin kamaa baarakta \'alaa Ibraaheema wa \'alaa aali Ibraaheema innaka Hameedum-Majeed.' },
            { id: 'd6', ur: 'دعائے ماثورہ', en: 'Dua e Masoorah', ar: 'اَللّٰهُمَّ اِنِّيْ ظَلَمْتُ نَفْسِيْ ظُلْمًا كَثِيْرًا وَّلَا يَغْفِرُ الذُّنُوْبَ اِلَّا اَنْتَ فَاغْفِرْ لِيْ مَغْفِرَةً مِّنْ عِنْدِكَ وَارْحَمْنِيْ اِنَّكَ اَنْتَ الْغَفُوْرُ الرَّحِيْمُ', descUr: 'ترجمہ: اے اللہ! بیشک میں نے اپنی جان پر بہت ظلم کیا اور تیرے سوا کوئی گناہ بخشنے والا نہیں، پس تو مجھے اپنے پاس سے خاص بخشش عطا فرما اور مجھ پر رحم فرما، بیشک تو ہی بہت بخشنے والا، نہایت رحم والا ہے۔', descRm: 'Allaahumma innee zalamtu nafsee zulman kaseeranw-wa laa yaghfiruz-zunooba illaa anta, faghfir lee maghfiratam-min \'indika warhamnee innaka antal Ghafoorur-Raheem.' },
            { id: 'd7', ur: 'دعائے قنوت', en: 'Dua e Qunoot', ar: 'اَللّٰهُمَّ اِنَّا نَسْتَعِيْنُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِيْ عَلَيْكَ الْخَيْرَ وَنَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَّفْجُرُكَ ۝ اَللّٰهُمَّ اِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّيْ وَنَسْجُدُ وَاِلَيْكَ نَسْعٰى وَنَحْفِدُ وَنَرْجُوْ رَحْمَتَكَ وَنَخْشٰى عَذَابَكَ اِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ', descUr: 'ترجمہ: اے اللہ! ہم تجھ سے مدد مانگتے ہیں، تجھ سے بخشش چاہتے ہیں، تجھ پر ایمان لاتے ہیں، تجھ پر بھروسہ کرتے ہیں، تیری خوب اچھی تعریف کرتے ہیں، تیرا شکر ادا کرتے ہیں، تیری ناشکری نہیں کرتے اور جو تیری نافرمانی کرے اس سے الگ ہوتے اور اسے چھوڑتے ہیں۔ اے اللہ! ہم تیری ہی عبادت کرتے ہیں، تیرے ہی لیے نماز پڑھتے اور سجدہ کرتے ہیں، تیری ہی طرف دوڑتے اور حاضر ہوتے ہیں، تیری رحمت کی امید رکھتے ہیں اور تیرے عذاب سے ڈرتے ہیں، بیشک تیرا عذاب کافروں کو پہنچنے والا ہے۔', descRm: 'Allaahumma innaa nasta\'eenuka wa nastaghfiruka wa nu\'minu bika wa natawakkalu \'alaika wa nuthnee \'alaikal khair, wa nashkuruka wa laa nakfuruka wa nakhla\'u wa natruku many-yafjuruk. Allaahumma iyyaaka na\'budu wa laka nusallee wa nasjudu wa ilaika nas\'aa wa nahfidu wa narjoo rahmataka wa nakhshaa \'azaabaka inna \'azaabaka bil-kuffaari mulhiq.' }
          ]
        },
        {
          id: 'cat_suraten',
          title: 'قرآن و سورتیں',
          en: 'Namaz ki Suraten',
          sub: 'سبق نمبر ۴ • سورۃ الفاتحہ اور آخری دس سورتیں',
          icon: '📖',
          color: '#7C3AED',
          certWording: 'تصدیق کی جاتی ہے کہ محترم {NAME} صاحب نے «نماز کی سورتیں (سبق نمبر ۴)» کی تمام {COUNT} سورتیں تجوید و درست مخارج کے ساتھ سنا کر مکمل کر لی ہیں۔',
          lessons: [
            { id: 's1', ur: 'سُوْرَةُ الْفَاتِحَة', en: 'Al Fatihah', ar: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ ۝ الرَّحْمٰنِ الرَّحِيْمِ ۝ مٰلِكِ يَوْمِ الدِّيْنِ ۝ اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ ۝ اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۝ صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّآلِّيْنَ ۝', descUr: 'نماز کی ہر رکعت میں سورۃ الفاتحہ کو تجوید اور واضح مخارج کے ساتھ پڑھیں۔', descRm: 'Surah Al-Fatihah — tajweed aur sahi makharij ke saath yaad karein.' },
            { id: 's2', ur: 'سُوْرَةُ الْفِيْل', en: 'Al Feel', ar: 'اَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِاَصْحٰبِ الْفِيْلِ ۝ اَلَمْ يَجْعَلْ كَيْدَهُمْ فِيْ تَضْلِيْلٍ ۝ وَّاَرْسَلَ عَلَيْهِمْ طَيْرًا اَبَابِيْلَ ۝ تَرْمِيْهِمْ بِحِجَارَةٍ مِّنْ سِجِّيْلٍ ۝ فَجَعَلَهُمْ كَعَصْفٍ مَّاْكُوْلٍ ۝', descUr: 'سورۃ الفیل کو ٹھہر ٹھہر کر تجوید کے ساتھ سنائیں۔', descRm: 'Surah Al-Feel (5 Aayaat).' },
            { id: 's3', ur: 'سُوْرَةُ قُرَيْش', en: 'Quraish', ar: 'لِاِيْلٰفِ قُرَيْشٍ ۝ اٖلٰفِهِمْ رِحْلَةَ الشِّتَآءِ وَالصَّيْفِ ۝ فَلْيَعْبُدُوْا رَبَّ هٰذَا الْبَيْتِ ۝ الَّذِيْۤ اَطْعَمَهُمْ مِّنْ جُوْعٍ وَّاٰمَنَهُمْ مِّنْ خَوْفٍ ۝', descUr: 'سورۃ قریش میں مدود اور ادغام کا خاص خیال رکھیں۔', descRm: 'Surah Quraish (4 Aayaat).' },
            { id: 's4', ur: 'سُوْرَةُ الْمَاعُوْن', en: 'Al Ma\'oon', ar: 'اَرَءَيْتَ الَّذِيْ يُكَذِّبُ بِالدِّيْنِ ۝ فَذٰلِكَ الَّذِيْ يَدُعُّ الْيَتِيْمَ ۝ وَلَا يَحُضُّ عَلٰى طَعَامِ الْمِسْكِيْنِ ۝ فَوَيْلٌ لِّلْمُصَلِّيْنَ ۝ الَّذِيْنَ هُمْ عَنْ صَلَاتِهِمْ سَاهُوْنَ ۝ الَّذِيْنَ هُمْ يُرَآءُوْنَ ۝ وَيَمْنَعُوْنَ الْمَاعُوْنَ ۝', descUr: 'سورۃ الماعون کو درست مخارج و تجوید کے ساتھ یاد کریں۔', descRm: 'Surah Al-Ma\'oon (7 Aayaat).' },
            { id: 's5', ur: 'سُوْرَةُ النَّصْر', en: 'An Nasr', ar: 'اِذَا جَآءَ نَصْرُ اللّٰهِ وَالْفَتْحُ ۝ وَرَاَيْتَ النَّاسَ يَدْخُلُوْنَ فِيْ دِيْنِ اللّٰهِ اَفْوَاجًا ۝ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ اِنَّهُ كَانَ تَوَّابًا ۝', descUr: 'سورۃ النصر میں مدِ متصل اور وقف کی ادائیگی درست کریں۔', descRm: 'Surah An-Nasr (3 Aayaat).' },
            { id: 's6', ur: 'سُوْرَةُ الْمَسَد', en: 'Al Masad', ar: 'تَبَّتْ يَدَآ اَبِيْ لَهَبٍ وَّتَبَّ ۝ مَآ اَغْنٰى عَنْهُ مَالُهُ وَمَا كَسَبَ ۝ سَيَصْلٰى نَارًا ذَاتَ لَهَبٍ ۝ وَّامْرَاَتُهُ حَمَّالَةَ الْحَطَبِ ۝ فِيْ جِيْدِهَا حَبْلٌ مِّنْ مَّسَدٍ ۝', descUr: 'سورۃ المسد میں قلقلة (ب، د) کی ادائیگی پر توجہ دیں۔', descRm: 'Surah Al-Masad / Al-Lahab (5 Aayaat).' },
            { id: 's7', ur: 'سُوْرَةُ الْاِخْلَاص', en: 'Al Ikhlaas', ar: 'قُلْ هُوَ اللّٰهُ اَحَدٌ ۝ اَللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۝ وَلَمْ يَكُنْ لَّهُ كُفُوًا اَحَدٌ ۝', descUr: 'سورۃ الاخلاص میں دال پر قلقلة اور ص کی موٹائی درست رکھیں۔', descRm: 'Surah Al-Ikhlaas (4 Aayaat).' },
            { id: 's8', ur: 'سُوْرَةُ الْكَوْثَر', en: 'Al Kousar', ar: 'اِنَّآ اَعْطَيْنٰكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ اِنَّ شَانِئَكَ هُوَ الْاَبْتَرُ ۝', descUr: 'سورۃ الکوثر میں غنہ، مد اور ح و ط کے مخارج درست کریں۔', descRm: 'Surah Al-Kausar (3 Aayaat).' },
            { id: 's9', ur: 'سُوْرَةُ الْعَصْر', en: 'Al Asr', ar: 'وَالْعَصْرِ ۝ اِنَّ الْاِنْسَانَ لَفِيْ خُسْرٍ ۝ اِلَّا الَّذِيْنَ اٰمَنُوْا وَعَمِلُوا الصّٰلِحٰتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ ۝', descUr: 'سورۃ العصر میں ص اور ع کے مخرج کی درست مشق کریں۔', descRm: 'Surah Al-Asr (3 Aayaat).' },
            { id: 's10', ur: 'سُوْرَةُ الْفَلَق', en: 'Al Falaq', ar: 'قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفّٰثٰتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ ۝', descUr: 'سورۃ الفلق میں قلقلة اور اخفاء کی درست ادائیگی کریں۔', descRm: 'Surah Al-Falaq (5 Aayaat).' },
            { id: 's11', ur: 'سُوْرَةُ النَّاس', en: 'An Naas', ar: 'قُلْ اَعُوْذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ اِلٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ ۝', descUr: 'سورۃ الناس میں نونِ مشدد پر غنہ کا خاص اہتمام کریں۔', descRm: 'Surah An-Naas (6 Aayaat).' }
          ]
        },
        {
          id: 'cat_mashq',
          title: 'عملی مشق',
          en: 'Namaz ki Amali Mashq',
          sub: 'سبق نمبر ۵ • فرض، واجب، سنت و نفل کا طریقہ',
          icon: '🧭',
          color: '#0D9488',
          certWording: 'تصدیق کی جاتی ہے کہ محترم {NAME} صاحب نے «نماز کی تفصیلی عملی مشق (سبق نمبر ۵)» کے تمام {COUNT} مراحل معلم کے سامنے عملاً ادا کر کے مکمل کر لیے ہیں۔',
          lessons: [
            { id: 'm1', ur: 'دو رکعت نفل کا طریقہ', en: 'Do Raka\'at Nafil', ar: '', descUr: 'پہلی رکعت میں ثنا، تعوذ، تسمیہ، سورۃ الفاتحہ اور کوئی سورت، پھر رکوع اور دو سجدے۔ دوسری رکعت میں تسمیہ، الفاتحہ، سورت، رکوع، دو سجدے، قعدہ اخیرہ (التحیات، درود، دعا) اور سلام۔', descRm: 'Pehli rakaat mein Sana, Ta\'awwuz, Tasmiyah, Fatihah aur Surah; doosri rakaat mein Tasmiyah, Fatihah, Surah, phir Qa\'dah Akheerah aur Salaam.' },
            { id: 'm2', ur: 'چار رکعت سنت کا طریقہ', en: 'Chaar Rakaat Sunnat', ar: '', descUr: 'چاروں رکعتوں میں سورۃ الفاتحہ کے ساتھ سورت ملانا واجب ہے۔ دو رکعت کے بعد قعدہ اولیٰ میں صرف التحیات پڑھ کر تیسری رکعت کے لیے کھڑے ہوں اور چوتھی کے بعد مکمل قعدہ کر کے سلام پھیریں۔', descRm: 'Charon rakaaton mein Surah Fatihah ke saath Surah milayein; doosri rakaat par Qa\'dah Oola mein sirf Attahiyyat padhein.' },
            { id: 'm3', ur: 'انفرادی فرض نماز کا طریقہ', en: 'Infiradi Farz Namaz', ar: '', descUr: 'فرض کی پہلی دو رکعتوں میں سورۃ الفاتحہ کے ساتھ سورت ملائیں، جبکہ تیسری اور چوتھی رکعت میں صرف سورۃ الفاتحہ پڑھیں (سورت نہ ملائیں)۔', descRm: 'Farz ki pehli do rakaaton mein Fatihah ke saath Surah milayein; teesri aur chauthi rakaat mein sirf Surah Fatihah padhein.' },
            { id: 'm4', ur: 'باجماعت فرض نماز کا طریقہ', en: 'Ba Jama\'at Farz', ar: '', descUr: 'امام کی اقتدا کی نیت کریں، تکبیرِ تحریمہ کے بعد ثنا پڑھ کر خاموش رہیں (امام کے پیچھے قراءت نہ کریں)، رکوع و سجود میں امام کی پیروی کریں، قومہ میں «ربنا لک الحمد» کہیں۔', descRm: 'Imam ki iqtida ki niyyat karein, Sana ke baad khamosh rahein, har rukn mein Imam ki pairwi karein.' },
            { id: 'm5', ur: 'وتر کا طریقہ', en: 'Witr ka Tariqa', ar: '', descUr: 'تینوں رکعتوں میں الفاتحہ اور سورت ملائیں۔ تیسری رکعت میں سورت کے بعد «اللہ اکبر» کہہ کر کانوں تک ہاتھ اٹھائیں، دوبارہ ہاتھ باندھ کر دعائے قنوت پڑھیں، پھر رکوع، سجدے، قعدہ اور سلام۔', descRm: 'Teesri rakaat mein Surah ke baad ALLAHU AKBAR keh kar haath uthayein, baandh kar Dua-e-Qunoot padhein, phir Rukoo aur Sajdah karein.' }
          ]
        },
        {
          id: 'cat_masail',
          title: 'مسائل و احکام',
          en: 'Shara\'it, Fara\'iz, Wajibaat & Sunan',
          sub: 'سبق نمبر ۶ • وضو، غسل اور نماز کے ضروری احکام',
          icon: '⚖️',
          color: '#B48A1E',
          certWording: 'تصدیق کی جاتی ہے کہ محترم {NAME} صاحب نے «شرائط، فرائض، واجبات اور سننِ نماز (سبق نمبر ۶)» کے تمام {COUNT} ابواب یاد کر کے معلم کو سنا دیے ہیں۔',
          lessons: [
            { id: 'f1', ur: 'فرائضِ غسل', en: 'Faraiz e Ghusl', ar: '', descUr: 'غسل میں تین فرض ہیں:\n۱) منہ بھر کر کلی کرنا۔\n۲) ناک میں پانی ڈالنا۔\n۳) پورے بدن پر اس طرح پانی بہانا کہ ایک بال کے برابر بھی کوئی جگہ سوکھی نہ رہے۔', descRm: 'Ghusul me teen farz hain:\n1) Munh bhar kar kulli karna.\n2) Naak me pani dalna.\n3) Poore badan par is tarah paani bahana ke aik baal ke barabar bhi koi jagah sookhi na rahe.' },
            { id: 'f2', ur: 'فرائضِ وضو', en: 'Faraiz e Wazu', ar: '', descUr: 'وضو میں چار فرض ہیں:\n۱) پیشانی کے بالوں سے ٹھوڑی کے نیچے تک اور ایک کان کی لو سے دوسرے کان کی لو تک پورا چہرہ دھونا۔\n۲) دونوں ہاتھ کہنیوں سمیت دھونا۔\n۳) چوتھائی سر کا مسح کرنا۔\n۴) دونوں پاؤں ٹخنوں سمیت دھونا۔', descRm: 'Wazu me chaar farz hain:\n1) Peshani ke balon se thudi ke niche tak aur ek kaan ki lau se doosre kaan ki lau tak poora chehra dhona.\n2) Donon haath kohniyon samet dhona.\n3) Chauthai sar ka masah karna.\n4) Donon pa\'un takhnon samet dhona.' },
            { id: 'f3', ur: 'شرائطِ نماز', en: 'Shara\'it e Namaz', ar: '', descUr: 'نماز کے باہر سات فرائض ہیں جنہیں شرائط کہتے ہیں:\n۱) کپڑوں کا پاک ہونا۔\n۲) بدن کا پاک ہونا۔\n۳) جگہ کا پاک ہونا۔\n۴) نماز کا وقت ہونا۔\n۵) ستر کا چھپانا۔\n۶) قبلہ کی طرف رخ کرنا۔\n۷) نیت کرنا۔', descRm: 'Namaz ke bahar saat faraiz hen jinhen sharait kehte hen:\n1) Kapdon ka paak hona.\n2) Badan ka paak hona.\n3) Jagah ka paak hona.\n4) Namaz ka waqt hona.\n5) Satar ka chupana.\n6) Qiblah ki taraf rukh karna.\n7) Niyyat karna.' },
            { id: 'f4', ur: 'فرائضِ نماز', en: 'Fara\'iz e Namaz', ar: '', descUr: 'نماز کے اندر چھ فرائض ہیں:\n۱) تکبیرِ تحریمہ یعنی اللہ اکبر کہنا۔\n۲) قیام کرنا یعنی سیدھا کھڑا ہونا۔\n۳) قراءت کرنا یعنی قرآنِ پاک پڑھنا۔\n۴) رکوع کرنا۔\n۵) دونوں سجدے کرنا۔\n۶) قعدہ اخیرہ میں تشہد کی مقدار بیٹھنا۔', descRm: 'Namaz ke andar cheh fara\'iz hain:\n1) Takbeer e tahreemah yani ALLAHU AKBAR kehna.\n2) Qiyam karna yani seedha khada hona.\n3) Qira\'at karna.\n4) Rukoo karna.\n5) Donon sajde karna.\n6) Qa\'dah akheerah me Tashahhud ki miqdar baithna.' },
            { id: 'f5', ur: 'واجباتِ نماز', en: 'Wajibaat e Namaz', ar: '', descUr: 'نماز کے اہم واجبات:\n۱) سورۃ الفاتحہ پڑھنا اور فرض کی پہلی دو رکعتوں (اور سنت و نفل کی ہر رکعت) میں سورت ملانا۔\n۲) تمام ارکان میں ترتیب اور تعدیلِ ارکان (اطمینان) کا خیال رکھنا۔\n۳) قومہ اور جلسہ میں ٹھہرنا۔\n۴) قعدہ اولیٰ کرنا اور دونوں قعدوں میں التحیات پڑھنا۔\n۵) وتر میں دعائے قنوت پڑھنا اور لفظِ سلام سے نماز ختم کرنا۔', descRm: 'Wajibaat e namaz:\n1) Surah Fatihah padhna aur surah milana.\n2) Tarteeb aur ta\'deel-e-arkaan (itminaan) rakhna.\n3) Qaumah aur Jalsah me theharna.\n4) Qa\'dah Oola aur Attahiyyat padhna.\n5) Witr me Dua-e-Qunoot aur lafz-e-Salaam se namaz khatm karna.' },
            { id: 'f6', ur: 'سننِ نماز', en: 'Sunan e Namaz', ar: '', descUr: 'نماز کی اہم سنتیں:\n۱) تکبیرِ تحریمہ کے وقت ہاتھ اٹھانا اور ناف کے نیچے باندھنا۔\n۲) ثنا، تعوذ اور تسمیہ پڑھنا۔\n۳) رکوع اور سجدے کی تسبیحات کم از کم تین تین بار پڑھنا۔\n۴) انتقالات کی تکبیرات اور تسمیع و تحمید کہنا۔\n۵) قعدہ اخیرہ میں درودِ ابراہیمی اور دعائے ماثورہ پڑھنا۔', descRm: 'Sunan e namaz:\n1) Takbeer-e-tahreemah par haath uthana aur baandhna.\n2) Sana, Ta\'awwuz aur Tasmiyah padhna.\n3) Rukoo aur Sajdah ki tasbeeh 3-3 martaba padhna.\n4) Intiqalaat ki takbeerat, Tasmee aur Tahmeed kehna.\n5) Qa\'dah akheerah me Darood-e-Ibrahimi aur Dua-e-Masoorah padhna.' }
          ]
        }
      ]
    };
  }

  function loadCurriculum() {
    try {
      const raw = localStorage.getItem(KEY_ANS_CURRICULUM);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.categories) && parsed.categories.length) return parsed;
      }
    } catch (e) {}
    return createDefaultCurriculum();
  }

  function saveCurriculum(data, skipCloud) {
    data.updatedAt = Date.now();
    localStorage.setItem(KEY_ANS_CURRICULUM, JSON.stringify(data));
    if (!skipCloud) pushCurriculumToFirestore(data);
    renderHomeAnsCard();
  }

  function pushCurriculumToFirestore(data) {
    try {
      if (window.firebase && typeof window.firebase.firestore === 'function' && window.firebase.apps && window.firebase.apps.length) {
        window.firebase.firestore().collection('app_config').doc('aao_namaz_seekhen_v1').set({
          payload: JSON.stringify(data),
          updatedAt: Date.now()
        }, { merge: true }).catch(() => {});
      }
    } catch (e) {}
  }

  function pullCurriculumFromFirestore() {
    try {
      if (window.firebase && typeof window.firebase.firestore === 'function' && window.firebase.apps && window.firebase.apps.length) {
        window.firebase.firestore().collection('app_config').doc('aao_namaz_seekhen_v1').get().then(doc => {
          if (doc && doc.exists) {
            const d = doc.data();
            if (d && d.payload) {
              const remote = JSON.parse(d.payload);
              const local = loadCurriculum();
              if (remote && Array.isArray(remote.categories) && (!local.updatedAt || (remote.updatedAt || 0) > local.updatedAt)) {
                localStorage.setItem(KEY_ANS_CURRICULUM, JSON.stringify(remote));
                renderHomeAnsCard();
                if (!ansScr.classList.contains('hidden')) renderView();
              }
            }
          }
        }).catch(() => {});
      }
    } catch (e) {}
  }

  function loadSignatures() {
    try {
      const raw = localStorage.getItem(getSigStoreKey());
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }

  function saveSignatures(sigs) {
    localStorage.setItem(getSigStoreKey(), JSON.stringify(sigs || {}));
    renderHomeAnsCard();
  }

  function getCategoryStats(cat, sigs) {
    const total = (cat.lessons || []).length;
    let done = 0;
    let latestSig = null;
    (cat.lessons || []).forEach(l => {
      const s = sigs[l.id];
      if (s && (s.sigData || s.teacherName)) {
        done++;
        if (!latestSig || (s.signedAt || 0) >= (latestSig.signedAt || 0)) latestSig = s;
      }
    });
    return { total, done, isComplete: total > 0 && done >= total, latestSig };
  }

  function getOverallStats(cur, sigs) {
    let totalLessons = 0, doneLessons = 0, totalCats = (cur.categories || []).length, doneCats = 0;
    (cur.categories || []).forEach(c => {
      const st = getCategoryStats(c, sigs);
      totalLessons += st.total;
      doneLessons += st.done;
      if (st.isComplete) doneCats++;
    });
    return { totalLessons, doneLessons, totalCats, doneCats };
  }

  function getCurrentHijriStamp() {
    const now = new Date();
    const h = (window.CalendarModule && typeof window.CalendarModule.formatHijriFull === 'function')
      ? window.CalendarModule.formatHijriFull(now) : '';
    const g = (window.CalendarModule && typeof window.CalendarModule.formatGregShort === 'function')
      ? window.CalendarModule.formatGregShort(now) : now.toLocaleDateString();
    return { hijri: h || g, greg: g };
  }

  function buildCertificateWording(cat, stats) {
    const user = getActiveUserInfo();
    const raw = (cat.certWording || '').trim() ||
      ('تصدیق کی جاتی ہے کہ محترم {NAME} صاحب نے «' + cat.title + '» کے تمام {COUNT} اسباق معلمِ محترم کے سامنے سنا کر کامیابی سے مکمل کر لیے ہیں۔');
    return raw
      .replace(/\{NAME\}/g, user.name)
      .replace(/\{COUNT\}/g, toUr(stats.total))
      .replace(/\{TITLE\}/g, cat.title);
  }

  /* ========= DOM تخلیق ========= */
  const shell = document.querySelector('.app-shell') || document.body;
  ['aao-namaz-screen', 'ans-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const ansScr = document.createElement('section');
  ansScr.id = 'aao-namaz-screen';
  ansScr.className = 'hidden';
  shell.appendChild(ansScr);

  const ansModal = document.createElement('div');
  ansModal.id = 'ans-modal';
  ansModal.className = 'cal-modal-overlay hidden';
  ansModal.onclick = e => { if (e.target === ansModal) AaoNamazModule.closeModal(); };
  ansModal.innerHTML = `<div id="ans-modal-box" class="cal-modal-sheet"></div>`;
  document.body.appendChild(ansModal);

  /* ========= ہوم اسکرین کارڈ ========= */
  function renderHomeAnsCard() {
    const bodyWrap = document.querySelector('#home-screen .home-body-wrap');
    if (!bodyWrap) return;

    let card = document.getElementById('home-ans-card');
    if (!card) {
      card = document.createElement('div');
      card.id = 'home-ans-card';
      card.className = 'home-ans-card';
      card.onclick = () => AaoNamazModule.open();
      bodyWrap.appendChild(card);
    }

    const cur = loadCurriculum();
    const sigs = loadSignatures();
    const st = getOverallStats(cur, sigs);
    const certTxt = st.doneCats > 0 ? (' • ' + toUr(st.doneCats) + ' سند تیار') : '';

    card.innerHTML = `
      <div class="home-ans-left">
        <div class="home-ans-ico">📖</div>
        <div style="min-width:0; flex:1;">
          <div class="home-ans-title">آؤ نماز سیکھیں</div>
          <div class="home-ans-sub">نماز کی تصحیح، دستخطِ معلم اور سندیں${certTxt}</div>
        </div>
      </div>
      <span class="home-ans-pill">${toUr(st.doneLessons)} / ${toUr(st.totalLessons)}</span>
    `;
    organizeHomeCardsLayout();
  }

  /* ========= اسٹیٹ اور ویو رینڈرنگ ========= */
  let navState = { view: 'home', catId: null, lessonId: null };

  function mihrabHeroSvg() {
    return `
      <svg class="ans-hero-svg" viewBox="0 0 430 200" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="ansGeo" width="44" height="44" patternUnits="userSpaceOnUse">
            <polygon points="22,3 27,17 41,22 27,27 22,41 17,27 3,22 17,17" fill="none" stroke="#E6C97A" stroke-width="0.65" opacity="0.16"/>
          </pattern>
          <linearGradient id="ansGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#E6C97A" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <rect width="430" height="200" fill="url(#ansGeo)" />
        <path d="M 16 200 L 16 98 C 16 66, 48 58, 86 44 C 132 26, 174 17, 215 5 C 256 17, 298 26, 344 44 C 382 58, 414 66, 414 98 L 414 200 Z"
              fill="url(#ansGlow)" stroke="#E6C97A" stroke-width="1.35" stroke-opacity="0.72"/>
        <path d="M 25 200 L 25 102 C 25 73, 55 65, 92 52 C 136 35, 176 26, 215 15 C 254 26, 294 35, 338 52 C 375 65, 405 73, 405 102 L 405 200"
              fill="none" stroke="#E6C97A" stroke-width="0.75" stroke-opacity="0.4"/>
        <circle cx="215" cy="6" r="2.6" fill="#F2D785" opacity="0.9"/>
      </svg>`;
  }

  function renderView() {
    const cur = loadCurriculum();
    const sigs = loadSignatures();
    const admin = isAdminActive();

    if (navState.view === 'home') renderAnsHome(cur, sigs, admin);
    else if (navState.view === 'category') renderCategoryView(cur, sigs, admin);
    else if (navState.view === 'lesson') renderLessonView(cur, sigs, admin);
    else if (navState.view === 'certs') renderCertsListView(cur, sigs, admin);
    else if (navState.view === 'cert_view') renderSingleCertView(cur, sigs, admin);
    else if (navState.view === 'admin_certs') renderAdminCertTemplatesView(cur);
  }

  /* شفاف رنگین کارڈ بنانے کا مددگار */
  function getTranslucentCardStyle(hexColor, idx) {
    const palettes = [
      { bg: 'linear-gradient(180deg, rgba(15, 81, 50, 0.10) 0%, rgba(15, 81, 50, 0.04) 100%)', border: '#0F5132' },
      { bg: 'linear-gradient(180deg, rgba(29, 78, 216, 0.10) 0%, rgba(29, 78, 216, 0.04) 100%)', border: '#1D4ED8' },
      { bg: 'linear-gradient(180deg, rgba(217, 119, 6, 0.12) 0%, rgba(217, 119, 6, 0.04) 100%)', border: '#D97706' },
      { bg: 'linear-gradient(180deg, rgba(124, 58, 237, 0.10) 0%, rgba(124, 58, 237, 0.04) 100%)', border: '#7C3AED' },
      { bg: 'linear-gradient(180deg, rgba(13, 148, 136, 0.11) 0%, rgba(13, 148, 136, 0.04) 100%)', border: '#0D9488' },
      { bg: 'linear-gradient(180deg, rgba(180, 138, 30, 0.13) 0%, rgba(180, 138, 30, 0.05) 100%)', border: '#B48A1E' }
    ];
    const pal = palettes[idx % palettes.length];
    const col = (hexColor && /^#[0-9a-fA-F]{6}$/.test(hexColor)) ? hexColor : pal.border;
    return `background:${pal.bg}; border-color:${col}33; border-bottom-color:${col};`;
  }

  let ansUrduFont = localStorage.getItem('muhasaba_ans_ufont_v1') || 'naskh';
  let ansArabicFont = localStorage.getItem('muhasaba_ans_afont_v1') || 'qalam';

  function getUrduFontClass() {
    if (ansUrduFont === 'nastaliq') return 'ans-font-nastaliq';
    if (ansUrduFont === 'amiri') return 'ans-font-amiri';
    return 'ans-font-naskh';
  }
  function getArabicFontClass() {
    if (ansArabicFont === 'amiri') return 'ans-ar-amiri';
    if (ansArabicFont === 'naskh') return 'ans-ar-naskh';
    return 'ans-ar-qalam';
  }

  /* ---- 1. مرکزی صفحہ: محراب ہیڈر + مقصد کارڈ + ۳-۳ شفاف رنگین ڈبے + سندیں کارڈ ---- */
  function renderAnsHome(cur, sigs, admin) {
    const st = getOverallStats(cur, sigs);
    const pct = st.totalLessons > 0 ? Math.round((st.doneLessons / st.totalLessons) * 100) : 0;
    const uFontCls = getUrduFontClass();
    const aFontCls = getArabicFontClass();

    const catsHtml = (cur.categories || []).map((cat, idx) => {
      const cs = getCategoryStats(cat, sigs);
      const cardTint = getTranslucentCardStyle(cat.color, idx);
      return `
        <div class="ans-cat-card" style="${cardTint}" onclick="AaoNamazModule.openCategory('${esc(cat.id)}')">
          ${admin ? `
            <div class="ans-cat-admin-row" onclick="event.stopPropagation()">
              <button type="button" class="ans-mini-ico-btn" onclick="AaoNamazModule.openCategoryEditor('${esc(cat.id)}')" title="ترمیم">✎</button>
              <button type="button" class="ans-mini-ico-btn del" onclick="AaoNamazModule.deleteCategory('${esc(cat.id)}')" title="حذف">🗑</button>
            </div>` : ''}
          <div class="ans-cat-ico">${esc(cat.icon || '📘')}</div>
          <div class="ans-cat-title ${uFontCls}">${esc(cat.title)}</div>
          ${cat.en ? `<div class="ans-cat-en">${esc(cat.en)}</div>` : ''}
          <span class="ans-cat-pill ${cs.isComplete ? 'done' : ''}">${toUr(cs.done)} / ${toUr(cs.total)} ${cs.isComplete ? '✓' : ''}</span>
        </div>`;
    }).join('');

    ansScr.innerHTML = `
      <div class="ans-hero">
        ${mihrabHeroSvg()}
        <div class="ans-hero-top">
          <button type="button" class="back-btn ans-hero-btn" onclick="AaoNamazModule.goBack()">&#8594; واپس</button>
          ${admin
            ? `<button type="button" class="ans-hero-btn gold" onclick="AaoNamazModule.openCategoryEditor(null)">+ نیا خانہ</button>`
            : `<button type="button" class="ans-hero-btn gold" onclick="AaoNamazModule.openCertsList()">🏆 سندیں (${toUr(st.doneCats)})</button>`}
        </div>
        <div class="ans-hero-center">
          <div class="ans-hero-title">آؤ نماز سیکھیں</div>
          <div class="ans-hero-en">AAO NAMAAZ SEEKHEN</div>
        </div>
        <div class="ans-hero-prog-box">
          <div class="ans-prog-row">
            <span>مجموعی پیش رفت: ${toUr(st.doneLessons)} / ${toUr(st.totalLessons)} مکمل</span>
            <span>${toUr(pct)}٪</span>
          </div>
          <div class="ans-prog-track"><div class="ans-prog-fill" style="width:${pct}%;"></div></div>
        </div>
      </div>

      <div class="ans-body">
        <!-- کتابچے کے پہلے صفحے والا مقصد کارڈ -->
        <div class="ans-intro-card">
          <div class="ans-intro-head">
            <span class="ans-intro-badge">✦ مقصد اور رہنمائی</span>
            <div style="display:flex; align-items:center; gap:5px;">
              <button type="button" class="ans-mini-ico-btn" style="width:auto; padding:2px 9px; font-weight:800;" onclick="AaoNamazModule.openFontPicker()">Aa فونٹ</button>
              ${admin ? `<button type="button" class="ans-mini-ico-btn" style="width:auto; padding:2px 9px; font-weight:800;" onclick="AaoNamazModule.openIntroEditor()">✎ ترمیم</button>` : ''}
            </div>
          </div>
          <div class="ans-intro-ayah ${aFontCls}">${esc(cur.introAyah)}</div>
          <div class="ans-intro-tr ${uFontCls}">${esc(cur.introAyahTr)}</div>
          <div class="ans-intro-text ${uFontCls}">${esc(cur.introPurpose)}</div>
        </div>

        <!-- ایک قطار میں ۳ شفاف رنگین ڈبے -->
        <div class="ans-cat-grid">${catsHtml}</div>

        <!-- آخری خوبصورت «میری سندیں» کارڈ -->
        <div class="ans-cert-banner" onclick="AaoNamazModule.openCertsList()">
          <div class="ans-cert-banner-left">
            <div class="ans-cert-ico">🏆</div>
            <div>
              <div class="ans-cert-b-title">میری سندیں (تکمیلی اسناد)</div>
              <div class="ans-cert-b-sub">مکمل ہونے والے ہر خانے کی الگ سند دیکھیں، PDF بنائیں یا پرنٹ کریں</div>
            </div>
          </div>
          <span class="ans-cert-b-pill">${toUr(st.doneCats)} / ${toUr(st.totalCats)}</span>
        </div>

        ${admin ? `
          <div class="ans-admin-bar">
            <button type="button" class="ans-dashed-btn" onclick="AaoNamazModule.openCategoryEditor(null)">+ نیا خانہ شامل کریں</button>
            <button type="button" class="ans-dashed-btn" onclick="AaoNamazModule.openAdminCertTemplates()">📜 سندوں کے مضامین</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* ---- 2. کسی خانے کے اندرونی اسباق کی فہرست + دستخط و واضح نام ---- */
  function renderCategoryView(cur, sigs, admin) {
    const cat = (cur.categories || []).find(c => c.id === navState.catId);
    if (!cat) { navState.view = 'home'; renderAnsHome(cur, sigs, admin); return; }
    const cs = getCategoryStats(cat, sigs);

    const rowsHtml = (cat.lessons || []).map((ls, idx) => {
      const s = sigs[ls.id];
      const isSigned = !!(s && (s.sigData || s.teacherName));
      return `
        <div class="ans-lesson-row ${isSigned ? 'signed' : ''}" onclick="AaoNamazModule.openLesson('${esc(cat.id)}','${esc(ls.id)}')">
          <div class="ans-lesson-right">
            <div class="ans-num-badge">${toUr(idx + 1)}</div>
            <div style="min-width:0; flex:1;">
              <div class="ans-lesson-ur">${esc(ls.ur)}</div>
              ${ls.en ? `<div class="ans-lesson-en">${esc(ls.en)}</div>` : ''}
              ${admin ? `
                <div style="display:flex; gap:5px; margin-top:4px;" onclick="event.stopPropagation()">
                  <button type="button" class="ans-mini-ico-btn" style="width:auto; padding:1px 8px;" onclick="AaoNamazModule.openLessonEditor('${esc(cat.id)}','${esc(ls.id)}')">✎ ترمیم</button>
                  <button type="button" class="ans-mini-ico-btn del" style="width:auto; padding:1px 8px;" onclick="AaoNamazModule.deleteLesson('${esc(cat.id)}','${esc(ls.id)}')">🗑</button>
                </div>` : ''}
            </div>
          </div>

          <div class="ans-sig-col" onclick="event.stopPropagation(); AaoNamazModule.openLesson('${esc(cat.id)}','${esc(ls.id)}', true)">
            ${isSigned ? `
              <div class="ans-sig-stamp">
                ${s.sigData ? `<img src="${s.sigData}" alt="دستخط" />` : `<span style="font-size:11px; color:#0F5132; font-weight:800;">✓ مصدقہ</span>`}
              </div>
              <div class="ans-sig-teacher">✓ ${esc(s.teacherName || 'معلمِ محترم')}</div>
            ` : `
              <button type="button" class="ans-sign-btn">✎ دستخطِ معلم</button>
            `}
          </div>
        </div>`;
    }).join('');

    ansScr.innerHTML = `
      <div class="ans-hero">
        ${mihrabHeroSvg()}
        <div class="ans-hero-top">
          <button type="button" class="back-btn ans-hero-btn" onclick="AaoNamazModule.goBack()">&#8594; واپس</button>
          ${admin
            ? `<button type="button" class="ans-hero-btn gold" onclick="AaoNamazModule.openLessonEditor('${esc(cat.id)}', null)">+ نیا سبق</button>`
            : (cs.isComplete ? `<button type="button" class="ans-hero-btn gold" onclick="AaoNamazModule.openSingleCert('${esc(cat.id)}')">🏆 سند دیکھیں</button>` : `<span class="ans-hero-btn" style="cursor:default;">${toUr(cs.done)} / ${toUr(cs.total)}</span>`)}
        </div>
        <div class="ans-hero-center">
          <div class="ans-hero-title">${esc(cat.title)}</div>
          <div class="ans-hero-en">${esc(cat.sub || cat.en || '')}</div>
        </div>
      </div>

      <div class="ans-body">
        ${cs.isComplete ? `
          <div class="ans-cert-banner" style="padding:11px 14px;" onclick="AaoNamazModule.openSingleCert('${esc(cat.id)}')">
            <div class="ans-cert-banner-left">
              <div class="ans-cert-ico" style="width:38px; height:38px; font-size:19px;">🏆</div>
              <div>
                <div class="ans-cert-b-title" style="font-size:14px;">ماشاء اللہ! یہ خانہ مکمل ہو گیا</div>
                <div class="ans-cert-b-sub">سند دیکھنے، پرنٹ یا PDF نکالنے کے لیے یہاں کلک کریں</div>
              </div>
            </div>
            <span class="ans-cert-b-pill">سند کھولیں</span>
          </div>
        ` : ''}

        <div class="ans-lesson-list">${rowsHtml || '<div style="text-align:center; padding:18px; color:#63766B;">ابھی کوئی سبق شامل نہیں ہے۔</div>'}</div>

        ${admin ? `
          <button type="button" class="ans-dashed-btn" onclick="AaoNamazModule.openLessonEditor('${esc(cat.id)}', null)">+ نیا سبق شامل کریں</button>
        ` : ''}
      </div>
    `;
  }

  /* ---- 3. سبق کی تفصیل + انگلی سے دستخط پیڈ + واضح نام ---- */
  let sigPadCtx = null;
  let sigPadDrawing = false;
  let sigPadHasInk = false;

  function initSignatureCanvas(existingDataUrl) {
    const canvas = document.getElementById('ans-sig-canvas');
    const hint = document.getElementById('ans-canvas-hint');
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(260, Math.floor((rect.width || 320) * dpr));
    canvas.height = Math.max(130, Math.floor((rect.height || 150) * dpr));

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#112B4E';
    sigPadCtx = ctx;
    sigPadHasInk = false;

    if (existingDataUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, rect.width || 320, rect.height || 150);
        sigPadHasInk = true;
        if (hint) hint.style.display = 'none';
      };
      img.src = existingDataUrl;
    }

    function getPos(ev) {
      const r = canvas.getBoundingClientRect();
      const pt = ev.touches && ev.touches[0] ? ev.touches[0] : ev;
      return { x: pt.clientX - r.left, y: pt.clientY - r.top };
    }
    function startDraw(ev) {
      ev.preventDefault();
      sigPadDrawing = true;
      sigPadHasInk = true;
      if (hint) hint.style.display = 'none';
      const p = getPos(ev);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }
    function moveDraw(ev) {
      if (!sigPadDrawing) return;
      ev.preventDefault();
      const p = getPos(ev);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
    function endDraw() {
      sigPadDrawing = false;
    }

    canvas.onmousedown = startDraw;
    canvas.onmousemove = moveDraw;
    window.addEventListener('mouseup', endDraw);
    canvas.ontouchstart = startDraw;
    canvas.ontouchmove = moveDraw;
    canvas.ontouchend = endDraw;
  }

  let ansScriptMode = localStorage.getItem('muhasaba_ans_script_v1') || 'ur';
  let ansFontScale = Number(localStorage.getItem('muhasaba_ans_fscale_v1') || '100') || 100;

  function renderLessonView(cur, sigs, admin) {
    const cat = (cur.categories || []).find(c => c.id === navState.catId);
    const ls = cat ? (cat.lessons || []).find(l => l.id === navState.lessonId) : null;
    if (!cat || !ls) { navState.view = 'category'; renderCategoryView(cur, sigs, admin); return; }

    const existingSig = sigs[ls.id] || null;
    const defaultTeacher = (existingSig && existingSig.teacherName) || localStorage.getItem(KEY_ANS_LAST_TEACHER) || '';
    const isRoman = ansScriptMode === 'rm' && !!(ls.descRm && ls.descRm.trim());
    const activeBodyText = isRoman ? ls.descRm : (ls.descUr || ls.descRm || '');
    const bodyFontPx = (14.5 * (ansFontScale / 100)).toFixed(1);
    const arFontPx = (23 * (ansFontScale / 100)).toFixed(1);

    ansScr.innerHTML = `
      <div class="ans-hero">
        ${mihrabHeroSvg()}
        <div class="ans-hero-top">
          <button type="button" class="back-btn ans-hero-btn" onclick="AaoNamazModule.goBack()">&#8594; واپس</button>
          ${admin ? `<button type="button" class="ans-hero-btn gold" onclick="AaoNamazModule.openLessonEditor('${esc(cat.id)}','${esc(ls.id)}')">✎ ترمیم</button>` : `<span class="ans-hero-btn" style="cursor:default;">${esc(cat.title)}</span>`}
        </div>
        <div class="ans-hero-center">
          <div class="ans-hero-title">${esc(ls.ur)}</div>
        </div>
      </div>

      <div class="ans-body">
        <div class="ans-toolbar-strip">
          <div class="ans-seg-mini">
            <button type="button" class="${!isRoman ? 'active' : ''}" onclick="AaoNamazModule.setScriptMode('ur')">اردو</button>
            <button type="button" class="${isRoman ? 'active' : ''}" onclick="AaoNamazModule.setScriptMode('rm')">رومن اردو</button>
          </div>
          <div style="display:flex; align-items:center; gap:5px;">
            <button type="button" class="ans-mini-ico-btn" style="width:auto; padding:2px 9px; font-weight:800;" onclick="AaoNamazModule.openFontPicker()">Aa فونٹ</button>
            <button type="button" class="ans-mini-ico-btn" style="width:auto; padding:2px 8px; font-weight:800;" onclick="AaoNamazModule.adjustFontScale(-10)">A−</button>
            <span style="font-size:11px; font-weight:800; color:#0F5132;">${toUr(ansFontScale)}٪</span>
            <button type="button" class="ans-mini-ico-btn" style="width:auto; padding:2px 8px; font-weight:800;" onclick="AaoNamazModule.adjustFontScale(10)">A+</button>
          </div>
        </div>

        <div class="ans-detail-card">
          ${ls.ar ? `<div class="ans-arabic-box ${getArabicFontClass()}" style="font-size:${arFontPx}px;">${esc(ls.ar)}</div>` : ''}
          ${activeBodyText ? `
            <div>
              <div class="ans-ur-text ${!isRoman ? getUrduFontClass() : ''}" style="font-size:${bodyFontPx}px; ${isRoman ? 'direction:ltr; text-align:left; font-family:system-ui,sans-serif; font-weight:600; color:#09150E;' : ''}">${esc(activeBodyText)}</div>
            </div>` : ''}
        </div>

        <!-- دستخطِ معلم اور واضح نام کا خانہ -->
        <div id="ans-sig-pad-section" class="ans-sig-pad-card">
          <div style="text-align:center;">
            <div style="font-size:16px; font-weight:800; color:#0F5132;">✎ دستخطِ معلم اور تصدیق</div>
            <div style="font-size:11.5px; color:#5A6E63; margin-top:2px;">سبق سنانے کے بعد استاذ / مفتی صاحب کا واضح نام لکھ کر انگلی سے دستخط کروائیں</div>
          </div>

          <div>
            <label class="cal-field-lbl" for="ans-teacher-name-inp">استاذ / مفتی صاحب کا واضح نام (دستخط کے نیچے صاف لکھا آئے گا)</label>
            <input id="ans-teacher-name-inp" class="cal-inp" type="text" maxlength="60" placeholder="مثلاً: مفتی عبد الرحمٰن صاحب" value="${esc(defaultTeacher)}" />
          </div>

          <div>
            <div class="cal-field-lbl">انگلی سے دستخط کریں</div>
            <div class="ans-canvas-wrap">
              <button type="button" class="ans-canvas-clear" onclick="AaoNamazModule.clearSignaturePad()">↺ صاف کریں</button>
              <div id="ans-canvas-hint" class="ans-canvas-hint">یہاں انگلی سے دستخط کریں</div>
              <canvas id="ans-sig-canvas"></canvas>
            </div>
          </div>

          ${existingSig ? `
            <div style="font-size:11.5px; color:#0F5132; background:#E9F6EE; border:1px solid #C2E1CF; border-radius:10px; padding:7px 10px; text-align:center; font-weight:700;">
              ✓ محفوظ شدہ تصدیق: ${esc(existingSig.teacherName || 'معلم')} • ${esc(existingSig.hijriDate || existingSig.gregDate || '')}
            </div>` : ''}

          <div class="cal-modal-foot">
            <button type="button" class="btn-primary" style="flex:1.25;" onclick="AaoNamazModule.saveLessonSignature('${esc(cat.id)}','${esc(ls.id)}')">✎ دستخط محفوظ کریں</button>
            ${existingSig ? `<button type="button" class="cal-danger-btn" onclick="AaoNamazModule.removeLessonSignature('${esc(cat.id)}','${esc(ls.id)}')">حذف</button>` : ''}
          </div>
        </div>
      </div>
    `;

    setTimeout(() => initSignatureCanvas(existingSig ? existingSig.sigData : null), 40);
  }

  /* ---- 4. «میری سندیں» کا خانہ (ہر مکمل ڈبے کی الگ سند) ---- */
  function renderCertsListView(cur, sigs, admin) {
    const ov = getOverallStats(cur, sigs);
    const itemsHtml = (cur.categories || []).map(cat => {
      const cs = getCategoryStats(cat, sigs);
      if (cs.isComplete) {
        const ls = cs.latestSig || {};
        return `
          <div class="ans-cert-item">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <div>
                <div style="font-size:15px; font-weight:800; color:#0F5132;">🏆 سندِ تکمیل: ${esc(cat.title)}</div>
                <div style="font-size:11.5px; color:#5A6E63; margin-top:2px;">تمام ${toUr(cs.total)} اسباق معلم کی تصدیق سے مکمل ✓</div>
              </div>
              <span class="ans-cat-pill done">مکمل ✓</span>
            </div>

            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; background:#FAF6EA; border:1px solid #E3D1A0; border-radius:12px; padding:8px 10px;">
              <div>
                <div style="font-size:12px; font-weight:800; color:#162820;">مصدقہ: ${esc(ls.teacherName || 'معلمِ محترم')}</div>
                <div style="font-size:11px; color:#63766B;">تاریخ: ${esc(ls.hijriDate || ls.gregDate || getCurrentHijriStamp().hijri)}</div>
              </div>
              ${ls.sigData ? `<img src="${ls.sigData}" style="max-width:95px; max-height:36px; object-fit:contain;" alt="دستخط" />` : ''}
            </div>

            <div class="ans-cert-actions">
              <button type="button" class="ans-act-btn primary" onclick="AaoNamazModule.openSingleCert('${esc(cat.id)}')">👁 سند دیکھیں</button>
              <button type="button" class="ans-act-btn gold" onclick="AaoNamazModule.exportCertPdf('${esc(cat.id)}')">📄 PDF / پرنٹ</button>
              <button type="button" class="ans-act-btn" onclick="AaoNamazModule.copyOrShareCert('${esc(cat.id)}')">📋 کاپی / شیئر</button>
            </div>
          </div>`;
      }
      const pct = cs.total > 0 ? Math.round((cs.done / cs.total) * 100) : 0;
      return `
        <div class="ans-cert-item locked" onclick="AaoNamazModule.openCategory('${esc(cat.id)}')" style="cursor:pointer;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <div>
              <div style="font-size:14px; font-weight:800; color:#3D5448;">🔒 ${esc(cat.title)}</div>
              <div style="font-size:11.5px; color:#677A70; margin-top:2px;">پیش رفت: ${toUr(cs.done)} / ${toUr(cs.total)} مکمل — بقیہ اسباق پر دستخط کے بعد سند جاری ہوگی</div>
            </div>
            <span class="ans-cat-pill">جاری ہے</span>
          </div>
          <div class="ans-prog-track"><div class="ans-prog-fill" style="width:${pct}%;"></div></div>
        </div>`;
    }).join('');

    ansScr.innerHTML = `
      <div class="ans-hero">
        ${mihrabHeroSvg()}
        <div class="ans-hero-top">
          <button type="button" class="back-btn ans-hero-btn" onclick="AaoNamazModule.goBack()">&#8594; واپس</button>
          ${admin
            ? `<button type="button" class="ans-hero-btn gold" onclick="AaoNamazModule.openAdminCertTemplates()">✎ سند مضامین</button>`
            : `<span class="ans-hero-btn gold" style="cursor:default;">${toUr(ov.doneCats)} / ${toUr(ov.totalCats)} مکمل</span>`}
        </div>
        <div class="ans-hero-center">
          <div class="ans-hero-title">میری سندیں</div>
          <div class="ans-hero-en">آؤ نماز سیکھیں • تکمیلی اسناد</div>
        </div>
      </div>
      <div class="ans-body">${itemsHtml}</div>
    `;
  }

  /* ---- 5. مکمل آراستہ «سندِ تکمیل» ویو ---- */
  function renderSingleCertView(cur, sigs, admin) {
    const cat = (cur.categories || []).find(c => c.id === navState.catId);
    if (!cat) { navState.view = 'certs'; renderCertsListView(cur, sigs, admin); return; }
    const cs = getCategoryStats(cat, sigs);
    const ls = cs.latestSig || {};
    const wording = buildCertificateWording(cat, cs);
    const dateStamp = ls.hijriDate || getCurrentHijriStamp().hijri;
    const gregStamp = ls.gregDate || getCurrentHijriStamp().greg;

    ansScr.innerHTML = `
      <div class="ans-hero" style="padding-bottom:16px;">
        ${mihrabHeroSvg()}
        <div class="ans-hero-top" style="margin-bottom:4px;">
          <button type="button" class="back-btn ans-hero-btn" onclick="AaoNamazModule.goBack()">&#8594; واپس</button>
          <div style="font-size:17px; font-weight:800; color:#FDF5DF;">سندِ تکمیل</div>
          ${admin ? `<button type="button" class="ans-hero-btn gold" onclick="AaoNamazModule.openCertWordingEditor('${esc(cat.id)}')">✎ مضمون</button>` : `<div style="width:62px;"></div>`}
        </div>
      </div>

      <div class="ans-body">
        <div id="ans-printable-cert" class="ans-official-cert">
          <div class="ans-cert-inner-frame">
            <div class="ans-cert-emblem">☪</div>
            <div class="ans-cert-org">محاسبۂ زندگی • آؤ نماز سیکھیں</div>
            <div class="ans-cert-big-title">سندِ تکمیل</div>
            <div class="ans-cert-ribbon">${esc(cat.title)}</div>
            <div class="ans-cert-body-txt">${esc(wording)}</div>

            <div class="ans-cert-foot">
              <div class="ans-cert-date-col">
                <strong>تاریخِ تکمیل:</strong><br>
                ${esc(dateStamp)}<br>
                <span style="font-size:11px; opacity:0.8;">${esc(gregStamp)}</span>
              </div>
              <div class="ans-cert-sig-col">
                ${ls.sigData ? `<img class="ans-cert-sig-img" src="${ls.sigData}" alt="دستخط" />` : `<div style="height:36px;"></div>`}
                <div class="ans-cert-sig-line"></div>
                <div class="ans-cert-sig-name">دستخطِ معلم: ${esc(ls.teacherName || 'معلمِ محترم')}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="ans-cert-actions">
          <button type="button" class="ans-act-btn primary" onclick="AaoNamazModule.exportCertPdf('${esc(cat.id)}')">📄 PDF / پرنٹ</button>
          <button type="button" class="ans-act-btn gold" onclick="AaoNamazModule.downloadCertPng('${esc(cat.id)}')">🖼 تصویر محفوظ</button>
          <button type="button" class="ans-act-btn" onclick="AaoNamazModule.copyOrShareCert('${esc(cat.id)}')">📋 کاپی / شیئر</button>
        </div>
      </div>
    `;
  }

  /* ---- 6. صرف ایڈمن کے لیے: «سندوں کے مضامین» کا پورا پینل ---- */
  function renderAdminCertTemplatesView(cur) {
    if (!isAdminActive()) {
      notify('یہ اختیار صرف ایڈمن کے پاس ہے۔');
      navState.view = 'home';
      renderView();
      return;
    }

    const listHtml = (cur.categories || []).map(cat => `
      <div class="ans-cert-item">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <div style="font-size:14.5px; font-weight:800; color:#0F5132;">${esc(cat.icon || '📜')} ${esc(cat.title)}</div>
          <div style="display:flex; gap:5px;">
            <button type="button" class="ans-mini-ico-btn" style="width:auto; padding:3px 9px; font-weight:700;" onclick="AaoNamazModule.openCertWordingEditor('${esc(cat.id)}')">✎ ترمیم / تبدیل</button>
            <button type="button" class="ans-mini-ico-btn del" style="width:auto; padding:3px 9px; font-weight:700;" onclick="AaoNamazModule.resetCertWording('${esc(cat.id)}')" title="مضمون حذف/بحال">🗑</button>
          </div>
        </div>
        <div style="font-size:12.5px; color:#2C4035; line-height:1.8; background:#FAF8F2; border:1px solid #E5DEC8; border-radius:11px; padding:9px 11px;">
          ${esc(cat.certWording || 'ابھی کوئی خاص مضمون درج نہیں (عام مضمون خود لگے گا)۔')}
        </div>
      </div>
    `).join('');

    ansScr.innerHTML = `
      <div class="ans-hero">
        ${mihrabHeroSvg()}
        <div class="ans-hero-top">
          <button type="button" class="back-btn ans-hero-btn" onclick="AaoNamazModule.goBack()">&#8594; واپس</button>
          <span class="ans-hero-btn gold" style="cursor:default;">ایڈمن پینل</span>
        </div>
        <div class="ans-hero-center">
          <div class="ans-hero-title">سندوں کے مضامین</div>
          <div class="ans-hero-en">ہر خانے کی سند کا الگ مضمون متعین، تبدیل یا حذف کریں</div>
        </div>
      </div>

      <div class="ans-body">
        <div class="ans-intro-card" style="padding:10px 12px;">
          <div style="font-size:12px; color:#1E3228; line-height:1.7;">
            💡 <strong>رہنمائی:</strong> مضمون میں جہاں آپ <strong dir="ltr">{NAME}</strong> لکھیں گے وہاں صارف کا اپنا نام خود بخود لگ جائے گا، اور <strong dir="ltr">{COUNT}</strong> کی جگہ اس خانے کے کل اسباق کی تعداد آ جائے گی۔
          </div>
        </div>
        ${listHtml}
      </div>
    `;
  }

  /* ========= سند کو PNG تصویر یا پرنٹ / PDF میں باہر نکالنا ========= */
  function drawCertificateToCanvas(cat, stats, callback) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1600;
    const ctx = canvas.getContext('2d');

    // کریم پس منظر
    const bg = ctx.createLinearGradient(0, 0, 0, 1600);
    bg.addColorStop(0, '#FFFDF7');
    bg.addColorStop(1, '#F8F0DC');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 1600);

    // بیرونی سبز اور اندرونی سنہری حاشیہ
    ctx.strokeStyle = '#0F5132';
    ctx.lineWidth = 16;
    ctx.strokeRect(48, 48, 1104, 1504);
    ctx.strokeStyle = '#C59326';
    ctx.lineWidth = 5;
    ctx.strokeRect(78, 78, 1044, 1444);

    // عنوان و ربن
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0F5132';
    ctx.font = 'bold 34px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText('محاسبۂ زندگی  •  آؤ نماز سیکھیں', 600, 185);

    ctx.font = 'bold 78px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText('سندِ تکمیل', 600, 315);

    // سنہری ربن
    ctx.fillStyle = '#DFC682';
    ctx.fillRect(290, 370, 620, 74);
    ctx.strokeStyle = '#B8933A';
    ctx.lineWidth = 3;
    ctx.strokeRect(290, 370, 620, 74);
    ctx.fillStyle = '#142F21';
    ctx.font = 'bold 36px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText(cat.title, 600, 420);

    // سند کا مضمون (متعدد سطروں میں صاف تقسیم)
    const wording = buildCertificateWording(cat, stats);
    ctx.fillStyle = '#162820';
    ctx.font = '600 40px "IBM Plex Sans Arabic", sans-serif';
    const words = wording.split(' ');
    let line = '', y = 590;
    const maxW = 920;
    for (let i = 0; i < words.length; i++) {
      const test = line ? (line + ' ' + words[i]) : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, 600, y);
        line = words[i];
        y += 78;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 600, y);

    // نچلی سطر: تاریخ اور معلم کے دستخط + واضح نام
    const ls = stats.latestSig || {};
    const dateStamp = ls.hijriDate || getCurrentHijriStamp().hijri;
    const gregStamp = ls.gregDate || getCurrentHijriStamp().greg;

    ctx.strokeStyle = '#D3BC82';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(130, 1170);
    ctx.lineTo(1070, 1170);
    ctx.stroke();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#0F5132';
    ctx.font = 'bold 30px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText('تاریخِ تکمیل:', 1050, 1265);
    ctx.fillStyle = '#2B4035';
    ctx.font = '600 28px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText(dateStamp, 1050, 1320);
    ctx.fillText(gregStamp, 1050, 1365);

    ctx.textAlign = 'center';
    ctx.strokeStyle = '#B8933A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(160, 1345);
    ctx.lineTo(520, 1345);
    ctx.stroke();

    ctx.fillStyle = '#0F5132';
    ctx.font = 'bold 30px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText('دستخطِ معلم: ' + (ls.teacherName || 'معلمِ محترم'), 340, 1395);

    const finalize = () => callback(canvas.toDataURL('image/png'));
    if (ls.sigData) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 200, 1210, 280, 125);
        finalize();
      };
      img.onerror = finalize;
      img.src = ls.sigData;
    } else {
      finalize();
    }
  }

  function hideOtherScreensForAns() {
    document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
      if (!el.id || el.id === 'aao-namaz-screen' || el.id === 'lock-screen') return;
      el.classList.add('hidden');
    });
  }

  /* ========= عوامی ماڈیول API ========= */
  window.AaoNamazModule = {
    open() {
      navState = { view: 'home', catId: null, lessonId: null };
      hideOtherScreensForAns();
      ansScr.classList.remove('hidden');
      renderView();
      window.scrollTo(0, 0);
    },
    hide() {
      ansScr.classList.add('hidden');
      this.closeModal();
    },
    closeModal() {
      ansModal.classList.add('hidden');
    },
    goBack() {
      if (!ansModal.classList.contains('hidden')) {
        this.closeModal();
        return;
      }
      if (navState.view === 'lesson') {
        const savedScroll = Number(navState.catScrollY || 0);
        navState.view = 'category';
        navState.lessonId = null;
        renderView();
        setTimeout(() => window.scrollTo(0, savedScroll), 20);
        return;
      }
      if (navState.view === 'cert_view') {
        navState.view = 'certs';
        renderView();
        window.scrollTo(0, 0);
        return;
      }
      if (navState.view === 'category' || navState.view === 'certs' || navState.view === 'admin_certs') {
        navState.view = 'home';
        navState.catId = null;
        renderView();
        window.scrollTo(0, 0);
        return;
      }
      ansScr.classList.add('hidden');
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
      renderHomeAnsCard();
    },
    openCategory(catId) {
      const savedScroll = Number(navState.catScrollY || 0);
      navState = { view: 'category', catId, lessonId: null, catScrollY: savedScroll };
      renderView();
      setTimeout(() => window.scrollTo(0, savedScroll), 20);
      window.scrollTo(0, 0);
    },
    openLesson(catId, lessonId, scrollToSig) {
      const curScrollY = window.scrollY || window.pageYOffset || 0;
      navState = { view: 'lesson', catId, lessonId, catScrollY: curScrollY };
      renderView();
      if (scrollToSig) {
        setTimeout(() => {
          const el = document.getElementById('ans-sig-pad-section');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      } else {
        window.scrollTo(0, 0);
      }
    },
    openCertsList() {
      navState = { view: 'certs', catId: null, lessonId: null };
      renderView();
      window.scrollTo(0, 0);
    },
    openSingleCert(catId) {
      navState = { view: 'cert_view', catId, lessonId: null };
      renderView();
      window.scrollTo(0, 0);
    },
    openAdminCertTemplates() {
      if (!isAdminActive()) { notify('یہ اختیار صرف ایڈمن کے پاس ہے۔'); return; }
      navState = { view: 'admin_certs', catId: null, lessonId: null };
      renderView();
      window.scrollTo(0, 0);
    },

    /* ---- دستخط پیڈ ایکشنز ---- */
    setScriptMode(mode) {
      ansScriptMode = (mode === 'rm') ? 'rm' : 'ur';
      localStorage.setItem('muhasaba_ans_script_v1', ansScriptMode);
      renderView();
    },
    adjustFontScale(delta) {
      ansFontScale = Math.max(80, Math.min(140, ansFontScale + delta));
      localStorage.setItem('muhasaba_ans_fscale_v1', String(ansFontScale));
      renderView();
    },
    openFontPicker() {
      const uFonts = [
        { id: 'nastaliq', name: 'جمیل نوری نستعلیق (خوبصورت اردو خط)', sample: 'نماز دین کا ستون ہے' },
        { id: 'naskh', name: 'نوٹو نسخ اردو (واضح اور صاف خط)', sample: 'نماز دین کا ستون ہے' },
        { id: 'amiri', name: 'امیری خط (روایتی علمی انداز)', sample: 'نماز دین کا ستون ہے' }
      ];
      const aFonts = [
        { id: 'qalam', name: 'المجید قرآنی خط (مصحفِ پاک)', sample: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ' },
        { id: 'amiri', name: 'امیری عربی خط (واضح اعراب)', sample: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ' },
        { id: 'naskh', name: 'نوٹو نسخ عربی', sample: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ' }
      ];
      document.getElementById('ans-modal-box').innerHTML = `
        <div class="cal-modal-head">
          <span class="cal-modal-title">Aa اردو اور عربی فونٹ منتخب کریں</span>
          <button type="button" class="cal-modal-close" onclick="AaoNamazModule.closeModal()">&times;</button>
        </div>
        <div class="awq-set-section">
          <div class="awq-set-title">اردو فونٹ (Urdu Font)</div>
          ${uFonts.map(f => `
            <div class="awq-method-opt ${ansUrduFont === f.id ? 'active' : ''}" onclick="AaoNamazModule.setUrduFont('${f.id}')">
              <div>
                <div style="font-size:12.5px;">${f.name}</div>
                <div class="ans-font-${f.id}" style="font-size:15px; color:#09150E; margin-top:2px;">${f.sample}</div>
              </div>
              <span>${ansUrduFont === f.id ? '✓' : ''}</span>
            </div>
          `).join('')}
        </div>
        <div class="awq-set-section">
          <div class="awq-set-title">عربی فونٹ (Arabic Quranic Font)</div>
          ${aFonts.map(f => `
            <div class="awq-method-opt ${ansArabicFont === f.id ? 'active' : ''}" onclick="AaoNamazModule.setArabicFont('${f.id}')">
              <div>
                <div style="font-size:12.5px;">${f.name}</div>
                <div class="ans-ar-${f.id}" style="font-size:17px; color:#071D12; margin-top:2px;">${f.sample}</div>
              </div>
              <span>${ansArabicFont === f.id ? '✓' : ''}</span>
            </div>
          `).join('')}
        </div>
        <button type="button" class="btn-primary" onclick="AaoNamazModule.closeModal()">محفوظ کریں اور بند کریں</button>
      `;
      ansModal.classList.remove('hidden');
    },
    setUrduFont(fId) {
      ansUrduFont = fId;
      localStorage.setItem('muhasaba_ans_ufont_v1', fId);
      renderView();
      this.openFontPicker();
    },
    setArabicFont(fId) {
      ansArabicFont = fId;
      localStorage.setItem('muhasaba_ans_afont_v1', fId);
      renderView();
      this.openFontPicker();
    },
    clearSignaturePad() {
      const canvas = document.getElementById('ans-sig-canvas');
      const hint = document.getElementById('ans-canvas-hint');
      if (canvas && sigPadCtx) {
        sigPadCtx.clearRect(0, 0, canvas.width, canvas.height);
        sigPadHasInk = false;
        if (hint) hint.style.display = 'flex';
      }
    },
    saveLessonSignature(catId, lessonId) {
      const nameInp = document.getElementById('ans-teacher-name-inp');
      const teacherName = nameInp ? nameInp.value.trim() : '';
      if (!teacherName) {
        notify('براہِ کرم استاذ / مفتی صاحب کا واضح نام درج کریں۔');
        if (nameInp) nameInp.focus();
        return;
      }
      if (!sigPadHasInk) {
        notify('براہِ کرم خانے میں انگلی سے دستخط کریں۔');
        return;
      }
      const canvas = document.getElementById('ans-sig-canvas');
      const sigData = canvas ? canvas.toDataURL('image/png') : '';
      localStorage.setItem(KEY_ANS_LAST_TEACHER, teacherName);

      const cur = loadCurriculum();
      const cat = (cur.categories || []).find(c => c.id === catId);
      const sigs = loadSignatures();
      const wasComplete = cat ? getCategoryStats(cat, sigs).isComplete : false;
      const stamp = getCurrentHijriStamp();

      sigs[lessonId] = {
        teacherName,
        sigData,
        hijriDate: stamp.hijri,
        gregDate: stamp.greg,
        signedAt: Date.now()
      };
      saveSignatures(sigs);

      const nowComplete = cat ? getCategoryStats(cat, sigs).isComplete : false;
      if (nowComplete && !wasComplete) {
        notify('ماشاء اللہ! «' + cat.title + '» مکمل ہو گیا — سند «میری سندیں» میں تیار ہے!');
      } else {
        notify('دستخطِ معلم (' + teacherName + ') محفوظ ہو گئے۔');
      }
      navState = { view: 'category', catId, lessonId: null };
      renderView();
    },
    removeLessonSignature(catId, lessonId) {
      if (!confirm('کیا اس سبق کا محفوظ شدہ دستخط ہٹا دیں؟')) return;
      const sigs = loadSignatures();
      delete sigs[lessonId];
      saveSignatures(sigs);
      notify('دستخط ہٹا دیا گیا۔');
      renderView();
    },

    /* ---- سند PDF / پرنٹ / PNG / کاپی و شیئر ---- */
    exportCertPdf(catId) {
      const cur = loadCurriculum();
      const sigs = loadSignatures();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      const cs = getCategoryStats(cat, sigs);
      const ls = cs.latestSig || {};
      const wording = buildCertificateWording(cat, cs);
      const dateStamp = ls.hijriDate || getCurrentHijriStamp().hijri;
      const gregStamp = ls.gregDate || getCurrentHijriStamp().greg;

      const htmlDoc = `<!DOCTYPE html><html lang="ur" dir="rtl"><head><meta charset="UTF-8"><title>سندِ تکمیل - ${esc(cat.title)}</title>
        <style>
          @page { size: A4 portrait; margin: 14mm; }
          body { font-family: 'IBM Plex Sans Arabic', Tahoma, sans-serif; background: #FFFDF7; color: #162820; margin: 0; padding: 20px; display: flex; justify-content: center; }
          .cert { width: 100%; max-width: 720px; border: 6px solid #0F5132; border-radius: 18px; padding: 14px; background: #FFFDF7; }
          .inner { border: 2px solid #C59326; border-radius: 12px; padding: 36px 28px; text-align: center; }
          h1 { font-size: 42px; color: #0F5132; margin: 12px 0; }
          .rib { display: inline-block; padding: 8px 26px; border-radius: 999px; background: #DFC682; color: #163022; font-size: 20px; font-weight: 700; margin-bottom: 24px; }
          .txt { font-size: 22px; line-height: 2.1; margin: 20px 0 40px; }
          .foot { display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px dashed #C59326; padding-top: 18px; }
          .sig img { max-width: 180px; max-height: 70px; display: block; margin: 0 auto 6px; }
          .sig-name { font-weight: 700; color: #0F5132; font-size: 16px; border-top: 1px solid #C59326; padding-top: 6px; }
        </style></head><body>
        <div class="cert"><div class="inner">
          <div style="font-size:18px; color:#0F5132; font-weight:700;">محاسبۂ زندگی • آؤ نماز سیکھیں</div>
          <h1>سندِ تکمیل</h1>
          <div class="rib">${esc(cat.title)}</div>
          <div class="txt">${esc(wording)}</div>
          <div class="foot">
            <div style="text-align:right; font-size:16px;"><strong>تاریخِ تکمیل:</strong><br>${esc(dateStamp)}<br><small>${esc(gregStamp)}</small></div>
            <div class="sig">${ls.sigData ? `<img src="${ls.sigData}" />` : ''}<div class="sig-name">دستخطِ معلم: ${esc(ls.teacherName || 'معلمِ محترم')}</div></div>
          </div>
        </div></div>
        <script>window.onload=function(){setTimeout(function(){window.print();},350);};<\/script>
      </body></html>`;

      const win = window.open('', '_blank');
      if (win) {
        win.document.open();
        win.document.write(htmlDoc);
        win.document.close();
      } else {
        /* Android WebView میں اگر popup بلاک ہو تو براہِ راست PNG سند محفوظ کرائیں */
        this.downloadCertPng(catId);
      }
    },
    downloadCertPng(catId) {
      const cur = loadCurriculum();
      const sigs = loadSignatures();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      const cs = getCategoryStats(cat, sigs);
      drawCertificateToCanvas(cat, cs, (dataUrl) => {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'Sanad-' + cat.id + '.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        notify('سند کی اعلیٰ معیار کی تصویر محفوظ ہو گئی۔');
      });
    },
    async copyOrShareCert(catId) {
      const cur = loadCurriculum();
      const sigs = loadSignatures();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      const cs = getCategoryStats(cat, sigs);
      const ls = cs.latestSig || {};
      const txt =
        '🏆 سندِ تکمیل — محاسبۂ زندگی (آؤ نماز سیکھیں)\n' +
        'خانہ: ' + cat.title + '\n\n' +
        buildCertificateWording(cat, cs) + '\n\n' +
        'تاریخِ تکمیل: ' + (ls.hijriDate || getCurrentHijriStamp().hijri) + '\n' +
        'دستخطِ معلم: ' + (ls.teacherName || 'معلمِ محترم');

      try {
        if (navigator.share) {
          await navigator.share({ title: 'سندِ تکمیل — ' + cat.title, text: txt });
          return;
        }
      } catch (e) {}

      try {
        await navigator.clipboard.writeText(txt);
        notify('سند کا مکمل مضمون کاپی ہو گیا — اب آپ کہیں بھی پیسٹ کر سکتے ہیں۔');
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        notify('سند کا مضمون کاپی ہو گیا۔');
      }
    },

    /* ---- صرف ایڈمن کے ترمیمی موڈلز ---- */
    openIntroEditor() {
      if (!isAdminActive()) return;
      const cur = loadCurriculum();
      document.getElementById('ans-modal-box').innerHTML = `
        <div class="cal-modal-head">
          <span class="cal-modal-title">✎ مقصدِ کتابچہ میں ترمیم (ایڈمن)</span>
          <button type="button" class="cal-modal-close" onclick="AaoNamazModule.closeModal()">&times;</button>
        </div>
        <div>
          <label class="cal-field-lbl">اوپری قرآنی آیت</label>
          <input id="ans-ed-ayah" class="cal-inp" type="text" value="${esc(cur.introAyah)}" />
        </div>
        <div>
          <label class="cal-field-lbl">آیت کا ترجمہ</label>
          <input id="ans-ed-tr" class="cal-inp" type="text" value="${esc(cur.introAyahTr)}" />
        </div>
        <div>
          <label class="cal-field-lbl">مقصد اور رہنمائی کا مضمون</label>
          <textarea id="ans-ed-purp" class="cal-ta">${esc(cur.introPurpose)}</textarea>
        </div>
        <div class="cal-modal-foot">
          <button type="button" class="btn-primary" style="flex:1;" onclick="AaoNamazModule.saveIntroEditor()">محفوظ کریں</button>
          <button type="button" class="btn-outline" style="flex:0.65;" onclick="AaoNamazModule.closeModal()">منسوخ</button>
        </div>`;
      ansModal.classList.remove('hidden');
    },
    saveIntroEditor() {
      if (!isAdminActive()) return;
      const cur = loadCurriculum();
      cur.introAyah = (document.getElementById('ans-ed-ayah').value || '').trim() || cur.introAyah;
      cur.introAyahTr = (document.getElementById('ans-ed-tr').value || '').trim();
      cur.introPurpose = (document.getElementById('ans-ed-purp').value || '').trim();
      saveCurriculum(cur);
      this.closeModal();
      renderView();
      notify('مقصد کارڈ اپ ڈیٹ ہو گیا۔');
    },

    openCategoryEditor(catId) {
      if (!isAdminActive()) return;
      const cur = loadCurriculum();
      const cat = catId ? (cur.categories || []).find(c => c.id === catId) : null;
      document.getElementById('ans-modal-box').innerHTML = `
        <div class="cal-modal-head">
          <span class="cal-modal-title">${cat ? '✎ خانے میں ترمیم' : '+ نیا خانہ شامل کریں'} (ایڈمن)</span>
          <button type="button" class="cal-modal-close" onclick="AaoNamazModule.closeModal()">&times;</button>
        </div>
        <div>
          <label class="cal-field-lbl">خانے کا اردو عنوان</label>
          <input id="ans-cat-ur" class="cal-inp" type="text" placeholder="مثلاً: نمازِ جنازہ، مسنون دعائیں..." value="${esc(cat ? cat.title : '')}" />
        </div>
        <div>
          <label class="cal-field-lbl">رومن / انگریزی نام (اختیاری)</label>
          <input id="ans-cat-en" class="cal-inp" type="text" placeholder="Namaz e Janazah" value="${esc(cat ? cat.en : '')}" />
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
          <div>
            <label class="cal-field-lbl">آئیکن (ایموجی)</label>
            <input id="ans-cat-ico" class="cal-inp" type="text" value="${esc(cat ? cat.icon : '📘')}" />
          </div>
          <div>
            <label class="cal-field-lbl">رنگ (Color)</label>
            <input id="ans-cat-clr" class="cal-inp" type="color" value="${esc(cat ? (cat.color || '#0F5132') : '#0F5132')}" style="height:42px; padding:4px;" />
          </div>
        </div>
        <div>
          <label class="cal-field-lbl">اس خانے کی سند کا مضمون ({NAME} = صارف کا نام، {COUNT} = اسباق)</label>
          <textarea id="ans-cat-cert" class="cal-ta" placeholder="تصدیق کی جاتی ہے کہ محترم {NAME} صاحب نے...">${esc(cat ? cat.certWording : '')}</textarea>
        </div>
        <div class="cal-modal-foot">
          <button type="button" class="btn-primary" style="flex:1;" onclick="AaoNamazModule.saveCategoryEditor('${esc(catId || '')}')">محفوظ کریں</button>
          <button type="button" class="btn-outline" style="flex:0.65;" onclick="AaoNamazModule.closeModal()">منسوخ</button>
        </div>`;
      ansModal.classList.remove('hidden');
    },
    saveCategoryEditor(catId) {
      if (!isAdminActive()) return;
      const title = (document.getElementById('ans-cat-ur').value || '').trim();
      if (!title) { notify('خانے کا عنوان لکھیں۔'); return; }
      const en = (document.getElementById('ans-cat-en').value || '').trim();
      const icon = (document.getElementById('ans-cat-ico').value || '📘').trim();
      const color = (document.getElementById('ans-cat-clr').value || '#0F5132').trim();
      const certWording = (document.getElementById('ans-cat-cert').value || '').trim();

      const cur = loadCurriculum();
      if (catId) {
        const cat = (cur.categories || []).find(c => c.id === catId);
        if (cat) { cat.title = title; cat.en = en; cat.icon = icon; cat.color = color; cat.certWording = certWording; }
      } else {
        cur.categories.push({
          id: 'cat_' + Date.now(),
          title, en, sub: en, icon, color,
          certWording: certWording || ('تصدیق کی جاتی ہے کہ محترم {NAME} صاحب نے «' + title + '» کے تمام {COUNT} اسباق معلم کے سامنے کامیابی سے مکمل کر لیے ہیں۔'),
          lessons: []
        });
      }
      saveCurriculum(cur);
      this.closeModal();
      renderView();
      notify(catId ? 'خانہ اپ ڈیٹ ہو گیا۔' : 'نیا خانہ شامل کر دیا گیا۔');
    },
    deleteCategory(catId) {
      if (!isAdminActive()) return;
      const cur = loadCurriculum();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      if (!confirm('کیا پورا خانہ «' + cat.title + '» حذف کر دیں؟')) return;
      cur.categories = cur.categories.filter(c => c.id !== catId);
      saveCurriculum(cur);
      renderView();
      notify('خانہ حذف کر دیا گیا۔');
    },

    openLessonEditor(catId, lessonId) {
      if (!isAdminActive()) return;
      const cur = loadCurriculum();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      const ls = lessonId ? (cat.lessons || []).find(l => l.id === lessonId) : null;

      document.getElementById('ans-modal-box').innerHTML = `
        <div class="cal-modal-head">
          <span class="cal-modal-title">${ls ? '✎ سبق میں ترمیم' : '+ نیا سبق شامل کریں'} (ایڈمن)</span>
          <button type="button" class="cal-modal-close" onclick="AaoNamazModule.closeModal()">&times;</button>
        </div>
        <div>
          <label class="cal-field-lbl">سبق کا اردو عنوان</label>
          <input id="ans-ls-ur" class="cal-inp" type="text" placeholder="مثلاً: ثنا، رکوع، فرائضِ وضو..." value="${esc(ls ? ls.ur : '')}" />
        </div>
        <div>
          <label class="cal-field-lbl">رومن / انگریزی عنوان (اختیاری)</label>
          <input id="ans-ls-en" class="cal-inp" type="text" placeholder="Sana / Rukoo" value="${esc(ls ? ls.en : '')}" />
        </div>
        <div>
          <label class="cal-field-lbl">عربی عبارت مع اعراب (اختیاری)</label>
          <textarea id="ans-ls-ar" class="cal-ta" style="min-height:76px; font-family:'AlMajeedQuranic','Amiri',serif; font-size:18px;" placeholder="عربی دعا یا سورت یہاں لکھیں...">${esc(ls ? ls.ar : '')}</textarea>
        </div>
        <div>
          <label class="cal-field-lbl">اردو ترجمہ / تفصیل</label>
          <textarea id="ans-ls-du" class="cal-ta" style="min-height:84px;" placeholder="مکمل اردو تفصیل یا ترجمہ...">${esc(ls ? ls.descUr : '')}</textarea>
        </div>
        <div>
          <label class="cal-field-lbl">رومن اردو تفصیل (اختیاری)</label>
          <textarea id="ans-ls-dr" class="cal-ta" style="min-height:70px; direction:ltr;" placeholder="Roman Urdu text...">${esc(ls ? ls.descRm : '')}</textarea>
        </div>
        <div class="cal-modal-foot">
          <button type="button" class="btn-primary" style="flex:1;" onclick="AaoNamazModule.saveLessonEditor('${esc(catId)}','${esc(lessonId || '')}')">محفوظ کریں</button>
          <button type="button" class="btn-outline" style="flex:0.65;" onclick="AaoNamazModule.closeModal()">منسوخ</button>
        </div>`;
      ansModal.classList.remove('hidden');
    },
    saveLessonEditor(catId, lessonId) {
      if (!isAdminActive()) return;
      const ur = (document.getElementById('ans-ls-ur').value || '').trim();
      if (!ur) { notify('سبق کا عنوان لکھیں۔'); return; }
      const en = (document.getElementById('ans-ls-en').value || '').trim();
      const ar = (document.getElementById('ans-ls-ar').value || '').trim();
      const descUr = (document.getElementById('ans-ls-du').value || '').trim();
      const descRm = (document.getElementById('ans-ls-dr').value || '').trim();

      const cur = loadCurriculum();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      if (lessonId) {
        const ls = (cat.lessons || []).find(l => l.id === lessonId);
        if (ls) { ls.ur = ur; ls.en = en; ls.ar = ar; ls.descUr = descUr; ls.descRm = descRm; }
      } else {
        cat.lessons = cat.lessons || [];
        cat.lessons.push({ id: 'ls_' + Date.now(), ur, en, ar, descUr, descRm });
      }
      saveCurriculum(cur);
      this.closeModal();
      renderView();
      notify(lessonId ? 'سبق اپ ڈیٹ ہو گیا۔' : 'نیا سبق شامل کر دیا گیا۔');
    },
    deleteLesson(catId, lessonId) {
      if (!isAdminActive()) return;
      const cur = loadCurriculum();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      if (!confirm('کیا یہ سبق حذف کر دیں؟')) return;
      cat.lessons = (cat.lessons || []).filter(l => l.id !== lessonId);
      saveCurriculum(cur);
      renderView();
      notify('سبق حذف کر دیا گیا۔');
    },

    openCertWordingEditor(catId) {
      if (!isAdminActive()) return;
      const cur = loadCurriculum();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      document.getElementById('ans-modal-box').innerHTML = `
        <div class="cal-modal-head">
          <span class="cal-modal-title">📜 سند کا مضمون: ${esc(cat.title)}</span>
          <button type="button" class="cal-modal-close" onclick="AaoNamazModule.closeModal()">&times;</button>
        </div>
        <div style="font-size:11.5px; color:#52675C; background:#F4F9F6; border:1px solid #DCE8E1; border-radius:10px; padding:8px 10px;">
          صارف کے نام کے لیے <strong dir="ltr">{NAME}</strong> اور کل اسباق کے لیے <strong dir="ltr">{COUNT}</strong> استعمال کریں۔
        </div>
        <textarea id="ans-cw-ta" class="cal-ta" style="min-height:130px;">${esc(cat.certWording || '')}</textarea>
        <div class="cal-modal-foot">
          <button type="button" class="btn-primary" style="flex:1;" onclick="AaoNamazModule.saveCertWording('${esc(catId)}')">محفوظ کریں</button>
          <button type="button" class="btn-outline" style="flex:0.65;" onclick="AaoNamazModule.closeModal()">منسوخ</button>
        </div>`;
      ansModal.classList.remove('hidden');
    },
    saveCertWording(catId) {
      if (!isAdminActive()) return;
      const cur = loadCurriculum();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      cat.certWording = (document.getElementById('ans-cw-ta').value || '').trim();
      saveCurriculum(cur);
      this.closeModal();
      renderView();
      notify('اس خانے کی سند کا مضمون محفوظ ہو گیا۔');
    },
    resetCertWording(catId) {
      if (!isAdminActive()) return;
      if (!confirm('کیا اس خانے کی سند کا خاص مضمون حذف کر کے عام مضمون بحال کر دیں؟')) return;
      const cur = loadCurriculum();
      const cat = (cur.categories || []).find(c => c.id === catId);
      if (!cat) return;
      cat.certWording = '';
      saveCurriculum(cur);
      renderView();
      notify('سند کا مضمون حذف / بحال کر دیا گیا۔');
    }
  };

  /* اینڈرائیڈ سلائیڈ بیک اور لاگ آؤٹ سے ربط */
  const origBack = window.onNativeBackPressed;
  window.onNativeBackPressed = function () {
    const qMod = document.getElementById('awqat-qibla-modal');
    if (qMod && !qMod.classList.contains('hidden') && window.AwqatModule) {
      window.AwqatModule.closeQiblaModal();
      return 'handled';
    }
    if (!ansModal.classList.contains('hidden')) {
      AaoNamazModule.closeModal();
      return 'handled';
    }
    if (!ansScr.classList.contains('hidden')) {
      AaoNamazModule.goBack();
      return 'handled';
    }
    if (typeof origBack === 'function') return origBack();
    return 'exit';
  };

  const origLogoutAns = window.logoutApp;
  window.logoutApp = function () {
    AaoNamazModule.hide();
    if (typeof origLogoutAns === 'function') origLogoutAns();
  };
  const origOpenModAns = window.openModule;
  window.openModule = function (name) {
    if (name && /آؤ\s*نماز\s*سیکھیں|نماز\s*سیکھیں/i.test(name)) {
      AaoNamazModule.open();
      return;
    }
    AaoNamazModule.hide();
    if (typeof origOpenModAns === 'function') origOpenModAns(name);
  };

  function bootPhase1() {
    renderHomeAnsCard();
    startHomeLayoutObserver();
    const homeEl = document.getElementById('home-screen');
    if (homeEl && !homeEl.dataset.p1HomeObs) {
      homeEl.dataset.p1HomeObs = '1';
      new MutationObserver(() => {
        if (!homeEl.classList.contains('hidden')) {
          renderHomeAnsCard();
          organizeHomeCardsLayout();
        }
      }).observe(homeEl, { attributes: true, attributeFilter: ['class'] });
    }
    setTimeout(organizeHomeCardsLayout, 500);
    setTimeout(organizeHomeCardsLayout, 1500);
    setTimeout(pullCurriculumFromFirestore, 1200);
  }

  setTimeout(bootPhase1, 140);
})();

/* === PHASE1_END === */
/* === PHASE2_START === */
/* =====================================================================
   مرحلہ ۲ (مکمل ورژن ۲) — محاسبۂ زندگی:
   1) مکمل فوکس موڈ (بغیر Play Protect بلاک، ایک کلک Usage Access اجازت)
   2) اپنی مرضی کا وقت (گھنٹے/منٹ)، نماز کے ۵ اوقات کے حساب سے خودکار ایپ بندی
      (ہر نماز کے لیے الگ پہلے/بعد منٹ اور الگ ایپس کی تبدیلی)، اور ذاتی شیڈول
   3) فون میں انسٹال تمام ایپس کی سرچ ایبل فہرست سے مزید ایپس شامل کرنا
   4) چاروں ہوم اسکرین ویجٹس کو ایپ کے اندر سے 1 کلک میں ہوم اسکرین پر لگانا
   5) ویجٹ سے نماز ٹیپ کرنے پر بائیو میٹرک/لاک کے بعد تصدیقی پینل (ادا/قضا/جماعت/انفرادی)
   ===================================================================== */
(function () {
  if (window.__MUHASABA_PHASE2_V2_LOADED__) return;
  window.__MUHASABA_PHASE2_V2_LOADED__ = true;

  const KEY_FOCUS = 'muhasaba_focus_mode_v3';
  const KEY_AWQAT_CFG = 'muhasaba_awqat_settings_v1';
  const UR_D = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const toUr = v => String(v).replace(/\d/g, d => UR_D[Number(d)]);
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const notify = m => { if (typeof showToast === 'function') showToast(m); };

  const PRAYERS_META = [
    { key: 'fajr', ur: 'فجر', en: 'Fajr' },
    { key: 'dhuhr', ur: 'ظہر', en: 'Dhuhr' },
    { key: 'asr', ur: 'عصر', en: 'Asr' },
    { key: 'maghrib', ur: 'مغرب', en: 'Maghrib' },
    { key: 'isha', ur: 'عشاء', en: 'Isha' }
  ];

  const DEFAULT_BLOCK_APPS = [
    { pkg: 'com.instagram.android', name: 'Instagram', on: true },
    { pkg: 'com.google.android.youtube', name: 'YouTube', on: true },
    { pkg: 'com.facebook.katana', name: 'Facebook', on: true },
    { pkg: 'com.twitter.android', name: 'X (Twitter)', on: true },
    { pkg: 'com.zhiliaoapp.musically', name: 'TikTok', on: true },
    { pkg: 'com.snapchat.android', name: 'Snapchat', on: true },
    { pkg: 'com.whatsapp', name: 'WhatsApp', on: false }
  ];

  const DEFAULT_PRAYER_RULES = {
    fajr:    { enabled: true,  beforeMin: 10, afterMin: 20, customApps: null },
    dhuhr:   { enabled: true,  beforeMin: 10, afterMin: 20, customApps: null },
    asr:     { enabled: true,  beforeMin: 10, afterMin: 20, customApps: null },
    maghrib: { enabled: true,  beforeMin: 5,  afterMin: 20, customApps: null },
    isha:    { enabled: true,  beforeMin: 10, afterMin: 25, customApps: null }
  };

  /* ========= انداز (CSS) ========= */
  const oldSt = document.getElementById('phase2-focus-widget-styles');
  if (oldSt) oldSt.remove();
  const st = document.createElement('style');
  st.id = 'phase2-focus-widget-styles';
  st.textContent = `
    .home-focus-card {
      background: linear-gradient(135deg, #0D4B2E 0%, #145E3B 100%);
      border: 1.2px solid rgba(230, 201, 122, 0.55);
      border-bottom: 3.5px solid #CBB57F;
      border-radius: 16px;
      padding: 12px 14px;
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      cursor: pointer; box-shadow: 0 5px 16px rgba(12, 62, 38, 0.16);
    }
    .home-focus-card.active-on {
      background: linear-gradient(135deg, #7C2D12 0%, #9A3412 100%);
      border-color: #FCD34D; border-bottom-color: #F59E0B;
    }
    .home-focus-left { display: flex; align-items: center; gap: 11px; min-width: 0; flex: 1; }
    .home-focus-ico {
      width: 40px; height: 40px; border-radius: 12px;
      background: rgba(255,255,255,0.14); color: #F4DE9E;
      border: 1px solid rgba(230,201,122,0.5);
      display: flex; align-items: center; justify-content: center; font-size: 19px; flex-shrink: 0;
    }
    .home-focus-title { font-size: 15px; font-weight: 800; color: #FFFFFF; }
    .home-focus-sub { font-size: 11.5px; color: rgba(255,255,255,0.88); margin-top: 2px; }
    .home-focus-pill {
      background: #E4CA82; color: #163022; font-size: 11.5px; font-weight: 800;
      padding: 5px 11px; border-radius: 999px; white-space: nowrap; flex-shrink: 0;
    }
    #focus-mode-screen {
      flex: 1; display: flex; flex-direction: column;
      min-height: 100vh; padding-bottom: 84px;
      background: var(--bg-page, #F6F4EE);
    }
    body.dark-theme #focus-mode-screen { background: #0E1713 !important; color: #EEF6F1; }
    .fm-tabs {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px;
      padding: 10px 12px 2px;
    }
    .fm-tab-btn {
      padding: 8px 4px; border-radius: 12px; border: 1.2px solid #C8D9CF;
      background: #FFFFFF; color: #13281E; font-family: inherit;
      font-size: 11.5px; font-weight: 800; cursor: pointer; text-align: center;
    }
    .fm-tab-btn.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    body.dark-theme .fm-tab-btn { background: #16261E; border-color: #2B4538; color: #EEF6F1; }
    body.dark-theme .fm-tab-btn.active { background: #1C7C4F; color: #FFFFFF; }
    .fm-body { padding: 12px 13px; display: flex; flex-direction: column; gap: 11px; }
    .fm-card {
      background: #FFFFFF; border: 1.2px solid #D4E4DA; border-radius: 17px;
      padding: 13px; box-shadow: 0 3px 10px rgba(15,55,35,0.06);
      display: flex; flex-direction: column; gap: 9px;
    }
    body.dark-theme .fm-card { background: #16261E; border-color: #2B4538; color: #EEF6F1; }
    .fm-perm-banner {
      background: #FFF9EB; border: 1.3px solid #DFC27A; border-radius: 15px;
      padding: 11px 12px; display: flex; flex-direction: column; gap: 8px;
    }
    body.dark-theme .fm-perm-banner { background: #262217; border-color: #5E4E26; }
    .fm-dur-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
    .fm-dur-btn {
      padding: 8px 4px; border-radius: 11px; border: 1.2px solid #C8D9CF;
      background: #F7FBF9; color: #09150E; font-family: inherit;
      font-size: 12px; font-weight: 800; cursor: pointer; text-align: center;
    }
    .fm-dur-btn.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    body.dark-theme .fm-dur-btn { background: #1C2F26; border-color: #2F4B3E; color: #EEF6F1; }
    .fm-custom-time-row {
      display: grid; grid-template-columns: 1fr 1fr auto; gap: 7px; align-items: end;
      background: #F5FAF7; border: 1px solid #D5E4DC; border-radius: 12px; padding: 9px;
    }
    body.dark-theme .fm-custom-time-row { background: #112019; border-color: #284034; }
    .fm-inp {
      width: 100%; padding: 7px 9px; border-radius: 10px; border: 1.2px solid #C2D5C9;
      background: #FFFFFF; color: #09150E; font-family: inherit; font-size: 13px; font-weight: 700;
      box-sizing: border-box;
    }
    body.dark-theme .fm-inp { background: #16261E; border-color: #2E4A3D; color: #EEF6F1; }
    .fm-app-row {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 9px 11px; border-radius: 12px; border: 1px solid #DCE8E0; background: #FAFDFB;
    }
    body.dark-theme .fm-app-row { background: #112019; border-color: #284034; }
    .fm-toggle-btn {
      padding: 5px 11px; border-radius: 999px; border: 1px solid #C4D6CB;
      background: #FFFFFF; color: #1F352A; font-family: inherit;
      font-size: 11px; font-weight: 800; cursor: pointer; white-space: nowrap;
    }
    .fm-toggle-btn.on { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .fm-mini-btn {
      padding: 5px 9px; border-radius: 9px; border: 1px solid #C9D9CF;
      background: #FFFFFF; color: #0F5132; font-family: inherit;
      font-size: 11px; font-weight: 800; cursor: pointer;
    }
    .fm-mini-btn.del { color: #B91C1C; border-color: #F2C4C4; background: #FFF5F5; }
    .fm-prayer-rule-card {
      border: 1.1px solid #D5E4DB; border-radius: 14px; padding: 10px 11px;
      background: #FAFDFB; display: flex; flex-direction: column; gap: 7px;
    }
    body.dark-theme .fm-prayer-rule-card { background: #112019; border-color: #284034; }
    .fm-widget-card {
      background: linear-gradient(135deg, #0D4B2E 0%, #115736 100%);
      border: 1.4px solid #D4BC7B; border-radius: 16px; padding: 12px 13px;
      color: #FFFFFF; display: flex; align-items: center; justify-content: space-between; gap: 10px;
    }
    .fm-widget-pin-btn {
      padding: 7px 12px; border-radius: 999px; border: none;
      background: #E4CA82; color: #112B1D; font-family: inherit;
      font-size: 11.5px; font-weight: 800; cursor: pointer; white-space: nowrap; flex-shrink: 0;
    }
    .p2-modal-backdrop {
      position: fixed; inset: 0; z-index: 260;
      background: rgba(7, 25, 16, 0.62); backdrop-filter: blur(3px);
      display: flex; align-items: flex-end; justify-content: center; padding: 12px;
    }
    .p2-modal-backdrop.hidden { display: none !important; }
    .p2-modal-sheet {
      width: 100%; max-width: 430px; max-height: 82vh; overflow-y: auto;
      background: #FFFFFF; border: 1.5px solid #CBB57F; border-radius: 22px; padding: 15px;
      box-shadow: 0 20px 44px rgba(0,0,0,0.32); display: flex; flex-direction: column; gap: 9px;
    }
    body.dark-theme .p2-modal-sheet { background: #16261E; border-color: #466151; color: #EEF6F1; }
    .p2-choice-btn {
      width: 100%; padding: 12px 14px; border-radius: 14px;
      border: 1.3px solid #D6E4DC; background: #F8FCF9; color: #09150E;
      font-family: inherit; font-size: 13.5px; font-weight: 800;
      cursor: pointer; display: flex; align-items: center; justify-content: space-between;
    }
    .p2-choice-btn.warn { background: #FFF8EB; border-color: #F3D19C; color: #92400E; }
    body.dark-theme .p2-choice-btn { background: #1C2F26; border-color: #2E4A3D; color: #EEF6F1; }
  `;
  document.head.appendChild(st);

  /* ========= فلکیاتی حساب (عین calendar.js کے مطابق — مکمل آف لائن) ========= */
  const METHODS = {
    india:  { fajr: 18.0, isha: 18.0, ishaMin: null },
    makkah: { fajr: 18.5, isha: null, ishaMin: 90 },
    mwl:    { fajr: 18.0, isha: 17.0, ishaMin: null },
    egypt:  { fajr: 19.5, isha: 17.5, ishaMin: null }
  };
  const dtr = d => (d * Math.PI) / 180.0;
  const rtd = r => (r * 180.0) / Math.PI;
  const fixAngle = a => a - 360.0 * Math.floor(a / 360.0);
  const fixHour = h => h - 24.0 * Math.floor(h / 24.0);

  function julianDate(year, month, day) {
    if (month <= 2) { year -= 1; month += 12; }
    const A = Math.floor(year / 100.0);
    const B = 2 - A + Math.floor(A / 4.0);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
  }

  function sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * D);
    const q = fixAngle(280.459 + 0.98564736 * D);
    const L = fixAngle(q + 1.915 * Math.sin(dtr(g)) + 0.020 * Math.sin(dtr(2 * g)));
    const e = 23.439 - 0.00000036 * D;
    let RA = fixHour(rtd(Math.atan2(Math.cos(dtr(e)) * Math.sin(dtr(L)), Math.cos(dtr(L)))) / 15.0);
    const decl = rtd(Math.asin(Math.sin(dtr(e)) * Math.sin(dtr(L))));
    let eqt = q / 15.0 - RA;
    if (eqt > 12) eqt -= 24;
    if (eqt < -12) eqt += 24;
    return { decl, eqt };
  }

  function computeExactAwqat(dt) {
    let cfg = { cityName: 'بنگلور', lat: 12.9716, lon: 77.5946, tz: 5.5, madhab: 'hanafi', method: 'india', adj: {} };
    try {
      const raw = localStorage.getItem(KEY_AWQAT_CFG);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') cfg = Object.assign(cfg, p);
      }
    } catch (e) {}

    const y = dt.getFullYear(), m = dt.getMonth() + 1, d = dt.getDate();
    const lat = Number(cfg.lat) || 12.9716;
    const lon = Number(cfg.lon) || 77.5946;
    const tz = typeof cfg.tz === 'number' ? cfg.tz : (-dt.getTimezoneOffset() / 60);
    const meth = METHODS[cfg.method] || METHODS.india;
    const asrFactor = cfg.madhab === 'shafi' ? 1 : 2;
    const jd = julianDate(y, m, d) - lon / (15.0 * 24.0);

    const midDay = tf => fixHour(12.0 - sunPosition(jd + tf).eqt);
    const sunAngleTime = (angle, tf, ccw) => {
      const { decl } = sunPosition(jd + tf);
      const noon = midDay(tf);
      let cosV = (-Math.sin(dtr(angle)) - Math.sin(dtr(decl)) * Math.sin(dtr(lat))) / (Math.cos(dtr(decl)) * Math.cos(dtr(lat)));
      cosV = Math.max(-1.0, Math.min(1.0, cosV));
      const t = rtd(Math.acos(cosV)) / 15.0;
      return ccw ? noon - t : noon + t;
    };
    const asrTime = (factor, tf) => {
      const { decl } = sunPosition(jd + tf);
      const angle = -rtd(Math.atan(1.0 / (factor + Math.tan(Math.abs(dtr(lat - decl))))));
      return sunAngleTime(angle, tf, false);
    };

    const t = { fajr: 5 / 24, sunrise: 6 / 24, dhuhr: 12 / 24, asr: 13 / 24, sunset: 18 / 24, isha: 18 / 24 };
    for (let i = 0; i < 2; i++) {
      t.fajr = sunAngleTime(meth.fajr, t.fajr, true) / 24.0;
      t.sunrise = sunAngleTime(0.833, t.sunrise, true) / 24.0;
      t.dhuhr = midDay(t.dhuhr) / 24.0;
      t.asr = asrTime(asrFactor, t.asr) / 24.0;
      t.sunset = sunAngleTime(0.833, t.sunset, false) / 24.0;
      t.isha = (meth.ishaMin !== null)
        ? ((t.sunset * 24.0 + meth.ishaMin / 60.0) / 24.0)
        : (sunAngleTime(meth.isha, t.isha, false) / 24.0);
    }

    const adj = cfg.adj || {};
    const toLocalMin = (frac, offMin) => {
      const hrs = frac * 24.0 + tz - lon / 15.0;
      return ((Math.round(hrs * 60 + (Number(offMin) || 0)) % 1440) + 1440) % 1440;
    };

    const mins = {
      fajr:    toLocalMin(t.fajr, adj.fajr),
      sunrise: toLocalMin(t.sunrise, 0),
      dhuhr:   toLocalMin(t.dhuhr, adj.dhuhr),
      asr:     toLocalMin(t.asr, adj.asr),
      maghrib: toLocalMin(t.sunset, adj.maghrib),
      isha:    toLocalMin(t.isha, adj.isha)
    };

    const fmt12 = mm => {
      const h = Math.floor(mm / 60);
      const mi = mm % 60;
      const h12 = (h % 12) || 12;
      return String(h12).padStart(2, '0') + ':' + String(mi).padStart(2, '0');
    };

    return {
      cityName: cfg.cityName || 'بنگلور',
      mins,
      times: {
        fajr: fmt12(mins.fajr),
        sunrise: fmt12(mins.sunrise),
        dhuhr: fmt12(mins.dhuhr),
        asr: fmt12(mins.asr),
        maghrib: fmt12(mins.maghrib),
        isha: fmt12(mins.isha)
      }
    };
  }

  /* ========= فوکس موڈ ڈیٹا ========= */
  function cloneDefaultPrayerRules() {
    const out = {};
    Object.keys(DEFAULT_PRAYER_RULES).forEach(k => {
      out[k] = Object.assign({}, DEFAULT_PRAYER_RULES[k]);
    });
    return out;
  }

  function loadFocusCfg() {
    try {
      const raw = localStorage.getItem(KEY_FOCUS);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          if (!Array.isArray(p.apps) || !p.apps.length) p.apps = DEFAULT_BLOCK_APPS.map(x => Object.assign({}, x));
          if (!p.prayerRules || typeof p.prayerRules !== 'object') p.prayerRules = cloneDefaultPrayerRules();
          else {
            PRAYERS_META.forEach(pm => {
              if (!p.prayerRules[pm.key]) p.prayerRules[pm.key] = Object.assign({}, DEFAULT_PRAYER_RULES[pm.key]);
            });
          }
          if (!Array.isArray(p.customSchedules)) p.customSchedules = [];
          return Object.assign({
            enabled: false,
            durationMin: 30,
            endsAt: 0,
            autoPrayerFocus: true
          }, p);
        }
      }
    } catch (e) {}
    return {
      enabled: false,
      durationMin: 30,
      endsAt: 0,
      autoPrayerFocus: true,
      apps: DEFAULT_BLOCK_APPS.map(x => Object.assign({}, x)),
      prayerRules: cloneDefaultPrayerRules(),
      customSchedules: []
    };
  }

  function saveFocusCfg(cfg) {
    localStorage.setItem(KEY_FOCUS, JSON.stringify(cfg));
    pushStateToAndroidWidgets();
    renderHomeFocusCard();
    if (focusScr && !focusScr.classList.contains('hidden')) renderFocusScreen();
  }

  function getTodaySuffix() {
    const now = new Date();
    return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  }

  function readTodayRecord() {
    const suf = getTodaySuffix();
    try {
      const raw = localStorage.getItem('muhasaba_v3_day_' + suf) || localStorage.getItem('muhasaba_v2_day_' + suf);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { fard: {}, quran: {}, tasbeeh: {} };
  }

  function writeTodayPrayerStatus(prayerKey, statusVal) {
    const suf = getTodaySuffix();
    const rec = readTodayRecord();
    if (!rec.fard || typeof rec.fard !== 'object') rec.fard = {};
    if (!rec.fard[prayerKey] || typeof rec.fard[prayerKey] !== 'object') rec.fard[prayerKey] = {};
    rec.fard[prayerKey].status = statusVal;
    rec.fard[prayerKey].updatedAt = Date.now();
    const str = JSON.stringify(rec);
    localStorage.setItem('muhasaba_v3_day_' + suf, str);
    localStorage.setItem('muhasaba_v2_day_' + suf, str);
    if (typeof window.updateHomeSummary === 'function') { try { window.updateHomeSummary(); } catch (e) {} }
    if (typeof window.renderPrayerPanels === 'function') { try { window.renderPrayerPanels(); } catch (e) {} }
    pushStateToAndroidWidgets();
  }

  function getAwqatSnapshot() {
    const now = new Date();
    const calc = computeExactAwqat(now);
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const seq = [
      { key: 'fajr', ur: 'فجر', min: calc.mins.fajr, t: calc.times.fajr },
      { key: 'sunrise', ur: 'طلوع', min: calc.mins.sunrise, t: calc.times.sunrise },
      { key: 'dhuhr', ur: 'ظہر', min: calc.mins.dhuhr, t: calc.times.dhuhr },
      { key: 'asr', ur: 'عصر', min: calc.mins.asr, t: calc.times.asr },
      { key: 'maghrib', ur: 'مغرب', min: calc.mins.maghrib, t: calc.times.maghrib },
      { key: 'isha', ur: 'عشاء', min: calc.mins.isha, t: calc.times.isha }
    ];

    let nextIdx = seq.findIndex(x => x.min > nowMin);
    if (nextIdx === -1) nextIdx = 0;
    const prevIdx = (nextIdx + seq.length - 1) % seq.length;
    const nextItem = seq[nextIdx];
    const prevItem = seq[prevIdx];

    let diffMin = nextItem.min - nowMin;
    if (diffMin < 0) diffMin += 1440;
    let spanMin = nextItem.min - prevItem.min;
    if (spanMin <= 0) spanMin += 1440;
    const elapsedMin = Math.max(0, spanMin - diffMin);
    const progressPct = Math.max(2, Math.min(98, Math.round((elapsedMin / spanMin) * 100)));

    const remH = Math.floor(diffMin / 60);
    const remM = diffMin % 60;
    const remStr = remH > 0 ? (toUr(remH) + ' گھنٹے ' + toUr(remM) + ' منٹ') : (toUr(remM) + ' منٹ');

    const hijriStr = (window.CalendarModule && typeof window.CalendarModule.formatHijriFull === 'function')
      ? window.CalendarModule.formatHijriFull(now) : '';
    const gregStr = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const dayUr = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'][now.getDay()];

    return {
      place: calc.cityName,
      hijriDate: hijriStr || '۱۸ جمادی الثانی ۱۴۴۸ ھ',
      gregDate: gregStr + ' (' + dayUr + ')',
      times: calc.times,
      mins: calc.mins,
      currentKey: prevItem.key,
      nextKey: nextItem.key,
      nextUr: nextItem.ur,
      nextTime: nextItem.t,
      remainingText: remStr,
      progressPct
    };
  }

  function parseHHMMToMin(hhmm) {
    const m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return -1;
    return (parseInt(m[1], 10) * 60 + parseInt(m[2], 10)) % 1440;
  }

  /* ========= Android Native Sync (4 Widgets + UsageStats Blocker + Prayer/Custom Schedules) ========= */
  function buildScheduledWindows(cfg, awq) {
    const defaultPkgs = (cfg.apps || []).filter(a => a.on).map(a => a.pkg);
    const windows = [];

    /* 1) نماز کے ۵ اوقات کے خودکار ونڈوز */
    if (cfg.autoPrayerFocus) {
      PRAYERS_META.forEach(pm => {
        const r = cfg.prayerRules && cfg.prayerRules[pm.key];
        if (!r || !r.enabled) return;
        const baseMin = awq.mins[pm.key];
        if (typeof baseMin !== 'number') return;
        const startMin = ((baseMin - (Number(r.beforeMin) || 0)) % 1440 + 1440) % 1440;
        const endMin = ((baseMin + (Number(r.afterMin) || 15)) % 1440 + 1440) % 1440;
        const pkgs = Array.isArray(r.customApps) && r.customApps.length ? r.customApps : defaultPkgs;
        windows.push({
          label: 'نمازِ ' + pm.ur + ' (فوکس)',
          startMin,
          endMin,
          packages: pkgs
        });
      });
    }

    /* 2) صارف کے بنائے ہوئے ذاتی شیڈول */
    (cfg.customSchedules || []).forEach(sc => {
      if (!sc || !sc.enabled) return;
      const sM = parseHHMMToMin(sc.start);
      const eM = parseHHMMToMin(sc.end);
      if (sM < 0 || eM < 0) return;
      const pkgs = Array.isArray(sc.customApps) && sc.customApps.length ? sc.customApps : defaultPkgs;
      windows.push({
        label: sc.title || 'فوکس شیڈول',
        startMin: sM,
        endMin: eM,
        packages: pkgs
      });
    });

    return windows;
  }

  function pushStateToAndroidWidgets() {
    const awq = getAwqatSnapshot();
    const rec = readTodayRecord();
    const focus = loadFocusCfg();
    if (focus.enabled && focus.endsAt > 0 && Date.now() >= focus.endsAt) {
      focus.enabled = false;
      focus.endsAt = 0;
      localStorage.setItem(KEY_FOCUS, JSON.stringify(focus));
    }

    const prayerStatus = {};
    let doneCount = 0;
    PRAYERS_META.forEach(p => {
      const stVal = (rec.fard && rec.fard[p.key] && rec.fard[p.key].status) || '';
      prayerStatus[p.key] = stVal;
      if (['jamaat', 'infiradi', 'munfarid', 'qaza_ada'].includes(stVal)) doneCount++;
    });

    const tasbeehTotal = rec.tasbeeh
      ? ((parseInt(rec.tasbeeh.kalima, 10) || 0) + (parseInt(rec.tasbeeh.durood, 10) || 0) + (parseInt(rec.tasbeeh.istighfar, 10) || 0))
      : 0;
    const paras = (rec.quran && Number(rec.quran.paras)) || 0;

    const payload = {
      title: 'محاسبۂ زندگی',
      place: awq.place,
      hijriDate: awq.hijriDate,
      gregDate: awq.gregDate,
      times: awq.times,
      currentKey: awq.currentKey,
      nextKey: awq.nextKey,
      nextUr: awq.nextUr,
      nextTime: awq.nextTime,
      remainingText: awq.remainingText,
      progressPct: awq.progressPct,
      prayerStatus,
      doneCount,
      paras,
      tasbeehTotal,
      focusEnabled: !!focus.enabled,
      focusEndsAt: focus.endsAt || 0,
      blockedPackages: (focus.apps || []).filter(a => a.on).map(a => a.pkg),
      scheduledWindows: buildScheduledWindows(focus, awq)
    };

    try {
      if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.syncWidgetAndFocus === 'function') {
        window.MuhasabaAndroid.syncWidgetAndFocus(JSON.stringify(payload));
      }
    } catch (e) {}
  }

  function getNativePerms() {
    try {
      if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.getFocusPermissionsJson === 'function') {
        return JSON.parse(window.MuhasabaAndroid.getFocusPermissionsJson());
      }
    } catch (e) {}
    return { usageGranted: false, overlayGranted: false, isNative: false };
  }

  /* ========= مشترکہ موڈل (نماز تصدیق / ایپ پکر / شیڈول ایڈیٹر / نماز ایپس) ========= */
  let p2Modal = document.getElementById('p2-prayer-entry-modal');
  if (p2Modal) p2Modal.remove();
  p2Modal = document.createElement('div');
  p2Modal.id = 'p2-prayer-entry-modal';
  p2Modal.className = 'p2-modal-backdrop hidden';
  p2Modal.onclick = e => { if (e.target === p2Modal) p2Modal.classList.add('hidden'); };
  p2Modal.innerHTML = `<div id="p2-prayer-modal-box" class="p2-modal-sheet"></div>`;
  document.body.appendChild(p2Modal);

  function openPrayerConfirmModal(prayerKey) {
    const meta = PRAYERS_META.find(p => p.key === prayerKey) || PRAYERS_META[0];
    const rec = readTodayRecord();
    const curSt = (rec.fard && rec.fard[meta.key] && rec.fard[meta.key].status) || '';
    const box = document.getElementById('p2-prayer-modal-box');
    if (!box) return;
    box.innerHTML = `
      <div style="text-align:center; padding-bottom:8px; border-bottom:1px solid #E5EFE8;">
        <div style="font-size:17px; font-weight:800; color:#0F5132;">🕌 نمازِ ${esc(meta.ur)} کا اندراج</div>
        <div style="font-size:12px; color:#4D6357; margin-top:2px;">براہِ کرم درست کیفیت منتخب کریں</div>
      </div>
      <button type="button" class="p2-choice-btn" onclick="MuhasabaPhase2.confirmPrayerEntry('${esc(meta.key)}','jamaat')">
        <span>✓ ادا کی (جماعت سے)</span><span>${curSt === 'jamaat' ? 'منتخب ✓' : '🕌'}</span>
      </button>
      <button type="button" class="p2-choice-btn" onclick="MuhasabaPhase2.confirmPrayerEntry('${esc(meta.key)}','infiradi')">
        <span>✓ ادا کی (انفرادی)</span><span>${curSt === 'infiradi' ? 'منتخب ✓' : '🤲'}</span>
      </button>
      <button type="button" class="p2-choice-btn warn" onclick="MuhasabaPhase2.confirmPrayerEntry('${esc(meta.key)}','qaza')">
        <span>⚠ قضا ہو گئی</span><span>${curSt === 'qaza' ? 'منتخب ✓' : '⏳'}</span>
      </button>
      <button type="button" class="p2-choice-btn" onclick="MuhasabaPhase2.confirmPrayerEntry('${esc(meta.key)}','uzr')">
        <span>• عذرِ شرعی</span><span>${curSt === 'uzr' ? 'منتخب ✓' : '📌'}</span>
      </button>
      <button type="button" class="btn-outline" style="width:100%;" onclick="document.getElementById('p2-prayer-entry-modal').classList.add('hidden')">منسوخ</button>
    `;
    p2Modal.classList.remove('hidden');
  }

  /* ========= فوکس موڈ اسکرین اور ۴ ٹیبز (فوری / نماز اوقات / ایپس / ویجٹس) ========= */
  const shell = document.querySelector('.app-shell') || document.body;
  const oldFocusScr = document.getElementById('focus-mode-screen');
  if (oldFocusScr) oldFocusScr.remove();
  const focusScr = document.createElement('section');
  focusScr.id = 'focus-mode-screen';
  focusScr.className = 'hidden';
  shell.appendChild(focusScr);

  let activeFocusTab = 'timer'; // 'timer' | 'prayer' | 'apps' | 'widgets'

  function renderHomeFocusCard() {
    const bodyWrap = document.querySelector('#home-screen .home-body-wrap');
    if (!bodyWrap) return;
    let card = document.getElementById('home-focus-card');
    if (!card) {
      card = document.createElement('div');
      card.id = 'home-focus-card';
      card.className = 'home-focus-card';
      card.onclick = () => MuhasabaPhase2.openFocusScreen('timer');
      bodyWrap.appendChild(card);
    }
    const cfg = loadFocusCfg();
    card.classList.toggle('active-on', !!cfg.enabled);
    const remMin = cfg.enabled && cfg.endsAt > Date.now() ? Math.ceil((cfg.endsAt - Date.now()) / 60000) : 0;
    const activePrayersCount = PRAYERS_META.filter(pm => cfg.autoPrayerFocus && cfg.prayerRules[pm.key] && cfg.prayerRules[pm.key].enabled).length;
    card.innerHTML = `
      <div class="home-focus-left">
        <div class="home-focus-ico">${cfg.enabled ? '🔒' : '🛡️'}</div>
        <div style="min-width:0; flex:1;">
          <div class="home-focus-title">فوکس موڈ اور ہوم ویجٹس</div>
          <div class="home-focus-sub">${cfg.enabled ? ('فعال • باقی: ' + toUr(remMin) + ' منٹ') : ('نماز آٹو فوکس: ' + toUr(activePrayersCount) + '/۵ • ۵ ہوم ویجٹس')}</div>
        </div>
      </div>
      <span class="home-focus-pill">${cfg.enabled ? 'فعال ✓' : 'کھولیں'}</span>
    `;
    const notifCard = document.getElementById('home-notif-card');
    if (notifCard && notifCard.parentElement === bodyWrap && card.nextElementSibling !== notifCard) {
      bodyWrap.insertBefore(card, notifCard);
    }
  }

  function renderFocusScreen() {
    const cfg = loadFocusCfg();
    const awq = getAwqatSnapshot();
    const perms = getNativePerms();
    const remMin = cfg.enabled && cfg.endsAt > Date.now() ? Math.ceil((cfg.endsAt - Date.now()) / 60000) : 0;
    const curH = Math.floor((cfg.durationMin || 30) / 60);
    const curM = (cfg.durationMin || 30) % 60;

    const permBannerHtml = (perms.isNative && (!perms.usageGranted || !perms.overlayGranted)) ? `
      <div class="fm-perm-banner">
        <div style="font-size:13px; font-weight:800; color:#8A4B08;">⚡ ایپ پابندی کے لیے آسان ۱-کلک اجازت</div>
        <div style="font-size:11.5px; color:#4A3B1C; line-height:1.6;">کسی پلے پروٹیکٹ یا سیٹنگ کی الجھن کے بغیر بس نیچے دیے بٹن سے «محاسبۂ زندگی» کو اجازت دے دیں:</div>
        <div style="display:flex; gap:7px; flex-wrap:wrap;">
          ${!perms.usageGranted ? `<button type="button" class="btn-primary" style="flex:1; font-size:12px; padding:8px;" onclick="MuhasabaPhase2.requestUsagePerm()">۱. ایپ نگرانی آن کریں</button>` : `<span style="font-size:11.5px; color:#0F5132; font-weight:800;">✓ ایپ نگرانی آن ہے</span>`}
          ${!perms.overlayGranted ? `<button type="button" class="btn-outline" style="flex:1; font-size:12px; padding:8px;" onclick="MuhasabaPhase2.requestOverlayPerm()">۲. اسکرین پردہ آن کریں</button>` : `<span style="font-size:11.5px; color:#0F5132; font-weight:800;">✓ اسکرین پردہ آن ہے</span>`}
        </div>
      </div>` : '';

    let tabHtml = '';

    if (activeFocusTab === 'timer') {
      const durs = [15, 30, 45, 60];
      tabHtml = `
        <div class="fm-card">
          <div style="font-size:15px; font-weight:800; color:#0F5132; text-align:center;">
            ${cfg.enabled ? ('🔒 فوکس موڈ فعال ہے — باقی: ' + toUr(remMin) + ' منٹ') : '⏱️ فوری فوکس موڈ (اپنی مرضی کا وقت)'}
          </div>
          <div class="fm-dur-row">
            ${durs.map(m => `<button type="button" class="fm-dur-btn ${cfg.durationMin === m ? 'active' : ''}" onclick="MuhasabaPhase2.setFocusDuration(${m})">${toUr(m)} منٹ</button>`).join('')}
          </div>

          <!-- وقت کی ترمیم (گھنٹے اور منٹ) -->
          <div class="fm-custom-time-row">
            <div>
              <label style="font-size:11px; font-weight:800; color:#1D3B2C; display:block; margin-bottom:3px;">گھنٹے (Hours)</label>
              <input id="fm-cust-hr" class="fm-inp" type="number" min="0" max="12" value="${curH}" />
            </div>
            <div>
              <label style="font-size:11px; font-weight:800; color:#1D3B2C; display:block; margin-bottom:3px;">منٹ (Minutes)</label>
              <input id="fm-cust-min" class="fm-inp" type="number" min="0" max="59" value="${curM}" />
            </div>
            <button type="button" class="fm-mini-btn" style="padding:9px 11px;" onclick="MuhasabaPhase2.applyCustomDuration()">وقت سیٹ کریں</button>
          </div>

          <div style="display:flex; gap:8px;">
            <button type="button" class="btn-primary" style="flex:1.4;" onclick="MuhasabaPhase2.toggleFocusMode()">
              ${cfg.enabled ? '🔓 فوکس موڈ بند کریں' : '🔒 فوکس موڈ آن کریں'}
            </button>
            ${cfg.enabled ? `<button type="button" class="btn-outline" style="flex:0.75;" onclick="MuhasabaPhase2.extendFocus(15)">+۱۵ منٹ</button>` : ''}
          </div>
        </div>

        <!-- ذاتی روزانہ شیڈول (مطالعہ، تلاوت، نیند وغیرہ) -->
        <div class="fm-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <div style="font-size:14px; font-weight:800; color:#0F5132;">🗓️ ذاتی اوقات (شیڈول)</div>
            <button type="button" class="fm-mini-btn" onclick="MuhasabaPhase2.openScheduleEditor(null)">+ نیا وقت شامل کریں</button>
          </div>
          ${(cfg.customSchedules || []).length ? (cfg.customSchedules || []).map(sc => `
            <div class="fm-app-row">
              <div style="min-width:0; flex:1;">
                <div style="font-size:13.5px; font-weight:800;">${esc(sc.title || 'فوکس وقت')}</div>
                <div style="font-size:11.5px; color:#4D6357; direction:ltr; text-align:right;">${esc(sc.start)} — ${esc(sc.end)}</div>
              </div>
              <div style="display:flex; gap:5px; align-items:center;">
                <button type="button" class="fm-toggle-btn ${sc.enabled ? 'on' : ''}" onclick="MuhasabaPhase2.toggleSchedule('${esc(sc.id)}')">${sc.enabled ? 'آن ✓' : 'آف'}</button>
                <button type="button" class="fm-mini-btn" onclick="MuhasabaPhase2.openScheduleEditor('${esc(sc.id)}')">✎</button>
                <button type="button" class="fm-mini-btn del" onclick="MuhasabaPhase2.deleteSchedule('${esc(sc.id)}')">🗑</button>
              </div>
            </div>
          `).join('') : `<div style="font-size:12px; color:#52675C; text-align:center; padding:6px;">تلاوت، مطالعہ یا سونے کے وقت کے لیے خودکار شیڈول شامل کریں۔</div>`}
        </div>
      `;
    } else if (activeFocusTab === 'prayer') {
      tabHtml = `
        <div class="fm-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <div>
              <div style="font-size:14.5px; font-weight:800; color:#0F5132;">🕌 نماز کے وقت خودکار ایپ بندی</div>
              <div style="font-size:11.5px; color:#4D6357;">مقام: ${esc(awq.place)} • ہر نماز کا وقت اور ایپس الگ ترتیب دیں</div>
            </div>
            <button type="button" class="fm-toggle-btn ${cfg.autoPrayerFocus ? 'on' : ''}" onclick="MuhasabaPhase2.toggleAutoPrayerMaster()">
              ${cfg.autoPrayerFocus ? 'آن ہے ✓' : 'بند ہے'}
            </button>
          </div>

          ${PRAYERS_META.map(pm => {
            const r = (cfg.prayerRules && cfg.prayerRules[pm.key]) || DEFAULT_PRAYER_RULES[pm.key];
            const customCnt = Array.isArray(r.customApps) && r.customApps.length ? r.customApps.length : 0;
            return `
              <div class="fm-prayer-rule-card">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                  <div>
                    <div style="font-size:14px; font-weight:800; color:#09150E;">${esc(pm.ur)} <span style="font-size:12px; color:#0F5132;">(${esc(awq.times[pm.key])})</span></div>
                    <div style="font-size:11px; color:#4D6357;">${toUr(r.beforeMin)} منٹ پہلے سے ${toUr(r.afterMin)} منٹ بعد تک • ${customCnt ? (toUr(customCnt) + ' مخصوص ایپس') : 'تمام منتخب فوکس ایپس'}</div>
                  </div>
                  <button type="button" class="fm-toggle-btn ${r.enabled ? 'on' : ''}" onclick="MuhasabaPhase2.togglePrayerRule('${pm.key}')">
                    ${r.enabled ? 'آن ✓' : 'آف'}
                  </button>
                </div>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="fm-mini-btn" style="flex:1;" onclick="MuhasabaPhase2.openPrayerTimeEditor('${pm.key}')">⏱ وقت میں ترمیم</button>
                  <button type="button" class="fm-mini-btn" style="flex:1;" onclick="MuhasabaPhase2.openPrayerAppsEditor('${pm.key}')">📱 ایپس تبدیل کریں</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeFocusTab === 'apps') {
      tabHtml = `
        <div class="fm-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
            <div style="font-size:14.5px; font-weight:800; color:#0F5132;">📱 بند رہنے والی ایپس</div>
            <button type="button" class="btn-primary" style="padding:7px 12px; font-size:12px;" onclick="MuhasabaPhase2.openInstalledAppsPicker()">+ فون سے مزید ایپ شامل کریں</button>
          </div>
          ${(cfg.apps || []).map((a, idx) => `
            <div class="fm-app-row">
              <div style="min-width:0; flex:1;">
                <div style="font-size:13.5px; font-weight:800;">${esc(a.name)}</div>
                <div style="font-size:10.5px; color:#5A6E63; direction:ltr; text-align:right;">${esc(a.pkg)}</div>
              </div>
              <div style="display:flex; gap:5px; align-items:center;">
                <button type="button" class="fm-toggle-btn ${a.on ? 'on' : ''}" onclick="MuhasabaPhase2.toggleBlockedApp(${idx})">
                  ${a.on ? 'بند رہے گی ✓' : 'اجازت ہے'}
                </button>
                <button type="button" class="fm-mini-btn del" onclick="MuhasabaPhase2.removeBlockedApp(${idx})" title="فہرست سے ہٹائیں">🗑</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeFocusTab === 'widgets') {
      const widgetList = [
        { id: 'compact',  title: '۱. مختصر ویجٹ (4×2)', desc: 'ہجری + انگریزی تاریخ، مقام اور پانچوں اوقاتِ نماز' },
        { id: 'medium',   title: '۲. درمیانہ ویجٹ (4×3)', desc: 'تاریخ + اوقات + نماز پر ٹیپ کر کے ادا/قضا اندراج' },
        { id: 'full',     title: '۳. جامع ویجٹ (4×4)', desc: 'مکمل محاسبہ، نماز اندراج اور فوکس موڈ بٹن' },
        { id: 'circular', title: '۴. گول / کشکول ویجٹ (3×3)', desc: '۶ رنگین اوقاتِ نماز + جاری نماز کی سنہری پٹی + فوکس بٹن' },
        { id: 'tasbeeh',  title: '۵. اوقات + تسبیح کاؤنٹر ویجٹ (4×2)', desc: 'چوڑائی میں اوقاتِ نماز + کلمہ، درود و استغفار کا ۲۴ گھنٹے والا الگ کاؤنٹر' }
      ];
      tabHtml = `
        <div class="fm-card">
          <div style="font-size:14.5px; font-weight:800; color:#0F5132;">🧩 ہوم اسکرین پر ویجٹ لگائیں (۱ کلک)</div>
          <div style="font-size:12px; color:#3E5448; line-height:1.7;">
            اپنے فون کی سیٹنگز یا لانچر میں ڈھونڈے بغیر، جس ویجٹ کو چاہیں اس کے سامنے <strong>«+ لگائیں»</strong> دبائیں—فوراً آپ کی ہوم اسکرین پر شامل ہو جائے گا:
          </div>
          ${widgetList.map(w => `
            <div class="fm-widget-card">
              <div style="min-width:0; flex:1;">
                <div style="font-size:14px; font-weight:800; color:#FDF5DF;">${w.title}</div>
                <div style="font-size:11px; color:rgba(255,255,255,0.85); margin-top:2px;">${w.desc}</div>
              </div>
              <button type="button" class="fm-widget-pin-btn" onclick="MuhasabaPhase2.pinHomeWidget('${w.id}')">+ لگائیں</button>
            </div>
          `).join('')}
          <button type="button" class="btn-outline" style="width:100%;" onclick="MuhasabaPhase2.syncNow(); showToast && showToast('تمام ویجٹس کا ڈیٹا تازہ کر دیا گیا۔')">🔄 تمام ویجٹس ابھی تازہ کریں</button>
        </div>
      `;
    }

    focusScr.innerHTML = `
      <div class="ans-hero" style="padding-bottom:16px;">
        <div class="ans-hero-top" style="margin-bottom:6px;">
          <button type="button" class="back-btn ans-hero-btn" onclick="MuhasabaPhase2.closeFocusScreen()">&#8594; واپس</button>
          <span class="ans-hero-btn gold" style="cursor:default;">${cfg.enabled ? '🔒 فعال' : '🛡️ تیار'}</span>
        </div>
        <div class="ans-hero-center">
          <div class="ans-hero-title">فوکس موڈ اور ویجٹس</div>
          <div class="ans-hero-en">حفاظتِ اوقات • نماز شیڈول • ہوم ویجٹس</div>
        </div>
      </div>

      <div class="fm-tabs">
        <button type="button" class="fm-tab-btn ${activeFocusTab === 'timer' ? 'active' : ''}" onclick="MuhasabaPhase2.setFocusTab('timer')">⏱️ وقت</button>
        <button type="button" class="fm-tab-btn ${activeFocusTab === 'prayer' ? 'active' : ''}" onclick="MuhasabaPhase2.setFocusTab('prayer')">🕌 نمازیں</button>
        <button type="button" class="fm-tab-btn ${activeFocusTab === 'apps' ? 'active' : ''}" onclick="MuhasabaPhase2.setFocusTab('apps')">📱 ایپس</button>
        <button type="button" class="fm-tab-btn ${activeFocusTab === 'widgets' ? 'active' : ''}" onclick="MuhasabaPhase2.setFocusTab('widgets')">🧩 ویجٹس</button>
      </div>

      <div class="fm-body">
        ${permBannerHtml}
        ${tabHtml}
      </div>
    `;
  }

  /* ========= فون میں انسٹال ایپس کی سرچ ایبل فہرست ========= */
  let cachedPhoneApps = [];
  function renderInstalledAppsModal(filterText) {
    const cfg = loadFocusCfg();
    const existingSet = new Set((cfg.apps || []).map(a => a.pkg));
    const q = String(filterText || '').trim().toLowerCase();
    const filtered = cachedPhoneApps.filter(a => !q || a.name.toLowerCase().includes(q) || a.pkg.toLowerCase().includes(q));
    const listBox = document.getElementById('fm-phone-apps-list');
    if (!listBox) return;
    if (!filtered.length) {
      listBox.innerHTML = `<div style="text-align:center; padding:14px; font-size:12px; color:#52675C;">کوئی ایپ نہیں ملی۔ نیچے خود ایپ کا نام بھی لکھ کر شامل کر سکتے ہیں۔</div>`;
      return;
    }
    listBox.innerHTML = filtered.slice(0, 80).map(a => {
      const added = existingSet.has(a.pkg);
      return `
        <div class="fm-app-row">
          <div style="min-width:0; flex:1;">
            <div style="font-size:13px; font-weight:800;">${esc(a.name)}</div>
            <div style="font-size:10px; color:#5A6E63; direction:ltr; text-align:right;">${esc(a.pkg)}</div>
          </div>
          <button type="button" class="fm-toggle-btn ${added ? 'on' : ''}" onclick="MuhasabaPhase2.addOrRemovePhoneApp('${esc(a.pkg)}','${esc(a.name)}')">
            ${added ? 'شامل ہے ✓' : '+ شامل کریں'}
          </button>
        </div>
      `;
    }).join('');
  }

  window.MuhasabaPhase2 = {
    openFocusScreen(tab) {
      if (tab) activeFocusTab = tab;
      document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
        if (el.id && el.id !== 'focus-mode-screen' && el.id !== 'lock-screen') el.classList.add('hidden');
      });
      focusScr.classList.remove('hidden');
      renderFocusScreen();
      window.scrollTo(0, 0);
    },
    closeFocusScreen() {
      focusScr.classList.add('hidden');
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
      renderHomeFocusCard();
    },
    setFocusTab(tab) {
      activeFocusTab = tab;
      renderFocusScreen();
    },
    setFocusDuration(mins) {
      const cfg = loadFocusCfg();
      cfg.durationMin = Math.max(1, Number(mins) || 30);
      saveFocusCfg(cfg);
    },
    applyCustomDuration() {
      const h = Math.max(0, Math.min(12, parseInt(document.getElementById('fm-cust-hr').value, 10) || 0));
      const m = Math.max(0, Math.min(59, parseInt(document.getElementById('fm-cust-min').value, 10) || 0));
      const total = h * 60 + m;
      if (total < 1) { notify('کم از کم ۱ منٹ کا وقت درج کریں۔'); return; }
      const cfg = loadFocusCfg();
      cfg.durationMin = total;
      if (cfg.enabled) cfg.endsAt = Date.now() + total * 60000;
      saveFocusCfg(cfg);
      notify('فوکس وقت ' + toUr(total) + ' منٹ سیٹ ہو گیا۔');
    },
    extendFocus(extraMin) {
      const cfg = loadFocusCfg();
      const base = Math.max(Date.now(), cfg.endsAt || Date.now());
      cfg.enabled = true;
      cfg.endsAt = base + (extraMin * 60000);
      saveFocusCfg(cfg);
      notify('فوکس وقت میں ' + toUr(extraMin) + ' منٹ کا اضافہ ہو گیا۔');
    },
    toggleFocusMode(forceState) {
      const cfg = loadFocusCfg();
      const nextOn = (typeof forceState === 'boolean') ? forceState : !cfg.enabled;
      if (nextOn) {
        const perms = getNativePerms();
        if (perms.isNative && !perms.usageGranted) {
          notify('ایپ پابندی کے لیے پہلے «محاسبۂ زندگی» کو ایپ نگرانی کی اجازت آن کر دیں۔');
          this.requestUsagePerm();
          return;
        }
      }
      cfg.enabled = nextOn;
      cfg.endsAt = nextOn ? (Date.now() + (cfg.durationMin || 30) * 60000) : 0;
      saveFocusCfg(cfg);
      notify(nextOn ? ('فوکس موڈ ' + toUr(cfg.durationMin || 30) + ' منٹ کے لیے آن ہو گیا') : 'فوکس موڈ بند کر دیا گیا');
    },
    requestUsagePerm() {
      try {
        if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.openUsageAccessSettings === 'function') {
          window.MuhasabaAndroid.openUsageAccessSettings();
          return;
        }
      } catch (e) {}
      notify('فون کی Settings > Usage Access میں «محاسبۂ زندگی» کو آن کریں۔');
    },
    requestOverlayPerm() {
      try {
        if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.openOverlaySettings === 'function') {
          window.MuhasabaAndroid.openOverlaySettings();
          return;
        }
      } catch (e) {}
      notify('فون کی Settings > Display over other apps میں «محاسبۂ زندگی» کو آن کریں۔');
    },
    pinHomeWidget(widgetType) {
      pushStateToAndroidWidgets();
      try {
        if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.pinWidget === 'function') {
          const ok = window.MuhasabaAndroid.pinWidget(widgetType);
          if (ok) {
            notify('ہوم اسکرین پر شامل کرنے کا پیغام کھل گیا — «Add» دبا دیں!');
            return;
          }
        }
      } catch (e) {}
      notify('ہوم اسکرین پر خالی جگہ دبا کر Widgets > Classic Widgets / Muhasaba-e-Zindagi سے ویجٹ رکھ لیں۔');
    },
    toggleBlockedApp(idx) {
      const cfg = loadFocusCfg();
      if (cfg.apps && cfg.apps[idx]) {
        cfg.apps[idx].on = !cfg.apps[idx].on;
        saveFocusCfg(cfg);
      }
    },
    removeBlockedApp(idx) {
      const cfg = loadFocusCfg();
      if (cfg.apps && cfg.apps[idx]) {
        cfg.apps.splice(idx, 1);
        saveFocusCfg(cfg);
        notify('ایپ فہرست سے ہٹا دی گئی۔');
      }
    },
    openInstalledAppsPicker() {
      cachedPhoneApps = [];
      try {
        if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.getInstalledAppsJson === 'function') {
          const raw = window.MuhasabaAndroid.getInstalledAppsJson();
          const parsed = JSON.parse(raw || '[]');
          if (Array.isArray(parsed)) cachedPhoneApps = parsed;
        }
      } catch (e) {}

      const box = document.getElementById('p2-prayer-modal-box');
      box.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #E5EFE8; padding-bottom:7px;">
          <strong style="font-size:15px; color:#0F5132;">📱 فون کی ایپس شامل کریں</strong>
          <button type="button" class="fm-mini-btn" onclick="document.getElementById('p2-prayer-entry-modal').classList.add('hidden')">بند کریں</button>
        </div>
        <input class="fm-inp" type="text" placeholder="ایپ کا نام تلاش کریں (مثلاً Telegram, Chrome...)" oninput="MuhasabaPhase2.filterInstalledApps(this.value)" />
        <div id="fm-phone-apps-list" style="display:flex; flex-direction:column; gap:7px; max-height:46vh; overflow-y:auto;"></div>
        <div style="border-top:1px dashed #D3E1D8; padding-top:8px; display:flex; gap:6px;">
          <input id="fm-manual-app-name" class="fm-inp" type="text" placeholder="خود سے ایپ نام لکھیں (اختیاری)" />
          <button type="button" class="fm-mini-btn" onclick="MuhasabaPhase2.addManualApp()">+ شامل</button>
        </div>
      `;
      p2Modal.classList.remove('hidden');
      renderInstalledAppsModal('');
    },
    filterInstalledApps(val) {
      renderInstalledAppsModal(val);
    },
    addOrRemovePhoneApp(pkg, name) {
      const cfg = loadFocusCfg();
      const idx = (cfg.apps || []).findIndex(a => a.pkg === pkg);
      if (idx >= 0) {
        cfg.apps.splice(idx, 1);
      } else {
        cfg.apps.unshift({ pkg, name, on: true });
      }
      saveFocusCfg(cfg);
      const searchInp = document.querySelector('#p2-prayer-modal-box input[type="text"]');
      renderInstalledAppsModal(searchInp ? searchInp.value : '');
    },
    addManualApp() {
      const inp = document.getElementById('fm-manual-app-name');
      const nm = inp ? inp.value.trim() : '';
      if (!nm) return;
      const cfg = loadFocusCfg();
      const pkg = nm.includes('.') ? nm : ('custom.' + nm.toLowerCase().replace(/[^a-z0-9]/g, ''));
      if (!cfg.apps.some(a => a.pkg === pkg)) cfg.apps.unshift({ pkg, name: nm, on: true });
      saveFocusCfg(cfg);
      inp.value = '';
      notify('ایپ «' + nm + '» فہرست میں شامل ہو گئی۔');
    },
    toggleAutoPrayerMaster() {
      const cfg = loadFocusCfg();
      cfg.autoPrayerFocus = !cfg.autoPrayerFocus;
      saveFocusCfg(cfg);
    },
    togglePrayerRule(pKey) {
      const cfg = loadFocusCfg();
      if (cfg.prayerRules && cfg.prayerRules[pKey]) {
        cfg.prayerRules[pKey].enabled = !cfg.prayerRules[pKey].enabled;
        saveFocusCfg(cfg);
      }
    },
    openPrayerTimeEditor(pKey) {
      const cfg = loadFocusCfg();
      const meta = PRAYERS_META.find(p => p.key === pKey) || PRAYERS_META[0];
      const r = cfg.prayerRules[pKey] || DEFAULT_PRAYER_RULES[pKey];
      const box = document.getElementById('p2-prayer-modal-box');
      box.innerHTML = `
        <div style="font-size:15.5px; font-weight:800; color:#0F5132; text-align:center;">⏱ نمازِ ${esc(meta.ur)} کے فوکس وقت کی ترمیم</div>
        <div>
          <label style="font-size:12px; font-weight:800; display:block; margin-bottom:4px;">نماز کے وقت سے پہلے کتنے منٹ بند رہے؟</label>
          <input id="fm-pr-before" class="fm-inp" type="number" min="0" max="60" value="${Number(r.beforeMin) || 0}" />
        </div>
        <div>
          <label style="font-size:12px; font-weight:800; display:block; margin-bottom:4px;">نماز کے وقت کے بعد کتنے منٹ بند رہے؟</label>
          <input id="fm-pr-after" class="fm-inp" type="number" min="5" max="120" value="${Number(r.afterMin) || 20}" />
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-primary" style="flex:1;" onclick="MuhasabaPhase2.savePrayerTimeEditor('${pKey}')">محفوظ کریں</button>
          <button type="button" class="btn-outline" style="flex:0.7;" onclick="document.getElementById('p2-prayer-entry-modal').classList.add('hidden')">منسوخ</button>
        </div>
      `;
      p2Modal.classList.remove('hidden');
    },
    savePrayerTimeEditor(pKey) {
      const b = Math.max(0, Math.min(60, parseInt(document.getElementById('fm-pr-before').value, 10) || 0));
      const a = Math.max(5, Math.min(120, parseInt(document.getElementById('fm-pr-after').value, 10) || 20));
      const cfg = loadFocusCfg();
      cfg.prayerRules[pKey].beforeMin = b;
      cfg.prayerRules[pKey].afterMin = a;
      saveFocusCfg(cfg);
      p2Modal.classList.add('hidden');
      notify('نماز کے فوکس وقت میں ترمیم محفوظ ہو گئی۔');
    },
    openPrayerAppsEditor(pKey) {
      const cfg = loadFocusCfg();
      const meta = PRAYERS_META.find(p => p.key === pKey) || PRAYERS_META[0];
      const r = cfg.prayerRules[pKey] || DEFAULT_PRAYER_RULES[pKey];
      const chosen = Array.isArray(r.customApps) && r.customApps.length ? new Set(r.customApps) : new Set((cfg.apps || []).filter(a => a.on).map(a => a.pkg));
      const box = document.getElementById('p2-prayer-modal-box');
      box.innerHTML = `
        <div style="font-size:15px; font-weight:800; color:#0F5132; text-align:center;">📱 نمازِ ${esc(meta.ur)} کے لیے ایپس منتخب کریں</div>
        <div style="display:flex; flex-direction:column; gap:7px; max-height:48vh; overflow-y:auto;">
          ${(cfg.apps || []).map(a => `
            <label class="fm-app-row" style="cursor:pointer;">
              <span style="font-size:13.5px; font-weight:800;">${esc(a.name)}</span>
              <input type="checkbox" class="fm-pr-app-chk" value="${esc(a.pkg)}" ${chosen.has(a.pkg) ? 'checked' : ''} style="width:18px; height:18px; accent-color:#0F5132;" />
            </label>
          `).join('')}
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-primary" style="flex:1;" onclick="MuhasabaPhase2.savePrayerAppsEditor('${pKey}')">محفوظ کریں</button>
          <button type="button" class="btn-outline" style="flex:0.7;" onclick="document.getElementById('p2-prayer-entry-modal').classList.add('hidden')">منسوخ</button>
        </div>
      `;
      p2Modal.classList.remove('hidden');
    },
    savePrayerAppsEditor(pKey) {
      const pkgs = Array.from(document.querySelectorAll('.fm-pr-app-chk:checked')).map(el => el.value);
      const cfg = loadFocusCfg();
      cfg.prayerRules[pKey].customApps = pkgs;
      saveFocusCfg(cfg);
      p2Modal.classList.add('hidden');
      notify('اس نماز کے لیے مخصوص ایپس محفوظ ہو گئیں۔');
    },
    openScheduleEditor(scId) {
      const cfg = loadFocusCfg();
      const sc = scId ? (cfg.customSchedules || []).find(x => x.id === scId) : null;
      const box = document.getElementById('p2-prayer-modal-box');
      box.innerHTML = `
        <div style="font-size:15.5px; font-weight:800; color:#0F5132; text-align:center;">${sc ? '✎ شیڈول میں ترمیم' : '+ نیا فوکس شیڈول'}</div>
        <div>
          <label style="font-size:12px; font-weight:800; display:block; margin-bottom:4px;">عنوان (مثلاً: تلاوت، مطالعہ، نیند)</label>
          <input id="fm-sc-title" class="fm-inp" type="text" placeholder="مطالعہ کا وقت" value="${esc(sc ? sc.title : '')}" />
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
          <div>
            <label style="font-size:12px; font-weight:800; display:block; margin-bottom:4px;">شروع وقت</label>
            <input id="fm-sc-start" class="fm-inp" type="time" value="${esc(sc ? sc.start : '21:00')}" />
          </div>
          <div>
            <label style="font-size:12px; font-weight:800; display:block; margin-bottom:4px;">اختتام وقت</label>
            <input id="fm-sc-end" class="fm-inp" type="time" value="${esc(sc ? sc.end : '22:00')}" />
          </div>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-primary" style="flex:1;" onclick="MuhasabaPhase2.saveScheduleEditor('${esc(scId || '')}')">محفوظ کریں</button>
          <button type="button" class="btn-outline" style="flex:0.7;" onclick="document.getElementById('p2-prayer-entry-modal').classList.add('hidden')">منسوخ</button>
        </div>
      `;
      p2Modal.classList.remove('hidden');
    },
    saveScheduleEditor(scId) {
      const title = (document.getElementById('fm-sc-title').value || '').trim() || 'فوکس وقت';
      const start = document.getElementById('fm-sc-start').value || '21:00';
      const end = document.getElementById('fm-sc-end').value || '22:00';
      const cfg = loadFocusCfg();
      if (scId) {
        const sc = (cfg.customSchedules || []).find(x => x.id === scId);
        if (sc) { sc.title = title; sc.start = start; sc.end = end; }
      } else {
        cfg.customSchedules.push({ id: 'sc_' + Date.now(), title, start, end, enabled: true, customApps: null });
      }
      saveFocusCfg(cfg);
      p2Modal.classList.add('hidden');
      notify('شیڈول محفوظ ہو گیا۔');
    },
    toggleSchedule(scId) {
      const cfg = loadFocusCfg();
      const sc = (cfg.customSchedules || []).find(x => x.id === scId);
      if (sc) { sc.enabled = !sc.enabled; saveFocusCfg(cfg); }
    },
    deleteSchedule(scId) {
      const cfg = loadFocusCfg();
      cfg.customSchedules = (cfg.customSchedules || []).filter(x => x.id !== scId);
      saveFocusCfg(cfg);
      notify('شیڈول حذف کر دیا گیا۔');
    },
    handleWidgetLaunchAction(actionType, param) {
      if (actionType === 'prayer' && param) {
        openPrayerConfirmModal(param);
      } else if (actionType === 'toggle_focus') {
        this.toggleFocusMode();
      } else if (actionType === 'open_focus') {
        this.openFocusScreen('timer');
      }
    },
    confirmPrayerEntry(prayerKey, statusVal) {
      writeTodayPrayerStatus(prayerKey, statusVal);
      p2Modal.classList.add('hidden');
      const meta = PRAYERS_META.find(p => p.key === prayerKey);
      notify('نمازِ ' + (meta ? meta.ur : '') + ' کا اندراج محفوظ ہو گیا۔');
    },
    syncNow() {
      pushStateToAndroidWidgets();
    }
  };

  const prevBack = window.onNativeBackPressed;
  window.onNativeBackPressed = function () {
    if (!p2Modal.classList.contains('hidden')) { p2Modal.classList.add('hidden'); return 'handled'; }
    if (!focusScr.classList.contains('hidden')) { MuhasabaPhase2.closeFocusScreen(); return 'handled'; }
    if (typeof prevBack === 'function') return prevBack();
    return 'exit';
  };

  function checkPendingWidgetAction() {
    try {
      if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.consumePendingAction === 'function') {
        const raw = window.MuhasabaAndroid.consumePendingAction();
        if (raw) {
          const obj = JSON.parse(raw);
          if (obj && obj.type) MuhasabaPhase2.handleWidgetLaunchAction(obj.type, obj.param || '');
        }
      }
    } catch (e) {}
  }

  function bootPhase2() {
    renderHomeFocusCard();
    pushStateToAndroidWidgets();
    checkPendingWidgetAction();
    setInterval(pushStateToAndroidWidgets, 60000);
    const homeEl2 = document.getElementById('home-screen');
    if (homeEl2 && !homeEl2.dataset.p2HomeObs) {
      homeEl2.dataset.p2HomeObs = '1';
      new MutationObserver(() => {
        if (!homeEl2.classList.contains('hidden')) {
          renderHomeFocusCard();
        }
      }).observe(homeEl2, { attributes: true, attributeFilter: ['class'] });
    }
    setTimeout(renderHomeFocusCard, 1200);
    window.addEventListener('focus', () => {
      renderHomeFocusCard();
      pushStateToAndroidWidgets();
      checkPendingWidgetAction();
      if (!focusScr.classList.contains('hidden')) renderFocusScreen();
    });
  }

  setTimeout(bootPhase2, 300);
})();

/* === PHASE2_END === */
/* === ZAAD_MOMIN_START === */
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

/* === ZAAD_MOMIN_END === */


/* === TASBEEH_WIDGET_SYNC_START === */
(function () {
  if (window.__MUHASABA_TASBEEH_WIDGET_SYNC__) return;
  window.__MUHASABA_TASBEEH_WIDGET_SYNC__ = true;

  function isoToUnderscore(iso) {
    return String(iso || '').replace(/-/g, '_');
  }

  function mergeDayTasbeeh(isoDate, countsObj) {
    if (!isoDate || !countsObj) return;
    const k = Math.max(0, Number(countsObj.kalima) || 0);
    const d = Math.max(0, Number(countsObj.durood) || 0);
    const i = Math.max(0, Number(countsObj.istighfar) || 0);
    if (k === 0 && d === 0 && i === 0) return;

    const suf = isoToUnderscore(isoDate);
    ['muhasaba_v2_day_' + suf, 'muhasaba_v3_day_' + suf].forEach(storageKey => {
      try {
        const raw = localStorage.getItem(storageKey);
        const rec = raw ? JSON.parse(raw) : {};
        if (!rec.tasbeeh || typeof rec.tasbeeh !== 'object') rec.tasbeeh = {};

        const prevK = Math.max(Number(rec.tasbeeh.tb_kalima) || 0, Number(rec.tasbeeh.kalima) || 0);
        const prevD = Math.max(Number(rec.tasbeeh.tb_durood) || 0, Number(rec.tasbeeh.durood) || 0);
        const prevI = Math.max(Number(rec.tasbeeh.tb_istighfar) || 0, Number(rec.tasbeeh.istighfar) || 0);

        const finalK = Math.max(prevK, k);
        const finalD = Math.max(prevD, d);
        const finalI = Math.max(prevI, i);

        if (finalK !== prevK || finalD !== prevD || finalI !== prevI || rec.tasbeeh.tb_kalima !== finalK || rec.tasbeeh.kalima !== finalK) {
          rec.tasbeeh.tb_kalima = finalK;
          rec.tasbeeh.tb_durood = finalD;
          rec.tasbeeh.tb_istighfar = finalI;
          rec.tasbeeh.kalima = finalK;
          rec.tasbeeh.durood = finalD;
          rec.tasbeeh.istighfar = finalI;
          localStorage.setItem(storageKey, JSON.stringify(rec));
        }
      } catch (e) {}
    });
  }

  function syncTasbeehWidgetBidirectional() {
    if (!window.MuhasabaAndroid || typeof window.MuhasabaAndroid.getTasbeehSyncJson !== 'function') return;
    try {
      const raw = window.MuhasabaAndroid.getTasbeehSyncJson();
      if (!raw) return;
      const data = JSON.parse(raw);
      if (!data) return;

      /* 1. گزشتہ ۲۴ گھنٹوں کے محفوظ شدہ دنوں کا ریکارڈ ایپ میں شامل کریں */
      if (data.history && typeof data.history === 'object') {
        Object.keys(data.history).forEach(dtStr => {
          mergeDayTasbeeh(dtStr, data.history[dtStr]);
        });
      }

      /* 2. آج کی گنتی ایپ اور ویجٹ کے درمیان ہم آہنگ کریں */
      const todayIso = data.todayDate;
      if (todayIso && data.today) {
        mergeDayTasbeeh(todayIso, data.today);
        const suf = isoToUnderscore(todayIso);
        const recRaw = localStorage.getItem('muhasaba_v2_day_' + suf) || localStorage.getItem('muhasaba_v3_day_' + suf);
        if (recRaw) {
          const rec = JSON.parse(recRaw);
          const tb = (rec && rec.tasbeeh) || {};
          const webK = Math.max(Number(tb.tb_kalima) || 0, Number(tb.kalima) || 0);
          const webD = Math.max(Number(tb.tb_durood) || 0, Number(tb.durood) || 0);
          const webI = Math.max(Number(tb.tb_istighfar) || 0, Number(tb.istighfar) || 0);
          if ((webK > (data.today.kalima || 0) || webD > (data.today.durood || 0) || webI > (data.today.istighfar || 0))
              && typeof window.MuhasabaAndroid.syncTasbeehFromWeb === 'function') {
            window.MuhasabaAndroid.syncTasbeehFromWeb(webK, webD, webI);
          }
        }
      }
    } catch (e) {}
  }

  window.syncTasbeehWidgetBidirectional = syncTasbeehWidgetBidirectional;
  setTimeout(syncTasbeehWidgetBidirectional, 500);
  window.addEventListener('focus', syncTasbeehWidgetBidirectional);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncTasbeehWidgetBidirectional();
  });
  window.addEventListener('muhasaba:reportUpdated', () => {
    setTimeout(syncTasbeehWidgetBidirectional, 150);
  });
})();
/* === TASBEEH_WIDGET_SYNC_END === */

