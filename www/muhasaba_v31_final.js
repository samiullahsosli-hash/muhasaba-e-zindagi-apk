(function () {
  if (window.__MUHASABA_V33_FINAL_LOADED__) return;
  window.__MUHASABA_V33_FINAL_LOADED__ = true;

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

  const DEV_DEF = { name: 'مفتی محمد سمیع اللہ', phone: '9606374870', code: '984457', circleId: '12135' };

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
  function getLang() { return localStorage.getItem(K_LANG) || 'ur'; }
  function getSess() { return rJson(K_SESS, null); }
  function setSess(s) { wJson(K_SESS, s); }
  function getDevCreds() {
    const saved = rJson(K_DEV, null);
    if (saved && saved.phone && saved.phone !== '0000000' && saved.code) return saved;
    wJson(K_DEV, DEV_DEF);
    return DEV_DEF;
  }
  function isDev() { const s = getSess(); return !!(s && s.role === 'developer'); }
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
      if (el) {
        el.classList.add('hidden');
        el.style.setProperty('display', 'none', 'important');
        el.style.setProperty('visibility', 'hidden', 'important');
        el.style.setProperty('opacity', '0', 'important');
      }
    });
  }
  hideLegacyLocks();
  setInterval(hideLegacyLocks, 200);

  // 2. Styles
  ['muhasaba-v31-styles', 'muhasaba-v32-styles'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  });
  const st = document.createElement('style');
  st.id = 'muhasaba-v33-styles';
  st.textContent = `
    #lock-screen, #login-screen, #auth-modal { display: none !important; visibility: hidden !important; }
    #v31-header-modes, #p2-home-dev-modebar { display: none !important; }
    #p2-welcome-overlay { background: #F6F4EE !important; color: #111814 !important; }
    .v31-white-arch {
      width: 100%; max-width: 440px; min-height: 100vh; margin: 0 auto;
      background: #FFFFFF; border-left: 2px solid #D9BE74; border-right: 2px solid #D9BE74;
      display: flex; flex-direction: column; overflow-y: auto;
    }
    .v31-arch-top {
      background: linear-gradient(180deg, #FBF7EC 0%, #FFFFFF 100%);
      border-bottom: 2.5px solid #D4B563; border-radius: 0 0 46% 46% / 0 0 38px 38px;
      padding: 22px 18px 20px; text-align: center; box-shadow: 0 6px 18px rgba(15, 81, 50, 0.08);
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
      box-shadow: 0 4px 14px rgba(0,0,0,0.04); color: #111814;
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
      font-size: 14px; font-weight: 800; cursor: pointer; font-family: inherit;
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
    .v31-mini-pill.sel { background: #0F5132; border-color: #0F5132; color: #FFFFFF; }
    .v31-open-full-btn {
      margin-top: 10px; width: 100%; padding: 9px 12px; border-radius: 12px;
      border: 1.4px solid #C8A64E; background: linear-gradient(135deg, #E8F5EE, #F8EED1);
      color: #0E2B1D; font-size: 13px; font-weight: 900; cursor: pointer; font-family: inherit;
    }
    /* Official Islamic Mihrab Certificate */
    .v33-cert-outer {
      background: linear-gradient(180deg, #FCF8EC 0%, #FFFFFF 50%, #F8F1DE 100%);
      border: 3px double #B68F2C; border-radius: 22px; padding: 14px;
      box-shadow: 0 8px 24px rgba(15, 81, 50, 0.12); color: #111814;
    }
    .v33-cert-arch {
      background: #FFFFFF; border: 2px solid #0F5132;
      border-radius: 150px 150px 14px 14px; padding: 26px 14px 16px;
      text-align: center; position: relative;
    }
    .v33-cert-bism { font-size: 16px; font-weight: 800; color: #0F5132; margin-bottom: 6px; }
    .v33-cert-title { font-size: 22px; font-weight: 900; color: #9E7316; margin: 4px 0; }
    .v33-cert-sub { font-size: 12.5px; font-weight: 800; color: #111814; margin-bottom: 10px; }
    .v33-cert-name-box {
      display: inline-block; padding: 6px 22px; border-radius: 999px;
      background: #FBF6E6; border: 1.5px solid #C8A245;
      font-size: 19px; font-weight: 900; color: #0E2419; margin: 6px 0 10px;
    }
    .v33-cert-sigs {
      margin-top: 16px; padding-top: 12px; border-top: 1px dashed #D4B563;
      display: grid; grid-template-columns: 1fr 1fr; gap: 10px; text-align: center;
    }
    .v33-sig-script {
      font-family: cursive, serif; font-size: 16px; font-weight: 800; color: #0F5132;
      min-height: 24px; margin: 4px 0;
    }
    .v33-hl-row {
      background: #F6FBF8; border: 1.3px solid #C4DDD0; border-radius: 13px;
      padding: 10px 12px; display: flex; align-items: center; justify-content: space-between;
      gap: 8px; cursor: pointer;
    }
  `;
  document.head.appendChild(st);

  // 3. Biometric & STRICT Password / Special Code Authentication
  async function verifyDeviceBiometric() {
    if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.authenticateBiometric === 'function') {
      return await new Promise(function (resolve) {
        window.__v33BioCb = function (ok) { resolve(!!ok); };
        window.MuhasabaAndroid.authenticateBiometric('__v33BioCb');
      });
    }
    if (window.PublicKeyCredential && navigator.credentials) {
      try {
        if (window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) {
          const avail = await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
          if (avail) {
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
                localStorage.setItem(K_BIO_CRED, btoa(String.fromCharCode.apply(null, new Uint8Array(cred.rawId))));
                return true;
              }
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
              if (assertion) return true;
            }
          }
        }
      } catch (e) {
        return false;
      }
    }
    const passEl = document.getElementById('p2-unlock-pass');
    if (passEl) {
      passEl.focus();
      passEl.style.borderColor = '#C62828';
    }
    notify('بائیو میٹرک تصدیق دستیاب نہیں؛ داخلے کے لیے اپنا درست پاس ورڈ درج کریں۔');
    return false;
  }

  function bindStrictAuth() {
    if (!window.MuhasabaP2) return;

    // STRICT unlockWithPassword: NEVER open if password is empty, unset, or wrong!
    window.MuhasabaP2.unlockWithPassword = function () {
      const inp = document.getElementById('p2-unlock-pass');
      const val = inp ? inp.value.trim() : '';
      if (!val) {
        notify('براہِ کرم پاس ورڈ یا کوڈ درج کریں۔');
        return;
      }
      const sess = getSess();
      const gen = rJson(K_GEN, null);
      const dev = getDevCreds();
      const accounts = rJson(K_ACC, []);

      let matched = false;
      if (sess && sess.role === 'developer') {
        matched = (val === String(dev.code).trim());
      } else if (sess && sess.password) {
        matched = (val === String(sess.password).trim());
      } else if (gen && gen.password) {
        matched = (val === String(gen.password).trim());
      } else if (sess && sess.phone) {
        const acc = accounts.find(function (a) { return String(a.phone).trim() === String(sess.phone).trim(); });
        if (acc && acc.code) matched = (val === String(acc.code).trim());
      }

      if (!matched) {
        if (inp) { inp.value = ''; inp.style.borderColor = '#C62828'; }
        notify('❌ پاس ورڈ یا کوڈ درست نہیں ہے، ایپ نہیں کھل سکتی۔');
        return;
      }
      window.MuhasabaP2.closeAuthOverlay();
      renderAllV33();
      notify('خوش آمدید');
    };

    // STRICT submitSpecialLogin: NEVER log in unless Circle ID + Phone + Password match Developer OR a registered Account!
    window.MuhasabaP2.submitSpecialLogin = function () {
      const circleId = ((document.getElementById('p2-sp-circle-id') || {}).value || '').trim();
      const phone = ((document.getElementById('p2-sp-phone') || {}).value || '').trim();
      const code = ((document.getElementById('p2-sp-code') || {}).value || '').trim();
      const biometric = !!((document.getElementById('p2-sp-bio') || {}).checked);
      const googleBackup = !!((document.getElementById('p2-sp-backup') || {}).checked);

      if (!circleId || !phone || !code) {
        notify('حلقہ/آئی ڈی نمبر، فون نمبر اور پاس ورڈ تینوں درج کرنا ضروری ہے۔');
        return;
      }

      const dev = getDevCreds();
      const accounts = rJson(K_ACC, []);

      if (String(dev.circleId).trim() === circleId && String(dev.phone).trim() === phone && String(dev.code).trim() === code) {
        wJson('muhasaba_saved_auth_v1', { name: dev.name, phone: phone, isAdmin: true, role: 'developer' });
        setSess({
          role: 'developer',
          name: dev.name,
          city: 'مرکز',
          phone: phone,
          password: code,
          circleId: circleId,
          biometric: biometric,
          googleBackup: googleBackup,
          joinedAt: Date.now()
        });
        window.MuhasabaP2.closeAuthOverlay();
        renderAllV33();
        notify('خوش آمدید، ' + dev.name);
        return;
      }

      const found = accounts.find(function (a) {
        return String(a.circleId || '').trim().toLowerCase() === circleId.toLowerCase() &&
               String(a.phone || '').trim() === phone &&
               String(a.code || '').trim() === code;
      });

      if (!found) {
        notify('❌ درج کردہ حلقہ نمبر، فون نمبر یا پاس ورڈ درست نہیں ہے۔');
        return;
      }

      const isAdm = (found.role === 'special_admin' || found.role === 'general_admin');
      wJson('muhasaba_saved_auth_v1', { name: found.name, phone: phone, isAdmin: isAdm, role: found.role });
      setSess({
        role: found.role,
        name: found.name,
        city: found.city || '',
        phone: phone,
        password: code,
        circleId: found.circleId,
        biometric: biometric,
        googleBackup: googleBackup,
        joinedAt: found.joinedAt || Date.now()
      });
      window.MuhasabaP2.closeAuthOverlay();
      renderAllV33();
      notify('خوش آمدید، ' + found.name);
    };

    window.MuhasabaP2.unlockWithBiometric = async function () {
      const s = getSess();
      if (s && s.biometric === false) {
        notify('آپ نے بائیو میٹرک لاک کی اجازت نہیں دی تھی، پاس ورڈ درج کریں۔');
        return;
      }
      const ok = await verifyDeviceBiometric();
      if (!ok) return;
      window.MuhasabaP2.closeAuthOverlay();
      renderAllV33();
      notify('بائیو میٹرک تصدیق مکمل ہو گئی');
    };
  }
  bindStrictAuth();
  setTimeout(bindStrictAuth, 500);

  function enhanceAuthOverlayWhiteTheme() {
    const ov = document.getElementById('p2-welcome-overlay');
    if (!ov || ov.classList.contains('hidden')) return;
    const s = getSess();
    const passInp = document.getElementById('p2-unlock-pass');
    if (passInp && s && !ov.dataset.v33LockStyled) {
      ov.dataset.v33LockStyled = '1';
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
  }
  setInterval(enhanceAuthOverlayWhiteTheme, 250);

  // 4. Three-Dots Menu: Single "موڈ" Accordion that expands the 5 modes
  function syncThreeDotsModeAccordion() {
    const drop = document.getElementById('tb-more-dropdown') || document.getElementById('top-menu-dropdown');
    if (!drop) return;
    const oldBox = document.getElementById('p2-topbar-dev-preview');
    if (!isDev()) {
      if (oldBox) oldBox.remove();
      return;
    }
    const cur = effRole();
    let wrap = document.getElementById('v32-menu-mode-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'v32-menu-mode-wrap';
      wrap.style.cssText = 'margin-bottom:4px;';
      if (oldBox) oldBox.replaceWith(wrap);
      else drop.insertBefore(wrap, drop.firstChild);
    } else if (oldBox) {
      oldBox.remove();
    }

    const isOpen = wrap.dataset.open === '1';
    wrap.innerHTML = `
      <button type="button" class="tb-item" id="v32-mode-trigger" style="width:100%; justify-content:space-between; font-weight:800; color:#0F5132;">
        <span class="tb-item-left"><span>🎭</span><span>موڈ</span></span>
        <span>${isOpen ? '▴' : '▾'}</span>
      </button>
      ${isOpen ? `
        <div style="padding:6px; margin:4px 6px; background:#F3F9F5; border:1px solid #C2DDD0; border-radius:11px; display:flex; flex-direction:column; gap:4px;">
          ${[
            ['developer', '۱. ڈیولپر'],
            ['special_admin', '۲. خاص ایڈمن'],
            ['general_admin', '۳. عام ایڈمن'],
            ['special_user', '۴. خاص صارف'],
            ['general_user', '۵. عام صارف']
          ].map(function (it) {
            const act = cur === it[0];
            return '<button type="button" data-role="' + it[0] + '" class="v32-role-pick" style="padding:7px 10px; border-radius:8px; border:1px solid ' + (act ? '#0F5132' : '#D4B563') + '; background:' + (act ? '#0F5132' : '#FFFFFF') + '; color:' + (act ? '#FFFFFF' : '#111814') + '; font-size:12px; font-weight:800; text-align:right; cursor:pointer; font-family:inherit;">' + it[1] + (act ? ' ✓' : '') + '</button>';
          }).join('')}
        </div>
      ` : ''}
    `;

    const trig = document.getElementById('v32-mode-trigger');
    if (trig) {
      trig.onclick = function (e) {
        e.stopPropagation();
        wrap.dataset.open = isOpen ? '0' : '1';
        syncThreeDotsModeAccordion();
      };
    }
    wrap.querySelectorAll('.v32-role-pick').forEach(function (btn) {
      btn.onclick = function (e) {
        e.stopPropagation();
        const r = btn.getAttribute('data-role');
        if (window.MuhasabaP2 && typeof window.MuhasabaP2.setPreviewRole === 'function') {
          window.MuhasabaP2.setPreviewRole(r);
        }
        wrap.dataset.open = '0';
        syncThreeDotsModeAccordion();
        renderAllV33();
      };
    });
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('#tb-more-btn')) {
      setTimeout(syncThreeDotsModeAccordion, 20);
    }
  }, true);

  // 5. Home Screen: Unified Worship Card (Toggleable) + Small Focus Mode Tile in Empty 6th Grid Slot
  const W_LABELS = {
    ur: { head: 'نماز، وتر اور روزہ — روزمرہ محاسبہ', p: ['فجر', 'ظہر', 'عصر', 'مغرب', 'عشاء'], st: ['جماعت', 'انفرادی', 'قضا کر لی', 'قضا باقی'], witr: 'وتر:', wOpt: ['ادا کی', 'نہیں ادا کی'], fast: 'روزہ:', fOpt: ['فرض روزہ', 'قضا روزہ', 'نفل روزہ'], full: '📖 پورا کارڈ / نماز کی مکمل تفصیل کھولیں ←', focusTile: 'فوکس موڈ' },
    ar: { head: 'الصلوات والوتر والصيام — المحاسبة اليومية', p: ['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'], st: ['جماعة', 'منفرداً', 'قضاء أُدّي', 'قضاء باقٍ'], witr: 'الوتر:', wOpt: ['أُدّيت', 'لم تُؤدّ'], fast: 'الصيام:', fOpt: ['صيام فرض', 'صيام قضاء', 'صيام نفل'], full: '📖 فتح صفحة الصلاة الكاملة ←', focusTile: 'وضع التركيز' },
    en: { head: 'Salah, Witr & Fasting — Daily Muhasaba', p: ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'], st: ['Jamaat', 'Individual', 'Qaza Done', 'Qaza Due'], witr: 'Witr:', wOpt: ['Offered', 'Not Offered'], fast: 'Fast:', fOpt: ['Fard Fast', 'Qaza Fast', 'Nafl Fast'], full: '📖 Open Full Salah Details Page →', focusTile: 'Focus Mode' },
    hi: { head: 'नमाज़, वित्र और रोज़ा — रोज़मर्रा मुहासबा', p: ['फ़ज्र', 'ज़ुहर', 'अस्र', 'मग़रिब', 'ईशा'], st: ['जमात', 'अकेले', 'क़ज़ा अदा की', 'क़ज़ा बाक़ी'], witr: 'वित्र:', wOpt: ['अदा की', 'नहीं अदा की'], fast: 'रोज़ा:', fOpt: ['फ़र्ज़ रोज़ा', 'क़ज़ा रोज़ा', 'नफ़्ल रोज़ा'], full: '📖 पूरा नमाज़ पेज खोलें →', focusTile: 'फ़ोकस मोड' }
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
    const recKey = 'muhasaba_v3_day_' + todayKey();
    const rec = rJson(recKey, { fard: {}, quran: {}, tasbeeh: {} });
    if (!rec.fard) rec.fard = {};
    P_KEYS.forEach(function (pk) {
      if (dayObj.prayers[pk]) {
        rec.fard[pk] = { status: dayObj.prayers[pk], updatedAt: Date.now() };
      } else {
        delete rec.fard[pk];
      }
    });
    rec.witr = dayObj.witr || '';
    rec.fast = dayObj.fast || '';
    wJson(recKey, rec);
    localStorage.setItem('muhasaba_v2_day_' + todayKey(), JSON.stringify(rec));
    if (typeof window.updateHomeSummary === 'function') { try { window.updateHomeSummary(); } catch (e) {} }
    if (typeof window.renderPrayerPanels === 'function') { try { window.renderPrayerPanels(); } catch (e) {} }
  }

  function renderHomeWorshipAndGrid() {
    const home = document.getElementById('home-screen');
    if (!home) return;

    const oldFocus = document.getElementById('home-focus-card');
    if (oldFocus) oldFocus.style.display = 'none';
    const oldNotif = document.getElementById('home-notif-card');
    if (oldNotif) oldNotif.style.display = 'none';
    const oldHdrModes = document.getElementById('v31-header-modes');
    if (oldHdrModes) oldHdrModes.remove();

    const lang = getLang();
    const L = W_LABELS[lang] || W_LABELS.ur;

    // Hide separate Namaz tile & place small Focus Mode tile in the empty 6th slot of the grid
    const namazTile = home.querySelector('.tile-namaz');
    if (namazTile) namazTile.style.display = 'none';

    const gridContainer = (namazTile && namazTile.parentElement) || home.querySelector('.main-grid') || (home.querySelector('.tile-wazaif') && home.querySelector('.tile-wazaif').parentElement);
    if (gridContainer) {
      let focusTile = document.getElementById('v33-grid-focus-tile');
      if (!focusTile) {
        focusTile = document.createElement('div');
        focusTile.id = 'v33-grid-focus-tile';
        focusTile.className = 'grid-card tile-focus';
        focusTile.style.cssText = 'border-bottom: 3px solid #0F5132; cursor: pointer;';
        focusTile.onclick = function () { MuhasabaV33.openFocus(); };
        gridContainer.appendChild(focusTile);
      }
      focusTile.innerHTML = `
        <div class="grid-card-icon" style="color:#0F5132; font-size:22px;">🛡️</div>
        <div class="grid-card-title">${esc(L.focusTile)}</div>
      `;
    }

    // Worship Card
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
          return '<button type="button" class="v31-p-chip ' + (isAct ? 'active ' : '') + (isDone ? 'done' : '') + '" onclick="MuhasabaV33.selectPrayer(\'' + pk + '\')">' + esc(L.p[idx]) + '</button>';
        }).join('')}
      </div>
      <div class="v31-strip">
        ${ST_KEYS.map(function (sk, idx) {
          return '<button type="button" class="v31-st-btn ' + (curSt === sk ? 'sel' : '') + '" onclick="MuhasabaV33.togglePrayerStatus(\'' + activePrayerKey + '\',\'' + sk + '\')">' + esc(L.st[idx]) + '</button>';
        }).join('')}
      </div>
      <div class="v31-subrow">
        <span class="v31-subrow-lbl">${esc(L.witr)}</span>
        <div class="v31-mini-pills">
          <button type="button" class="v31-mini-pill ${day.witr === 'done' ? 'sel' : ''}" onclick="MuhasabaV33.toggleWitr('done')">✓ ${esc(L.wOpt[0])}</button>
          <button type="button" class="v31-mini-pill ${day.witr === 'missed' ? 'sel' : ''}" onclick="MuhasabaV33.toggleWitr('missed')">${esc(L.wOpt[1])}</button>
        </div>
      </div>
      <div class="v31-subrow">
        <span class="v31-subrow-lbl">${esc(L.fast)}</span>
        <div class="v31-mini-pills">
          <button type="button" class="v31-mini-pill ${day.fast === 'fard' ? 'sel' : ''}" onclick="MuhasabaV33.toggleFast('fard')">${esc(L.fOpt[0])}</button>
          <button type="button" class="v31-mini-pill ${day.fast === 'qaza' ? 'sel' : ''}" onclick="MuhasabaV33.toggleFast('qaza')">${esc(L.fOpt[1])}</button>
          <button type="button" class="v31-mini-pill ${day.fast === 'nafl' ? 'sel' : ''}" onclick="MuhasabaV33.toggleFast('nafl')">${esc(L.fOpt[2])}</button>
        </div>
      </div>
      <button type="button" class="v31-open-full-btn" onclick="MuhasabaV33.openOriginalNamazPage()">${esc(L.full)}</button>
    `;
  }

  // 6. Complete Profile Hub (Developer Counts + Admin Lists + Role-Based Add Companion + WhatsApp Helpline + Focus/Notif)
  function renderCompleteProfile() {
    const prof = document.getElementById('profile-screen');
    if (!prof) return;

    // Hide duplicate older boxes so our clean unified profile renders cleanly
    const oldP2Hub = document.getElementById('p2-profile-hub');
    if (oldP2Hub) oldP2Hub.style.display = 'none';
    const oldV32Box = document.getElementById('v32-profile-focus-notif');
    if (oldV32Box) oldV32Box.remove();

    let box = document.getElementById('v33-profile-master');
    if (!box) {
      box = document.createElement('div');
      box.id = 'v33-profile-master';
      box.style.cssText = 'margin:10px 12px 26px; display:flex; flex-direction:column; gap:11px;';
      prof.appendChild(box);
    }

    const role = effRole();
    const actualDev = isDev();
    const sess = getSess() || { name: 'صارف', city: '', phone: '', role: 'general_user', joinedAt: Date.now() };
    const accounts = rJson(K_ACC, []);
    const stats = rJson(K_STATS, { generalUsers: 0 });
    const helplineMsgs = rJson(K_HL, []);
    const devSig = localStorage.getItem(K_DEV_SIG) || getDevCreds().name || 'مفتی محمد سمیع اللہ';

    const spAdmins = accounts.filter(function (a) { return a.role === 'special_admin'; });
    const gnAdmins = accounts.filter(function (a) { return a.role === 'general_admin'; });
    const spUsers = accounts.filter(function (a) { return a.role === 'special_user'; });

    function countMutaalliqeen(adminPhone) {
      if (!adminPhone) return 0;
      return spUsers.filter(function (u) { return String(u.createdByPhone || '').trim() === String(adminPhone).trim(); }).length;
    }

    // Role Permissions:
    // - Self-Edit: ONLY actual Developer and General User
    const canSelfEdit = (actualDev || role === 'general_user');
    // - Add Companion:
    //   Developer -> special_admin, general_admin, special_user
    //   Special Admin -> general_admin, special_user (NO special_admin)
    //   General Admin -> special_user ONLY (NO admin creation)
    //   Special User -> NONE (hidden)
    const canCreateSpecialAdmin = actualDev;
    const canCreateGeneralAdmin = (actualDev || role === 'special_admin');
    const canCreateSpecialUser = (actualDev || role === 'special_admin' || role === 'general_admin');
    const canAddAnyone = (canCreateSpecialAdmin || canCreateGeneralAdmin || canCreateSpecialUser);

    let html = '';

    // A. Profile Edit Section
    if (canSelfEdit) {
      html += `<button type="button" class="v31-btn-emerald" onclick="if(window.MuhasabaP2) MuhasabaP2.openProfileEditModal()">✎ پروفائل، پاس ورڈ اور بیک اپ میں ترمیم کریں</button>`;
    } else {
      html += `<div class="v31-card-white" style="font-size:12px; font-weight:700; color:#3B4C43; text-align:center;">🔒 پروفائل کی معلومات نگران / ڈیولپر کے زیرِ انتظام ہیں (خود ترمیم کی اجازت نہیں)۔</div>`;
    }

    // B. Developer-Only Full Counts, Admin Lists (Name + Address + Mutaalliqeen count), & Permanent Signature
    if (actualDev) {
      const totalAll = (Number(stats.generalUsers) || 0) + accounts.length + 1;
      html += `
        <div class="v31-card-white">
          <div style="font-size:14.5px; font-weight:900; color:#0F5132; border-bottom:1px solid #EAD9A6; padding-bottom:6px;">📊 ڈیولپر گنتی و شمار (مکمل تفصیل)</div>
          <div style="font-size:12.5px;">• عام صارفین: <strong>${Number(stats.generalUsers) || 0}</strong></div>
          <div style="font-size:12.5px;">• کل خاص ایڈمنز: <strong>${spAdmins.length}</strong></div>
          <div style="background:#FAF8F0; border:1px solid #E3D29E; border-radius:10px; padding:7px 9px; font-size:12px;">
            ${spAdmins.length ? spAdmins.map(function (a) {
              return '<div>👤 <strong>' + esc(a.name) + '</strong> — پتہ: ' + esc(a.city || 'درج نہیں') + ' | حلقہ: ' + esc(a.circleId || '-') + ' | متعلقین: <strong>' + countMutaalliqeen(a.phone) + '</strong></div>';
            }).join('') : 'کوئی خاص ایڈمن درج نہیں'}
          </div>
          <div style="font-size:12.5px;">• کل عام ایڈمنز: <strong>${gnAdmins.length}</strong></div>
          <div style="background:#FAF8F0; border:1px solid #E3D29E; border-radius:10px; padding:7px 9px; font-size:12px;">
            ${gnAdmins.length ? gnAdmins.map(function (a) {
              return '<div>👤 <strong>' + esc(a.name) + '</strong> — پتہ: ' + esc(a.city || 'درج نہیں') + ' | حلقہ: ' + esc(a.circleId || '-') + ' | متعلقین: <strong>' + countMutaalliqeen(a.phone) + '</strong></div>';
            }).join('') : 'کوئی عام ایڈمن درج نہیں'}
          </div>
          <div style="font-size:12.5px;">• کل خاص صارفین (متعلقین): <strong>${spUsers.length}</strong></div>
          <div style="border-top:1.5px solid #D4B563; padding-top:6px; font-size:13.5px; font-weight:900; color:#0F5132;">کل مجموعی صارفین: ${totalAll}</div>
        </div>

        <div class="v31-card-white">
          <div style="font-size:13.5px; font-weight:900; color:#0F5132;">✍️ مرکزی نگراں و ڈیولپر کے مستقل دستخط (سند کے لیے)</div>
          <input id="v33-dev-sig-inp" class="v31-inp" type="text" value="${esc(devSig)}" placeholder="اپنا نام / دستخط لکھیں (یہ تمام سندوں پر خود آئے گا)" />
          <button type="button" class="v31-btn-emerald" onclick="MuhasabaV33.saveDevSignature()">دستخط محفوظ کریں ✓</button>
        </div>
      `;
    }

    // C. Add Companion (Role-Restricted!)
    if (canAddAnyone) {
      html += `
        <div class="v31-card-white">
          <div style="font-size:14px; font-weight:900; color:#0F5132;">➕ نیا ساتھی جوڑیں</div>
          <div><label class="v31-lbl">نام</label><input id="v33-add-name" class="v31-inp" type="text" placeholder="پورا نام" /></div>
          <div><label class="v31-lbl">شہر / پتہ</label><input id="v33-add-city" class="v31-inp" type="text" placeholder="شہر یا پتہ" /></div>
          <div><label class="v31-lbl">حلقہ / آئی ڈی نمبر (منفرد کوڈ)</label><input id="v33-add-cid" class="v31-inp" type="text" placeholder="مثلاً: H-102" /></div>
          <div><label class="v31-lbl">فون نمبر</label><input id="v33-add-phone" class="v31-inp" type="tel" placeholder="فون نمبر" /></div>
          <div><label class="v31-lbl">پاس ورڈ</label><input id="v33-add-pass" class="v31-inp" type="text" placeholder="لاگ ان پاس ورڈ" /></div>
          <div>
            <label class="v31-lbl">درجہ منتخب کریں</label>
            <select id="v33-add-role" class="v31-inp">
              ${canCreateSpecialUser ? '<option value="special_user">خاص صارف (متعلق)</option>' : ''}
              ${canCreateGeneralAdmin ? '<option value="general_admin">عام ایڈمن</option>' : ''}
              ${canCreateSpecialAdmin ? '<option value="special_admin">خاص ایڈمن</option>' : ''}
            </select>
          </div>
          <button type="button" class="v31-btn-emerald" onclick="MuhasabaV33.addCompanion()">ساتھی محفوظ کریں ✓</button>
        </div>
      `;
    }

    // D. Bottom of Profile (For ALL Roles): WhatsApp-Style Helpline + Focus Mode + Notifications
    const threadsMap = {};
    helplineMsgs.forEach(function (m, idx) {
      const key = m.senderPhone || m.senderName || ('u_' + idx);
      if (!threadsMap[key]) {
        threadsMap[key] = { key: key, name: m.senderName || 'صارف', city: m.senderCity || '—', items: [] };
      }
      threadsMap[key].items.push({ msg: m, idx: idx });
    });
    const threadList = Object.values(threadsMap);

    html += `
      <div class="v31-card-white">
        <div style="font-size:14px; font-weight:900; color:#0F5132;">💬 ہیلپ لائن (ڈیولپر سے بات چیت)</div>
        ${actualDev ? (
          threadList.length ? threadList.map(function (th) {
            return `
              <div class="v33-hl-row" onclick="MuhasabaV33.openHelplineUser('${esc(th.key)}')">
                <div>
                  <div style="font-size:13.5px; font-weight:900; color:#111814;">👤 ${esc(th.name)}</div>
                  <div style="font-size:11.5px; color:#3B4C43;">📍 شہر: ${esc(th.city)}</div>
                </div>
                <span style="background:#0F5132; color:#FFFFFF; font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:999px;">تعداد: ${th.items.length}</span>
              </div>
            `;
          }).join('') + `<div id="v33-hl-thread-view"></div>`
          : `<div style="font-size:12px; color:#3B4C43;">ابھی کسی صارف کا پیغام نہیں آیا ہے۔</div>`
        ) : `
          <div style="font-size:12px; color:#3B4C43;">نام: <strong>${esc(sess.name)}</strong> • شہر: <strong>${esc(sess.city || '—')}</strong></div>
          <textarea id="v33-hl-msg" class="v31-inp" rows="2" placeholder="اپنا سوال یا پیغام لکھیں..."></textarea>
          <button type="button" class="v31-btn-emerald" onclick="MuhasabaV33.sendHelpline()">ڈیولپر کو بھیجیں ←</button>
          ${helplineMsgs.filter(function (m) { return m.senderPhone === sess.phone || m.senderName === sess.name; }).map(function (m) {
            return '<div style="background:#F4F9F6; border:1px solid #C5DDD0; border-radius:10px; padding:8px; font-size:12px;"><div><strong>سوال:</strong> ' + esc(m.text) + '</div>' + (m.reply ? '<div style="color:#0F5132; font-weight:800; margin-top:4px;"><strong>جوابِ ڈیولپر:</strong> ' + esc(m.reply) + '</div>' : '') + '</div>';
          }).join('')}
        `}
      </div>

      <div class="v31-card-white">
        <div style="font-size:14px; font-weight:900; color:#0F5132;">🛡️ فوکس موڈ اور 🔔 نوٹیفیکیشن</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
          <button type="button" class="v31-btn-emerald" onclick="MuhasabaV33.openFocus()">🛡️ فوکس موڈ</button>
          <button type="button" class="v31-btn-gold" onclick="MuhasabaV33.openNotifications()">🔔 نوٹیفیکیشن</button>
        </div>
      </div>
    `;

    box.innerHTML = html;
  }

  // 7. New Islamic Mihrab Certificate Design + Two Signatures + Direct PNG Image Download
  function upgradeCertificateModal() {
    const mod = document.getElementById('p2-cert-modal');
    if (!mod || mod.classList.contains('hidden')) return;
    const printBox = document.getElementById('p2-cert-printable');
    if (!printBox || printBox.dataset.v33Mihrab) return;
    printBox.dataset.v33Mihrab = '1';

    const sess = getSess() || { name: 'صارف' };
    const userName = sess.name || 'صارف';
    const accounts = rJson(K_ACC, []);
    const mentor = accounts.find(function (a) { return a.role === 'special_admin' || a.role === 'general_admin'; });
    const teacherName = (mentor && mentor.name) || 'استاد / معلم';
    const devSig = localStorage.getItem(K_DEV_SIG) || getDevCreds().name || 'مفتی محمد سمیع اللہ';
    const dateStr = new Date().toLocaleDateString('en-GB');

    printBox.className = 'v33-cert-outer';
    printBox.innerHTML = `
      <div class="v33-cert-arch">
        <div class="v33-cert-bism">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
        <div style="font-size:24px;">📖</div>
        <div class="v33-cert-title">سندِ تکمیل و امتیازی کارکردگی</div>
        <div class="v33-cert-sub">محاسبۂ زندگی — شعبۂ اصلاحِ نفس و تربیت</div>
        <div style="font-size:12.5px; color:#2D3E35;">تصدیق کی جاتی ہے کہ محترم / فاضل</div>
        <div class="v33-cert-name-box">${esc(userName)}</div>
        <div style="font-size:12.5px; line-height:1.85; color:#111814; font-weight:700;">
          نے «محاسبۂ زندگی» کے تحت روزمرہ فرائض و سنن، تلاوتِ قرآن، تسبیحات اور عملی محاسبہ کا نصاب کامیابی کے ساتھ مکمل فرمایا۔ اللہ تعالیٰ ان کے علم و عمل میں برکت عطا فرمائے۔
        </div>
        <div style="font-size:11px; color:#4A5D53; margin-top:8px;">تاریخِ اجراء: ${esc(dateStr)}</div>
        <div class="v33-cert-sigs">
          <div>
            <div style="font-size:11.5px; font-weight:800; color:#8A5A00;">مرکزی نگراں و ڈیولپر</div>
            <div class="v33-sig-script">${esc(devSig)}</div>
            <div style="font-size:11px; font-weight:800; color:#111814;">${esc(devSig)}</div>
          </div>
          <div>
            <div style="font-size:11.5px; font-weight:800; color:#8A5A00;">نگراں و معلم</div>
            <div class="v33-sig-script">${esc(teacherName)}</div>
            <div style="font-size:11px; font-weight:800; color:#111814;">${esc(teacherName)}</div>
          </div>
        </div>
      </div>
    `;

    // Add direct Download Image (PNG) button alongside PDF/Print
    const actionRow = mod.querySelector('.p2-form-body > div:last-child');
    if (actionRow && !document.getElementById('v33-dl-cert-png')) {
      const dlBtn = document.createElement('button');
      dlBtn.id = 'v33-dl-cert-png';
      dlBtn.type = 'button';
      dlBtn.className = 'v31-btn-emerald';
      dlBtn.style.cssText = 'grid-column: span 3; margin-top: 4px;';
      dlBtn.textContent = '⬇️ سند کی تصویر ڈاؤن لوڈ کریں (PNG)';
      dlBtn.onclick = function () { MuhasabaV33.downloadCertificateImage(userName, devSig, teacherName, dateStr); };
      actionRow.appendChild(dlBtn);
    }
  }
  setInterval(upgradeCertificateModal, 300);

  function renderAllV33() {
    renderHomeWorshipAndGrid();
    renderCompleteProfile();
    syncThreeDotsModeAccordion();
  }

  window.MuhasabaV33 = {
    selectPrayer: function (pk) { activePrayerKey = pk; renderHomeWorshipAndGrid(); },
    togglePrayerStatus: function (pk, stVal) {
      const d = getWorshipDay();
      if (d.prayers[pk] === stVal) {
        delete d.prayers[pk];
        saveWorshipDay(d);
        renderHomeWorshipAndGrid();
        notify('نماز کا انتخاب خالی کر دیا گیا۔');
      } else {
        d.prayers[pk] = stVal;
        saveWorshipDay(d);
        renderHomeWorshipAndGrid();
        notify('نماز کی کیفیت محفوظ ہو گئی۔');
      }
    },
    toggleWitr: function (val) {
      const d = getWorshipDay();
      d.witr = (d.witr === val) ? '' : val;
      saveWorshipDay(d);
      renderHomeWorshipAndGrid();
      notify(d.witr ? 'وتر محفوظ ہو گئی۔' : 'وتر خالی کر دی گئی۔');
    },
    toggleFast: function (val) {
      const d = getWorshipDay();
      d.fast = (d.fast === val) ? '' : val;
      saveWorshipDay(d);
      renderHomeWorshipAndGrid();
      notify(d.fast ? 'روزہ محفوظ ہو گیا۔' : 'روزہ خالی کر دیا گیا۔');
    },
    openOriginalNamazPage: function () {
      const origTile = document.querySelector('#home-screen .tile-namaz');
      if (origTile) {
        const prevDisp = origTile.style.display;
        origTile.style.display = '';
        origTile.click();
        origTile.style.display = prevDisp;
        return;
      }
      if (typeof window.openPrayers === 'function') { window.openPrayers(); return; }
      const namazScr = document.getElementById('namaz-screen') || document.getElementById('prayers-screen');
      if (namazScr) {
        document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(function (el) {
          if (el.id) el.classList.add('hidden');
        });
        namazScr.classList.remove('hidden');
        if (typeof window.renderPrayerPanels === 'function') window.renderPrayerPanels();
      }
    },
    openFocus: function () {
      if (window.MuhasabaPhase2 && typeof window.MuhasabaPhase2.openFocusScreen === 'function') {
        window.MuhasabaPhase2.openFocusScreen('timer');
      } else {
        const fs = document.getElementById('focus-mode-screen');
        if (fs) {
          document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(function (el) { if (el.id) el.classList.add('hidden'); });
          fs.classList.remove('hidden');
        }
      }
    },
    openNotifications: function () {
      if (window.NotificationsModule && typeof window.NotificationsModule.openScreen === 'function') {
        window.NotificationsModule.openScreen();
        return;
      }
      const bell = document.getElementById('notif-btn') || document.querySelector('[onclick*="NotificationsModule"]');
      if (bell) { bell.click(); return; }
      const nScr = document.getElementById('notifications-screen');
      if (nScr) {
        document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(function (el) { if (el.id) el.classList.add('hidden'); });
        nScr.classList.remove('hidden');
      }
    },
    saveDevSignature: function () {
      const inp = document.getElementById('v33-dev-sig-inp');
      if (!inp) return;
      localStorage.setItem(K_DEV_SIG, inp.value.trim());
      renderCompleteProfile();
      notify('مرکزی نگراں و ڈیولپر کا دستخط محفوظ ہو گیا۔');
    },
    addCompanion: function () {
      const name = ((document.getElementById('v33-add-name') || {}).value || '').trim();
      const city = ((document.getElementById('v33-add-city') || {}).value || '').trim();
      const cid = ((document.getElementById('v33-add-cid') || {}).value || '').trim();
      const phone = ((document.getElementById('v33-add-phone') || {}).value || '').trim();
      const code = ((document.getElementById('v33-add-pass') || {}).value || '').trim();
      const newRole = ((document.getElementById('v33-add-role') || {}).value || 'special_user').trim();
      const sess = getSess() || {};
      const curRole = effRole();

      // Strict role guard
      if (newRole === 'special_admin' && !isDev()) { notify('خاص ایڈمن بنانے کا اختیار صرف ڈیولپر کو ہے۔'); return; }
      if (newRole === 'general_admin' && !isDev() && curRole !== 'special_admin') { notify('عام ایڈمن بنانے کا اختیار نہیں ہے۔'); return; }
      if (curRole === 'special_user') { notify('آپ کو نیا ساتھی جوڑنے کا اختیار نہیں ہے۔'); return; }

      if (!name || !cid || !phone || !code) {
        notify('نام، حلقہ نمبر، فون نمبر اور پاس ورڈ چاروں درج کریں۔');
        return;
      }
      const accounts = rJson(K_ACC, []);
      if (accounts.some(function (a) { return String(a.circleId || '').trim().toLowerCase() === cid.toLowerCase(); })) {
        notify('یہ حلقہ / آئی ڈی نمبر پہلے سے استعمال میں ہے، دوسرا نمبر دیں۔');
        return;
      }
      accounts.push({
        id: 'acc_' + Date.now(),
        name: name,
        city: city,
        circleId: cid,
        phone: phone,
        code: code,
        role: newRole,
        createdByPhone: sess.phone || '',
        joinedAt: Date.now()
      });
      wJson(K_ACC, accounts);
      renderCompleteProfile();
      notify('ساتھی محفوظ ہو گیا: ' + name);
    },
    sendHelpline: function () {
      const inp = document.getElementById('v33-hl-msg');
      const txt = inp ? inp.value.trim() : '';
      if (!txt) { notify('پہلے سوال یا پیغام لکھیں۔'); return; }
      const sess = getSess() || { name: 'صارف', city: '', phone: '' };
      const msgs = rJson(K_HL, []);
      msgs.unshift({
        id: 'hl_' + Date.now(),
        senderName: sess.name || 'صارف',
        senderCity: sess.city || '',
        senderPhone: sess.phone || '',
        text: txt,
        reply: '',
        fromUser: true,
        replied: false,
        ts: Date.now()
      });
      wJson(K_HL, msgs);
      inp.value = '';
      renderCompleteProfile();
      notify('پیغام ڈیولپر کو بھیج دیا گیا۔');
    },
    openHelplineUser: function (key) {
      const view = document.getElementById('v33-hl-thread-view');
      if (!view) return;
      const msgs = rJson(K_HL, []);
      const userMsgs = msgs.map(function (m, idx) { return { m: m, idx: idx }; })
                           .filter(function (x) { return (x.m.senderPhone || x.m.senderName) === key; });
      view.innerHTML = `
        <div style="background:#FFFDF6; border:1.4px solid #D4B563; border-radius:12px; padding:10px; margin-top:6px; display:flex; flex-direction:column; gap:7px;">
          <div style="font-size:13px; font-weight:900; color:#0F5132;">گفتگو: ${esc(userMsgs[0] ? userMsgs[0].m.senderName : '')}</div>
          ${userMsgs.map(function (x) {
            return `
              <div style="background:#FFFFFF; border:1px solid #C5DDD0; border-radius:9px; padding:8px; font-size:12px;">
                <div><strong>سوال:</strong> ${esc(x.m.text)}</div>
                <textarea id="v33-rep-${x.idx}" class="v31-inp" rows="2" style="margin-top:5px;" placeholder="جواب لکھیں...">${esc(x.m.reply || '')}</textarea>
                <button type="button" class="v31-btn-emerald" style="margin-top:5px; padding:7px;" onclick="MuhasabaV33.replyHelpline(${x.idx})">جواب بھیجیں ✓</button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    },
    replyHelpline: function (idx) {
      const msgs = rJson(K_HL, []);
      const ta = document.getElementById('v33-rep-' + idx);
      if (!msgs[idx] || !ta) return;
      msgs[idx].reply = ta.value.trim();
      msgs[idx].replied = !!msgs[idx].reply;
      wJson(K_HL, msgs);
      renderCompleteProfile();
      notify('جواب محفوظ ہو گیا۔');
    },
    downloadCertificateImage: function (userName, devSig, teacherName, dateStr) {
      try {
        const c = document.createElement('canvas');
        c.width = 900; c.height = 1200;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#FCF8EC'; ctx.fillRect(0, 0, 900, 1200);
        ctx.strokeStyle = '#B68F2C'; ctx.lineWidth = 10; ctx.strokeRect(24, 24, 852, 1152);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.moveTo(65, 1135); ctx.lineTo(65, 340);
        ctx.quadraticCurveTo(65, 80, 450, 80); ctx.quadraticCurveTo(835, 80, 835, 340);
        ctx.lineTo(835, 1135); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#0F5132'; ctx.lineWidth = 6; ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#0F5132'; ctx.font = 'bold 30px sans-serif';
        ctx.fillText('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 450, 185);
        ctx.fillStyle = '#9E7316'; ctx.font = 'bold 44px sans-serif';
        ctx.fillText('سندِ تکمیل و امتیازی کارکردگی', 450, 275);
        ctx.fillStyle = '#111814'; ctx.font = 'bold 26px sans-serif';
        ctx.fillText('محاسبۂ زندگی — شعبۂ اصلاحِ نفس و تربیت', 450, 330);
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText(userName, 450, 460);
        ctx.font = '24px sans-serif';
        ctx.fillText('نے روزمرہ فرائض و سنن، تلاوتِ قرآن اور عملی محاسبہ کا نصاب مکمل فرمایا۔', 450, 560);
        ctx.fillText('تاریخِ اجراء: ' + dateStr, 450, 650);

        ctx.fillStyle = '#8A5A00'; ctx.font = 'bold 22px sans-serif';
        ctx.fillText('مرکزی نگراں و ڈیولپر', 650, 860);
        ctx.fillText('نگراں و معلم', 250, 860);
        ctx.fillStyle = '#0F5132'; ctx.font = 'italic bold 28px serif';
        ctx.fillText(devSig, 650, 915);
        ctx.fillText(teacherName, 250, 915);

        const a = document.createElement('a');
        a.href = c.toDataURL('image/png');
        a.download = 'Sanad_Muhasaba_' + Date.now() + '.png';
        a.click();
        notify('سند کی تصویر ڈاؤن لوڈ ہو گئی۔');
      } catch (e) {
        window.print();
      }
    }
  };

  setTimeout(renderAllV33, 300);
  setInterval(renderAllV33, 1200);
})();