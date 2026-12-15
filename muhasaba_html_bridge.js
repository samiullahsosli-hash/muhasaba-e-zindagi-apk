(function () {
  if (window.__MUHASABA_HTML_BRIDGE_LOADED__) return;
  window.__MUHASABA_HTML_BRIDGE_LOADED__ = true;

  const K_SESS = 'muhasaba_p2_active_session_v1';
  const K_GEN = 'muhasaba_p2_general_user_v1';
  const K_DEV = 'muhasaba_p2_dev_creds_v1';
  const K_ACC = 'muhasaba_p2_accounts_v1';
  const K_HL = 'muhasaba_p2_helpline_v1';
  const K_DEV_SIG = 'muhasaba_v31_dev_signature_v1';
  const K_BIO_CRED = 'muhasaba_v31_webauthn_id_v1';
  const K_DAILY_EXT = 'muhasaba_v31_witr_fast_v1';

  const DEV_DEF = { name: 'مفتی محمد سمیع اللہ', phone: '9606374870', code: '984457', circleId: '12135' };

  function rJson(k, d) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
  }
  function wJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function notify(m) {
    if (typeof window.showToast === 'function') window.showToast(m);
  }
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function getSess() { return rJson(K_SESS, null); }
  function setSess(s) { wJson(K_SESS, s); }
  function getDevCreds() {
    const saved = rJson(K_DEV, null);
    if (saved && saved.phone && saved.phone !== '0000000' && saved.code) return saved;
    wJson(K_DEV, DEV_DEF);
    return DEV_DEF;
  }
  function isDev() { const s = getSess(); return !!(s && s.role === 'developer'); }

  // Strict password check helper that can be used by index.html controls
  window.MuhasabaBridge = {
    isDev: isDev,
    getSession: getSess,
    getDevCreds: getDevCreds,
    verifyPassword: function (enteredPass) {
      const val = String(enteredPass || '').trim();
      if (!val) {
        notify('براہِ کرم پاس ورڈ یا کوڈ درج کریں۔');
        return false;
      }
      const sess = getSess();
      const gen = rJson(K_GEN, null);
      const dev = getDevCreds();
      const accounts = rJson(K_ACC, []);

      let ok = false;
      if (sess && sess.role === 'developer') ok = (val === String(dev.code).trim());
      else if (sess && sess.password) ok = (val === String(sess.password).trim());
      else if (gen && gen.password) ok = (val === String(gen.password).trim());
      else if (sess && sess.phone) {
        const acc = accounts.find(function (a) { return String(a.phone).trim() === String(sess.phone).trim(); });
        if (acc && acc.code) ok = (val === String(acc.code).trim());
      }

      if (!ok) {
        notify('پاس ورڈ یا کوڈ درست نہیں ہے۔');
        return false;
      }
      return true;
    },
    verifySpecialLogin: function (circleId, phone, code) {
      const cid = String(circleId || '').trim();
      const ph = String(phone || '').trim();
      const cd = String(code || '').trim();
      if (!cid || !ph || !cd) {
        notify('حلقہ نمبر، فون نمبر اور پاس ورڈ تینوں درج کریں۔');
        return null;
      }
      const dev = getDevCreds();
      if (String(dev.circleId).trim() === cid && String(dev.phone).trim() === ph && String(dev.code).trim() === cd) {
        const s = { role: 'developer', name: dev.name, phone: ph, password: cd, circleId: cid, joinedAt: Date.now() };
        setSess(s);
        return s;
      }
      const accounts = rJson(K_ACC, []);
      const found = accounts.find(function (a) {
        return String(a.circleId || '').trim().toLowerCase() === cid.toLowerCase() &&
               String(a.phone || '').trim() === ph &&
               String(a.code || '').trim() === cd;
      });
      if (!found) {
        notify('معلومات درست نہیں ہیں۔');
        return null;
      }
      const s = { role: found.role, name: found.name, city: found.city || '', phone: ph, password: cd, circleId: found.circleId, joinedAt: found.joinedAt || Date.now() };
      setSess(s);
      return s;
    },
    verifyBiometric: async function () {
      if (window.MuhasabaAndroid && typeof window.MuhasabaAndroid.authenticateBiometric === 'function') {
        return await new Promise(function (resolve) {
          window.__mBridgeBio = function (ok) { resolve(!!ok); };
          window.MuhasabaAndroid.authenticateBiometric('__mBridgeBio');
        });
      }
      if (window.PublicKeyCredential && navigator.credentials && window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable) {
        try {
          const avail = await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
          if (!avail) {
            notify('اس آلہ پر فنگر پرنٹ / بائیو میٹرک دستیاب نہیں ہے۔');
            return false;
          }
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
          notify('بائیو میٹرک تصدیق مکمل نہیں ہو سکی۔');
          return false;
        }
      }
      notify('بائیو میٹرک تصدیق کے لیے پاس ورڈ استعمال کریں۔');
      return false;
    },
    togglePrayer: function (prayerKey, statusVal) {
      const all = rJson(K_DAILY_EXT, {});
      const k = todayKey();
      if (!all[k]) all[k] = { prayers: {}, witr: '', fast: '' };
      if (all[k].prayers[prayerKey] === statusVal) {
        delete all[k].prayers[prayerKey];
      } else {
        all[k].prayers[prayerKey] = statusVal;
      }
      wJson(K_DAILY_EXT, all);
      return all[k];
    },
    saveDevSignature: function (sigText) {
      if (!isDev()) return false;
      localStorage.setItem(K_DEV_SIG, String(sigText || '').trim());
      notify('ڈیولپر کے دستخط محفوظ ہو گئے۔');
      return true;
    },
    getDevSignature: function () {
      return localStorage.getItem(K_DEV_SIG) || getDevCreds().name;
    },
    sendHelpline: function (text) {
      const t = String(text || '').trim();
      if (!t) return false;
      const s = getSess() || { name: 'صارف', city: '', phone: '' };
      const msgs = rJson(K_HL, []);
      msgs.unshift({
        id: 'hl_' + Date.now(),
        senderName: s.name || 'صارف',
        senderCity: s.city || '',
        senderPhone: s.phone || '',
        text: t,
        reply: '',
        fromUser: true,
        replied: false,
        ts: Date.now()
      });
      wJson(K_HL, msgs);
      notify('پیغام بھیج دیا گیا۔');
      return true;
    }
  };
})();