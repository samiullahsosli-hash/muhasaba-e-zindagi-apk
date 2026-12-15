(function () {
  if (window.__MUHASABA_V31_FINAL_LOADED__) return;
  window.__MUHASABA_V31_FINAL_LOADED__ = true;

  const K_SESS = 'muhasaba_p2_active_session_v1';
  const K_GEN = 'muhasaba_p2_general_user_v1';
  const K_DEV = 'muhasaba_p2_dev_creds_v1';
  const K_ACC = 'muhasaba_p2_accounts_v1';
  const K_HL = 'muhasaba_p2_helpline_v1';
  const K_STATS = 'muhasaba_p2_install_stats_v1';
  const K_ABOUT = 'muhasaba_p2_about_custom_v1';
  const K_CERT = 'muhasaba_p2_cert_custom_v1';
  const K_DEV_SIG = 'muhasaba_v31_dev_signature_v1';
  const K_BIO_CRED = 'muhasaba_v31_webauthn_id_v1';
  const K_DAILY_EXT = 'muhasaba_v31_witr_fast_v1';
  const K_LANG = 'muhasaba_app_lang_v1';

  const DEV_DEF = { name: 'ڈیولپر', phone: '9606374870', code: '984457', circleId: '12135' };

  function rJson(k, d) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
  }
  function wJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function notify(m) {
    if (typeof window.showToast === 'function') window.showToast(m);
  }
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function getLang() {
    return localStorage.getItem(K_LANG) || 'ur';
  }
  function getSess() {
    return rJson(K_SESS, null);
  }
  function setSess(s) {
    wJson(K_SESS, s);
  }
  function isDev() {
    const s = getSess();
    return !!(s && s.role === 'developer');
  }
  function effRole() {
    const s = getSess();
    if (!s) return 'general_user';
    if (s.role === 'developer' && s.previewRole) return s.previewRole;
    return s.role || 'general_user';
  }

  // 1. Suppress legacy lock/login screens permanently
  function hideLegacyLocks() {
    ['lock-screen', 'login-screen', 'auth-modal'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) { el.classList.add('hidden'); el.style.display = 'none'; }
    });
  }
  hideLegacyLocks();
  setInterval(hideLegacyLocks, 400);

  // 2. White + Gold + Green Professional Styles for Lock, Registration, Home Prayer Card & Mihrab Certificate
  const st = document.createElement('style');
  st.id = 'muhasaba-v31-styles';
  st.textContent = `
    #p2-welcome-overlay {
      background: #F6F4EE !important;
      color: #111814 !important;
    }
    .v31-white-arch {
      width: 100%; max-width: 440px; min-height: 100vh; margin: 0 auto;
      background: #FFFFFF;
      border-left: 2px solid #D9BE74; border-right: 2px solid #D9BE74;
      display: flex; flex-direction: column; overflow-y: auto;
    }
    .v31-arch-top {
      background: linear-gradient(180deg, #FBF7EC 0%, #FFFFFF 100%);
      border-bottom: 2.5px solid #D4B563;
      border-radius: 0 0 46% 46% / 0 0 38px 38px;
      padding: 22px 18px 20px; text-align: center;
      box-shadow: 0 6px 18px rgba(15, 81, 50, 0.08);
    }
    .v31-arch-emblem {
      width: 54px; height: 54px; margin: 0 auto 8px; border-radius: 16px;
      background: #EDF7F1; border: 1.8px solid #C9A64E;
      display: flex; align-items: center; justify-content: center; font-size: 26px;
    }
    .v31-title-black { font-size: 23px; font-weight: 900; color: #0E2419; }
    .v31-sub-black { font-size: 12px; font-weight: 700; color: #2D3E35; margin-top: 2px; }
    .v31-body-pad { padding: 14px 16px 26px; display: flex; flex-direction: column; gap: 11px; }
    .v31-pill-user {
      background: #FBF7EC; border: 1.4px solid #D4B563; border-radius: 999px;
      padding: 7px 14px; text-align: center; font-size: 13.5px; font-weight: 800; color: #111814;
    }
    .v31-card-white {
      background: #FFFFFF; border: 1.5px solid #D8C07A; border-radius: 16px;
      padding: 13px; display: flex; flex-direction: column; gap: 9px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.04);
    }
    .v31-lbl { font-size: 12px; font-weight: 800; color: #111814; display: block; margin-bottom: 4px; }
    .v31-inp {
      width: 100%; padding: 10px 12px; border-radius: 11px;
      border: 1.4px solid #B9CEC2; background: #FAFDFB;
      color: #0D1712 !important; font-size: 14px; font-weight: 700; font-family: inherit;
    }
    .v31-btn-emerald {
      width: 100%; padding: 11px 14px; border: none; border-radius: 12px;
      background: linear-gradient(135deg, #0F5132, #197248); color: #FFFFFF;
      font-size: 14.5px; font-weight: 800; cursor: pointer; font-family: inherit;
    }
    .v31-btn-gold {
      width: 100%; padding: 10px 14px; border: 1.4px solid #B89235; border-radius: 12px;
      background: linear-gradient(135deg, #F6E2A6, #E5C168); color: #111814;
      font-size: 13.5px; font-weight: 800; cursor: pointer; font-family: inherit;
    }
    .v31-bio-medallion {
      margin: 4px auto; text-align: center; cursor: pointer;
      display: flex; flex-direction: column; align-items: center; gap: 5px;
    }
    .v31-bio-ring {
      width: 66px; height: 66px; border-radius: 50%;
      background: radial-gradient(circle, #EDF7F1 40%, #F9EBC3 100%);
      border: 2.2px solid #C8A44B; display: flex; align-items: center; justify-content: center;
      font-size: 32px; box-shadow: 0 6px 16px rgba(15, 81, 50, 0.14);
    }
    /* Home Prayer/Witr/Fast White+Gold+Green Card */
    .v31-worship-card {
      margin: 10px 12px; background: linear-gradient(180deg, #FFFFFF 0%, #FCF9F0 100%);
      border: 1.8px solid #D4B563; border-radius: 18px; padding: 12px;
      box-shadow: 0 6px 18px rgba(15, 81, 50, 0.08); color: #111814;
    }
    .v31-w-head {
      text-align: center; font-size: 14.5px; font-weight: 900; color: #0F5132;
      padding-bottom: 8px; border-bottom: 1px solid #EAD9A6; margin-bottom: 9px;
    }
    .v31-prayer-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; }
    .v31-p-chip {
      padding: 8px 3px; border-radius: 11px; border: 1.3px solid #D4B563;
      background: #FFFFFF; color: #111814; font-size: 12px; font-weight: 800;
      text-align: center; cursor: pointer; font-family: inherit;
    }
    .v31-p-chip.active { background: #E3F3EA; border-color: #0F5132; color: #0A3D24; }
    .v31-p-chip.done { box-shadow: inset 0 -3px 0 #198754; }
    .v31-strip {
      margin-top: 8px; padding: 7px; border-radius: 12px;
      background: #F4F9F6; border: 1px solid #C5DDD0;
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;
    }
    .v31-st-btn {
      padding: 6px 2px; border-radius: 8px; border: 1px solid #BFD5C9;
      background: #FFFFFF; color: #111814; font-size: 11px; font-weight: 800;
      cursor: pointer; font-family: inherit;
    }
    .v31-st-btn.sel { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .v31-subrow {
      margin-top: 8px; display: flex; align-items: center; justify-content: space-between; gap: 6px;
      padding-top: 7px; border-top: 1px dashed #E2CFA0;
    }
    .v31-subrow-lbl { font-size: 12.5px; font-weight: 800; color: #111814; white-space: nowrap; }
    .v31-mini-pills { display: flex; gap: 5px; flex-wrap: wrap; justify-content: flex-end; }
    .v31-mini-pill {
      padding: 5px 10px; border-radius: 9px; border: 1.2px solid #D4B563;
      background: #FFFFFF; color: #111814; font-size: 11.5px; font-weight: 800;
      cursor: pointer; font-family: inherit;
    }
    .v31-mini-pill.sel { background: #E1F2E8; border-color: #0F5132; color: #0B3E25; }
    .v31-open-full-btn {
      margin-top: 10px; width: 100%; padding: 9px 12px; border-radius: 12px;
      border: 1.4px solid #C8A64E; background: linear-gradient(135deg, #E8F5EE, #F8EED1);
      color: #0E2B1D; font-size: 13px; font-weight: 900; cursor: pointer; font-family: inherit;
    }
    /* Header Developer 5-Modes Bar */
    .v31-hdr-modes {
      display: flex; gap: 4px; flex-wrap: wrap; justify-content: center;
      padding: 6px 10px 8px; background: rgba(7, 42, 25, 0.45);
    }
    .v31-hm-pill {
      padding: 4px 9px; border-radius: 999px; border: 1px solid #E5C97B;
      background: #F6E6B4; color: #111814; font-size: 11px; font-weight: 800;
      cursor: pointer; font-family: inherit;
    }
    .v31-hm-pill.active { background: #0F5132; color: #FFFFFF; border-color: #FFFFFF; }
    /* Mihrab Official Certificate */
    .v31-cert-frame {
      background: linear-gradient(180deg, #FCF8EE 0%, #FFFFFF 50%, #F9F4E6 100%);
      border: 3px double #B89130; border-radius: 22px; padding: 16px 14px;
      position: relative; color: #111814;
    }
    .v31-cert-arch {
      border: 2px solid #0F5132; border-radius: 140px 140px 14px 14px;
      padding: 24px 14px 16px; text-align: center; background: #FFFFFF;
    }
  `;
  document.head.appendChild(st);

  // 3. Real Hardware Biometric Verification (WebAuthn / Native Android)
  async function verifyDeviceBiometric() {
    if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.authenticateBiometric === 'function') {
      return await new Promise(function (resolve) {
        window.__v31BioCb = function (ok) { resolve(!!ok); };
        window.MuhasabaAndroid.authenticateBiometric('__v31BioCb');
      });
    }
    if (window.PublicKeyCredential && navigator.credentials) {
      try {
        const challenge = new Uint8Array(32);
        window.crypto.getRandomValues(challenge);
        const savedId = localStorage.getItem(K_BIO_CRED);
        if (!savedId) {
          const userId = new Uint8Array(16);
          window.crypto.getRandomValues(userId);
          const cred = await navigator.credentials.create({
            publicKey: {
              challenge: challenge,
              rp: { name: 'Muhasaba-e-Zindagi' },
              user: { id: userId, name: 'muhasaba_user', displayName: 'Muhasaba User' },
              pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
              authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required' },
              timeout: 45000
            }
          });
          if (cred && cred.rawId) {
            const b64 = btoa(String.fromCharCode.apply(null, new Uint8Array(cred.rawId)));
            localStorage.setItem(K_BIO_CRED, b64);
            return true;
          }
          return false;
        } else {
          const raw = Uint8Array.from(atob(savedId), function (c) { return c.charCodeAt(0); });
          const assertion = await navigator.credentials.get({
            publicKey: {
              challenge: challenge,
              allowCredentials: [{ id: raw, type: 'public-key', transports: ['internal'] }],
              userVerification: 'required',
              timeout: 45000
            }
          });
          return !!assertion;
        }
      } catch (e) {
        return false;
      }
    }
    return false;
  }

  // 4. Override Lock & Registration Screens with Clean White + Gold + Green Design
  if (window.MuhasabaP2) {
    window.MuhasabaP2.unlockWithBiometric = async function () {
      const s = getSess();
      if (s && s.biometric === false) {
        notify('آپ نے رجسٹریشن میں بائیو میٹرک لاک کی اجازت نہیں دی تھی، پاس ورڈ استعمال کریں۔');
        return;
      }
      notify('فون کا فنگر پرنٹ / فیس تصدیق کریں...');
      const ok = await verifyDeviceBiometric();
      if (!ok) {
        notify('بائیو میٹرک تصدیق مکمل نہیں ہوئی، براہِ کرم فنگر پرنٹ لگائیں یا پاس ورڈ درج کریں۔');
        return;
      }
      window.MuhasabaP2.closeAuthOverlay();
      renderAllV31();
      notify('بائیو میٹرک تصدیق مکمل ہو گئی');
    };
  }

  function enhanceAuthOverlayWhiteTheme() {
    const ov = document.getElementById('p2-welcome-overlay');
    if (!ov || ov.classList.contains('hidden')) return;
    const s = getSess();
    const passInp = document.getElementById('p2-unlock-pass');
    if (passInp && s && !ov.dataset.v31LockStyled) {
      ov.dataset.v31LockStyled = '1';
      ov.innerHTML = `
        <div class="v31-white-arch">
          <div class="v31-arch-top">
            <div class="v31-arch-emblem">📖</div>
            <div class="v31-title-black">محاسبۂ زندگی</div>
            <div class="v31-sub-black">دوبارہ داخلہ و تحفظ</div>
          </div>
          <div class="v31-body-pad">
            <div class="v31-pill-user">👤 ${esc(s.name || 'صارف')} • موجودہ اکاؤنٹ</div>
            <div class="v31-card-white">
              <label class="v31-lbl" style="text-align:center;">اپنا پاس ورڈ / کوڈ درج کریں</label>
              <input id="p2-unlock-pass" class="v31-inp" type="password" placeholder="••••••••" style="text-align:center;" />
              <button type="button" class="v31-btn-emerald" onclick="MuhasabaP2.unlockWithPassword()">پاس ورڈ سے داخل ہوں ←</button>
            </div>
            <div class="v31-bio-medallion" onclick="MuhasabaP2.unlockWithBiometric()">
              <div class="v31-bio-ring">👆</div>
              <div style="font-size:13.5px; font-weight:900; color:#0F5132;">فنگر پرنٹ / بائیو میٹرک تصدیق</div>
              <div style="font-size:11px; color:#3B4C43;">فون کا فنگر پرنٹ یا فیس آئی ڈی استعمال کریں</div>
            </div>
            <button type="button" class="v31-btn-gold" onclick="MuhasabaP2.switchToOtherAccount()">🔄 دوسرا اکاؤنٹ</button>
            <div style="font-size:11px; color:#3B4C43; text-align:center;">دوسرے اکاؤنٹ، نمبر یا کوڈ سے داخلے کے لیے «دوسرا اکاؤنٹ» دبائیں۔</div>
          </div>
        </div>
      `;
    }
    const regName = document.getElementById('p2-reg-name');
    if (regName && !ov.dataset.v31RegStyled) {
      ov.dataset.v31RegStyled = '1';
      const hdr = ov.querySelector('.p2-form-hdr');
      if (hdr) {
        hdr.style.background = 'linear-gradient(180deg, #FBF7EC 0%, #FFFFFF 100%)';
        hdr.style.color = '#111814';
        hdr.style.borderBottom = '2px solid #D4B563';
        hdr.querySelectorAll('div').forEach(function (d) { d.style.color = '#111814'; });
      }
    }
  }
  setInterval(enhanceAuthOverlayWhiteTheme, 300);

  // 5. Home Screen: Unified White/Gold/Green Worship Card + Move Focus & Notification Bar to Profile + Header 5-Modes
  const W_LABELS = {
    ur: { head: 'نماز، وتر اور روزہ — روزمرہ محاسبہ', p: ['فجر', 'ظہر', 'عصر', 'مغرب', 'عشاء'], st: ['جماعت', 'انفرادی', 'قضا کر لی', 'قضا باقی'], witr: 'وتر:', wOpt: ['ادا کی', 'نہیں ادا کی'], fast: 'روزہ:', fOpt: ['فرض روزہ', 'قضا روزہ', 'نفل روزہ'], full: '📖 پورا کارڈ / تفصیلی ریکارڈ کھولیں ←' },
    ar: { head: 'الصلوات والوتر والصيام — المحاسبة اليومية', p: ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'], st: ['جماعة', 'منفرداً', 'قضاء أُدّي', 'قضاء باقٍ'], witr: 'الوتر:', wOpt: ['أُدّيت', 'لم تُؤدّ'], fast: 'الصيام:', fOpt: ['صيام فرض', 'صيام قضاء', 'صيام نفل'], full: '📖 فتح البطاقة الكاملة والسجل ←' },
    en: { head: 'Salah, Witr & Fasting — Daily Muhasaba', p: ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'], st: ['Jamaat', 'Individual', 'Qaza Done', 'Qaza Due'], witr: 'Witr:', wOpt: ['Offered', 'Not Offered'], fast: 'Fast:', fOpt: ['Fard Fast', 'Qaza Fast', 'Nafl Fast'], full: '📖 Open Full Card / Detailed Record →' },
    hi: { head: 'नमाज़, वित्र और रोज़ा — रोज़मर्रा मुहासबा', p: ['फ़ज्र', 'ज़ुहर', 'अस्र', 'मग़रिब', 'ईशा'], st: ['जमात', 'अकेले', 'क़ज़ा अदा की', 'क़ज़ा बाक़ी'], witr: 'वित्र:', wOpt: ['अदा की', 'नहीं अदा की'], fast: 'रोज़ा:', fOpt: ['फ़र्ज़ रोज़ा', 'क़ज़ा रोज़ा', 'नफ़्ल रोज़ा'], full: '📖 पूरा कार्ड / तफ़सीली रिकॉर्ड खोलें →' }
  };

  let activePrayerKey = 'fajr';
  const P_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const ST_KEYS = ['jamaat', 'individual', 'qaza_done', 'qaza_due'];

  function getWorshipDay() {
    const all = rJson(K_DAILY_EXT, {});
    const k = todayKey();
    if (!all[k]) all[k] = { prayers: {}, witr: '', fast: '' };
    return all[k];
  }
  function saveWorshipDay(dayObj) {
    const all = rJson(K_DAILY_EXT, {});
    all[todayKey()] = dayObj;
    wJson(K_DAILY_EXT, all);
    // Sync into main daily record & qaza counters
    const recKey = 'muhasaba_v3_day_' + todayKey();
    const rec = rJson(recKey, { fard: {}, quran: {}, tasbeeh: {} });
    if (!rec.fard) rec.fard = {};
    P_KEYS.forEach(function (pk) {
      if (dayObj.prayers[pk]) rec.fard[pk] = { status: dayObj.prayers[pk], updatedAt: Date.now() };
    });
    rec.witr = dayObj.witr;
    rec.fast = dayObj.fast;
    wJson(recKey, rec);
    if (typeof window.updateHomeSummary === 'function') { try { window.updateHomeSummary(); } catch (e) {} }
  }

  function renderHomeWorshipAndLayout() {
    const home = document.getElementById('home-screen');
    if (!home) return;

    // Move Focus Card & Long Notification Bar out of Home Screen
    const oldFocus = document.getElementById('home-focus-card');
    if (oldFocus) oldFocus.style.display = 'none';
    const oldNotif = document.getElementById('home-notif-card');
    if (oldNotif) oldNotif.style.display = 'none';
    const oldDevBar = document.getElementById('p2-home-dev-modebar');
    if (oldDevBar) oldDevBar.remove();

    // Reduce separate Namaz button from bottom grid
    const namazGridTile = home.querySelector('.tile-namaz');
    if (namazGridTile) namazGridTile.style.display = 'none';

    // Put Developer 5-Modes Bar in Top Header when actual Developer is logged in
    const topHdr = home.querySelector('.top-header') || home.firstElementChild;
    let hdrModes = document.getElementById('v31-header-modes');
    if (isDev() && topHdr) {
      if (!hdrModes) {
        hdrModes = document.createElement('div');
        hdrModes.id = 'v31-header-modes';
        hdrModes.className = 'v31-hdr-modes';
        topHdr.appendChild(hdrModes);
      }
      const cur = effRole();
      hdrModes.innerHTML = [
        ['developer', 'ڈیولپر'],
        ['special_admin', 'خاص ایڈمن'],
        ['general_admin', 'عام ایڈمن'],
        ['special_user', 'خاص صارف'],
        ['general_user', 'عام صارف']
      ].map(function (it) {
        return '<button type="button" class="v31-hm-pill ' + (cur === it[0] ? 'active' : '') + '" onclick="MuhasabaP2.setPreviewRole(\'' + it[0] + '\')">' + it[1] + '</button>';
      }).join('');
    } else if (hdrModes) {
      hdrModes.remove();
    }

    // Render White+Gold+Green Prayer/Witr/Fast Card on Home Screen
    const lang = getLang();
    const L = W_LABELS[lang] || W_LABELS.ur;
    const day = getWorshipDay();
    let card = document.getElementById('v31-worship-card');
    if (!card) {
      card = document.createElement('div');
      card.id = 'v31-worship-card';
      card.className = 'v31-worship-card';
      const dailyHead = document.getElementById('daily-section-heading');
      if (dailyHead && dailyHead.parentNode) dailyHead.parentNode.insertBefore(card, dailyHead);
      else home.appendChild(card);
    }

    const curSt = day.prayers[activePrayerKey] || '';
    card.innerHTML = `
      <div class="v31-w-head">${esc(L.head)}</div>
      <div class="v31-prayer-row">
        ${P_KEYS.map(function (pk, idx) {
          const isAct = pk === activePrayerKey;
          const isDone = !!day.prayers[pk];
          return '<button type="button" class="v31-p-chip ' + (isAct ? 'active ' : '') + (isDone ? 'done' : '') + '" onclick="MuhasabaV31.selectPrayer(\'' + pk + '\')">' + esc(L.p[idx]) + '</button>';
        }).join('')}
      </div>
      <div class="v31-strip">
        ${ST_KEYS.map(function (sk, idx) {
          return '<button type="button" class="v31-st-btn ' + (curSt === sk ? 'sel' : '') + '" onclick="MuhasabaV31.setPrayerStatus(\'' + activePrayerKey + '\',\'' + sk + '\')">' + esc(L.st[idx]) + '</button>';
        }).join('')}
      </div>
      <div class="v31-subrow">
        <span class="v31-subrow-lbl">${esc(L.witr)}</span>
        <div class="v31-mini-pills">
          <button type="button" class="v31-mini-pill ${day.witr === 'done' ? 'sel' : ''}" onclick="MuhasabaV31.setWitr('done')">✓ ${esc(L.wOpt[0])}</button>
          <button type="button" class="v31-mini-pill ${day.witr === 'missed' ? 'sel' : ''}" onclick="MuhasabaV31.setWitr('missed')">${esc(L.wOpt[1])}</button>
        </div>
      </div>
      <div class="v31-subrow">
        <span class="v31-subrow-lbl">${esc(L.fast)}</span>
        <div class="v31-mini-pills">
          <button type="button" class="v31-mini-pill ${day.fast === 'fard' ? 'sel' : ''}" onclick="MuhasabaV31.setFast('fard')">${esc(L.fOpt[0])}</button>
          <button type="button" class="v31-mini-pill ${day.fast === 'qaza' ? 'sel' : ''}" onclick="MuhasabaV31.setFast('qaza')">${esc(L.fOpt[1])}</button>
          <button type="button" class="v31-mini-pill ${day.fast === 'nafl' ? 'sel' : ''}" onclick="MuhasabaV31.setFast('nafl')">${esc(L.fOpt[2])}</button>
        </div>
      </div>
      <button type="button" class="v31-open-full-btn" onclick="MuhasabaV31.openFullWorshipPage()">${esc(L.full)}</button>
    `;
  }

  // 6. Profile Screen: Focus Mode + Notifications + Role Permissions + Admin Lists + Developer Signature
  function renderProfileV31Additions() {
    const prof = document.getElementById('profile-screen');
    if (!prof) return;
    let box = document.getElementById('v31-profile-tools');
    if (!box) {
      box = document.createElement('div');
      box.id = 'v31-profile-tools';
      box.style.cssText = 'margin:10px 12px 24px; display:flex; flex-direction:column; gap:10px;';
      prof.appendChild(box);
    }
    const accounts = rJson(K_ACC, []);
    const spAdmins = accounts.filter(function (a) { return a.role === 'special_admin'; });
    const gnAdmins = accounts.filter(function (a) { return a.role === 'general_admin'; });
    const devSig = localStorage.getItem(K_DEV_SIG) || '';

    let devAdminsHtml = '';
    if (isDev()) {
      devAdminsHtml = `
        <div class="v31-card-white">
          <div style="font-size:13.5px; font-weight:900; color:#0F5132;">خاص و عام ایڈمنز کی تفصیل (نام و پتہ)</div>
          <div style="font-size:12px;"><strong>خاص ایڈمنز (${spAdmins.length}):</strong><br>${spAdmins.map(function (a) { return '• ' + esc(a.name) + ' — ' + esc(a.city || 'پتہ درج نہیں') + ' (حلقہ: ' + esc(a.circleId || '-') + ')'; }).join('<br>') || 'کوئی نہیں'}</div>
          <div style="font-size:12px; margin-top:4px;"><strong>عام ایڈمنز (${gnAdmins.length}):</strong><br>${gnAdmins.map(function (a) { return '• ' + esc(a.name) + ' — ' + esc(a.city || 'پتہ درج نہیں') + ' (حلقہ: ' + esc(a.circleId || '-') + ')'; }).join('<br>') || 'کوئی نہیں'}</div>
        </div>
        <div class="v31-card-white">
          <div style="font-size:13.5px; font-weight:900; color:#0F5132;">مرکزی نگراں و ڈیولپر کے مستقل دستخط (سند کے لیے)</div>
          <input id="v31-dev-sig-inp" class="v31-inp" type="text" value="${esc(devSig)}" placeholder="اپنا نام / دستخط لکھیں (یہ تمام سندوں پر خود آئے گا)" />
          <button type="button" class="v31-btn-emerald" onclick="MuhasabaV31.saveDevSignature()">دستخط محفوظ کریں ✓</button>
        </div>
      `;
    }

    box.innerHTML = `
      ${devAdminsHtml}
      <div class="v31-card-white">
        <div style="font-size:13.5px; font-weight:900; color:#0F5132;">فوکس موڈ، وجیٹس اور نوٹیفیکیشنز</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
          <button type="button" class="v31-btn-emerald" onclick="if(window.MuhasabaPhase2) MuhasabaPhase2.openFocusScreen('timer')">🛡️ فوکس موڈ و وجیٹس</button>
          <button type="button" class="v31-btn-gold" onclick="if(window.NotificationsModule && NotificationsModule.openScreen) NotificationsModule.openScreen(); else document.getElementById('notif-btn')?.click();">🔔 نوٹیفیکیشنز دیکھیں</button>
        </div>
      </div>
    `;
  }

  // 7. Mihrab Certificate Enhancement (Central Developer Signature + Mentor/Teacher Signature + PNG/PDF Download)
  function enhanceCertificateModal() {
    const certPrint = document.getElementById('p2-cert-printable');
    if (!certPrint || certPrint.dataset.v31Enhanced) return;
    certPrint.dataset.v31Enhanced = '1';
    const devCreds = rJson(K_DEV, DEV_DEF);
    const devSig = localStorage.getItem(K_DEV_SIG) || devCreds.name || 'مفتی محمد سمیع اللہ';
    certPrint.className = 'v31-cert-frame';
    const sigRow = certPrint.querySelector('.cert-sig-row');
    if (sigRow) {
      const devCol = document.createElement('div');
      devCol.innerHTML = '<strong>مرکزی نگراں و ڈیولپر:</strong><br><span style="font-family:cursive; font-size:15px; color:#0F5132;">' + esc(devSig) + '</span>';
      sigRow.appendChild(devCol);
    }
  }
  setInterval(enhanceCertificateModal, 400);

  function renderAllV31() {
    renderHomeWorshipAndLayout();
    renderProfileV31Additions();
  }

  window.MuhasabaV31 = {
    selectPrayer: function (pk) { activePrayerKey = pk; renderHomeWorshipAndLayout(); },
    setPrayerStatus: function (pk, stVal) {
      const d = getWorshipDay();
      d.prayers[pk] = stVal;
      saveWorshipDay(d);
      renderHomeWorshipAndLayout();
      notify('نماز کی کیفیت محفوظ ہو گئی۔');
    },
    setWitr: function (val) {
      const d = getWorshipDay();
      d.witr = val;
      saveWorshipDay(d);
      renderHomeWorshipAndLayout();
      notify('وتر کا اندراج محفوظ ہو گیا۔');
    },
    setFast: function (val) {
      const d = getWorshipDay();
      d.fast = val;
      saveWorshipDay(d);
      renderHomeWorshipAndLayout();
      notify('روزے کا اندراج محفوظ ہو گیا۔');
    },
    openFullWorshipPage: function () {
      if (typeof window.openPrayerTracker === 'function') window.openPrayerTracker();
      else {
        const recBtn = document.querySelector('[data-nav="record"]');
        if (recBtn) recBtn.click();
      }
    },
    saveDevSignature: function () {
      const inp = document.getElementById('v31-dev-sig-inp');
      if (!inp) return;
      localStorage.setItem(K_DEV_SIG, inp.value.trim());
      notify('مرکزی نگراں و ڈیولپر کا دستخط تمام سندوں کے لیے محفوظ ہو گیا۔');
    }
  };

  setTimeout(renderAllV31, 350);
  setInterval(renderHomeWorshipAndLayout, 1500);
})();