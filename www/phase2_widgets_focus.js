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
          <div class="home-focus-sub">${cfg.enabled ? ('فعال • باقی: ' + toUr(remMin) + ' منٹ') : ('نماز آٹو فوکس: ' + toUr(activePrayersCount) + '/۵ • ۴ ہوم ویجٹس')}</div>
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
        { id: 'circular', title: '۴. گول / کشکول ویجٹ (3×3)', desc: '۶ رنگین اوقاتِ نماز + جاری نماز کی سنہری پٹی + فوکس بٹن' }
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
    window.addEventListener('focus', () => {
      pushStateToAndroidWidgets();
      checkPendingWidgetAction();
      if (!focusScr.classList.contains('hidden')) renderFocusScreen();
    });
  }

  setTimeout(bootPhase2, 300);
})();
