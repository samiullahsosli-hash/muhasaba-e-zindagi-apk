(function () {
  const KEY_LANG = 'muhasaba_app_lang_v1';

  // تمام اندرونی صفحات کے بٹن اور سرخیوں کا ترجمہ (عربی وظائف اور صارفین کے پیغامات محفوظ رہیں گے)
  const UI_DICTIONARY = [
    ['واپس', 'رجوع', 'Back'],
    ['محفوظ کریں', 'حفظ', 'Save'],
    ['منسوخ', 'إلغاء', 'Cancel'],
    ['حذف کریں', 'حذف', 'Delete'],
    ['ترمیم', 'تعديل', 'Edit'],
    ['کاپی', 'نسخ', 'Copy'],
    ['فونٹ', 'الخط', 'Font'],
    ['وظائف اور اذکار', 'الأوراد والأذكار', 'Wazaif & Azkar'],
    ['تلاوت', 'التلاوة', 'Recitation'],
    ['ترجمہ و فائدہ', 'الترجمة والفائدة', 'Translation & Virtue'],
    ['پچھلی جگہ سے جاری', 'متابعة من الموضع السابق', 'Resume Reading'],
    ['شروع سے پڑھیں', 'القراءة من البداية', 'Start from Top'],
    ['+ ایک بار پڑھ لیا', '+ تمت القراءة مرة', '+ Marked Read Once'],
    ['آج کی گنتی', 'عدد اليوم', "Today's Count"],
    ['میزانِ قضا', 'ميزان القضاء', 'Qaza Tracker'],
    ['کل باقی قضا نمازیں', 'إجمالي الصلوات الفائتة', 'Total Remaining Qaza'],
    ['ادا شدہ قضا', 'القضاء المؤدى', 'Completed Qaza'],
    ['واجبی حقوق', 'الحقوق الواجبة', 'Obligatory Rights'],
    ['دین و دنیا کے حقوق کا خیال رکھیں', 'رعاية حقوق الله وحقوق العباد', 'Fulfill rights of Deen & fellow beings'],
    ['حقوق اللہ', 'حقوق الله', 'Rights of Allah'],
    ['حقوق العباد', 'حقوق العباد', 'Rights of People'],
    ['میری یادداشت', 'مذكراتي', 'Personal Notes'],
    ['نئی یادداشت', 'مذكرة جديدة', 'New Note'],
    ['نصیحتیں', 'النصائح', 'Naseehat'],
    ['مشورہ و پیغامات', 'الاستشارة والرسائل', 'Guidance & Q&A'],
    ['سوال بھیجیں', 'إرسال سؤال', 'Send Question'],
    ['تاریخ وار ریکارڈ', 'السجل التاريخي', 'Historical Record'],
    ['پروفائل', 'الملف الشخصي', 'Profile'],
    ['اباؤٹ', 'حول التطبيق', 'About'],
    ['متعلقین کے احوال', 'أحوال المنتسبين', "Members' Status"],
    ['اجتماعی روداد', 'التقرير الجماعي', 'Collective Report'],
    ['نیا ساتھی شامل کریں', 'إضافة منتسب جديد', 'Add New Member'],
    ['سوال و جواب', 'الأسئلة والأجوبة', 'Q&A Inbox'],
    ['فرض و وتر', 'الفرائض والوتر', 'Fard & Witr'],
    ['فرض نمازیں اور وتر', 'الصلوات المفروضة والوتر', 'Obligatory Prayers & Witr'],
    ['قرآن و تسبیح', 'القرآن والتسبيح', 'Quran & Tasbih'],
    ['باجماعت', 'جماعة', 'Jamaat'],
    ['انفرادی', 'منفرد', 'Individual'],
    ['قضا', 'قضاء', 'Qaza'],
    ['قضا ادا', 'قضاء مؤدى', 'Qaza Paid'],
    ['تکبیرِ اولیٰ', 'تكبيرة الإحرام', 'Takbir-e-Ula'],
    ['سننِ فجر', 'سنة الفجر', 'Fajr Sunnah'],
    ['سننِ مؤکدہ', 'السنن المؤكدة', 'Sunnah Muakkadah'],
    ['سننِ غیر مؤکدہ', 'السنن القبلية', 'Pre-Asr Sunnah'],
    ['سننِ مغرب', 'سنة المغرب', 'Maghrib Sunnah'],
    ['سنن اور وتر', 'السنة والوتر', 'Sunnah & Witr'],
    ['فجر', 'الفجر', 'Fajr'],
    ['ظہر', 'الظهر', 'Dhuhr'],
    ['عصر', 'العصر', 'Asr'],
    ['مغرب', 'المغرب', 'Maghrib'],
    ['عشاء', 'العشاء', 'Isha']
  ];

  function getLang() {
    const l = localStorage.getItem(KEY_LANG) || 'ur';
    return (l === 'ar' || l === 'en') ? l : 'ur';
  }

  // تمام کارڈز کے کلک کو محفوظ رکھنا تاکہ زبان بدلنے پر بھی ہر کارڈ درست صفحہ کھولے
  const CANONICAL_MODULES = {
    namaz: 'نماز',
    wazaif: 'وظائف اور اذکار',
    qaza: 'میزانِ قضا',
    naseehat: 'نصیحتیں',
    mashwara: 'مشورہ و پیغامات',
    notes: 'میری یادداشت',
    huqooq: 'واجبی حقوق',
    ahwal: 'متعلقین کے احوال',
    ijtimai: 'اجتماعی روداد',
    sathi: 'نیا ساتھی شامل کریں',
    qna: 'سوال و جواب',
    record: 'تاریخ وار ریکارڈ',
    profile: 'پروفائل',
    about: 'اباؤٹ'
  };

  setTimeout(() => {
    if (typeof window.openModule === 'function' && !window._openModuleWrapped) {
      window._openModuleWrapped = true;
      const chainOpen = window.openModule;
      window.openModule = function (name) {
        const raw = String(name || '').trim();
        let canonical = raw;
        if (/qaza|القضاء/i.test(raw)) canonical = CANONICAL_MODULES.qaza;
        else if (/wazaif|azkar|الأوراد/i.test(raw)) canonical = CANONICAL_MODULES.wazaif;
        else if (/naseehat|النصائح/i.test(raw)) canonical = CANONICAL_MODULES.naseehat;
        else if (/guidance|q&a|الاستشارة/i.test(raw)) canonical = CANONICAL_MODULES.mashwara;
        else if (/notes|مذكراتي/i.test(raw)) canonical = CANONICAL_MODULES.notes;
        else if (/rights|الحقوق/i.test(raw)) canonical = CANONICAL_MODULES.huqooq;
        else if (/record|السجل/i.test(raw)) canonical = CANONICAL_MODULES.record;
        else if (/profile|الملف/i.test(raw)) canonical = CANONICAL_MODULES.profile;
        else if (/about|حول/i.test(raw)) canonical = CANONICAL_MODULES.about;
        else if (/status|أحوال/i.test(raw)) canonical = CANONICAL_MODULES.ahwal;
        else if (/collective|الجماعي/i.test(raw)) canonical = CANONICAL_MODULES.ijtimai;
        else if (/member|منتسب/i.test(raw)) canonical = CANONICAL_MODULES.sathi;
        chainOpen.call(this, canonical);
      };
    }
  }, 500);

  // ہر کارڈ اور نیویگیشن بٹن کو یقینی بنانا
  document.addEventListener('click', function (e) {
    const card = e.target.closest('#home-screen .grid-card');
    if (card) {
      const mod = card.getAttribute('data-mod');
      if (mod === 'namaz' && typeof window.openPrayersScreen === 'function') {
        window.openPrayersScreen();
      } else if (mod === 'wazaif' && window.ZikrGridModule && typeof window.ZikrGridModule.open === 'function') {
        window.ZikrGridModule.open();
      } else if (mod && CANONICAL_MODULES[mod] && !card.getAttribute('onclick')) {
        window.openModule(CANONICAL_MODULES[mod]);
      }
    }
  });

  function isProtectedNode(el) {
    if (!el) return true;
    return !!el.closest(
      '.zk-arabic-text, .zk-urdu-text, .arabic-font, textarea, input, select, [data-no-translate], .user-message-body, .note-content-text, .naseehat-body'
    );
  }

  let isTranslating = false;
  function translateAllScreens() {
    if (isTranslating) return;
    isTranslating = true;

    const lang = getLang();
    const targetIdx = lang === 'ar' ? 1 : lang === 'en' ? 2 : 0;

    if (typeof window.polishHuqooqBanner === 'function') window.polishHuqooqBanner();

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || isProtectedNode(parent)) continue;
      if (parent.closest('#home-screen .top-brand, #naseehat-sky, .date-middle')) continue;

      const txt = node.nodeValue.trim();
      if (!txt || txt.length > 60) continue;

      for (let i = 0; i < UI_DICTIONARY.length; i++) {
        const entry = UI_DICTIONARY[i];
        if (txt === entry[0] || txt === entry[1] || txt === entry[2]) {
          const desired = entry[targetIdx];
          if (txt !== desired) {
            node.nodeValue = node.nodeValue.replace(txt, desired);
          }
          break;
        }
      }
    }

    setTimeout(() => { isTranslating = false; }, 40);
  }
  window.translateAllScreens = translateAllScreens;

  const domObs = new MutationObserver(() => {
    if (!isTranslating) {
      translateAllScreens();
    }
  });

  window.addEventListener('DOMContentLoaded', () => {
    domObs.observe(document.body, { childList: true, subtree: true });
    translateAllScreens();
  });
  setTimeout(translateAllScreens, 400);
  setTimeout(translateAllScreens, 1100);
})();