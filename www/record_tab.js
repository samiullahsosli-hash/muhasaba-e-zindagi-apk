(function () {
  const oldStyle = document.getElementById('record-tab-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'record-tab-styles';
  style.textContent = `
    #record-tab-screen { flex: 1; display: flex; flex-direction: column; min-height: 100vh; padding-bottom: 84px; background: #F2F6F4; }
    .rec-header { position: sticky; top: 0; z-index: 16; background: #FFFFFF; border-bottom: 1px solid #DFEAE3; padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .rec-h-center { flex: 1; text-align: center; min-width: 0; }
    .rec-h-center h2 { font-size: 16px; font-weight: 700; color: #0F5132; line-height: 1.3; }
    .rec-h-center span { display: block; font-size: 11px; color: #64786D; }
    .rec-icon-btn { width: 35px; height: 35px; border-radius: 10px; border: 1px solid #CFE0D6; background: #EDF6F1; color: #0F5132; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; font-family: inherit; font-size: 14px; font-weight: 700; }
    .rec-icon-btn:hover { background: #DFF0E6; }
    .rec-body { padding: 13px 14px; display: flex; flex-direction: column; gap: 11px; flex: 1; }
    .rec-period-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; background: #E5EFE9; padding: 4px; border-radius: 14px; }
    .rec-p-btn { border: none; background: transparent; color: #2F5241; padding: 7px 4px; border-radius: 10px; font-family: inherit; font-size: 11.5px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    .rec-p-btn.active { background: #0F5132; color: #FFFFFF; box-shadow: 0 2px 7px rgba(15,81,50,0.2); }
    .rec-date-picker-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; background: #FFFFFF; border: 1px solid #DCE8E1; border-radius: 14px; padding: 9px 12px; font-size: 12.5px; color: #162920; }
    .rec-date-picker-bar.hidden { display: none; }
    .rec-date-inp { border: 1.5px solid #C6D8CD; border-radius: 10px; padding: 5px 9px; font-family: inherit; font-size: 12.5px; color: #0F5132; font-weight: 700; background: #FAFDFB; }
    .rec-hero { background: #FFFFFF; border: 1px solid #E2ECE6; border-radius: 17px; padding: 13px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; box-shadow: 0 3px 10px rgba(15,81,50,0.04); }
    .rec-hero-main { font-size: 15.5px; font-weight: 800; color: #162920; }
    .rec-hero-sub { font-size: 12px; color: #64786D; margin-top: 2px; }
    .rec-delta { font-size: 11.5px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: #E3F3E9; color: #0F5132; white-space: nowrap; }
    .rec-delta.down { background: #FDECEC; color: #B42318; }
    .rec-card { background: #FFFFFF; border: 1px solid #E2ECE6; border-radius: 17px; padding: 13px 14px; box-shadow: 0 3px 10px rgba(15,81,50,0.04); }
    .rec-card-title { font-size: 14.5px; font-weight: 700; color: #0F5132; margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between; }
    .rec-legend { display: flex; align-items: center; gap: 11px; flex-wrap: wrap; font-size: 11px; color: #5B7065; margin-bottom: 10px; }
    .rec-leg-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-left: 4px; vertical-align: middle; }
    .rec-namaz-item { padding: 8px 5px; border-bottom: 1px dashed #ECF2EE; cursor: pointer; border-radius: 10px; transition: background 0.12s; }
    .rec-namaz-item:last-child { border-bottom: none; }
    .rec-namaz-item:hover { background: #F6FBF8; }
    .rec-namaz-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; flex-wrap: wrap; }
    .rec-namaz-name { font-size: 13.5px; font-weight: 700; color: #162920; }
    .rec-namaz-counts { font-size: 11.5px; color: #4A6054; font-weight: 600; }
    .rec-bar-track { width: 100%; height: 11px; background: #E4ECE7; border-radius: 999px; overflow: hidden; display: flex; }
    .rec-bar-seg { height: 100%; transition: width 0.25s ease; }
    .rec-bar-seg.jam { background: #0F5132; }
    .rec-bar-seg.inf { background: #2563EB; }
    .rec-bar-seg.qaz { background: #C82333; }
    .rec-drawer { margin-top: 7px; padding: 9px 11px; background: #F4F9F6; border: 1px solid #E1ECE5; border-radius: 11px; font-size: 12px; color: #263D31; line-height: 1.8; }
    .rec-drawer.hidden { display: none; }
    .rec-mini-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .rec-mini-card { background: #FFFFFF; border: 1px solid #E2ECE6; border-radius: 15px; padding: 11px 7px; text-align: center; cursor: pointer; box-shadow: 0 2px 8px rgba(15,81,50,0.04); transition: transform 0.12s, border-color 0.12s; }
    .rec-mini-card:hover { border-color: #0F5132; transform: translateY(-1px); }
    .rec-mini-lbl { font-size: 12px; font-weight: 700; color: #162920; margin-bottom: 4px; }
    .rec-mini-val { font-size: 15px; font-weight: 800; color: #0F5132; margin-bottom: 5px; }
    .rec-mini-diff { display: inline-block; font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 999px; background: #E3F3E9; color: #0F5132; }
    .rec-mini-diff.down { background: #FDECEC; color: #B42318; }
    .rec-note-banner { background: linear-gradient(180deg, #FCF9F2 0%, #F7F2E6 100%); border: 1px solid #E7DEC8; border-right: 4px solid #C59326; border-radius: 15px; padding: 12px 13px; font-size: 12.5px; color: #3D4E44; line-height: 1.75; }
    body.dark-theme #record-tab-screen { background: #0E1713 !important; color: #E7F0EB !important; }
    body.dark-theme .rec-header, body.dark-theme .rec-date-picker-bar { background: #16241E !important; border-color: #253A30 !important; color: #EEF6F2 !important; }
    body.dark-theme .rec-hero, body.dark-theme .rec-card, body.dark-theme .rec-mini-card { background: #172620 !important; border-color: #283F34 !important; }
    body.dark-theme .rec-hero-main, body.dark-theme .rec-namaz-name, body.dark-theme .rec-mini-lbl { color: #EEF6F2 !important; }
    body.dark-theme .rec-card-title, body.dark-theme .rec-mini-val { color: #6EE7B7 !important; }
    body.dark-theme .rec-hero-sub, body.dark-theme .rec-namaz-counts, body.dark-theme .rec-legend { color: #9EB5A9 !important; }
    body.dark-theme .rec-period-bar { background: #1A2B24 !important; }
    body.dark-theme .rec-p-btn { color: #B4CDC0 !important; }
    body.dark-theme .rec-p-btn.active { background: #197A4E !important; color: #FFFFFF !important; }
    body.dark-theme .rec-bar-track { background: #24372E !important; }
    body.dark-theme .rec-drawer { background: #12201A !important; border-color: #263E33 !important; color: #C4EED8 !important; }
    body.dark-theme .rec-icon-btn, body.dark-theme .rec-delta, body.dark-theme .rec-mini-diff { background: #1F332A !important; border-color: #2E4A3D !important; color: #C4EED8 !important; }
    body.dark-theme .rec-note-banner { background: #1E2A22 !important; border-color: #354A3C !important; color: #DCE9E2 !important; }
    body.dark-theme .rec-date-inp { background: #111D18 !important; border-color: #2E4A3D !important; color: #EEF6F2 !important; }
  `;
  document.head.appendChild(style);

  const shell = document.querySelector('.app-shell') || document.body;
  const oldScr = document.getElementById('record-tab-screen');
  if (oldScr) oldScr.remove();

  const scr = document.createElement('section');
  scr.id = 'record-tab-screen';
  scr.className = 'hidden';
  scr.innerHTML = `
    <header class="rec-header">
      <button class="back-btn" onclick="RecordTabModule.backHome()">&#8594; ہوم</button>
      <div class="rec-h-center">
        <h2>میرا ریکارڈ</h2>
        <span id="rec-user-sub">ذاتی کارکردگی اور موازنہ</span>
      </div>
      <button class="rec-icon-btn" title="اپنا ریکارڈ کاپی کریں" onclick="RecordTabModule.copyPersonal()">📋</button>
    </header>
    <div class="rec-body">
      <div class="rec-period-bar">
        <button class="rec-p-btn active" id="rec-p-today" onclick="RecordTabModule.setPeriod('today')">آج</button>
        <button class="rec-p-btn" id="rec-p-week" onclick="RecordTabModule.setPeriod('week')">ہفتہ</button>
        <button class="rec-p-btn" id="rec-p-month" onclick="RecordTabModule.setPeriod('month')">مہینہ</button>
        <button class="rec-p-btn" id="rec-p-custom" onclick="RecordTabModule.setPeriod('custom')">متعین تاریخ</button>
      </div>
      <div id="rec-date-box" class="rec-date-picker-bar hidden">
        <span>مطلوبہ تاریخ چنیں:</span>
        <input id="rec-custom-date" class="rec-date-inp" type="date" onchange="RecordTabModule.render()" />
      </div>
      <div id="rec-content" style="display:flex; flex-direction:column; gap:11px;"></div>
    </div>
  `;
  shell.appendChild(scr);

  const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const URDU_DAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
  const PRAYERS = [
    { key: 'fajr', label: 'فجر' },
    { key: 'zuhr', label: 'ظہر' },
    { key: 'asr', label: 'عصر' },
    { key: 'maghrib', label: 'مغرب' },
    { key: 'isha', label: 'عشاء' },
    { key: 'witr', label: 'وتر' }
  ];

  const toUr = v => String(v).replace(/\d/g, d => URDU_DIGITS[Number(d)]);
  const isoDate = dt => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  const suffixDate = dt => dt.getFullYear() + '_' + String(dt.getMonth() + 1).padStart(2, '0') + '_' + String(dt.getDate()).padStart(2, '0');

  let activePeriod = 'today'; // 'today' | 'week' | 'month' | 'custom'
  let openKey = null;

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function notify(msg) {
    if (typeof showToast === 'function') showToast(msg);
  }

  function getCurrentUserName() {
    const el = document.getElementById('welcome-user-name');
    const txt = el ? el.textContent.trim() : '';
    return txt || 'صارف';
  }

  function getCurrentUserId() {
    const nm = getCurrentUserName();
    return 'user_' + nm.replace(/\s+/g, '_');
  }

  function readDayRec(dt) {
    try {
      const raw = localStorage.getItem('muhasaba_v3_day_' + suffixDate(dt));
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function readAzkarRec(dt) {
    try {
      const uid = getCurrentUserId();
      const raw = localStorage.getItem('muhasaba_azkar_prog_' + uid + '_' + suffixDate(dt));
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function getCustomDate() {
    const val = (document.getElementById('rec-custom-date').value || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
      const [y, m, d] = val.split('-').map(Number);
      return new Date(y, m - 1, d, 12, 0, 0);
    }
    return new Date();
  }

  function buildRange(anchor, daysCount, offset) {
    const arr = [];
    for (let i = daysCount - 1; i >= 0; i--) {
      arr.push(new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() - offset - i, 12, 0, 0));
    }
    return arr;
  }

  function getRanges() {
    const now = new Date();
    if (activePeriod === 'today') {
      return { cur: buildRange(now, 1, 0), prev: buildRange(now, 1, 1), label: 'آج (' + URDU_DAYS[now.getDay()] + ')' };
    }
    if (activePeriod === 'custom') {
      const dt = getCustomDate();
      const prev = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() - 1, 12, 0, 0);
      return { cur: [dt], prev: [prev], label: dt.getDate() + '/' + (dt.getMonth() + 1) + '/' + dt.getFullYear() + ' (' + URDU_DAYS[dt.getDay()] + ')' };
    }
    if (activePeriod === 'week') {
      return { cur: buildRange(now, 7, 0), prev: buildRange(now, 7, 7), label: 'گزشتہ ۷ دن' };
    }
    return { cur: buildRange(now, 30, 0), prev: buildRange(now, 30, 30), label: 'گزشتہ ۳۰ دن' };
  }

  function computePersonal(dates) {
    const namaz = {};
    PRAYERS.forEach(p => {
      namaz[p.key] = { jam: 0, inf: 0, qaz: 0, dayNotes: [] };
    });

    let quranDays = 0;
    let totalParas = 0;
    let azkarDays = 0;
    let qazaAdaTotal = 0;
    let score = 0;
    const detailLog = [];

    dates.forEach(dt => {
      const d = readDayRec(dt);
      const z = readAzkarRec(dt);
      const dayLabel = URDU_DAYS[dt.getDay()] + ' (' + dt.getDate() + '/' + (dt.getMonth() + 1) + ')';

      let dayHadQuran = false;
      let dayHadAzkar = false;
      const dayItems = [];

      if (d && d.fard) {
        PRAYERS.forEach(p => {
          const ent = d.fard[p.key];
          if (!ent || !ent.status) return;
          if (ent.status === 'jamaat') {
            namaz[p.key].jam++;
            namaz[p.key].dayNotes.push(dayLabel + ': جماعت');
            dayItems.push(p.label + ' جماعت');
            score += 3;
          } else if (ent.status === 'infiradi') {
            namaz[p.key].inf++;
            namaz[p.key].dayNotes.push(dayLabel + ': انفرادی');
            dayItems.push(p.label + ' انفرادی');
            score += 2;
          } else if (ent.status === 'qaza_ada' || ent.status === 'qaza') {
            namaz[p.key].qaz++;
            namaz[p.key].dayNotes.push(dayLabel + ': قضا');
            dayItems.push(p.label + ' قضا');
            score += 1;
          }
        });
      }

      if (d && d.quran) {
        const pNum = Number(d.quran.paras) || 0;
        const hasSurah = d.quran.surahs && Object.values(d.quran.surahs).some(Boolean);
        if (pNum > 0 || hasSurah) {
          dayHadQuran = true;
          totalParas += pNum;
          dayItems.push('تلاوت' + (pNum ? ' (' + toUr(pNum) + ' پارے)' : ''));
          score += 2;
        }
      }

      if (d && d.tasbeeh) {
        const tSum = (parseInt(d.tasbeeh.kalima, 10) || 0) + (parseInt(d.tasbeeh.durood, 10) || 0) + (parseInt(d.tasbeeh.istighfar, 10) || 0);
        if (tSum > 0) { dayHadAzkar = true; score += 2; }
      }
      if (z && ((z.doneCats && Object.values(z.doneCats).some(Boolean)) || (z.counts && Object.values(z.counts).some(v => v > 0)))) {
        dayHadAzkar = true;
        score += 2;
      }

      if (d && d.qazaAda) {
        const qa = parseInt(d.qazaAda, 10) || 0;
        if (qa > 0) { qazaAdaTotal += qa; score += 1; dayItems.push('قضا ادا: ' + toUr(qa)); }
      }

      if (dayHadQuran) quranDays++;
      if (dayHadAzkar) { azkarDays++; dayItems.push('اذکار'); }
      if (dayItems.length) detailLog.push(dayLabel + ' — ' + dayItems.join('، '));
    });

    return {
      daysCount: dates.length,
      namaz, quranDays, totalParas,
      azkarDays, qazaAdaTotal, score, detailLog
    };
  }

  function hideAllScreens() {
    [
      'home-screen', 'prayers-screen', 'azkar-screen', 'azkar-reader-screen',
      'qaza-screen', 'calendar-screen', 'naseehat-screen', 'naseehat-reader-screen',
      'chat-screen', 'notes-screen', 'notes-editor-screen', 'notes-reader-screen',
      'huqooq-screen', 'huqooq-detail-screen', 'admin-ahwal-screen', 'admin-member-screen',
      'admin-panel-screen', 'admin-ijtimai-screen', 'admin-sathi-screen', 'record-tab-screen'
    ].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    });
  }

  window.RecordTabModule = {
    open() {
      const dtInp = document.getElementById('rec-custom-date');
      if (dtInp && !dtInp.value) dtInp.value = isoDate(new Date());
      const subEl = document.getElementById('rec-user-sub');
      if (subEl) subEl.textContent = getCurrentUserName() + ' • ذاتی کارکردگی اور موازنہ';
      hideAllScreens();
      document.getElementById('record-tab-screen').classList.remove('hidden');
      this.render();
      window.scrollTo(0, 0);
    },
    backHome() {
      this.hide();
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
      window.scrollTo(0, 0);
    },
    hide() {
      const s = document.getElementById('record-tab-screen');
      if (s) s.classList.add('hidden');
    },
    setPeriod(p) {
      activePeriod = p;
      openKey = null;
      ['today', 'week', 'month', 'custom'].forEach(k => {
        const b = document.getElementById('rec-p-' + k);
        if (b) b.classList.toggle('active', k === p);
      });
      document.getElementById('rec-date-box').classList.toggle('hidden', p !== 'custom');
      this.render();
    },
    toggleDetail(key) {
      openKey = openKey === key ? null : key;
      this.render();
    },
    copyPersonal() {
      const { cur, label } = getRanges();
      const c = computePersonal(cur);
      const lines = PRAYERS.map(p => {
        const s = c.namaz[p.key];
        return `${p.label}: جماعت ${toUr(s.jam)}، انفرادی ${toUr(s.inf)}، قضا ${toUr(s.qaz)}`;
      }).join('\n');
      const txt = `${getCurrentUserName()} — میرا ریکارڈ (${label})\n${lines}\nتلاوت: ${toUr(c.quranDays)}/${toUr(c.daysCount)} دن | اذکار: ${toUr(c.azkarDays)}/${toUr(c.daysCount)} دن | قضا ادا: ${toUr(c.qazaAdaTotal)}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => notify('آپ کا ریکارڈ کاپی ہو گیا۔')).catch(() => {});
      }
    },
    render() {
      const { cur, prev, label } = getRanges();
      const c = computePersonal(cur);
      const p = computePersonal(prev);

      let pctDiff = 0;
      if (p.score > 0) pctDiff = Math.round(((c.score - p.score) / p.score) * 100);
      else if (c.score > 0) pctDiff = 100;

      const isDown = pctDiff < 0;
      const deltaText = isDown
        ? `↓ ${toUr(Math.abs(pctDiff))}٪ کمی (گزشتہ سے)`
        : `↑ ${toUr(pctDiff)}٪ بہتری (گزشتہ سے)`;

      const qDiff = c.quranDays - p.quranDays;
      const aDiff = c.azkarDays - p.azkarDays;
      const qaDiff = c.qazaAdaTotal - p.qazaAdaTotal;
      const fmtDiff = v => (v < 0 ? `↓ −${toUr(Math.abs(v))}` : `↑ +${toUr(v)}`);

      let lowestPrayer = PRAYERS[0].label;
      let lowestJam = Infinity;

      const namazHtml = PRAYERS.map(pr => {
        const st = c.namaz[pr.key];
        if (st.jam < lowestJam) { lowestJam = st.jam; lowestPrayer = pr.label; }

        const totalMarked = st.jam + st.inf + st.qaz;
        const denom = Math.max(c.daysCount, totalMarked, 1);
        const jamPct = Math.round((st.jam / denom) * 100);
        const infPct = Math.round((st.inf / denom) * 100);
        const qazPct = Math.round((st.qaz / denom) * 100);
        const jamRate = totalMarked ? Math.round((st.jam / totalMarked) * 100) : 0;

        const isOpen = openKey === 'nm_' + pr.key;
        const notesStr = st.dayNotes.length ? st.dayNotes.join(' • ') : 'اس مدت میں اس نماز کا اندراج موجود نہیں';

        return `
          <div class="rec-namaz-item" onclick="RecordTabModule.toggleDetail('nm_${pr.key}')">
            <div class="rec-namaz-top">
              <span class="rec-namaz-name">${pr.label} <small style="color:#0F5132;">(${toUr(jamRate)}٪ جماعت)</small></span>
              <span class="rec-namaz-counts">${toUr(st.jam)} جماعت • ${toUr(st.inf)} انفرادی • ${toUr(st.qaz)} قضا</span>
            </div>
            <div class="rec-bar-track">
              <div class="rec-bar-seg jam" style="width:${jamPct}%;"></div>
              <div class="rec-bar-seg inf" style="width:${infPct}%;"></div>
              <div class="rec-bar-seg qaz" style="width:${qazPct}%;"></div>
            </div>
            <div class="rec-drawer ${isOpen ? '' : 'hidden'}">
              <strong>دن وار کیفیت:</strong> ${escapeHtml(notesStr)}
            </div>
          </div>
        `;
      }).join('');

      const logText = c.detailLog.length ? c.detailLog.join(' | ') : 'اس مدت میں ابھی کوئی اندراج درج نہیں ہوا۔';
      const selfNote = `ذاتی جائزہ (${escapeHtml(label)}): <strong>${lowestPrayer}</strong> کی جماعت اور باقاعدگی پر خصوصی توجہ رکھیں، اور گزشتہ مدت کے مقابلے میں بہتری جاری رکھیں۔`;

      document.getElementById('rec-content').innerHTML = `
        <div class="rec-hero">
          <div>
            <div class="rec-hero-main">${escapeHtml(getCurrentUserName())} <small style="font-size:12px; color:#5B7065;">• ${escapeHtml(label)}</small></div>
            <div class="rec-hero-sub">تلاوت ${toUr(c.quranDays)} دن • اذکار ${toUr(c.azkarDays)} دن • قضا ادا ${toUr(c.qazaAdaTotal)}</div>
          </div>
          <span class="rec-delta ${isDown ? 'down' : ''}">${deltaText}</span>
        </div>

        <div class="rec-card">
          <div class="rec-card-title">
            <span>🕌 نمازوں کی ذاتی کیفیت</span>
            <span style="font-size:11px; color:#64786D; font-weight:600;">تفصیل کے لیے لکیر دبائیں</span>
          </div>
          <div class="rec-legend">
            <span><i class="rec-leg-dot" style="background:#0F5132;"></i>جماعت</span>
            <span><i class="rec-leg-dot" style="background:#2563EB;"></i>انفرادی</span>
            <span><i class="rec-leg-dot" style="background:#C82333;"></i>قضا</span>
            <span><i class="rec-leg-dot" style="background:#E4ECE7;"></i>باقی</span>
          </div>
          ${namazHtml}
        </div>

        <div class="rec-mini-grid">
          <div class="rec-mini-card" onclick="RecordTabModule.toggleDetail('card_quran')">
            <div class="rec-mini-lbl">تلاوتِ قرآن</div>
            <div class="rec-mini-val">${toUr(c.quranDays)} / ${toUr(c.daysCount)}</div>
            <span class="rec-mini-diff ${qDiff < 0 ? 'down' : ''}">${fmtDiff(qDiff)}</span>
          </div>
          <div class="rec-mini-card" onclick="RecordTabModule.toggleDetail('card_azkar')">
            <div class="rec-mini-lbl">اذکار و وظائف</div>
            <div class="rec-mini-val">${toUr(c.azkarDays)} / ${toUr(c.daysCount)}</div>
            <span class="rec-mini-diff ${aDiff < 0 ? 'down' : ''}">${fmtDiff(aDiff)}</span>
          </div>
          <div class="rec-mini-card" onclick="RecordTabModule.toggleDetail('card_qaza')">
            <div class="rec-mini-lbl">قضا ادائیگی</div>
            <div class="rec-mini-val">${toUr(c.qazaAdaTotal)}</div>
            <span class="rec-mini-diff ${qaDiff < 0 ? 'down' : ''}">${fmtDiff(qaDiff)}</span>
          </div>
        </div>

        <div class="rec-drawer ${openKey === 'card_quran' ? '' : 'hidden'}">
          <strong>تلاوت کی تفصیل:</strong> ${toUr(c.quranDays)} دن تلاوت درج ہوئی • کل پارے: ${toUr(c.totalParas)}۔
        </div>
        <div class="rec-drawer ${openKey === 'card_azkar' ? '' : 'hidden'}">
          <strong>اذکار و وظائف کی تفصیل:</strong> ${toUr(c.azkarDays)} دن اذکار/وظائف مکمل کیے گئے۔
        </div>
        <div class="rec-drawer ${openKey === 'card_qaza' ? '' : 'hidden'}">
          <strong>قضا ادائیگی کی تفصیل:</strong> اس مدت میں کل ${toUr(c.qazaAdaTotal)} قضا نمازیں ادا کی گئیں۔
        </div>

        <div class="rec-note-banner">
          <div>${selfNote}</div>
          <div style="margin-top:6px; font-size:11.5px; color:#5B7065;">${escapeHtml(logText)}</div>
        </div>
      `;
    }
  };

  // نچلی لمبی نیویگیشن پٹی کے بٹنز سے جوڑنا
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('button, a, .nav-item, .bottom-nav-item');
    if (!btn) return;
    const txt = (btn.textContent || '').trim();
    if (/^ریکارڈ(\s|$)/.test(txt) || /ریکارڈ/.test(txt) && btn.closest('.bottom-nav, .nav-bar, footer, [class*="nav"]')) {
      e.preventDefault();
      RecordTabModule.open();
    } else if (/^ہوم(\s|$)/.test(txt) && btn.closest('.bottom-nav, .nav-bar, footer, [class*="nav"]')) {
      RecordTabModule.hide();
    }
  }, true);

  const origOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && /(میرا ریکارڈ|ریکارڈ|record)/i.test(name) && !/(احوال|اجتماعی|رواداد)/i.test(name)) {
      RecordTabModule.open();
      return;
    }
    RecordTabModule.hide();
    if (typeof origOpenModule === 'function') origOpenModule(name);
  };

  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () {
    RecordTabModule.hide();
    if (typeof origLogoutApp === 'function') origLogoutApp();
  };
})();