(function () {
  const KEY_GROUP_OPEN = 'muhasaba_rabta_group_open_v1';
  const KEY_ALLOW_MEMBERS_VIEW = 'muhasaba_rabta_allow_members_view_v1';
  const KEY_ALLOW_USER_DM = 'muhasaba_rabta_allow_user_dm_v1';
  const KEY_GROUP_MSGS = 'muhasaba_rabta_group_msgs_v1';
  const KEY_GROUP_MEMBERS = 'muhasaba_rabta_group_members_v1';
  const KEY_DM_CHATS = 'muhasaba_rabta_dm_chats_v1';
  const KEY_PEER_CHATS = 'muhasaba_rabta_peer_chats_v1';
  const KEY_ACTIVE_TAB = 'muhasaba_rabta_active_tab_v1';
  const KEY_ACTIVE_USER = 'muhasaba_rabta_active_user_v1';

  const ADMIN_DISPLAY_NAME = 'منتظمِ اعلیٰ';

  const DEFAULT_MEMBERS = [
    { name: 'منتظمِ اعلیٰ', city: 'بنگلور', role: 'ایڈمن' },
    { name: 'سفیان صاحب', city: 'بنگلور', role: 'رکن' },
    { name: 'شعیب صاحب', city: 'میسور', role: 'رکن' },
    { name: 'ساعد اللہ صاحب', city: 'ہبلی', role: 'رکن' },
    { name: 'طارق محمود', city: 'حیدرآباد', role: 'رکن' },
    { name: 'عبداللہ قاسمی', city: 'منگلور', role: 'رکن' }
  ];

  const DEFAULT_GROUP_MSGS = [
    {
      id: 'gm_1',
      sender: 'سفیان صاحب',
      city: 'بنگلور',
      isAdminSender: false,
      text: 'السلام علیکم! کیا حال ہے؟ آج کی نشست کا کیا وقت ہے؟',
      time: '10:15 AM',
      timestamp: 1700000100000
    },
    {
      id: 'gm_2',
      sender: 'منتظمِ اعلیٰ',
      city: 'بنگلور',
      isAdminSender: true,
      text: 'وعلیکم السلام، الحمد للہ سب ٹھیک ہے، وقت شام مغرب کے بعد رکھا گیا ہے۔',
      time: '10:16 AM',
      timestamp: 1700000200000
    }
  ];

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function notify(msg) {
    if (typeof showToast === 'function') showToast(msg);
  }

  function nowTime() {
    const d = new Date();
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + m + ' ' + ap;
  }

  function getCurrentViewer() {
    let acc = null;
    try {
      const raw = localStorage.getItem('muhasaba_saved_auth_v1');
      if (raw) acc = JSON.parse(raw);
    } catch (e) {}

    const badge = document.getElementById('role-badge');
    const badgeAdmin = badge && /^(ایڈمن|المشرف|Admin)$/i.test(badge.textContent.trim());
    const phoneDigits = acc && acc.phone ? String(acc.phone).replace(/[^0-9]/g, '') : '';
    const isAdmin = !!(
      (acc && (acc.isAdmin === true || phoneDigits === '0000000000')) ||
      badgeAdmin
    );

    if (isAdmin) {
      return {
        isAdmin: true,
        name: ADMIN_DISPLAY_NAME,
        rawName: (acc && acc.name) ? acc.name.trim() : ADMIN_DISPLAY_NAME,
        city: (acc && acc.city) ? acc.city.trim() : 'بنگلور',
        phone: phoneDigits || '0000000000'
      };
    }

    let uName = (acc && acc.name) ? String(acc.name).trim() : '';
    if (!uName) {
      const wEl = document.getElementById('welcome-user-name');
      if (wEl) {
        uName = wEl.textContent.replace(/^خوش آمدید،\s*/, '').replace(/^Welcome,\s*/i, '').trim();
      }
    }
    return {
      isAdmin: false,
      name: uName || 'صارف',
      rawName: uName || 'صارف',
      city: (acc && acc.city) ? String(acc.city).trim() : 'بنگلور',
      phone: phoneDigits || 'guest'
    };
  }

  function isGroupOpen() {
    const v = localStorage.getItem(KEY_GROUP_OPEN);
    return v === null ? true : v === 'true';
  }

  function setGroupOpen(val) {
    localStorage.setItem(KEY_GROUP_OPEN, val ? 'true' : 'false');
  }

  function isMembersViewAllowed() {
    return localStorage.getItem(KEY_ALLOW_MEMBERS_VIEW) === 'true';
  }

  function setMembersViewAllowed(val) {
    localStorage.setItem(KEY_ALLOW_MEMBERS_VIEW, val ? 'true' : 'false');
  }

  function isUserToUserDmAllowed() {
    return localStorage.getItem(KEY_ALLOW_USER_DM) === 'true';
  }

  function setUserToUserDmAllowed(val) {
    localStorage.setItem(KEY_ALLOW_USER_DM, val ? 'true' : 'false');
  }

  function readAllRegisteredMembers() {
    const map = new Map();

    // 1. Default / Group members
    try {
      const raw = localStorage.getItem(KEY_GROUP_MEMBERS);
      const parsed = raw ? JSON.parse(raw) : DEFAULT_MEMBERS;
      if (Array.isArray(parsed)) {
        parsed.forEach(m => {
          if (m && m.name) {
            const n = String(m.name).trim();
            map.set(n, { name: n, city: (m.city || 'بنگلور').trim(), role: m.role || 'رکن' });
          }
        });
      }
    } catch (e) {}

    // 2. Sathis added by Admin in AdminSathiModule
    try {
      const rawS = localStorage.getItem('muhasaba_sathis_v1');
      const arrS = rawS ? JSON.parse(rawS) : [];
      if (Array.isArray(arrS)) {
        arrS.forEach(s => {
          if (s && s.name && !s.suspended) {
            const n = String(s.name).trim();
            map.set(n, {
              name: n,
              city: (s.city || 'بنگلور').trim(),
              role: s.role === 'admin' ? 'ایڈمن' : 'رکن'
            });
          }
        });
      }
    } catch (e) {}

    // 3. Any user who already has a DM thread
    const dmChats = readDmChats();
    Object.keys(dmChats).forEach(u => {
      const n = String(u || '').trim();
      if (n && !map.has(n)) {
        map.set(n, { name: n, city: (dmChats[n] && dmChats[n].city) || 'بنگلور', role: 'رکن' });
      }
    });

    return Array.from(map.values());
  }

  function writeMembers(list) {
    localStorage.setItem(KEY_GROUP_MEMBERS, JSON.stringify(list));
  }

  function readGroupMsgs() {
    try {
      const raw = localStorage.getItem(KEY_GROUP_MSGS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return DEFAULT_GROUP_MSGS.slice();
  }

  function writeGroupMsgs(list) {
    localStorage.setItem(KEY_GROUP_MSGS, JSON.stringify(list));
  }

  function readDmChats() {
    try {
      const raw = localStorage.getItem(KEY_DM_CHATS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {}
    return {};
  }

  function writeDmChats(obj) {
    localStorage.setItem(KEY_DM_CHATS, JSON.stringify(obj));
  }

  function readPeerChats() {
    try {
      const raw = localStorage.getItem(KEY_PEER_CHATS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {}
    return {};
  }

  function writePeerChats(obj) {
    localStorage.setItem(KEY_PEER_CHATS, JSON.stringify(obj));
  }

  function getPeerThreadKey(userA, userB) {
    return [String(userA || '').trim(), String(userB || '').trim()].sort().join('__');
  }

  function isAdminName(n) {
    const s = String(n || '').trim();
    return s === ADMIN_DISPLAY_NAME || s === 'محمد سمیع اللہ' || s === 'ایڈمن';
  }

  /* واٹس ایپ جیسی ترتیب: جس کا سوال آیا ہو یا جس سے آخری بار بات ہوئی ہو وہ سب سے اوپر */
  function getAdminUsersSorted() {
    const members = readAllRegisteredMembers();
    const dmChats = readDmChats();
    const nameSet = new Set();

    members.forEach(m => {
      if (m && m.name && !isAdminName(m.name)) nameSet.add(m.name);
    });
    Object.keys(dmChats).forEach(u => {
      if (u && !isAdminName(u)) nameSet.add(u);
    });

    const users = Array.from(nameSet).map(name => {
      const mem = members.find(m => m.name === name) || {};
      const ch = dmChats[name] || { city: mem.city || 'بنگلور', messages: [] };
      const msgs = Array.isArray(ch.messages) ? ch.messages : [];
      const lastMsg = msgs.length ? msgs[msgs.length - 1] : null;
      const lastTs = lastMsg ? (Number(lastMsg.timestamp) || Number(String(lastMsg.id || '').replace(/\D/g, '')) || 1) : 0;
      const unreadCount = msgs.filter(m => m.from === 'user' && m.unanswered).length;
      const hasPendingQuestion = unreadCount > 0 || !!(lastMsg && lastMsg.from === 'user');

      return {
        name,
        city: ch.city || mem.city || 'بنگلور',
        messages: msgs,
        lastText: lastMsg ? lastMsg.text : 'ابھی کوئی پیغام نہیں ہوا',
        lastTime: lastMsg ? lastMsg.time : '',
        lastTs,
        unreadCount,
        hasPendingQuestion
      };
    });

    users.sort((a, b) => {
      // 1. جن صارفین کا جواب طلب سوال ہے وہ سب سے اوپر (تازہ ترین سوال پہلے)
      if (a.hasPendingQuestion !== b.hasPendingQuestion) {
        return a.hasPendingQuestion ? -1 : 1;
      }
      // 2. جن سے آخری بار بات ہوئی ہو وہ اوپر (WhatsApp recent order)
      if (a.lastTs !== b.lastTs) {
        return b.lastTs - a.lastTs;
      }
      // 3. باقی نام حروفِ تہجی کے مطابق
      return a.name.localeCompare(b.name, 'ur');
    });

    return users;
  }

  /* عام صارف کے لیے فہرست (صرف اس وقت جب ایڈمن نے اجازت دی ہو) */
  function getUserContactsSorted(viewer) {
    const dmChats = readDmChats();
    const adminCh = dmChats[viewer.name] || { messages: [] };
    const adminMsgs = Array.isArray(adminCh.messages) ? adminCh.messages : [];
    const lastAdminMsg = adminMsgs.length ? adminMsgs[adminMsgs.length - 1] : null;
    const adminTs = lastAdminMsg ? (Number(lastAdminMsg.timestamp) || 1) : 0;

    const list = [
      {
        name: ADMIN_DISPLAY_NAME,
        city: 'ایڈمن • براہِ راست رابطہ',
        isAdminTarget: true,
        lastText: lastAdminMsg ? lastAdminMsg.text : 'ایڈمن سے براہِ راست سوال یا مشورہ کریں',
        lastTime: lastAdminMsg ? lastAdminMsg.time : '',
        lastTs: adminTs + 1 // ایڈمن کو ترجیح
      }
    ];

    if (isUserToUserDmAllowed()) {
      const peerChats = readPeerChats();
      const members = readAllRegisteredMembers();
      members.forEach(m => {
        if (!m || !m.name || isAdminName(m.name) || m.name === viewer.name) return;
        const pKey = getPeerThreadKey(viewer.name, m.name);
        const pCh = peerChats[pKey] || { messages: [] };
        const pMsgs = Array.isArray(pCh.messages) ? pCh.messages : [];
        const lastP = pMsgs.length ? pMsgs[pMsgs.length - 1] : null;
        const pTs = lastP ? (Number(lastP.timestamp) || 1) : 0;

        list.push({
          name: m.name,
          city: m.city || 'بنگلور',
          isAdminTarget: false,
          lastText: lastP ? lastP.text : 'انفرادی گفتگو شروع کریں',
          lastTime: lastP ? lastP.time : '',
          lastTs: pTs
        });
      });
    }

    list.sort((a, b) => {
      if (a.lastTs !== b.lastTs) return b.lastTs - a.lastTs;
      if (a.isAdminTarget !== b.isAdminTarget) return a.isAdminTarget ? -1 : 1;
      return a.name.localeCompare(b.name, 'ur');
    });

    return list;
  }

  const oldStyle = document.getElementById('rabta-wa-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'rabta-wa-styles';
  style.textContent = `
    #mashwara-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: #EFEAE2;
      width: 100%;
    }
    .wa-header { position: sticky; top: 0; z-index: 20; background: #0F5132; color: #FFFFFF; padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; box-shadow: 0 2px 6px rgba(0,0,0,0.08); }
    .wa-back-btn { background: rgba(255,255,255,0.14); color: #FFFFFF; border: 1px solid rgba(255,255,255,0.22); border-radius: 999px; padding: 5px 12px; font-family: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .wa-head-info { flex: 1; text-align: center; min-width: 0; }
    .wa-head-info h2 { font-size: 16px; font-weight: 800; line-height: 1.25; margin: 0; color: #FFFFFF; }
    .wa-head-info span { display: block; font-size: 11px; color: rgba(255,255,255,0.84); margin-top: 1px; }
    .wa-top-strip { background: #FFFFFF; border-bottom: 1px solid #E5E0D8; padding: 8px 10px; display: flex; align-items: center; justify-content: center; gap: 6px; flex-wrap: wrap; }
    .wa-pill-btn { background: #E7F4EC; color: #0F5132; border: 1px solid #C5E2D0; border-radius: 999px; padding: 5px 10px; font-family: inherit; font-size: 11.5px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
    .wa-pill-btn.closed, .wa-pill-btn.muted { background: #FDECEC; color: #B42318; border-color: #F6CACA; }
    .wa-locked-banner { background: #FDF3D6; color: #7C5200; border-bottom: 1px solid #EAD396; padding: 7px 12px; font-size: 12px; font-weight: 700; text-align: center; }
    .wa-tabs { display: grid; grid-template-columns: 1fr 1fr; background: #FFFFFF; border-bottom: 1px solid #E2DDD4; }
    .wa-tab { padding: 10px 8px; background: transparent; border: none; border-bottom: 3px solid transparent; font-family: inherit; font-size: 13px; font-weight: 800; color: #5C6B63; cursor: pointer; }
    .wa-tab.active { color: #0F5132; border-bottom-color: #0F5132; background: #F9FCFA; }
    .wa-members-drawer { background: #FFFFFF; border-bottom: 1px solid #E2DDD4; padding: 10px 14px; }
    .wa-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
    .wa-chip { background: #F2F6F4; border: 1px solid #DCE7E0; color: #1A2E24; border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: 700; }
    .wa-chip small { color: #64786D; font-weight: 600; font-size: 11px; }
    .wa-inline-add { display: flex; gap: 6px; }
    .wa-mini-inp { flex: 1; padding: 7px 11px; border: 1px solid #D4DFD8; border-radius: 999px; background: #FAFDFB; font-family: inherit; font-size: 12.5px; color: #162920; outline: none; min-width: 0; }
    .wa-chat-area { flex: 1; padding: 14px 14px 86px; display: flex; flex-direction: column; gap: 10px; max-width: 760px; width: 100%; margin: 0 auto; box-sizing: border-box; }
    .wa-bubble { max-width: 82%; border-radius: 14px; padding: 8px 12px 6px; box-shadow: 0 1px 2px rgba(0,0,0,0.08); position: relative; word-wrap: break-word; }
    .wa-bubble.incoming { align-self: flex-start; background: #FFFFFF; color: #162920; border-top-right-radius: 4px; }
    .wa-bubble.outgoing { align-self: flex-end; background: #DCF8C6; color: #12261C; border-top-left-radius: 4px; }
    .wa-sender-tag { font-size: 11.5px; font-weight: 800; color: #0F5132; margin-bottom: 2px; }
    .wa-sender-tag span { color: #6A7C72; font-weight: 600; font-size: 10.5px; }
    .wa-msg-body { font-size: 13.5px; line-height: 1.75; white-space: pre-line; }
    .wa-msg-time { font-size: 10px; color: #6C7A72; text-align: left; margin-top: 2px; }
    .wa-user-card { background: #FFFFFF; border-radius: 14px; padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; cursor: pointer; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border-right: 4px solid transparent; transition: background 0.15s ease; }
    .wa-user-card:active { background: #F4F9F6; }
    .wa-user-card.pending { border-right-color: #0F5132; background: #F7FCF9; }
    .wa-user-card.admin-card { border-right-color: #C59326; background: #FFFDF7; }
    .wa-user-title { font-size: 13.5px; font-weight: 800; color: #162920; }
    .wa-user-title small { color: #6C7A72; font-weight: 600; font-size: 11.5px; }
    .wa-user-last { font-size: 12px; color: #5B6D63; margin-top: 2px; max-width: 240px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .wa-q-badge { background: #0F5132; color: #FFFFFF; font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; white-space: nowrap; }
    .wa-input-dock { position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 430px; z-index: 25; background: #F0ECE5; border-top: 1px solid #DFD9CE; padding: 8px 12px; }
    .wa-input-inner { max-width: 760px; margin: 0 auto; display: flex; align-items: center; gap: 8px; }
    .wa-pill-box { flex: 1; background: #FFFFFF; border-radius: 999px; padding: 6px 14px; display: flex; align-items: center; box-shadow: 0 1px 2px rgba(0,0,0,0.06); }
    .wa-pill-box input { width: 100%; border: none; background: transparent; font-family: inherit; font-size: 13.5px; color: #162920; outline: none; }
    .wa-send-circle { width: 42px; height: 42px; border-radius: 50%; border: none; background: #0F5132; color: #FFFFFF; font-size: 17px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0; box-shadow: 0 2px 5px rgba(15,81,50,0.25); }
    .wa-send-circle:disabled { background: #9BB0A5; cursor: not-allowed; }
    body.dark-theme #mashwara-screen { background: #0B1410 !important; }
    body.dark-theme .wa-top-strip, body.dark-theme .wa-tabs, body.dark-theme .wa-members-drawer, body.dark-theme .wa-user-card { background: #15221C !important; border-color: #25382F !important; color: #E5F0EA !important; }
    body.dark-theme .wa-bubble.incoming { background: #1C2D25 !important; color: #EAF3EE !important; }
    body.dark-theme .wa-bubble.outgoing { background: #1E4D36 !important; color: #F1FAF5 !important; }
    body.dark-theme .wa-input-dock { background: #13201A !important; border-color: #25382F !important; }
    body.dark-theme .wa-pill-box { background: #1D2E26 !important; }
    body.dark-theme .wa-pill-box input, body.dark-theme .wa-user-title { color: #EAF3EE !important; }
  `;
  document.head.appendChild(style);

  function ensureScreenMounted() {
    const shell = document.querySelector('.app-shell') || document.body;
    let scr = document.getElementById('mashwara-screen');
    if (!scr) {
      scr = document.createElement('section');
      scr.id = 'mashwara-screen';
      scr.className = 'hidden';
      scr.innerHTML = `
        <header class="wa-header">
          <button type="button" class="wa-back-btn" id="wa-back-btn" onclick="AdminRabtaModule.onBack()">&#8594; واپس</button>
          <div class="wa-head-info">
            <h2 id="wa-title">مشورہ و پیغامات</h2>
            <span id="wa-subtitle">اجتماعی گروپ اور انفرادی چیٹ</span>
          </div>
          <span style="width:56px;"></span>
        </header>
        <div id="wa-top-controls"></div>
        <div class="wa-tabs" id="wa-main-tabs">
          <button type="button" id="wa-tab-group" class="wa-tab active" onclick="AdminRabtaModule.switchTab('group')">اجتماعی گروپ</button>
          <button type="button" id="wa-tab-dm" class="wa-tab" onclick="AdminRabtaModule.switchTab('dm')">انفرادی چیٹ</button>
        </div>
        <div id="wa-members-panel" class="wa-members-drawer hidden"></div>
        <div id="wa-chat-area" class="wa-chat-area"></div>
        <div id="wa-dock" class="wa-input-dock"></div>
      `;
      shell.appendChild(scr);
    }
    return scr;
  }

  ensureScreenMounted();

  function showOnlyScreen(keepId) {
    document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
      if (!el.id || el.id === 'lock-screen' || el.id === 'login-screen') return;
      el.style.display = '';
      if (keepId && el.id === keepId) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
    if (window.ZikrGridModule && typeof window.ZikrGridModule.hide === 'function') {
      window.ZikrGridModule.hide();
    }
    if (window.ProfileAboutModule && typeof window.ProfileAboutModule.hide === 'function') {
      window.ProfileAboutModule.hide();
    }
  }

  window.AdminRabtaModule = {
    open() {
      ensureScreenMounted();
      showOnlyScreen('mashwara-screen');
      this.render();
      window.scrollTo(0, 0);
    },
    hide() {
      const scr = document.getElementById('mashwara-screen');
      if (scr) {
        scr.classList.add('hidden');
        scr.style.display = '';
      }
    },
    onBack() {
      const viewer = getCurrentViewer();
      const tab = localStorage.getItem(KEY_ACTIVE_TAB) || 'group';
      const activeUser = localStorage.getItem(KEY_ACTIVE_USER) || '';

      if (tab === 'dm' && activeUser) {
        localStorage.removeItem(KEY_ACTIVE_USER);
        // اگر عام صارف ہے اور باہمی چیٹ کی اجازت نہیں ہے تو سیدھا ہوم یا گروپ پر جائیں
        if (!viewer.isAdmin && !isUserToUserDmAllowed()) {
          localStorage.setItem(KEY_ACTIVE_TAB, 'group');
          this.render();
          return;
        }
        this.render();
        return;
      }

      showOnlyScreen('home-screen');
      if (typeof window.updateHomeSummary === 'function') window.updateHomeSummary();
      if (typeof window.applyNaseehatTimeTheme === 'function') window.applyNaseehatTimeTheme();
    },
    switchTab(tab) {
      const viewer = getCurrentViewer();
      localStorage.setItem(KEY_ACTIVE_TAB, tab);
      if (tab === 'group') {
        localStorage.removeItem(KEY_ACTIVE_USER);
      } else if (!viewer.isAdmin && !isUserToUserDmAllowed()) {
        // عام صارف کے لیے دیگر صارفین چھپے ہیں، اس لیے براہِ راست ایڈمن کی چیٹ کھلے گی
        localStorage.setItem(KEY_ACTIVE_USER, ADMIN_DISPLAY_NAME);
      } else {
        localStorage.removeItem(KEY_ACTIVE_USER);
      }
      this.render();
    },
    toggleMembersPermission() {
      const viewer = getCurrentViewer();
      if (!viewer.isAdmin) return;
      const next = !isMembersViewAllowed();
      setMembersViewAllowed(next);
      this.render();
      notify(next ? 'شرکاء کی فہرست دکھا دی گئی' : 'شرکاء کی فہرست چھپا دی گئی');
    },
    toggleUserToUserDm() {
      const viewer = getCurrentViewer();
      if (!viewer.isAdmin) return;
      const next = !isUserToUserDmAllowed();
      setUserToUserDmAllowed(next);
      this.render();
      notify(next ? 'عام صارفین کو باہمی انفرادی چیٹ کی اجازت دے دی گئی' : 'عام صارفین کے لیے باہمی انفرادی چیٹ بند کر دی گئی');
    },
    toggleGroupOpen() {
      const viewer = getCurrentViewer();
      if (!viewer.isAdmin) {
        notify('صرف ایڈمن ہی گروپ اوپن یا بند کر سکتے ہیں');
        return;
      }
      const next = !isGroupOpen();
      setGroupOpen(next);
      this.render();
      notify(next ? 'اجتماعی گروپ اوپن کر دیا گیا' : 'اجتماعی گروپ بند کر دیا گیا');
    },
    addMember() {
      const viewer = getCurrentViewer();
      if (!viewer.isAdmin) return;
      const nameEl = document.getElementById('wa-new-mem-name');
      const cityEl = document.getElementById('wa-new-mem-city');
      const name = ((nameEl && nameEl.value) || '').trim();
      const city = ((cityEl && cityEl.value) || '').trim() || 'بنگلور';
      if (!name) {
        notify('نام لکھیں');
        return;
      }
      const list = readAllRegisteredMembers();
      if (!list.some(m => m.name === name)) {
        list.push({ name, city, role: 'رکن' });
        writeMembers(list);
      }
      const dm = readDmChats();
      if (!dm[name]) {
        dm[name] = { city, messages: [] };
        writeDmChats(dm);
      }
      if (nameEl) nameEl.value = '';
      if (cityEl) cityEl.value = '';
      this.render();
      notify('رکن شامل ہو گیا');
    },
    sendGroupMessage() {
      const viewer = getCurrentViewer();
      if (!isGroupOpen() && !viewer.isAdmin) {
        notify('گروپ اس وقت ایڈمن کی طرف سے بند ہے');
        return;
      }
      const inp = document.getElementById('wa-group-input');
      const text = ((inp && inp.value) || '').trim();
      if (!text) return;

      const list = readGroupMsgs();
      list.push({
        id: 'gm_' + Date.now(),
        sender: viewer.name,
        city: viewer.city || 'بنگلور',
        isAdminSender: !!viewer.isAdmin,
        text,
        time: nowTime(),
        timestamp: Date.now()
      });
      writeGroupMsgs(list);
      if (inp) inp.value = '';
      this.renderGroupView();
      window.scrollTo(0, document.body.scrollHeight);
    },
    openUserChat(targetName) {
      localStorage.setItem(KEY_ACTIVE_USER, targetName);
      localStorage.setItem(KEY_ACTIVE_TAB, 'dm');
      this.render();
    },
    sendDirectMessage(targetName) {
      const viewer = getCurrentViewer();
      const inp = document.getElementById('wa-dm-input');
      const text = ((inp && inp.value) || '').trim();
      if (!text) return;

      const ts = Date.now();
      const tStr = nowTime();

      if (viewer.isAdmin) {
        // ایڈمن کی طرف سے صارف کو جواب
        const dm = readDmChats();
        if (!dm[targetName]) dm[targetName] = { city: 'بنگلور', messages: [] };
        const msgs = dm[targetName].messages || [];
        msgs.forEach(m => { if (m.from === 'user') m.unanswered = false; });
        msgs.push({
          id: 'dm_' + ts,
          from: 'admin',
          text,
          time: tStr,
          timestamp: ts,
          unanswered: false
        });
        dm[targetName].messages = msgs;
        writeDmChats(dm);
        if (inp) inp.value = '';
        this.renderSingleChatView(targetName);
      } else if (isAdminName(targetName)) {
        // عام صارف کی طرف سے ایڈمن کو سوال / پیغام
        const dm = readDmChats();
        if (!dm[viewer.name]) dm[viewer.name] = { city: viewer.city || 'بنگلور', messages: [] };
        const msgs = dm[viewer.name].messages || [];
        msgs.push({
          id: 'dm_' + ts,
          from: 'user',
          text,
          time: tStr,
          timestamp: ts,
          unanswered: true
        });
        dm[viewer.name].messages = msgs;
        writeDmChats(dm);
        if (inp) inp.value = '';
        this.renderSingleChatView(ADMIN_DISPLAY_NAME);
      } else {
        // عام صارف کی طرف سے دوسرے صارف کو (صرف ایڈمن کی اجازت ہونے پر)
        if (!isUserToUserDmAllowed()) {
          notify('باہمی انفرادی چیٹ کی اجازت نہیں ہے');
          return;
        }
        const pKey = getPeerThreadKey(viewer.name, targetName);
        const peer = readPeerChats();
        if (!peer[pKey]) peer[pKey] = { messages: [] };
        peer[pKey].messages.push({
          id: 'pm_' + ts,
          sender: viewer.name,
          text,
          time: tStr,
          timestamp: ts
        });
        writePeerChats(peer);
        if (inp) inp.value = '';
        this.renderSingleChatView(targetName);
      }

      window.scrollTo(0, document.body.scrollHeight);
    },
    render() {
      ensureScreenMounted();
      const viewer = getCurrentViewer();
      const tab = localStorage.getItem(KEY_ACTIVE_TAB) || 'group';
      let activeUser = localStorage.getItem(KEY_ACTIVE_USER) || '';

      // حفاظت: اگر عام صارف ہے اور باہمی چیٹ بند ہے تو کسی دوسرے صارف کی چیٹ نہ کھل سکے
      if (!viewer.isAdmin && tab === 'dm' && !isUserToUserDmAllowed()) {
        activeUser = ADMIN_DISPLAY_NAME;
        localStorage.setItem(KEY_ACTIVE_USER, ADMIN_DISPLAY_NAME);
      }

      const titleEl = document.getElementById('wa-title');
      const subEl = document.getElementById('wa-subtitle');
      const tabsEl = document.getElementById('wa-main-tabs');

      document.getElementById('wa-tab-group').classList.toggle('active', tab === 'group');
      document.getElementById('wa-tab-dm').classList.toggle('active', tab === 'dm');

      if (tab === 'group') {
        tabsEl.classList.remove('hidden');
        if (titleEl) titleEl.textContent = 'مشورہ و پیغامات';
        if (subEl) subEl.textContent = 'اجتماعی گروپ';
        this.renderGroupView();
      } else if (!viewer.isAdmin && !isUserToUserDmAllowed()) {
        // عام صارف (بغیر باہمی اجازت): ٹیبز دکھیں، مگر نیچے صرف ایڈمن سے براہِ راست گفتگو ہو
        tabsEl.classList.remove('hidden');
        document.getElementById('wa-top-controls').innerHTML = '';
        document.getElementById('wa-members-panel').classList.add('hidden');
        if (titleEl) titleEl.textContent = ADMIN_DISPLAY_NAME;
        if (subEl) subEl.textContent = 'ایڈمن سے براہِ راست انفرادی گفتگو';
        this.renderSingleChatView(ADMIN_DISPLAY_NAME);
      } else if (activeUser) {
        tabsEl.classList.add('hidden');
        document.getElementById('wa-top-controls').innerHTML = '';
        document.getElementById('wa-members-panel').classList.add('hidden');
        const dm = readDmChats();
        const city = isAdminName(activeUser)
          ? 'ایڈمن • براہِ راست رابطہ'
          : ((dm[activeUser] && dm[activeUser].city) || 'بنگلور');
        if (titleEl) titleEl.textContent = activeUser;
        if (subEl) subEl.textContent = city;
        this.renderSingleChatView(activeUser);
      } else {
        tabsEl.classList.remove('hidden');
        document.getElementById('wa-top-controls').innerHTML = '';
        document.getElementById('wa-members-panel').classList.add('hidden');
        if (titleEl) titleEl.textContent = 'مشورہ و پیغامات';
        if (subEl) subEl.textContent = viewer.isAdmin ? 'انفرادی چیٹ • سوالات اور حالیہ گفتگو اوپر' : 'انفرادی چیٹ';
        this.renderUsersListView();
      }
    },
    renderMembersPanel() {
      const viewer = getCurrentViewer();
      const panel = document.getElementById('wa-members-panel');
      if (!viewer.isAdmin || !isMembersViewAllowed()) {
        panel.classList.add('hidden');
        panel.innerHTML = '';
        return;
      }
      const members = readAllRegisteredMembers();
      const chips = members.map(m =>
        `<span class="wa-chip">${escapeHtml(m.name)} <small>• ${escapeHtml(m.city || 'بنگلور')}</small></span>`
      ).join('');
      panel.innerHTML = `
        <div class="wa-chips">${chips}</div>
        <div class="wa-inline-add">
          <input id="wa-new-mem-name" class="wa-mini-inp" type="text" placeholder="نئے شریک کا نام..." />
          <input id="wa-new-mem-city" class="wa-mini-inp" type="text" placeholder="شہر..." style="max-width:120px;" />
          <button type="button" class="wa-pill-btn" onclick="AdminRabtaModule.addMember()">+ شامل</button>
        </div>
      `;
      panel.classList.remove('hidden');
    },
    renderGroupView() {
      const viewer = getCurrentViewer();
      const openState = isGroupOpen();
      const allowedMembers = isMembersViewAllowed();
      const allowedUserDm = isUserToUserDmAllowed();
      const msgs = readGroupMsgs();

      if (viewer.isAdmin) {
        document.getElementById('wa-top-controls').innerHTML = `
          <div class="wa-top-strip">
            <button type="button" class="wa-pill-btn ${openState ? '' : 'closed'}" onclick="AdminRabtaModule.toggleGroupOpen()">
              ${openState ? 'گروپ کھلا ہے • بند کریں' : 'گروپ بند ہے • اوپن کریں'}
            </button>
            <button type="button" class="wa-pill-btn ${allowedUserDm ? '' : 'muted'}" onclick="AdminRabtaModule.toggleUserToUserDm()">
              ${allowedUserDm ? 'باہمی انفرادی چیٹ: اجازت ہے' : 'باہمی انفرادی چیٹ: بند ہے'}
            </button>
            <button type="button" class="wa-pill-btn ${allowedMembers ? '' : 'muted'}" onclick="AdminRabtaModule.toggleMembersPermission()">
              ${allowedMembers ? 'شرکاء: ظاہر' : 'شرکاء: مخفی'}
            </button>
          </div>
        `;
      } else {
        document.getElementById('wa-top-controls').innerHTML = openState
          ? ''
          : `<div class="wa-locked-banner">گروپ اس وقت ایڈمن کی طرف سے بند ہے — صرف ایڈمن ہی گروپ اوپن کر سکتے ہیں</div>`;
      }

      this.renderMembersPanel();

      document.getElementById('wa-chat-area').innerHTML = msgs.map(m => {
        const outgoing = viewer.isAdmin
          ? (!!m.isAdminSender || isAdminName(m.sender))
          : (String(m.sender || '').trim() === viewer.name);
        return `
          <div class="wa-bubble ${outgoing ? 'outgoing' : 'incoming'}">
            ${outgoing ? '' : `<div class="wa-sender-tag">${escapeHtml(m.sender)} <span>• ${escapeHtml(m.city || 'بنگلور')}</span></div>`}
            <div class="wa-msg-body">${escapeHtml(m.text)}</div>
            <div class="wa-msg-time">${escapeHtml(m.time || '')}</div>
          </div>
        `;
      }).join('');

      const canType = viewer.isAdmin || openState;
      document.getElementById('wa-dock').innerHTML = `
        <div class="wa-input-inner">
          <div class="wa-pill-box">
            <input id="wa-group-input" type="text" placeholder="${canType ? 'گروپ میں پیغام لکھیں...' : 'گروپ بند ہے (صرف ایڈمن کھول سکتے ہیں)'}" ${canType ? '' : 'disabled'} onkeydown="if(event.key==='Enter') AdminRabtaModule.sendGroupMessage()" />
          </div>
          <button type="button" class="wa-send-circle" ${canType ? '' : 'disabled'} onclick="AdminRabtaModule.sendGroupMessage()">&#10148;</button>
        </div>
      `;
    },
    renderUsersListView() {
      const viewer = getCurrentViewer();
      const users = viewer.isAdmin ? getAdminUsersSorted() : getUserContactsSorted(viewer);

      document.getElementById('wa-chat-area').innerHTML = users.length
        ? users.map(u => `
            <div class="wa-user-card ${u.hasPendingQuestion ? 'pending' : (u.isAdminTarget ? 'admin-card' : '')}" onclick="AdminRabtaModule.openUserChat('${escapeHtml(u.name)}')">
              <div style="min-width:0; flex:1;">
                <div class="wa-user-title">${escapeHtml(u.name)} <small>• ${escapeHtml(u.city)}</small></div>
                <div class="wa-user-last">${escapeHtml(u.lastText)}</div>
              </div>
              <div style="flex-shrink:0; text-align:left;">
                ${u.hasPendingQuestion
                  ? `<span class="wa-q-badge">${u.unreadCount > 1 ? ('نیا سوال (' + u.unreadCount + ')') : 'سوال آیا ہے'}</span>`
                  : `<span style="font-size:11px; color:#74857C;">${escapeHtml(u.lastTime)}</span>`}
              </div>
            </div>
          `).join('')
        : `<div style="text-align:center; color:#6B7C73; font-size:13px; padding:24px;">ابھی کوئی صارف درج نہیں ہے</div>`;

      document.getElementById('wa-dock').innerHTML = '';
    },
    renderSingleChatView(targetName) {
      const viewer = getCurrentViewer();
      let msgs = [];

      if (viewer.isAdmin) {
        const dm = readDmChats();
        const ch = dm[targetName] || { messages: [] };
        msgs = Array.isArray(ch.messages) ? ch.messages : [];
      } else if (isAdminName(targetName)) {
        const dm = readDmChats();
        const ch = dm[viewer.name] || { messages: [] };
        msgs = Array.isArray(ch.messages) ? ch.messages : [];
      } else {
        const pKey = getPeerThreadKey(viewer.name, targetName);
        const peer = readPeerChats();
        const ch = peer[pKey] || { messages: [] };
        msgs = Array.isArray(ch.messages) ? ch.messages : [];
      }

      document.getElementById('wa-chat-area').innerHTML = msgs.length
        ? msgs.map(m => {
            let outgoing = false;
            if (viewer.isAdmin) {
              outgoing = m.from === 'admin';
            } else if (isAdminName(targetName)) {
              outgoing = m.from === 'user';
            } else {
              outgoing = String(m.sender || '').trim() === viewer.name;
            }
            return `
              <div class="wa-bubble ${outgoing ? 'outgoing' : 'incoming'}">
                <div class="wa-msg-body">${escapeHtml(m.text)}</div>
                <div class="wa-msg-time">${escapeHtml(m.time || '')}</div>
              </div>
            `;
          }).join('')
        : `<div style="text-align:center; color:#6B7C73; font-size:13px; padding:24px;">کوئی پیغام نہیں، نیچے اپنا پیغام یا سوال لکھیں</div>`;

      document.getElementById('wa-dock').innerHTML = `
        <div class="wa-input-inner">
          <div class="wa-pill-box">
            <input id="wa-dm-input" type="text" placeholder="پیغام لکھیں..." onkeydown="if(event.key==='Enter') AdminRabtaModule.sendDirectMessage('${escapeHtml(targetName)}')" />
          </div>
          <button type="button" class="wa-send-circle" onclick="AdminRabtaModule.sendDirectMessage('${escapeHtml(targetName)}')">&#10148;</button>
        </div>
      `;
    }
  };

  window.openRabtaScreen = function () { AdminRabtaModule.open(); };
  window.openMashwaraScreen = function () { AdminRabtaModule.open(); };
  window.openChatScreen = function () { AdminRabtaModule.open(); };

  const prevOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && /(مشورہ|پیغامات|رابطہ|rabta|mashwara|chat)/i.test(name)) {
      AdminRabtaModule.open();
      return;
    }
    AdminRabtaModule.hide();
    if (typeof prevOpenModule === 'function') prevOpenModule(name);
  };

  const prevLogoutApp = window.logoutApp;
  window.logoutApp = function () {
    AdminRabtaModule.hide();
    if (typeof prevLogoutApp === 'function') prevLogoutApp();
  };
})();