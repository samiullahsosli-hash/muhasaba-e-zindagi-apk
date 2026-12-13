/* =====================================================================
   مرحلہ ۲ — محاسبۂ زندگی: فوکس موڈ + چاروں ہوم اسکرین ویجٹس کا ربط
   1) ہوم اسکرین پر «فوکس موڈ (حفاظتِ اوقات)» کارڈ اور مکمل کنٹرول اسکرین
   2) اوقاتِ نماز، ہجری + انگریزی تاریخ، مقام، نمازوں کی صورتحال اور فوکس موڈ
      کو اینڈرائیڈ کے چاروں ویجٹس (مختصر، درمیانہ، جامع، گول/کشکول) سے ہم آہنگ کرنا
   3) ویجٹ پر کسی نماز کو ٹیپ کرنے پر براہِ راست ٹک نہ لگانا، بلکہ بائیو میٹرک/لاک
      کے بعد تصدیقی پینل کھولنا (ادا جماعت سے / ادا انفرادی / قضا / عذرِ شرعی)
   ===================================================================== */
(function () {
  if (window.__MUHASABA_PHASE2_LOADED__) return;
  window.__MUHASABA_PHASE2_LOADED__ = true;

  const KEY_FOCUS = 'muhasaba_focus_mode_v2';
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
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      box-shadow: 0 5px 16px rgba(12, 62, 38, 0.16);
    }
    .home-focus-card.active-on {
      background: linear-gradient(135deg, #7C2D12 0%, #9A3412 100%);
      border-color: #FCD34D;
      border-bottom-color: #F59E0B;
    }
    .home-focus-left { display: flex; align-items: center; gap: 11px; min-width: 0; flex: 1; }
    .home-focus-ico {
      width: 40px; height: 40px; border-radius: 12px;
      background: rgba(255,255,255,0.14); color: #F4DE9E;
      border: 1px solid rgba(230,201,122,0.5);
      display: flex; align-items: center; justify-content: center;
      font-size: 19px; flex-shrink: 0;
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
    .fm-body { padding: 14px; display: flex; flex-direction: column; gap: 12px; }
    .fm-card {
      background: #FFFFFF; border: 1.2px solid #D8E6DD; border-radius: 18px;
      padding: 14px; box-shadow: 0 3px 12px rgba(15,55,35,0.06);
      display: flex; flex-direction: column; gap: 10px;
    }
    body.dark-theme .fm-card { background: #16261E; border-color: #2B4538; color: #EEF6F1; }
    .fm-dur-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; }
    .fm-dur-btn {
      padding: 8px 4px; border-radius: 11px; border: 1.2px solid #C8D9CF;
      background: #F7FBF9; color: #09150E; font-family: inherit;
      font-size: 12px; font-weight: 800; cursor: pointer; text-align: center;
    }
    .fm-dur-btn.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    body.dark-theme .fm-dur-btn { background: #1C2F26; border-color: #2F4B3E; color: #EEF6F1; }
    .fm-app-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 9px 11px; border-radius: 12px; border: 1px solid #E2ECE6; background: #FAFDFB;
    }
    body.dark-theme .fm-app-row { background: #112019; border-color: #284034; }
    .fm-toggle-btn {
      padding: 5px 12px; border-radius: 999px; border: 1px solid #C8D9CF;
      background: #FFFFFF; color: #2B4035; font-family: inherit;
      font-size: 11.5px; font-weight: 800; cursor: pointer;
    }
    .fm-toggle-btn.on { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .p2-modal-backdrop {
      position: fixed; inset: 0; z-index: 260;
      background: rgba(7, 25, 16, 0.62); backdrop-filter: blur(3px);
      display: flex; align-items: flex-end; justify-content: center; padding: 14px;
    }
    .p2-modal-backdrop.hidden { display: none !important; }
    .p2-modal-sheet {
      width: 100%; max-width: 420px; background: #FFFFFF;
      border: 1.5px solid #CBB57F; border-radius: 22px; padding: 16px;
      box-shadow: 0 20px 44px rgba(0,0,0,0.32);
      display: flex; flex-direction: column; gap: 9px;
    }
    body.dark-theme .p2-modal-sheet { background: #16261E; border-color: #466151; color: #EEF6F1; }
    .p2-choice-btn {
      width: 100%; padding: 13px 14px; border-radius: 14px;
      border: 1.3px solid #D6E4DC; background: #F8FCF9; color: #09150E;
      font-family: inherit; font-size: 14px; font-weight: 800;
      cursor: pointer; display: flex; align-items: center; justify-content: space-between;
    }
    .p2-choice-btn:hover { background: #E9F6EE; border-color: #0F5132; }
    .p2-choice-btn.warn { background: #FFF8EB; border-color: #F3D19C; color: #92400E; }
    body.dark-theme .p2-choice-btn { background: #1C2F26; border-color: #2E4A3D; color: #EEF6F1; }
  `;
  document.head.appendChild(st);

  /* ========= فوکس موڈ ڈیٹا ========= */
  function loadFocusCfg() {
    try {
      const raw = localStorage.getItem(KEY_FOCUS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (!Array.isArray(parsed.apps) || !parsed.apps.length) parsed.apps = DEFAULT_BLOCK_APPS.slice();
          return Object.assign({ enabled: false, durationMin: 30, endsAt: 0, autoPrayerFocus: true }, parsed);
        }
      }
    } catch (e) {}
    return { enabled: false, durationMin: 30, endsAt: 0, autoPrayerFocus: true, apps: DEFAULT_BLOCK_APPS.slice() };
  }

  function saveFocusCfg(cfg) {
    localStorage.setItem(KEY_FOCUS, JSON.stringify(cfg));
    pushStateToAndroidWidgets();
    renderHomeFocusCard();
    if (focusScr && !focusScr.classList.contains('hidden')) renderFocusScreen();
  }

  /* ========= آج کا ریکارڈ (نمازیں + تلاوت + ذکر) ========= */
  function getTodaySuffix() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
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
    if (typeof window.updateHomeSummary === 'function') {
      try { window.updateHomeSummary(); } catch (e) {}
    }
    if (typeof window.renderPrayerPanels === 'function') {
      try { window.renderPrayerPanels(); } catch (e) {}
    }
    pushStateToAndroidWidgets();
  }

  /* ========= اوقاتِ صلاۃ و تاریخ نکالنا (آف لائن + عین ایپ کے مطابق) ========= */
  function formatTime12(mins) {
    const total = ((Math.round(mins) % 1440) + 1440) % 1440;
    let h = Math.floor(total / 60);
    const m = total % 60;
    const h12 = (h % 12) || 12;
    return String(h12).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  function getAwqatSnapshot() {
    const now = new Date();
    let placeName = 'بنگلور';
    let times = {
      fajr: '05:18', sunrise: '06:35', dhuhr: '12:15',
      asr: '04:10', maghrib: '06:05', isha: '07:25'
    };
    let minutesMap = { fajr: 318, sunrise: 395, dhuhr: 735, asr: 970, maghrib: 1085, isha: 1165 };

    try {
      const cfgRaw = localStorage.getItem('muhasaba_awqat_settings_v1');
      if (cfgRaw) {
        const cfg = JSON.parse(cfgRaw);
        if (cfg && cfg.place && cfg.place.name) placeName = cfg.place.name;
      }
    } catch (e) {}

    /* اگر DOM میں اوقاتِ صلاۃ کارڈ موجود ہو تو اس کے حقیقی اوقات پڑھیں */
    try {
      const cells = document.querySelectorAll('[data-awq-key]');
      cells.forEach(el => {
        const k = el.getAttribute('data-awq-key');
        const t = (el.textContent || '').trim();
        if (k && /\d{1,2}:\d{2}/.test(t)) {
          const m = t.match(/(\d{1,2}):(\d{2})/);
          if (m) times[k] = m[1].padStart(2, '0') + ':' + m[2];
        }
      });
    } catch (e) {}

    /* اگلی نماز اور جاری نماز کی پیش رفت (0 تا 100 فیصد) */
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const seq = [
      { key: 'fajr', ur: 'فجر', min: minutesMap.fajr, t: times.fajr },
      { key: 'sunrise', ur: 'طلوع', min: minutesMap.sunrise, t: times.sunrise },
      { key: 'dhuhr', ur: 'ظہر', min: minutesMap.dhuhr, t: times.dhuhr },
      { key: 'asr', ur: 'عصر', min: minutesMap.asr, t: times.asr },
      { key: 'maghrib', ur: 'مغرب', min: minutesMap.maghrib, t: times.maghrib },
      { key: 'isha', ur: 'عشاء', min: minutesMap.isha, t: times.isha }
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
    const gregStr = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const dayUr = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'][now.getDay()];

    return {
      place: placeName,
      hijriDate: hijriStr || '۱۸ جمادی الثانی ۱۴۴۸ ھ',
      gregDate: gregStr + ' (' + dayUr + ')',
      times,
      currentKey: prevItem.key,
      nextKey: nextItem.key,
      nextUr: nextItem.ur,
      nextTime: nextItem.t,
      remainingText: remStr,
      progressPct
    };
  }

  /* ========= Android Native Bridge (SharedPreferences + AppWidget Refresh + Blocker) ========= */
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
      blockedPackages: (focus.apps || []).filter(a => a.on).map(a => a.pkg)
    };

    try {
      if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.syncWidgetAndFocus === 'function') {
        window.MuhasabaAndroid.syncWidgetAndFocus(JSON.stringify(payload));
      }
    } catch (e) {}
  }

  /* ========= نماز کے اندراج کا تصدیقی پینل (ویجٹ سے ٹیپ کرنے پر) ========= */
  let prayerModal = document.getElementById('p2-prayer-entry-modal');
  if (prayerModal) prayerModal.remove();
  prayerModal = document.createElement('div');
  prayerModal.id = 'p2-prayer-entry-modal';
  prayerModal.className = 'p2-modal-backdrop hidden';
  prayerModal.onclick = e => { if (e.target === prayerModal) prayerModal.classList.add('hidden'); };
  prayerModal.innerHTML = `<div id="p2-prayer-modal-box" class="p2-modal-sheet"></div>`;
  document.body.appendChild(prayerModal);

  function openPrayerConfirmModal(prayerKey) {
    const meta = PRAYERS_META.find(p => p.key === prayerKey) || PRAYERS_META[0];
    const rec = readTodayRecord();
    const curSt = (rec.fard && rec.fard[meta.key] && rec.fard[meta.key].status) || '';
    const box = document.getElementById('p2-prayer-modal-box');
    if (!box) return;

    box.innerHTML = `
      <div style="text-align:center; padding-bottom:8px; border-bottom:1px solid #E5EFE8;">
        <div style="font-size:17px; font-weight:800; color:#0F5132;">🕌 نمازِ ${esc(meta.ur)} کا اندراج</div>
        <div style="font-size:12px; color:#4D6357; margin-top:2px;">براہِ کرم درست کیفیت منتخب کریں (خودکار ٹک نہیں لگے گا)</div>
      </div>
      <button type="button" class="p2-choice-btn" onclick="MuhasabaPhase2.confirmPrayerEntry('${esc(meta.key)}','jamaat')">
        <span>✓ ادا کی (جماعت سے)</span>
        <span>${curSt === 'jamaat' ? 'منتخب' : '🕌'}</span>
      </button>
      <button type="button" class="p2-choice-btn" onclick="MuhasabaPhase2.confirmPrayerEntry('${esc(meta.key)}','infiradi')">
        <span>✓ ادا کی (انفرادی)</span>
        <span>${curSt === 'infiradi' ? 'منتخب' : '🤲'}</span>
      </button>
      <button type="button" class="p2-choice-btn warn" onclick="MuhasabaPhase2.confirmPrayerEntry('${esc(meta.key)}','qaza')">
        <span>⚠ قضا ہو گئی</span>
        <span>${curSt === 'qaza' ? 'منتخب' : '⏳'}</span>
      </button>
      <button type="button" class="p2-choice-btn" onclick="MuhasabaPhase2.confirmPrayerEntry('${esc(meta.key)}','uzr')">
        <span>• عذرِ شرعی</span>
        <span>${curSt === 'uzr' ? 'منتخب' : '📌'}</span>
      </button>
      <button type="button" class="btn-outline" style="width:100%; margin-top:2px;" onclick="document.getElementById('p2-prayer-entry-modal').classList.add('hidden')">منسوخ</button>
    `;
    prayerModal.classList.remove('hidden');
  }

  /* ========= فوکس موڈ اسکرین اور ہوم کارڈ ========= */
  const shell = document.querySelector('.app-shell') || document.body;
  const oldFocusScr = document.getElementById('focus-mode-screen');
  if (oldFocusScr) oldFocusScr.remove();
  const focusScr = document.createElement('section');
  focusScr.id = 'focus-mode-screen';
  focusScr.className = 'hidden';
  shell.appendChild(focusScr);

  function renderHomeFocusCard() {
    const bodyWrap = document.querySelector('#home-screen .home-body-wrap');
    if (!bodyWrap) return;
    let card = document.getElementById('home-focus-card');
    if (!card) {
      card = document.createElement('div');
      card.id = 'home-focus-card';
      card.className = 'home-focus-card';
      card.onclick = () => MuhasabaPhase2.openFocusScreen();
      bodyWrap.appendChild(card);
    }
    const cfg = loadFocusCfg();
    card.classList.toggle('active-on', !!cfg.enabled);
    const remMin = cfg.enabled && cfg.endsAt > Date.now() ? Math.ceil((cfg.endsAt - Date.now()) / 60000) : 0;
    card.innerHTML = `
      <div class="home-focus-left">
        <div class="home-focus-ico">${cfg.enabled ? '🔒' : '🛡️'}</div>
        <div style="min-width:0; flex:1;">
          <div class="home-focus-title">فوکس موڈ • حفاظتِ اوقات</div>
          <div class="home-focus-sub">${cfg.enabled ? ('فعال ہے • باقی: ' + toUr(remMin) + ' منٹ') : 'دھیان بٹانے والی ایپس کو عارضی طور پر بند رکھیں'}</div>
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
    const remMin = cfg.enabled && cfg.endsAt > Date.now() ? Math.ceil((cfg.endsAt - Date.now()) / 60000) : 0;
    const durs = [15, 30, 45, 60];

    focusScr.innerHTML = `
      <div class="ans-hero">
        <div class="ans-hero-top">
          <button type="button" class="back-btn ans-hero-btn" onclick="MuhasabaPhase2.closeFocusScreen()">&#8594; واپس</button>
          <span class="ans-hero-btn gold" style="cursor:default;">${cfg.enabled ? '🔒 فعال' : '🛡️ بند'}</span>
        </div>
        <div class="ans-hero-center">
          <div class="ans-hero-title">فوکس موڈ</div>
          <div class="ans-hero-en">حفاظتِ اوقات اور ایپ پابندی</div>
        </div>
      </div>

      <div class="fm-body">
        <div class="fm-card">
          <div style="font-size:15px; font-weight:800; color:#0F5132; text-align:center;">
            ${cfg.enabled ? ('فوکس موڈ جاری ہے — باقی وقت: ' + toUr(remMin) + ' منٹ') : 'مدت منتخب کریں اور فوکس موڈ شروع کریں'}
          </div>
          <div class="fm-dur-row">
            ${durs.map(m => `<button type="button" class="fm-dur-btn ${cfg.durationMin === m ? 'active' : ''}" onclick="MuhasabaPhase2.setFocusDuration(${m})">${toUr(m)} منٹ</button>`).join('')}
          </div>
          <button type="button" class="btn-primary" style="width:100%;" onclick="MuhasabaPhase2.toggleFocusMode()">
            ${cfg.enabled ? '🔓 فوکس موڈ بند کریں' : '🔒 فوکس موڈ آن کریں'}
          </button>
          <button type="button" class="btn-outline" style="width:100%;" onclick="MuhasabaPhase2.openAndroidAccessibilitySettings()">
            ⚙️ ایپ بلاکر کی اینڈرائیڈ اجازت کھولیں
          </button>
        </div>

        <div class="fm-card">
          <div style="font-size:14px; font-weight:800; color:#0F5132;">فوکس موڈ میں بند رہنے والی ایپس</div>
          ${(cfg.apps || []).map((a, idx) => `
            <div class="fm-app-row">
              <span style="font-size:13.5px; font-weight:700;">${esc(a.name)}</span>
              <button type="button" class="fm-toggle-btn ${a.on ? 'on' : ''}" onclick="MuhasabaPhase2.toggleBlockedApp(${idx})">
                ${a.on ? 'بند رہے گی ✓' : 'اجازت ہے'}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  window.MuhasabaPhase2 = {
    openFocusScreen() {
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
    setFocusDuration(mins) {
      const cfg = loadFocusCfg();
      cfg.durationMin = mins;
      saveFocusCfg(cfg);
    },
    toggleFocusMode(forceState) {
      const cfg = loadFocusCfg();
      const nextOn = (typeof forceState === 'boolean') ? forceState : !cfg.enabled;
      cfg.enabled = nextOn;
      cfg.endsAt = nextOn ? (Date.now() + (cfg.durationMin || 30) * 60000) : 0;
      saveFocusCfg(cfg);
      notify(nextOn ? ('فوکس موڈ ' + toUr(cfg.durationMin || 30) + ' منٹ کے لیے آن ہو گیا') : 'فوکس موڈ بند کر دیا گیا');
    },
    toggleBlockedApp(idx) {
      const cfg = loadFocusCfg();
      if (cfg.apps && cfg.apps[idx]) {
        cfg.apps[idx].on = !cfg.apps[idx].on;
        saveFocusCfg(cfg);
      }
    },
    openAndroidAccessibilitySettings() {
      try {
        if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.openAccessibilitySettings === 'function') {
          window.MuhasabaAndroid.openAccessibilitySettings();
          return;
        }
      } catch (e) {}
      notify('فون کی Settings > Accessibility میں جا کر «محاسبۂ زندگی فوکس موڈ» آن کر دیں۔');
    },
    handleWidgetLaunchAction(actionType, param) {
      if (actionType === 'prayer' && param) {
        openPrayerConfirmModal(param);
      } else if (actionType === 'toggle_focus') {
        this.toggleFocusMode();
      } else if (actionType === 'open_focus') {
        this.openFocusScreen();
      }
    },
    confirmPrayerEntry(prayerKey, statusVal) {
      writeTodayPrayerStatus(prayerKey, statusVal);
      prayerModal.classList.add('hidden');
      const meta = PRAYERS_META.find(p => p.key === prayerKey);
      notify('نمازِ ' + (meta ? meta.ur : '') + ' کا اندراج محفوظ ہو گیا اور ویجٹ اپ ڈیٹ ہو گیا۔');
    },
    syncNow() {
      pushStateToAndroidWidgets();
    }
  };

  /* اینڈرائیڈ بیک بٹن سے ربط */
  const prevBack = window.onNativeBackPressed;
  window.onNativeBackPressed = function () {
    if (!prayerModal.classList.contains('hidden')) {
      prayerModal.classList.add('hidden');
      return 'handled';
    }
    if (!focusScr.classList.contains('hidden')) {
      MuhasabaPhase2.closeFocusScreen();
      return 'handled';
    }
    if (typeof prevBack === 'function') return prevBack();
    return 'exit';
  };

  /* ایپ کھلنے پر URL ہیش یا native pending action چیک کرنا */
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
    window.addEventListener('focus', () => {
      pushStateToAndroidWidgets();
      checkPendingWidgetAction();
    });
  }

  setTimeout(bootPhase2, 350);
})();
