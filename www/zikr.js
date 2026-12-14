 (function () {
  const KEY_MASTER_WAZAIF = 'muhasaba_master_wazaif_v2';
  const KEY_WAZAIF_COUNTS = 'muhasaba_wazaif_daily_counts_v2';
  const KEY_WAZAIF_REPORTS = 'muhasaba_wazaif_reports_sync_v1';
  const KEY_ZIKR_FAZEELAT = 'muhasaba_zikr_fazeelat_v1';

  const KEY_READ_FONT_SIZE = 'muhasaba_zikr_read_font_size_v2';
  const KEY_AR_FONT = 'muhasaba_zikr_ar_font_v1';
  const KEY_UR_FONT = 'muhasaba_zikr_ur_font_v1';
  const KEY_SCROLL_POS = 'muhasaba_zikr_scroll_pos_v1';
  const KEY_HIZB_PAGES = 'muhasaba_hizb_last_page_v1';
  const KEY_HIZB_REMOVED = 'muhasaba_hizb_removed_v1';

  const HIZB_DAYS = [
    { key: 'sat', jsDay: 6, label: 'ہفتہ', manzil: 'پہلی منزل (السبت)', defaultPages: 54 },
    { key: 'sun', jsDay: 0, label: 'اتوار', manzil: 'دوسری منزل (الأحد)', defaultPages: 25 },
    { key: 'mon', jsDay: 1, label: 'پیر', manzil: 'تیسری منزل (الإثنين)', defaultPages: 29 },
    { key: 'tue', jsDay: 2, label: 'منگل', manzil: 'چوتھی منزل (الثلاثاء)', defaultPages: 32 },
    { key: 'wed', jsDay: 3, label: 'بدھ', manzil: 'پانچویں منزل (الأربعاء)', defaultPages: 32 },
    { key: 'thu', jsDay: 4, label: 'جمعرات', manzil: 'چھٹی منزل (الخميس)', defaultPages: 33 },
    { key: 'fri', jsDay: 5, label: 'جمعہ', manzil: 'ساتویں منزل (الجمعة)', defaultPages: 75 }
  ];

  const DEFAULT_HIZB_ITEM = {
    id: 'wz_hizb_azam',
    title: 'حزب الاعظم',
    mode: 'hizb',
    colorId: 'emerald',
    iconId: 'book',
    target: 1
  };

  const KEY_ZAAD_REMOVED = 'muhasaba_zaad_removed_v1';
  const DEFAULT_ZAAD_ITEM = {
    id: 'wz_zaad_momin',
    title: 'زادِ مومن',
    mode: 'zaad',
    colorId: 'navy',
    iconId: 'book',
    target: 1
  };

  const DEFAULT_FAZEELAT = {
    title: 'فضیلتِ ذکر و وظائف',
    body: 'أَلَا بِذِكْرِ اللّٰهِ تَطْمَئِنُّ الْقُلُوْبُ — خبردار! اللہ کے ذکر ہی سے دلوں کو اطمینان نصیب ہوتا ہے۔ روزانہ صبح و شام کے مسنون اذکار اور دعاؤں کی پابندی روح کی تازگی اور ہر آفت سے حفاظت کا مضبوط قلعہ ہے۔'
  };

  const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const toUr = v => String(v).replace(/\d/g, d => URDU_DIGITS[Number(d)]);

  if (!document.getElementById('zikr-clean-fonts-link')) {
    const link = document.createElement('link');
    link.id = 'zikr-clean-fonts-link';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Gulzar&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Naskh+Arabic:wght@400;600;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Scheherazade+New:wght@400;700&display=swap';
    document.head.appendChild(link);
  }

  const ARABIC_FONTS = [
    { id: 'naskh', label: 'نوٹو نسخ', family: "'Noto Naskh Arabic', serif" },
    { id: 'scheherazade', label: 'شہرزاد', family: "'Scheherazade New', serif" },
    { id: 'amiri', label: 'امیری', family: "'Amiri', serif" }
  ];

  const URDU_FONTS = [
    { id: 'nastaliq', label: 'نوٹو نستعلیق', family: "'Noto Nastaliq Urdu', 'IBM Plex Sans Arabic', sans-serif" },
    { id: 'ibm', label: 'سادہ خط', family: "'IBM Plex Sans Arabic', sans-serif" },
    { id: 'gulzar', label: 'گلزار', family: "'Gulzar', 'Noto Nastaliq Urdu', serif" }
  ];

  const COLOR_THEMES = [
    { id: 'emerald', name: 'زمرد سبز', soft: '#E2F4EA', accent: '#0F5132' },
    { id: 'blue', name: 'آسمانی نیلا', soft: '#E4F0FF', accent: '#1D4ED8' },
    { id: 'teal', name: 'فیروزی', soft: '#E0F5F3', accent: '#0F766E' },
    { id: 'amber', name: 'سنہری زرد', soft: '#FEF4DC', accent: '#B45309' },
    { id: 'purple', name: 'جامنی', soft: '#EFE9FF', accent: '#6D28D9' },
    { id: 'rose', name: 'گلابی', soft: '#FCE7F0', accent: '#BE185D' },
    { id: 'navy', name: 'گہرا نیلا', soft: '#E6EBF5', accent: '#1E3A8A' }
  ];

  const ICON_OPTIONS = [
    {
      id: 'sun',
      label: 'صبح و شام',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
    },
    {
      id: 'shield',
      label: 'حفاظت',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>'
    },
    {
      id: 'book',
      label: 'سورت / تلاوت',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6.5A2.5 2.5 0 014.5 4H12v16H4.5A2.5 2.5 0 012 17.5v-11z"/><path d="M22 6.5A2.5 2.5 0 0019.5 4H12v16h7.5a2.5 2.5 0 002.5-2.5v-11z"/></svg>'
    },
    {
      id: 'tasbih',
      label: 'تسبیح',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><path d="M12 19v3M10 21h4"/></svg>'
    },
    {
      id: 'dua',
      label: 'دعا',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.6L19 9.2l-3.8 3.3 1.1 4.9L12 14.8l-4.3 2.6 1.1-4.9L5 9.2l5.1-1.6L12 3z"/></svg>'
    },
    {
      id: 'moon',
      label: 'رات و نیند',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>'
    },
    {
      id: 'heart',
      label: 'ذکرِ قلبی',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>'
    },
    {
      id: 'mosque',
      label: 'مسجد',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M6 20v-7a6 6 0 0112 0v7"/><path d="M12 3v4"/></svg>'
    }
  ];

  const DEFAULT_MASTER_ITEMS = [
    {
      id: 'wz_subh_sham',
      title: 'صبح و شام کے اذکار',
      mode: 'cards',
      colorId: 'emerald',
      iconId: 'sun',
      bars: [
        {
          id: 'bar_subh',
          name: 'صبح کے اذکار',
          duas: [
            {
              id: 'dua_s1',
              title: 'حفاظت کی مسنون دعا',
              benefit: 'فائدہ: صبح و شام تین تین مرتبہ پڑھنے سے زمین و آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی۔',
              arabic: 'بِسْمِ اللّٰهِ الَّذِيْ لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيْعُ الْعَلِيْمُ.',
              translation: 'اس اللہ کے نام سے جس کے نام کی برکت سے زمین و آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی، اور وہ خوب سننے والا اور جاننے والا ہے۔',
              target: 3
            },
            {
              id: 'dua_s2',
              title: 'سید الاستغفار',
              benefit: 'فائدہ: جو شخص یقین کے ساتھ صبح یہ استغفار پڑھے اور شام سے پہلے وفات پا جائے تو وہ جنتی ہے۔',
              arabic: 'اللّٰهُمَّ أَنْتَ رَبِّيْ لَا إِلٰهَ إِلَّا أَنْتَ ، خَلَقْتَنِيْ وَأَنَا عَبْدُكَ ، وَأَنَا عَلٰى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ ، أَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ ، أَبُوْءُ لَكَ بِنِعْمَتِكَ عَلَيَّ ، وَأَبُوْءُ بِذَنْبِيْ فَاغْفِرْ لِيْ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوْبَ إِلَّا أَنْتَ.',
              translation: 'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور میں اپنی طاقت کے مطابق تیرے عہد اور وعدے پر قائم ہوں۔ میں اپنے برے اعمال کے شر سے تیری پناہ مانگتا ہوں، مجھ پر تیری نعمتوں کا اقرار کرتا ہوں اور اپنے گناہوں کا اعتراف کرتا ہوں، پس مجھے بخش دے کیونکہ تیرے سوا گناہوں کو کوئی نہیں بخش سکتا۔',
              target: 1
            }
          ]
        },
        {
          id: 'bar_sham',
          name: 'شام کے اذکار',
          duas: [
            {
              id: 'dua_sh1',
              title: 'تمام مخلوقات کے شر سے پناہ',
              benefit: 'فائدہ: شام کے وقت تین مرتبہ پڑھنے سے رات بھر ہر زہریلی اور تکلیف دہ چیز سے حفاظت رہتی ہے۔',
              arabic: 'أَعُوْذُ بِكَلِمَاتِ اللّٰهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.',
              translation: 'میں اللہ کے پورے کلمات کے ذریعے ہر اس چیز کے شر سے پناہ مانگتا ہوں جو اس نے پیدا کی ہے۔',
              target: 3
            }
          ]
        }
      ]
    },
    {
      id: 'wz_anas',
      title: 'دعائے انس بن مالکؓ',
      mode: 'scroll',
      colorId: 'blue',
      iconId: 'shield',
      target: 1,
      benefit: 'فائدہ و فضیلت: صبح و شام اس دعا کے پڑھنے سے جان، مال، اہل و عیال اور دین و ایمان کی ہر آفت اور ظالم کے شر سے حفاظت رہتی ہے۔',
      arabic:
        'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ\n\n' +
        'بِسْمِ اللّٰهِ وَبِاللّٰهِ ، بِسْمِ اللّٰهِ خَيْرِ الْأَسْمَاءِ ، بِسْمِ اللّٰهِ الَّذِيْ لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ ، بِسْمِ اللّٰهِ افْتَتَحْتُ وَبِاللّٰهِ خَتَمْتُ وَبِهِ آمَنْتُ ، بِسْمِ اللّٰهِ أَصْبَحْتُ وَعَلَى اللّٰهِ تَوَكَّلْتُ ، بِسْمِ اللّٰهِ عَلٰى قَلْبِيْ وَنَفْسِيْ ، بِسْمِ اللّٰهِ عَلٰى عَقْلِيْ وَذِهْنِيْ ، بِسْمِ اللّٰهِ عَلٰى أَهْلِيْ وَمَالِيْ ، بِسْمِ اللّٰهِ عَلٰى مَا أَعْطَانِيْ رَبِّيْ ، بِسْمِ اللّٰهِ الشَّافِيْ ، بِسْمِ اللّٰهِ الْمُعَافِيْ ، بِسْمِ اللّٰهِ الْوَافِيْ ، بِسْمِ اللّٰهِ الَّذِيْ لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيْعُ الْعَلِيْمُ ، هُوَ اللّٰهُ اللّٰهُ رَبِّيْ لَا أُشْرِكُ بِهِ شَيْئًا ، اللّٰهُ أَكْبَرُ ، اللّٰهُ أَكْبَرُ ، اللّٰهُ أَكْبَرُ ، وَأَعَزُّ وَأَجَلُّ مِمَّا أَخَافُ وَأَحْذَرُ ، أَسْأَلُكَ اللّٰهُمَّ بِخَيْرِكَ مِنْ خَيْرِكَ الَّذِيْ لَا يُعْطِيْهِ غَيْرُكَ ، عَزَّ جَارُكَ ، وَجَلَّ ثَنَاؤُكَ ، وَلَا إِلٰهَ غَيْرُكَ ، اجْعَلْنِيْ فِيْ عِيَاذِكَ مِنْ شَرِّ كُلِّ سُلْطَانٍ ، وَمِنَ الشَّيْطَانِ الرَّجِيْمِ ، اللّٰهُمَّ إِنِّيْ أَحْتَرِسُ بِكَ مِنْ شَرِّ جَمِيْعِ كُلِّ ذِيْ شَرٍّ خَلَقْتَهُ ، وَأَحْتَرِزُ بِكَ مِنْهُمْ ، وَأُقَدِّمُ بَيْنَ يَدَيَّ : بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ، قُلْ هُوَ اللّٰهُ أَحَدٌ ۞ اللّٰهُ الصَّمَدُ ۞ لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۞ وَلَمْ يَكُنْ لَّهُ كُفُوًا أَحَدٌ ۞ وَمِنْ خَلْفِيْ مِثْلُ ذٰلِكَ ، وَعَنْ يَمِيْنِيْ مِثْلُ ذٰلِكَ ، وَعَنْ شِمَالِيْ مِثْلُ ذٰلِكَ ، وَمِنْ فَوْقِيْ مِثْلُ ذٰلِكَ ، وَمِنْ تَحْتِيْ مِثْلُ ذٰلِكَ ، إِنَّ وَلِيِّيَ اللّٰهُ الَّذِيْ نَزَّلَ الْكِتَابَ وَهُوَ يَتَوَلَّى الصَّالِحِيْنَ ، فَإِنْ تَوَلَّوْا فَقُلْ حَسْبِيَ اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيْمِ.',
      translation:
        'اللہ کے نام سے اور اللہ کی مدد سے، اللہ کے نام سے جو سب ناموں سے بہتر ہے، اس اللہ کے نام سے جس کے نام کے ساتھ زمین و آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی۔ اللہ کے نام سے میں نے آغاز کیا اور اللہ ہی کے نام پر ختم کیا اور اسی پر ایمان لایا۔ اللہ کے نام سے میں نے صبح کی اور اللہ ہی پر بھروسہ کیا۔ اللہ کا نام میرے دل و جان پر، میری عقل و ذہن پر، میرے گھر والوں اور مال پر، اور ہر اس چیز پر جو میرے رب نے مجھے عطا فرمائی ہے۔ میرا کارساز وہی اللہ ہے جس نے کتاب نازل فرمائی اور وہی نیک بندوں کی حفاظت فرماتا ہے۔'
    },
    {
      id: 'wz_yaseen',
      title: 'سورہ یٰسین',
      mode: 'scroll',
      colorId: 'teal',
      iconId: 'book',
      target: 1,
      benefit: 'فائدہ و فضیلت: حدیثِ نبوی ﷺ کے مطابق صبح کے وقت سورہ یٰسین پڑھنے سے دن بھر کی تمام جائز حاجات پوری ہوتی ہیں۔',
      arabic:
        'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ\n\n' +
        'يٰسٓ ۞ وَالْقُرْاٰنِ الْحَكِيْمِ ۞ اِنَّكَ لَمِنَ الْمُرْسَلِيْنَ ۞ عَلٰى صِرَاطٍ مُّسْتَقِيْمٍ ۞ تَنْزِيْلَ الْعَزِيْزِ الرَّحِيْمِ ۞ لِتُنْذِرَ قَوْمًا مَّآ اُنْذِرَ اٰبَآؤُهُمْ فَهُمْ غٰفِلُوْنَ ۞ لَقَدْ حَقَّ الْقَوْلُ عَلٰٓى اَكْثَرِهِمْ فَهُمْ لَا يُؤْمِنُوْنَ ۞ اِنَّا جَعَلْنَا فِيْٓ اَعْنَاقِهِمْ اَغْلٰلًا فَهِيَ اِلَى الْاَذْقَانِ فَهُمْ مُّقْمَحُوْنَ ۞ وَجَعَلْنَا مِنْۢ بَيْنِ اَيْدِيْهِمْ سَدًّا وَّمِنْ خَلْفِهِمْ سَدًّا فَاَغْشَيْنٰهُمْ فَهُمْ لَا يُبْصِرُوْنَ ۞ وَسَوَآءٌ عَلَيْهِمْ ءَاَنْذَرْتَهُمْ اَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُوْنَ ۞ اِنَّمَا تُنْذِرُ مَنِ اتَّبَعَ الذِّكْرَ وَخَشِيَ الرَّحْمٰنَ بِالْغَيْبِ ۚ فَبَشِّرْهُ بِمَغْفِرَةٍ وَّاَجْرٍ كَرِيْمٍ ۞',
      translation:
        'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔ یٰسین۔ حکمت والے قرآن کی قسم! بے شک آپ یقیناً رسولوں میں سے ہیں۔ سیدھے راستے پر قائم ہیں۔ یہ (قرآن) زبردست مہربان (اللہ) کا اتارا ہوا ہے، تاکہ آپ اس قوم کو خبردار کریں جن کے باپ دادا خبردار نہیں کیے گئے، سو وہ غفلت میں پڑے ہوئے ہیں۔'
    },
    {
      id: 'wz_daily_duas',
      title: 'روزمرہ کی دعائیں',
      mode: 'cards',
      colorId: 'amber',
      iconId: 'dua',
      bars: [
        {
          id: 'bar_d_morning',
          name: 'صبح کی دعائیں',
          duas: [
            {
              id: 'dua_dm1',
              title: 'نیا دن شروع کرنے کی دعا',
              benefit: 'فائدہ: بیدار ہونے پر یہ مسنون دعا پڑھنا دن بھر کی برکت و شکر کا ذریعہ ہے۔',
              arabic: 'اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ.',
              translation: 'تمام تعریفیں اس اللہ کے لیے ہیں جس نے ہمیں موت (نیند) کے بعد زندگی عطا فرمائی اور اسی کی طرف لوٹ کر جانا ہے۔',
              target: 1
            }
          ]
        },
        {
          id: 'bar_d_evening',
          name: 'شام کی دعائیں',
          duas: [
            {
              id: 'dua_de1',
              title: 'شام کی سلامتی کی دعا',
              benefit: 'فائدہ: شام کے وقت اللہ کی حمد اور رات کے شر سے پناہ مانگنے کی جامع دعا۔',
              arabic: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلّٰهِ وَالْحَمْدُ لِلّٰهِ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ.',
              translation: 'ہم نے شام کی اور اللہ کے تمام ملک نے شام کی، اور سب تعریف اللہ کے لیے ہے، اللہ کے سوا کوئی معبود نہیں وہ اکیلا ہے اس کا کوئی شریک نہیں۔',
              target: 1
            }
          ]
        },
        {
          id: 'bar_d_night',
          name: 'رات کی دعائیں',
          duas: [
            {
              id: 'dua_dn1',
              title: 'سونے سے پہلے کی دعا',
              benefit: 'فائدہ: بستر پر لیٹتے وقت پڑھنے سے نیند بھی عبادت بن جاتی ہے اور رات بھر حفاظت رہتی ہے۔',
              arabic: 'بِاسْمِكَ اللّٰهُمَّ أَمُوْتُ وَأَحْيَا.',
              translation: 'اے اللہ! تیرے ہی نام کے ساتھ میں مرتا ہوں (سوتا ہوں) اور زندہ ہوتا ہوں (جاگتا ہوں)۔',
              target: 1
            }
          ]
        }
      ]
    },
    {
      id: 'wz_durood',
      title: 'درودِ ابراہیمی',
      mode: 'scroll',
      colorId: 'purple',
      iconId: 'mosque',
      target: 10,
      benefit: 'فائدہ و فضیلت: نبی کریم ﷺ پر ایک مرتبہ درود بھیجنے پر اللہ تعالیٰ دس رحمتیں نازل فرماتے ہیں اور دس گناہ معاف فرماتے ہیں۔',
      arabic:
        'اللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ إِنَّكَ حَمِيْدٌ مَّجِيْدٌ ، اللّٰهُمَّ بَارِكْ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ إِنَّكَ حَمِيْدٌ مَّجِيْدٌ.',
      translation:
        'اے اللہ! رحمت نازل فرما حضرت محمد ﷺ پر اور حضرت محمد ﷺ کی آل پر جس طرح تو نے رحمت نازل فرمائی حضرت ابراہیم علیہ السلام پر اور حضرت ابراہیم علیہ السلام کی آل پر، بے شک تو بڑی تعریف والا اور بزرگی والا ہے۔ اے اللہ! برکت نازل فرما حضرت محمد ﷺ پر اور حضرت محمد ﷺ کی آل پر جس طرح تو نے برکت نازل فرمائی حضرت ابراہیم علیہ السلام پر اور حضرت ابراہیم علیہ السلام کی آل پر، بے شک تو بڑی تعریف والا اور بزرگی والا ہے۔'
    },
    {
      id: 'wz_tasbihat',
      title: 'تسبیحاتِ فاطمیؓ',
      mode: 'cards',
      colorId: 'rose',
      iconId: 'tasbih',
      bars: [
        {
          id: 'bar_tf_main',
          name: 'تسبیحات',
          duas: [
            {
              id: 'dua_tf1',
              title: 'تسبیحاتِ فاطمیؓ',
              benefit: 'فائدہ: ہر فرض نماز کے بعد اور رات سونے سے پہلے پڑھنے سے گناہ معاف ہوتے ہیں اور روحانی قوت حاصل ہوتی ہے۔',
              arabic: 'سُبْحَانَ اللّٰهِ (۳۳ مرتبہ)\nاَلْحَمْدُ لِلّٰهِ (۳۳ مرتبہ)\nاَللّٰهُ أَكْبَرُ (۳۴ مرتبہ)',
              translation: 'اللہ پاک ہے (۳۳ مرتبہ)، تمام تعریفیں اللہ ہی کے لیے ہیں (۳۳ مرتبہ)، اللہ سب سے بڑا ہے (۳۴ مرتبہ)۔',
              target: 1
            }
          ]
        }
      ]
    },
    DEFAULT_HIZB_ITEM,
    DEFAULT_ZAAD_ITEM
  ];

  let searchQuery = '';
  let activeCategoryId = null;
  let activeBarId = null;
  let fontDrawerOpen = false;
  let expandedTranslations = {};
  let scrollTransOpen = false;

  let modalType = null; // 'category' | 'bar' | 'dua' | 'fazeelat'
  let modalScope = 'personal';
  let modalEditId = null;
  let formColor = 'emerald';
  let formIcon = 'dua';
  let formMode = 'cards';

  let hizbManifest = null;
  let hizbManifestLoading = false;
  let hizbActiveDay = null;
  let hizbCurrentPage = 1;
  let hizbZoom = 1;
  let hizbPanX = 0;
  let hizbPanY = 0;
  let hizbIsFlipping = false;
  let hizbPreloadedUrls = {};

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

  function todayStr() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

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

  function getPersonalKey() {
    return 'muhasaba_personal_wazaif_v2_' + (getCurrentAccount().phone || 'guest');
  }

  function emitSyncEvent(eventName, payload) {
    try {
      window.dispatchEvent(new CustomEvent(eventName, { detail: payload }));
    } catch (e) {}
  }

  function readFazeelat() {
    try {
      const raw = localStorage.getItem(KEY_ZIKR_FAZEELAT);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && typeof obj === 'object' && obj.body) {
          return {
            title: (obj.title || '').trim() || DEFAULT_FAZEELAT.title,
            body: String(obj.body || '').trim()
          };
        }
      }
    } catch (e) {}
    return { ...DEFAULT_FAZEELAT };
  }

  function writeFazeelat(obj) {
    const clean = {
      title: (obj && obj.title ? obj.title.trim() : '') || DEFAULT_FAZEELAT.title,
      body: (obj && obj.body ? obj.body.trim() : '') || DEFAULT_FAZEELAT.body
    };
    localStorage.setItem(KEY_ZIKR_FAZEELAT, JSON.stringify(clean));
    emitSyncEvent('muhasaba:masterUpdated', { section: 'zikr_fazeelat', value: clean });
  }

  function getTheme(id) {
    return COLOR_THEMES.find(c => c.id === id) || COLOR_THEMES[0];
  }

  function getIcon(id) {
    return ICON_OPTIONS.find(ic => ic.id === id) || ICON_OPTIONS[0];
  }

  function normalizeCategory(item, idx) {
    const mode = item.mode === 'scroll' ? 'scroll' : (item.mode === 'hizb' ? 'hizb' : (item.mode === 'zaad' ? 'zaad' : 'cards'));
    const base = {
      id: item.id || ('wz_' + idx),
      title: item.title || 'وظیفہ',
      mode,
      colorId: COLOR_THEMES.some(c => c.id === item.colorId) ? item.colorId : COLOR_THEMES[idx % COLOR_THEMES.length].id,
      iconId: ICON_OPTIONS.some(ic => ic.id === item.iconId) ? item.iconId : ICON_OPTIONS[idx % ICON_OPTIONS.length].id
    };
    if (mode === 'hizb' || mode === 'zaad') {
      base.target = Math.max(1, Number(item.target) || 1);
    } else if (mode === 'scroll') {
      base.target = Math.max(1, Number(item.target) || 1);
      base.benefit = item.benefit || '';
      base.arabic = item.arabic || '';
      base.translation = item.translation || '';
    } else {
      const bars = Array.isArray(item.bars) && item.bars.length
        ? item.bars
        : [{ id: 'bar_' + base.id, name: 'دعائیں', duas: [] }];
      base.bars = bars.map((b, bIdx) => ({
        id: b.id || ('bar_' + bIdx),
        name: b.name || 'دعائیں',
        duas: Array.isArray(b.duas) ? b.duas.map((d, dIdx) => ({
          id: d.id || ('dua_' + dIdx),
          title: d.title || 'دعا',
          benefit: d.benefit || '',
          arabic: d.arabic || '',
          translation: d.translation || '',
          target: Math.max(1, Number(d.target) || 1)
        })) : []
      }));
    }
    return base;
  }

  function readMasterItems() {
    try {
      const raw = localStorage.getItem(KEY_MASTER_WAZAIF);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length) {
          const list = arr.map(normalizeCategory);
          const hasHizb = list.some(x => x.mode === 'hizb' || x.id === 'wz_hizb_azam');
          if (!hasHizb && localStorage.getItem(KEY_HIZB_REMOVED) !== '1') {
            list.push(normalizeCategory(DEFAULT_HIZB_ITEM, list.length));
            try { localStorage.setItem(KEY_MASTER_WAZAIF, JSON.stringify(list)); } catch (e2) {}
          }
          const hasZaad = list.some(x => x.mode === 'zaad' || x.id === 'wz_zaad_momin');
          if (!hasZaad && localStorage.getItem(KEY_ZAAD_REMOVED) !== '1') {
            list.push(normalizeCategory(DEFAULT_ZAAD_ITEM, list.length));
            try { localStorage.setItem(KEY_MASTER_WAZAIF, JSON.stringify(list)); } catch (e3) {}
          }
          return list;
        }
      }
    } catch (e) {}
    const fresh = DEFAULT_MASTER_ITEMS.map(normalizeCategory);
    localStorage.setItem(KEY_MASTER_WAZAIF, JSON.stringify(fresh));
    return fresh;
  }

  function writeMasterItems(list) {
    localStorage.setItem(KEY_MASTER_WAZAIF, JSON.stringify(list));
    emitSyncEvent('muhasaba:masterUpdated', { section: 'wazaif', value: list });
  }

  function readPersonalItems() {
    try {
      const raw = localStorage.getItem(getPersonalKey());
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.map(normalizeCategory) : [];
    } catch (e) { return []; }
  }

  function writePersonalItems(list) {
    localStorage.setItem(getPersonalKey(), JSON.stringify(list));
  }

  function getAllItems() {
    const master = readMasterItems().map(x => ({ ...x, _scope: 'master' }));
    if (isAdminMode()) return master;
    const personal = readPersonalItems().map(x => ({ ...x, _scope: 'personal' }));
    return master.concat(personal);
  }

  /* ========= روزانہ گنتی اور ایڈمن کے احوال کے لیے رپورٹ ========= */
  function readCountsMap() {
    try {
      const raw = localStorage.getItem(KEY_WAZAIF_COUNTS);
      const obj = raw ? JSON.parse(raw) : {};
      return obj && typeof obj === 'object' ? obj : {};
    } catch (e) { return {}; }
  }

  function getCount(entryId) {
    const map = readCountsMap();
    const day = map[todayStr()] || {};
    return Math.max(0, Number(day[entryId]) || 0);
  }

  function setCount(entryId, val) {
    const map = readCountsMap();
    const dayKey = todayStr();
    if (!map[dayKey]) map[dayKey] = {};
    map[dayKey][entryId] = Math.max(0, Number(val) || 0);
    localStorage.setItem(KEY_WAZAIF_COUNTS, JSON.stringify(map));

    try {
      const acc = getCurrentAccount();
      const masterList = readMasterItems();
      const counts = {};
      let completedMaster = 0;
      masterList.forEach(cat => {
        const prog = getCategoryProgress(cat);
        counts[cat.id] = prog.done;
        if (prog.total > 0 && prog.done >= prog.total) completedMaster++;
      });

      const packet = {
        phone: acc.phone,
        name: acc.name || 'صارف',
        date: dayKey,
        updatedAt: Date.now(),
        completedMaster,
        totalMaster: masterList.length,
        counts
      };

      const all = JSON.parse(localStorage.getItem(KEY_WAZAIF_REPORTS) || '{}') || {};
      if (!all[acc.phone]) all[acc.phone] = {};
      all[acc.phone][dayKey] = packet;
      localStorage.setItem(KEY_WAZAIF_REPORTS, JSON.stringify(all));
      emitSyncEvent('muhasaba:wazaifReportUpdated', packet);
    } catch (e) {}
  }

  function getCategoryProgress(cat) {
    if (cat.mode === 'scroll' || cat.mode === 'hizb' || cat.mode === 'zaad') {
      const c = getCount(cat.id);
      const t = Math.max(1, Number(cat.target) || 1);
      return { done: Math.min(c, t), total: t };
    }
    let done = 0;
    let total = 0;
    (cat.bars || []).forEach(b => {
      (b.duas || []).forEach(d => {
        total++;
        if (getCount(d.id) >= d.target) done++;
      });
    });
    return { done, total };
  }

  /* ========= فونٹ اور اسکرول کی ترتیبات ========= */
  function getFontSize() {
    const v = Number(localStorage.getItem(KEY_READ_FONT_SIZE));
    return v >= 18 && v <= 38 ? v : 24;
  }

  function setFontSize(sz) {
    localStorage.setItem(KEY_READ_FONT_SIZE, String(Math.max(18, Math.min(38, sz))));
  }

  function getArabicFont() {
    const id = localStorage.getItem(KEY_AR_FONT) || 'naskh';
    return ARABIC_FONTS.find(f => f.id === id) || ARABIC_FONTS[0];
  }

  function getUrduFont() {
    const id = localStorage.getItem(KEY_UR_FONT) || 'nastaliq';
    return URDU_FONTS.find(f => f.id === id) || URDU_FONTS[0];
  }

  function getSavedScroll(catId) {
    try {
      const map = JSON.parse(localStorage.getItem(KEY_SCROLL_POS) || '{}');
      return Number(map[catId]) || 0;
    } catch (e) { return 0; }
  }

  function saveScrollPos(catId, pos) {
    try {
      const map = JSON.parse(localStorage.getItem(KEY_SCROLL_POS) || '{}');
      map[catId] = Math.max(0, Math.round(pos));
      localStorage.setItem(KEY_SCROLL_POS, JSON.stringify(map));
    } catch (e) {}
  }

  /* ========= حزب الاعظم کے صفحات اور محفوظ مقام ========= */
  function pad3(n) {
    return String(n).padStart(3, '0');
  }

  function getTodayHizbDay() {
    const d = new Date().getDay();
    return HIZB_DAYS.find(x => x.jsDay === d) || HIZB_DAYS[0];
  }

  function getHizbDayObj(dayKey) {
    return HIZB_DAYS.find(x => x.key === dayKey) || null;
  }

  function getHizbPageCount(dayKey) {
    if (hizbManifest && Number(hizbManifest[dayKey]) > 0) {
      return Number(hizbManifest[dayKey]);
    }
    const obj = getHizbDayObj(dayKey);
    return obj ? obj.defaultPages : 1;
  }

  function getHizbLastPage(dayKey) {
    try {
      const map = JSON.parse(localStorage.getItem(KEY_HIZB_PAGES) || '{}');
      const p = Number(map[dayKey]) || 1;
      const maxP = getHizbPageCount(dayKey);
      return Math.max(1, Math.min(maxP, p));
    } catch (e) { return 1; }
  }

  function saveHizbLastPage(dayKey, page) {
    try {
      const map = JSON.parse(localStorage.getItem(KEY_HIZB_PAGES) || '{}');
      map[dayKey] = Math.max(1, Number(page) || 1);
      localStorage.setItem(KEY_HIZB_PAGES, JSON.stringify(map));
    } catch (e) {}
  }

  function loadHizbManifestIfNeeded(onLoaded) {
    if (hizbManifest || hizbManifestLoading) return;
    hizbManifestLoading = true;
    try {
      fetch('./hizb_pages/manifest.json')
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (data && typeof data === 'object') {
            hizbManifest = data;
            if (typeof onLoaded === 'function') onLoaded();
          }
        })
        .catch(() => {})
        .finally(() => { hizbManifestLoading = false; });
    } catch (e) {
      hizbManifestLoading = false;
    }
  }

  function getHizbPageUrl(dayKey, pageNum) {
    return './hizb_pages/' + dayKey + '/p' + pad3(pageNum) + '.webp';
  }

  function preloadHizbNearbyPages(dayKey, pageNum) {
    const maxP = getHizbPageCount(dayKey);
    [pageNum - 1, pageNum + 1, pageNum + 2].forEach(p => {
      if (p < 1 || p > maxP) return;
      const url = getHizbPageUrl(dayKey, p);
      if (!hizbPreloadedUrls[url]) {
        const img = new Image();
        img.src = url;
        hizbPreloadedUrls[url] = img;
      }
    });
  }

  /* ========= اسٹائل شیٹ ========= */
  const oldStyle = document.getElementById('zikr-emerald-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'zikr-emerald-styles';
  style.textContent = `
    #zikr-screen, #zikr-read-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: #F6F4EE;
      width: 100%;
    }

    /* صفحہ ۱: ہوم اسکرین جیسا محراب نما سبز ہیڈر */
    .zk-mihrab-wrap {
      padding: 10px 13px 0;
    }
    .zk-mihrab-header {
      position: relative;
      background: linear-gradient(160deg, #0D4B2E 0%, #0B4026 58%, #072B19 100%);
      color: #FFFFFF;
      padding: 10px 13px 14px;
      border-radius: 22px;
      border: 1.5px solid rgba(226, 198, 120, 0.58);
      box-shadow: 0 8px 22px rgba(10, 52, 32, 0.18);
      overflow: hidden;
    }
    .zk-mihrab-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }
    .zk-mihrab-top {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .zk-mihrab-center {
      position: relative;
      z-index: 3;
      text-align: center;
      padding: 4px 18px 2px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }
    .zk-mihrab-title {
      font-family: 'GandharaSuls', 'IBM Plex Sans Arabic', sans-serif;
      font-size: 24px;
      font-weight: 700;
      color: #FDF5DF;
      line-height: 1.25;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    }
    .zk-mihrab-sub {
      font-size: 11px;
      color: rgba(248, 232, 184, 0.9);
      font-weight: 500;
    }

    /* فضیلتِ ذکر و وظائف کا خودکار پھیلنے والا کارڈ */
    .zk-fazeelat-wrap {
      padding: 10px 13px 0;
    }
    .zk-fazeelat-card {
      background: linear-gradient(180deg, #FFFDF8 0%, #FAF4E5 100%);
      border: 1.2px solid #D5BF86;
      border-right: 4px solid #0F5132;
      border-radius: 17px;
      padding: 11px 13px;
      box-shadow: 0 4px 14px rgba(15, 55, 35, 0.06), inset 0 0 0 2px rgba(213, 191, 134, 0.14);
      display: flex;
      flex-direction: column;
      gap: 6px;
      height: auto;
    }
    .zk-faz-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .zk-faz-title {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 700;
      color: #0F5132;
    }
    .zk-faz-star {
      color: #C4962C;
      font-size: 13px;
    }
    .zk-faz-edit-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: #FFFDF7;
      border: 1px solid rgba(196, 169, 98, 0.8);
      color: #0F5132;
      border-radius: 999px;
      padding: 2px 10px;
      font-family: inherit;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .zk-faz-edit-btn:hover {
      background: #0F5132;
      color: #FFF7DF;
      border-color: #0F5132;
    }
    .zk-faz-body {
      font-size: 13.2px;
      color: #1F352A;
      line-height: 1.85;
      font-weight: 500;
      white-space: pre-wrap;
      word-break: break-word;
    }

    /* اندرونی صفحے کا سبز ہیڈر */
    .zk-header {
      position: sticky;
      top: 0;
      z-index: 25;
      background: linear-gradient(155deg, #0D4B2E 0%, #0F5132 55%, #093720 100%);
      color: #FFFFFF;
      padding: 12px 14px 14px;
      border-bottom-left-radius: 22px;
      border-bottom-right-radius: 22px;
      border-bottom: 1.5px solid rgba(226, 198, 120, 0.45);
      box-shadow: 0 5px 18px rgba(10, 52, 32, 0.2);
      overflow: hidden;
    }
    .zk-hdr-geo {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0.2;
      pointer-events: none;
    }
    .zk-hdr-row {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .zk-pill-btn {
      background: rgba(255, 255, 255, 0.14);
      color: #FAF1D8;
      border: 1px solid rgba(230, 201, 122, 0.48);
      border-radius: 999px;
      padding: 4px 12px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .zk-pill-btn:hover { background: rgba(255, 255, 255, 0.22); }
    .zk-add-white-btn {
      background: #FAF4E3;
      color: #0F5132;
      border: 1px solid rgba(212, 180, 94, 0.78);
      border-radius: 999px;
      padding: 4px 12px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
      white-space: nowrap;
    }
    .zk-hdr-title {
      flex: 1;
      text-align: center;
      font-size: 16.5px;
      font-weight: 700;
      color: #FDF5DF;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* سرچ باکس (فضیلت کارڈ کے نیچے) */
    .zk-search-wrap {
      padding: 10px 13px 4px;
    }
    .zk-search-box {
      background: #FFFDFB;
      border: 1.2px solid #DCD6C4;
      border-radius: 999px;
      padding: 8px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 3px 10px rgba(15, 55, 35, 0.04);
    }
    .zk-search-box:focus-within {
      border-color: #0F5132;
    }
    .zk-search-inp {
      flex: 1;
      border: none;
      background: transparent;
      font-family: inherit;
      font-size: 13.5px;
      color: #162920;
      outline: none;
    }

    /* تین کالموں والا نکھرا ہوا کارڈ گرڈ */
    .zk-grid3 {
      padding: 8px 13px 90px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    .zk-wcard {
      position: relative;
      background: #FFFDFB;
      border: 1px solid #E4E2D5;
      border-bottom-width: 3.5px;
      border-radius: 17px;
      padding: 14px 8px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 8px;
      min-height: 112px;
      box-shadow: 0 3px 11px rgba(15, 55, 35, 0.05);
      cursor: pointer;
      transition: box-shadow 0.2s ease, border-color 0.2s ease, background 0.16s ease;
    }
    .zk-wcard:hover {
      box-shadow: 0 6px 16px rgba(15, 55, 35, 0.09);
      border-color: #D2C39A;
    }
    .zk-wcard:active { background: #F8F4EA; }
    .zk-wcard-icon {
      width: 42px;
      height: 42px;
      border-radius: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .zk-wcard-name {
      font-size: 12.5px;
      font-weight: 700;
      color: #15291F;
      line-height: 1.45;
    }
    .zk-wcard-count {
      position: absolute;
      top: 6px;
      left: 6px;
      font-size: 10px;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 999px;
      background: #F1F6F3;
      color: #4D6358;
    }
    .zk-wcard-count.done {
      background: #0F5132;
      color: #FFFFFF;
    }
    .zk-wcard-personal {
      position: absolute;
      top: 6px;
      right: 6px;
      font-size: 9.5px;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 999px;
      background: #E8F0FE;
      color: #1D4ED8;
    }

    /* اندرونی صفحہ: فونٹ کنٹرولز اور بارز (ٹیبز) */
    .zk-tool-strip {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .zk-mini-tool {
      background: rgba(255, 255, 255, 0.16);
      color: #FFFFFF;
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 999px;
      padding: 4px 8px;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .zk-mini-tool.active { background: #FFFFFF; color: #0F5132; }

    .zk-bars-row {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 7px;
      overflow-x: auto;
      margin-top: 11px;
      padding-bottom: 2px;
      scrollbar-width: none;
    }
    .zk-bars-row::-webkit-scrollbar { display: none; }
    .zk-bar-pill {
      padding: 6px 13px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.25);
      background: rgba(255, 255, 255, 0.14);
      color: rgba(255, 255, 255, 0.92);
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      white-space: nowrap;
      cursor: pointer;
    }
    .zk-bar-pill.active {
      background: #FFFFFF;
      color: #0F5132;
      border-color: #FFFFFF;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
    }
    .zk-bar-plus {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 1px dashed rgba(255, 255, 255, 0.6);
      background: rgba(255, 255, 255, 0.14);
      color: #FFFFFF;
      font-size: 17px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
    }

    .zk-font-drawer {
      background: #FFFFFF;
      border-bottom: 1px solid #DCE7E0;
      padding: 10px 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .zk-font-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .zk-font-lbl { font-size: 12px; font-weight: 700; color: #0F5132; }
    .zk-font-pills { display: flex; gap: 6px; flex-wrap: wrap; }
    .zk-fpill {
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid #CFE0D6;
      background: #F4F9F6;
      color: #1A2E24;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .zk-fpill.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }

    /* چھوٹی دعاؤں کے کارڈز */
    .zk-cards-body {
      padding: 13px 14px 90px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .zk-bar-ctrl-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 2px;
    }
    .zk-dua-card {
      background: #FFFFFF;
      border: 1px solid #DFE9E3;
      border-radius: 20px;
      padding: 14px;
      box-shadow: 0 4px 12px rgba(15, 55, 35, 0.05);
      display: flex;
      flex-direction: column;
      gap: 11px;
    }
    .zk-dc-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .zk-dc-title { font-size: 15px; font-weight: 800; color: #0F5132; }
    .zk-dc-actions { display: flex; align-items: center; gap: 6px; }
    .zk-soft-btn {
      background: #EEF5F1;
      border: 1px solid #D3E3DA;
      color: #0F5132;
      border-radius: 999px;
      padding: 3px 10px;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .zk-benefit-box {
      background: #FBF7EC;
      border: 1px solid #E5D4A5;
      border-radius: 13px;
      padding: 9px 12px;
      font-size: 12.5px;
      color: #5C430E;
      line-height: 1.75;
    }
    .zk-dc-arabic {
      text-align: center;
      color: #122119;
      line-height: 2.2;
      white-space: pre-line;
      padding: 4px 2px;
    }
    .zk-trans-toggle {
      align-self: center;
      background: #F2F7F4;
      border: 1px solid #D4E3DA;
      color: #0F5132;
      border-radius: 999px;
      padding: 5px 15px;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .zk-trans-box {
      background: #F7FAF8;
      border-top: 1px dashed #D7E5DD;
      padding-top: 10px;
      color: #21362B;
      line-height: 2.05;
      white-space: pre-line;
    }
    .zk-dc-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 8px;
      border-top: 1px solid #EBF1ED;
    }
    .zk-tick-pills { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .zk-tick-btn {
      padding: 6px 12px;
      border-radius: 999px;
      border: 1.5px solid #C8DDD1;
      background: #F6FAF8;
      color: #183024;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .zk-tick-btn.done {
      background: #0F5132;
      color: #FFFFFF;
      border-color: #0F5132;
    }
    .zk-reset-btn {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 1px solid #D8E4DD;
      background: #F5F8F6;
      color: #4A6155;
      font-size: 14px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    /* لمبی سورت / ورد والا مسلسل صفحہ */
    .zk-resume-bar {
      background: #DCEEE4;
      color: #0F5132;
      padding: 8px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12.5px;
      font-weight: 700;
    }
    .zk-resume-btn {
      background: none;
      border: none;
      color: #0F5132;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .zk-scroll-sheet {
      margin: 13px 14px 92px;
      background: #FAFBF9;
      border: 1px solid #DFE9E3;
      border-radius: 22px;
      padding: 15px 16px 24px;
      box-shadow: 0 4px 16px rgba(15, 55, 35, 0.05);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .zk-bottom-dock {
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      max-width: 430px;
      background: #FFFFFF;
      border-top: 1px solid #DFEAE3;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
      z-index: 30;
    }
    .zk-dock-pill {
      background: #E8F4ED;
      color: #0F5132;
      border: 1px solid #C8E2D2;
      border-radius: 999px;
      padding: 8px 12px;
      font-size: 12.5px;
      font-weight: 700;
      white-space: nowrap;
    }
    .zk-dock-main {
      flex: 1;
      background: #0F5132;
      color: #FFFFFF;
      border: none;
      border-radius: 999px;
      padding: 10px 14px;
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
    }

    /* موڈل اسٹائل */
    .zk-modal-bg {
      position: fixed;
      inset: 0;
      background: rgba(10, 32, 20, 0.54);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 90;
    }
    .zk-modal-card {
      width: 100%;
      max-width: 400px;
      max-height: 90vh;
      overflow-y: auto;
      background: #FFFFFF;
      border-radius: 22px;
      padding: 18px 16px;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.24);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .zk-m-title { font-size: 16px; font-weight: 800; color: #0F5132; text-align: center; }
    .zk-m-lbl { display: block; font-size: 12px; font-weight: 700; color: #364E42; margin-bottom: 4px; }
    .zk-m-inp, .zk-m-txt {
      width: 100%;
      padding: 9px 12px;
      border: 1.5px solid #C8D9CF;
      border-radius: 12px;
      background: #FAFDFB;
      color: #162920;
      font-family: inherit;
      font-size: 13.5px;
      line-height: 1.75;
      outline: none;
      box-sizing: border-box;
    }
    .zk-mode-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .zk-mode-btn {
      padding: 8px 6px;
      border-radius: 11px;
      border: 1.5px solid #D3E1D9;
      background: #F6FAF8;
      color: #1D3529;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .zk-mode-btn.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .zk-swatches { display: flex; flex-wrap: wrap; gap: 8px; }
    .zk-swatch {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 2.5px solid #FFFFFF;
      box-shadow: 0 0 0 1.5px #CBD8D0;
      cursor: pointer;
    }
    .zk-swatch.active { box-shadow: 0 0 0 2.5px #0F5132; transform: scale(1.1); }
    .zk-icons-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
    .zk-icon-choice {
      border: 1.5px solid #D3E1D9;
      background: #F7FBF9;
      color: #1E382B;
      border-radius: 11px;
      padding: 6px 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      font-family: inherit;
      font-size: 10.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .zk-icon-choice.active { background: #E3F3EA; border-color: #0F5132; color: #0F5132; }

    /* کارڈ پر براہِ راست ترمیم بٹن */
    .zk-wcard-edit-btn {
      position: absolute;
      top: 5px;
      right: 5px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1px solid #D7E3DC;
      background: rgba(255, 253, 248, 0.94);
      color: #0F5132;
      font-size: 12px;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 4;
      padding: 0;
      box-shadow: 0 1px 4px rgba(15, 55, 35, 0.12);
    }
    .zk-wcard-edit-btn:hover {
      background: #0F5132;
      color: #FFFFFF;
      border-color: #0F5132;
    }
    .zk-wcard-personal {
      top: auto;
      bottom: 6px;
      right: 6px;
    }

    /* حزب الاعظم: دنوں کے خانے */
    .zk-hizb-wrap {
      padding: 12px 14px 90px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .zk-hizb-today-card {
      background: linear-gradient(135deg, #0E4D2F 0%, #093520 100%);
      color: #FFFFFF;
      border-radius: 20px;
      padding: 15px 16px;
      border: 1.5px solid rgba(226, 198, 120, 0.55);
      box-shadow: 0 8px 20px rgba(10, 52, 32, 0.16);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .zk-hizb-today-badge {
      display: inline-block;
      background: rgba(242, 215, 133, 0.22);
      color: #F7DF95;
      border: 1px solid rgba(242, 215, 133, 0.45);
      border-radius: 999px;
      padding: 2px 10px;
      font-size: 11px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .zk-hizb-today-name {
      font-size: 17px;
      font-weight: 800;
      color: #FFFDF7;
    }
    .zk-hizb-today-sub {
      font-size: 12px;
      color: rgba(248, 232, 184, 0.88);
      margin-top: 2px;
    }
    .zk-hizb-open-btn {
      background: #FAF2DC;
      color: #0F5132;
      border: none;
      border-radius: 999px;
      padding: 9px 15px;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.16);
    }
    .zk-hizb-days-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
    .zk-hizb-day-card {
      position: relative;
      background: #FFFDFB;
      border: 1.2px solid #E2E0D2;
      border-bottom: 3.5px solid #0F5132;
      border-radius: 17px;
      padding: 13px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      cursor: pointer;
      box-shadow: 0 3px 10px rgba(15, 55, 35, 0.05);
      transition: transform 0.14s ease, box-shadow 0.18s ease;
    }
    .zk-hizb-day-card.today {
      border-color: #C79C33;
      border-bottom-color: #C79C33;
      background: #FFFDF5;
    }
    .zk-hizb-day-card:active { transform: scale(0.98); }
    .zk-hizb-day-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .zk-hizb-day-title {
      font-size: 15.5px;
      font-weight: 800;
      color: #0F5132;
    }
    .zk-hizb-day-pill {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: #E7F4EC;
      color: #0F5132;
    }
    .zk-hizb-day-pill.today {
      background: #C79C33;
      color: #FFFFFF;
    }
    .zk-hizb-day-manzil {
      font-size: 12px;
      color: #465E52;
      font-weight: 600;
    }
    .zk-hizb-day-meta {
      font-size: 11px;
      color: #6B8075;
      margin-top: 2px;
    }

    /* حزب الاعظم: قرآن کی طرز کا مصحف فریم اور آہستہ ورق پلٹنے کا انداز */
    @keyframes zkHizbSoftOpen {
      from { opacity: 0.15; transform: translateY(6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes zkHizbTurnForward {
      0%   { transform: rotateY(0deg); opacity: 1; }
      72%  { opacity: 0.96; }
      100% { transform: rotateY(88deg); opacity: 0.22; }
    }
    @keyframes zkHizbTurnBackward {
      0%   { transform: rotateY(88deg); opacity: 0.28; }
      28%  { opacity: 0.96; }
      100% { transform: rotateY(0deg); opacity: 1; }
    }

    .zk-hizb-soft-in {
      animation: zkHizbSoftOpen 0.48s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .zk-hizb-reader-shell {
      display: flex;
      flex-direction: column;
      flex: 1;
      background: #F6F4EE;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
    }
    .zk-hizb-frame {
      flex: 1;
      margin: 10px 10px 76px;
      background: #FCFBF7;
      border: 2.5px solid #0F5132;
      box-shadow: inset 0 0 0 3px #D8B968, 0 6px 20px rgba(15, 45, 30, 0.1);
      border-radius: 14px;
      padding: 8px;
      display: flex;
      flex-direction: column;
      animation: zkHizbSoftOpen 0.48s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .zk-hizb-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 4px 10px 6px;
      border-bottom: 1.5px solid #D8B968;
      font-size: 12.5px;
      font-weight: 800;
      color: #0F5132;
    }
    .zk-hizb-stage {
      flex: 1;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 430px;
      padding-top: 6px;
      perspective: 1400px;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
    }
    .zk-hizb-page-img {
      width: 100%;
      height: auto;
      border-radius: 6px;
      display: block;
      background: #FFFFFF;
      transform-origin: center center;
      will-change: transform;
      pointer-events: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-user-drag: none;
      -webkit-touch-callout: none;
    }
    .zk-hizb-flip-leaf {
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
    .zk-hizb-flip-leaf img {
      width: 100%;
      height: auto;
      display: block;
    }
    .zk-hizb-flip-shadow {
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgba(0, 0, 0, 0.22) 0%, rgba(255, 255, 255, 0.14) 30%, rgba(0, 0, 0, 0.04) 75%, rgba(0, 0, 0, 0.28) 100%);
      pointer-events: none;
    }
    .zk-hizb-flip-leaf.forward {
      animation: zkHizbTurnForward 0.62s cubic-bezier(0.28, 0.72, 0.12, 1) forwards;
    }
    .zk-hizb-flip-leaf.backward {
      animation: zkHizbTurnBackward 0.62s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .zk-hizb-missing {
      background: #FFFDF8;
      border: 1.5px dashed #C8B580;
      border-radius: 18px;
      padding: 20px 16px;
      text-align: center;
      max-width: 340px;
      color: #243A2F;
      line-height: 1.85;
      font-size: 13px;
    }
    .zk-hizb-nav-dock {
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      max-width: 430px;
      background: #FFFFFF;
      border-top: 1px solid #DCE7E0;
      padding: 8px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      z-index: 35;
      box-shadow: 0 -4px 14px rgba(15, 55, 35, 0.08);
    }
    .zk-hizb-nav-btn {
      background: #EEF6F1;
      color: #0F5132;
      border: 1px solid #CBE0D3;
      border-radius: 999px;
      padding: 7px 12px;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }
    .zk-hizb-nav-btn:disabled {
      opacity: 0.42;
      cursor: default;
    }
    .zk-hizb-page-select {
      flex: 1;
      min-width: 90px;
      padding: 7px 8px;
      border-radius: 999px;
      border: 1.2px solid #CBE0D3;
      background: #F8FBF9;
      color: #142B20;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      text-align: center;
      outline: none;
    }
    .zk-hizb-done-btn {
      background: #F4F8F5;
      color: #0F5132;
      border: 1.2px solid #B7D5C4;
      border-radius: 999px;
      padding: 7px 10px;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }
    .zk-hizb-done-btn.done {
      background: #0F5132;
      color: #FFFFFF;
      border-color: #0F5132;
    }

    /* ڈارک موڈ */
    body.dark-theme #zikr-screen, body.dark-theme #zikr-read-screen { background: #0E1914 !important; }
    body.dark-theme .zk-mihrab-header {
      background: linear-gradient(155deg, #092C1B 0%, #0C3B24 55%, #072215 100%) !important;
    }
    body.dark-theme .zk-fazeelat-card {
      background: #1B2820 !important;
      border-color: #3B4B3A !important;
      border-right-color: #34B37A !important;
    }
    body.dark-theme .zk-faz-title { color: #7EE3B1 !important; }
    body.dark-theme .zk-faz-body { color: #EAF3EE !important; }
    body.dark-theme .zk-faz-edit-btn {
      background: #22362C !important;
      border-color: #3B5B4A !important;
      color: #F4DE9E !important;
    }
    body.dark-theme .zk-wcard,
    body.dark-theme .zk-dua-card,
    body.dark-theme .zk-scroll-sheet,
    body.dark-theme .zk-font-drawer,
    body.dark-theme .zk-bottom-dock,
    body.dark-theme .zk-search-box,
    body.dark-theme .zk-modal-card {
      background: #15231C !important;
      border-color: #263D32 !important;
      color: #E7F1EC !important;
    }
    body.dark-theme .zk-wcard-name,
    body.dark-theme .zk-dc-arabic,
    body.dark-theme .zk-trans-box,
    body.dark-theme .zk-search-inp,
    body.dark-theme .zk-m-lbl { color: #F0F7F3 !important; }
    body.dark-theme .zk-dc-title,
    body.dark-theme .zk-m-title { color: #9AE6BE !important; }
    body.dark-theme .zk-benefit-box { background: #1F261A !important; border-color: #4D4527 !important; color: #F5E6B8 !important; }
    body.dark-theme .zk-m-inp, body.dark-theme .zk-m-txt { background: #101C16 !important; border-color: #2C4639 !important; color: #FFFFFF !important; }
    body.dark-theme .zk-wcard-edit-btn { background: #1E3328 !important; border-color: #365646 !important; color: #A6ECC8 !important; }
    body.dark-theme .zk-hizb-day-card { background: #15231C !important; border-color: #263D32 !important; border-bottom-color: #2D9D68 !important; }
    body.dark-theme .zk-hizb-day-card.today { border-color: #C79C33 !important; border-bottom-color: #C79C33 !important; }
    body.dark-theme .zk-hizb-day-title { color: #9AE6BE !important; }
    body.dark-theme .zk-hizb-day-manzil, body.dark-theme .zk-hizb-day-meta { color: #B8CEC2 !important; }
    body.dark-theme .zk-hizb-reader-shell { background: #0C1510 !important; }
    body.dark-theme .zk-hizb-nav-dock { background: #15231C !important; border-top-color: #263D32 !important; }
    body.dark-theme .zk-hizb-nav-btn, body.dark-theme .zk-hizb-page-select { background: #1D3026 !important; border-color: #315040 !important; color: #EAF5EF !important; }
    body.dark-theme .zk-hizb-missing { background: #18271F !important; color: #EAF3EE !important; border-color: #4D4527 !important; }
  `;
  document.head.appendChild(style);

  function ensureContainers() {
    const shell = document.querySelector('.app-shell') || document.body;

    let listScr = document.getElementById('zikr-screen');
    if (!listScr) {
      listScr = document.createElement('section');
      listScr.id = 'zikr-screen';
      listScr.className = 'hidden';
      shell.appendChild(listScr);
    }

    let readScr = document.getElementById('zikr-read-screen');
    if (!readScr) {
      readScr = document.createElement('section');
      readScr.id = 'zikr-read-screen';
      readScr.className = 'hidden';
      shell.appendChild(readScr);
    }

    let modal = document.getElementById('zikr-add-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'zikr-add-modal';
      modal.className = 'zk-modal-bg hidden';
      shell.appendChild(modal);
    }
  }

  ensureContainers();

  function hideOtherScreens() {
    document.querySelectorAll('section, [id$="-screen"]').forEach(el => {
      if (!el.id || el.id === 'zikr-screen' || el.id === 'zikr-read-screen' || el.id === 'lock-screen') return;
      el.classList.add('hidden');
    });
  }

  function findActiveCategory() {
    return getAllItems().find(x => x.id === activeCategoryId) || null;
  }

  function findCategoryById(catId) {
    if (!catId) return null;
    return getAllItems().find(x => x.id === catId) || null;
  }

  function canModifyCategory(cat) {
    if (!cat) return false;
    const admin = isAdminMode();
    return (cat._scope === 'master' && admin) || (cat._scope === 'personal' && !admin);
  }

  function updateCategoryById(catId, scope, updaterFn) {
    if (scope === 'master') {
      if (!isAdminMode()) return;
      const list = readMasterItems();
      const idx = list.findIndex(x => x.id === catId);
      if (idx !== -1) {
        list[idx] = updaterFn(list[idx]);
        writeMasterItems(list);
      }
    } else {
      const list = readPersonalItems();
      const idx = list.findIndex(x => x.id === catId);
      if (idx !== -1) {
        list[idx] = updaterFn(list[idx]);
        writePersonalItems(list);
      }
    }
  }

  window.ZikrGridModule = {
    open() {
      ensureContainers();
      hideOtherScreens();
      searchQuery = '';
      activeCategoryId = null;
      document.getElementById('zikr-read-screen').classList.add('hidden');
      document.getElementById('zikr-screen').classList.remove('hidden');
      this.renderList();
      window.scrollTo(0, 0);
    },
    hide() {
      const s1 = document.getElementById('zikr-screen');
      const s2 = document.getElementById('zikr-read-screen');
      if (s1) s1.classList.add('hidden');
      if (s2) s2.classList.add('hidden');
    },
    backHome() {
      this.hide();
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
    },
    onSearch(val) {
      searchQuery = String(val || '').trim();
      this.renderGridOnly();
    },

    /* ========= کسی خانے (کارڈ) کو کھولنا ========= */
    openCategory(catId) {
      const cat = getAllItems().find(x => x.id === catId);
      if (!cat) return;
      if (cat.mode === 'zaad' || cat.id === 'wz_zaad_momin') {
        if (window.ZaadMominModule && typeof window.ZaadMominModule.open === 'function') {
          window.ZaadMominModule.open();
          return;
        }
      }
      activeCategoryId = cat.id;
      activeBarId = (cat.mode === 'cards' && cat.bars && cat.bars[0]) ? cat.bars[0].id : null;
      fontDrawerOpen = false;
      scrollTransOpen = false;
      hizbActiveDay = null;
      hizbZoom = 1;
      hizbPanX = 0;
      hizbPanY = 0;

      if (cat.mode === 'hizb') {
        loadHizbManifestIfNeeded(() => {
          const cur = findActiveCategory();
          if (cur && cur.mode === 'hizb') this.renderDetail();
        });
      }

      ensureContainers();
      hideOtherScreens();
      document.getElementById('zikr-screen').classList.add('hidden');
      document.getElementById('zikr-read-screen').classList.remove('hidden');
      this.renderDetail();
      window.scrollTo(0, 0);
    },
    backToList() {
      const cat = findActiveCategory();
      if (cat && cat.mode === 'scroll') saveScrollPos(cat.id, window.scrollY);
      activeCategoryId = null;
      activeBarId = null;
      hizbActiveDay = null;
      hizbZoom = 1;
      hizbPanX = 0;
      hizbPanY = 0;
      document.getElementById('zikr-read-screen').classList.add('hidden');
      document.getElementById('zikr-screen').classList.remove('hidden');
      this.renderList();
      window.scrollTo(0, 0);
    },

    /* ========= حزب الاعظم: دن کھولنا، قرآن کی طرح آہستہ صفحہ پلٹنا اور زومنگ ========= */
    openHizbDay(dayKey) {
      const day = getHizbDayObj(dayKey);
      if (!day) return;
      hizbIsFlipping = false;
      hizbActiveDay = day.key;
      hizbCurrentPage = getHizbLastPage(day.key);
      hizbZoom = 1;
      hizbPanX = 0;
      hizbPanY = 0;
      this.renderDetail();
      preloadHizbNearbyPages(day.key, hizbCurrentPage);
      window.scrollTo(0, 0);
    },
    backToHizbDays() {
      hizbIsFlipping = false;
      hizbActiveDay = null;
      hizbZoom = 1;
      hizbPanX = 0;
      hizbPanY = 0;
      this.renderDetail();
      window.scrollTo(0, 0);
    },
    hizbTurnPage(targetNum) {
      if (!hizbActiveDay || hizbIsFlipping) return;
      const day = getHizbDayObj(hizbActiveDay);
      if (!day) return;
      const maxP = getHizbPageCount(day.key);
      const p = Math.max(1, Math.min(maxP, parseInt(targetNum, 10) || 1));
      if (p === hizbCurrentPage) return;

      const stage = document.getElementById('zk-hizb-stage');
      const baseImg = document.getElementById('zk-hizb-img');
      if (!stage || !baseImg) {
        hizbCurrentPage = p;
        saveHizbLastPage(day.key, p);
        this.renderDetail();
        return;
      }

      hizbIsFlipping = true;
      this.hizbZoomReset();

      const direction = p > hizbCurrentPage ? 'forward' : 'backward';
      const oldSrc = baseImg.getAttribute('src') || getHizbPageUrl(day.key, hizbCurrentPage);
      const newSrc = getHizbPageUrl(day.key, p);

      const lockedHeight = stage.offsetHeight;
      if (lockedHeight > 200) stage.style.minHeight = lockedHeight + 'px';

      const updateHizbMeta = () => {
        const metaPage = document.getElementById('zk-hizb-meta-page');
        const selEl = document.getElementById('zk-hizb-page-select');
        const prevBtn = document.getElementById('zk-hizb-prev-btn');
        const nextBtn = document.getElementById('zk-hizb-next-btn');

        if (metaPage) metaPage.textContent = `صفحہ ${toUr(p)} / ${toUr(maxP)}`;
        if (selEl) selEl.value = String(p);
        if (prevBtn) prevBtn.disabled = p <= 1;
        if (nextBtn) nextBtn.disabled = p >= maxP;
      };

      const startFlip = () => {
        hizbCurrentPage = p;
        saveHizbLastPage(day.key, p);
        updateHizbMeta();

        const missEl = document.getElementById('zk-hizb-missing');
        if (missEl) missEl.classList.add('hidden');
        baseImg.classList.remove('hidden');

        const oldLeaf = stage.querySelector('.zk-hizb-flip-leaf');
        if (oldLeaf) oldLeaf.remove();

        const leaf = document.createElement('div');
        leaf.className = 'zk-hizb-flip-leaf ' + direction;

        if (direction === 'forward') {
          baseImg.src = newSrc;
          baseImg.alt = `${day.label} صفحہ ${p}`;
          leaf.innerHTML = `<img src="${oldSrc}" alt="" /><div class="zk-hizb-flip-shadow"></div>`;
          stage.appendChild(leaf);
        } else {
          leaf.innerHTML = `<img src="${newSrc}" alt="" /><div class="zk-hizb-flip-shadow"></div>`;
          stage.appendChild(leaf);
        }

        setTimeout(() => {
          if (direction === 'backward') {
            baseImg.src = newSrc;
            baseImg.alt = `${day.label} صفحہ ${p}`;
          }
          leaf.remove();
          stage.style.minHeight = '';
          hizbIsFlipping = false;
          preloadHizbNearbyPages(day.key, p);
        }, 630);
      };

      const pre = new Image();
      let done = false;
      const runOnce = () => {
        if (done) return;
        done = true;
        startFlip();
      };
      pre.onload = runOnce;
      pre.onerror = runOnce;
      pre.src = newSrc;
      setTimeout(runOnce, 220);
    },
    hizbGoPage(num) {
      this.hizbTurnPage(num);
    },
    hizbStepPage(delta) {
      this.hizbTurnPage(hizbCurrentPage + delta);
    },
    hizbApplyTransform() {
      const img = document.getElementById('zk-hizb-img');
      const stage = document.getElementById('zk-hizb-stage');
      if (img) {
        img.style.transform = `translate3d(${hizbPanX}px, ${hizbPanY}px, 0) scale(${hizbZoom})`;
      }
      if (stage) {
        stage.style.touchAction = hizbZoom > 1.02 ? 'none' : 'pan-y';
      }
      const lbl = document.getElementById('zk-hizb-zoom-lbl');
      if (lbl) lbl.textContent = toUr(Math.round(hizbZoom * 100)) + '٪';
    },
    hizbZoomBy(delta) {
      hizbZoom = Math.max(1, Math.min(3.5, Number((hizbZoom + delta).toFixed(2))));
      if (hizbZoom <= 1.01) {
        hizbZoom = 1;
        hizbPanX = 0;
        hizbPanY = 0;
      }
      this.hizbApplyTransform();
    },
    hizbZoomReset() {
      hizbZoom = 1;
      hizbPanX = 0;
      hizbPanY = 0;
      this.hizbApplyTransform();
    },
    hizbToggleDone(catId) {
      const cur = getCount(catId);
      const next = cur >= 1 ? 0 : 1;
      setCount(catId, next);
      this.renderDetail();
      if (next === 1) notify('ماشاء اللہ! آج کا حزب الاعظم مکمل ہو گیا');
    },
    bindHizbStageEvents() {
      const stage = document.getElementById('zk-hizb-stage');
      if (!stage || stage.dataset.bound === '1') return;
      stage.dataset.bound = '1';

      let pinchStartDist = 0;
      let pinchStartZoom = 1;
      let dragStartX = 0;
      let dragStartY = 0;
      let panStartX = 0;
      let panStartY = 0;
      let isDragging = false;
      let swipeStartX = 0;
      let swipeStartY = 0;
      let lastTapTime = 0;

      const clampPan = () => {
        const img = document.getElementById('zk-hizb-img');
        if (!img || hizbZoom <= 1.01) {
          hizbPanX = 0;
          hizbPanY = 0;
          return;
        }
        const rect = img.getBoundingClientRect();
        const maxX = Math.max(80, (rect.width * 0.45));
        const maxY = Math.max(80, (rect.height * 0.45));
        hizbPanX = Math.max(-maxX, Math.min(maxX, hizbPanX));
        hizbPanY = Math.max(-maxY, Math.min(maxY, hizbPanY));
      };

      const touchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

      stage.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
          pinchStartDist = touchDist(e.touches[0], e.touches[1]);
          pinchStartZoom = hizbZoom;
          isDragging = false;
        } else if (e.touches.length === 1) {
          const now = Date.now();
          if (now - lastTapTime < 280) {
            if (hizbZoom > 1.1) {
              hizbZoom = 1;
              hizbPanX = 0;
              hizbPanY = 0;
            } else {
              hizbZoom = 2;
              hizbPanX = 0;
              hizbPanY = 0;
            }
            this.hizbApplyTransform();
            lastTapTime = 0;
            return;
          }
          lastTapTime = now;
          swipeStartX = e.touches[0].clientX;
          swipeStartY = e.touches[0].clientY;
          dragStartX = e.touches[0].clientX;
          dragStartY = e.touches[0].clientY;
          panStartX = hizbPanX;
          panStartY = hizbPanY;
          isDragging = true;
        }
      }, { passive: true });

      stage.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2 && pinchStartDist > 0) {
          e.preventDefault();
          const curDist = touchDist(e.touches[0], e.touches[1]);
          hizbZoom = Math.max(1, Math.min(3.5, pinchStartZoom * (curDist / pinchStartDist)));
          clampPan();
          this.hizbApplyTransform();
        } else if (e.touches.length === 1 && isDragging && hizbZoom > 1.02) {
          e.preventDefault();
          hizbPanX = panStartX + (e.touches[0].clientX - dragStartX);
          hizbPanY = panStartY + (e.touches[0].clientY - dragStartY);
          clampPan();
          this.hizbApplyTransform();
        }
      }, { passive: false });

      stage.addEventListener('touchend', (e) => {
        if (e.touches.length === 0) {
          if (isDragging && hizbZoom <= 1.02 && e.changedTouches.length === 1) {
            const dx = e.changedTouches[0].clientX - swipeStartX;
            const dy = e.changedTouches[0].clientY - swipeStartY;
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
              if (dx > 0) this.hizbStepPage(1);
              else this.hizbStepPage(-1);
            }
          }
          pinchStartDist = 0;
          isDragging = false;
        }
      }, { passive: true });

      // Mouse wheel & drag for laptop preview
      stage.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.hizbZoomBy(e.deltaY < 0 ? 0.2 : -0.2);
      }, { passive: false });

      stage.addEventListener('dblclick', () => {
        if (hizbZoom > 1.1) this.hizbZoomReset();
        else { hizbZoom = 2; hizbPanX = 0; hizbPanY = 0; this.hizbApplyTransform(); }
      });
    },
    selectBar(barId) {
      activeBarId = barId;
      this.renderDetail();
    },
    toggleFontDrawer() {
      fontDrawerOpen = !fontDrawerOpen;
      this.renderDetail();
    },
    changeFontSize(delta) {
      setFontSize(getFontSize() + delta);
      this.renderDetail();
    },
    setArabicFont(id) {
      localStorage.setItem(KEY_AR_FONT, id);
      this.renderDetail();
    },
    setUrduFont(id) {
      localStorage.setItem(KEY_UR_FONT, id);
      this.renderDetail();
    },

    /* ========= ترجمہ کھولنا / بند کرنا اور کاپی ========= */
    toggleDuaTrans(duaId) {
      expandedTranslations[duaId] = !expandedTranslations[duaId];
      this.renderDetail();
    },
    toggleScrollTrans() {
      scrollTransOpen = !scrollTransOpen;
      this.renderDetail();
    },
    copyText(rawEncoded) {
      const txt = decodeURIComponent(rawEncoded || '');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => notify('متن کاپی ہو گیا'));
      } else {
        notify('کاپی ہو گیا');
      }
    },

    /* ========= گنتی اور ٹک ========= */
    setExactCount(entryId, num) {
      setCount(entryId, num);
      this.renderDetail();
    },
    stepCount(entryId, target) {
      const cur = getCount(entryId);
      const next = cur + 1;
      setCount(entryId, next);
      this.renderDetail();
      if (next === target) notify('ماشاء اللہ! آج کا ہدف مکمل ہو گیا');
    },
    resumeScroll() {
      const cat = findActiveCategory();
      if (!cat) return;
      const pos = getSavedScroll(cat.id);
      if (pos > 20) {
        window.scrollTo({ top: pos, behavior: 'smooth' });
        notify('پچھلی جگہ پر پہنچ گئے');
      } else {
        notify('ابھی کوئی محفوظ مقام نہیں ہے');
      }
    },
    resetScrollTop() {
      const cat = findActiveCategory();
      if (cat) saveScrollPos(cat.id, 0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      notify('شروع سے پڑھیں');
    },

    /* ========= موڈل: نیا خانہ / نیا بار / نئی دعا / فضیلت ترمیم ========= */
    openModal(type, editId) {
      const admin = isAdminMode();
      const cat = (type === 'category' && editId) ? findCategoryById(editId) : findActiveCategory();

      if (type === 'fazeelat') {
        if (!admin) return;
        modalType = 'fazeelat';
        modalEditId = null;
      } else if (type === 'category') {
        if (editId && (!cat || !canModifyCategory(cat))) return;
        modalType = 'category';
        modalScope = editId ? cat._scope : (admin ? 'master' : 'personal');
        modalEditId = editId || null;

        formColor = editId ? cat.colorId : 'emerald';
        formIcon = editId ? cat.iconId : 'dua';
        formMode = editId ? cat.mode : 'cards';
      } else if (type === 'bar') {
        if (!canModifyCategory(cat) || cat.mode !== 'cards') return;
        modalType = 'bar';
        modalScope = cat._scope;
        modalEditId = editId || null;
      } else if (type === 'dua') {
        if (!canModifyCategory(cat) || cat.mode !== 'cards') return;
        modalType = 'dua';
        modalScope = cat._scope;
        modalEditId = editId || null;
      }

      this.renderModal();
      document.getElementById('zikr-add-modal').classList.remove('hidden');
    },
    closeModal() {
      const m = document.getElementById('zikr-add-modal');
      if (m) m.classList.add('hidden');
      modalType = null;
      modalEditId = null;
    },
    pickColor(cId) {
      formColor = cId;
      document.querySelectorAll('#zikr-add-modal .zk-swatch').forEach(el => {
        el.classList.toggle('active', el.getAttribute('data-cid') === cId);
      });
    },
    pickIcon(iId) {
      formIcon = iId;
      document.querySelectorAll('#zikr-add-modal .zk-icon-choice').forEach(el => {
        el.classList.toggle('active', el.getAttribute('data-iid') === iId);
      });
    },
    pickMode(m) {
      formMode = m;
      this.renderModal();
    },
    renderModal() {
      const m = document.getElementById('zikr-add-modal');
      const cat = (modalType === 'category' && modalEditId) ? findCategoryById(modalEditId) : findActiveCategory();

      if (modalType === 'fazeelat') {
        const faz = readFazeelat();
        m.innerHTML = `
          <div class="zk-modal-card">
            <div class="zk-m-title">فضیلتِ ذکر و وظائف میں ترمیم</div>
            <div>
              <label class="zk-m-lbl">کارڈ کا عنوان</label>
              <input id="zk-m-faztitle" class="zk-m-inp" type="text" value="${esc(faz.title)}" placeholder="مثلاً: فضیلتِ ذکر و وظائف" />
            </div>
            <div>
              <label class="zk-m-lbl">فضیلت یا مضمون (جتنا لکھیں گے، کارڈ اتنا ہی پھیل جائے گا)</label>
              <textarea id="zk-m-fazbody" class="zk-m-txt" rows="6" placeholder="ذکر، دعا یا وظیفے کی فضیلت یہاں لکھیں...">${esc(faz.body)}</textarea>
            </div>
            <div style="display:flex; gap:8px; margin-top:4px;">
              <button type="button" class="btn-primary" style="flex:1;" onclick="ZikrGridModule.submitModal()">محفوظ کریں</button>
              <button type="button" class="btn-outline" onclick="ZikrGridModule.closeModal()">منسوخ</button>
            </div>
          </div>
        `;
        return;
      }

      if (modalType === 'category') {
        const existing = modalEditId ? cat : null;
        const swatchesHtml = COLOR_THEMES.map(c =>
          `<button type="button" class="zk-swatch ${c.id === formColor ? 'active' : ''}" data-cid="${c.id}" style="background:${c.accent};" title="${c.name}" onclick="ZikrGridModule.pickColor('${c.id}')"></button>`
        ).join('');

        const iconsHtml = ICON_OPTIONS.map(ic =>
          `<button type="button" class="zk-icon-choice ${ic.id === formIcon ? 'active' : ''}" data-iid="${ic.id}" onclick="ZikrGridModule.pickIcon('${ic.id}')">
            ${ic.svg}
            <span>${ic.label}</span>
          </button>`
        ).join('');

        m.innerHTML = `
          <div class="zk-modal-card">
            <div class="zk-m-title">${existing ? 'وظیفہ خانہ میں ترمیم' : 'نیا وظیفہ / دعا خانہ شامل کریں'}</div>
            <div>
              <label class="zk-m-lbl">خانے کا نام</label>
              <input id="zk-m-title" class="zk-m-inp" type="text" value="${existing ? esc(existing.title) : ''}" placeholder="مثلاً: منزل، حزب البحر، سفری دعائیں..." />
            </div>

            ${!existing ? `
              <div>
                <label class="zk-m-lbl">کھلنے کا انداز منتخب کریں</label>
                <div class="zk-mode-grid">
                  <button type="button" class="zk-mode-btn ${formMode === 'cards' ? 'active' : ''}" onclick="ZikrGridModule.pickMode('cards')">کارڈز والی دعائیں (بارز کے ساتھ)</button>
                  <button type="button" class="zk-mode-btn ${formMode === 'scroll' ? 'active' : ''}" onclick="ZikrGridModule.pickMode('scroll')">لمبا صفحہ (سورت / ورد)</button>
                </div>
              </div>
            ` : ''}

            <div>
              <label class="zk-m-lbl">کنارے اور آئیکن کا رنگ</label>
              <div class="zk-swatches">${swatchesHtml}</div>
            </div>

            <div>
              <label class="zk-m-lbl">آئیکن منتخب کریں</label>
              <div class="zk-icons-grid">${iconsHtml}</div>
            </div>

            ${formMode === 'scroll' ? `
              <div>
                <label class="zk-m-lbl">روزانہ ہدف (گنتی)</label>
                <input id="zk-m-target" class="zk-m-inp" type="number" min="1" value="${existing ? existing.target : 1}" />
              </div>
              <div>
                <label class="zk-m-lbl">فائدہ و فضیلت</label>
                <textarea id="zk-m-benefit" class="zk-m-txt" rows="2" placeholder="فائدہ لکھیں...">${existing ? esc(existing.benefit) : ''}</textarea>
              </div>
              <div>
                <label class="zk-m-lbl">عربی عبارت</label>
                <textarea id="zk-m-arabic" class="zk-m-txt" rows="3" placeholder="مکمل عربی متن لکھیں یا پیسٹ کریں...">${existing ? esc(existing.arabic) : ''}</textarea>
              </div>
              <div>
                <label class="zk-m-lbl">اردو ترجمہ</label>
                <textarea id="zk-m-trans" class="zk-m-txt" rows="3" placeholder="اردو ترجمہ لکھیں...">${existing ? esc(existing.translation) : ''}</textarea>
              </div>
            ` : (!existing ? `
              <div>
                <label class="zk-m-lbl">پہلے بار (ٹیب) کا نام</label>
                <input id="zk-m-firstbar" class="zk-m-inp" type="text" placeholder="مثلاً: صبح کی دعائیں، مسنون دعائیں..." />
              </div>
            ` : '')}

            <div style="display:flex; gap:8px; margin-top:4px;">
              <button type="button" class="btn-primary" style="flex:1;" onclick="ZikrGridModule.submitModal()">محفوظ کریں</button>
              <button type="button" class="btn-outline" onclick="ZikrGridModule.closeModal()">منسوخ</button>
            </div>
            ${existing ? `<button type="button" style="background:none; border:none; color:#B42318; font-family:inherit; font-size:12.5px; font-weight:700; cursor:pointer; margin-top:2px;" onclick="ZikrGridModule.deleteModalItem()">اس پورے خانے کو حذف کریں</button>` : ''}
          </div>
        `;
      } else if (modalType === 'bar') {
        const bar = modalEditId ? (cat.bars || []).find(b => b.id === modalEditId) : null;
        m.innerHTML = `
          <div class="zk-modal-card">
            <div class="zk-m-title">${bar ? 'بار کا نام تبدیل کریں' : 'نیا بار (ٹیب) شامل کریں'}</div>
            <div>
              <label class="zk-m-lbl">بار کا نام</label>
              <input id="zk-m-barname" class="zk-m-inp" type="text" value="${bar ? esc(bar.name) : ''}" placeholder="مثلاً: صبح کی دعائیں، شام کی دعائیں، رات کی دعائیں..." />
            </div>
            <div style="display:flex; gap:8px; margin-top:4px;">
              <button type="button" class="btn-primary" style="flex:1;" onclick="ZikrGridModule.submitModal()">محفوظ کریں</button>
              <button type="button" class="btn-outline" onclick="ZikrGridModule.closeModal()">منسوخ</button>
            </div>
            ${bar && (cat.bars || []).length > 1 ? `<button type="button" style="background:none; border:none; color:#B42318; font-family:inherit; font-size:12.5px; font-weight:700; cursor:pointer; margin-top:2px;" onclick="ZikrGridModule.deleteModalItem()">اس بار کو حذف کریں</button>` : ''}
          </div>
        `;
      } else if (modalType === 'dua') {
        const bar = (cat.bars || []).find(b => b.id === activeBarId) || (cat.bars || [])[0];
        const dua = (modalEditId && bar) ? (bar.duas || []).find(d => d.id === modalEditId) : null;
        m.innerHTML = `
          <div class="zk-modal-card">
            <div class="zk-m-title">${dua ? 'دعا میں ترمیم کریں' : 'اس بار میں نئی دعا شامل کریں'}</div>
            <div style="display:grid; grid-template-columns: 1fr 90px; gap:8px;">
              <div>
                <label class="zk-m-lbl">دعا کا مختصر عنوان</label>
                <input id="zk-m-duatitle" class="zk-m-inp" type="text" value="${dua ? esc(dua.title) : ''}" placeholder="مثلاً: گھر سے نکلنے کی دعا" />
              </div>
              <div>
                <label class="zk-m-lbl">پڑھنے کی تعداد</label>
                <input id="zk-m-duatarget" class="zk-m-inp" type="number" min="1" value="${dua ? dua.target : 3}" />
              </div>
            </div>
            <div>
              <label class="zk-m-lbl">فائدہ (کارڈ میں سب سے اوپر نظر آئے گا)</label>
              <textarea id="zk-m-duabenefit" class="zk-m-txt" rows="2" placeholder="فائدہ اور فضیلت لکھیں...">${dua ? esc(dua.benefit) : ''}</textarea>
            </div>
            <div>
              <label class="zk-m-lbl">عربی عبارت</label>
              <textarea id="zk-m-duaarabic" class="zk-m-txt" rows="3" placeholder="عربی دعا لکھیں یا پیسٹ کریں...">${dua ? esc(dua.arabic) : ''}</textarea>
            </div>
            <div>
              <label class="zk-m-lbl">ترجمہ (ترجمہ بٹن دبانے پر کھلے گا)</label>
              <textarea id="zk-m-duatrans" class="zk-m-txt" rows="3" placeholder="اردو ترجمہ لکھیں...">${dua ? esc(dua.translation) : ''}</textarea>
            </div>
            <div style="display:flex; gap:8px; margin-top:4px;">
              <button type="button" class="btn-primary" style="flex:1;" onclick="ZikrGridModule.submitModal()">محفوظ کریں</button>
              <button type="button" class="btn-outline" onclick="ZikrGridModule.closeModal()">منسوخ</button>
            </div>
            ${dua ? `<button type="button" style="background:none; border:none; color:#B42318; font-family:inherit; font-size:12.5px; font-weight:700; cursor:pointer; margin-top:2px;" onclick="ZikrGridModule.deleteModalItem()">اس دعا کو حذف کریں</button>` : ''}
          </div>
        `;
      }
    },
    submitModal() {
      const cat = (modalType === 'category' && modalEditId) ? findCategoryById(modalEditId) : findActiveCategory();

      if (modalType === 'fazeelat') {
        const fTitle = (document.getElementById('zk-m-faztitle').value || '').trim() || DEFAULT_FAZEELAT.title;
        const fBody = (document.getElementById('zk-m-fazbody').value || '').trim();
        if (!fBody) { notify('براہِ کرم فضیلت یا مضمون درج کریں'); return; }
        writeFazeelat({ title: fTitle, body: fBody });
        this.closeModal();
        this.renderList();
        notify('فضیلت محفوظ ہو گئی');
        return;
      }

      if (modalType === 'category') {
        const title = (document.getElementById('zk-m-title').value || '').trim();
        if (!title) { notify('براہِ کرم خانے کا نام لکھیں'); return; }

        if (modalEditId && cat) {
          updateCategoryById(cat.id, cat._scope, old => {
            const updated = { ...old, title, colorId: formColor, iconId: formIcon };
            if (old.mode === 'scroll') {
              updated.target = Math.max(1, Number(document.getElementById('zk-m-target').value) || 1);
              updated.benefit = (document.getElementById('zk-m-benefit').value || '').trim();
              updated.arabic = (document.getElementById('zk-m-arabic').value || '').trim();
              updated.translation = (document.getElementById('zk-m-trans').value || '').trim();
            }
            return updated;
          });
        } else {
          const isMaster = modalScope === 'master';
          const newCat = {
            id: (isMaster ? 'mwz_' : 'pwz_') + Date.now(),
            title,
            mode: formMode,
            colorId: formColor,
            iconId: formIcon
          };
          if (formMode === 'scroll') {
            newCat.target = Math.max(1, Number(document.getElementById('zk-m-target').value) || 1);
            newCat.benefit = (document.getElementById('zk-m-benefit').value || '').trim();
            newCat.arabic = (document.getElementById('zk-m-arabic').value || '').trim();
            newCat.translation = (document.getElementById('zk-m-trans').value || '').trim();
            if (!newCat.arabic) { notify('براہِ کرم عربی عبارت ضرور لکھیں'); return; }
          } else {
            const firstBarName = (document.getElementById('zk-m-firstbar').value || '').trim() || 'مسنون دعائیں';
            newCat.bars = [{ id: 'bar_' + Date.now(), name: firstBarName, duas: [] }];
          }
          if (isMaster) {
            const list = readMasterItems();
            list.push(newCat);
            writeMasterItems(list);
          } else {
            const list = readPersonalItems();
            list.push(newCat);
            writePersonalItems(list);
          }
        }
      } else if (modalType === 'bar' && cat) {
        const name = (document.getElementById('zk-m-barname').value || '').trim();
        if (!name) { notify('براہِ کرم بار کا نام لکھیں'); return; }
        updateCategoryById(cat.id, cat._scope, old => {
          const bars = (old.bars || []).slice();
          if (modalEditId) {
            const idx = bars.findIndex(b => b.id === modalEditId);
            if (idx !== -1) bars[idx] = { ...bars[idx], name };
          } else {
            const newBarId = 'bar_' + Date.now();
            bars.push({ id: newBarId, name, duas: [] });
            activeBarId = newBarId;
          }
          return { ...old, bars };
        });
      } else if (modalType === 'dua' && cat) {
        const title = (document.getElementById('zk-m-duatitle').value || '').trim() || 'دعا';
        const target = Math.max(1, Number(document.getElementById('zk-m-duatarget').value) || 1);
        const benefit = (document.getElementById('zk-m-duabenefit').value || '').trim();
        const arabic = (document.getElementById('zk-m-duaarabic').value || '').trim();
        const translation = (document.getElementById('zk-m-duatrans').value || '').trim();
        if (!arabic) { notify('براہِ کرم عربی عبارت ضرور لکھیں'); return; }

        updateCategoryById(cat.id, cat._scope, old => {
          const bars = (old.bars || []).map(b => {
            if (b.id !== activeBarId) return b;
            const duas = (b.duas || []).slice();
            if (modalEditId) {
              const idx = duas.findIndex(d => d.id === modalEditId);
              if (idx !== -1) duas[idx] = { ...duas[idx], title, target, benefit, arabic, translation };
            } else {
              duas.push({ id: 'dua_' + Date.now(), title, target, benefit, arabic, translation });
            }
            return { ...b, duas };
          });
          return { ...old, bars };
        });
      }

      this.closeModal();
      if (activeCategoryId) this.renderDetail();
      else this.renderList();
      notify('محفوظ ہو گیا');
    },
    deleteModalItem() {
      const cat = (modalType === 'category' && modalEditId) ? findCategoryById(modalEditId) : findActiveCategory();
      if (!cat) return;

      if (modalType === 'category' && modalEditId) {
        if (!window.confirm('کیا آپ واقعی "' + (cat.title || 'اس خانے') + '" کو حذف کرنا چاہتے ہیں؟')) return;
        if (cat._scope === 'master') {
          if (!isAdminMode()) return;
          const list = readMasterItems();
          if (list.length <= 1) { notify('کم از کم ایک مرکزی خانہ موجود رہنا ضروری ہے'); return; }
          if (cat.mode === 'hizb' || cat.id === 'wz_hizb_azam') {
            try { localStorage.setItem(KEY_HIZB_REMOVED, '1'); } catch (e) {}
          }
          if (cat.mode === 'zaad' || cat.id === 'wz_zaad_momin') {
            try { localStorage.setItem(KEY_ZAAD_REMOVED, '1'); } catch (e) {}
          }
          writeMasterItems(list.filter(x => x.id !== modalEditId));
        } else {
          writePersonalItems(readPersonalItems().filter(x => x.id !== modalEditId));
        }
        const wasInsideDetail = !!activeCategoryId;
        this.closeModal();
        if (wasInsideDetail) this.backToList();
        else this.renderList();
        notify('خانہ حذف کر دیا گیا');
        return;
      } else if (modalType === 'bar' && modalEditId) {
        if (!window.confirm('کیا آپ واقعی اس بار اور اس کی دعاؤں کو حذف کرنا چاہتے ہیں؟')) return;
        updateCategoryById(cat.id, cat._scope, old => {
          const bars = (old.bars || []).filter(b => b.id !== modalEditId);
          activeBarId = bars[0] ? bars[0].id : null;
          return { ...old, bars };
        });
      } else if (modalType === 'dua' && modalEditId) {
        if (!window.confirm('کیا آپ واقعی اس دعا کو حذف کرنا چاہتے ہیں؟')) return;
        updateCategoryById(cat.id, cat._scope, old => {
          const bars = (old.bars || []).map(b =>
            b.id === activeBarId ? { ...b, duas: (b.duas || []).filter(d => d.id !== modalEditId) } : b
          );
          return { ...old, bars };
        });
      }

      this.closeModal();
      this.renderDetail();
      notify('حذف کر دیا گیا');
    },

    /* ========= صفحہ ۱: محراب ہیڈر + فضیلت کارڈ + سرچ بار + کارڈز گرڈ ========= */
    renderGridOnly() {
      const wrap = document.getElementById('zk-grid-container');
      if (!wrap) return;

      const all = getAllItems();
      const q = searchQuery.toLowerCase();
      const filtered = q ? all.filter(it => (it.title || '').toLowerCase().includes(q)) : all;

      wrap.innerHTML = filtered.map(it => {
        const theme = getTheme(it.colorId);
        const iconObj = getIcon(it.iconId);
        const prog = getCategoryProgress(it);
        const isDone = prog.total > 0 && prog.done >= prog.total;
        const canEditCard = canModifyCategory(it);

        return `
          <div class="zk-wcard" style="border-bottom-color:${theme.accent};" onclick="ZikrGridModule.openCategory('${esc(it.id)}')">
            ${canEditCard ? `<button type="button" class="zk-wcard-edit-btn" title="نام تبدیل یا حذف کریں" onclick="event.stopPropagation(); ZikrGridModule.openModal('category','${esc(it.id)}')">&#9998;</button>` : ''}
            ${it._scope === 'personal' ? '<span class="zk-wcard-personal">ذاتی</span>' : ''}
            ${prog.total > 0 ? `<span class="zk-wcard-count ${isDone ? 'done' : ''}">${toUr(prog.done)}/${toUr(prog.total)}</span>` : ''}
            <div class="zk-wcard-icon" style="background:${theme.soft}; color:${theme.accent};">
              ${iconObj.svg}
            </div>
            <div class="zk-wcard-name">${esc(it.title)}</div>
          </div>
        `;
      }).join('');
    },
    renderList() {
      const scr = document.getElementById('zikr-screen');
      if (!scr) return;

      const faz = readFazeelat();
      const admin = isAdminMode();

      scr.innerHTML = `
        <div class="zk-mihrab-wrap">
          <header class="zk-mihrab-header">
            <svg class="zk-mihrab-svg" viewBox="0 0 430 130" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="zkMihrabGeo" width="44" height="44" patternUnits="userSpaceOnUse">
                  <polygon points="22,3 27,17 41,22 27,27 22,41 17,27 3,22 17,17" fill="none" stroke="#E6C97A" stroke-width="0.65" opacity="0.16"/>
                </pattern>
                <linearGradient id="zkMihrabGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#E6C97A" stop-opacity="0.14"/>
                  <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.03"/>
                </linearGradient>
              </defs>
              <rect width="430" height="130" fill="url(#zkMihrabGeo)" />
              <path d="M 18 130 L 18 86 C 18 64, 48 60, 78 48 C 122 32, 168 22, 215 8 C 262 22, 308 32, 352 48 C 382 60, 412 64, 412 86 L 412 130 Z"
                    fill="url(#zkMihrabGlow)" stroke="#E6C97A" stroke-width="1.35" stroke-opacity="0.68"/>
              <path d="M 27 130 L 27 89 C 27 70, 54 66, 84 54 C 126 39, 170 29, 215 16 C 260 29, 304 39, 346 54 C 376 66, 403 70, 403 89 L 403 130"
                    fill="none" stroke="#E6C97A" stroke-width="0.7" stroke-opacity="0.38"/>
              <circle cx="215" cy="8" r="2.6" fill="#F2D785" opacity="0.85"/>
            </svg>

            <div class="zk-mihrab-top">
              <button type="button" class="zk-pill-btn" onclick="ZikrGridModule.backHome()">&#8594; واپس</button>
              <button type="button" class="zk-add-white-btn" onclick="ZikrGridModule.openModal('category')">+ نیا</button>
            </div>

            <div class="zk-mihrab-center">
              <div class="zk-mihrab-title">وظائف اور اذکار</div>
              <div class="zk-mihrab-sub">روزمرہ اذکار، مسنون دعائیں اور اوراد</div>
            </div>
          </header>
        </div>

        <div class="zk-fazeelat-wrap">
          <div class="zk-fazeelat-card">
            <div class="zk-faz-head">
              <div class="zk-faz-title">
                <span class="zk-faz-star">✦</span>
                <span>${esc(faz.title)}</span>
              </div>
              ${admin ? `<button type="button" class="zk-faz-edit-btn" onclick="ZikrGridModule.openModal('fazeelat')">&#9998; ترمیم</button>` : ''}
            </div>
            <div class="zk-faz-body">${esc(faz.body)}</div>
          </div>
        </div>

        <div class="zk-search-wrap">
          <div class="zk-search-box">
            <span style="color:#6D8277; font-size:15px;">🔍</span>
            <input type="text" class="zk-search-inp" value="${esc(searchQuery)}" placeholder="وظیفہ یا دعا تلاش کریں..." oninput="ZikrGridModule.onSearch(this.value)" />
          </div>
        </div>

        <div id="zk-grid-container" class="zk-grid3"></div>
      `;
      this.renderGridOnly();
    },

    /* ========= صفحہ ۲: اندرونی منظر (کارڈز والی دعائیں یا لمبا مسلسل صفحہ) ========= */
    renderDetail() {
      const scr = document.getElementById('zikr-read-screen');
      const cat = findActiveCategory();
      if (!scr || !cat) return;

      const canEdit = canModifyCategory(cat);

      if (cat.mode === 'hizb') {
        this.renderHizbView(scr, cat, canEdit);
        return;
      }

      const fSize = getFontSize();
      const arFont = getArabicFont();
      const urFont = getUrduFont();

      const arPills = ARABIC_FONTS.map(f =>
        `<button type="button" class="zk-fpill ${f.id === arFont.id ? 'active' : ''}" onclick="ZikrGridModule.setArabicFont('${f.id}')">${f.label}</button>`
      ).join('');

      const urPills = URDU_FONTS.map(f =>
        `<button type="button" class="zk-fpill ${f.id === urFont.id ? 'active' : ''}" onclick="ZikrGridModule.setUrduFont('${f.id}')">${f.label}</button>`
      ).join('');

      const fontDrawerHtml = fontDrawerOpen ? `
        <div class="zk-font-drawer">
          <div class="zk-font-row">
            <span class="zk-font-lbl">عربی خط:</span>
            <div class="zk-font-pills">${arPills}</div>
          </div>
          <div class="zk-font-row">
            <span class="zk-font-lbl">اردو خط:</span>
            <div class="zk-font-pills">${urPills}</div>
          </div>
        </div>
      ` : '';

      let barsRowHtml = '';
      let contentHtml = '';

      if (cat.mode === 'cards') {
        const bars = cat.bars || [];
        if (!bars.some(b => b.id === activeBarId) && bars[0]) activeBarId = bars[0].id;
        const curBar = bars.find(b => b.id === activeBarId) || bars[0];

        const barPills = bars.map(b =>
          `<button type="button" class="zk-bar-pill ${curBar && b.id === curBar.id ? 'active' : ''}" onclick="ZikrGridModule.selectBar('${esc(b.id)}')">${esc(b.name)}</button>`
        ).join('');

        barsRowHtml = `
          <div class="zk-bars-row">
            ${barPills}
            ${canEdit ? `<button type="button" class="zk-bar-plus" title="نیا بار شامل کریں" onclick="ZikrGridModule.openModal('bar')">+</button>` : ''}
          </div>
        `;

        const duas = curBar ? (curBar.duas || []) : [];
        const duasHtml = duas.map(d => {
          const cnt = getCount(d.id);
          const isDone = cnt >= d.target;
          const isOpenTrans = !!expandedTranslations[d.id];

          let tickControlHtml = '';
          if (d.target === 1) {
            tickControlHtml = `
              <button type="button" class="zk-tick-btn ${isDone ? 'done' : ''}" onclick="ZikrGridModule.setExactCount('${esc(d.id)}', ${isDone ? 0 : 1})">
                ${isDone ? '✓ پڑھ لیا' : '✓ ۱ مرتبہ پڑھ لیا'}
              </button>
            `;
          } else {
            const steps = [];
            for (let i = 1; i <= Math.min(d.target, 5); i++) {
              steps.push(`<button type="button" class="zk-tick-btn ${cnt >= i ? 'done' : ''}" onclick="ZikrGridModule.setExactCount('${esc(d.id)}', ${i})">${toUr(i)}</button>`);
            }
            tickControlHtml = `
              <div class="zk-tick-pills">
                ${steps.join('')}
                <button type="button" class="zk-tick-btn ${isDone ? 'done' : ''}" onclick="ZikrGridModule.stepCount('${esc(d.id)}', ${d.target})">
                  ${toUr(cnt)} / ${toUr(d.target)} (+۱)
                </button>
              </div>
            `;
          }

          return `
            <div class="zk-dua-card">
              <div class="zk-dc-top">
                <span class="zk-dc-title">${esc(d.title)}</span>
                <div class="zk-dc-actions">
                  ${canEdit ? `<button type="button" class="zk-soft-btn" onclick="ZikrGridModule.openModal('dua','${esc(d.id)}')">ترمیم ✎</button>` : ''}
                  <button type="button" class="zk-soft-btn" onclick="ZikrGridModule.copyText('${encodeURIComponent(d.arabic)}')">کاپی</button>
                </div>
              </div>

              ${d.benefit ? `<div class="zk-benefit-box" style="font-family:${urFont.family};">${esc(d.benefit)}</div>` : ''}

              <div class="zk-dc-arabic" style="font-family:${arFont.family}; font-size:${fSize}px;">${esc(d.arabic)}</div>

              ${d.translation ? `
                <button type="button" class="zk-trans-toggle" onclick="ZikrGridModule.toggleDuaTrans('${esc(d.id)}')">
                  ${isOpenTrans ? 'ترجمہ بند کریں ▲' : 'ترجمہ دیکھیں ▼'}
                </button>
                ${isOpenTrans ? `<div class="zk-trans-box" style="font-family:${urFont.family}; font-size:${Math.max(14, fSize - 7)}px;">${esc(d.translation)}</div>` : ''}
              ` : ''}

              <div class="zk-dc-footer">
                ${tickControlHtml}
                <button type="button" class="zk-reset-btn" title="صفر کریں" onclick="ZikrGridModule.setExactCount('${esc(d.id)}', 0)">↺</button>
              </div>
            </div>
          `;
        }).join('');

        contentHtml = `
          <div class="zk-cards-body">
            ${canEdit ? `
              <div class="zk-bar-ctrl-strip" style="flex-wrap:wrap;">
                <div style="display:flex; gap:6px; align-items:center;">
                  <button type="button" class="zk-soft-btn" onclick="ZikrGridModule.openModal('category','${esc(cat.id)}')">خانہ ترمیم ✎</button>
                  <button type="button" class="zk-soft-btn" onclick="ZikrGridModule.openModal('bar','${esc(curBar ? curBar.id : '')}')">بار ترمیم ✎</button>
                </div>
                <button type="button" class="btn-primary" style="padding:6px 14px; font-size:12.5px;" onclick="ZikrGridModule.openModal('dua')">+ نئی دعا شامل کریں</button>
              </div>
            ` : ''}
            ${duasHtml || '<div style="text-align:center; color:#6B8075; padding:26px 10px; font-size:13.5px;">اس بار میں ابھی کوئی دعا شامل نہیں کی گئی۔</div>'}
          </div>
        `;
      } else {
        const cnt = getCount(cat.id);
        const savedPos = getSavedScroll(cat.id);

        contentHtml = `
          <div class="zk-resume-bar">
            <button type="button" class="zk-resume-btn" onclick="ZikrGridModule.resumeScroll()">🔖 پچھلی جگہ سے جاری${savedPos > 20 ? '' : ' (محفوظ نہیں)'}</button>
            <button type="button" class="zk-resume-btn" onclick="ZikrGridModule.resetScrollTop()">شروع سے پڑھیں ✕</button>
          </div>

          <div class="zk-scroll-sheet">
            <div class="zk-dc-top">
              ${cat.translation ? `
                <button type="button" class="zk-trans-toggle" onclick="ZikrGridModule.toggleScrollTrans()">
                  ${scrollTransOpen ? 'ترجمہ بند کریں ▲' : 'ترجمہ دیکھیں ▼'}
                </button>
              ` : '<span></span>'}
              <div class="zk-dc-actions">
                ${canEdit ? `<button type="button" class="zk-soft-btn" onclick="ZikrGridModule.openModal('category','${esc(cat.id)}')">ترمیم ✎</button>` : ''}
                <button type="button" class="zk-soft-btn" onclick="ZikrGridModule.copyText('${encodeURIComponent(cat.arabic)}')">کاپی</button>
              </div>
            </div>

            ${cat.benefit ? `<div class="zk-benefit-box" style="font-family:${urFont.family};">${esc(cat.benefit)}</div>` : ''}

            <div class="zk-dc-arabic" style="font-family:${arFont.family}; font-size:${fSize}px;">${esc(cat.arabic)}</div>

            ${(cat.translation && scrollTransOpen) ? `
              <div class="zk-trans-box" style="font-family:${urFont.family}; font-size:${Math.max(14, fSize - 7)}px;">${esc(cat.translation)}</div>
            ` : ''}
          </div>

          <div class="zk-bottom-dock">
            <div class="zk-dock-pill">آج کی گنتی: ${toUr(cnt)} / ${toUr(cat.target)}</div>
            <button type="button" class="zk-dock-main" onclick="ZikrGridModule.stepCount('${esc(cat.id)}', ${cat.target})">+ ایک بار پڑھ لیا</button>
            <button type="button" class="zk-reset-btn" title="صفر کریں" onclick="ZikrGridModule.setExactCount('${esc(cat.id)}', 0)">↺</button>
          </div>
        `;
      }

      scr.innerHTML = `
        <header class="zk-header">
          <svg class="zk-hdr-geo" viewBox="0 0 430 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="zkReadGeo" width="38" height="38" patternUnits="userSpaceOnUse">
                <polygon points="19,2 24,14 36,19 24,24 19,36 14,24 2,19 14,14" fill="none" stroke="#E6C97A" stroke-width="0.9"/>
              </pattern>
            </defs>
            <rect width="430" height="120" fill="url(#zkReadGeo)" />
          </svg>

          <div class="zk-hdr-row">
            <button type="button" class="zk-pill-btn" onclick="ZikrGridModule.backToList()">&#8594; واپس</button>
            <div class="zk-hdr-title">${esc(cat.title)}</div>
            <div class="zk-tool-strip">
              <button type="button" class="zk-mini-tool ${fontDrawerOpen ? 'active' : ''}" onclick="ZikrGridModule.toggleFontDrawer()">فونٹ</button>
              <button type="button" class="zk-mini-tool" onclick="ZikrGridModule.changeFontSize(2)">A+</button>
              <button type="button" class="zk-mini-tool" onclick="ZikrGridModule.changeFontSize(-2)">A-</button>
            </div>
          </div>

          ${barsRowHtml}
        </header>

        ${fontDrawerHtml}
        ${contentHtml}
      `;
    },

    /* ========= حزب الاعظم: دنوں کی فہرست اور قرآن نما آف لائن ریڈر ========= */
    renderHizbView(scr, cat, canEdit) {
      const todayDay = getTodayHizbDay();
      const isTodayDone = getCount(cat.id) >= 1;

      if (!hizbActiveDay) {
        const todayTotal = getHizbPageCount(todayDay.key);
        const todaySaved = getHizbLastPage(todayDay.key);

        const daysHtml = HIZB_DAYS.map(d => {
          const totalP = getHizbPageCount(d.key);
          const savedP = getHizbLastPage(d.key);
          const isToday = d.key === todayDay.key;
          return `
            <div class="zk-hizb-day-card ${isToday ? 'today' : ''}" onclick="ZikrGridModule.openHizbDay('${d.key}')">
              <div class="zk-hizb-day-top">
                <span class="zk-hizb-day-title">${d.label}</span>
                <span class="zk-hizb-day-pill ${isToday ? 'today' : ''}">${isToday ? 'آج' : toUr(totalP) + ' صفحے'}</span>
              </div>
              <div class="zk-hizb-day-manzil">${d.manzil}</div>
              <div class="zk-hizb-day-meta">${savedP > 1 ? ('آخری صفحہ: ' + toUr(savedP) + ' / ' + toUr(totalP)) : (toUr(totalP) + ' صفحات')}</div>
            </div>
          `;
        }).join('');

        scr.innerHTML = `
          <header class="zk-header">
            <svg class="zk-hdr-geo" viewBox="0 0 430 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="zkHizbGeo" width="38" height="38" patternUnits="userSpaceOnUse">
                  <polygon points="19,2 24,14 36,19 24,24 19,36 14,24 2,19 14,14" fill="none" stroke="#E6C97A" stroke-width="0.9"/>
                </pattern>
              </defs>
              <rect width="430" height="120" fill="url(#zkHizbGeo)" />
            </svg>
            <div class="zk-hdr-row">
              <button type="button" class="zk-pill-btn" onclick="ZikrGridModule.backToList()">&#8594; واپس</button>
              <div class="zk-hdr-title">${esc(cat.title)}</div>
              ${canEdit ? `<button type="button" class="zk-pill-btn" onclick="ZikrGridModule.openModal('category','${esc(cat.id)}')">&#9998; ترمیم</button>` : '<span style="width:52px;"></span>'}
            </div>
          </header>

          <div class="zk-hizb-wrap zk-hizb-soft-in">
            <div class="zk-hizb-today-card">
              <div>
                <span class="zk-hizb-today-badge">✦ آج کی منزل</span>
                <div class="zk-hizb-today-name">${todayDay.label} — ${todayDay.manzil}</div>
                <div class="zk-hizb-today-sub">${todaySaved > 1 ? ('صفحہ ' + toUr(todaySaved) + ' / ' + toUr(todayTotal) + ' سے جاری رکھیں') : ('کل ' + toUr(todayTotal) + ' صفحات')}</div>
              </div>
              <button type="button" class="zk-hizb-open-btn" onclick="ZikrGridModule.openHizbDay('${todayDay.key}')">پڑھیں &#8592;</button>
            </div>

            <div class="zk-hizb-days-grid">
              ${daysHtml}
            </div>
          </div>
        `;
        return;
      }

      const day = getHizbDayObj(hizbActiveDay) || todayDay;
      const maxP = getHizbPageCount(day.key);
      if (hizbCurrentPage > maxP) hizbCurrentPage = maxP;
      if (hizbCurrentPage < 1) hizbCurrentPage = 1;

      const imgUrl = getHizbPageUrl(day.key, hizbCurrentPage);

      let optionsHtml = '';
      for (let i = 1; i <= maxP; i++) {
        optionsHtml += `<option value="${i}" ${i === hizbCurrentPage ? 'selected' : ''}>صفحہ ${toUr(i)} / ${toUr(maxP)}</option>`;
      }

      scr.innerHTML = `
        <header class="zk-header" style="padding:10px 12px 11px;">
          <div class="zk-hdr-row">
            <button type="button" class="zk-pill-btn" onclick="ZikrGridModule.backToHizbDays()">&#8594; دن</button>
            <div class="zk-hdr-title" style="font-size:14.5px;">${day.label} — ${day.manzil}</div>
            <div class="zk-tool-strip">
              <button type="button" class="zk-mini-tool" onclick="ZikrGridModule.hizbZoomBy(-0.25)">-</button>
              <button type="button" id="zk-hizb-zoom-lbl" class="zk-mini-tool" onclick="ZikrGridModule.hizbZoomReset()">${toUr(Math.round(hizbZoom * 100))}٪</button>
              <button type="button" class="zk-mini-tool" onclick="ZikrGridModule.hizbZoomBy(0.25)">+</button>
            </div>
          </div>
        </header>

        <div class="zk-hizb-reader-shell" oncontextmenu="return false">
          <div class="zk-hizb-frame" oncontextmenu="return false">
            <div class="zk-hizb-meta">
              <span>${day.label}</span>
              <span id="zk-hizb-meta-page">صفحہ ${toUr(hizbCurrentPage)} / ${toUr(maxP)}</span>
              <span>${day.manzil}</span>
            </div>

            <div id="zk-hizb-stage" class="zk-hizb-stage" oncontextmenu="return false">
              <img id="zk-hizb-img" class="zk-hizb-page-img" src="${esc(imgUrl)}" alt="${esc(day.label)} صفحہ ${hizbCurrentPage}" draggable="false" oncontextmenu="return false" />
              <div id="zk-hizb-missing" class="zk-hizb-missing hidden">
                <div style="font-weight:800; font-size:15px; color:#0F5132; margin-bottom:6px;">صفحہ دستیاب نہیں</div>
                <div>حزب الاعظم کے صفحات (<code>hizb_pages/${esc(day.key)}/p${pad3(hizbCurrentPage)}.webp</code>) ابھی فولڈر میں شامل نہیں کیے گئے۔ لیپ ٹاپ پر حزب الاعظم کی تیاری والی کمانڈ چلا کر دوبارہ چیک کریں۔</div>
              </div>
            </div>
          </div>
        </div>

        <div class="zk-hizb-nav-dock">
          <button type="button" id="zk-hizb-prev-btn" class="zk-hizb-nav-btn" ${hizbCurrentPage <= 1 ? 'disabled' : ''} onclick="ZikrGridModule.hizbStepPage(-1)">&#8594; پچھلا صفحہ</button>
          <select id="zk-hizb-page-select" class="zk-hizb-page-select" onchange="ZikrGridModule.hizbTurnPage(this.value)">
            ${optionsHtml}
          </select>
          <button type="button" id="zk-hizb-next-btn" class="zk-hizb-nav-btn" ${hizbCurrentPage >= maxP ? 'disabled' : ''} onclick="ZikrGridModule.hizbStepPage(1)">اگلا صفحہ &#8592;</button>
          <button type="button" class="zk-hizb-done-btn ${isTodayDone ? 'done' : ''}" onclick="ZikrGridModule.hizbToggleDone('${esc(cat.id)}')">${isTodayDone ? '✓ مکمل' : 'مکمل'}</button>
        </div>
      `;

      const imgEl = document.getElementById('zk-hizb-img');
      const missEl = document.getElementById('zk-hizb-missing');
      if (imgEl && missEl) {
        imgEl.onerror = function () {
          imgEl.classList.add('hidden');
          missEl.classList.remove('hidden');
        };
      }

      this.hizbApplyTransform();
      this.bindHizbStageEvents();

      // Preload next & previous pages for instant turn
      if (hizbCurrentPage < maxP) { const nImg = new Image(); nImg.src = getHizbPageUrl(day.key, hizbCurrentPage + 1); }
      if (hizbCurrentPage > 1) { const pImg = new Image(); pImg.src = getHizbPageUrl(day.key, hizbCurrentPage - 1); }
    }
  };

  window.addEventListener('scroll', function () {
    const readScr = document.getElementById('zikr-read-screen');
    const cat = findActiveCategory();
    if (readScr && !readScr.classList.contains('hidden') && cat && cat.mode === 'scroll') {
      saveScrollPos(cat.id, window.scrollY);
    }
  }, { passive: true });

  document.addEventListener('click', function (e) {
    const tile = e.target.closest('.tile-wazaif, [data-mod="wazaif"]');
    if (!tile) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    try { window.ZikrGridModule.open(); } catch (err) { console.error('Zikr open err:', err); }
  }, true);
})();