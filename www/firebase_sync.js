(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyDVNf3Aja-XWkFfY6MEpB-TqNLHAZ5Rjko",
    authDomain: "muhasaba-zindagi.firebaseapp.com",
    projectId: "muhasaba-zindagi",
    storageBucket: "muhasaba-zindagi.firebasestorage.app",
    messagingSenderId: "796368395402",
    appId: "1:796368395402:web:b6639ae3ad5a2ad57e2173",
    measurementId: "G-2VPJT38PBP"
  };

  if (typeof firebase === 'undefined') {
    console.warn('Firebase SDK لوڈ نہیں ہوئی۔');
    return;
  }

  const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore(app);

  const SHARED_EXACT_KEYS = new Set([
    'muhasaba_naseehat',
    'muhasaba_hijri_offset_v1',
    'muhasaba_hijri_config_v1',
    'muhasaba_notifications_v1',
    'muhasaba_app_release_v1',
    'muhasaba_rabta_group_open_v1',
    'muhasaba_rabta_allow_members_view_v1',
    'muhasaba_rabta_allow_user_dm_v1',
    'muhasaba_rabta_group_msgs_v1',
    'muhasaba_rabta_group_members_v1',
    'muhasaba_rabta_dm_chats_v1',
    'muhasaba_rabta_peer_chats_v1'
  ]);

  const LOCAL_ONLY_KEYS = new Set([
    'muhasaba_saved_auth_v1',
    'muhasaba_webauthn_cred_v2',
    'muhasaba_app_lang_v1',
    'muhasaba_rabta_active_tab_v1',
    'muhasaba_rabta_active_user_v1'
  ]);

  function isSharedKey(key) {
    if (!key || LOCAL_ONLY_KEYS.has(key)) return false;
    if (SHARED_EXACT_KEYS.has(key)) return true;
    if (/sathi|ijtimai|ahwal/i.test(key) && !/huqooq/i.test(key)) return true;
    return false;
  }

  function isPrivateUserKey(key) {
    if (!key || LOCAL_ONLY_KEYS.has(key) || isSharedKey(key)) return false;
    return (
      key.indexOf('muhasaba_v2_day_') === 0 ||
      key.indexOf('muhasaba_huqooq_') === 0 ||
      /qaza|note|zikr|wazaif/i.test(key)
    );
  }

  function getActiveUserPhone() {
    try {
      const raw = origGetItem.call(localStorage, 'muhasaba_saved_auth_v1');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.phone ? String(parsed.phone).replace(/[^0-9]/g, '') : null;
    } catch (e) {
      return null;
    }
  }

  const origSetItem = Storage.prototype.setItem;
  const origGetItem = Storage.prototype.getItem;
  let isApplyingRemote = false;
  let unsubscribeUser = null;

  function pushKeyToCloud(key, val) {
    if (isSharedKey(key)) {
      db.collection('muhasaba_shared').doc(encodeURIComponent(key)).set({
        key: key,
        value: String(val),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }).catch(err => console.warn('Shared sync error:', err.message));
      return;
    }

    if (isPrivateUserKey(key)) {
      const phone = getActiveUserPhone();
      if (!phone) return;
      db.collection('muhasaba_users')
        .doc(phone)
        .collection('records')
        .doc(encodeURIComponent(key))
        .set({
          key: key,
          value: String(val),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        })
        .catch(err => console.warn('User sync error:', err.message));
    }
  }

  Storage.prototype.setItem = function (key, value) {
    origSetItem.call(this, key, value);
    if (this === localStorage && !isApplyingRemote) {
      pushKeyToCloud(key, value);
      if (key === 'muhasaba_saved_auth_v1') {
        setTimeout(startUserSync, 150);
      }
    }
  };

  function safeRefreshUI(changedKeys) {
    if (changedKeys.includes('muhasaba_naseehat') && typeof window.loadSavedNaseehat === 'function') {
      window.loadSavedNaseehat();
    }

    if (changedKeys.includes('muhasaba_hijri_offset_v1') || changedKeys.includes('muhasaba_hijri_config_v1')) {
      if (window.CalendarModule) {
        if (typeof window.CalendarModule.syncHomeDateBar === 'function') window.CalendarModule.syncHomeDateBar();
        if (typeof window.CalendarModule.refreshIfOpen === 'function') window.CalendarModule.refreshIfOpen();
      } else if (typeof window.renderDualDates === 'function') {
        window.renderDualDates();
      }
    }

    if (window.NotificationsModule && typeof window.NotificationsModule.onExternalDataChanged === 'function') {
      window.NotificationsModule.onExternalDataChanged(changedKeys);
    }

    if (changedKeys.some(k => k.indexOf('muhasaba_rabta_') === 0)) {
      const scr = document.getElementById('mashwara-screen');
      if (scr && !scr.classList.contains('hidden') && window.AdminRabtaModule && typeof window.AdminRabtaModule.render === 'function') {
        const activeEl = document.activeElement;
        const activeId = activeEl && (activeEl.id === 'wa-group-input' || activeEl.id === 'wa-dm-input') ? activeEl.id : null;
        const draftVal = activeId ? activeEl.value : '';
        window.AdminRabtaModule.render();
        if (activeId) {
          const newInp = document.getElementById(activeId);
          if (newInp) {
            newInp.value = draftVal;
            newInp.focus();
          }
        }
      }
    }

    if (changedKeys.some(k => k.indexOf('muhasaba_v2_day_') === 0) && typeof window.updateHomeSummary === 'function') {
      window.updateHomeSummary();
    }

    if (changedKeys.some(k => k.indexOf('muhasaba_huqooq_') === 0)) {
      const hScr = document.getElementById('huqooq-screen');
      const dScr = document.getElementById('huqooq-detail-screen');
      if (hScr && !hScr.classList.contains('hidden') && window.HuqooqModule) {
        window.HuqooqModule.renderAccounts();
      } else if (dScr && !dScr.classList.contains('hidden') && window.HuqooqModule) {
        window.HuqooqModule.renderDetail();
      }
    }
  }

  function startSharedSync() {
    db.collection('muhasaba_shared').onSnapshot(
      snapshot => {
        const changed = [];
        isApplyingRemote = true;
        try {
          snapshot.docChanges().forEach(change => {
            if (change.type === 'added' || change.type === 'modified') {
              const d = change.doc.data();
              if (d && d.key && typeof d.value === 'string') {
                const cur = origGetItem.call(localStorage, d.key);
                if (cur !== d.value) {
                  origSetItem.call(localStorage, d.key, d.value);
                  changed.push(d.key);
                }
              }
            }
          });
        } finally {
          isApplyingRemote = false;
        }
        if (changed.length) safeRefreshUI(changed);
      },
      err => console.warn('Firebase shared listen error:', err.message)
    );
  }

  function startUserSync() {
    if (unsubscribeUser) {
      unsubscribeUser();
      unsubscribeUser = null;
    }
    const phone = getActiveUserPhone();
    if (!phone) return;

    unsubscribeUser = db
      .collection('muhasaba_users')
      .doc(phone)
      .collection('records')
      .onSnapshot(
        snapshot => {
          const changed = [];
          isApplyingRemote = true;
          try {
            snapshot.docChanges().forEach(change => {
              if (change.type === 'added' || change.type === 'modified') {
                const d = change.doc.data();
                if (d && d.key && typeof d.value === 'string') {
                  const cur = origGetItem.call(localStorage, d.key);
                  if (cur !== d.value) {
                    origSetItem.call(localStorage, d.key, d.value);
                    changed.push(d.key);
                  }
                }
              }
            });
          } finally {
            isApplyingRemote = false;
          }
          if (changed.length) safeRefreshUI(changed);
        },
        err => console.warn('Firebase user listen error:', err.message)
      );
  }

  window.FirebaseSync = {
    db: db,
    pushAllLocalNow: function () {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (isSharedKey(k) || isPrivateUserKey(k))) {
          pushKeyToCloud(k, origGetItem.call(localStorage, k));
        }
      }
      if (typeof showToast === 'function') showToast('موجودہ ریکارڈ فائربیس پر محفوظ ہو گیا۔');
    }
  };

  startSharedSync();
  startUserSync();
  console.log('Firebase کامیابی سے جڑ گیا (muhasaba-zindagi)');
})();