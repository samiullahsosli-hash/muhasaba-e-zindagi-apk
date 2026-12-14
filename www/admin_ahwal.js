(function () {
  const oldStyle = document.getElementById('admin-ahwal-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'admin-ahwal-styles';
  style.textContent = `
    #admin-ahwal-screen,#admin-member-screen{flex:1;display:flex;flex-direction:column;min-height:100vh;padding-bottom:44px;background:#F2F6F4}
    .ahw-header{position:sticky;top:0;z-index:16;background:#fff;border-bottom:1px solid #DFEAE3;padding:11px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px}
    .ahw-h-center{flex:1;text-align:center;min-width:0}
    .ahw-h-center h2{font-size:16px;font-weight:700;color:#0F5132;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ahw-h-center span{display:block;font-size:11px;color:#64786D}
    .ahw-h-tools{display:flex;align-items:center;gap:5px}
    .ahw-icon-btn{width:35px;height:35px;border-radius:10px;border:1px solid #CFE0D6;background:#EDF6F1;color:#0F5132;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-family:inherit;font-size:14px;font-weight:700}
    .ahw-icon-btn.star-on{background:#FDF3D6;border-color:#E2C575;color:#A67206}
    .ahw-body{padding:13px 14px;display:flex;flex-direction:column;gap:11px;flex:1}
    .ahw-search-wrap.hidden,.ahw-custom-date.hidden,.ahw-breakdown.hidden{display:none}
    .ahw-search-inp{width:100%;padding:9px 12px;border:1.5px solid #C6D8CD;border-radius:12px;background:#fff;font-family:inherit;font-size:13.5px;color:#162920;outline:none}
    .ahw-filters{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}
    .ahw-chip{padding:5px 12px;border-radius:999px;border:1px solid #CFE0D6;background:#fff;color:#4A6356;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
    .ahw-chip.active{background:#0F5132;color:#fff;border-color:#0F5132}
    .ahw-list{display:flex;flex-direction:column;gap:9px}
    .ahw-m-card{background:#fff;border:1px solid #E2ECE6;border-right:4px solid #1E7E52;border-radius:16px;padding:12px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;box-shadow:0 2px 8px rgba(15,81,50,.04)}
    .ahw-m-card.alert{border-right-color:#C59326}
    .ahw-m-right{display:flex;align-items:center;gap:10px;min-width:0;flex:1}
    .ahw-avatar{width:40px;height:40px;border-radius:50%;background:#E6F4EC;color:#0F5132;font-size:15px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;border:1px solid #CBE5D6}
    .ahw-m-info{min-width:0}
    .ahw-m-name{font-size:15px;font-weight:700;color:#162920;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .ahw-m-sub{font-size:11.5px;color:#64786D;margin-top:2px}
    .ahw-m-status{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;background:#E6F4EC;color:#0F5132;white-space:nowrap;flex-shrink:0}
    .ahw-m-status.warn{background:#FDF3DC;color:#9A6700}
    .ahw-empty{background:#fff;border:1px dashed #C7D8CE;border-radius:16px;padding:26px 16px;text-align:center;color:#64786D;font-size:13.5px;line-height:1.85}
    .ahw-period-bar{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;background:#E5EFE9;padding:4px;border-radius:14px}
    .ahw-p-btn{border:none;background:transparent;color:#2F5241;padding:7px 4px;border-radius:10px;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
    .ahw-p-btn.active{background:#0F5132;color:#fff;box-shadow:0 2px 7px rgba(15,81,50,.2)}
    .ahw-custom-date{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border:1px solid #DCE8E1;border-radius:13px;padding:8px 12px;font-size:12.5px}
    .ahw-date-inp{border:1px solid #C6D8CD;border-radius:9px;padding:5px 8px;font-family:inherit;font-size:12.5px;color:#162920}
    .ahw-card{background:#fff;border:1px solid #E2ECE6;border-radius:17px;padding:13px 14px;box-shadow:0 3px 10px rgba(15,81,50,.04)}
    .ahw-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:9px;padding-bottom:7px;border-bottom:1px solid #EEF3F0}
    .ahw-card-title{font-size:14.5px;font-weight:700;color:#0F5132}
    .ahw-trend{font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:#E9F4EE;color:#0F5132}
    .ahw-trend.down{background:#FDECEC;color:#B42318}
    .ahw-p-row{padding:7px 4px;border-bottom:1px dashed #ECF2EE;cursor:pointer;border-radius:8px}
    .ahw-p-row:last-child{border-bottom:none}
    .ahw-p-top{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
    .ahw-p-name{font-size:13.5px;font-weight:700;color:#162920}
    .ahw-pills{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
    .ahw-pill{font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px}
    .ahw-pill.jam{background:#E2F3E9;color:#0F5132}.ahw-pill.inf{background:#E8F1FA;color:#1D4ED8}.ahw-pill.qaz{background:#FDECEC;color:#B42318}
    .ahw-breakdown{margin-top:6px;padding:7px 9px;background:#F4F9F6;border-radius:10px;font-size:11.5px;color:#3D5448;line-height:1.7;display:flex;flex-wrap:wrap;gap:6px}
    .ahw-day-tag{background:#fff;border:1px solid #D7E5DD;border-radius:7px;padding:1px 7px;font-size:11px}
    .ahw-sub-line{font-size:12.5px;color:#3C5246;margin-top:6px;line-height:1.65}
    .ahw-note-box{width:100%;min-height:76px;border:1.5px solid #CFE0D6;border-radius:12px;padding:9px 11px;font-family:inherit;font-size:13.5px;color:#162920;background:#FAFDFB;resize:vertical;outline:none;margin-bottom:8px}
    .ahw-act-row{display:flex;gap:8px}
    .ahw-msg-to{font-size:12.5px;color:#0F5132;font-weight:700;background:#E9F5EE;border:1px solid #CBE4D5;border-radius:10px;padding:7px 11px;margin-bottom:10px}
    body.dark-theme #admin-ahwal-screen,body.dark-theme #admin-member-screen{background:#0E1713!important;color:#E7F0EB!important}
    body.dark-theme .ahw-header,body.dark-theme .ahw-custom-date{background:#16241E!important;border-color:#253A30!important}
    body.dark-theme .ahw-m-card,body.dark-theme .ahw-card,body.dark-theme .ahw-empty{background:#172620!important;border-color:#283F34!important}
    body.dark-theme .ahw-m-name,body.dark-theme .ahw-p-name{color:#EEF6F2!important}
    body.dark-theme .ahw-m-sub,body.dark-theme .ahw-sub-line,body.dark-theme .ahw-h-center span{color:#9EB5A9!important}
    body.dark-theme .ahw-card-title{color:#6EE7B7!important}
    body.dark-theme .ahw-icon-btn,body.dark-theme .ahw-chip,body.dark-theme .ahw-m-status,body.dark-theme .ahw-trend,body.dark-theme .ahw-avatar,body.dark-theme .ahw-msg-to{background:#1F332A!important;border-color:#2E4A3D!important;color:#C4EED8!important}
    body.dark-theme .ahw-chip.active,body.dark-theme .ahw-p-btn.active{background:#197A4E!important;color:#fff!important}
    body.dark-theme .ahw-period-bar{background:#1A2B24!important}
    body.dark-theme .ahw-p-btn{color:#B4CDC0!important}
    body.dark-theme .ahw-breakdown{background:#12201A!important;color:#C4EED8!important}
    body.dark-theme .ahw-day-tag{background:#1B2E26!important;border-color:#2D473C!important;color:#EEF6F2!important}
    body.dark-theme .ahw-note-box,body.dark-theme .ahw-search-inp,body.dark-theme .ahw-date-inp{background:#111D18!important;border-color:#2E4A3D!important;color:#EEF6F2!important}
  `;
  document.head.appendChild(style);

  const shell = document.querySelector('.app-shell') || document.body;
  ['admin-ahwal-screen', 'admin-member-screen', 'ahw-msg-modal'].forEach(id => { const el = document.getElementById(id); if (el) el.remove(); });

  const listScr = document.createElement('section');
  listScr.id = 'admin-ahwal-screen';
  listScr.className = 'hidden';
  listScr.innerHTML = `
    <header class="ahw-header">
      <button class="back-btn" onclick="AdminAhwalModule.backHome()">&#8594; واپس</button>
      <div class="ahw-h-center"><h2>متعلقین کے احوال</h2><span>انفرادی نگرانی اور اصلاحی جائزہ</span></div>
      <button class="ahw-icon-btn" title="تلاش کریں" onclick="AdminAhwalModule.toggleSearch()">🔍</button>
    </header>
    <div class="ahw-body">
      <div id="ahw-search-wrap" class="ahw-search-wrap hidden">
        <input id="ahw-search-inp" class="ahw-search-inp" type="text" placeholder="نام یا شہر سے تلاش کریں..." oninput="AdminAhwalModule.renderMembers()" />
      </div>
      <div class="ahw-filters">
        <button class="ahw-chip active" id="ahw-flt-all" onclick="AdminAhwalModule.setFilter('all')">سب</button>
        <button class="ahw-chip" id="ahw-flt-focused" onclick="AdminAhwalModule.setFilter('focused')">⭐ متوجہ</button>
        <button class="ahw-chip" id="ahw-flt-regular" onclick="AdminAhwalModule.setFilter('regular')">باقاعدہ</button>
        <button class="ahw-chip" id="ahw-flt-absent" onclick="AdminAhwalModule.setFilter('absent')">غیر حاضر</button>
      </div>
      <div id="ahw-members-list" class="ahw-list"></div>
    </div>`;
  shell.appendChild(listScr);

  const detScr = document.createElement('section');
  detScr.id = 'admin-member-screen';
  detScr.className = 'hidden';
  detScr.innerHTML = `
    <header class="ahw-header">
      <button class="back-btn" onclick="AdminAhwalModule.backToList()">&#8594; فہرست</button>
      <div class="ahw-h-center"><h2 id="ahw-det-name" data-no-translate="1">متعلق</h2><span id="ahw-det-sub">انفرادی احوال</span></div>
      <div class="ahw-h-tools">
        <button id="ahw-star-btn" class="ahw-icon-btn" title="متوجہ نشان زد کریں" onclick="AdminAhwalModule.toggleStar()">☆</button>
        <button class="ahw-icon-btn" title="خلاصہ کاپی کریں" onclick="AdminAhwalModule.copyReport()">📋</button>
      </div>
    </header>
    <div class="ahw-body">
      <div class="ahw-period-bar">
        <button class="ahw-p-btn active" id="ahw-p-today" onclick="AdminAhwalModule.setPeriod('today')">آج</button>
        <button class="ahw-p-btn" id="ahw-p-week" onclick="AdminAhwalModule.setPeriod('week')">ہفتہ</button>
        <button class="ahw-p-btn" id="ahw-p-month" onclick="AdminAhwalModule.setPeriod('month')">مہینہ</button>
        <button class="ahw-p-btn" id="ahw-p-custom" onclick="AdminAhwalModule.setPeriod('custom')">متعین تاریخ</button>
      </div>
      <div id="ahw-custom-date-box" class="ahw-custom-date hidden">
        <span>مطلوبہ تاریخ منتخب کریں:</span>
        <input id="ahw-custom-date-inp" class="ahw-date-inp" type="date" onchange="AdminAhwalModule.renderMemberReport()" />
      </div>
      <div id="ahw-report-body" style="display:flex;flex-direction:column;gap:11px;"></div>
    </div>`;
  shell.appendChild(detScr);

  const msgModal = document.createElement('div');
  msgModal.id = 'ahw-msg-modal';
  msgModal.className = 'modal-backdrop hidden';
  msgModal.innerHTML = `
    <div class="modal-box">
      <div class="modal-title">خصوصی اصلاحی پیغام</div>
      <div id="ahw-msg-to" class="ahw-msg-to">بنام: —</div>
      <textarea id="ahw-msg-text" class="ahw-note-box" style="min-height:105px;" placeholder="حوصلہ افزائی یا اصلاحی توجہ کا پیغام یہاں لکھیں..."></textarea>
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="AdminAhwalModule.confirmSendPrivateMessage()">پیغام بھیجیں</button>
        <button class="btn-outline" onclick="AdminAhwalModule.closeMsgModal()">منسوخ</button>
      </div>
    </div>`;
  shell.appendChild(msgModal);

  const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const URDU_DAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
  const FARAZ = [
    { key: 'fajr', label: 'فجر' }, { key: 'zuhr', label: 'ظہر' }, { key: 'asr', label: 'عصر' },
    { key: 'maghrib', label: 'مغرب' }, { key: 'isha', label: 'عشاء' }, { key: 'witr', label: 'وتر' }
  ];
  const NAWAFIL = [
    { key: 'tahajjud', label: 'تہجد' }, { key: 'ishraq', label: 'اشراق' },
    { key: 'chasht', label: 'چاشت' }, { key: 'awwabin', label: 'اوابین' }
  ];
  const toUr = v => String(v).replace(/\d/g, d => URDU_DIGITS[Number(d)]);
  const isoDate = dt => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  const suffixDate = dt => dt.getFullYear() + '_' + String(dt.getMonth() + 1).padStart(2, '0') + '_' + String(dt.getDate()).padStart(2, '0');

  let activeFilter = 'all', activeMemberId = null, activePeriod = 'today', expandedKey = null;

  const isAdmin = () => (function(){ var s=document.getElementById('admin-section'); if(s) return !s.classList.contains('hidden'); try{ var a=JSON.parse(localStorage.getItem('muhasaba_saved_auth_v1')||'null'); return !!(a && (a.isAdmin===true || String(a.phone||'').replace(/[^0-9]/g,'')==='0000000000')); }catch(e){ return false; } })();
  const escapeHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const notify = msg => { if (typeof showToast === 'function') showToast(msg); };
  const nowTime = () => { const d = new Date(); let h = d.getHours(); const m = String(d.getMinutes()).padStart(2, '0'); return (h % 12 || 12) + ':' + m + (h >= 12 ? ' PM' : ' AM'); };

  function deliverDirectMessage(memberName, city, text) {
    const KEY_DM = 'muhasaba_rabta_dm_chats_v1';
    let dm = {};
    try { const p = JSON.parse(localStorage.getItem(KEY_DM) || '{}'); if (p && typeof p === 'object') dm = p; } catch (e) {}
    if (!dm[memberName]) dm[memberName] = { city: city || 'بنگلور', messages: [] };
    if (!Array.isArray(dm[memberName].messages)) dm[memberName].messages = [];
    dm[memberName].messages.forEach(m => { if (m.from === 'user') m.unanswered = false; });
    dm[memberName].messages.push({ id: 'dm_' + Date.now() + '_' + Math.floor(Math.random() * 1000), from: 'admin', text, time: nowTime(), unanswered: false });
    localStorage.setItem(KEY_DM, JSON.stringify(dm));
  }

  function readMembers() {
    try { const a = JSON.parse(localStorage.getItem('muhasaba_chat_users_v1') || '[]'); return Array.isArray(a) ? a.filter(u => !u.isAdmin) : []; } catch (e) { return []; }
  }
  function writeAllUsers(nonAdmins) {
    try {
      const existing = JSON.parse(localStorage.getItem('muhasaba_chat_users_v1') || '[]');
      const admins = Array.isArray(existing) ? existing.filter(u => u.isAdmin) : [];
      localStorage.setItem('muhasaba_chat_users_v1', JSON.stringify(admins.concat(nonAdmins)));
    } catch (e) {}
  }
  function readDayRecord(dt) { try { return JSON.parse(localStorage.getItem('muhasaba_v3_day_' + suffixDate(dt)) || 'null'); } catch (e) { return null; } }
  function readAzkarDay(uid, dt) { try { return JSON.parse(localStorage.getItem('muhasaba_azkar_prog_' + uid + '_' + suffixDate(dt)) || 'null'); } catch (e) { return null; } }

  function getDatesForRange(daysCount, anchorDate) {
    const base = anchorDate || new Date(), list = [];
    for (let i = daysCount - 1; i >= 0; i--) list.push(new Date(base.getFullYear(), base.getMonth(), base.getDate() - i, 12, 0, 0));
    return list;
  }
  function getDatesByPeriod() {
    if (activePeriod === 'today') return [new Date()];
    if (activePeriod === 'week') return getDatesForRange(7, new Date());
    if (activePeriod === 'month') return getDatesForRange(30, new Date());
    const val = (document.getElementById('ahw-custom-date-inp').value || '').trim();
    return [/^\d{4}-\d{2}-\d{2}$/.test(val) ? new Date(val.split('-')[0], val.split('-')[1] - 1, val.split('-')[2], 12, 0, 0) : new Date()];
  }

  function summarizeDates(userId, dates) {
    const namazStats = {}; FARAZ.forEach(f => { namazStats[f.key] = { jam: 0, inf: 0, qaz: 0, days: [] }; });
    const nawafilDays = {}; NAWAFIL.forEach(n => { nawafilDays[n.key] = 0; });
    let activeDays = 0, parasTotal = 0, kalima = 0, durood = 0, istighfar = 0, azkarDays = 0, qazaAdaSum = 0, latestQazaPending = null;
    const parasByDay = [], surahCounts = {}, kalimaByDay = [];

    dates.forEach(dt => {
      const d = readDayRecord(dt), z = readAzkarDay(userId, dt);
      let dayActive = false;
      if (d) {
        const dayLbl = URDU_DAYS[dt.getDay()] + ' (' + dt.getDate() + '/' + (dt.getMonth() + 1) + ')';
        if (d.fard) {
          FARAZ.forEach(f => {
            const ent = d.fard[f.key];
            if (!ent) return;
            if (ent.status === 'jamaat') { namazStats[f.key].jam++; dayActive = true; namazStats[f.key].days.push(dayLbl + ': جماعت'); }
            else if (ent.status === 'infiradi') { namazStats[f.key].inf++; dayActive = true; namazStats[f.key].days.push(dayLbl + ': انفرادی'); }
            else if (ent.status === 'qaza_ada' || ent.status === 'qaza') { namazStats[f.key].qaz++; dayActive = true; namazStats[f.key].days.push(dayLbl + ': قضا'); }
          });
        }
        if (d.nafl) NAWAFIL.forEach(n => { if (d.nafl[n.key]) { nawafilDays[n.key]++; dayActive = true; } });
        if (d.quran) {
          const p = Number(d.quran.paras) || 0;
          if (p > 0) { parasTotal += p; dayActive = true; parasByDay.push(dayLbl + ': ' + (p === 0.5 ? 'نصف پارہ' : toUr(p) + ' پارے')); }
          if (d.quran.surahs) Object.entries(d.quran.surahs).forEach(([sn, v]) => { if (!v) return; dayActive = true; surahCounts[sn] = (surahCounts[sn] || 0) + (typeof v === 'number' ? v : 1); });
        }
        if (d.tasbeeh) {
          const k = parseInt(d.tasbeeh.kalima, 10) || 0, dr = parseInt(d.tasbeeh.durood, 10) || 0, is = parseInt(d.tasbeeh.istighfar, 10) || 0;
          kalima += k; durood += dr; istighfar += is;
          if (k > 0) kalimaByDay.push(dayLbl + ': ' + toUr(k));
          if (k + dr + is > 0) dayActive = true;
        }
        if (d.qazaAda) { const qa = parseInt(d.qazaAda, 10) || 0; qazaAdaSum += qa; if (qa > 0) dayActive = true; }
        if (typeof d.qazaPending === 'number') latestQazaPending = d.qazaPending;
      }
      if (z && ((z.doneCats && Object.values(z.doneCats).some(Boolean)) || (z.counts && Object.values(z.counts).some(v => v > 0)))) { azkarDays++; dayActive = true; }
      if (dayActive) activeDays++;
    });
    return { activeDays, namazStats, nawafilDays, parasTotal, parasByDay, surahCounts, kalima, durood, istighfar, kalimaByDay, azkarDays, qazaAdaSum, latestQazaPending };
  }

  function getMemberSnapshot(member) {
    const todaySum = summarizeDates(member.id, [new Date()]);
    const weekSum = summarizeDates(member.id, getDatesForRange(7, new Date()));
    let daysSinceLast = null;
    for (let i = 0; i < 30; i++) {
      const checkDt = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - i, 12, 0, 0);
      if (summarizeDates(member.id, [checkDt]).activeDays > 0) { daysSinceLast = i; break; }
    }
    const fardToday = FARAZ.slice(0, 5).reduce((acc, f) => { const st = todaySum.namazStats[f.key]; return acc + (st.jam + st.inf + st.qaz > 0 ? 1 : 0); }, 0);
    const isAbsent = daysSinceLast === null || daysSinceLast >= 3;
    const isRegular = weekSum.activeDays >= 5;
    const statusText = isAbsent ? 'توجہ طلب' : (isRegular ? 'باقاعدہ' : 'فعال');
    const subText = daysSinceLast === null ? 'ابھی کوئی اندراج نہیں' : (daysSinceLast === 0 ? ('آج: ' + toUr(fardToday) + '/۵ نمازیں' + (todaySum.parasTotal > 0 ? ' • ' + toUr(todaySum.parasTotal) + ' پارہ' : '')) : ('آخری اندراج: ' + toUr(daysSinceLast) + ' دن پہلے'));
    return { isAbsent, isRegular, statusText, subText };
  }

  function hideAllAppScreens() {
    ['home-screen', 'prayers-screen', 'azkar-screen', 'azkar-reader-screen', 'qaza-screen', 'calendar-screen',
      'naseehat-screen', 'naseehat-reader-screen', 'chat-screen', 'mashwara-screen', 'notes-screen',
      'notes-editor-screen', 'notes-reader-screen', 'huqooq-screen', 'huqooq-detail-screen',
      'admin-ahwal-screen', 'admin-member-screen', 'admin-panel-screen', 'admin-ijtimai-screen'
    ].forEach(id => { const el = document.getElementById(id); if (el) el.classList.add('hidden'); });
  }

  window.AdminAhwalModule = {
    open() {
      if (!isAdmin()) { notify('یہ حصہ صرف ایڈمن کے لیے ہے۔'); return; }
      hideAllAppScreens();
      document.getElementById('admin-ahwal-screen').classList.remove('hidden');
      this.renderMembers();
      window.scrollTo(0, 0);
    },
    backHome() { this.hide(); const h = document.getElementById('home-screen'); if (h) h.classList.remove('hidden'); window.scrollTo(0, 0); },
    hide() { ['admin-ahwal-screen', 'admin-member-screen', 'ahw-msg-modal'].forEach(id => { const el = document.getElementById(id); if (el) el.classList.add('hidden'); }); },
    toggleSearch() {
      const wrap = document.getElementById('ahw-search-wrap'), inp = document.getElementById('ahw-search-inp');
      const show = wrap.classList.contains('hidden');
      wrap.classList.toggle('hidden', !show);
      if (show) inp.focus(); else { inp.value = ''; this.renderMembers(); }
    },
    setFilter(f) {
      activeFilter = f;
      ['all', 'focused', 'regular', 'absent'].forEach(k => { const b = document.getElementById('ahw-flt-' + k); if (b) b.classList.toggle('active', k === f); });
      this.renderMembers();
    },
    renderMembers() {
      const q = (document.getElementById('ahw-search-inp').value || '').trim().toLowerCase();
      const members = readMembers();
      const rows = members.map(m => ({ m, snap: getMemberSnapshot(m) })).filter(({ m, snap }) => {
        if (q && !(m.name || '').toLowerCase().includes(q) && !(m.city || '').toLowerCase().includes(q)) return false;
        if (activeFilter === 'focused') return !!m.focused;
        if (activeFilter === 'regular') return snap.isRegular;
        if (activeFilter === 'absent') return snap.isAbsent;
        return true;
      });
      const wrap = document.getElementById('ahw-members-list');
      if (!rows.length) {
        wrap.innerHTML = `<div class="ahw-empty">${members.length ? 'اس فلٹر میں کوئی متعلق نہیں ملا۔' : 'ابھی کوئی متعلق درج نہیں ہے۔'}</div>`;
        return;
      }
      wrap.innerHTML = rows.map(({ m, snap }) => `
        <div class="ahw-m-card ${snap.isAbsent ? 'alert' : ''}" onclick="AdminAhwalModule.openMember('${m.id}')">
          <div class="ahw-m-right">
            <span class="ahw-avatar" data-no-translate="1">${escapeHtml((m.name || 'م').trim().slice(0, 1))}</span>
            <div class="ahw-m-info">
              <div class="ahw-m-name" data-no-translate="1">${escapeHtml(m.name)}${m.city ? ' • ' + escapeHtml(m.city) : ''}</div>
              <div class="ahw-m-sub">${snap.subText}</div>
            </div>
          </div>
          <span class="ahw-m-status ${snap.isAbsent ? 'warn' : ''}">${m.focused ? '⭐ ' : ''}${snap.statusText}</span>
        </div>`).join('');
    },
    openMember(memberId) {
      const m = readMembers().find(x => x.id === memberId);
      if (!m) { this.open(); return; }
      activeMemberId = memberId; activePeriod = 'today'; expandedKey = null;
      document.getElementById('ahw-custom-date-inp').value = isoDate(new Date());
      hideAllAppScreens();
      document.getElementById('admin-member-screen').classList.remove('hidden');
      this.setPeriod('today');
      window.scrollTo(0, 0);
    },
    backToList() { activeMemberId = null; this.open(); },
    setPeriod(p) {
      activePeriod = p; expandedKey = null;
      ['today', 'week', 'month', 'custom'].forEach(k => { const b = document.getElementById('ahw-p-' + k); if (b) b.classList.toggle('active', k === p); });
      document.getElementById('ahw-custom-date-box').classList.toggle('hidden', p !== 'custom');
      this.renderMemberReport();
    },
    toggleExpand(key) { expandedKey = expandedKey === key ? null : key; this.renderMemberReport(); },
    toggleStar() {
      const list = readMembers(), m = list.find(x => x.id === activeMemberId);
      if (!m) return;
      m.focused = !m.focused; writeAllUsers(list); this.renderMemberReport();
      notify(m.focused ? 'متوجہ افراد میں شامل کر لیا گیا۔' : 'متوجہ نشان ہٹا دیا گیا۔');
    },
    saveNote() {
      localStorage.setItem('muhasaba_admin_note_' + activeMemberId, document.getElementById('ahw-secret-note').value);
      notify('خفیہ اصلاحی یادداشت محفوظ ہو گئی۔');
    },
    sendPrivateMessage() {
      const m = readMembers().find(x => x.id === activeMemberId);
      if (!m) return;
      document.getElementById('ahw-msg-to').textContent = 'بنام: ' + m.name + (m.city ? ' (' + m.city + ')' : '');
      const ta = document.getElementById('ahw-msg-text');
      ta.value = 'السلام علیکم محترم ' + m.name + '، ';
      document.getElementById('ahw-msg-modal').classList.remove('hidden');
      setTimeout(() => ta.focus(), 60);
    },
    closeMsgModal() { document.getElementById('ahw-msg-modal').classList.add('hidden'); },
    confirmSendPrivateMessage() {
      const m = readMembers().find(x => x.id === activeMemberId);
      if (!m) return;
      const text = (document.getElementById('ahw-msg-text').value || '').trim();
      if (!text) { notify('براہِ کرم پیغام لکھیں۔'); return; }
      deliverDirectMessage(m.name, m.city, text);
      this.closeMsgModal();
      notify('خصوصی پیغام ' + m.name + ' کو بھیج دیا گیا۔');
    },
    copyReport() {
      const m = readMembers().find(x => x.id === activeMemberId);
      if (!m) return;
      const sum = summarizeDates(m.id, getDatesByPeriod());
      const fardLines = FARAZ.map(f => { const s = sum.namazStats[f.key]; return `${f.label}: جماعت ${toUr(s.jam)}، انفرادی ${toUr(s.inf)}، قضا ${toUr(s.qaz)}`; }).join('\n');
      const text = `احوال: ${m.name}${m.city ? ' • ' + m.city : ''}\nفعال دن: ${toUr(sum.activeDays)}\n${fardLines}\nتلاوت پارے: ${toUr(sum.parasTotal)}\nکلمہ: ${toUr(sum.kalima)} | درود: ${toUr(sum.durood)} | استغفار: ${toUr(sum.istighfar)}`;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => notify('احوال کا خلاصہ کاپی ہو گیا۔')).catch(() => {});
    },
    renderMemberReport() {
      const m = readMembers().find(x => x.id === activeMemberId);
      if (!m) return;
      document.getElementById('ahw-det-name').textContent = m.name + (m.city ? ' • ' + m.city : '');
      document.getElementById('ahw-det-sub').textContent = 'انفرادی احوال • ' + toUr(getDatesByPeriod().length) + ' دن کا جائزہ';
      const starBtn = document.getElementById('ahw-star-btn');
      starBtn.textContent = m.focused ? '★' : '☆'; starBtn.classList.toggle('star-on', !!m.focused);

      const sum = summarizeDates(m.id, getDatesByPeriod());
      let trendHtml = `<span class="ahw-trend">فعال دن: ${toUr(sum.activeDays)}</span>`;
      if (activePeriod === 'week') {
        const prevDates = [];
        for (let i = 13; i >= 7; i--) prevDates.push(new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - i, 12, 0, 0));
        const diff = sum.activeDays - summarizeDates(m.id, prevDates).activeDays;
        trendHtml = diff >= 0 ? `<span class="ahw-trend">↑ پچھلے ہفتے سے +${toUr(diff)} دن</span>` : `<span class="ahw-trend down">↓ پچھلے ہفتے سے −${toUr(Math.abs(diff))} دن</span>`;
      }

      const namazRowsHtml = FARAZ.map(f => {
        const s = sum.namazStats[f.key], openKey = 'nm_' + f.key;
        const tagsHtml = s.days.length ? s.days.map(dtLbl => `<span class="ahw-day-tag">${escapeHtml(dtLbl)}</span>`).join('') : '<span>اس مدت میں کوئی تفصیل درج نہیں</span>';
        return `<div class="ahw-p-row" onclick="AdminAhwalModule.toggleExpand('${openKey}')">
          <div class="ahw-p-top"><span class="ahw-p-name">${f.label}</span>
            <div class="ahw-pills">
              <span class="ahw-pill jam">${toUr(s.jam)} جماعت</span>
              <span class="ahw-pill inf">${toUr(s.inf)} انفرادی</span>
              <span class="ahw-pill qaz">${toUr(s.qaz)} قضا</span>
            </div>
          </div>
          <div class="ahw-breakdown ${expandedKey === openKey ? '' : 'hidden'}">${tagsHtml}</div>
        </div>`;
      }).join('');

      const naflSummary = NAWAFIL.map(n => `${n.label}: ${toUr(sum.nawafilDays[n.key])} دن`).join(' • ');
      const surahList = Object.entries(sum.surahCounts).map(([nm, cnt]) => `${escapeHtml(nm)} (${toUr(cnt)} بار)`).join('، ');
      const quranDaysHtml = sum.parasByDay.length ? sum.parasByDay.map(x => `<span class="ahw-day-tag">${escapeHtml(x)}</span>`).join('') : '<span>اس مدت میں پاروں کا دن وار اندراج نہیں</span>';
      const kalimaDaysHtml = sum.kalimaByDay.length ? sum.kalimaByDay.map(x => `<span class="ahw-day-tag">${escapeHtml(x)}</span>`).join('') : '<span>اس مدت میں کلمہ کا دن وار اندراج نہیں</span>';
      const qazaLine = sum.latestQazaPending !== null ? `اس مدت میں ادا: ${toUr(sum.qazaAdaSum)} • کل باقی: ${toUr(sum.latestQazaPending)}` : `اس مدت میں ادا: ${toUr(sum.qazaAdaSum)}`;
      const savedNote = escapeHtml(localStorage.getItem('muhasaba_admin_note_' + m.id) || '');

      document.getElementById('ahw-report-body').innerHTML = `
        <div class="ahw-card"><div class="ahw-card-head"><span class="ahw-card-title">🕌 نمازیں و نوافل</span>${trendHtml}</div>${namazRowsHtml}<div class="ahw-sub-line"><strong>نوافل:</strong> ${naflSummary}</div></div>
        <div class="ahw-card" style="cursor:pointer;" onclick="AdminAhwalModule.toggleExpand('quran_days')">
          <div class="ahw-card-head"><span class="ahw-card-title">📖 تلاوتِ قرآن و سورتیں</span><span class="ahw-trend">${toUr(sum.parasTotal)} پارے</span></div>
          <div class="ahw-sub-line"><strong>سورتیں:</strong> ${surahList || 'کوئی سورت درج نہیں'}</div>
          <div class="ahw-breakdown ${expandedKey === 'quran_days' ? '' : 'hidden'}">${quranDaysHtml}</div>
        </div>
        <div class="ahw-card" style="cursor:pointer;" onclick="AdminAhwalModule.toggleExpand('kalima_days')">
          <div class="ahw-card-head"><span class="ahw-card-title">📿 تسبیحات و وظائف</span><span class="ahw-trend">اذکار: ${toUr(sum.azkarDays)} دن</span></div>
          <div class="ahw-sub-line"><strong>کلمہ:</strong> ${toUr(sum.kalima)} • <strong>درود شریف:</strong> ${toUr(sum.durood)} • <strong>استغفار:</strong> ${toUr(sum.istighfar)}</div>
          <div class="ahw-breakdown ${expandedKey === 'kalima_days' ? '' : 'hidden'}">${kalimaDaysHtml}</div>
        </div>
        <div class="ahw-card"><div class="ahw-card-head"><span class="ahw-card-title">⏳ میزانِ قضا</span></div><div class="ahw-sub-line">${qazaLine}</div></div>
        <div class="ahw-card">
          <div class="ahw-card-head"><span class="ahw-card-title">📝 خفیہ اصلاحی یادداشت (صرف ایڈمن)</span></div>
          <textarea id="ahw-secret-note" class="ahw-note-box" placeholder="اس متعلق کی اصلاح یا مشورے سے متعلق ذاتی نوٹ لکھیں...">${savedNote}</textarea>
          <div class="ahw-act-row">
            <button class="btn-outline" style="flex:0.8;" onclick="AdminAhwalModule.saveNote()">نوٹ محفوظ</button>
            <button class="btn-primary" style="flex:1.2;" onclick="AdminAhwalModule.sendPrivateMessage()">خصوصی اصلاحی پیغام بھیجیں</button>
          </div>
        </div>`;
    }
  };

  const origOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && /(متعلقین|احوال|نگرانی|ahwal|members)/i.test(name)) { AdminAhwalModule.open(); return; }
    AdminAhwalModule.hide();
    if (typeof origOpenModule === 'function') origOpenModule(name);
  };
  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () { AdminAhwalModule.hide(); if (typeof origLogoutApp === 'function') origLogoutApp(); };
})();