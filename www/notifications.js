(function () {
  const APP_BASE_VERSION = '2.9.0';
  const REMOTE_BASE_URL = 'https://muhasaba-e-zindagi.pages.dev';

  const KEY_NOTIFS = 'muhasaba_notifications_v1';
  const KEY_RELEASE = 'muhasaba_app_release_v1';
  const KEY_INSTALLED_VER = 'muhasaba_installed_version_v1';
  const KEY_OTA_ACTIVE = 'muhasaba_ota_active_v1';
  const KEY_READ_IDS = 'muhasaba_notif_read_ids_v1';
  const KEY_SEEN_REPLY_TS = 'muhasaba_notif_seen_admin_reply_ts_v1';
  const KEY_SNAPSHOT_COUNTS = 'muhasaba_notif_snapshot_v1';

  const OTA_MODULE_FILES = [
    'firebase_sync.js',
    'notifications.js',
    'prayers.js',
    'zikr.js',
    'qaza.js',
    'topbar.js',
    'calendar.js',
    'naseehat.js',
    'notes.js',
    'huqooq.js',
    'admin_ahwal.js',
    'admin_ijtimai.js',
    'admin_rabta.js',
    'admin_sathi.js',
    'record_tab.js',
    'profile_about_tab.js',
    'lang.js',
    'admin_qna_fix.js',
    'phase2_hierarchy_module.js',
    'quran.js',
    'ota_patch.css'
  ];

  let selectedComposeType = 'feature';
  let isCheckingUpdate = false;
  let isInstallingUpdate = false;

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function notify(msg) {
    if (typeof window.showToast === 'function') window.showToast(msg);
  }

  function formatUrduDateTime(ts) {
    try {
      const d = new Date(Number(ts) || Date.now());
      let h = d.getHours();
      const m = String(d.getMinutes()).padStart(2, '0');
      const ap = h >= 12 ? 'PM' : 'AM';
      h = h % 12 || 12;
      const day = d.getDate();
      const months = ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'];
      return day + ' ' + months[d.getMonth()] + ' • ' + h + ':' + m + ' ' + ap;
    } catch (e) {
      return '';
    }
  }

  function getViewerInfo() {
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

    let name = (acc && acc.name) ? String(acc.name).trim() : '';
    if (!name) {
      const wEl = document.getElementById('welcome-user-name');
      if (wEl) name = wEl.textContent.replace(/^خوش آمدید،\s*/, '').replace(/^Welcome,\s*/i, '').trim();
    }

    return {
      isAdmin,
      name: isAdmin ? 'منتظمِ اعلیٰ' : (name || 'صارف')
    };
  }

  function compareVersions(a, b) {
    const pa = String(a || '0.0.0').replace(/^v/i, '').split('.').map(x => parseInt(x, 10) || 0);
    const pb = String(b || '0.0.0').replace(/^v/i, '').split('.').map(x => parseInt(x, 10) || 0);
    const len = Math.max(pa.length, pb.length, 3);
    for (let i = 0; i < len; i++) {
      const va = pa[i] || 0;
      const vb = pb[i] || 0;
      if (va > vb) return 1;
      if (va < vb) return -1;
    }
    return 0;
  }

  function getInstalledVersion() {
    const stored = localStorage.getItem(KEY_INSTALLED_VER);
    if (!stored || compareVersions(APP_BASE_VERSION, stored) > 0) {
      localStorage.setItem(KEY_INSTALLED_VER, APP_BASE_VERSION);
      return APP_BASE_VERSION;
    }
    return stored;
  }

  function getRemoteReleaseInfo() {
    try {
      const raw = localStorage.getItem(KEY_RELEASE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.version) return parsed;
      }
    } catch (e) {}
    return {
      version: APP_BASE_VERSION,
      title: 'محاسبۂ زندگی جدید ورژن',
      notes: 'بائیو میٹرک لاک، پیغامات کی رازداری، نوٹیفیکشن سینٹر اور خودکار اپڈیٹ نظام',
      updatedAt: Date.now()
    };
  }

  function isUpdateAvailable() {
    const installed = getInstalledVersion();
    const remote = getRemoteReleaseInfo();
    return compareVersions(remote.version, installed) > 0;
  }

  function readNotificationsList() {
    try {
      const raw = localStorage.getItem(KEY_NOTIFS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  }

  function writeNotificationsList(list) {
    const trimmed = Array.isArray(list) ? list.slice(0, 60) : [];
    localStorage.setItem(KEY_NOTIFS, JSON.stringify(trimmed));
  }

  function getReadIdsSet() {
    try {
      const raw = localStorage.getItem(KEY_READ_IDS);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function markIdAsRead(id) {
    const set = getReadIdsSet();
    set.add(String(id));
    localStorage.setItem(KEY_READ_IDS, JSON.stringify(Array.from(set).slice(-200)));
  }

  function pushSystemAlert(item) {
    const list = readNotificationsList();
    // Avoid exact duplicate within 30 seconds
    const isDup = list.some(x =>
      x.type === item.type &&
      x.title === item.title &&
      x.body === item.body &&
      Math.abs((Number(x.timestamp) || 0) - (Number(item.timestamp) || Date.now())) < 30000
    );
    if (isDup) return;

    list.unshift({
      id: item.id || ('ntf_' + Date.now() + '_' + Math.floor(Math.random() * 1000)),
      type: item.type || 'info',
      title: item.title || 'نئی اطلاع',
      body: item.body || '',
      target: item.target || 'home',
      targetUser: item.targetUser || '',
      timestamp: item.timestamp || Date.now(),
      byAdmin: !!item.byAdmin
    });
    writeNotificationsList(list);
  }

  /* سوالات، جوابات، نئی نصیحت اور نئی چیزوں کے خودکار اشارے جمع کرنا */
  function buildLiveActivityFeed() {
    const viewer = getViewerInfo();
    const readSet = getReadIdsSet();
    const items = [];

    // 1. Stored notifications (Admin announcements, update notices, new Naseehat, new features)
    const stored = readNotificationsList();
    stored.forEach(n => {
      items.push({
        id: n.id,
        type: n.type || 'info',
        title: n.title,
        body: n.body,
        target: n.target || 'home',
        targetUser: n.targetUser || '',
        timestamp: Number(n.timestamp) || 0,
        byAdmin: !!n.byAdmin,
        unread: !readSet.has(String(n.id)),
        deletable: viewer.isAdmin
      });
    });

    // 2. Live Q&A / Direct Message alerts from muhasaba_rabta_dm_chats_v1
    try {
      const rawDm = localStorage.getItem('muhasaba_rabta_dm_chats_v1');
      const dm = rawDm ? JSON.parse(rawDm) : {};
      if (dm && typeof dm === 'object') {
        if (viewer.isAdmin) {
          // Admin sees every user who asked a question or sent a message
          Object.keys(dm).forEach(userName => {
            const ch = dm[userName];
            const msgs = (ch && Array.isArray(ch.messages)) ? ch.messages : [];
            const userMsgs = msgs.filter(m => m.from === 'user');
            if (!userMsgs.length) return;
            const lastU = userMsgs[userMsgs.length - 1];
            const lastAny = msgs[msgs.length - 1];
            const isUnanswered = !!(lastU.unanswered || (lastAny && lastAny.from === 'user'));
            const qId = 'qna_user_' + userName + '_' + (lastU.id || lastU.timestamp || userMsgs.length);
            items.push({
              id: qId,
              type: 'qna',
              title: 'سوال آیا ہے: ' + userName,
              body: lastU.text || 'نیا سوال یا پیغام موصول ہوا ہے',
              target: 'chat_user',
              targetUser: userName,
              timestamp: Number(lastU.timestamp) || (isUnanswered ? Date.now() : 1),
              unread: isUnanswered && !readSet.has(qId),
              deletable: false
            });
          });
        } else {
          // Regular user sees Admin's replies to their questions
          const myCh = dm[viewer.name];
          const msgs = (myCh && Array.isArray(myCh.messages)) ? myCh.messages : [];
          const adminReplies = msgs.filter(m => m.from === 'admin');
          if (adminReplies.length) {
            const lastRep = adminReplies[adminReplies.length - 1];
            const repId = 'qna_reply_' + (lastRep.id || lastRep.timestamp || adminReplies.length);
            const seenTs = Number(localStorage.getItem(KEY_SEEN_REPLY_TS) || '0');
            const repTs = Number(lastRep.timestamp) || adminReplies.length;
            items.push({
              id: repId,
              type: 'qna',
              title: 'ایڈمن کا جواب آیا ہے',
              body: lastRep.text || 'منتظمِ اعلیٰ کی طرف سے جواب موصول ہوا ہے',
              target: 'chat_admin',
              targetUser: 'منتظمِ اعلیٰ',
              timestamp: repTs,
              unread: (repTs > seenTs) && !readSet.has(repId),
              deletable: false
            });
          }
        }
      }
    } catch (e) {}

    items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    return items;
  }

  /* نئی نصیحت یا ایپ میں نئی چیز شامل ہونے پر خودکار اطلاع بنانا */
  function detectLocalContentAdditions() {
    try {
      const snapRaw = localStorage.getItem(KEY_SNAPSHOT_COUNTS);
      const snap = snapRaw ? JSON.parse(snapRaw) : null;

      const curNaseehat = (localStorage.getItem('muhasaba_naseehat') || '').trim();
      let sathiCount = 0;
      try {
        const sArr = JSON.parse(localStorage.getItem('muhasaba_sathis_v1') || '[]');
        if (Array.isArray(sArr)) sathiCount = sArr.length;
      } catch (e) {}

      let customZikrCount = 0;
      let customNaseehatCount = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        if (/zikr|wazaif/i.test(k) && !/day_/i.test(k)) {
          try {
            const val = JSON.parse(localStorage.getItem(k));
            if (Array.isArray(val)) customZikrCount += val.length;
          } catch (e) {}
        }
        if (/naseehat/i.test(k) && k !== 'muhasaba_naseehat') {
          try {
            const val = JSON.parse(localStorage.getItem(k));
            if (Array.isArray(val)) customNaseehatCount += val.length;
          } catch (e) {}
        }
      }

      const nextSnap = {
        naseehat: curNaseehat,
        sathiCount,
        customZikrCount,
        customNaseehatCount
      };

      if (snap) {
        if (curNaseehat && snap.naseehat && curNaseehat !== snap.naseehat) {
          pushSystemAlert({
            type: 'naseehat',
            title: 'نئی نصیحت شامل ہوئی',
            body: curNaseehat.slice(0, 120),
            target: 'home',
            timestamp: Date.now()
          });
        }
        if (customNaseehatCount > (snap.customNaseehatCount || 0)) {
          pushSystemAlert({
            type: 'naseehat',
            title: 'نصیحتوں میں نئی نصیحت شامل ہوئی',
            body: '«نصیحتیں» کے حصے میں نیا مضمون شامل کیا گیا ہے۔',
            target: 'naseehat',
            timestamp: Date.now()
          });
        }
        if (customZikrCount > (snap.customZikrCount || 0)) {
          pushSystemAlert({
            type: 'feature',
            title: 'وظائف میں نئی چیز شامل ہوئی',
            body: '«وظائف اور اذکار» میں نیا ورد یا دعا شامل کی گئی ہے۔',
            target: 'wazaif',
            timestamp: Date.now()
          });
        }
        if (sathiCount > (snap.sathiCount || 0)) {
          pushSystemAlert({
            type: 'feature',
            title: 'ایپ میں نئے ساتھی کا اضافہ ہوا',
            body: 'نئے رکن کا اندراج مکمل کر لیا گیا ہے۔',
            target: 'home',
            timestamp: Date.now()
          });
        }
      }

      localStorage.setItem(KEY_SNAPSHOT_COUNTS, JSON.stringify(nextSnap));
    } catch (e) {}
  }

  const oldStyle = document.getElementById('notif-center-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'notif-center-styles';
  style.textContent = `
    #notifications-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: #F4F7F5;
      padding-bottom: 42px;
      width: 100%;
    }
    .ntf-header {
      position: sticky;
      top: 0;
      z-index: 22;
      background: #0F5132;
      color: #FFFFFF;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .ntf-back-btn {
      background: rgba(255,255,255,0.15);
      color: #FFFFFF;
      border: 1px solid rgba(255,255,255,0.25);
      border-radius: 999px;
      padding: 5px 12px;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .ntf-head-mid {
      flex: 1;
      text-align: center;
    }
    .ntf-head-mid h2 {
      font-size: 16px;
      font-weight: 800;
      margin: 0;
      color: #FFFFFF;
    }
    .ntf-head-mid span {
      display: block;
      font-size: 11px;
      color: rgba(255,255,255,0.84);
    }
    .ntf-readall-btn {
      background: rgba(255,255,255,0.14);
      color: #F7E4A6;
      border: 1px solid rgba(230,201,122,0.45);
      border-radius: 999px;
      padding: 5px 10px;
      font-family: inherit;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .ntf-body {
      padding: 13px 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .ntf-update-box {
      border-radius: 18px;
      padding: 14px;
      background: linear-gradient(135deg, #FFFBEB 0%, #ECFDF5 100%);
      border: 1.5px solid #D97706;
      box-shadow: 0 4px 14px rgba(217, 119, 6, 0.12);
    }
    .ntf-update-box.uptodate {
      background: #FFFFFF;
      border: 1px solid #D5E4DC;
      box-shadow: 0 2px 8px rgba(15, 81, 50, 0.04);
    }
    .ntf-upd-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }
    .ntf-upd-title {
      font-size: 14.5px;
      font-weight: 800;
      color: #92400E;
    }
    .ntf-update-box.uptodate .ntf-upd-title {
      color: #0F5132;
    }
    .ntf-ver-pill {
      font-size: 11px;
      font-weight: 700;
      padding: 2px 9px;
      border-radius: 999px;
      background: #FEF3C7;
      color: #92400E;
      direction: ltr;
    }
    .ntf-update-box.uptodate .ntf-ver-pill {
      background: #E6F4EC;
      color: #0F5132;
    }
    .ntf-upd-desc {
      font-size: 12.5px;
      color: #3F5248;
      line-height: 1.65;
      margin-bottom: 10px;
    }
    .ntf-upd-btn {
      width: 100%;
      padding: 10px 14px;
      border-radius: 12px;
      border: none;
      background: #0F5132;
      color: #FFFFFF;
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
    }
    .ntf-upd-btn.secondary {
      background: #E8F5EE;
      color: #0F5132;
      border: 1px solid #C2DFCE;
      font-size: 12.5px;
      padding: 8px 12px;
    }
    .ntf-admin-composer {
      background: #FFFFFF;
      border: 1px solid #D5E4DC;
      border-top: 3.5px solid #0F5132;
      border-radius: 18px;
      padding: 13px;
      box-shadow: 0 3px 12px rgba(15, 81, 50, 0.05);
    }
    .ntf-comp-head {
      font-size: 13.5px;
      font-weight: 800;
      color: #0F5132;
      margin-bottom: 8px;
    }
    .ntf-type-row {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      margin-bottom: 9px;
    }
    .ntf-type-chip {
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid #CFE0D6;
      background: #F4F9F6;
      color: #355043;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .ntf-type-chip.active {
      background: #0F5132;
      color: #FFFFFF;
      border-color: #0F5132;
    }
    .ntf-inp {
      width: 100%;
      padding: 9px 11px;
      border: 1.5px solid #C6D8CD;
      border-radius: 11px;
      background: #FAFDFB;
      font-family: inherit;
      font-size: 13px;
      color: #162920;
      outline: none;
      margin-bottom: 8px;
    }
    .ntf-inp:focus { border-color: #0F5132; background: #FFFFFF; }
    .ntf-chk-row {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 12px;
      font-weight: 600;
      color: #2B4739;
      margin-bottom: 10px;
      cursor: pointer;
    }
    .ntf-sec-lbl {
      font-size: 12.5px;
      font-weight: 800;
      color: #0F5132;
      padding: 0 3px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .ntf-card {
      background: #FFFFFF;
      border: 1px solid #E1ECE6;
      border-right: 4px solid #0F5132;
      border-radius: 15px;
      padding: 11px 13px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      box-shadow: 0 2px 7px rgba(15, 81, 50, 0.04);
      position: relative;
    }
    .ntf-card.unread {
      background: #F4FBF7;
      border-color: #B7DEC8;
    }
    .ntf-card.type-update { border-right-color: #D97706; }
    .ntf-card.type-feature { border-right-color: #2563EB; }
    .ntf-card.type-naseehat { border-right-color: #059669; }
    .ntf-card.type-qna { border-right-color: #7C3AED; }
    .ntf-card-icon {
      width: 36px;
      height: 36px;
      border-radius: 11px;
      background: #E8F5EE;
      color: #0F5132;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 17px;
      flex-shrink: 0;
      margin-top: 2px;
    }
    .ntf-card.type-update .ntf-card-icon { background: #FEF3C7; }
    .ntf-card.type-feature .ntf-card-icon { background: #DBEAFE; }
    .ntf-card.type-qna .ntf-card-icon { background: #EDE9FE; }
    .ntf-card-main {
      flex: 1;
      min-width: 0;
    }
    .ntf-card-title {
      font-size: 13.5px;
      font-weight: 800;
      color: #162920;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .ntf-new-dot {
      display: inline-block;
      background: #DC2626;
      color: #FFFFFF;
      font-size: 9.5px;
      font-weight: 800;
      padding: 1px 6px;
      border-radius: 999px;
    }
    .ntf-card-body {
      font-size: 12.5px;
      color: #46594F;
      line-height: 1.65;
      margin-top: 3px;
      white-space: pre-line;
    }
    .ntf-card-meta {
      font-size: 10.5px;
      color: #73857C;
      margin-top: 5px;
    }
    .ntf-del-x {
      background: #FDECEC;
      color: #B42318;
      border: none;
      border-radius: 8px;
      padding: 4px 8px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      flex-shrink: 0;
    }
    .ntf-empty {
      background: #FFFFFF;
      border: 1px dashed #C7D8CE;
      border-radius: 16px;
      padding: 26px 16px;
      text-align: center;
      color: #64786D;
      font-size: 13px;
      line-height: 1.8;
    }
    body.dark-theme #notifications-screen { background: #0E1713 !important; color: #E7F0EB !important; }
    body.dark-theme .ntf-update-box.uptodate,
    body.dark-theme .ntf-admin-composer,
    body.dark-theme .ntf-card,
    body.dark-theme .ntf-empty {
      background: #16241E !important;
      border-color: #263B31 !important;
      color: #E7F0EB !important;
    }
    body.dark-theme .ntf-card-title { color: #EEF6F2 !important; }
    body.dark-theme .ntf-card-body,
    body.dark-theme .ntf-upd-desc { color: #A6BBB0 !important; }
    body.dark-theme .ntf-inp { background: #111D18 !important; border-color: #2E4A3D !important; color: #FFFFFF !important; }
  `;
  document.head.appendChild(style);

  function ensureScreenMounted() {
    const shell = document.querySelector('.app-shell') || document.body;
    let scr = document.getElementById('notifications-screen');
    if (!scr) {
      scr = document.createElement('section');
      scr.id = 'notifications-screen';
      scr.className = 'hidden';
      scr.innerHTML = `
        <header class="ntf-header">
          <button type="button" class="ntf-back-btn" onclick="NotificationsModule.onBack()">&#8594; واپس</button>
          <div class="ntf-head-mid">
            <h2>نوٹیفیکشن و اپڈیٹ</h2>
            <span>اطلاعات، نئی تبدیلیاں اور خودکار اپڈیٹ</span>
          </div>
          <button type="button" class="ntf-readall-btn" onclick="NotificationsModule.markAllRead()">سب پڑھا ہوا</button>
        </header>
        <div id="ntf-body" class="ntf-body"></div>
      `;
      shell.appendChild(scr);
    }
    return scr;
  }

  ensureScreenMounted();

  function getTypeIcon(type) {
    if (type === 'update') return '🔄';
    if (type === 'feature') return '🆕';
    if (type === 'naseehat') return '🌿';
    if (type === 'qna') return '💬';
    return '📢';
  }

  function getTypeClass(type) {
    if (type === 'update') return 'type-update';
    if (type === 'feature') return 'type-feature';
    if (type === 'naseehat') return 'type-naseehat';
    if (type === 'qna') return 'type-qna';
    return '';
  }

  window.NotificationsModule = {
    open() {
      ensureScreenMounted();
      detectLocalContentAdditions();
      document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
        if (!el.id || el.id === 'lock-screen' || el.id === 'login-screen') return;
        if (el.id === 'notifications-screen') el.classList.remove('hidden');
        else el.classList.add('hidden');
      });
      if (window.ZikrGridModule && typeof window.ZikrGridModule.hide === 'function') window.ZikrGridModule.hide();
      if (window.ProfileAboutModule && typeof window.ProfileAboutModule.hide === 'function') window.ProfileAboutModule.hide();

      this.render();
      this.refreshBadges();
      this.checkForRemoteUpdates(true);
      window.scrollTo(0, 0);
    },
    onBack() {
      const scr = document.getElementById('notifications-screen');
      if (scr) scr.classList.add('hidden');
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
      this.refreshBadges();
      if (typeof window.updateHomeSummary === 'function') window.updateHomeSummary();
      if (typeof window.applyNaseehatTimeTheme === 'function') window.applyNaseehatTimeTheme();
    },
    setComposeType(t) {
      selectedComposeType = t;
      ['feature', 'update', 'info'].forEach(k => {
        const el = document.getElementById('ntf-chip-' + k);
        if (el) el.classList.toggle('active', k === t);
      });
    },
    publishAdminNotice() {
      const viewer = getViewerInfo();
      if (!viewer.isAdmin) return;

      const titleInp = document.getElementById('ntf-comp-title');
      const bodyInp = document.getElementById('ntf-comp-body');
      const triggerOtaChk = document.getElementById('ntf-comp-ota');

      const rawTitle = ((titleInp && titleInp.value) || '').trim();
      const rawBody = ((bodyInp && bodyInp.value) || '').trim();
      const bumpOta = !!(triggerOtaChk && triggerOtaChk.checked);

      if (!rawBody && !rawTitle) {
        notify('براہِ کرم اطلاع کا عنوان یا پیغام درج کریں۔');
        return;
      }

      const defaultTitles = {
        feature: 'ایپ میں نئی چیز شامل ہوئی',
        update: 'ایپ کی نئی اپڈیٹ آگئی ہے',
        info: 'ایڈمن کی طرف سے ضروری اطلاع'
      };

      const finalTitle = rawTitle || defaultTitles[selectedComposeType] || 'نئی اطلاع';
      const finalBody = rawBody || finalTitle;

      pushSystemAlert({
        type: selectedComposeType,
        title: finalTitle,
        body: finalBody,
        target: selectedComposeType === 'update' ? 'update' : 'home',
        timestamp: Date.now(),
        byAdmin: true
      });

      if (bumpOta || selectedComposeType === 'update') {
        const curRel = getRemoteReleaseInfo();
        const parts = String(curRel.version || APP_BASE_VERSION).split('.').map(x => parseInt(x, 10) || 0);
        while (parts.length < 3) parts.push(0);
        parts[2] = parts[2] + 1;
        const nextVer = parts.join('.');
        localStorage.setItem(KEY_RELEASE, JSON.stringify({
          version: nextVer,
          title: finalTitle,
          notes: finalBody,
          updatedAt: Date.now()
        }));
      }

      if (titleInp) titleInp.value = '';
      if (bodyInp) bodyInp.value = '';
      if (triggerOtaChk) triggerOtaChk.checked = false;

      this.render();
      this.refreshBadges();
      notify('اطلاع تمام صارفین کو بھیج دی گئی ہے۔');
    },
    deleteNotice(id, e) {
      if (e) e.stopPropagation();
      const list = readNotificationsList().filter(x => String(x.id) !== String(id));
      writeNotificationsList(list);
      this.render();
      this.refreshBadges();
      notify('اطلاع حذف کر دی گئی۔');
    },
    markAllRead() {
      const items = buildLiveActivityFeed();
      items.forEach(it => markIdAsRead(it.id));
      localStorage.setItem(KEY_SEEN_REPLY_TS, String(Date.now()));
      this.render();
      this.refreshBadges();
      notify('تمام اطلاعات پڑھی ہوئی نشان زد کر دی گئیں۔');
    },
    openItem(itemId, target, targetUser) {
      markIdAsRead(itemId);
      if (target === 'chat_admin') {
        localStorage.setItem(KEY_SEEN_REPLY_TS, String(Date.now()));
      }
      this.refreshBadges();

      if (target === 'chat_user' && targetUser && window.AdminRabtaModule) {
        window.AdminRabtaModule.open();
        window.AdminRabtaModule.openUserChat(targetUser);
        return;
      }
      if (target === 'chat_admin' && window.AdminRabtaModule) {
        window.AdminRabtaModule.open();
        window.AdminRabtaModule.switchTab('dm');
        return;
      }
      if (target === 'naseehat' && typeof window.openModule === 'function') {
        window.openModule('نصیحتیں');
        return;
      }
      if (target === 'wazaif' && typeof window.openModule === 'function') {
        window.openModule('وظائف اور اذکار');
        return;
      }
      if (target === 'update') {
        this.installUpdateNow();
        return;
      }
      this.onBack();
    },
    async checkForRemoteUpdates(silent) {
      if (isCheckingUpdate) return;
      isCheckingUpdate = true;
      try {
        const res = await fetch(REMOTE_BASE_URL + '/version.json?t=' + Date.now(), { cache: 'no-store' });
        if (res && res.ok) {
          const data = await res.json();
          if (data && data.version) {
            const curRel = getRemoteReleaseInfo();
            if (compareVersions(data.version, curRel.version) > 0) {
              localStorage.setItem(KEY_RELEASE, JSON.stringify({
                version: String(data.version),
                title: data.title || 'محاسبۂ زندگی نئی اپڈیٹ',
                notes: data.notes || 'ایپ میں نئی بہتریاں اور اصلاحات شامل کی گئی ہیں۔',
                updatedAt: Date.now()
              }));
              this.refreshBadges();
              const scr = document.getElementById('notifications-screen');
              if (scr && !scr.classList.contains('hidden')) this.render();
              if (!silent) notify('نئی اپڈیٹ دستیاب ہے (ورژن ' + data.version + ')');
            } else if (!silent) {
              notify('آپ کی ایپ پہلے سے تازہ ترین ورژن پر ہے۔');
            }
          }
        } else if (!silent) {
          notify('اپڈیٹ چیک مکمل ہو گئی۔');
        }
      } catch (e) {
        if (!silent) notify('انٹرنیٹ دستیاب نہ ہونے کی وجہ سے آن لائن اپڈیٹ چیک نہیں ہو سکی۔');
      } finally {
        isCheckingUpdate = false;
      }
    },
    async installUpdateNow() {
      if (isInstallingUpdate) return;
      isInstallingUpdate = true;
      const btn = document.getElementById('ntf-do-update-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'اپڈیٹ ڈاؤنلوڈ ہو رہی ہے... چند سیکنڈ انتظار کریں';
      }

      try {
        if (window.caches) {
          const otaCache = await caches.open('muhasaba-ota-bundle-v1');
          let fetchedCount = 0;
          for (const file of OTA_MODULE_FILES) {
            try {
              const resp = await fetch(REMOTE_BASE_URL + '/' + file + '?t=' + Date.now(), { cache: 'no-store' });
              if (resp && resp.ok) {
                await otaCache.put('/ota/' + file, resp.clone());
                fetchedCount++;
              }
            } catch (e) {}
          }
          if (fetchedCount > 0) {
            localStorage.setItem(KEY_OTA_ACTIVE, 'true');
          }

          // Clear old Service Worker caches so web view also refreshes cleanly
          const keys = await caches.keys();
          for (const k of keys) {
            if (k !== 'muhasaba-ota-bundle-v1') {
              await caches.delete(k);
            }
          }
        }

        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          for (const r of regs) {
            try { await r.update(); } catch (e) {}
          }
        }

        const remote = getRemoteReleaseInfo();
        localStorage.setItem(KEY_INSTALLED_VER, remote.version || APP_BASE_VERSION);
        notify('الحمد للہ! ایپ مکمل اپڈیٹ ہو گئی ہے...');
        setTimeout(() => {
          window.location.reload();
        }, 700);
      } catch (err) {
        isInstallingUpdate = false;
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'دوبارہ اپڈیٹ کریں';
        }
        notify('اپڈیٹ کے دوران انٹرنیٹ منقطع ہو گیا، دوبارہ کوشش کریں۔');
      }
    },
    refreshBadges() {
      detectLocalContentAdditions();
      const items = buildLiveActivityFeed();
      const unreadItems = items.filter(x => x.unread);
      const updAvail = isUpdateAvailable();
      const totalBadge = unreadItems.length + (updAvail ? 1 : 0);

      // 1. Top Header Bell Badge
      const topBadge = document.getElementById('top-notif-badge');
      if (topBadge) {
        if (totalBadge > 0) {
          topBadge.textContent = totalBadge > 9 ? '9+' : String(totalBadge);
          topBadge.classList.remove('hidden');
        } else {
          topBadge.classList.add('hidden');
        }
      }

      // 2. Home Screen Notification Card
      const homeCard = document.getElementById('home-notif-card');
      const homeSub = document.getElementById('home-notif-sub');
      const homePill = document.getElementById('home-notif-badge');

      if (homeCard) homeCard.classList.toggle('has-update', updAvail);

      if (homeSub) {
        if (updAvail) {
          const rel = getRemoteReleaseInfo();
          homeSub.textContent = 'نئی ایپ اپڈیٹ دستیاب ہے (ورژن ' + rel.version + ') — اپڈیٹ کرنے کے لیے کھولیں';
        } else if (unreadItems.length > 0) {
          homeSub.textContent = unreadItems[0].title + ' — ' + unreadItems[0].body;
        } else if (items.length > 0) {
          homeSub.textContent = items[0].title;
        } else {
          homeSub.textContent = 'اپڈیٹ پیغام، نئی نصیحت، سوال و جواب اور ایپ کی نئی اطلاعات';
        }
      }

      if (homePill) {
        if (updAvail) {
          homePill.className = 'home-notif-pill update';
          homePill.textContent = 'اپڈیٹ دستیاب';
        } else if (unreadItems.length > 0) {
          homePill.className = 'home-notif-pill';
          homePill.textContent = unreadItems.length + ' نئی اطلاع';
        } else {
          homePill.className = 'home-notif-pill empty';
          homePill.textContent = 'اطلاعات';
        }
      }
    },
    onExternalDataChanged(changedKeys) {
      if (!Array.isArray(changedKeys)) return;
      if (changedKeys.includes('muhasaba_naseehat')) {
        const txt = (localStorage.getItem('muhasaba_naseehat') || '').trim();
        if (txt) {
          pushSystemAlert({
            type: 'naseehat',
            title: 'آج کی نئی نصیحت آگئی ہے',
            body: txt.slice(0, 120),
            target: 'home',
            timestamp: Date.now()
          });
        }
      }
      this.refreshBadges();
      const scr = document.getElementById('notifications-screen');
      if (scr && !scr.classList.contains('hidden')) {
        this.render();
      }
    },
    render() {
      ensureScreenMounted();
      const bodyEl = document.getElementById('ntf-body');
      if (!bodyEl) return;

      const viewer = getViewerInfo();
      const installedVer = getInstalledVersion();
      const remote = getRemoteReleaseInfo();
      const updAvail = isUpdateAvailable();
      const items = buildLiveActivityFeed();

      // 1. Automatic App Update Card
      const updateHtml = updAvail
        ? `
          <div class="ntf-update-box">
            <div class="ntf-upd-top">
              <span class="ntf-upd-title">🔄 ایپ کی نئی اپڈیٹ دستیاب ہے</span>
              <span class="ntf-ver-pill">v${escapeHtml(remote.version)}</span>
            </div>
            <div class="ntf-upd-desc">${escapeHtml(remote.notes || 'ایپ میں نئی تبدیلیاں اور بہتریاں شامل کی گئی ہیں۔ بغیر نئی APK ڈاؤنلوڈ کیے ابھی اپڈیٹ کریں۔')}</div>
            <button type="button" id="ntf-do-update-btn" class="ntf-upd-btn" onclick="NotificationsModule.installUpdateNow()">
              <span>⬇️</span>
              <span>ابھی اپڈیٹ کریں (بغیر نئی APK کے)</span>
            </button>
          </div>
        `
        : `
          <div class="ntf-update-box uptodate">
            <div class="ntf-upd-top">
              <span class="ntf-upd-title">✓ ایپ مکمل اپ ٹو ڈیٹ ہے</span>
              <span class="ntf-ver-pill">v${escapeHtml(installedVer)}</span>
            </div>
            <div class="ntf-upd-desc">جب بھی ایڈمن ایپ میں نئی ترمیم یا اپڈیٹ جاری کریں گے، یہاں خودکار اپڈیٹ بٹن ظاہر ہو جائے گا۔</div>
            <button type="button" class="ntf-upd-btn secondary" onclick="NotificationsModule.checkForRemoteUpdates(false)">
              <span>🔄</span>
              <span>نئی اپڈیٹ چیک کریں</span>
            </button>
          </div>
        `;

      // 2. Admin Announcement & Update Composer
      const adminHtml = viewer.isAdmin
        ? `
          <div class="ntf-admin-composer">
            <div class="ntf-comp-head">📢 تمام صارفین کو اپڈیٹ پیغام یا اطلاع بھیجیں</div>
            <div class="ntf-type-row">
              <button type="button" id="ntf-chip-feature" class="ntf-type-chip ${selectedComposeType === 'feature' ? 'active' : ''}" onclick="NotificationsModule.setComposeType('feature')">🆕 نئی چیز شامل ہوئی</button>
              <button type="button" id="ntf-chip-update" class="ntf-type-chip ${selectedComposeType === 'update' ? 'active' : ''}" onclick="NotificationsModule.setComposeType('update')">🔄 ایپ اپڈیٹ پیغام</button>
              <button type="button" id="ntf-chip-info" class="ntf-type-chip ${selectedComposeType === 'info' ? 'active' : ''}" onclick="NotificationsModule.setComposeType('info')">📢 ایپ کے متعلق اطلاع</button>
            </div>
            <input id="ntf-comp-title" class="ntf-inp" type="text" placeholder="عنوان (مثلاً: نیا فیچر شامل ہو گیا)" />
            <textarea id="ntf-comp-body" class="ntf-inp" rows="2" style="resize:vertical;" placeholder="ایپ کے متعلق پیغام یا نئی تبدیلی کی تفصیل لکھیں..."></textarea>
            <label class="ntf-chk-row">
              <input id="ntf-comp-ota" type="checkbox" />
              <span>اس پیغام کے ساتھ خودکار اپڈیٹ مطالبہ (Update Now) بھی بھیجیں</span>
            </label>
            <button type="button" class="ntf-upd-btn" onclick="NotificationsModule.publishAdminNotice()">
              <span>تمام صارفین کو اطلاع بھیجیں</span>
            </button>
          </div>
        `
        : '';

      // 3. Unified Notifications List
      const listHtml = items.length
        ? items.map(it => `
            <div class="ntf-card ${it.unread ? 'unread' : ''} ${getTypeClass(it.type)}" onclick="NotificationsModule.openItem('${escapeHtml(it.id)}', '${escapeHtml(it.target)}', '${escapeHtml(it.targetUser)}')">
              <div class="ntf-card-icon">${getTypeIcon(it.type)}</div>
              <div class="ntf-card-main">
                <div class="ntf-card-title">
                  <span>${escapeHtml(it.title)}</span>
                  ${it.unread ? '<span class="ntf-new-dot">نیا</span>' : ''}
                </div>
                <div class="ntf-card-body">${escapeHtml(it.body)}</div>
                <div class="ntf-card-meta">${escapeHtml(formatUrduDateTime(it.timestamp))}</div>
              </div>
              ${it.deletable ? `<button type="button" class="ntf-del-x" onclick="NotificationsModule.deleteNotice('${escapeHtml(it.id)}', event)">حذف</button>` : ''}
            </div>
          `).join('')
        : `<div class="ntf-empty">ابھی کوئی نئی اطلاع موجود نہیں ہے۔<br>ایپ کی اپڈیٹ، نئی نصیحت، سوال یا جواب اور نئی تبدیلیوں کی اطلاع یہاں خودکار ظاہر ہوگی۔</div>`;

      bodyEl.innerHTML = `
        ${updateHtml}
        ${adminHtml}
        <div class="ntf-sec-lbl">
          <span>تمام اطلاعات و اشارے (${items.length})</span>
        </div>
        ${listHtml}
      `;
    }
  };

  setTimeout(() => {
    if (window.NotificationsModule) {
      window.NotificationsModule.refreshBadges();
      window.NotificationsModule.checkForRemoteUpdates(true);
    }
  }, 400);
})();