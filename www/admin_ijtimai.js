(function () {
  const oldStyle = document.getElementById('admin-ijtimai-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'admin-ijtimai-styles';
  style.textContent = `
    #admin-ijtimai-screen{flex:1;display:flex;flex-direction:column;min-height:100vh;padding-bottom:48px;background:#F2F6F4}
    .ijt-header{position:sticky;top:0;z-index:16;background:#fff;border-bottom:1px solid #DFEAE3;padding:11px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px}
    .ijt-h-center{flex:1;text-align:center;min-width:0}
    .ijt-h-center h2{font-size:16px;font-weight:700;color:#0F5132;line-height:1.3}
    .ijt-h-center span{display:block;font-size:11px;color:#64786D}
    .ijt-icon-btn{width:35px;height:35px;border-radius:10px;border:1px solid #CFE0D6;background:#EDF6F1;color:#0F5132;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-family:inherit;font-size:14px;font-weight:700}
    .ijt-body{padding:13px 14px;display:flex;flex-direction:column;gap:11px;flex:1}
    .ijt-period-bar{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;background:#E5EFE9;padding:4px;border-radius:14px}
    .ijt-p-btn{border:none;background:transparent;color:#2F5241;padding:7px 4px;border-radius:10px;font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap}
    .ijt-p-btn.active{background:#0F5132;color:#fff;box-shadow:0 2px 7px rgba(15,81,50,.2)}
    .ijt-date-picker-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border:1px solid #DCE8E1;border-radius:14px;padding:9px 12px;font-size:12.5px;color:#162920}
    .ijt-date-picker-bar.hidden,.ijt-names-drawer.hidden{display:none}
    .ijt-date-inp{border:1.5px solid #C6D8CD;border-radius:10px;padding:5px 9px;font-family:inherit;font-size:12.5px;color:#0F5132;font-weight:700;background:#FAFDFB}
    .ijt-hero,.ijt-card{background:#fff;border:1px solid #E2ECE6;border-radius:17px;padding:13px 14px;box-shadow:0 3px 10px rgba(15,81,50,.04)}
    .ijt-hero{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
    .ijt-hero-main{font-size:15.5px;font-weight:800;color:#162920}
    .ijt-hero-sub{font-size:12px;color:#64786D;margin-top:2px}
    .ijt-delta{font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:999px;background:#E3F3E9;color:#0F5132;white-space:nowrap}
    .ijt-delta.down,.ijt-mini-diff.down{background:#FDECEC;color:#B42318}
    .ijt-card-title{font-size:14.5px;font-weight:700;color:#0F5132;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between}
    .ijt-legend{display:flex;align-items:center;gap:11px;flex-wrap:wrap;font-size:11px;color:#5B7065;margin-bottom:10px}
    .ijt-leg-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-left:4px;vertical-align:middle}
    .ijt-namaz-item{padding:8px 5px;border-bottom:1px dashed #ECF2EE;cursor:pointer;border-radius:10px}
    .ijt-namaz-item:last-child{border-bottom:none}
    .ijt-namaz-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap}
    .ijt-namaz-name{font-size:13.5px;font-weight:700;color:#162920}
    .ijt-namaz-counts{font-size:11.5px;color:#4A6054;font-weight:600}
    .ijt-bar-track{width:100%;height:11px;background:#E4ECE7;border-radius:999px;overflow:hidden;display:flex}
    .ijt-bar-seg{height:100%;transition:width .25s ease}
    .ijt-bar-seg.jam{background:#0F5132}.ijt-bar-seg.inf{background:#2563EB}.ijt-bar-seg.qaz{background:#C82333}
    .ijt-names-drawer{margin-top:7px;padding:9px 11px;background:#F4F9F6;border:1px solid #E1ECE5;border-radius:11px;font-size:12px;color:#263D31;line-height:1.8}
    .ijt-name-line{margin-bottom:3px}.ijt-name-line:last-child{margin-bottom:0}
    .ijt-mini-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
    .ijt-mini-card{background:#fff;border:1px solid #E2ECE6;border-radius:15px;padding:11px 7px;text-align:center;cursor:pointer;box-shadow:0 2px 8px rgba(15,81,50,.04)}
    .ijt-mini-lbl{font-size:12px;font-weight:700;color:#162920;margin-bottom:4px}
    .ijt-mini-val{font-size:15px;font-weight:800;color:#0F5132;margin-bottom:5px}
    .ijt-mini-diff{display:inline-block;font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;background:#E3F3E9;color:#0F5132}
    .ijt-focus-banner{background:linear-gradient(180deg,#FCF9F2 0%,#F7F2E6 100%);border:1px solid #E7DEC8;border-right:4px solid #C59326;border-radius:15px;padding:12px 13px;font-size:12.5px;color:#3D4E44;line-height:1.75}
    .ijt-remind-btn{margin-top:9px;width:100%;padding:10px 12px;border:1.5px solid #0F5132;border-radius:12px;background:#fff;color:#0F5132;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer}
    .ijt-aud-grid{display:grid;grid-template-columns:1fr;gap:7px;margin-bottom:10px}
    .ijt-aud-btn{text-align:right;padding:9px 12px;border-radius:11px;border:1.5px solid #CFE0D6;background:#F7FBF9;color:#1B3527;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:space-between}
    .ijt-aud-btn.active{background:#0F5132;color:#fff;border-color:#0F5132}
    .ijt-aud-btn span.cnt{font-size:11px;padding:2px 8px;border-radius:999px;background:rgba(15,81,50,.1)}
    .ijt-aud-btn.active span.cnt{background:rgba(255,255,255,.22);color:#fff}
    .ijt-msg-area{width:100%;min-height:96px;border:1.5px solid #CFE0D6;border-radius:12px;padding:9px 11px;font-family:inherit;font-size:13.5px;color:#162920;background:#FAFDFB;resize:vertical;outline:none;margin-bottom:10px}
    body.dark-theme #admin-ijtimai-screen{background:#0E1713!important;color:#E7F0EB!important}
    body.dark-theme .ijt-header,body.dark-theme .ijt-date-picker-bar{background:#16241E!important;border-color:#253A30!important;color:#EEF6F2!important}
    body.dark-theme .ijt-hero,body.dark-theme .ijt-card,body.dark-theme .ijt-mini-card{background:#172620!important;border-color:#283F34!important}
    body.dark-theme .ijt-hero-main,body.dark-theme .ijt-namaz-name,body.dark-theme .ijt-mini-lbl{color:#EEF6F2!important}
    body.dark-theme .ijt-card-title,body.dark-theme .ijt-mini-val{color:#6EE7B7!important}
    body.dark-theme .ijt-hero-sub,body.dark-theme .ijt-namaz-counts,body.dark-theme .ijt-legend{color:#9EB5A9!important}
    body.dark-theme .ijt-period-bar{background:#1A2B24!important}
    body.dark-theme .ijt-p-btn{color:#B4CDC0!important}
    body.dark-theme .ijt-p-btn.active,body.dark-theme .ijt-aud-btn.active{background:#197A4E!important;color:#fff!important}
    body.dark-theme .ijt-bar-track{background:#24372E!important}
    body.dark-theme .ijt-names-drawer{background:#12201A!important;border-color:#263E33!important;color:#C4EED8!important}
    body.dark-theme .ijt-icon-btn,body.dark-theme .ijt-delta,body.dark-theme .ijt-mini-diff,body.dark-theme .ijt-remind-btn,body.dark-theme .ijt-aud-btn{background:#1F332A!important;border-color:#2E4A3D!important;color:#C4EED8!important}
    body.dark-theme .ijt-focus-banner{background:#1E2A22!important;border-color:#354A3C!important;color:#DCE9E2!important}
    body.dark-theme .ijt-date-inp,body.dark-theme .ijt-msg-area{background:#111D18!important;border-color:#2E4A3D!important;color:#EEF6F2!important}
  `;
  document.head.appendChild(style);

  const shell = document.querySelector('.app-shell') || document.body;
  ['admin-ijtimai-screen', 'ijt-msg-modal'].forEach(id => { const el = document.getElementById(id); if (el) el.remove(); });

  const scr = document.createElement('section');
  scr.id = 'admin-ijtimai-screen';
  scr.className = 'hidden';
  scr.innerHTML = `
    <header class="ijt-header">
      <button class="back-btn" onclick="AdminIjtimaiModule.backHome()">&#8594; واپس</button>
      <div class="ijt-h-center"><h2>اجتماعی روداد</h2><span>مجموعی کارکردگی اور موازنہ</span></div>
      <button class="ijt-icon-btn" title="مکمل روداد کاپی کریں" onclick="AdminIjtimaiModule.copySummary()">📋</button>
    </header>
    <div class="ijt-body">
      <div class="ijt-period-bar">
        <button class="ijt-p-btn active" id="ijt-p-today" onclick="AdminIjtimaiModule.setPeriod('today')">آج</button>
        <button class="ijt-p-btn" id="ijt-p-week" onclick="AdminIjtimaiModule.setPeriod('week')">ہفتہ</button>
        <button class="ijt-p-btn" id="ijt-p-month" onclick="AdminIjtimaiModule.setPeriod('month')">مہینہ</button>
        <button class="ijt-p-btn" id="ijt-p-custom" onclick="AdminIjtimaiModule.setPeriod('custom')">متعین تاریخ</button>
      </div>
      <div id="ijt-date-box" class="ijt-date-picker-bar hidden">
        <span>مطلوبہ تاریخ چنیں:</span>
        <input id="ijt-custom-date" class="ijt-date-inp" type="date" onchange="AdminIjtimaiModule.render()" />
      </div>
      <div id="ijt-content" style="display:flex;flex-direction:column;gap:11px;"></div>
    </div>`;
  shell.appendChild(scr);

  const msgModal = document.createElement('div');
  msgModal.id = 'ijt-msg-modal';
  msgModal.className = 'modal-backdrop hidden';
  msgModal.innerHTML = `
    <div class="modal-box">
      <div class="modal-title">اجتماعی پیغام / یاددہانی</div>
      <div class="ijt-aud-grid">
        <button type="button" id="ijt-aud-all" class="ijt-aud-btn active" onclick="AdminIjtimaiModule.setAudience('all')">
          <span>سب متعلقین کو بھیجیں</span><span class="cnt" id="ijt-cnt-all">۰</span>
        </button>
        <button type="button" id="ijt-aud-regular" class="ijt-aud-btn" onclick="AdminIjtimaiModule.setAudience('regular')">
          <span>پابندی کرنے والوں کو (اندراج مکمل)</span><span class="cnt" id="ijt-cnt-regular">۰</span>
        </button>
        <button type="button" id="ijt-aud-qaza" class="ijt-aud-btn" onclick="AdminIjtimaiModule.setAudience('qaza')">
          <span>قضا یا غیر حاضر والوں کو</span><span class="cnt" id="ijt-cnt-qaza">۰</span>
        </button>
      </div>
      <textarea id="ijt-msg-text" class="ijt-msg-area" placeholder="اپنا پیغام یا یاددہانی یہاں لکھیں..."></textarea>
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="AdminIjtimaiModule.confirmSendBroadcast()">پیغام بھیجیں</button>
        <button class="btn-outline" onclick="AdminIjtimaiModule.closeBroadcastModal()">منسوخ</button>
      </div>
    </div>`;
  shell.appendChild(msgModal);

  const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const URDU_DAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
  const PRAYERS = [
    { key: 'fajr', label: 'فجر' }, { key: 'zuhr', label: 'ظہر' }, { key: 'asr', label: 'عصر' },
    { key: 'maghrib', label: 'مغرب' }, { key: 'isha', label: 'عشاء' }, { key: 'witr', label: 'وتر' }
  ];
  const toUr = v => String(v).replace(/\d/g, d => URDU_DIGITS[Number(d)]);
  const isoDate = dt => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  const suffixDate = dt => dt.getFullYear() + '_' + String(dt.getMonth() + 1).padStart(2, '0') + '_' + String(dt.getDate()).padStart(2, '0');

  let activePeriod = 'today', openDetailKey = null, selectedAudience = 'all';
  let lastGroups = { all: [], regular: [], qaza: [] };

  const isAdmin = () => (function(){ var s=document.getElementById('admin-section'); if(s) return !s.classList.contains('hidden'); try{ var a=JSON.parse(localStorage.getItem('muhasaba_saved_auth_v1')||'null'); return !!(a && (a.isAdmin===true || String(a.phone||'').replace(/[^0-9]/g,'')==='0000000000')); }catch(e){ return false; } })();
  const escapeHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const notify = msg => { if (typeof showToast === 'function') showToast(msg); };
  const nowTime = () => { const d = new Date(); let h = d.getHours(); const m = String(d.getMinutes()).padStart(2, '0'); return (h % 12 || 12) + ':' + m + (h >= 12 ? ' PM' : ' AM'); };

  function readMembers() {
    try { const a = JSON.parse(localStorage.getItem('muhasaba_chat_users_v1') || '[]'); return Array.isArray(a) ? a.filter(u => !u.isAdmin) : []; } catch (e) { return []; }
  }
  function readDayRecord(dt) { try { return JSON.parse(localStorage.getItem('muhasaba_v3_day_' + suffixDate(dt)) || 'null'); } catch (e) { return null; } }
  function readAzkarDay(uid, dt) { try { return JSON.parse(localStorage.getItem('muhasaba_azkar_prog_' + uid + '_' + suffixDate(dt)) || 'null'); } catch (e) { return null; } }

  function buildRange(anchor, daysCount, offset) {
    const list = [];
    for (let i = daysCount - 1; i >= 0; i--) list.push(new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() - offset - i, 12, 0, 0));
    return list;
  }

  function getPeriodRanges() {
    const now = new Date();
    if (activePeriod === 'today') return { cur: buildRange(now, 1, 0), prev: buildRange(now, 1, 1), label: 'آج (' + URDU_DAYS[now.getDay()] + ')' };
    if (activePeriod === 'custom') {
      const val = (document.getElementById('ijt-custom-date').value || '').trim();
      const dt = /^\d{4}-\d{2}-\d{2}$/.test(val) ? new Date(val.split('-')[0], val.split('-')[1] - 1, val.split('-')[2], 12, 0, 0) : now;
      return { cur: [dt], prev: [new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() - 1, 12, 0, 0)], label: dt.getDate() + '/' + (dt.getMonth() + 1) + '/' + dt.getFullYear() + ' (' + URDU_DAYS[dt.getDay()] + ')' };
    }
    if (activePeriod === 'week') return { cur: buildRange(now, 7, 0), prev: buildRange(now, 7, 7), label: 'گزشتہ ۷ دن' };
    return { cur: buildRange(now, 30, 0), prev: buildRange(now, 30, 30), label: 'گزشتہ ۳۰ دن' };
  }

  function computeCollective(members, dates) {
    const totalMembers = members.length;
    const activeIds = new Set(), activeNames = new Set(), qazaNames = new Set(), quranNames = new Set(), azkarNames = new Set();
    const namaz = {};
    PRAYERS.forEach(p => { namaz[p.key] = { jamCount: 0, infCount: 0, qazCount: 0, jamPeople: new Set(), infPeople: new Set(), qazPeople: new Set() }; });
    let totalParas = 0, totalQazaAda = 0, totalScore = 0;

    dates.forEach(dt => {
      const d = readDayRecord(dt);
      if (d) {
        if (d.fard) {
          PRAYERS.forEach(p => {
            const ent = d.fard[p.key];
            if (!ent || !ent.status) return;
            const aid = ent.userId || (members[0] && members[0].id) || 'member';
            const anm = ent.userName || (members[0] && members[0].name) || 'صارف';
            activeIds.add(aid); activeNames.add(anm);
            if (ent.status === 'jamaat') { namaz[p.key].jamCount++; namaz[p.key].jamPeople.add(anm); totalScore += 3; }
            else if (ent.status === 'infiradi') { namaz[p.key].infCount++; namaz[p.key].infPeople.add(anm); totalScore += 2; }
            else if (ent.status === 'qaza_ada' || ent.status === 'qaza') { namaz[p.key].qazCount++; namaz[p.key].qazPeople.add(anm); qazaNames.add(anm); totalScore += 1; }
          });
        }
        if (d.quran && ((Number(d.quran.paras) || 0) > 0 || (d.quran.surahs && Object.values(d.quran.surahs).some(Boolean)))) {
          totalParas += Number(d.quran.paras) || 0;
          const qid = d.quran.userId || (members[0] && members[0].id) || 'member';
          const qnm = d.quran.userName || (members[0] && members[0].name) || 'صارف';
          activeIds.add(qid); activeNames.add(qnm); quranNames.add(qnm); totalScore += 2;
        }
        if (d.tasbeeh && ((parseInt(d.tasbeeh.kalima, 10) || 0) + (parseInt(d.tasbeeh.durood, 10) || 0) + (parseInt(d.tasbeeh.istighfar, 10) || 0)) > 0) {
          const tid = d.tasbeeh.userId || (members[0] && members[0].id) || 'member';
          const tnm = d.tasbeeh.userName || (members[0] && members[0].name) || 'صارف';
          activeIds.add(tid); activeNames.add(tnm); azkarNames.add(tnm); totalScore += 2;
        }
        if (d.qazaAda && (parseInt(d.qazaAda, 10) || 0) > 0) { totalQazaAda += parseInt(d.qazaAda, 10); totalScore += 1; }
      }
      members.forEach(m => {
        const z = readAzkarDay(m.id, dt);
        if (z && ((z.doneCats && Object.values(z.doneCats).some(Boolean)) || (z.counts && Object.values(z.counts).some(v => v > 0)))) {
          azkarNames.add(m.name); activeIds.add(m.id); activeNames.add(m.name);
        }
      });
    });

    const activeCount = totalMembers ? Math.min(totalMembers, activeIds.size) : activeIds.size;
    return {
      totalMembers, activeCount, inactiveCount: Math.max(0, totalMembers - activeCount),
      namaz, quranCount: totalMembers ? Math.min(totalMembers, quranNames.size) : quranNames.size, quranMemberNames: quranNames,
      azkarCount: totalMembers ? Math.min(totalMembers, azkarNames.size) : azkarNames.size, azkarMemberNames: azkarNames,
      totalParas, totalQazaAda, totalScore,
      groups: {
        all: members,
        regular: members.filter(m => activeIds.has(m.id) || activeNames.has(m.name)),
        qaza: members.filter(m => qazaNames.has(m.name) || (!activeIds.has(m.id) && !activeNames.has(m.name)))
      }
    };
  }

  function hideAllAppScreens() {
    ['home-screen', 'prayers-screen', 'azkar-screen', 'azkar-reader-screen', 'qaza-screen', 'calendar-screen',
      'naseehat-screen', 'naseehat-reader-screen', 'chat-screen', 'mashwara-screen', 'notes-screen',
      'notes-editor-screen', 'notes-reader-screen', 'huqooq-screen', 'huqooq-detail-screen',
      'admin-ahwal-screen', 'admin-member-screen', 'admin-panel-screen', 'admin-ijtimai-screen'
    ].forEach(id => { const el = document.getElementById(id); if (el) el.classList.add('hidden'); });
  }

  window.AdminIjtimaiModule = {
    open() {
      if (!isAdmin()) { notify('یہ حصہ صرف ایڈمن کے لیے ہے۔'); return; }
      const dtInp = document.getElementById('ijt-custom-date');
      if (dtInp && !dtInp.value) dtInp.value = isoDate(new Date());
      hideAllAppScreens();
      document.getElementById('admin-ijtimai-screen').classList.remove('hidden');
      this.render();
      window.scrollTo(0, 0);
    },
    backHome() { this.hide(); const h = document.getElementById('home-screen'); if (h) h.classList.remove('hidden'); window.scrollTo(0, 0); },
    hide() { ['admin-ijtimai-screen', 'ijt-msg-modal'].forEach(id => { const s = document.getElementById(id); if (s) s.classList.add('hidden'); }); },
    setPeriod(p) {
      activePeriod = p; openDetailKey = null;
      ['today', 'week', 'month', 'custom'].forEach(k => { const b = document.getElementById('ijt-p-' + k); if (b) b.classList.toggle('active', k === p); });
      document.getElementById('ijt-date-box').classList.toggle('hidden', p !== 'custom');
      this.render();
    },
    toggleDetail(key) { openDetailKey = openDetailKey === key ? null : key; this.render(); },
    sendReminder() {
      document.getElementById('ijt-cnt-all').textContent = toUr(lastGroups.all.length);
      document.getElementById('ijt-cnt-regular').textContent = toUr(lastGroups.regular.length);
      document.getElementById('ijt-cnt-qaza').textContent = toUr(lastGroups.qaza.length);
      this.setAudience('all');
      const ta = document.getElementById('ijt-msg-text');
      ta.value = 'السلام علیکم محترم ساتھیوں! نماز، تلاوت اور اذکار کا روزانہ کا اندراج وقت پر ضرور مکمل کر لیں۔';
      document.getElementById('ijt-msg-modal').classList.remove('hidden');
      setTimeout(() => ta.focus(), 60);
    },
    setAudience(aud) {
      selectedAudience = aud;
      ['all', 'regular', 'qaza'].forEach(k => { const b = document.getElementById('ijt-aud-' + k); if (b) b.classList.toggle('active', k === aud); });
    },
    closeBroadcastModal() { document.getElementById('ijt-msg-modal').classList.add('hidden'); },
    confirmSendBroadcast() {
      const text = (document.getElementById('ijt-msg-text').value || '').trim();
      if (!text) { notify('براہِ کرم پیغام لکھیں۔'); return; }
      const targets = lastGroups[selectedAudience] || [];
      if (!targets.length) { notify('اس زمرے میں فی الحال کوئی متعلق موجود نہیں ہے۔'); return; }

      const KEY_DM = 'muhasaba_rabta_dm_chats_v1';
      let dm = {};
      try { const p = JSON.parse(localStorage.getItem(KEY_DM) || '{}'); if (p && typeof p === 'object') dm = p; } catch (e) {}

      const t = nowTime();
      targets.forEach((m, idx) => {
        if (!m.name) return;
        if (!dm[m.name]) dm[m.name] = { city: m.city || 'بنگلور', messages: [] };
        if (!Array.isArray(dm[m.name].messages)) dm[m.name].messages = [];
        dm[m.name].messages.push({ id: 'dm_' + Date.now() + '_' + idx, from: 'admin', text, time: t, unanswered: false });
      });

      localStorage.setItem(KEY_DM, JSON.stringify(dm));
      this.closeBroadcastModal();
      notify(toUr(targets.length) + ' ساتھیوں کو پیغام بھیج دیا گیا۔');
    },
    copySummary() {
      const members = readMembers(), { cur, label } = getPeriodRanges(), c = computeCollective(members, cur);
      const pLines = PRAYERS.map(p => { const s = c.namaz[p.key]; return `${p.label}: جماعت ${toUr(s.jamCount)}، انفرادی ${toUr(s.infCount)}، قضا ${toUr(s.qazCount)}`; }).join('\n');
      const txt = `اجتماعی روداد (${label})\nکل متعلقین: ${toUr(c.totalMembers)} | فعال: ${toUr(c.activeCount)} | غیر حاضر: ${toUr(c.inactiveCount)}\n${pLines}\nتلاوت: ${toUr(c.quranCount)}/${toUr(c.totalMembers)} | اذکار: ${toUr(c.azkarCount)}/${toUr(c.totalMembers)} | قضا ادا: ${toUr(c.totalQazaAda)}`;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => notify('اجتماعی روداد کاپی ہو گئی۔')).catch(() => {});
    },
    render() {
      const members = readMembers(), { cur, prev, label } = getPeriodRanges();
      const c = computeCollective(members, cur), p = computeCollective(members, prev);
      lastGroups = c.groups;

      let pctDiff = p.totalScore > 0 ? Math.round(((c.totalScore - p.totalScore) / p.totalScore) * 100) : (c.totalScore > 0 ? 100 : 0);
      const isDown = pctDiff < 0;
      const deltaText = isDown ? `↓ ${toUr(Math.abs(pctDiff))}٪ کمی (گزشتہ سے)` : `↑ ${toUr(pctDiff)}٪ بہتری (گزشتہ سے)`;
      const fmtDiff = v => (v < 0 ? `↓ −${toUr(Math.abs(v))}` : `↑ +${toUr(v)}`);

      let weakestPrayer = PRAYERS[0].label, lowestJam = Infinity;
      const namazHtml = PRAYERS.map(pr => {
        const st = c.namaz[pr.key], sumE = st.jamCount + st.infCount + st.qazCount;
        if (st.jamCount < lowestJam) { lowestJam = st.jamCount; weakestPrayer = pr.label; }
        const denom = Math.max(sumE, c.totalMembers, 1);
        const jamPct = Math.round((st.jamCount / denom) * 100), infPct = Math.round((st.infCount / denom) * 100), qazPct = Math.round((st.qazCount / denom) * 100);
        const jamShare = sumE ? Math.round((st.jamCount / sumE) * 100) : 0;
        const seenAny = new Set([...st.jamPeople, ...st.infPeople, ...st.qazPeople]);
        const noEntry = members.map(m => m.name).filter(nm => !seenAny.has(nm)).join('، ') || 'سب کا اندراج موجود';

        return `<div class="ijt-namaz-item" onclick="AdminIjtimaiModule.toggleDetail('nm_${pr.key}')">
          <div class="ijt-namaz-top">
            <span class="ijt-namaz-name">${pr.label} <small style="color:#0F5132;">(${toUr(jamShare)}٪ جماعت)</small></span>
            <span class="ijt-namaz-counts">${toUr(st.jamCount)} جماعت • ${toUr(st.infCount)} انفرادی • ${toUr(st.qazCount)} قضا</span>
          </div>
          <div class="ijt-bar-track">
            <div class="ijt-bar-seg jam" style="width:${jamPct}%;"></div>
            <div class="ijt-bar-seg inf" style="width:${infPct}%;"></div>
            <div class="ijt-bar-seg qaz" style="width:${qazPct}%;"></div>
          </div>
          <div class="ijt-names-drawer ${openDetailKey === 'nm_' + pr.key ? '' : 'hidden'}">
            <div class="ijt-name-line"><strong>جماعت:</strong> ${escapeHtml(Array.from(st.jamPeople).join('، ') || 'کوئی نہیں')}</div>
            <div class="ijt-name-line"><strong>انفرادی:</strong> ${escapeHtml(Array.from(st.infPeople).join('، ') || 'کوئی نہیں')}</div>
            <div class="ijt-name-line"><strong>قضا:</strong> ${escapeHtml(Array.from(st.qazPeople).join('، ') || 'کوئی نہیں')}</div>
            <div class="ijt-name-line"><strong>بغیر اندراج:</strong> ${escapeHtml(noEntry)}</div>
          </div>
        </div>`;
      }).join('');

      const focusMsg = c.inactiveCount > 0
        ? `اجتماعی توجہ: <strong>${toUr(c.inactiveCount)}</strong> متعلقین کا اندراج باقی ہے؛ <strong>${weakestPrayer}</strong> کی جماعت اور باقاعدگی پر خصوصی توجہ کی ضرورت ہے۔`
        : `اجتماعی توجہ: <strong>${weakestPrayer}</strong> کی جماعت، تلاوت اور اذکار کی باقاعدگی برقرار رکھیں۔`;

      document.getElementById('ijt-content').innerHTML = `
        <div class="ijt-hero">
          <div>
            <div class="ijt-hero-main">کل متعلقین: ${toUr(c.totalMembers)} <small style="font-size:12px;color:#5B7065;">• ${escapeHtml(label)}</small></div>
            <div class="ijt-hero-sub">${toUr(c.activeCount)} فعال • ${toUr(c.inactiveCount)} غیر حاضر</div>
          </div>
          <span class="ijt-delta ${isDown ? 'down' : ''}">${deltaText}</span>
        </div>
        <div class="ijt-card">
          <div class="ijt-card-title"><span>🕌 نمازوں کی اجتماعی کیفیت</span><span style="font-size:11px;color:#64786D;font-weight:600;">نام دیکھنے کے لیے لکیر دبائیں</span></div>
          <div class="ijt-legend">
            <span><i class="ijt-leg-dot" style="background:#0F5132;"></i>جماعت</span>
            <span><i class="ijt-leg-dot" style="background:#2563EB;"></i>انفرادی</span>
            <span><i class="ijt-leg-dot" style="background:#C82333;"></i>قضا</span>
            <span><i class="ijt-leg-dot" style="background:#D8E3DC;"></i>باقی</span>
          </div>
          ${namazHtml}
        </div>
        <div class="ijt-mini-grid">
          <div class="ijt-mini-card" onclick="AdminIjtimaiModule.toggleDetail('card_quran')">
            <div class="ijt-mini-lbl">تلاوتِ قرآن</div><div class="ijt-mini-val">${toUr(c.quranCount)} / ${toUr(c.totalMembers)}</div>
            <span class="ijt-mini-diff ${c.quranCount - p.quranCount < 0 ? 'down' : ''}">${fmtDiff(c.quranCount - p.quranCount)}</span>
          </div>
          <div class="ijt-mini-card" onclick="AdminIjtimaiModule.toggleDetail('card_azkar')">
            <div class="ijt-mini-lbl">اذکار و وظائف</div><div class="ijt-mini-val">${toUr(c.azkarCount)} / ${toUr(c.totalMembers)}</div>
            <span class="ijt-mini-diff ${c.azkarCount - p.azkarCount < 0 ? 'down' : ''}">${fmtDiff(c.azkarCount - p.azkarCount)}</span>
          </div>
          <div class="ijt-mini-card" onclick="AdminIjtimaiModule.toggleDetail('card_qaza')">
            <div class="ijt-mini-lbl">قضا ادائیگی</div><div class="ijt-mini-val">${toUr(c.totalQazaAda)}</div>
            <span class="ijt-mini-diff ${c.totalQazaAda - p.totalQazaAda < 0 ? 'down' : ''}">${fmtDiff(c.totalQazaAda - p.totalQazaAda)}</span>
          </div>
        </div>
        <div class="ijt-names-drawer ${openDetailKey === 'card_quran' ? '' : 'hidden'}">
          <div class="ijt-name-line"><strong>تلاوت کرنے والے:</strong> ${escapeHtml(Array.from(c.quranMemberNames).join('، ') || 'کوئی نہیں')}</div>
          <div class="ijt-name-line"><strong>تلاوت باقی:</strong> ${escapeHtml(members.map(m => m.name).filter(nm => !c.quranMemberNames.has(nm)).join('، ') || 'سب شامل')} • <strong>کل پارے:</strong> ${toUr(c.totalParas)}</div>
        </div>
        <div class="ijt-names-drawer ${openDetailKey === 'card_azkar' ? '' : 'hidden'}">
          <div class="ijt-name-line"><strong>اذکار کرنے والے:</strong> ${escapeHtml(Array.from(c.azkarMemberNames).join('، ') || 'کوئی نہیں')}</div>
          <div class="ijt-name-line"><strong>اذکار باقی:</strong> ${escapeHtml(members.map(m => m.name).filter(nm => !c.azkarMemberNames.has(nm)).join('، ') || 'سب شامل')}</div>
        </div>
        <div class="ijt-names-drawer ${openDetailKey === 'card_qaza' ? '' : 'hidden'}">
          <div class="ijt-name-line"><strong>قضا ادائیگی:</strong> اس مدت میں مجموعی طور پر ${toUr(c.totalQazaAda)} قضا نمازیں ادا کی گئیں۔</div>
        </div>
        <div class="ijt-focus-banner">
          <div>${focusMsg}</div>
          <button class="ijt-remind-btn" onclick="AdminIjtimaiModule.sendReminder()">📢 اجتماعی پیغام / یاددہانی بھیجیں</button>
        </div>`;
    }
  };

  const origOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && /(اجتماعی|رواداد|مجموعی|ijtimai|collective)/i.test(name)) { AdminIjtimaiModule.open(); return; }
    AdminIjtimaiModule.hide();
    if (typeof origOpenModule === 'function') origOpenModule(name);
  };
  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () { AdminIjtimaiModule.hide(); if (typeof origLogoutApp === 'function') origLogoutApp(); };
})();