(function () {
  const KEY_GROUP_OPEN = 'muhasaba_rabta_group_open_v1';
  const KEY_ALLOW_MEMBERS_VIEW = 'muhasaba_rabta_allow_members_view_v1';
  const KEY_GROUP_MSGS = 'muhasaba_rabta_group_msgs_v1';
  const KEY_GROUP_MEMBERS = 'muhasaba_rabta_group_members_v1';
  const KEY_DM_CHATS = 'muhasaba_rabta_dm_chats_v1';
  const KEY_ACTIVE_TAB = 'muhasaba_rabta_active_tab_v1';
  const KEY_ACTIVE_USER = 'muhasaba_rabta_active_user_v1';

  const DEFAULT_MEMBERS = [
    { name: 'محمد سمیع اللہ', city: 'بنگلور', role: 'ایڈمن' },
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
      isSelf: false,
      text: 'السلام علیکم! کیا حال ہے؟ آج کی نشست کا کیا وقت ہے؟',
      time: '10:15 AM'
    },
    {
      id: 'gm_2',
      sender: 'محمد سمیع اللہ',
      city: 'بنگلور',
      isSelf: true,
      text: 'وعلیکم السلام، الحمد للہ سب ٹھیک ہے، وقت شام مغرب کے بعد رکھا گیا ہے۔',
      time: '10:16 AM'
    },
    {
      id: 'gm_3',
      sender: 'شعیب صاحب',
      city: 'میسور',
      isSelf: false,
      text: 'جی بہت بہتر، ان شاء اللہ وقت پر حاضر ہوں گے۔',
      time: '10:18 AM'
    }
  ];

  const DEFAULT_DM_CHATS = {
    'سفیان صاحب': {
      city: 'بنگلور',
      messages: [
        { id: 'd1', from: 'user', text: 'السلام علیکم، کیا کل کی نشست کا وقت یہی رہے گا؟', time: '10:05 AM', unanswered: false },
        { id: 'd2', from: 'admin', text: 'وعلیکم السلام، جی ان شاء اللہ وقت وہی رہے گا۔', time: '10:12 AM', unanswered: false }
      ]
    },
    'شعیب صاحب': {
      city: 'میسور',
      messages: [
        { id: 'd3', from: 'user', text: 'السلام علیکم، نئے ساتھی کے اندراج کے لیے کیا تفصیل درکار ہوگی؟', time: '11:20 AM', unanswered: true }
      ]
    },
    'ساعد اللہ صاحب': {
      city: 'ہبلی',
      messages: [
        { id: 'd4', from: 'user', text: 'السلام علیکم، ہفتہ وار جائزے کی رپورٹ کب تک بھیجنی ہے؟', time: '12:05 PM', unanswered: true }
      ]
    },
    'طارق محمود': {
      city: 'حیدرآباد',
      messages: []
    },
    'عبداللہ قاسمی': {
      city: 'منگلور',
      messages: []
    }
  };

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

  function readMembers() {
    try {
      const raw = localStorage.getItem(KEY_GROUP_MEMBERS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) {}
    return DEFAULT_MEMBERS.slice();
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
    return JSON.parse(JSON.stringify(DEFAULT_DM_CHATS));
  }

  function writeDmChats(obj) {
    localStorage.setItem(KEY_DM_CHATS, JSON.stringify(obj));
  }

  function getAllUsersSorted() {
    const members = readMembers();
    const dmChats = readDmChats();
    const nameSet = new Set();

    members.forEach(m => {
      if (m && m.name && m.name !== 'محمد سمیع اللہ') nameSet.add(m.name);
    });
    Object.keys(dmChats).forEach(u => {
      if (u && u !== 'محمد سمیع اللہ') nameSet.add(u);
    });

    const users = Array.from(nameSet).map(name => {
      const mem = members.find(m => m.name === name) || {};
      const ch = dmChats[name] || { city: mem.city || 'بنگلور', messages: [] };
      const msgs = Array.isArray(ch.messages) ? ch.messages : [];
      const userMsgs = msgs.filter(m => m.from === 'user');
      const lastMsg = msgs.length ? msgs[msgs.length - 1] : null;
      const hasPendingQuestion = userMsgs.some(m => m.unanswered) || (lastMsg && lastMsg.from === 'user');
      const hasAnyQuestion = userMsgs.length > 0;

      return {
        name,
        city: ch.city || mem.city || 'بنگلور',
        messages: msgs,
        lastText: lastMsg ? lastMsg.text : 'ابھی کوئی پیغام نہیں ہوا',
        lastTime: lastMsg ? lastMsg.time : '',
        hasPendingQuestion,
        hasAnyQuestion
      };
    });

    users.sort((a, b) => {
      if (a.hasPendingQuestion !== b.hasPendingQuestion) return a.hasPendingQuestion ? -1 : 1;
      if (a.hasAnyQuestion !== b.hasAnyQuestion) return a.hasAnyQuestion ? -1 : 1;
      return a.name.localeCompare(b.name, 'ur');
    });

    return users;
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
    .wa-head-info span { display: block; font-size: 11px; color: rgba(255,255,255,0.82); margin-top: 1px; }
    .wa-top-strip { background: #FFFFFF; border-bottom: 1px solid #E5E0D8; padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .wa-pill-btn { background: #E7F4EC; color: #0F5132; border: 1px solid #C5E2D0; border-radius: 999px; padding: 5px 12px; font-family: inherit; font-size: 12px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }
    .wa-pill-btn.closed, .wa-pill-btn.muted { background: #FDECEC; color: #B42318; border-color: #F6CACA; }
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
    .wa-bubble { max-width: 80%; border-radius: 14px; padding: 8px 12px 6px; box-shadow: 0 1px 2px rgba(0,0,0,0.08); position: relative; word-wrap: break-word; }
    .wa-bubble.incoming { align-self: flex-start; background: #FFFFFF; color: #162920; border-top-right-radius: 4px; }
    .wa-bubble.outgoing { align-self: flex-end; background: #DCF8C6; color: #12261C; border-top-left-radius: 4px; }
    .wa-sender-tag { font-size: 11.5px; font-weight: 800; color: #0F5132; margin-bottom: 2px; }
    .wa-sender-tag span { color: #6A7C72; font-weight: 600; font-size: 10.5px; }
    .wa-msg-body { font-size: 13.5px; line-height: 1.75; white-space: pre-line; }
    .wa-msg-time { font-size: 10px; color: #6C7A72; text-align: left; margin-top: 2px; }
    .wa-user-card { background: #FFFFFF; border-radius: 14px; padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; cursor: pointer; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border-right: 4px solid transparent; }
    .wa-user-card.pending { border-right-color: #0F5132; background: #F8FDF9; }
    .wa-user-title { font-size: 13.5px; font-weight: 800; color: #162920; }
    .wa-user-title small { color: #6C7A72; font-weight: 600; font-size: 11.5px; }
    .wa-user-last { font-size: 12px; color: #5B6D63; margin-top: 2px; }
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
      const tab = localStorage.getItem(KEY_ACTIVE_TAB) || 'group';
      const activeUser = localStorage.getItem(KEY_ACTIVE_USER) || '';
      if (tab === 'dm' && activeUser) {
        localStorage.removeItem(KEY_ACTIVE_USER);
        this.render();
        return;
      }
      showOnlyScreen('home-screen');
      if (typeof window.updateHomeSummary === 'function') window.updateHomeSummary();
      if (typeof window.applyNaseehatTimeTheme === 'function') window.applyNaseehatTimeTheme();
    },
    switchTab(tab) {
      localStorage.setItem(KEY_ACTIVE_TAB, tab);
      if (tab === 'group') localStorage.removeItem(KEY_ACTIVE_USER);
      this.render();
    },
    toggleMembersPermission() {
      const next = !isMembersViewAllowed();
      setMembersViewAllowed(next);
      this.render();
      notify(next ? 'شرکاء کی فہرست دکھانے کی اجازت دے دی گئی' : 'شرکاء کی فہرست چھپا دی گئی');
    },
    toggleGroupOpen() {
      const next = !isGroupOpen();
      setGroupOpen(next);
      this.render();
      notify(next ? 'گروپ اوپن کر دیا گیا' : 'گروپ بند کر دیا گیا');
    },
    addMember() {
      const nameEl = document.getElementById('wa-new-mem-name');
      const cityEl = document.getElementById('wa-new-mem-city');
      const name = ((nameEl && nameEl.value) || '').trim();
      const city = ((cityEl && cityEl.value) || '').trim() || 'بنگلور';
      if (!name) {
        notify('نام لکھیں');
        return;
      }
      const list = readMembers();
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
      if (!isGroupOpen()) {
        notify('گروپ اس وقت بند ہے');
        return;
      }
      const inp = document.getElementById('wa-group-input');
      const text = ((inp && inp.value) || '').trim();
      if (!text) return;

      const list = readGroupMsgs();
      list.push({
        id: 'gm_' + Date.now(),
        sender: 'محمد سمیع اللہ',
        city: 'بنگلور',
        isSelf: true,
        text,
        time: nowTime()
      });
      writeGroupMsgs(list);
      if (inp) inp.value = '';
      this.renderGroupView();
      window.scrollTo(0, document.body.scrollHeight);
    },
    openUserChat(userName) {
      localStorage.setItem(KEY_ACTIVE_USER, userName);
      localStorage.setItem(KEY_ACTIVE_TAB, 'dm');
      this.render();
    },
    sendDirectMessage(userName) {
      const inp = document.getElementById('wa-dm-input');
      const text = ((inp && inp.value) || '').trim();
      if (!text) return;

      const dm = readDmChats();
      if (!dm[userName]) dm[userName] = { city: 'بنگلور', messages: [] };
      const msgs = dm[userName].messages || [];
      msgs.forEach(m => { if (m.from === 'user') m.unanswered = false; });
      msgs.push({
        id: 'dm_' + Date.now(),
        from: 'admin',
        text,
        time: nowTime(),
        unanswered: false
      });
      dm[userName].messages = msgs;
      writeDmChats(dm);
      if (inp) inp.value = '';
      this.renderSingleUserView(userName);
      window.scrollTo(0, document.body.scrollHeight);
    },
    render() {
      ensureScreenMounted();
      const tab = localStorage.getItem(KEY_ACTIVE_TAB) || 'group';
      const activeUser = localStorage.getItem(KEY_ACTIVE_USER) || '';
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
      } else if (activeUser) {
        tabsEl.classList.add('hidden');
        document.getElementById('wa-top-controls').innerHTML = '';
        document.getElementById('wa-members-panel').classList.add('hidden');
        const dm = readDmChats();
        const city = (dm[activeUser] && dm[activeUser].city) || 'بنگلور';
        if (titleEl) titleEl.textContent = activeUser;
        if (subEl) subEl.textContent = city;
        this.renderSingleUserView(activeUser);
      } else {
        tabsEl.classList.remove('hidden');
        document.getElementById('wa-top-controls').innerHTML = '';
        document.getElementById('wa-members-panel').classList.add('hidden');
        if (titleEl) titleEl.textContent = 'مشورہ و پیغامات';
        if (subEl) subEl.textContent = 'انفرادی چیٹ • سوالات اوپر';
        this.renderUsersListView();
      }
    },
    renderMembersPanel() {
      const panel = document.getElementById('wa-members-panel');
      const allowed = isMembersViewAllowed();
      if (!allowed) {
        panel.classList.add('hidden');
        panel.innerHTML = '';
        return;
      }
      const members = readMembers();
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
      const openState = isGroupOpen();
      const allowed = isMembersViewAllowed();
      const msgs = readGroupMsgs();

      document.getElementById('wa-top-controls').innerHTML = `
        <div class="wa-top-strip">
          <button type="button" class="wa-pill-btn ${allowed ? '' : 'muted'}" onclick="AdminRabtaModule.toggleMembersPermission()">
            ${allowed ? 'شرکاء کی فہرست: اجازت ہے • چھپائیں' : 'شرکاء کی فہرست: مخفی • اجازت دیں'}
          </button>
          <button type="button" class="wa-pill-btn ${openState ? '' : 'closed'}" onclick="AdminRabtaModule.toggleGroupOpen()">
            ${openState ? 'گروپ کھلا ہے • بند کریں' : 'گروپ بند ہے • اوپن کریں'}
          </button>
        </div>
      `;
      this.renderMembersPanel();

      document.getElementById('wa-chat-area').innerHTML = msgs.map(m => {
        const outgoing = !!m.isSelf;
        return `
          <div class="wa-bubble ${outgoing ? 'outgoing' : 'incoming'}">
            ${outgoing ? '' : `<div class="wa-sender-tag">${escapeHtml(m.sender)} <span>• ${escapeHtml(m.city || 'بنگلور')}</span></div>`}
            <div class="wa-msg-body">${escapeHtml(m.text)}</div>
            <div class="wa-msg-time">${escapeHtml(m.time || '')}</div>
          </div>
        `;
      }).join('');

      document.getElementById('wa-dock').innerHTML = `
        <div class="wa-input-inner">
          <div class="wa-pill-box">
            <input id="wa-group-input" type="text" placeholder="${openState ? 'پیغام لکھیں...' : 'گروپ اس وقت بند ہے'}" ${openState ? '' : 'disabled'} onkeydown="if(event.key==='Enter') AdminRabtaModule.sendGroupMessage()" />
          </div>
          <button type="button" class="wa-send-circle" ${openState ? '' : 'disabled'} onclick="AdminRabtaModule.sendGroupMessage()">&#10148;</button>
        </div>
      `;
    },
    renderUsersListView() {
      const users = getAllUsersSorted();
      document.getElementById('wa-chat-area').innerHTML = users.map(u => `
        <div class="wa-user-card ${u.hasPendingQuestion ? 'pending' : ''}" onclick="AdminRabtaModule.openUserChat('${escapeHtml(u.name)}')">
          <div>
            <div class="wa-user-title">${escapeHtml(u.name)} <small>• ${escapeHtml(u.city)}</small></div>
            <div class="wa-user-last">${escapeHtml(u.lastText)}</div>
          </div>
          <div>
            ${u.hasPendingQuestion ? `<span class="wa-q-badge">سوال آیا ہے</span>` : `<span style="font-size:11px; color:#74857C;">${escapeHtml(u.lastTime)}</span>`}
          </div>
        </div>
      `).join('');

      document.getElementById('wa-dock').innerHTML = '';
    },
    renderSingleUserView(userName) {
      const dm = readDmChats();
      const ch = dm[userName] || { city: 'بنگلور', messages: [] };
      const msgs = Array.isArray(ch.messages) ? ch.messages : [];

      document.getElementById('wa-chat-area').innerHTML = msgs.length
        ? msgs.map(m => {
            const outgoing = m.from === 'admin';
            return `
              <div class="wa-bubble ${outgoing ? 'outgoing' : 'incoming'}">
                <div class="wa-msg-body">${escapeHtml(m.text)}</div>
                <div class="wa-msg-time">${escapeHtml(m.time || '')}</div>
              </div>
            `;
          }).join('')
        : `<div style="text-align:center; color:#6B7C73; font-size:13px; padding:24px;">کوئی پیغام نہیں، نیچے پیغام لکھیں</div>`;

      document.getElementById('wa-dock').innerHTML = `
        <div class="wa-input-inner">
          <div class="wa-pill-box">
            <input id="wa-dm-input" type="text" placeholder="پیغام لکھیں..." onkeydown="if(event.key==='Enter') AdminRabtaModule.sendDirectMessage('${escapeHtml(userName)}')" />
          </div>
          <button type="button" class="wa-send-circle" onclick="AdminRabtaModule.sendDirectMessage('${escapeHtml(userName)}')">&#10148;</button>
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