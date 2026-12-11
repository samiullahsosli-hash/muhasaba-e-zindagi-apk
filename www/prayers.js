 (function () {
  // ایڈمن کی مرکزی فہرستیں (فائربیس کے ذریعے تمام صارفین کے فون میں جائیں گی)
  const KEY_MASTER_NOTE = 'muhasaba_master_top_note_v1';
  const KEY_MASTER_NAFL = 'muhasaba_master_nafl_v1';
  const KEY_MASTER_SURAH = 'muhasaba_master_surah_v1';
  const KEY_MASTER_TASBEEH = 'muhasaba_master_tasbeeh_v1';

  // پرانے ڈیٹا سے منتقلی کے لیے
  const KEY_LEGACY_NOTE = 'muhasaba_prayers_top_note_v1';
  const KEY_LEGACY_NAFL = 'muhasaba_nafl_items_v2';
  const KEY_LEGACY_SURAH = 'muhasaba_surah_items_v2';
  const KEY_LEGACY_TASBEEH = 'muhasaba_tasbeeh_items_v2';

  // ایڈمن کے احوال و اجتماعی روداد کے لیے تیار شدہ روزانہ رپورٹ
  const KEY_DAILY_REPORTS = 'muhasaba_daily_reports_sync_v1';
  const KEY_LANG = 'muhasaba_app_lang_v1';

  const PR_I18N = {
    ur: {
      back: '&#8594; واپس',
      screenTitle: 'نمازیں، نوافل و قرآن',
      tabFard: 'فرض و وتر',
      tabNafl: 'نوافل',
      tabQuran: 'قرآن و تسبیح',
      saveBtn: 'محفوظ کریں اور واپس جائیں',
      savedToast: 'الحمد للہ! نماز، وتر، روزہ اور تلاوت کا ریکارڈ محفوظ ہو گیا۔',
      defaultNoteTitle: 'آج کا خاص عنوان',
      defaultNoteBody: 'پانچوں نمازیں تکبیرِ اولیٰ کے ساتھ ادا کرنے اور روزانہ تلاوت کا اہتمام کریں۔',
      editBtn: 'ترمیم ✎',
      personalTag: 'ذاتی',
      scopeMasterNote: 'یہ تبدیلی ایڈمن کی طرف سے تمام صارفین کے فون میں نظر آئے گی۔',
      scopePersonalNote: 'یہ ذاتی اضافہ صرف آپ کے اپنے فون میں رہے گا۔',
      pending: 'اندراج باقی',
      jamaat: 'باجماعت',
      munfarid: 'انفرادی',
      qazaAda: 'قضا ادا',
      qazaBaqi: 'قضا باقی',
      stJamaat: 'باجماعت ادا',
      stMunfarid: 'انفرادی ادا',
      stQazaAda: 'قضا ادا کی',
      stQazaBaqi: 'قضا باقی',
      takbeer: 'تکبیرِ اولیٰ',
      fard: {
        fajr: ['فجر', 'سننِ فجر'],
        zuhr: ['ظہر', 'سننِ مؤکدہ'],
        asr: ['عصر', 'سننِ عصر'],
        maghrib: ['مغرب', 'سننِ مغرب'],
        isha: ['عشاء', 'سننِ عشاء']
      },
      witrTitle: 'نمازِ وتر',
      witrTag: 'واجب',
      witrSub: 'عشاء کے بعد کی واجب نماز',
      witrAda: 'ادا کر لی',
      witrQaza: 'قضا ہوئی',
      witrNone: 'نہیں پڑھی',
      rozaTitle: 'روزہ',
      rozaNone: 'روزہ نہیں',
      rozaOpts: [
        { id: 'ramadan_fard', label: 'رمضان فرض' },
        { id: 'ramadan_qaza', label: 'رمضان قضا' },
        { id: 'sunnah', label: 'سنت' },
        { id: 'nafl', label: 'نفل' }
      ],
      naflHeading: 'نوافل',
      addTitleNafl: 'نیا نفل شامل کریں',
      editTitleNafl: 'نفل میں ترمیم کریں',
      naflDefaults: {
        tahajjud: ['نمازِ تہجد', 'رات کے آخری پہر کی نفل نماز'],
        ishraq: ['نمازِ اشراق', 'طلوعِ آفتاب کے بعد ۲ یا ۴ رکعت'],
        chasht: ['نمازِ چاشت (ضحیٰ)', 'صبح کے وقت ۲ سے ۸ رکعت'],
        awwabeen: ['نمازِ اوابین', 'مغرب کے بعد ۶ رکعت نوافل'],
        tahiyyat: ['تحیۃ الوضو / المسجد', 'وضو یا مسجد میں داخل ہونے کے نوافل']
      },
      quranTitle: 'آج کی تلاوتِ قرآن',
      pagesLabel: 'یا کل تلاوت شدہ صفحات',
      surahHeading: 'مسنون سورتیں',
      addTitleSurah: 'نئی سورت شامل کریں',
      editTitleSurah: 'سورت میں ترمیم کریں',
      presets: ['نہیں پڑھا', 'چند آیات', 'نصف پارہ', '1 پارہ', '2 پارے', '3 پارے'],
      surahDefaults: {
        yaseen: ['سورہ یٰسین', 'صبح کی تلاوت'],
        waqiah: ['سورہ واقعہ', 'مغرب یا شام کے وقت'],
        mulk: ['سورہ ملک', 'سونے سے پہلے']
      },
      tasbeehHeading: 'تسبیحات',
      addTitleTasbeeh: 'نئی تسبیح شامل کریں',
      editTitleTasbeeh: 'تسبیح میں ترمیم کریں',
      timesUnit: 'مرتبہ',
      zeroLabel: 'صفر',
      manualPrompt: 'ہاتھ سے لکھیں یا + دبائیں:',
      tasbeehDefaults: {
        tb_kalima: ['کلمہ شریف', 'آج کلمہ کتنی مرتبہ پڑھا؟'],
        tb_durood: ['درود شریف', 'آج درود شریف کتنی مرتبہ پڑھا؟'],
        tb_istighfar: ['استغفار', 'آج استغفار کتنی مرتبہ پڑھا؟']
      },
      noteModalTitle: 'خاص عنوان اور مضمون لکھیں',
      lblTitle: 'عنوان / نام',
      lblBody: 'مضمون / تفصیل',
      phTitle: 'یہاں نام یا عنوان لکھیں...',
      phBody: 'یہاں تفصیل یا مضمون لکھیں...',
      btnSave: 'محفوظ کریں',
      btnCancel: 'منسوخ',
      btnDelete: 'حذف کریں',
      errEmptyTitle: 'براہِ کرم عنوان ضرور لکھیں'
    },
    ar: {
      back: '&#8594; رجوع',
      screenTitle: 'الصلوات والنوافل والقرآن',
      tabFard: 'الفرائض والوتر',
      tabNafl: 'النوافل',
      tabQuran: 'القرآن والتسبيح',
      saveBtn: 'حفظ والعودة',
      savedToast: 'تم حفظ سجل الصلوات والوتر والصيام والتلاوة.',
      defaultNoteTitle: 'عنوان اليوم الخاص',
      defaultNoteBody: 'الحرص على أداء الصلوات الخمس بتكبيرة الإحرام والمداومة على تلاوة القرآن.',
      editBtn: 'تعديل ✎',
      personalTag: 'شخصي',
      scopeMasterNote: 'سيظهر هذا التعديل من المشرف لدى جميع المستخدمين.',
      scopePersonalNote: 'هذه الإضافة خاصة بهاتفك فقط ولن تظهر للمشرف.',
      pending: 'بانتظار الإدخال',
      jamaat: 'جماعة',
      munfarid: 'منفرد',
      qazaAda: 'قضاء مؤدى',
      qazaBaqi: 'قضاء باقي',
      stJamaat: 'أديت جماعة',
      stMunfarid: 'أديت منفرداً',
      stQazaAda: 'قضاء مؤدى',
      stQazaBaqi: 'قضاء باقي',
      takbeer: 'تكبيرة الإحرام',
      fard: {
        fajr: ['الفجر', 'سنة الفجر'],
        zuhr: ['الظهر', 'السنن المؤكدة'],
        asr: ['العصر', 'سنة العصر'],
        maghrib: ['المغرب', 'سنة المغرب'],
        isha: ['العشاء', 'سنة العشاء']
      },
      witrTitle: 'صلاة الوتر',
      witrTag: 'واجب',
      witrSub: 'صلاة الوتر بعد العشاء',
      witrAda: 'أديت',
      witrQaza: 'فاتت',
      witrNone: 'لم تصلَّ',
      rozaTitle: 'الصيام',
      rozaNone: 'لم أصم',
      rozaOpts: [
        { id: 'ramadan_fard', label: 'فرض رمضان' },
        { id: 'ramadan_qaza', label: 'قضاء رمضان' },
        { id: 'sunnah', label: 'سنة' },
        { id: 'nafl', label: 'نفل' }
      ],
      naflHeading: 'النوافل',
      addTitleNafl: 'إضافة نافلة جديدة',
      editTitleNafl: 'تعديل النافلة',
      naflDefaults: {
        tahajjud: ['صلاة التهجد', 'نافلة جوف الليل'],
        ishraq: ['صلاة الإشراق', 'ركعتان أو أربع بعد الشروق'],
        chasht: ['صلاة الضحى', 'من ركعتين إلى ثمان ركعات'],
        awwabeen: ['صلاة الأوابين', 'ست ركعات بعد المغرب'],
        tahiyyat: ['تحية الوضوء / المسجد', 'ركعتان بعد الوضوء أو دخول المسجد']
      },
      quranTitle: 'تلاوة القرآن اليوم',
      pagesLabel: 'أو مجموع الصفحات المقروءة',
      surahHeading: 'السور المسنونة',
      addTitleSurah: 'إضافة سورة جديدة',
      editTitleSurah: 'تعديل السورة',
      presets: ['لم أقرأ', 'بضع آيات', 'نصف جزء', 'جزء واحد', 'جزءان', '٣ أجزاء'],
      surahDefaults: {
        yaseen: ['سورة يس', 'تلاوة الصباح'],
        waqiah: ['سورة الواقعة', 'وقت المغرب أو المساء'],
        mulk: ['سورة الملك', 'قبل النوم']
      },
      tasbeehHeading: 'التسبيحات',
      addTitleTasbeeh: 'إضافة تسبيح جديد',
      editTitleTasbeeh: 'تعديل التسبيح',
      timesUnit: 'مرة',
      zeroLabel: 'صفر',
      manualPrompt: 'اكتب يدوياً أو اضغط +:',
      tasbeehDefaults: {
        tb_kalima: ['الكلمة الطيبة', 'كم مرة قرأت الكلمة اليوم؟'],
        tb_durood: ['الصلاة على النبي ﷺ', 'كم مرة صليت على النبي ﷺ اليوم؟'],
        tb_istighfar: ['الاستغفار', 'كم مرة استغفرت اليوم؟']
      },
      noteModalTitle: 'كتابة العنوان والمضمون',
      lblTitle: 'العنوان / الاسم',
      lblBody: 'المضمون / التفاصيل',
      phTitle: 'اكتب العنوان هنا...',
      phBody: 'اكتب التفاصيل هنا...',
      btnSave: 'حفظ',
      btnCancel: 'إلغاء',
      btnDelete: 'حذف',
      errEmptyTitle: 'يرجى كتابة العنوان أولاً'
    },
    en: {
      back: '&#8592; Back',
      screenTitle: 'Salah, Nawafil & Quran',
      tabFard: 'Fard & Witr',
      tabNafl: 'Nawafil',
      tabQuran: 'Quran & Tasbih',
      saveBtn: 'Save & Return Home',
      savedToast: 'Salah, Witr, Fasting & Quran record saved.',
      defaultNoteTitle: "Today's Focus",
      defaultNoteBody: 'Strive to offer all five daily prayers with Takbir-e-Ula and stay consistent with Quran.',
      editBtn: 'Edit ✎',
      personalTag: 'Personal',
      scopeMasterNote: 'Admin update: this will appear on all users’ devices.',
      scopePersonalNote: 'Personal addition: visible only on your device.',
      pending: 'Pending',
      jamaat: 'Jamaat',
      munfarid: 'Individual',
      qazaAda: 'Qaza Paid',
      qazaBaqi: 'Qaza Due',
      stJamaat: 'With Jamaat',
      stMunfarid: 'Individually',
      stQazaAda: 'Qaza Paid',
      stQazaBaqi: 'Qaza Due',
      takbeer: 'Takbir-e-Ula',
      fard: {
        fajr: ['Fajr', 'Fajr Sunnah'],
        zuhr: ['Dhuhr', 'Sunnah Muakkadah'],
        asr: ['Asr', 'Pre-Asr Sunnah'],
        maghrib: ['Maghrib', 'Maghrib Sunnah'],
        isha: ['Isha', 'Isha Sunnah']
      },
      witrTitle: 'Witr Salah',
      witrTag: 'Wajib',
      witrSub: 'Wajib prayer after Isha',
      witrAda: 'Offered',
      witrQaza: 'Missed',
      witrNone: 'Not Yet',
      rozaTitle: 'Fasting (Roza)',
      rozaNone: 'Not Fasting',
      rozaOpts: [
        { id: 'ramadan_fard', label: 'Ramadan Fard' },
        { id: 'ramadan_qaza', label: 'Ramadan Qaza' },
        { id: 'sunnah', label: 'Sunnah' },
        { id: 'nafl', label: 'Nafl' }
      ],
      naflHeading: 'Nawafil',
      addTitleNafl: 'Add New Nafl',
      editTitleNafl: 'Edit Nafl',
      naflDefaults: {
        tahajjud: ['Tahajjud', 'Late night voluntary prayer'],
        ishraq: ['Ishraq', '2 or 4 Rakah after sunrise'],
        chasht: ['Chasht (Duha)', '2 to 8 Rakah forenoon prayer'],
        awwabeen: ['Awwabeen', '6 Rakah after Maghrib'],
        tahiyyat: ['Tahiyyatul Wudu / Masjid', 'Voluntary prayer after Wudu']
      },
      quranTitle: "Today's Quran Recitation",
      pagesLabel: 'Or total pages recited',
      surahHeading: 'Recommended Surahs',
      addTitleSurah: 'Add New Surah',
      editTitleSurah: 'Edit Surah',
      presets: ['Not recited', 'Few Ayahs', 'Half Juz', '1 Juz', '2 Juz', '3 Juz'],
      surahDefaults: {
        yaseen: ['Surah Yaseen', 'Morning recitation'],
        waqiah: ['Surah Al-Waqiah', 'Evening recitation'],
        mulk: ['Surah Al-Mulk', 'Before sleep']
      },
      tasbeehHeading: 'Tasbeehat',
      addTitleTasbeeh: 'Add New Tasbeeh',
      editTitleTasbeeh: 'Edit Tasbeeh',
      timesUnit: 'times',
      zeroLabel: '0',
      manualPrompt: 'Type manually or tap +:',
      tasbeehDefaults: {
        tb_kalima: ['Kalima Sharif', 'How many times did you recite Kalima today?'],
        tb_durood: ['Durood Sharif', 'How many times did you recite Durood today?'],
        tb_istighfar: ['Istighfar', 'How many times did you recite Istighfar today?']
      },
      noteModalTitle: 'Edit Heading & Note',
      lblTitle: 'Title / Name',
      lblBody: 'Details / Description',
      phTitle: 'Enter title here...',
      phBody: 'Enter details here...',
      btnSave: 'Save',
      btnCancel: 'Cancel',
      btnDelete: 'Delete',
      errEmptyTitle: 'Please enter a title first'
    }
  };

  const FARD_KEYS = ['fajr', 'zuhr', 'asr', 'maghrib', 'isha'];
  const PRESET_KEYS = ['نہیں پڑھا', 'چند آیات', 'نصف پارہ', '1 پارہ', '2 پارے', '3 پارے'];
  const TASBEEH_PRESETS = [0, 33, 100, 200, 300];

  let activeTab = 'fard';
  let modalMode = null;   // 'topNote' | 'nafl' | 'surah' | 'tasbeeh'
  let modalScope = 'personal'; // 'master' | 'personal'
  let editingId = null;

  let pendingCalendarReturn = false;
  let tabBeforeCalendar = 'fard';

  function getLang() {
    const l = localStorage.getItem(KEY_LANG) || 'ur';
    return PR_I18N[l] ? l : 'ur';
  }

  function L() {
    return PR_I18N[getLang()];
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function notify(msg) {
    if (typeof window.showToast === 'function') window.showToast(msg);
  }

  /* میزانِ قضا کے ساتھ خودکار مطابقت */
  function syncQazaModuleForCurrentDate(prayerKey, isQazaNow) {
    try {
      if (window.QazaModule && typeof window.QazaModule.syncPrayerQaza === 'function') {
        const dk = typeof window.getDateKey === 'function' ? window.getDateKey() : 'today';
        window.QazaModule.syncPrayerQaza(dk, prayerKey, !!isQazaNow);
      }
    } catch (e) {}
  }

  /* ========= ایڈمن اور موجودہ صارف کی شناخت ========= */
  function isAdminMode() {
    const sec = document.getElementById('admin-section');
    return !!(sec && !sec.classList.contains('hidden'));
  }

  function getCurrentAccount() {
    try {
      const raw = localStorage.getItem('muhasaba_saved_auth_v1');
      const acc = raw ? JSON.parse(raw) : null;
      if (acc && acc.phone) return acc;
    } catch (e) {}
    return { phone: 'guest', name: 'صارف' };
  }

  function getPersonalStorageKey(kind) {
    const phone = getCurrentAccount().phone || 'guest';
    return 'muhasaba_personal_' + kind + '_' + phone;
  }

  function emitSyncEvent(eventName, payload) {
    try {
      window.dispatchEvent(new CustomEvent(eventName, { detail: payload }));
    } catch (e) {}
  }

  /* ========= روزانہ ریکارڈ اور ایڈمن کے احوال/روداد کے لیے خلاصہ ========= */
  function readDay() {
    const d = typeof window.getDayData === 'function' ? window.getDayData() : {};
    if (!d.fard) d.fard = {};
    FARD_KEYS.forEach(k => {
      if (!d.fard[k]) d.fard[k] = { status: '', takbeer: false, sunnah: false };
    });
    if (typeof d.witr === 'boolean') d.witr = d.witr ? 'ada' : '';
    if (typeof d.witr !== 'string') d.witr = '';
    if (typeof d.roza !== 'string') d.roza = '';
    if (!d.nafl || typeof d.nafl !== 'object') d.nafl = {};
    if (!d.quran || typeof d.quran !== 'object') d.quran = { preset: 'نہیں پڑھا', pages: 0, surahs: {} };
    if (!d.quran.surahs) d.quran.surahs = {};
    if (!d.tasbeeh || typeof d.tasbeeh !== 'object') d.tasbeeh = {};
    return d;
  }

  function getTasbeehCount(dayData, id) {
    const val = dayData.tasbeeh[id];
    if (typeof val === 'number') return Math.max(0, val);
    if (val && typeof val === 'object') return Math.max(0, Number(val.count) || 0);
    return 0;
  }

  function setTasbeehCount(dayData, id, num) {
    dayData.tasbeeh[id] = Math.max(0, parseInt(num, 10) || 0);
  }

  function updateAdminReportPacket(d) {
    try {
      const acc = getCurrentAccount();
      const dateKey = typeof window.getDateKey === 'function' ? window.getDateKey() : 'today';

      let fardDone = 0;
      let jamaatCount = 0;
      let takbeerCount = 0;
      let sunnahCount = 0;
      FARD_KEYS.forEach(k => {
        const e = d.fard[k] || {};
        if (e.status === 'jamaat' || e.status === 'munfarid') fardDone++;
        if (e.status === 'jamaat') jamaatCount++;
        if (e.takbeer) takbeerCount++;
        if (e.sunnah) sunnahCount++;
      });

      const masterNaflIds = getMasterNafl().map(x => x.id);
      const naflMasterDone = masterNaflIds.filter(id => !!d.nafl[id]).length;

      const masterSurahIds = getMasterSurahs().map(x => x.id);
      const surahMasterDone = masterSurahIds.filter(id => !!d.quran.surahs[id]).length;

      const masterTasbeehIds = getMasterTasbeeh().map(x => x.id);
      let tasbeehMasterTotal = 0;
      masterTasbeehIds.forEach(id => { tasbeehMasterTotal += getTasbeehCount(d, id); });

      const packet = {
        phone: acc.phone,
        name: acc.name || 'صارف',
        dateKey,
        updatedAt: Date.now(),
        summary: {
          fardDone,
          jamaatCount,
          takbeerCount,
          sunnahCount,
          witr: d.witr || '',
          roza: d.roza || '',
          naflMasterDone,
          naflMasterTotal: masterNaflIds.length,
          quranPreset: d.quran.preset || 'نہیں پڑھا',
          quranPages: Number(d.quran.pages) || 0,
          surahMasterDone,
          surahMasterTotal: masterSurahIds.length,
          tasbeehMasterTotal
        },
        data: d
      };

      const all = JSON.parse(localStorage.getItem(KEY_DAILY_REPORTS) || '{}') || {};
      if (!all[acc.phone]) all[acc.phone] = {};
      all[acc.phone][dateKey] = packet;
      localStorage.setItem(KEY_DAILY_REPORTS, JSON.stringify(all));

      emitSyncEvent('muhasaba:reportUpdated', packet);
    } catch (e) {}
  }

  function writeDay(d) {
    if (typeof window.saveDayData === 'function') {
      window.saveDayData(d);
    } else if (typeof window.getDateKey === 'function') {
      localStorage.setItem(window.getDateKey(), JSON.stringify(d));
    }
    updateAdminReportPacket(d);
    if (typeof window.updateHomeSummary === 'function') window.updateHomeSummary();
  }

  /* ========= ایڈمن کی مرکزی فہرستیں (سب صارفین کے لیے) ========= */
  function getTopNote() {
    try {
      const raw = localStorage.getItem(KEY_MASTER_NOTE) || localStorage.getItem(KEY_LEGACY_NOTE);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && (obj.title || obj.body)) return obj;
      }
    } catch (e) {}
    return { title: L().defaultNoteTitle, body: L().defaultNoteBody, isDefault: true };
  }

  function saveTopNote(title, body) {
    const obj = { title, body, isDefault: false, updatedAt: Date.now() };
    localStorage.setItem(KEY_MASTER_NOTE, JSON.stringify(obj));
    emitSyncEvent('muhasaba:masterUpdated', { section: 'topNote', value: obj });
  }

  function readMasterList(masterKey, legacyKey, defaultMap) {
    try {
      const raw = localStorage.getItem(masterKey);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (e) {}

    try {
      const oldRaw = localStorage.getItem(legacyKey);
      if (oldRaw) {
        const oldArr = JSON.parse(oldRaw);
        if (Array.isArray(oldArr) && oldArr.length) {
          localStorage.setItem(masterKey, JSON.stringify(oldArr));
          return oldArr;
        }
      }
    } catch (e) {}

    const base = Object.keys(defaultMap).map(k => ({
      id: k,
      origKey: k,
      title: defaultMap[k][0],
      sub: defaultMap[k][1],
      edited: false
    }));
    localStorage.setItem(masterKey, JSON.stringify(base));
    return base;
  }

  function writeMasterList(masterKey, sectionName, list) {
    localStorage.setItem(masterKey, JSON.stringify(list));
    emitSyncEvent('muhasaba:masterUpdated', { section: sectionName, value: list });
  }

  function getMasterNafl() { return readMasterList(KEY_MASTER_NAFL, KEY_LEGACY_NAFL, PR_I18N.ur.naflDefaults); }
  function saveMasterNafl(list) { writeMasterList(KEY_MASTER_NAFL, 'nafl', list); }

  function getMasterSurahs() { return readMasterList(KEY_MASTER_SURAH, KEY_LEGACY_SURAH, PR_I18N.ur.surahDefaults); }
  function saveMasterSurahs(list) { writeMasterList(KEY_MASTER_SURAH, 'surah', list); }

  function getMasterTasbeeh() { return readMasterList(KEY_MASTER_TASBEEH, KEY_LEGACY_TASBEEH, PR_I18N.ur.tasbeehDefaults); }
  function saveMasterTasbeeh(list) { writeMasterList(KEY_MASTER_TASBEEH, 'tasbeeh', list); }

  /* ========= صارف کے ذاتی اضافے (صرف اسی کے فون تک محدود) ========= */
  function readPersonalList(kind) {
    try {
      const raw = localStorage.getItem(getPersonalStorageKey(kind));
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function writePersonalList(kind, list) {
    localStorage.setItem(getPersonalStorageKey(kind), JSON.stringify(list));
  }

  function resolveItemText(item, defaultMap) {
    if (!item.edited && item.origKey && defaultMap[item.origKey]) {
      return { title: defaultMap[item.origKey][0], sub: defaultMap[item.origKey][1], isCustom: false };
    }
    return { title: item.title || '', sub: item.sub || '', isCustom: true };
  }

  /* ========= اسٹائل ========= */
  const oldStyle = document.getElementById('prayers-pro-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'prayers-pro-styles';
  style.textContent = `
    #prayers-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: #F2F6F4;
      padding-bottom: 88px;
      width: 100%;
    }

    .pr-emerald-header {
      position: sticky;
      top: 0;
      z-index: 25;
      background: linear-gradient(155deg, #0D4B2E 0%, #0F5132 55%, #093720 100%);
      color: #FFFFFF;
      padding: 12px 14px 14px;
      border-bottom-left-radius: 26px;
      border-bottom-right-radius: 26px;
      box-shadow: 0 6px 20px rgba(10, 52, 32, 0.22);
      overflow: hidden;
    }
    .pr-hdr-geo { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.22; pointer-events: none; }
    .pr-hdr-top { position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
    .pr-back-pill {
      background: rgba(255, 255, 255, 0.16);
      color: #FFFFFF;
      border: 1px solid rgba(255, 255, 255, 0.28);
      border-radius: 999px;
      padding: 5px 13px;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      backdrop-filter: blur(6px);
      white-space: nowrap;
    }
    .pr-hdr-title { flex: 1; text-align: center; font-size: 17px; font-weight: 700; color: #FFFFFF; text-shadow: 0 1px 6px rgba(0, 0, 0, 0.16); }
    .pr-tabs-track {
      position: relative;
      z-index: 2;
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 999px;
      padding: 4px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
    }
    .pr-tab-pill {
      border: none;
      border-radius: 999px;
      padding: 7px 6px;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      color: rgba(255, 255, 255, 0.9);
      background: transparent;
      cursor: pointer;
      transition: all 0.16s;
      white-space: nowrap;
    }
    .pr-tab-pill.active { background: #FFFFFF; color: #0F5132; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14); }

    .pr-content-wrap { padding: 13px 14px 16px; display: flex; flex-direction: column; gap: 12px; }

    .pr-date-card {
      background: #FFFFFF;
      border: 1px solid #DFEAE3;
      border-radius: 18px;
      padding: 8px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      box-shadow: 0 4px 12px rgba(15, 55, 35, 0.05);
    }
    .pr-date-arrow {
      width: 34px;
      height: 38px;
      border-radius: 11px;
      border: none;
      background: #0F5132;
      color: #FFFFFF;
      font-size: 19px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .pr-date-mid {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      flex-wrap: wrap;
      cursor: pointer;
      padding: 3px 4px;
      text-align: center;
    }
    .pr-date-hijri { font-size: 15px; font-weight: 700; color: #142B20; }
    .pr-date-sep { width: 1px; height: 18px; background: #D5E2DA; }
    .pr-date-greg { font-size: 12px; font-weight: 600; color: #496054; }

    .pr-focus-card {
      background: linear-gradient(135deg, #F6F8F2 0%, #EEF4EA 100%);
      border: 1.5px solid #CEBD8E;
      border-radius: 18px;
      padding: 12px 14px;
      box-shadow: 0 4px 12px rgba(15, 55, 35, 0.05);
    }
    .pr-focus-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
    .pr-focus-title { font-size: 14px; font-weight: 700; color: #0F5132; display: flex; align-items: center; gap: 6px; }
    .pr-focus-edit {
      background: #FAF4E3;
      color: #0F5132;
      border: 1px solid #D3C191;
      border-radius: 999px;
      padding: 3px 11px;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .pr-focus-body { font-size: 13px; color: #1F3328; line-height: 1.8; white-space: pre-line; }

    .pr-fard-card { background: #FFFFFF; border: 1px solid #E2EBE5; border-radius: 18px; padding: 13px 14px; box-shadow: 0 3px 10px rgba(15, 55, 35, 0.04); }
    .pr-fard-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .pr-fard-name { font-size: 16px; font-weight: 700; color: #142B20; }
    .pr-badge { font-size: 11.5px; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: #EEF3F0; color: #64776D; }
    .pr-badge.ok { background: #E3F3EA; color: #0F5132; }
    .pr-badge.warn { background: #FFF2D6; color: #A16207; }
    .pr-badge.qaza { background: #FDECEC; color: #B42318; }

    .pr-opt-grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 10px; }
    .pr-opt-btn {
      padding: 8px 4px;
      border-radius: 11px;
      border: 1px solid #DAE5DF;
      background: #F6FAF7;
      color: #1D3127;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .pr-opt-btn.act-green { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .pr-opt-btn.act-soft { background: #DCF2E6; color: #0F5132; border-color: #9ED3B6; }
    .pr-opt-btn.act-amber { background: #FEF3C7; color: #92400E; border-color: #F5C96B; }
    .pr-opt-btn.act-red { background: #FDECEC; color: #B42318; border-color: #F2B5B5; }

    .pr-chips-row { display: flex; flex-wrap: wrap; gap: 7px; padding-top: 8px; border-top: 1px dashed #E1EAE5; }
    .pr-chip {
      padding: 4px 11px;
      border-radius: 999px;
      border: 1px solid #D9E5DE;
      background: #FFFFFF;
      color: #55685E;
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .pr-chip.on { background: #E4F4EB; border-color: #9DD1B4; color: #0F5132; font-weight: 700; }

    .pr-witr-card {
      background: #FFFFFF;
      border: 1px solid #DFEAE3;
      border-radius: 18px;
      padding: 13px 14px;
      box-shadow: 0 3px 10px rgba(15, 55, 35, 0.04);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .pr-witr-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .pr-wajib-tag { background: #E2F3E9; color: #0F5132; font-size: 11px; font-weight: 700; padding: 2px 9px; border-radius: 999px; margin-inline-start: 6px; }
    .pr-witr-btns { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }

    .pr-roza-card {
      background: #FFFFFF;
      border: 1.5px solid #D9C89A;
      border-bottom: 4px solid #C8A951;
      border-radius: 18px;
      padding: 13px 14px 14px;
      box-shadow: 0 5px 15px rgba(130, 100, 30, 0.08);
    }
    .pr-roza-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .pr-roza-title { font-size: 16px; font-weight: 800; color: #0F5132; display: inline-flex; align-items: center; gap: 7px; }
    .pr-roza-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .pr-roza-btn {
      padding: 9px 8px;
      border-radius: 12px;
      border: 1.5px solid #D4E2DA;
      background: #F8FBF9;
      color: #1A2F24;
      font-family: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .pr-roza-btn.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; box-shadow: 0 3px 9px rgba(15, 81, 50, 0.22); }

    .pr-sec-bar { display: flex; align-items: center; justify-content: space-between; padding: 2px 2px; }
    .pr-sec-title { font-size: 15px; font-weight: 800; color: #0F5132; }
    .pr-plus-sq {
      width: 34px;
      height: 34px;
      border-radius: 11px;
      border: none;
      background: #0F5132;
      color: #FFFFFF;
      font-size: 20px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 3px 9px rgba(15, 81, 50, 0.2);
    }

    .pr-list-card {
      background: #FFFFFF;
      border: 1px solid #E1EAE5;
      border-radius: 16px;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      box-shadow: 0 2px 8px rgba(15, 55, 35, 0.04);
    }
    .pr-list-card.checked { background: #F3FAF6; border-color: #A5D5B9; }
    .pr-list-info { flex: 1; min-width: 0; cursor: pointer; }
    .pr-list-info strong { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 14.5px; color: #142B20; }
    .pr-list-info span.pr-sub-txt { display: block; font-size: 12px; color: #5E7368; margin-top: 2px; line-height: 1.55; white-space: pre-line; }

    .pr-personal-tag {
      font-size: 10px;
      font-weight: 700;
      padding: 1px 7px;
      border-radius: 999px;
      background: #E8F0FE;
      color: #1D4ED8;
      border: 1px solid #C8DBFC;
    }

    .pr-check-circle {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: 2px solid #B6C9BE;
      background: #FFFFFF;
      color: transparent;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 800;
      cursor: pointer;
      flex-shrink: 0;
    }
    .pr-list-card.checked .pr-check-circle { background: #0F5132; border-color: #0F5132; color: #FFFFFF; }
    .pr-mini-act { display: flex; align-items: center; gap: 7px; flex-shrink: 0; }
    .pr-icon-mini {
      background: #F1F6F3;
      border: 1px solid #D5E2DA;
      color: #0F5132;
      border-radius: 9px;
      padding: 4px 8px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }

    .pr-tb-card {
      background: #FFFFFF;
      border: 1px solid #E1EAE5;
      border-radius: 18px;
      padding: 14px;
      box-shadow: 0 3px 10px rgba(15, 55, 35, 0.04);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .pr-tb-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .pr-tb-title-wrap { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; min-width: 0; }
    .pr-tb-title { font-size: 16px; font-weight: 700; color: #142B20; }
    .pr-tb-sub { font-size: 12.5px; color: #5E7368; margin-top: -4px; }
    .pr-tb-presets { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
    .pr-tb-pill {
      padding: 7px 4px;
      border-radius: 999px;
      border: 1px solid #DAE5DF;
      background: #F4F8F6;
      color: #182C22;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .pr-tb-pill.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .pr-tb-manual-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 9px; border-top: 1px dashed #E1EAE5; }
    .pr-tb-manual-lbl { font-size: 12.5px; font-weight: 700; color: #20352A; }
    .pr-tb-stepper { display: flex; align-items: center; gap: 7px; direction: ltr; }
    .pr-tb-step-btn {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      border: 1px solid #C5DACD;
      background: #E8F4ED;
      color: #0F5132;
      font-size: 18px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .pr-tb-num-inp {
      width: 66px;
      height: 34px;
      border-radius: 10px;
      border: 1.5px solid #C5DACD;
      background: #FFFFFF;
      color: #142B20;
      font-family: inherit;
      font-size: 14.5px;
      font-weight: 700;
      text-align: center;
      outline: none;
    }

    .pr-sticky-save {
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      max-width: 430px;
      background: #FFFFFF;
      border-top: 1px solid #DFEAE3;
      padding: 11px 15px;
      z-index: 30;
    }
    .pr-save-pill {
      width: 100%;
      padding: 12px 18px;
      border: none;
      border-radius: 999px;
      background: #0F5132;
      color: #FFFFFF;
      font-family: inherit;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(15, 81, 50, 0.24);
    }

    .pr-modal-bg {
      position: fixed;
      inset: 0;
      background: rgba(10, 32, 20, 0.54);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      z-index: 90;
    }
    .pr-modal-card {
      width: 100%;
      max-width: 390px;
      background: #FFFFFF;
      border-radius: 22px;
      padding: 18px 16px;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.24);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .pr-m-title { font-size: 16px; font-weight: 800; color: #0F5132; text-align: center; }
    .pr-scope-note {
      font-size: 11.5px;
      font-weight: 600;
      padding: 6px 10px;
      border-radius: 10px;
      text-align: center;
      background: #EDF6F1;
      color: #0F5132;
      border: 1px solid #CBE2D4;
    }
    .pr-scope-note.personal {
      background: #EEF4FF;
      color: #1D4ED8;
      border-color: #CBDDFD;
    }
    .pr-m-lbl { display: block; font-size: 12px; font-weight: 700; color: #364E42; margin-bottom: 4px; }
    .pr-m-inp, .pr-m-txt {
      width: 100%;
      padding: 9px 12px;
      border: 1.5px solid #C8D9CF;
      border-radius: 12px;
      background: #FAFDFB;
      color: #162920;
      font-family: inherit;
      font-size: 13.5px;
      outline: none;
      box-sizing: border-box;
    }

    body.dark-theme #prayers-screen { background: #0E1914 !important; }
    body.dark-theme .pr-emerald-header { background: linear-gradient(155deg, #092C1B 0%, #0C3B24 55%, #072215 100%) !important; }
    body.dark-theme .pr-date-card,
    body.dark-theme .pr-fard-card,
    body.dark-theme .pr-witr-card,
    body.dark-theme .pr-roza-card,
    body.dark-theme .pr-list-card,
    body.dark-theme .pr-tb-card,
    body.dark-theme .pr-sticky-save,
    body.dark-theme .pr-modal-card {
      background: #15231C !important;
      border-color: #263D32 !important;
      color: #E7F1EC !important;
    }
    body.dark-theme .pr-focus-card { background: #182A21 !important; border-color: #5C5234 !important; }
    body.dark-theme .pr-focus-title,
    body.dark-theme .pr-roza-title,
    body.dark-theme .pr-sec-title,
    body.dark-theme .pr-m-title { color: #9AE6BE !important; }
    body.dark-theme .pr-focus-body,
    body.dark-theme .pr-fard-name,
    body.dark-theme .pr-tb-title,
    body.dark-theme .pr-tb-manual-lbl,
    body.dark-theme .pr-date-hijri,
    body.dark-theme .pr-list-info strong { color: #F0F7F3 !important; }
    body.dark-theme .pr-date-greg,
    body.dark-theme .pr-tb-sub,
    body.dark-theme .pr-list-info span.pr-sub-txt { color: #9EB3A8 !important; }
    body.dark-theme .pr-opt-btn,
    body.dark-theme .pr-roza-btn,
    body.dark-theme .pr-chip,
    body.dark-theme .pr-tb-pill,
    body.dark-theme .pr-icon-mini {
      background: #1C2E25 !important;
      border-color: #2D4639 !important;
      color: #E0EFE7 !important;
    }
    body.dark-theme .pr-opt-btn.act-green,
    body.dark-theme .pr-roza-btn.active,
    body.dark-theme .pr-tb-pill.active {
      background: #157347 !important;
      border-color: #157347 !important;
      color: #FFFFFF !important;
    }
    body.dark-theme .pr-personal-tag { background: #1B2C4A !important; color: #93C5FD !important; border-color: #2E4A7D !important; }
    body.dark-theme .pr-scope-note { background: #1A3125 !important; color: #9EE5BE !important; border-color: #2A4F3C !important; }
    body.dark-theme .pr-tb-num-inp,
    body.dark-theme .pr-m-inp,
    body.dark-theme .pr-m-txt {
      background: #101C16 !important;
      border-color: #2C4639 !important;
      color: #FFFFFF !important;
    }
  `;
  document.head.appendChild(style);

  function ensureModalContainer() {
    const shell = document.querySelector('.app-shell') || document.body;
    let m = document.getElementById('pr-custom-modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'pr-custom-modal';
      m.className = 'pr-modal-bg hidden';
      shell.appendChild(m);
    }
    return m;
  }

  function getDateTexts() {
    const hEl = document.getElementById('hijri-date-box');
    const gEl = document.getElementById('gregorian-date-box');
    if ((!hEl || !hEl.textContent) && typeof window.renderDualDates === 'function') window.renderDualDates();
    return {
      hijri: hEl ? hEl.textContent.trim() : '',
      greg: gEl ? gEl.textContent.trim() : ''
    };
  }

  function openCalendarFromPrayers() {
    pendingCalendarReturn = true;
    tabBeforeCalendar = activeTab;

    const scr = document.getElementById('prayers-screen');
    const trigger =
      document.querySelector('#hp-cal-open-btn, [data-open-calendar]') ||
      Array.from(document.querySelectorAll('.date-card button:not(.date-nav-btn)')).find(b =>
        /کیلنڈر|التقويم|Calendar/i.test(b.textContent || '')
      );

    if (window.CalendarModule && typeof window.CalendarModule.open === 'function') {
      if (scr) scr.classList.add('hidden');
      window.CalendarModule.open();
      return;
    }

    if (trigger) trigger.click();
    else {
      const dateMid = document.querySelector('#home-screen .date-card .date-middle');
      if (dateMid) dateMid.click();
    }

    setTimeout(() => {
      if (!pendingCalendarReturn) return;
      const calScreen = Array.from(document.querySelectorAll('section, [id*="cal"]')).find(el => {
        if (!el || el.id === 'prayers-screen' || el.id === 'home-screen') return false;
        if (el.classList.contains('hidden')) return false;
        const st = window.getComputedStyle(el);
        return st.display !== 'none' && el.offsetHeight > 220;
      });
      if (calScreen && scr && window.getComputedStyle(calScreen).position !== 'fixed') {
        scr.classList.add('hidden');
      }
    }, 35);
  }

  (function setupCalendarReturnObserver() {
    const home = document.getElementById('home-screen');
    if (!home) return;
    new MutationObserver(() => {
      if (pendingCalendarReturn && !home.classList.contains('hidden')) {
        pendingCalendarReturn = false;
        home.classList.add('hidden');
        const scr = document.getElementById('prayers-screen');
        if (scr) {
          activeTab = tabBeforeCalendar || 'fard';
          scr.classList.remove('hidden');
          PrayersModule.render();
        }
      }
    }).observe(home, { attributes: true, attributeFilter: ['class'] });
  })();

  const PrayersModule = {
    open() {
      pendingCalendarReturn = false;
      const home = document.getElementById('home-screen');
      const scr = document.getElementById('prayers-screen');
      if (!scr) return;
      if (home) home.classList.add('hidden');
      scr.classList.remove('hidden');
      activeTab = 'fard';
      this.render();
      window.scrollTo(0, 0);
    },
    close() {
      pendingCalendarReturn = false;
      const scr = document.getElementById('prayers-screen');
      const home = document.getElementById('home-screen');
      if (scr) scr.classList.add('hidden');
      if (home) home.classList.remove('hidden');
      if (typeof window.updateHomeSummary === 'function') window.updateHomeSummary();
      if (typeof window.applyNaseehatTimeTheme === 'function') window.applyNaseehatTimeTheme();
    },
    saveAndClose() {
      writeDay(readDay());
      notify(L().savedToast);
      this.close();
    },
    switchTab(tab) {
      activeTab = tab;
      this.render();
    },
    stepDay(offset) {
      if (typeof window.changeDay === 'function') window.changeDay(offset);
      this.render();
    },
    openCalendar() { openCalendarFromPrayers(); },

    setFard(key, status) {
      const d = readDay();
      if (d.fard[key].status === status) {
        d.fard[key].status = '';
        d.fard[key].takbeer = false;
      } else {
        d.fard[key].status = status;
        if (status !== 'jamaat') d.fard[key].takbeer = false;
      }
      writeDay(d);
      syncQazaModuleForCurrentDate(key, d.fard[key].status === 'qaza');
      this.render();
    },
    toggleExtra(key, field) {
      const d = readDay();
      d.fard[key][field] = !d.fard[key][field];
      if (field === 'takbeer' && d.fard[key].takbeer) d.fard[key].status = 'jamaat';
      writeDay(d);
      syncQazaModuleForCurrentDate(key, d.fard[key].status === 'qaza');
      this.render();
    },
    setWitr(status) {
      const d = readDay();
      d.witr = d.witr === status ? '' : status;
      writeDay(d);
      syncQazaModuleForCurrentDate('witr', d.witr === 'qaza');
      this.render();
    },
    setRoza(typeId) {
      const d = readDay();
      d.roza = d.roza === typeId ? '' : typeId;
      writeDay(d);
      this.render();
    },

    toggleNafl(id) {
      const d = readDay();
      d.nafl[id] = !d.nafl[id];
      writeDay(d);
      this.render();
    },
    setQuranPreset(val) {
      const d = readDay();
      d.quran.preset = val;
      writeDay(d);
      this.render();
    },
    changePages(delta) {
      const d = readDay();
      d.quran.pages = Math.max(0, (Number(d.quran.pages) || 0) + delta);
      writeDay(d);
      this.render();
    },
    toggleSurah(id) {
      const d = readDay();
      d.quran.surahs[id] = !d.quran.surahs[id];
      writeDay(d);
      this.render();
    },

    setTasbeehVal(id, num) {
      const d = readDay();
      setTasbeehCount(d, id, num);
      writeDay(d);
      this.render();
    },
    stepTasbeeh(id, delta) {
      const d = readDay();
      setTasbeehCount(d, id, Math.max(0, getTasbeehCount(d, id) + delta));
      writeDay(d);
      this.render();
    },
    onTasbeehInput(id, rawVal) {
      const clean = Math.max(0, parseInt(rawVal, 10) || 0);
      const d = readDay();
      setTasbeehCount(d, id, clean);
      writeDay(d);
      const badge = document.getElementById('pr-tb-badge-' + id);
      if (badge) {
        badge.textContent = clean + ' ' + L().timesUnit;
        badge.classList.toggle('ok', clean > 0);
      }
      const wrap = document.getElementById('pr-tb-presets-' + id);
      if (wrap) {
        wrap.querySelectorAll('.pr-tb-pill').forEach(btn => {
          btn.classList.toggle('active', Number(btn.getAttribute('data-val')) === clean);
        });
      }
    },

    /* موڈل (ایڈمن کے لیے مرکزی فہرست، صارف کے لیے صرف ذاتی فہرست) */
    openModal(mode, scope, id) {
      const admin = isAdminMode();
      if ((mode === 'topNote' || scope === 'master') && !admin) return;

      modalMode = mode;
      modalScope = (mode === 'topNote') ? 'master' : (scope || (admin ? 'master' : 'personal'));
      editingId = id || null;

      const t = L();
      const m = ensureModalContainer();

      let modalHeading = '';
      let initTitle = '';
      let initBody = '';
      let canDelete = false;

      if (mode === 'topNote') {
        const note = getTopNote();
        modalHeading = t.noteModalTitle;
        initTitle = note.title || '';
        initBody = note.body || '';
      } else if (mode === 'nafl') {
        const src = modalScope === 'master' ? getMasterNafl() : readPersonalList('nafl');
        const found = editingId ? src.find(x => x.id === editingId) : null;
        modalHeading = found ? t.editTitleNafl : t.addTitleNafl;
        if (found) {
          const r = resolveItemText(found, t.naflDefaults);
          initTitle = r.title;
          initBody = r.sub;
          canDelete = true;
        }
      } else if (mode === 'surah') {
        const src = modalScope === 'master' ? getMasterSurahs() : readPersonalList('surah');
        const found = editingId ? src.find(x => x.id === editingId) : null;
        modalHeading = found ? t.editTitleSurah : t.addTitleSurah;
        if (found) {
          const r = resolveItemText(found, t.surahDefaults);
          initTitle = r.title;
          initBody = r.sub;
          canDelete = true;
        }
      } else if (mode === 'tasbeeh') {
        const src = modalScope === 'master' ? getMasterTasbeeh() : readPersonalList('tasbeeh');
        const found = editingId ? src.find(x => x.id === editingId) : null;
        modalHeading = found ? t.editTitleTasbeeh : t.addTitleTasbeeh;
        if (found) {
          const r = resolveItemText(found, t.tasbeehDefaults);
          initTitle = r.title;
          initBody = r.sub;
          canDelete = true;
        }
      }

      const scopeBanner = modalScope === 'master'
        ? `<div class="pr-scope-note">${t.scopeMasterNote}</div>`
        : `<div class="pr-scope-note personal">${t.scopePersonalNote}</div>`;

      m.innerHTML = `
        <div class="pr-modal-card">
          <div class="pr-m-title">${modalHeading}</div>
          ${scopeBanner}
          <div>
            <label class="pr-m-lbl">${t.lblTitle}</label>
            <input id="pr-m-title-inp" class="pr-m-inp" type="text" value="${esc(initTitle)}" placeholder="${esc(t.phTitle)}" />
          </div>
          <div>
            <label class="pr-m-lbl">${t.lblBody}</label>
            <textarea id="pr-m-body-inp" class="pr-m-txt" rows="3" placeholder="${esc(t.phBody)}">${esc(initBody)}</textarea>
          </div>
          <div style="display:flex; gap:8px; margin-top:4px;">
            <button type="button" class="btn-primary" style="flex:1;" onclick="PrayersModule.submitModal()">${t.btnSave}</button>
            <button type="button" class="btn-outline" onclick="PrayersModule.closeModal()">${t.btnCancel}</button>
          </div>
          ${canDelete ? `
            <button type="button" style="background:none; border:none; color:#B42318; font-family:inherit; font-size:13px; font-weight:700; cursor:pointer; margin-top:4px;" onclick="PrayersModule.deleteModalItem()">
              ${t.btnDelete}
            </button>
          ` : ''}
        </div>
      `;
      m.classList.remove('hidden');
    },
    closeModal() {
      const m = document.getElementById('pr-custom-modal');
      if (m) m.classList.add('hidden');
      modalMode = null;
      editingId = null;
    },
    submitModal() {
      const title = (document.getElementById('pr-m-title-inp').value || '').trim();
      const body = (document.getElementById('pr-m-body-inp').value || '').trim();
      if (!title) { notify(L().errEmptyTitle); return; }

      if (modalMode === 'topNote') {
        if (!isAdminMode()) return;
        saveTopNote(title, body);
      } else if (modalScope === 'master') {
        if (!isAdminMode()) return;
        const getter = modalMode === 'nafl' ? getMasterNafl : modalMode === 'surah' ? getMasterSurahs : getMasterTasbeeh;
        const saver = modalMode === 'nafl' ? saveMasterNafl : modalMode === 'surah' ? saveMasterSurahs : saveMasterTasbeeh;
        const prefix = modalMode === 'nafl' ? 'mnf_' : modalMode === 'surah' ? 'msr_' : 'mtb_';
        const list = getter();
        if (editingId) {
          const idx = list.findIndex(x => x.id === editingId);
          if (idx !== -1) list[idx] = { ...list[idx], title, sub: body, edited: true };
        } else {
          list.push({ id: prefix + Date.now(), origKey: null, title, sub: body, edited: true });
        }
        saver(list);
      } else {
        const list = readPersonalList(modalMode);
        const prefix = modalMode === 'nafl' ? 'pnf_' : modalMode === 'surah' ? 'psr_' : 'ptb_';
        if (editingId) {
          const idx = list.findIndex(x => x.id === editingId);
          if (idx !== -1) list[idx] = { ...list[idx], title, sub: body, edited: true };
        } else {
          list.push({ id: prefix + Date.now(), origKey: null, title, sub: body, edited: true });
        }
        writePersonalList(modalMode, list);
      }

      this.closeModal();
      this.render();
    },
    deleteModalItem() {
      if (!editingId) return;
      if (modalScope === 'master') {
        if (!isAdminMode()) return;
        if (modalMode === 'nafl') saveMasterNafl(getMasterNafl().filter(x => x.id !== editingId));
        else if (modalMode === 'surah') saveMasterSurahs(getMasterSurahs().filter(x => x.id !== editingId));
        else if (modalMode === 'tasbeeh') saveMasterTasbeeh(getMasterTasbeeh().filter(x => x.id !== editingId));
      } else {
        writePersonalList(modalMode, readPersonalList(modalMode).filter(x => x.id !== editingId));
      }
      this.closeModal();
      this.render();
    },

    render() {
      const scr = document.getElementById('prayers-screen');
      if (!scr) return;

      const t = L();
      const d = readDay();
      const dates = getDateTexts();
      const note = getTopNote();
      const admin = isAdminMode();
      const addScope = admin ? 'master' : 'personal';

      let bodyHtml = '';

      if (activeTab === 'fard') {
        const fardHtml = FARD_KEYS.map(k => {
          const entry = d.fard[k];
          const [pName, sunnahLbl] = t.fard[k];
          let stText = t.pending;
          let stCls = '';
          if (entry.status === 'jamaat') { stText = t.stJamaat; stCls = 'ok'; }
          else if (entry.status === 'munfarid') { stText = t.stMunfarid; stCls = 'ok'; }
          else if (entry.status === 'qaza_ada') { stText = t.stQazaAda; stCls = 'warn'; }
          else if (entry.status === 'qaza') { stText = t.stQazaBaqi; stCls = 'qaza'; }

          return `
            <div class="pr-fard-card">
              <div class="pr-fard-head">
                <span class="pr-fard-name">${pName}</span>
                <span class="pr-badge ${stCls}">${stText}</span>
              </div>
              <div class="pr-opt-grid4">
                <button type="button" class="pr-opt-btn ${entry.status === 'jamaat' ? 'act-green' : ''}" onclick="PrayersModule.setFard('${k}','jamaat')">${t.jamaat}</button>
                <button type="button" class="pr-opt-btn ${entry.status === 'munfarid' ? 'act-soft' : ''}" onclick="PrayersModule.setFard('${k}','munfarid')">${t.munfarid}</button>
                <button type="button" class="pr-opt-btn ${entry.status === 'qaza_ada' ? 'act-amber' : ''}" onclick="PrayersModule.setFard('${k}','qaza_ada')">${t.qazaAda}</button>
                <button type="button" class="pr-opt-btn ${entry.status === 'qaza' ? 'act-red' : ''}" onclick="PrayersModule.setFard('${k}','qaza')">${t.qazaBaqi}</button>
              </div>
              <div class="pr-chips-row">
                <button type="button" class="pr-chip ${entry.takbeer ? 'on' : ''}" onclick="PrayersModule.toggleExtra('${k}','takbeer')">${entry.takbeer ? '✓' : '+'} ${t.takbeer}</button>
                <button type="button" class="pr-chip ${entry.sunnah ? 'on' : ''}" onclick="PrayersModule.toggleExtra('${k}','sunnah')">${entry.sunnah ? '✓' : '+'} ${sunnahLbl}</button>
              </div>
            </div>
          `;
        }).join('');

        let witrBadge = t.witrNone;
        let witrCls = '';
        if (d.witr === 'ada') { witrBadge = t.witrAda; witrCls = 'ok'; }
        else if (d.witr === 'qaza') { witrBadge = t.witrQaza; witrCls = 'qaza'; }

        const witrHtml = `
          <div class="pr-witr-card">
            <div class="pr-witr-top">
              <div>
                <span class="pr-fard-name">${t.witrTitle}</span>
                <span class="pr-wajib-tag">${t.witrTag}</span>
                <div style="font-size:12px; color:#64776D; margin-top:2px;">${t.witrSub}</div>
              </div>
              <span class="pr-badge ${witrCls}">${witrBadge}</span>
            </div>
            <div class="pr-witr-btns">
              <button type="button" class="pr-opt-btn ${d.witr === 'ada' ? 'act-green' : ''}" onclick="PrayersModule.setWitr('ada')">${t.witrAda}</button>
              <button type="button" class="pr-opt-btn ${d.witr === 'qaza' ? 'act-red' : ''}" onclick="PrayersModule.setWitr('qaza')">${t.witrQaza}</button>
              <button type="button" class="pr-opt-btn ${!d.witr ? 'act-soft' : ''}" onclick="PrayersModule.setWitr('')">${t.witrNone}</button>
            </div>
          </div>
        `;

        const selectedRozaObj = t.rozaOpts.find(r => r.id === d.roza);
        const rozaBtnsHtml = t.rozaOpts.map(r => `
          <button type="button" class="pr-roza-btn ${d.roza === r.id ? 'active' : ''}" onclick="PrayersModule.setRoza('${r.id}')">${r.label}</button>
        `).join('');

        const rozaHtml = `
          <div class="pr-roza-card">
            <div class="pr-roza-head">
              <span class="pr-roza-title">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
                <span>${t.rozaTitle}</span>
              </span>
              <span class="pr-badge ${selectedRozaObj ? 'ok' : ''}">${selectedRozaObj ? selectedRozaObj.label : t.rozaNone}</span>
            </div>
            <div class="pr-roza-grid">${rozaBtnsHtml}</div>
          </div>
        `;

        bodyHtml = fardHtml + witrHtml + rozaHtml;
      } else if (activeTab === 'nafl') {
        const masterList = getMasterNafl().map(x => ({ ...x, _scope: 'master' }));
        const personalList = admin ? [] : readPersonalList('nafl').map(x => ({ ...x, _scope: 'personal' }));
        const allNafl = masterList.concat(personalList);

        const naflCards = allNafl.map(n => {
          const checked = !!d.nafl[n.id];
          const txt = resolveItemText(n, t.naflDefaults);
          const canEdit = (n._scope === 'master' && admin) || (n._scope === 'personal' && !admin);
          return `
            <div class="pr-list-card ${checked ? 'checked' : ''}">
              <div class="pr-list-info" ${txt.isCustom ? 'data-no-translate="true"' : ''} onclick="PrayersModule.toggleNafl('${esc(n.id)}')">
                <strong>
                  <span>${esc(txt.title)}</span>
                  ${n._scope === 'personal' ? `<span class="pr-personal-tag">${t.personalTag}</span>` : ''}
                </strong>
                ${txt.sub ? `<span class="pr-sub-txt">${esc(txt.sub)}</span>` : ''}
              </div>
              <div class="pr-mini-act">
                ${canEdit ? `<button type="button" class="pr-icon-mini" title="${t.editBtn}" onclick="PrayersModule.openModal('nafl','${n._scope}','${esc(n.id)}')">✎</button>` : ''}
                <button type="button" class="pr-check-circle" onclick="PrayersModule.toggleNafl('${esc(n.id)}')">✓</button>
              </div>
            </div>
          `;
        }).join('');

        bodyHtml = `
          <div class="pr-sec-bar">
            <span class="pr-sec-title">${t.naflHeading}</span>
            <button type="button" class="pr-plus-sq" title="${t.addTitleNafl}" onclick="PrayersModule.openModal('nafl','${addScope}')">+</button>
          </div>
          ${naflCards}
        `;
      } else {
        const presetHtml = PRESET_KEYS.map((urKey, idx) => `
          <button type="button" class="amount-pill ${d.quran.preset === urKey ? 'active' : ''}" onclick="PrayersModule.setQuranPreset('${urKey}')">${t.presets[idx]}</button>
        `).join('');

        const masterSurahs = getMasterSurahs().map(x => ({ ...x, _scope: 'master' }));
        const personalSurahs = admin ? [] : readPersonalList('surah').map(x => ({ ...x, _scope: 'personal' }));
        const surahHtml = masterSurahs.concat(personalSurahs).map(s => {
          const checked = !!d.quran.surahs[s.id];
          const txt = resolveItemText(s, t.surahDefaults);
          const canEdit = (s._scope === 'master' && admin) || (s._scope === 'personal' && !admin);
          return `
            <div class="pr-list-card ${checked ? 'checked' : ''}">
              <div class="pr-list-info" ${txt.isCustom ? 'data-no-translate="true"' : ''} onclick="PrayersModule.toggleSurah('${esc(s.id)}')">
                <strong>
                  <span>${esc(txt.title)}</span>
                  ${s._scope === 'personal' ? `<span class="pr-personal-tag">${t.personalTag}</span>` : ''}
                </strong>
                ${txt.sub ? `<span class="pr-sub-txt">${esc(txt.sub)}</span>` : ''}
              </div>
              <div class="pr-mini-act">
                ${canEdit ? `<button type="button" class="pr-icon-mini" title="${t.editBtn}" onclick="PrayersModule.openModal('surah','${s._scope}','${esc(s.id)}')">✎</button>` : ''}
                <button type="button" class="pr-check-circle" onclick="PrayersModule.toggleSurah('${esc(s.id)}')">✓</button>
              </div>
            </div>
          `;
        }).join('');

        const masterTasbeeh = getMasterTasbeeh().map(x => ({ ...x, _scope: 'master' }));
        const personalTasbeeh = admin ? [] : readPersonalList('tasbeeh').map(x => ({ ...x, _scope: 'personal' }));
        const tasbeehCards = masterTasbeeh.concat(personalTasbeeh).map(tb => {
          const cnt = getTasbeehCount(d, tb.id);
          const txt = resolveItemText(tb, t.tasbeehDefaults);
          const canEdit = (tb._scope === 'master' && admin) || (tb._scope === 'personal' && !admin);
          const pillsHtml = TASBEEH_PRESETS.map(val => `
            <button type="button" class="pr-tb-pill ${cnt === val ? 'active' : ''}" data-val="${val}" onclick="PrayersModule.setTasbeehVal('${esc(tb.id)}', ${val})">
              ${val === 0 ? t.zeroLabel : val}
            </button>
          `).join('');

          return `
            <div class="pr-tb-card">
              <div class="pr-tb-head">
                <div class="pr-tb-title-wrap">
                  <span class="pr-tb-title" ${txt.isCustom ? 'data-no-translate="true"' : ''}>${esc(txt.title)}</span>
                  ${tb._scope === 'personal' ? `<span class="pr-personal-tag">${t.personalTag}</span>` : ''}
                  ${canEdit ? `<button type="button" class="pr-icon-mini" title="${t.editBtn}" onclick="PrayersModule.openModal('tasbeeh','${tb._scope}','${esc(tb.id)}')">✎</button>` : ''}
                </div>
                <span id="pr-tb-badge-${esc(tb.id)}" class="pr-badge ${cnt > 0 ? 'ok' : ''}">${cnt} ${t.timesUnit}</span>
              </div>
              ${txt.sub ? `<div class="pr-tb-sub" ${txt.isCustom ? 'data-no-translate="true"' : ''}>${esc(txt.sub)}</div>` : ''}
              <div id="pr-tb-presets-${esc(tb.id)}" class="pr-tb-presets">${pillsHtml}</div>
              <div class="pr-tb-manual-row">
                <span class="pr-tb-manual-lbl">${t.manualPrompt}</span>
                <div class="pr-tb-stepper">
                  <button type="button" class="pr-tb-step-btn" onclick="PrayersModule.stepTasbeeh('${esc(tb.id)}', -1)">−</button>
                  <input type="number" min="0" class="pr-tb-num-inp" value="${cnt}" oninput="PrayersModule.onTasbeehInput('${esc(tb.id)}', this.value)" />
                  <button type="button" class="pr-tb-step-btn" onclick="PrayersModule.stepTasbeeh('${esc(tb.id)}', 1)">+</button>
                </div>
              </div>
            </div>
          `;
        }).join('');

        bodyHtml = `
          <div class="quran-box">
            <div class="quran-box-title">${t.quranTitle}</div>
            <div class="amount-pills">${presetHtml}</div>
            <div class="pages-row">
              <span style="font-size:13.5px; font-weight:600;">${t.pagesLabel}</span>
              <div class="counter-group">
                <button type="button" class="counter-btn" onclick="PrayersModule.changePages(-1)">−</button>
                <span class="counter-val">${d.quran.pages || 0}</span>
                <button type="button" class="counter-btn" onclick="PrayersModule.changePages(1)">+</button>
              </div>
            </div>
          </div>

          <div class="pr-sec-bar" style="margin-top:2px;">
            <span class="pr-sec-title">${t.surahHeading}</span>
            <button type="button" class="pr-plus-sq" title="${t.addTitleSurah}" onclick="PrayersModule.openModal('surah','${addScope}')">+</button>
          </div>
          ${surahHtml}

          <div class="pr-sec-bar" style="margin-top:6px;">
            <span class="pr-sec-title">${t.tasbeehHeading}</span>
            <button type="button" class="pr-plus-sq" title="${t.addTitleTasbeeh}" onclick="PrayersModule.openModal('tasbeeh','${addScope}')">+</button>
          </div>
          ${tasbeehCards}
        `;
      }

      scr.innerHTML = `
        <header class="pr-emerald-header">
          <svg class="pr-hdr-geo" viewBox="0 0 430 130" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="prGeoPat" width="38" height="38" patternUnits="userSpaceOnUse">
                <polygon points="19,2 24,14 36,19 24,24 19,36 14,24 2,19 14,14" fill="none" stroke="#E6C97A" stroke-width="0.9"/>
              </pattern>
            </defs>
            <rect width="430" height="130" fill="url(#prGeoPat)" />
          </svg>

          <div class="pr-hdr-top">
            <button type="button" class="pr-back-pill" onclick="PrayersModule.close()">${t.back}</button>
            <div class="pr-hdr-title">${t.screenTitle}</div>
            <span style="width:62px;"></span>
          </div>

          <div class="pr-tabs-track">
            <button type="button" class="pr-tab-pill ${activeTab === 'fard' ? 'active' : ''}" onclick="PrayersModule.switchTab('fard')">${t.tabFard}</button>
            <button type="button" class="pr-tab-pill ${activeTab === 'nafl' ? 'active' : ''}" onclick="PrayersModule.switchTab('nafl')">${t.tabNafl}</button>
            <button type="button" class="pr-tab-pill ${activeTab === 'quran' ? 'active' : ''}" onclick="PrayersModule.switchTab('quran')">${t.tabQuran}</button>
          </div>
        </header>

        <div class="pr-content-wrap">
          <div class="pr-date-card">
            <button type="button" class="pr-date-arrow" onclick="PrayersModule.stepDay(-1)">&#8250;</button>
            <div class="pr-date-mid" onclick="PrayersModule.openCalendar()">
              <span style="color:#0F5132; font-size:15px;">📅</span>
              <span class="pr-date-hijri arabic-font">${esc(dates.hijri)}</span>
              <span class="pr-date-sep"></span>
              <span class="pr-date-greg">${esc(dates.greg)}</span>
            </div>
            <button type="button" class="pr-date-arrow" onclick="PrayersModule.stepDay(1)">&#8249;</button>
          </div>

          <div class="pr-focus-card">
            <div class="pr-focus-head">
              <span class="pr-focus-title" ${!note.isDefault ? 'data-no-translate="true"' : ''}>
                <span>✦</span>
                <span>${esc(note.title)}</span>
              </span>
              ${admin ? `<button type="button" class="pr-focus-edit" onclick="PrayersModule.openModal('topNote','master')">${t.editBtn}</button>` : ''}
            </div>
            <div class="pr-focus-body" ${!note.isDefault ? 'data-no-translate="true"' : ''}>${esc(note.body)}</div>
          </div>

          ${bodyHtml}
        </div>

        <div class="pr-sticky-save">
          <button type="button" class="pr-save-pill" onclick="PrayersModule.saveAndClose()">${t.saveBtn}</button>
        </div>
      `;
    }
  };

  window.PrayersModule = PrayersModule;
  window.openPrayersScreen = function () { PrayersModule.open(); };
  window.closePrayersScreen = function () { PrayersModule.close(); };
  window.switchPrayerTab = function (tab) { PrayersModule.switchTab(tab); };
  window.renderPrayerPanels = function () {
    const scr = document.getElementById('prayers-screen');
    if (scr && !scr.classList.contains('hidden')) PrayersModule.render();
  };

  const hBox = document.getElementById('hijri-date-box');
  if (hBox) {
    new MutationObserver(() => {
      const scr = document.getElementById('prayers-screen');
      if (scr && !scr.classList.contains('hidden')) PrayersModule.render();
    }).observe(hBox, { childList: true, characterData: true, subtree: true });
  }
})();