 (function () {
  const MAX_PAGES = { mushaf: 610, riyaz: 848 }; function getTotalPages() { return MAX_PAGES[currentEdition] || 610; }
  const KEY_LANG = 'muhasaba_app_lang_v1';
  const KEY_QURAN_STATE = 'muhasaba_quran_reader_state_v1';

  const Q_I18N = {
    ur: {
      homeCardTitle: 'القرآن الکریم',
      homeCardSub: 'تلاوت و مطالعہ • سورتیں اور پارے',
      back: '&#8594; واپس',
      chooseEditionTitle: 'نسخہ منتخب کریں',
      chooseEditionSub: 'اپنی پسند کا قرآن کریم نسخہ منتخب کر کے تلاوت شروع کریں',
      edMushafTitle: 'القرآن الکریم',
      edMushafSub: 'روایتی ۱۵ سطری عربی مصحف (۶۱۰ صفحات)',
      edRiyazTitle: 'ریاض القرآن',
      edRiyazSub: 'آسان اردو ترجمہ و مختصر تشریح کے ساتھ',
      bismillah: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
      skipNow: 'فوراً آگے بڑھیں &#8592;',
      autoOpening: 'چند لمحوں میں فہرست کھل رہی ہے...',
      menuResume: 'جہاں سے پڑھا وہاں سے جاری رکھیں',
      menuPara: 'پاروں کی فہرست',
      menuSurah: 'سورتوں کی فہرست',
      menuAyat: 'سورت اور آیت نمبر سے تلاش',
      menuPage: 'صفحہ نمبر پر جائیں',
      menuBookmarks: 'نشان زد صفحات',
      resumeSubPrefix: 'آخری مقام: صفحہ',
      noResumeSub: 'ابھی کوئی سابقہ مقام محفوظ نہیں',
      paraWord: 'پارہ',
      surahWord: 'سورۃ',
      ayatCountWord: 'آیات',
      pageWord: 'صفحہ',
      searchPlaceholder: 'سورت یا پارہ تلاش کریں...',
      goToPageTitle: 'صفحہ نمبر درج کریں (۱ تا ۶۱۰)',
      goBtn: 'صفحہ کھولیں',
      ayatJumpTitle: 'سورت اور آیت نمبر منتخب کریں',
      selectSurahLbl: 'سورت منتخب کریں',
      enterAyatLbl: 'آیت نمبر درج کریں',
      openAyatBtn: 'متعلقہ صفحہ کھولیں',
      noBookmarks: 'ابھی کوئی صفحہ نشان زد (Bookmark) نہیں کیا گیا۔',
      bookmarkAdded: 'صفحہ نشان زد کر لیا گیا۔',
      bookmarkRemoved: 'نشان ختم کر دیا گیا۔',
      prevPage: 'اگلا صفحہ &#8592;',
      nextPage: '&#8594; پچھلا صفحہ',
      missingImgTitle: 'اس صفحے کی تصویر فولڈر میں رکھنا باقی ہے',
      missingImgHint: 'فولڈر میں یہ فائل رکھتے ہی یہ صفحہ خود بخود نظر آنے لگے گا:'
    },
    en: {
      homeCardTitle: 'Al-Quran Al-Kareem',
      homeCardSub: 'Recitation & Study • Surahs & Paras',
      back: '&#8592; Back',
      chooseEditionTitle: 'Select Quran Edition',
      chooseEditionSub: 'Choose your preferred Mushaf edition to start recitation',
      edMushafTitle: 'Al-Quran Al-Kareem',
      edMushafSub: 'Traditional 15-Line Arabic Mushaf (610 Pages)',
      edRiyazTitle: 'Riyaz-ul-Quran',
      edRiyazSub: 'With Easy Urdu Translation & Brief Notes',
      bismillah: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
      skipNow: 'Continue Now &#8594;',
      autoOpening: 'Opening index shortly...',
      menuResume: 'Resume Last Reading',
      menuPara: 'Para Index (30 Juz)',
      menuSurah: 'Surah Index (114 Surahs)',
      menuAyat: 'Go by Surah & Ayat Number',
      menuPage: 'Go to Page Number',
      menuBookmarks: 'Bookmarked Pages',
      resumeSubPrefix: 'Last read: Page',
      noResumeSub: 'No previous position saved yet',
      paraWord: 'Para',
      surahWord: 'Surah',
      ayatCountWord: 'Ayahs',
      pageWord: 'Page',
      searchPlaceholder: 'Search Surah or Para...',
      goToPageTitle: 'Enter Page Number (1 to 610)',
      goBtn: 'Open Page',
      ayatJumpTitle: 'Select Surah & Ayat Number',
      selectSurahLbl: 'Choose Surah',
      enterAyatLbl: 'Enter Ayat Number',
      openAyatBtn: 'Open Page',
      noBookmarks: 'No bookmarked pages yet.',
      bookmarkAdded: 'Page bookmarked.',
      bookmarkRemoved: 'Bookmark removed.',
      prevPage: 'Next Page &#8594;',
      nextPage: '&#8592; Prev Page',
      missingImgTitle: 'Page image not added to folder yet',
      missingImgHint: 'Place this image file in your app folder to display this page:'
    },
    ar: {
      homeCardTitle: 'القرآن الكريم',
      homeCardSub: 'التلاوة والمطالعة • السور والأجزاء',
      back: '&#8594; رجوع',
      chooseEditionTitle: 'اختر نسخة المصحف',
      chooseEditionSub: 'اختر النسخة المطلوبة لبدء التلاوة',
      edMushafTitle: 'القرآن الكريم',
      edMushafSub: 'المصحف التقليدي ١٥ سطراً (٦١٠ صفحة)',
      edRiyazTitle: 'رياض القرآن',
      edRiyazSub: 'مع الترجمة الميسرة والبيان المختصر',
      bismillah: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
      skipNow: 'المتابعة الآن &#8592;',
      autoOpening: 'جاري فتح الفهرس...',
      menuResume: 'متابعة القراءة من حيث توقفت',
      menuPara: 'فهرس الأجزاء (٣٠ جزءاً)',
      menuSurah: 'فهرس السور (١١٤ سورة)',
      menuAyat: 'الانتقال بالسورة ورقم الآية',
      menuPage: 'الانتقال إلى رقم الصفحة',
      menuBookmarks: 'الصفحات المحفوظة',
      resumeSubPrefix: 'آخر موضع: صفحة',
      noResumeSub: 'لا يوجد موضع محفوظ بعد',
      paraWord: 'الجزء',
      surahWord: 'سورة',
      ayatCountWord: 'آيات',
      pageWord: 'صفحة',
      searchPlaceholder: 'ابحث عن سورة أو جزء...',
      goToPageTitle: 'أدخل رقم الصفحة (١ إلى ٦١٠)',
      goBtn: 'فتح الصفحة',
      ayatJumpTitle: 'اختر السورة ورقم الآية',
      selectSurahLbl: 'اختر السورة',
      enterAyatLbl: 'رقم الآية',
      openAyatBtn: 'فتح الصفحة',
      noBookmarks: 'لا توجد صفحات محفوظة بعد.',
      bookmarkAdded: 'تم حفظ العلامة.',
      bookmarkRemoved: 'تمت إزالة العلامة.',
      prevPage: 'الصفحة التالية &#8592;',
      nextPage: '&#8594; الصفحة السابقة',
      missingImgTitle: 'صورة هذه الصفحة غير مضافة في المجلد بعد',
      missingImgHint: 'ضع هذا الملف في مجلد التطبيق لعرض الصفحة تلقائياً:'
    }
  };

  const MUSHAF_PARAS = [
    [1, 'الم', 'Alif Laam Meem', 1],
    [2, 'سَيَقُوْلُ', 'Sayaqoolu', 22],
    [3, 'تِلْكَ الرُّسُلُ', 'Tilkar Rusulu', 42],
    [4, 'لَنْ تَنَالُوا', 'Lan Tanaalu', 62],
    [5, 'وَالْمُحْصَنٰتُ', 'Wal Muhsanaatu', 82],
    [6, 'لَا يُحِبُّ اللّٰهُ', 'Laa Yuhibbullah', 102],
    [7, 'وَإِذَا سَمِعُوْا', 'Wa Izaa Samiu', 122],
    [8, 'وَلَوْ أَنَّنَا', 'Wa Lau Annanaa', 142],
    [9, 'قَالَ الْمَلَأُ', 'Qaalal Malau', 162],
    [10, 'وَاعْلَمُوْا', 'Wa’lamoo', 182],
    [11, 'يَعْتَذِرُوْنَ', 'Ya’taziroona', 202],
    [12, 'وَمَا مِنْ دَآبَّةٍ', 'Wa Maa Min Daabbah', 222],
    [13, 'وَمَا أُبَرِّئُ', 'Wa Maa Ubarriu', 242],
    [14, 'رُبَمَا', 'Rubamaa', 262],
    [15, 'سُبْحٰنَ الَّذِيْ', 'Subhaanallazee', 282],
    [16, 'قَالَ أَلَمْ', 'Qaala Alam', 302],
    [17, 'اِقْتَرَبَ لِلنَّاسِ', 'Iqtaraba Linnaasi', 322],
    [18, 'قَدْ أَفْلَحَ', 'Qad Aflaha', 342],
    [19, 'وَقَالَ الَّذِيْنَ', 'Wa Qaalallazeena', 362],
    [20, 'أَمَّنْ خَلَقَ', 'Amman Khalaqa', 382],
    [21, 'اُتْلُ مَا أُوْحِيَ', 'Utlu Maa Oohiya', 402],
    [22, 'وَمَنْ يَّقْنُتْ', 'Wa Man Yaqnut', 422],
    [23, 'وَمَا لِيَ', 'Wa Maa Liya', 442],
    [24, 'فَمَنْ أَظْلَمُ', 'Faman Azlamu', 462],
    [25, 'إِلَيْهِ يُرَدُّ', 'Ilayhi Yuraddu', 482],
    [26, 'حٰمٓ', 'Haa Meem', 502],
    [27, 'قَالَ فَمَا خَطْبُكُمْ', 'Qaala Famaa Khatbukum', 522],
    [28, 'قَدْ سَمِعَ اللّٰهُ', 'Qad Sami’allah', 542],
    [29, 'تَبٰرَكَ الَّذِيْ', 'Tabaarakallazee', 564],
    [30, 'عَمَّ يَتَسَآءَلُوْنَ', 'Amma Yatasaa’aloon', 586]
  ];

  const MUSHAF_SURAHS = [
    [1, 'الفاتحہ', 'Al-Fatihah', 7, 1],
    [2, 'البقرہ', 'Al-Baqarah', 286, 2],
    [3, 'آل عمران', 'Aal-E-Imran', 200, 50],
    [4, 'النساء', 'An-Nisa', 176, 77],
    [5, 'المائدہ', 'Al-Maidah', 120, 106],
    [6, 'الانعام', 'Al-An’am', 165, 128],
    [7, 'الاعراف', 'Al-A’raf', 206, 151],
    [8, 'الانفال', 'Al-Anfal', 75, 177],
    [9, 'التوبہ', 'At-Tawbah', 129, 187],
    [10, 'یونس', 'Yunus', 109, 208],
    [11, 'ہود', 'Hud', 123, 221],
    [12, 'یوسف', 'Yusuf', 111, 235],
    [13, 'الرعد', 'Ar-Ra’d', 43, 249],
    [14, 'ابراہیم', 'Ibrahim', 52, 255],
    [15, 'الحجر', 'Al-Hijr', 99, 262],
    [16, 'النحل', 'An-Nahl', 128, 267],
    [17, 'بنی اسرائیل', 'Al-Isra', 111, 282],
    [18, 'الکہف', 'Al-Kahf', 110, 293],
    [19, 'مریم', 'Maryam', 98, 305],
    [20, 'طٰہٰ', 'Ta-Ha', 135, 312],
    [21, 'الانبیاء', 'Al-Anbiya', 112, 322],
    [22, 'الحج', 'Al-Hajj', 78, 332],
    [23, 'المؤمنون', 'Al-Mu’minun', 118, 342],
    [24, 'النور', 'An-Nur', 64, 350],
    [25, 'الفرقان', 'Al-Furqan', 77, 359],
    [26, 'الشعراء', 'Ash-Shu’ara', 227, 367],
    [27, 'النمل', 'An-Naml', 93, 377],
    [28, 'القصص', 'Al-Qasas', 88, 385],
    [29, 'العنکبوت', 'Al-Ankabut', 69, 396],
    [30, 'الروم', 'Ar-Rum', 60, 404],
    [31, 'لقمان', 'Luqman', 34, 411],
    [32, 'السجدہ', 'As-Sajdah', 30, 415],
    [33, 'الاحزاب', 'Al-Ahzab', 73, 418],
    [34, 'سبا', 'Saba', 54, 428],
    [35, 'فاطر', 'Fatir', 45, 434],
    [36, 'یٰسین', 'Ya-Sin', 83, 440],
    [37, 'الصافات', 'As-Saffat', 182, 446],
    [38, 'صٓ', 'Sad', 88, 453],
    [39, 'الزمر', 'Az-Zumar', 75, 458],
    [40, 'المؤمن', 'Ghafir', 85, 467],
    [41, 'حٰمٓ السجدہ', 'Fussilat', 54, 477],
    [42, 'الشوریٰ', 'Ash-Shura', 53, 483],
    [43, 'الزخرف', 'Az-Zukhruf', 89, 489],
    [44, 'الدخان', 'Ad-Dukhan', 59, 496],
    [45, 'الجاثیہ', 'Al-Jathiyah', 37, 499],
    [46, 'الاحقاف', 'Al-Ahqaf', 35, 502],
    [47, 'محمد', 'Muhammad', 38, 507],
    [48, 'الفتح', 'Al-Fath', 29, 511],
    [49, 'الحجرات', 'Al-Hujurat', 18, 515],
    [50, 'قٓ', 'Qaf', 45, 518],
    [51, 'الذاریات', 'Adh-Dhariyat', 60, 520],
    [52, 'الطور', 'At-Tur', 49, 523],
    [53, 'النجم', 'An-Najm', 62, 526],
    [54, 'القمر', 'Al-Qamar', 55, 528],
    [55, 'الرحمٰن', 'Ar-Rahman', 78, 531],
    [56, 'الواقعہ', 'Al-Waqi’ah', 96, 534],
    [57, 'الحدید', 'Al-Hadid', 29, 537],
    [58, 'المجادلہ', 'Al-Mujadila', 22, 542],
    [59, 'الحشر', 'Al-Hashr', 24, 545],
    [60, 'الممتحنہ', 'Al-Mumtahanah', 13, 549],
    [61, 'الصف', 'As-Saff', 14, 552],
    [62, 'الجمعہ', 'Al-Jumu’ah', 11, 554],
    [63, 'المنافقون', 'Al-Munafiqun', 11, 555],
    [64, 'التغابن', 'At-Taghabun', 18, 557],
    [65, 'الطلاق', 'At-Talaq', 12, 559],
    [66, 'التحریم', 'At-Tahrim', 12, 561],
    [67, 'الملک', 'Al-Mulk', 30, 564],
    [68, 'القلم', 'Al-Qalam', 52, 566],
    [69, 'الحاقہ', 'Al-Haqqah', 52, 569],
    [70, 'المعارج', 'Al-Ma’arij', 44, 571],
    [71, 'نوح', 'Nuh', 28, 573],
    [72, 'الجن', 'Al-Jinn', 28, 575],
    [73, 'المزمل', 'Al-Muzzammil', 20, 577],
    [74, 'المدثر', 'Al-Muddaththir', 56, 578],
    [75, 'القیامہ', 'Al-Qiyamah', 40, 580],
    [76, 'الدہر', 'Al-Insan', 31, 581],
    [77, 'المرسلات', 'Al-Mursalat', 50, 584],
    [78, 'النبا', 'An-Naba', 40, 586],
    [79, 'النازعات', 'An-Nazi’at', 46, 587],
    [80, 'عبس', 'Abasa', 42, 589],
    [81, 'التکویر', 'At-Takwir', 29, 590],
    [82, 'الانفطار', 'Al-Infitar', 19, 591],
    [83, 'المطففین', 'Al-Mutaffifin', 36, 592],
    [84, 'الانشقاق', 'Al-Inshiqaq', 25, 594],
    [85, 'البروج', 'Al-Buruj', 22, 595],
    [86, 'الطارق', 'At-Tariq', 17, 596],
    [87, 'الاعلیٰ', 'Al-A’la', 19, 596],
    [88, 'الغاشیہ', 'Al-Ghashiyah', 26, 597],
    [89, 'الفجر', 'Al-Fajr', 30, 598],
    [90, 'البلد', 'Al-Balad', 20, 599],
    [91, 'الشمس', 'Ash-Shams', 15, 600],
    [92, 'اللیل', 'Al-Layl', 21, 601],
    [93, 'الضحیٰ', 'Ad-Duhaa', 11, 601],
    [94, 'الم نشرح', 'Ash-Sharh', 8, 602],
    [95, 'التین', 'At-Tin', 8, 602],
    [96, 'العلق', 'Al-Alaq', 19, 603],
    [97, 'القدر', 'Al-Qadr', 5, 603],
    [98, 'البینہ', 'Al-Bayyinah', 8, 604],
    [99, 'الزلزال', 'Az-Zalzalah', 8, 605],
    [100, 'العادیات', 'Al-Adiyat', 11, 605],
    [101, 'القارعہ', 'Al-Qari’ah', 11, 605],
    [102, 'التکاثر', 'At-Takathur', 8, 606],
    [103, 'العصر', 'Al-Asr', 3, 606],
    [104, 'الہمزہ', 'Al-Humazah', 9, 606],
    [105, 'الفیل', 'Al-Fil', 5, 607],
    [106, 'قریش', 'Quraysh', 4, 607],
    [107, 'الماعون', 'Al-Ma’un', 7, 607],
    [108, 'الکوثر', 'Al-Kawthar', 3, 608],
    [109, 'الکافرون', 'Al-Kafirun', 6, 608],
    [110, 'النصر', 'An-Nasr', 3, 608],
    [111, 'اللہب', 'Al-Masad', 5, 609],
    [112, 'الاخلاص', 'Al-Ikhlas', 4, 609],
    [113, 'الفلق', 'Al-Falaq', 5, 610],
    [114, 'الناس', 'An-Nas', 6, 610]
  ];

  const RIYAZ_PARA_PAGES = [1,29,56,84,112,139,167,195,224,252,279,308,336,363,392,420,448,476,504,532,559,586,612,639,665,695,727,757,786,818];
  const RIYAZ_SURAH_PAGES = [1,2,67,105,144,176,208,245,259,287,307,327,345,354,363,371,392,407,424,434,448,461,476,486,500,510,524,537,551,561,570,576,580,594,602,610,617,627,634,646,658,667,676,685,690,695,702,709,715,720,724,728,732,735,739,744,749,757,760,765,769,772,774,776,779,782,786,789,793,796,799,802,805,807,810,812,815,818,819,821,823,824,825,827,828,829,830,831,832,834,835,836,837,837,838,838,839,839,840,841,842,842,843,843,843,844,844,845,845,845,846,846,846,847];
  function getParasData() { return currentEdition === 'riyaz' ? MUSHAF_PARAS.map((p, i) => [p[0], p[1], p[2], RIYAZ_PARA_PAGES[i] || p[3]]) : MUSHAF_PARAS; }
  function getSurahsData() { return currentEdition === 'riyaz' ? MUSHAF_SURAHS.map((s, i) => [s[0], s[1], s[2], s[3], RIYAZ_SURAH_PAGES[i] || s[4]]) : MUSHAF_SURAHS; }

  let currentEdition = 'mushaf';
  let currentView = 'editions';
  let viewStack = []; let viewScrollMap = {};
  let currentPage = 1;
  let listFilter = '';
  let splashTimer = null;
  let isFlipping = false;
  let touchStartX = null;
  let touchStartY = null;
  let preloadedUrls = {};
  let qrZoom = 1;
  let qrPanX = 0;
  let qrPanY = 0;
  const editionExt = { mushaf: null, riyaz: null };

  function getLang() {
    const l = localStorage.getItem(KEY_LANG) || 'ur';
    return Q_I18N[l] ? l : 'ur';
  }

  function L() {
    return Q_I18N[getLang()];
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

  function readState() {
    try {
      const raw = localStorage.getItem(KEY_QURAN_STATE);
      const obj = raw ? JSON.parse(raw) : {};
      if (!obj.mushaf) obj.mushaf = { lastPage: 1, bookmarks: [] };
      if (!obj.riyaz) obj.riyaz = { lastPage: 1, bookmarks: [] };
      return obj;
    } catch (e) {
      return { mushaf: { lastPage: 1, bookmarks: [] }, riyaz: { lastPage: 1, bookmarks: [] } };
    }
  }

  function writeState(st) {
    localStorage.setItem(KEY_QURAN_STATE, JSON.stringify(st));
  }

  function getEdState(ed) {
    const st = readState();
    return st[ed || currentEdition] || { lastPage: 1, bookmarks: [] };
  }

  function saveLastPage(pageNum) {
    const st = readState();
    if (!st[currentEdition]) st[currentEdition] = { lastPage: 1, bookmarks: [] };
    st[currentEdition].lastPage = pageNum;
    writeState(st);
  }

  function toggleBookmark(pageNum) {
    const st = readState();
    const list = st[currentEdition].bookmarks || [];
    const idx = list.indexOf(pageNum);
    if (idx === -1) {
      list.push(pageNum);
      list.sort((a, b) => a - b);
      notify(L().bookmarkAdded);
    } else {
      list.splice(idx, 1);
      notify(L().bookmarkRemoved);
    }
    st[currentEdition].bookmarks = list;
    writeState(st);
  }

  function getSurahForPage(pageNum) {
    let found = getSurahsData()[0];
    for (let i = 0; i < getSurahsData().length; i++) {
      if (getSurahsData()[i][4] <= pageNum) found = getSurahsData()[i];
      else break;
    }
    return found;
  }

  function getParaForPage(pageNum) {
    let found = getParasData()[0];
    for (let i = 0; i < getParasData().length; i++) {
      if (getParasData()[i][3] <= pageNum) found = getParasData()[i];
      else break;
    }
    return found;
  }

  function pad3(n) {
    return String(n).padStart(3, '0');
  }

  function getPageImagePath(ed, pageNum, forcedExt) {
    const folder = ed === 'riyaz' ? 'riyaz' : 'mushaf';
    const ext = forcedExt || editionExt[folder] || '.webp';
    return './quran_pages/' + folder + '/p' + pad3(pageNum) + ext;
  }

  function preloadNearbyPages(ed, pageNum) {
    const folder = ed === 'riyaz' ? 'riyaz' : 'mushaf';
    if (!editionExt[folder]) return;
    [pageNum - 1, pageNum + 1, pageNum + 2].forEach(p => {
      if (p < 1 || p > getTotalPages()) return;
      const url = getPageImagePath(ed, p);
      if (!preloadedUrls[url]) {
        const img = new Image();
        img.src = url;
        preloadedUrls[url] = img;
      }
    });
  }

  const oldSt = document.getElementById('quran-module-styles');
  if (oldSt) oldSt.remove();

  const style = document.createElement('style');
  style.id = 'quran-module-styles';
  style.textContent = `
    #quran-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: #F6F4EE;
      width: 100%;
    }

    #home-quran-slot {
      display: block;
      width: 100%;
      margin: 0;
      clear: both;
    }

    /* مصحف کے حاشیے جیسا پتلا اور نفیس قرآن بینر */
    .qr-home-banner {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      width: 100%;
      min-height: 68px;
      box-sizing: border-box;
      background: linear-gradient(145deg, #0D4B2E 0%, #0A4026 52%, #072B19 100%);
      border: 1.5px solid #D4B45E;
      border-radius: 17px;
      padding: 10px 48px;
      color: #FFFFFF;
      cursor: pointer;
      overflow: hidden;
      box-shadow: 0 6px 18px rgba(10, 52, 32, 0.18), inset 0 0 0 2px rgba(230, 201, 122, 0.18);
      transition: opacity 0.25s ease, box-shadow 0.25s ease;
    }
    .qr-home-banner:hover {
      box-shadow: 0 8px 22px rgba(10, 52, 32, 0.24), inset 0 0 0 2px rgba(230, 201, 122, 0.32);
    }
    .qr-home-banner.qr-entering {
      opacity: 0.72;
    }

    .qr-ornament-side {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 58px;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }
    .qr-ornament-right { right: 0; }
    .qr-ornament-left { left: 0; transform: scaleX(-1); }

    .qr-hb-content {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }
    .qr-hb-title {
      font-family: 'AlMajeedQuranic', 'GandharaSuls', 'Amiri', serif;
      font-size: 22px;
      font-weight: 700;
      color: #F6E2A3;
      line-height: 1.25;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
    }
    .qr-hb-sub {
      font-size: 10.5px;
      font-weight: 600;
      color: rgba(246, 230, 180, 0.88);
      letter-spacing: 0.1px;
    }

    /* نرم اور آرام دہ منتقلی */
    @keyframes qrSoftViewIn {
      from { opacity: 1; }
      to { opacity: 1; }
    }

    .qr-view-animate {
      animation: qrSoftViewIn 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .qr-royal-bg {
      flex: 1;
      min-height: 100vh;
      background: radial-gradient(circle at top, #13613D 0%, #0D4B2E 52%, #08331E 100%);
      color: #FFFFFF;
      padding: 16px 16px 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
      animation: qrSoftViewIn 0.32s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .qr-royal-frame {
      position: absolute;
      inset: 10px;
      border: 1.5px solid rgba(230, 201, 122, 0.45);
      border-radius: 22px;
      pointer-events: none;
    }
    .qr-top-bar {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .qr-top-bismillah {
      position: relative;
      z-index: 2;
      text-align: center;
      font-size: 20px;
      color: #F5DF9D;
      margin-top: 10px;
      line-height: 1.7;
    }
    .qr-glass-btn {
      background: rgba(255, 255, 255, 0.14);
      color: #FFFFFF;
      border: 1px solid rgba(230, 201, 122, 0.48);
      border-radius: 999px;
      padding: 6px 14px;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.18s ease;
    }
    .qr-glass-btn:hover { background: rgba(255, 255, 255, 0.24); }
    .qr-editions-wrap {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: auto 0;
      padding: 16px 4px;
    }
    .qr-book-card {
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.06) 100%);
      border: 1.5px solid #D9BC6C;
      border-radius: 22px;
      padding: 18px 16px;
      display: flex;
      align-items: center;
      gap: 14px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
      transition: background 0.2s ease, opacity 0.2s ease;
    }
    .qr-book-card:active { opacity: 0.88; }
    .qr-book-cover {
      width: 58px;
      height: 74px;
      border-radius: 10px 14px 14px 10px;
      background: linear-gradient(155deg, #176943 0%, #093720 100%);
      border: 2px solid #E6C97A;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #F4DC94;
      flex-shrink: 0;
      box-shadow: 3px 4px 12px rgba(0, 0, 0, 0.28);
    }
    .qr-book-cover.riyaz {
      background: linear-gradient(155deg, #1E4E79 0%, #102D4A 100%);
    }
    .qr-splash-center {
      position: relative;
      z-index: 2;
      margin: auto;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      padding: 10px;
    }
    .qr-mushaf-emblem {
      width: 150px;
      height: 190px;
      border-radius: 14px 22px 22px 14px;
      background: linear-gradient(155deg, #145F3C 0%, #09341F 100%);
      border: 3px solid #E6C97A;
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.35), inset 0 0 0 6px rgba(230, 201, 122, 0.22);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 12px;
      color: #F5DF9D;
    }
    .qr-splash-title {
      font-size: 28px;
      font-weight: 800;
      color: #FFFFFF;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
    }
    .qr-menu-list {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      gap: 11px;
      margin: auto 0;
      padding: 10px 4px;
    }
    .qr-gold-btn {
      width: 100%;
      padding: 13px 16px;
      border-radius: 16px;
      border: 1.5px solid #DFC272;
      background: linear-gradient(180deg, rgba(230, 201, 122, 0.24) 0%, rgba(15, 81, 50, 0.55) 100%);
      color: #FDF3D0;
      font-family: inherit;
      font-size: 15px;
      font-weight: 800;
      text-align: center;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
      transition: background 0.2s ease, opacity 0.18s ease;
    }
    .qr-gold-btn:active { opacity: 0.88; }
    .qr-gold-btn small {
      display: block;
      font-size: 11.5px;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.84);
      margin-top: 3px;
    }
    .qr-sub-header {
      position: sticky;
      top: 0;
      z-index: 25;
      background: #0F5132;
      color: #FFFFFF;
      padding: 12px 14px 14px;
      border-bottom-left-radius: 22px;
      border-bottom-right-radius: 22px;
      box-shadow: 0 4px 14px rgba(15, 81, 50, 0.18);
    }
    .qr-search-inp {
      width: 100%;
      margin-top: 10px;
      padding: 8px 14px;
      border-radius: 999px;
      border: none;
      background: #FFFFFF;
      color: #162920;
      font-family: inherit;
      font-size: 13.5px;
      outline: none;
      box-sizing: border-box;
    }
    .qr-idx-list {
      padding: 12px 14px 30px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      animation: qrSoftViewIn 0.26s ease-out;
    }
    .qr-idx-row {
      background: #FFFFFF;
      border: 1px solid #DFEAE3;
      border-radius: 15px;
      padding: 11px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(15, 55, 35, 0.04);
      transition: background 0.16s ease, border-color 0.16s ease;
    }
    .qr-idx-row:hover { border-color: #CBB57F; background: #FFFDF8; }
    .qr-num-badge {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: #E4F4EB;
      color: #0F5132;
      font-size: 13px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .qr-page-tag {
      background: #F4F8F6;
      border: 1px solid #D5E2DA;
      color: #0F5132;
      border-radius: 999px;
      padding: 3px 10px;
      font-size: 11.5px;
      font-weight: 700;
      white-space: nowrap;
    }

    /* ========= قرآن ریڈر اور اصلی کتاب جیسا صفحہ پلٹنے کا انداز ========= */
    .qr-reader-top {
      position: sticky;
      top: 0;
      z-index: 25;
      background: linear-gradient(180deg, #0D4B2E 0%, #093720 100%);
      color: #FFFFFF;
      padding: 8px 12px 9px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      border-bottom: 1px solid rgba(230, 201, 122, 0.35);
    }
    .qr-reader-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
    }
    .qr-zoom-bar {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
    }
    .qr-zoom-btn {
      background: rgba(255, 255, 255, 0.14);
      color: #FDF3D0;
      border: 1px solid rgba(230, 201, 122, 0.5);
      border-radius: 999px;
      min-width: 34px;
      height: 27px;
      padding: 0 11px;
      font-family: inherit;
      font-size: 13px;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.16s ease, opacity 0.16s ease;
    }
    .qr-zoom-btn:hover:not(:disabled) { background: rgba(255, 255, 255, 0.25); }
    .qr-zoom-btn:disabled { opacity: 0.4; cursor: default; }
    .qr-zoom-lbl {
      min-width: 56px;
      font-size: 12px;
      font-weight: 700;
    }
    .qr-mushaf-frame {
      flex: 1;
      margin: 10px 10px 76px;
      background: #FCFBF7;
      border: 2.5px solid #0F5132;
      box-shadow: inset 0 0 0 3px #D8B968, 0 6px 20px rgba(15, 45, 30, 0.1);
      border-radius: 14px;
      padding: 8px;
      display: flex;
      flex-direction: column;
    }
    .qr-mushaf-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 4px 10px 6px;
      border-bottom: 1.5px solid #D8B968;
      font-size: 13px;
      font-weight: 800;
      color: #0F5132;
    }
    .qr-mushaf-img-wrap {
      position: relative;
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 440px;
      padding-top: 6px;
      perspective: 1400px;
      overflow: hidden;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
    }
    .qr-mushaf-img {
      width: 100%;
      height: auto;
      border-radius: 6px;
      display: block;
      transform-origin: center center;
      will-change: transform;
      pointer-events: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-user-drag: none;
      -webkit-touch-callout: none;
    }

    /* ورق پلٹنے کی تہہ (3D Page Turn Leaf) */
    .qr-flip-leaf {
      position: absolute;
      top: 6px;
      left: 0;
      right: 0;
      z-index: 8;
      border-radius: 6px;
      overflow: hidden;
      pointer-events: none;
      transform-origin: right center;
      backface-visibility: hidden;
      will-change: transform, opacity;
      box-shadow: -8px 0 22px rgba(0, 0, 0, 0.24);
    }
    .qr-flip-leaf img {
      width: 100%;
      height: auto;
      display: block;
    }
    .qr-flip-shadow {
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgba(0, 0, 0, 0.22) 0%, rgba(255, 255, 255, 0.14) 30%, rgba(0, 0, 0, 0.04) 75%, rgba(0, 0, 0, 0.28) 100%);
      pointer-events: none;
    }

    @keyframes qrTurnForward {
      0%   { transform: rotateY(0deg); opacity: 1; }
      70%  { opacity: 0.96; }
      100% { transform: rotateY(88deg); opacity: 0.25; }
    }

    @keyframes qrTurnBackward {
      0%   { transform: rotateY(88deg); opacity: 0.35; }
      30%  { opacity: 0.96; }
      100% { transform: rotateY(0deg); opacity: 1; }
    }

    .qr-flip-leaf.forward {
      animation: qrTurnForward 0.44s cubic-bezier(0.32, 0.72, 0, 1) forwards;
    }
    .qr-flip-leaf.backward {
      animation: qrTurnBackward 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .qr-missing-box {
      text-align: center;
      padding: 24px 14px;
      color: #2B4236;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .qr-missing-code {
      direction: ltr;
      background: #EEF5F1;
      border: 1px dashed #9AC2AC;
      color: #0F5132;
      padding: 6px 12px;
      border-radius: 10px;
      font-family: monospace;
      font-size: 12.5px;
      font-weight: 700;
    }
    .qr-reader-dock {
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      max-width: 430px;
      background: #FFFDF9;
      border-top: 1px solid #DFD7C2;
      padding: 9px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      z-index: 30;
    }
    .qr-nav-btn {
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid rgba(212, 180, 94, 0.55);
      background: #0F5132;
      color: #FFFFFF;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.18s ease, opacity 0.18s ease;
    }
    .qr-nav-btn:hover:not(:disabled) { background: #14633E; }
    .qr-nav-btn:disabled { opacity: 0.42; cursor: default; }

    body.dark-theme #quran-screen { background: #0E1914 !important; }
    body.dark-theme .qr-idx-row,
    body.dark-theme .qr-reader-dock {
      background: #15231C !important;
      border-color: #263D32 !important;
      color: #E7F1EC !important;
    }
  `;
  document.head.appendChild(style);

  function ensureQuranScreen() {
    const shell = document.querySelector('.app-shell') || document.body;
    let scr = document.getElementById('quran-screen');
    if (!scr) {
      scr = document.createElement('section');
      scr.id = 'quran-screen';
      scr.className = 'hidden';
      shell.appendChild(scr);
    }
    return scr;
  }

  function hideAllScreens() {
    document.querySelectorAll('section, [id$="-screen"]').forEach(el => {
      if (!el.id || el.id === 'quran-screen' || el.id === 'lock-screen') return;
      el.classList.add('hidden');
    });
  }

  function buildOrnamentSvg(sideClass) {
    return `
      <svg class="qr-ornament-side ${sideClass}" viewBox="0 0 60 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M60,0 L26,0 C18,14 22,26 10,40 C22,54 18,66 26,80 L60,80 Z" fill="rgba(212,180,94,0.12)"/>
        <path d="M58,4 L29,4 C22,16 25,28 14,40 C25,52 22,64 29,76 L58,76" fill="none" stroke="#E5C878" stroke-width="1.2" stroke-opacity="0.72"/>
        <path d="M54,9 L33,9 C27,19 30,29 21,40 C30,51 27,61 33,71 L54,71" fill="none" stroke="#D4B45E" stroke-width="0.75" stroke-opacity="0.5"/>
        <circle cx="40" cy="40" r="6" fill="none" stroke="#F0D78C" stroke-width="1" stroke-opacity="0.78"/>
        <polygon points="40,31 43,37 49,40 43,43 40,49 37,43 31,40 37,37" fill="rgba(240,215,140,0.28)" stroke="#F0D78C" stroke-width="0.8"/>
        <circle cx="43" cy="20" r="3.2" fill="none" stroke="#E5C878" stroke-width="0.9" stroke-opacity="0.7"/>
        <circle cx="43" cy="60" r="3.2" fill="none" stroke="#E5C878" stroke-width="0.9" stroke-opacity="0.7"/>
        <circle cx="14" cy="40" r="2.2" fill="#F4DC94" opacity="0.85"/>
      </svg>
    `;
  }

  function mountHomeQuranCard() {
    const home = document.getElementById('home-screen');
    if (!home) return;

    let slot = document.getElementById('home-quran-slot');
    if (!slot) {
      slot = document.createElement('div');
      slot.id = 'home-quran-slot';
    }

    const t = L();
    slot.innerHTML = `
      <div class="qr-home-banner" onclick="QuranModule.enterFromBanner(this)">
        ${buildOrnamentSvg('qr-ornament-right')}
        ${buildOrnamentSvg('qr-ornament-left')}
        <div class="qr-hb-content">
          <div class="qr-hb-title">${t.homeCardTitle}</div>
          <div class="qr-hb-sub">${t.homeCardSub}</div>
        </div>
      </div>
    `;

    const dateCard = home.querySelector('.date-card');
    if (dateCard && dateCard.parentNode) {
      if (dateCard.nextSibling !== slot) {
        dateCard.parentNode.insertBefore(slot, dateCard.nextSibling);
      }
      return;
    }

    const heading = home.querySelector('#daily-section-heading, .cards-grid');
    if (heading && heading.parentNode && heading.previousSibling !== slot) {
      heading.parentNode.insertBefore(slot, heading);
    }
  }

  function clearSplashTimer() {
    if (splashTimer) {
      clearTimeout(splashTimer);
      splashTimer = null;
    }
  }

  function pushHistoryStep(viewName) {
    try {
      window.history.pushState({ quranView: viewName }, '');
    } catch (e) {}
  }

  function clampQrPan() {
    const img = document.getElementById('qr-mushaf-img');
    const wrap = document.getElementById('qr-mushaf-img-wrap');
    if (!img || !wrap || qrZoom <= 1.01) {
      qrPanX = 0;
      qrPanY = 0;
      return;
    }
    const maxX = Math.max(60, ((wrap.clientWidth || 360) * (qrZoom - 1)) / 2 + 24);
    const maxY = Math.max(80, ((img.offsetHeight || wrap.clientHeight || 480) * (qrZoom - 1)) / 2 + 30);
    qrPanX = Math.max(-maxX, Math.min(maxX, qrPanX));
    qrPanY = Math.max(-maxY, Math.min(maxY, qrPanY));
  }

  function applyQrZoom() {
    clampQrPan();
    const img = document.getElementById('qr-mushaf-img');
    const wrap = document.getElementById('qr-mushaf-img-wrap');
    if (img) {
      img.style.transform = `translate3d(${qrPanX}px, ${qrPanY}px, 0) scale(${qrZoom})`;
    }
    if (wrap) {
      wrap.style.touchAction = qrZoom > 1.02 ? 'none' : 'pan-y';
      wrap.style.cursor = qrZoom > 1.02 ? 'grab' : 'default';
    }
    const lbl = document.getElementById('qr-zoom-lbl');
    if (lbl) lbl.textContent = Math.round(qrZoom * 100) + '%';
    const outBtn = document.getElementById('qr-zoom-out');
    const inBtn = document.getElementById('qr-zoom-in');
    if (outBtn) outBtn.disabled = qrZoom <= 1.01;
    if (inBtn) inBtn.disabled = qrZoom >= 3.49;
  }

  function resetQrZoom() {
    qrZoom = 1;
    qrPanX = 0;
    qrPanY = 0;
    applyQrZoom();
  }

  function bindSwipeHandlers() {
    const wrap = document.getElementById('qr-mushaf-img-wrap');
    if (!wrap || wrap.dataset.swipeBound === '1') return;
    wrap.dataset.swipeBound = '1';

    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    let wasPinching = false;
    let panDragStartX = 0;
    let panDragStartY = 0;
    let panOriginX = 0;
    let panOriginY = 0;
    let isTouchPanning = false;
    let isMousePanning = false;
    let lastTapTime = 0;

    const dist2 = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    wrap.addEventListener('touchstart', function (e) {
      if (!e.touches) return;
      if (e.touches.length === 2) {
        pinchStartDist = dist2(e.touches[0], e.touches[1]);
        pinchStartZoom = qrZoom;
        wasPinching = true;
        touchStartX = null;
        touchStartY = null;
        isTouchPanning = false;
        return;
      }
      if (e.touches.length !== 1) return;

      const now = Date.now();
      if (now - lastTapTime < 280) {
        if (qrZoom > 1.1) {
          resetQrZoom();
        } else {
          qrZoom = 2;
          qrPanX = 0;
          qrPanY = 0;
          applyQrZoom();
        }
        lastTapTime = 0;
        touchStartX = null;
        touchStartY = null;
        return;
      }
      lastTapTime = now;

      if (qrZoom > 1.02) {
        isTouchPanning = true;
        panDragStartX = e.touches[0].clientX;
        panDragStartY = e.touches[0].clientY;
        panOriginX = qrPanX;
        panOriginY = qrPanY;
        touchStartX = null;
        touchStartY = null;
      } else {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    wrap.addEventListener('touchmove', function (e) {
      if (!e.touches) return;
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const curDist = dist2(e.touches[0], e.touches[1]);
        qrZoom = Math.max(1, Math.min(3.5, pinchStartZoom * (curDist / pinchStartDist)));
        applyQrZoom();
      } else if (e.touches.length === 1 && isTouchPanning && qrZoom > 1.02) {
        e.preventDefault();
        qrPanX = panOriginX + (e.touches[0].clientX - panDragStartX);
        qrPanY = panOriginY + (e.touches[0].clientY - panDragStartY);
        applyQrZoom();
      }
    }, { passive: false });

    wrap.addEventListener('touchend', function (e) {
      if (!e.touches || e.touches.length === 0) {
        if (!wasPinching && !isTouchPanning && qrZoom <= 1.02 && touchStartX !== null && e.changedTouches && e.changedTouches.length) {
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) >= 48 && Math.abs(dx) >= Math.abs(dy) * 1.2) {
            if (dx > 0 && currentPage < getTotalPages()) {
              QuranModule.turnPage(currentPage + 1);
            } else if (dx < 0 && currentPage > 1) {
              QuranModule.turnPage(currentPage - 1);
            }
          }
        }
        touchStartX = null;
        touchStartY = null;
        pinchStartDist = 0;
        isTouchPanning = false;
        wasPinching = false;
      }
    }, { passive: true });

    // Laptop / Desktop mouse wheel, double-click & drag zoom
    wrap.addEventListener('wheel', function (e) {
      if (!e.ctrlKey && qrZoom <= 1.01 && Math.abs(e.deltaY) < 40) return;
      if (e.ctrlKey || qrZoom > 1.01) {
        e.preventDefault();
        QuranModule.zoomBy(e.deltaY < 0 ? 0.25 : -0.25);
      }
    }, { passive: false });

    wrap.addEventListener('dblclick', function () {
      if (qrZoom > 1.1) resetQrZoom();
      else {
        qrZoom = 2;
        qrPanX = 0;
        qrPanY = 0;
        applyQrZoom();
      }
    });

    wrap.addEventListener('mousedown', function (e) {
      if (qrZoom <= 1.02) return;
      isMousePanning = true;
      panDragStartX = e.clientX;
      panDragStartY = e.clientY;
      panOriginX = qrPanX;
      panOriginY = qrPanY;
      wrap.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', function (e) {
      if (!isMousePanning || qrZoom <= 1.02) return;
      qrPanX = panOriginX + (e.clientX - panDragStartX);
      qrPanY = panOriginY + (e.clientY - panDragStartY);
      applyQrZoom();
    });

    window.addEventListener('mouseup', function () {
      if (!isMousePanning) return;
      isMousePanning = false;
      if (wrap) wrap.style.cursor = qrZoom > 1.02 ? 'grab' : 'default';
    });
  }

  const QuranModule = {
    enterFromBanner() { this.open(); },

    open() {
      clearSplashTimer();
      ensureQuranScreen();
      hideAllScreens();
      document.getElementById('quran-screen').classList.remove('hidden');
      viewStack = [];
      currentView = 'editions';
      pushHistoryStep('editions');
      this.render();
      window.scrollTo({ top: 0, behavior: 'auto' });
    },

    close() {
      clearSplashTimer();
      viewStack = [];
      const scr = document.getElementById('quran-screen');
      if (scr) scr.classList.add('hidden');
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
      mountHomeQuranCard();
    },

    /* ہر کلک پر صرف ایک قدم پیچھے جانا */
    goBack() {
      clearSplashTimer();
      isFlipping = false;
      qrZoom = 1;
      qrPanX = 0;
      qrPanY = 0;
      if (viewStack.length > 0) {
        currentView = viewStack.pop(); const _sy = viewScrollMap[currentView] || 0; this.render(); window.scrollTo(0, _sy); requestAnimationFrame(() => window.scrollTo(0, _sy));
      } else {
        this.close();
      }
    },

    selectEdition(ed) {
      currentEdition = ed === 'riyaz' ? 'riyaz' : 'mushaf';
      if (currentView !== 'splash') {
        viewStack.push('editions');
      }
      currentView = 'splash';
      pushHistoryStep('splash');
      this.render();
      clearSplashTimer();
      splashTimer = setTimeout(() => {
        if (currentView === 'splash') {
          this.goToMenu();
        }
      }, 2800);
    },

    goToMenu() {
      clearSplashTimer();
      if (currentView !== 'splash' && currentView !== 'menu') {
        viewStack.push(currentView);
      }
      currentView = 'menu';
      listFilter = '';
      pushHistoryStep('menu');
      this.render();
      window.scrollTo({ top: 0, behavior: 'auto' });
    },

    openView(v) {
      clearSplashTimer();
      if (currentView && currentView !== v && currentView !== 'splash') {
        viewStack.push(currentView);
      }
      viewScrollMap[v] = 0; currentView = v;
      listFilter = '';
      pushHistoryStep(v);
      this.render();
      window.scrollTo({ top: 0, behavior: 'auto' });
    },

    resumeReading() {
      const st = getEdState(currentEdition);
      this.openPage(st.lastPage || 1);
    },

    openPage(pageNum) {
      clearSplashTimer();
      const p = Math.max(1, Math.min(getTotalPages(), parseInt(pageNum, 10) || 1));
      if (currentView === 'reader') {
        this.turnPage(p);
        return;
      }
      if (currentView && currentView !== 'splash') { viewScrollMap[currentView] = window.scrollY || document.documentElement.scrollTop || 0;
        viewStack.push(currentView);
      }
      currentPage = p;
      qrZoom = 1;
      qrPanX = 0;
      qrPanY = 0;
      saveLastPage(p);
      currentView = 'reader';
      pushHistoryStep('reader');
      this.render();
      preloadNearbyPages(currentEdition, p);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },

    /* بغیر ہلے اصلی کتاب کی طرح صفحہ پلٹنا */
    turnPage(targetNum) {
      if (isFlipping) return;
      const p = Math.max(1, Math.min(getTotalPages(), parseInt(targetNum, 10) || 1));
      if (p === currentPage) return;

      const wrap = document.getElementById('qr-mushaf-img-wrap');
      const baseImg = document.getElementById('qr-mushaf-img');
      if (!wrap || !baseImg) {
        currentPage = p;
        saveLastPage(p);
        this.render();
        return;
      }

      isFlipping = true;
      resetQrZoom();
      const folder = currentEdition === 'riyaz' ? 'riyaz' : 'mushaf';
      const direction = p > currentPage ? 'forward' : 'backward';
      const oldSrc = baseImg.getAttribute('src') || getPageImagePath(currentEdition, currentPage);
      let newSrc = getPageImagePath(currentEdition, p);

      const lockedHeight = wrap.offsetHeight;
      if (lockedHeight > 200) wrap.style.minHeight = lockedHeight + 'px';

      const updateReaderMeta = () => {
        const t = L();
        const surah = getSurahForPage(p);
        const para = getParaForPage(p);
        const isMarked = (getEdState(currentEdition).bookmarks || []).includes(p);

        const subEl = document.getElementById('qr-reader-sub');
        const bmBtn = document.getElementById('qr-bm-btn');
        const metaSurah = document.getElementById('qr-meta-surah');
        const metaPage = document.getElementById('qr-meta-page');
        const metaPara = document.getElementById('qr-meta-para');
        const dockPage = document.getElementById('qr-dock-page');
        const prevBtn = document.getElementById('qr-prev-btn');
        const nextBtn = document.getElementById('qr-next-btn');

        if (subEl) subEl.textContent = `${t.surahWord} ${surah[1]} • ${t.paraWord} ${para[0]}`;
        if (bmBtn) bmBtn.textContent = isMarked ? '★' : '☆';
        if (metaSurah) metaSurah.textContent = `${t.surahWord} ${surah[1]}`;
        if (metaPage) metaPage.textContent = `${t.pageWord} ${p} / ${getTotalPages()}`;
        if (metaPara) metaPara.textContent = `${t.paraWord} ${para[0]} (${para[1]})`;
        if (dockPage) dockPage.textContent = `${t.pageWord} ${p}`;
        if (prevBtn) prevBtn.disabled = p <= 1;
        if (nextBtn) nextBtn.disabled = p >= getTotalPages();
      };

      const startFlip = () => {
        currentPage = p;
        saveLastPage(p);
        updateReaderMeta();

        const missingBox = document.getElementById('qr-missing-msg');
        if (missingBox) missingBox.style.display = 'none';
        baseImg.dataset.fallbackTried = '0';
        baseImg.style.display = 'block';

        const oldLeaf = wrap.querySelector('.qr-flip-leaf');
        if (oldLeaf) oldLeaf.remove();

        const leaf = document.createElement('div');
        leaf.className = 'qr-flip-leaf ' + direction;

        if (direction === 'forward') {
          baseImg.src = newSrc;
          baseImg.alt = 'Page ' + p;
          leaf.innerHTML = `<img src="${oldSrc}" alt="" /><div class="qr-flip-shadow"></div>`;
          wrap.appendChild(leaf);
        } else {
          leaf.innerHTML = `<img src="${newSrc}" alt="" /><div class="qr-flip-shadow"></div>`;
          wrap.appendChild(leaf);
        }

        setTimeout(() => {
          if (direction === 'backward') {
            baseImg.src = newSrc;
            baseImg.alt = 'Page ' + p;
          }
          leaf.remove();
          wrap.style.minHeight = '';
          isFlipping = false;
          preloadNearbyPages(currentEdition, p);
        }, 450);
      };

      const pre = new Image();
      let done = false;
      const runOnce = () => {
        if (done) return;
        done = true;
        startFlip();
      };
      pre.onload = () => {
        if (!editionExt[folder]) editionExt[folder] = newSrc.endsWith('.jpg') ? '.jpg' : '.webp';
        runOnce();
      };
      pre.onerror = () => {
        if (!editionExt[folder] && newSrc.endsWith('.webp')) {
          newSrc = getPageImagePath(currentEdition, p, '.jpg');
          pre.onerror = runOnce;
          pre.src = newSrc;
        } else {
          runOnce();
        }
      };
      pre.src = newSrc;
      setTimeout(runOnce, 220);
    },

    zoomBy(delta) {
      qrZoom = Math.max(1, Math.min(3.5, Number((qrZoom + delta).toFixed(2))));
      if (qrZoom <= 1.01) {
        qrZoom = 1;
        qrPanX = 0;
        qrPanY = 0;
      }
      applyQrZoom();
    },

    zoomReset() {
      resetQrZoom();
    },

    handleImgLoad(imgEl, ed) {
      const folder = ed === 'riyaz' ? 'riyaz' : 'mushaf';
      const s = (imgEl && (imgEl.currentSrc || imgEl.getAttribute('src') || '')) || '';
      if (!editionExt[folder]) {
        editionExt[folder] = s.toLowerCase().includes('.jpg') ? '.jpg' : '.webp';
        preloadNearbyPages(ed, currentPage);
      }
    },

    handleImgError(imgEl, ed, pageNum) {
      if (!imgEl) return;
      const folder = ed === 'riyaz' ? 'riyaz' : 'mushaf';
      const curSrc = imgEl.getAttribute('src') || '';
      if (imgEl.dataset.fallbackTried !== '1') {
        imgEl.dataset.fallbackTried = '1';
        const altExt = curSrc.toLowerCase().endsWith('.webp') ? '.jpg' : '.webp';
        editionExt[folder] = altExt;
        imgEl.src = getPageImagePath(ed, pageNum, altExt);
        return;
      }
      imgEl.style.display = 'none';
      const msg = document.getElementById('qr-missing-msg');
      if (msg) msg.style.display = 'flex';
    },

    openSurahAyat() {
      const sSel = document.getElementById('qr-surah-sel');
      const aInp = document.getElementById('qr-ayat-inp');
      if (!sSel) return;
      const sNum = Number(sSel.value) || 1;
      const surah = getSurahsData().find(s => s[0] === sNum) || getSurahsData()[0];
      const nextSurah = getSurahsData().find(s => s[0] === sNum + 1);
      const startPage = surah[4];
      const endPage = nextSurah ? Math.max(startPage, nextSurah[4] - 1) : getTotalPages();
      const totalAyat = surah[3];
      const ayat = Math.max(1, Math.min(totalAyat, Number(aInp ? aInp.value : 1) || 1));
      const span = endPage - startPage;
      const targetPage = startPage + Math.floor(((ayat - 1) / Math.max(1, totalAyat)) * span);
      this.openPage(targetPage);
    },

    jumpByPageInput() {
      const inp = document.getElementById('qr-page-inp');
      if (!inp) return;
      this.openPage(inp.value);
    },

    toggleCurrentBookmark() {
      toggleBookmark(currentPage);
      const bmBtn = document.getElementById('qr-bm-btn');
      if (bmBtn) {
        const isMarked = (getEdState(currentEdition).bookmarks || []).includes(currentPage);
        bmBtn.textContent = isMarked ? '★' : '☆';
      } else {
        this.render();
      }
    },

    filterList(val) {
      listFilter = String(val || '').trim();
      const listEl = document.getElementById('qr-idx-list-body');
      if (!listEl) {
        this.render();
        return;
      }
      const t = L();
      const q = listFilter.toLowerCase();
      if (currentView === 'paraList') {
        listEl.innerHTML = getParasData().filter(p =>
          !q || String(p[0]).includes(q) || p[1].includes(q) || p[2].toLowerCase().includes(q)
        ).map(p => `
          <div class="qr-idx-row" onclick="QuranModule.openPage(${p[3]})">
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="qr-num-badge">${p[0]}</div>
              <div>
                <div style="font-size:15px; font-weight:700;">${p[1]}</div>
                <div style="font-size:11.5px; color:#5D7368;">${t.paraWord} ${p[0]} — ${p[2]}</div>
              </div>
            </div>
            <span class="qr-page-tag">${t.pageWord} ${p[3]}</span>
          </div>
        `).join('');
      } else if (currentView === 'surahList') {
        listEl.innerHTML = getSurahsData().filter(s =>
          !q || String(s[0]).includes(q) || s[1].includes(q) || s[2].toLowerCase().includes(q)
        ).map(s => `
          <div class="qr-idx-row" onclick="QuranModule.openPage(${s[4]})">
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="qr-num-badge">${s[0]}</div>
              <div>
                <div style="font-size:15px; font-weight:700;">${t.surahWord} ${s[1]}</div>
                <div style="font-size:11.5px; color:#5D7368;">${s[2]} • ${s[3]} ${t.ayatCountWord}</div>
              </div>
            </div>
            <span class="qr-page-tag">${t.pageWord} ${s[4]}</span>
          </div>
        `).join('');
      }
    },

    render() {
      const scr = ensureQuranScreen(); scr.style.background = (currentView === 'editions' || currentView === 'splash' || currentView === 'menu') ? '#0D4B2E' : '#F6F4EE';
      const t = L();
      const lang = getLang();
      const edTitle = currentEdition === 'riyaz' ? t.edRiyazTitle : t.edMushafTitle;

      if (currentView === 'editions') {
        scr.innerHTML = `
          <div class="qr-royal-bg">
            <div class="qr-royal-frame"></div>
            <div>
              <div class="qr-top-bar">
                <button type="button" class="qr-glass-btn" onclick="QuranModule.goBack()">${t.back}</button>
                <span style="font-size:16px; font-weight:800; color:#F5DF9D;">${t.homeCardTitle}</span>
                <span style="width:54px;"></span>
              </div>
              <div class="qr-top-bismillah arabic-font">${t.bismillah}</div>
            </div>

            <div class="qr-editions-wrap">
              <div style="text-align:center; margin-bottom:6px;">
                <div style="font-size:18px; font-weight:800; color:#FFFFFF;">${t.chooseEditionTitle}</div>
                <div style="font-size:12.5px; color:rgba(255,255,255,0.82); margin-top:4px;">${t.chooseEditionSub}</div>
              </div>

              <div class="qr-book-card" onclick="QuranModule.selectEdition('mushaf')">
                <div class="qr-book-cover">
                  <span style="font-size:15px; font-weight:800; text-align:center; line-height:1.4;">القرآن<br>الكريم</span>
                </div>
                <div style="flex:1;">
                  <div style="font-size:17px; font-weight:800; color:#FDF3D0;">${t.edMushafTitle}</div>
                  <div style="font-size:12.5px; color:rgba(255,255,255,0.86); margin-top:4px;">${t.edMushafSub}</div>
                </div>
              </div>

              <div class="qr-book-card" onclick="QuranModule.selectEdition('riyaz')">
                <div class="qr-book-cover riyaz">
                  <span style="font-size:15px; font-weight:800; text-align:center; line-height:1.4;">رياض<br>القرآن</span>
                </div>
                <div style="flex:1;">
                  <div style="font-size:17px; font-weight:800; color:#FDF3D0;">${t.edRiyazTitle}</div>
                  <div style="font-size:12.5px; color:rgba(255,255,255,0.86); margin-top:4px;">${t.edRiyazSub}</div>
                </div>
              </div>
            </div>

            <div></div>
          </div>
        `;
        return;
      }

      if (currentView === 'splash') {
        scr.innerHTML = `
          <div class="qr-royal-bg" onclick="QuranModule.goToMenu()">
            <div class="qr-royal-frame"></div>
            <div>
              <div class="qr-top-bar">
                <button type="button" class="qr-glass-btn" onclick="event.stopPropagation(); QuranModule.goBack();">${t.back}</button>
                <button type="button" class="qr-glass-btn" onclick="event.stopPropagation(); QuranModule.goToMenu();">${t.skipNow}</button>
              </div>
              <div class="qr-top-bismillah arabic-font">${t.bismillah}</div>
            </div>

            <div class="qr-splash-center">
              <div class="qr-mushaf-emblem">
                <div style="font-size:22px; font-weight:800; line-height:1.5;">${esc(edTitle)}</div>
              </div>
              <div class="qr-splash-title">${esc(edTitle)}</div>
              <div style="font-size:12px; color:rgba(255,255,255,0.75);">${t.autoOpening}</div>
            </div>

            <div></div>
          </div>
        `;
        return;
      }

      if (currentView === 'menu') {
        const st = getEdState(currentEdition);
        const lastSurah = getSurahForPage(st.lastPage || 1);
        const resumeSub = st.lastPage
          ? `${t.resumeSubPrefix} ${st.lastPage} (${lang === 'en' ? lastSurah[2] : lastSurah[1]})`
          : t.noResumeSub;

        scr.innerHTML = `
          <div class="qr-royal-bg">
            <div class="qr-royal-frame"></div>
            <div class="qr-top-bar">
              <button type="button" class="qr-glass-btn" onclick="QuranModule.goBack()">${t.back}</button>
              <span style="font-size:17px; font-weight:800; color:#F5DF9D;">${esc(edTitle)}</span>
              <span style="width:54px;"></span>
            </div>

            <div class="qr-menu-list">
              <button type="button" class="qr-gold-btn" onclick="QuranModule.resumeReading()">
                ${t.menuResume}
                <small>${esc(resumeSub)}</small>
              </button>
              <button type="button" class="qr-gold-btn" onclick="QuranModule.openView('paraList')">${t.menuPara}</button>
              <button type="button" class="qr-gold-btn" onclick="QuranModule.openView('surahList')">${t.menuSurah}</button>
              <button type="button" class="qr-gold-btn" onclick="QuranModule.openView('pageJump')">${t.menuPage}</button>
              <button type="button" class="qr-gold-btn" onclick="QuranModule.openView('bookmarks')">${t.menuBookmarks}</button>
            </div>

            <div></div>
          </div>
        `;
        return;
      }

      if (currentView === 'paraList') {
        const q = listFilter.toLowerCase();
        const rows = getParasData().filter(p =>
          !q || String(p[0]).includes(q) || p[1].includes(q) || p[2].toLowerCase().includes(q)
        ).map(p => `
          <div class="qr-idx-row" onclick="QuranModule.openPage(${p[3]})">
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="qr-num-badge">${p[0]}</div>
              <div>
                <div style="font-size:15px; font-weight:700;">${p[1]}</div>
                <div style="font-size:11.5px; color:#5D7368;">${t.paraWord} ${p[0]} — ${p[2]}</div>
              </div>
            </div>
            <span class="qr-page-tag">${t.pageWord} ${p[3]}</span>
          </div>
        `).join('');

        scr.innerHTML = `
          <div class="qr-sub-header">
            <div class="qr-top-bar">
              <button type="button" class="qr-glass-btn" onclick="QuranModule.goBack()">${t.back}</button>
              <span style="font-size:16px; font-weight:800;">${t.menuPara}</span>
              <span style="width:54px;"></span>
            </div>
            <input type="text" class="qr-search-inp" value="${esc(listFilter)}" placeholder="${esc(t.searchPlaceholder)}" oninput="QuranModule.filterList(this.value)" />
          </div>
          <div id="qr-idx-list-body" class="qr-idx-list">${rows}</div>
        `;
        return;
      }

      if (currentView === 'surahList') {
        const q = listFilter.toLowerCase();
        const rows = getSurahsData().filter(s =>
          !q || String(s[0]).includes(q) || s[1].includes(q) || s[2].toLowerCase().includes(q)
        ).map(s => `
          <div class="qr-idx-row" onclick="QuranModule.openPage(${s[4]})">
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="qr-num-badge">${s[0]}</div>
              <div>
                <div style="font-size:15px; font-weight:700;">${t.surahWord} ${s[1]}</div>
                <div style="font-size:11.5px; color:#5D7368;">${s[2]} • ${s[3]} ${t.ayatCountWord}</div>
              </div>
            </div>
            <span class="qr-page-tag">${t.pageWord} ${s[4]}</span>
          </div>
        `).join('');

        scr.innerHTML = `
          <div class="qr-sub-header">
            <div class="qr-top-bar">
              <button type="button" class="qr-glass-btn" onclick="QuranModule.goBack()">${t.back}</button>
              <span style="font-size:16px; font-weight:800;">${t.menuSurah}</span>
              <span style="width:54px;"></span>
            </div>
            <input type="text" class="qr-search-inp" value="${esc(listFilter)}" placeholder="${esc(t.searchPlaceholder)}" oninput="QuranModule.filterList(this.value)" />
          </div>
          <div id="qr-idx-list-body" class="qr-idx-list">${rows}</div>
        `;
        return;
      }

      if (currentView === 'ayatJump') {
        const opts = getSurahsData().map(s =>
          `<option value="${s[0]}">${s[0]}. ${s[1]} (${s[3]} ${t.ayatCountWord})</option>`
        ).join('');

        scr.innerHTML = `
          <div class="qr-sub-header">
            <div class="qr-top-bar">
              <button type="button" class="qr-glass-btn" onclick="QuranModule.goBack()">${t.back}</button>
              <span style="font-size:16px; font-weight:800;">${t.menuAyat}</span>
              <span style="width:54px;"></span>
            </div>
          </div>
          <div class="qr-view-animate" style="padding:18px 16px; display:flex; flex-direction:column; gap:12px;">
            <div style="background:#FFFFFF; border:1px solid #DFEAE3; border-radius:18px; padding:16px; display:flex; flex-direction:column; gap:12px;">
              <div style="font-size:15px; font-weight:800; color:#0F5132;">${t.ayatJumpTitle}</div>
              <div>
                <label style="display:block; font-size:12.5px; font-weight:700; margin-bottom:5px;">${t.selectSurahLbl}</label>
                <select id="qr-surah-sel" style="width:100%; padding:10px; border-radius:12px; border:1.5px solid #C8D9CF; font-family:inherit; font-size:14px;">${opts}</select>
              </div>
              <div>
                <label style="display:block; font-size:12.5px; font-weight:700; margin-bottom:5px;">${t.enterAyatLbl}</label>
                <input id="qr-ayat-inp" type="number" min="1" value="1" style="width:100%; padding:10px; border-radius:12px; border:1.5px solid #C8D9CF; font-family:inherit; font-size:15px; box-sizing:border-box;" />
              </div>
              <button type="button" class="btn-primary" onclick="QuranModule.openSurahAyat()">${t.openAyatBtn}</button>
            </div>
          </div>
        `;
        return;
      }

      if (currentView === 'pageJump') {
        scr.innerHTML = `
          <div class="qr-sub-header">
            <div class="qr-top-bar">
              <button type="button" class="qr-glass-btn" onclick="QuranModule.goBack()">${t.back}</button>
              <span style="font-size:16px; font-weight:800;">${t.menuPage}</span>
              <span style="width:54px;"></span>
            </div>
          </div>
          <div class="qr-view-animate" style="padding:18px 16px;">
            <div style="background:#FFFFFF; border:1px solid #DFEAE3; border-radius:18px; padding:16px; display:flex; flex-direction:column; gap:12px;">
              <div style="font-size:15px; font-weight:800; color:#0F5132;">${t.goToPageTitle.replace(/610|\u06F6\u06F1\u06F0|\u0666\u0661\u0660/g, getTotalPages())}</div>
              <input id="qr-page-inp" type="number" min="1" max="${getTotalPages()}" value="${currentPage}" style="width:100%; padding:11px; border-radius:12px; border:1.5px solid #C8D9CF; font-family:inherit; font-size:16px; text-align:center; box-sizing:border-box;" />
              <button type="button" class="btn-primary" onclick="QuranModule.jumpByPageInput()">${t.goBtn}</button>
            </div>
          </div>
        `;
        return;
      }

      if (currentView === 'bookmarks') {
        const bList = getEdState(currentEdition).bookmarks || [];
        const rows = bList.map(p => {
          const s = getSurahForPage(p);
          const pr = getParaForPage(p);
          return `
            <div class="qr-idx-row" onclick="QuranModule.openPage(${p})">
              <div>
                <div style="font-size:15px; font-weight:700;">${t.pageWord} ${p} — ${t.surahWord} ${s[1]}</div>
                <div style="font-size:11.5px; color:#5D7368;">${t.paraWord} ${pr[0]} (${pr[1]})</div>
              </div>
              <span class="qr-page-tag">${t.pageWord} ${p}</span>
            </div>
          `;
        }).join('');

        scr.innerHTML = `
          <div class="qr-sub-header">
            <div class="qr-top-bar">
              <button type="button" class="qr-glass-btn" onclick="QuranModule.goBack()">${t.back}</button>
              <span style="font-size:16px; font-weight:800;">${t.menuBookmarks}</span>
              <span style="width:54px;"></span>
            </div>
          </div>
          <div class="qr-idx-list">${rows || `<div style="text-align:center; color:#64776D; padding:30px 10px;">${t.noBookmarks}</div>`}</div>
        `;
        return;
      }

      const surah = getSurahForPage(currentPage);
      const para = getParaForPage(currentPage);
      const isMarked = (getEdState(currentEdition).bookmarks || []).includes(currentPage);
      const imgPath = getPageImagePath(currentEdition, currentPage);

      scr.innerHTML = `
        <div class="qr-reader-top">
          <div class="qr-reader-top-row">
            <button type="button" class="qr-glass-btn" onclick="QuranModule.goBack()">${t.back}</button>
            <div style="text-align:center;">
              <div style="font-size:14.5px; font-weight:800;">${esc(edTitle)}</div>
              <div id="qr-reader-sub" style="font-size:11px; opacity:0.86;">${t.surahWord} ${surah[1]} • ${t.paraWord} ${para[0]}</div>
            </div>
            <button type="button" id="qr-bm-btn" class="qr-glass-btn" onclick="QuranModule.toggleCurrentBookmark()">${isMarked ? '★' : '☆'}</button>
          </div>
          <div class="qr-zoom-bar">
            <button type="button" id="qr-zoom-out" class="qr-zoom-btn" onclick="QuranModule.zoomBy(-0.25)" title="چھوٹا کریں">−</button>
            <button type="button" id="qr-zoom-lbl" class="qr-zoom-btn qr-zoom-lbl" onclick="QuranModule.zoomReset()" title="اصل سائز">100%</button>
            <button type="button" id="qr-zoom-in" class="qr-zoom-btn" onclick="QuranModule.zoomBy(0.25)" title="بڑا کریں">+</button>
          </div>
        </div>

        <div class="qr-mushaf-frame qr-view-animate" oncontextmenu="return false">
          <div class="qr-mushaf-meta">
            <span id="qr-meta-surah">${t.surahWord} ${surah[1]}</span>
            <span id="qr-meta-page">${t.pageWord} ${currentPage} / ${getTotalPages()}</span>
            <span id="qr-meta-para">${t.paraWord} ${para[0]} (${para[1]})</span>
          </div>

          <div id="qr-mushaf-img-wrap" class="qr-mushaf-img-wrap" oncontextmenu="return false">
            <img id="qr-mushaf-img" class="qr-mushaf-img" src="${imgPath}" alt="Page ${currentPage}" draggable="false" oncontextmenu="return false"
              onload="QuranModule.handleImgLoad(this, '${currentEdition}')"
              onerror="QuranModule.handleImgError(this, '${currentEdition}', QuranModule.getCurrentPage())" />
            <div id="qr-missing-msg" class="qr-missing-box" style="display:none;">
              <div style="font-size:28px;">📖</div>
              <div style="font-size:15px; font-weight:800; color:#0F5132;">${t.missingImgTitle}</div>
              <div style="font-size:12.5px; color:#5A7065;">${t.missingImgHint}</div>
              <div class="qr-missing-code">${imgPath}</div>
            </div>
          </div>
        </div>

        <div class="qr-reader-dock">
          <button type="button" id="qr-prev-btn" class="qr-nav-btn" ${currentPage <= 1 ? 'disabled' : ''} onclick="QuranModule.turnPage(QuranModule.getCurrentPage() - 1)">${t.nextPage}</button>
          <span id="qr-dock-page" style="font-size:13px; font-weight:800; color:#0F5132;">${t.pageWord} ${currentPage}</span>
          <button type="button" id="qr-next-btn" class="qr-nav-btn" ${currentPage >= getTotalPages() ? 'disabled' : ''} onclick="QuranModule.turnPage(QuranModule.getCurrentPage() + 1)">${t.prevPage}</button>
        </div>
      `;

      bindSwipeHandlers();
      applyQrZoom();
    },

    getCurrentPage() {
      return currentPage;
    }
  };

  /* موبائل یا براؤزر کے Back بٹن پر بھی صرف ایک قدم پیچھے آنا */
  window.addEventListener('popstate', function () {
    const scr = document.getElementById('quran-screen');
    if (scr && !scr.classList.contains('hidden')) {
      QuranModule.goBack();
    }
  });

  window.QuranModule = QuranModule;
  mountHomeQuranCard();

  const homeObsTarget = document.getElementById('home-screen');
  if (homeObsTarget) {
    new MutationObserver(() => {
      if (!homeObsTarget.classList.contains('hidden')) mountHomeQuranCard();
    }).observe(homeObsTarget, { attributes: true, attributeFilter: ['class'] });
  }
})();