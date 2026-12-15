(function () {
  const KEY_THEME = 'muhasaba_theme_mode_v1';
  const KEY_LANG = 'muhasaba_app_lang_v1';

  const LANG_TEXT = {
    ur: {
      dir: 'rtl',
      appTitle: 'محاسبۂ زندگی',
      salam: 'السلام علیکم ورحمۃ اللہ وبرکاتہ',
      adminRole: 'ایڈمن',
      userRole: 'صارف',
      adminWelcome: 'خوش آمدید، منتظمِ اعلیٰ',
      welcomePrefix: 'خوش آمدید، ',
      adviceTitle: 'آج کی نصیحت',
      editBtn: 'ترمیم',
      dateTag: 'آج کی تاریخ',
      openCalBtn: 'کیلنڈر کھولیں',
      dailyHeading: 'روزمرہ اعمال و محاسبہ',
      adminHeading: 'ایڈمن کنٹرول',
      tileNamaz: 'نماز',
      tileWazaif: 'وظائف',
      tileQaza: 'میزانِ قضا',
      tileNaseehat: 'نصیحتیں',
      tileMashwara: 'مشورہ و پیغامات',
      tileNotes: 'یادداشت',
      tileHuqooq: 'واجبی حقوق',
      tileHuqooqSub: 'دین و دنیا کے حقوق کا خیال رکھیں',
      notifTitle: 'نوٹیفیکشن',
      adminAhwal: 'احوال',
      adminIjtimai: 'اجتماعی روداد',
      adminSathi: 'نیا ساتھی',
      adminQna: 'سوال و جواب',
      navHome: 'ہوم',
      navRecord: 'ریکارڈ',
      navProfile: 'پروفائل',
      navAbout: 'اباؤٹ',
      menuSwitchToAdmin: 'ایڈمن حیثیت میں جائیں',
      menuSwitchToUser: 'صارف حیثیت میں جائیں',
      menuOtherAccount: 'دوسرے اکاؤنٹ سے لاگ ان',
      menuLockApp: 'ایپ لاک کریں',
      menuLangLabel: 'زبان تبدیل کریں',
      menuDarkOn: 'ڈارک موڈ فعال کریں',
      menuLightOn: 'لائٹ موڈ فعال کریں',
      langToast: 'زبان اردو منتخب ہو گئی'
    },
    ar: {
      dir: 'rtl',
      appTitle: 'محاسبة النفس',
      salam: 'السلام عليكم ورحمة الله وبركاته',
      adminRole: 'المشرف',
      userRole: 'مستخدم',
      adminWelcome: 'أهلاً بك، المشرف العام',
      welcomePrefix: 'أهلاً بك، ',
      adviceTitle: 'نصيحة اليوم',
      editBtn: 'تعديل',
      dateTag: 'تاريخ اليوم',
      openCalBtn: 'فتح التقويم',
      dailyHeading: 'الأعمال اليومية والمحاسبة',
      adminHeading: 'لوحة المشرف',
      tileNamaz: 'الصلوات',
      tileWazaif: 'الأوراد والأذكار',
      tileQaza: 'ميزان القضاء',
      tileNaseehat: 'النصائح',
      tileMashwara: 'الاستشارة والرسائل',
      tileNotes: 'مذكراتي',
      tileHuqooq: 'الحقوق الواجبة',
      tileHuqooqSub: 'رعاية حقوق الله وحقوق العباد',
      notifTitle: 'الإشعارات والتحديثات',
      adminAhwal: 'أحوال المنتسبين',
      adminIjtimai: 'التقرير الجماعي',
      adminSathi: 'إضافة منتسب',
      adminQna: 'الأسئلة والأجوبة',
      navHome: 'الرئيسية',
      navRecord: 'السجل',
      navProfile: 'الملف الشخصي',
      navAbout: 'حول التطبيق',
      menuSwitchToAdmin: 'التبديل إلى المشرف',
      menuSwitchToUser: 'التبديل إلى مستخدم',
      menuOtherAccount: 'تسجيل الدخول بحساب آخر',
      menuLockApp: 'قفل التطبيق',
      menuLangLabel: 'تغيير اللغة',
      menuDarkOn: 'الوضع الليلي',
      menuLightOn: 'الوضع النهاري',
      langToast: 'تم تغيير اللغة إلى العربية'
    },
    en: {
      dir: 'ltr',
      appTitle: 'Muhasaba-e-Zindagi',
      salam: 'Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh',
      adminRole: 'Admin',
      userRole: 'User',
      adminWelcome: 'Welcome, Admin',
      welcomePrefix: 'Welcome, ',
      adviceTitle: "Today's Naseehat",
      editBtn: 'Edit',
      dateTag: "Today's Date",
      openCalBtn: 'Open Calendar',
      dailyHeading: 'Daily Deeds & Muhasaba',
      adminHeading: 'Admin Controls',
      tileNamaz: 'Salah',
      tileWazaif: 'Wazaif',
      tileQaza: 'Qaza Tracker',
      tileNaseehat: 'Naseehat',
      tileMashwara: 'Guidance & Q&A',
      tileNotes: 'Notes',
      tileHuqooq: 'Obligatory Rights',
      tileHuqooqSub: 'Fulfill rights of Deen & fellow beings',
      notifTitle: 'Notifications',
      adminAhwal: "Members' Status",
      adminIjtimai: 'Collective Report',
      adminSathi: 'Add Member',
      adminQna: 'Q&A Inbox',
      navHome: 'Home',
      navRecord: 'Record',
      navProfile: 'Profile',
      navAbout: 'About',
      menuSwitchToAdmin: 'Switch to Admin Mode',
      menuSwitchToUser: 'Switch to User Mode',
      menuOtherAccount: 'Switch Account (Login)',
      menuLockApp: 'Lock App',
      menuLangLabel: 'Change Language',
      menuDarkOn: 'Switch to Dark Mode',
      menuLightOn: 'Switch to Light Mode',
      langToast: 'Language changed to English'
    },
    ta: {
      dir: 'ltr',
      appTitle: 'முஹாசப-எ-ஜிந்தகி',
      salam: 'அஸ்ஸலாமு அலைக்கும் வரஹ்மத்துல்லாஹி வபரக்காத்துஹு',
      adminRole: 'நிர்வாகி',
      userRole: 'பயனர்',
      adminWelcome: 'வரவேற்கிறோம், நிர்வாகி',
      welcomePrefix: 'வரவேற்கிறோம், ',
      adviceTitle: 'இன்றைய நசீஹத்',
      editBtn: 'திருத்து',
      dateTag: 'இன்றைய தேதி',
      openCalBtn: 'நாட்காட்டி',
      dailyHeading: 'தினசரி அமல்கள் & முஹாசபா',
      adminHeading: 'நிர்வாகக் கட்டுப்பாடு',
      tileNamaz: 'தொழுகை',
      tileWazaif: 'வசாயிஃப்',
      tileQaza: 'கழா கணக்கு',
      tileNaseehat: 'நசீஹத்',
      tileMashwara: 'ஆலோசனை & செய்திகள்',
      tileNotes: 'குறிப்புகள்',
      tileHuqooq: 'கடமையான உரிமைகள்',
      tileHuqooqSub: 'மார்க்க மற்றும் மனித உரிமைகளைப் பேணுங்கள்',
      notifTitle: 'அறிவிப்புகள்',
      adminAhwal: 'உறுப்பினர் நிலை',
      adminIjtimai: 'கூட்டு அறிக்கை',
      adminSathi: 'புதிய உறுப்பினர்',
      adminQna: 'கேள்வி & பதில்',
      navHome: 'முகப்பு',
      navRecord: 'பதிவு',
      navProfile: 'சுயவிவரம்',
      navAbout: 'பற்றி',
      menuSwitchToAdmin: 'நிர்வாகி நிலைக்கு மாறு',
      menuSwitchToUser: 'பயனர் நிலைக்கு மாறு',
      menuOtherAccount: 'வேறு கணக்கில் உள்நுழை',
      menuLockApp: 'செயலியைப் பூட்டு',
      menuLangLabel: 'மொழியை மாற்று',
      menuDarkOn: 'இருண்ட பயன்முறை',
      menuLightOn: 'ஒளி பயன்முறை',
      langToast: 'தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டது'
    },
    kn: {
      dir: 'ltr',
      appTitle: 'ಮುಹಾಸಬ-ಎ-ಜಿಂದಗಿ',
      salam: 'ಅಸ್ಸಲಾಮು ಅಲೈಕುಂ ವರಹ್ಮತುಲ್ಲಾಹಿ ವಬರಕಾತುಹು',
      adminRole: 'ಅಡ್ಮಿನ್',
      userRole: 'ಬಳಕೆದಾರ',
      adminWelcome: 'ಸ್ವಾಗತ, ಅಡ್ಮಿನ್',
      welcomePrefix: 'ಸ್ವಾಗತ, ',
      adviceTitle: 'ಇಂದಿನ ನಸೀಹತ್',
      editBtn: 'ತಿದ್ದುಪಡಿ',
      dateTag: 'ಇಂದಿನ ದಿನಾಂಕ',
      openCalBtn: 'ಕ್ಯಾಲೆಂಡರ್ ತೆರೆಯಿರಿ',
      dailyHeading: 'ದೈನಂದಿನ ಅಮಲ್ ಮತ್ತು ಮುಹಾಸಬ',
      adminHeading: 'ಅಡ್ಮಿನ್ ನಿಯಂತ್ರಣ',
      tileNamaz: 'ನಮಾಜ್',
      tileWazaif: 'ವಝಾಯಿಫ್',
      tileQaza: 'ಖಝಾ ಲೆಕ್ಕ',
      tileNaseehat: 'ನಸೀಹತ್',
      tileMashwara: 'ಸಲಹೆ ಮತ್ತು ಸಂದೇಶ',
      tileNotes: 'ಟಿಪ್ಪಣಿಗಳು',
      tileHuqooq: 'ಕಡ್ಡಾಯ ಹಕ್ಕುಗಳು',
      tileHuqooqSub: 'ದೀನ್ ಮತ್ತು ಮಾನವ ಹಕ್ಕುಗಳನ್ನು ಕಾಪಾಡಿ',
      notifTitle: 'ಅಧಿಸೂಚನೆಗಳು',
      adminAhwal: 'ಸದಸ್ಯರ ಸ್ಥಿತಿ',
      adminIjtimai: 'ಸಾಮೂಹಿಕ ವರದಿ',
      adminSathi: 'ಹೊಸ ಸದಸ್ಯರು',
      adminQna: 'ಪ್ರಶ್ನೋತ್ತರ',
      navHome: 'ಮುಖಪುಟ',
      navRecord: 'ದಾಖಲೆ',
      navProfile: 'ಪ್ರೊಫೈಲ್',
      navAbout: 'ಬಗ್ಗೆ',
      menuSwitchToAdmin: 'ಅಡ್ಮಿನ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ',
      menuSwitchToUser: 'ಬಳಕೆದಾರ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ',
      menuOtherAccount: 'ಬೇರೆ ಖಾತೆಯಿಂದ ಲಾಗಿನ್',
      menuLockApp: 'ಆ್ಯಪ್ ಲಾಕ್ ಮಾಡಿ',
      menuLangLabel: 'ಭಾಷೆ ಬದಲಿಸಿ',
      menuDarkOn: 'ಡಾರ್ಕ್ ಮೋಡ್ ಆನ್ ಮಾಡಿ',
      menuLightOn: 'ಲೈಟ್ ಮೋಡ್ ಆನ್ ಮಾಡಿ',
      langToast: 'ಕನ್ನಡ ಭಾಷೆ ಆಯ್ಕೆಯಾಗಿದೆ'
    },
    te: {
      dir: 'ltr',
      appTitle: 'ముహాసబా-ఎ-జిందగీ',
      salam: 'అస్సలాము అలైకుం వరహ్మతుల్లాహి వబరకాతుహు',
      adminRole: 'అడ్మిన్',
      userRole: 'వినియోగదారు',
      adminWelcome: 'స్వాగతం, అడ్మిన్',
      welcomePrefix: 'స్వాగతం, ',
      adviceTitle: 'నేటి నసీహత్',
      editBtn: 'మార్చు',
      dateTag: 'నేటి తేదీ',
      openCalBtn: 'క్యాలెండర్ తెరవండి',
      dailyHeading: 'రోజువారీ అమల్స్ & ముహాసబా',
      adminHeading: 'అడ్మిన్ నియంత్రణ',
      tileNamaz: 'నమాజ్',
      tileWazaif: 'వజాయిఫ్',
      tileQaza: 'ఖజా లెక్క',
      tileNaseehat: 'నసీహత్',
      tileMashwara: 'సలహా & సందేశాలు',
      tileNotes: 'నోట్స్',
      tileHuqooq: 'తప్పనిసరి హక్కులు',
      tileHuqooqSub: 'దీన్ మరియు మానవ హక్కులను కాపాడండి',
      notifTitle: 'నోటిఫికేషన్లు',
      adminAhwal: 'సభ్యుల స్థితి',
      adminIjtimai: 'సమిష్టి నివేదిక',
      adminSathi: 'కొత్త సభ్యుడు',
      adminQna: 'ప్రశ్నలు & జవాబులు',
      navHome: 'హోమ్',
      navRecord: 'రికార్డ్',
      navProfile: 'ప్రొఫైల్',
      navAbout: 'గురించి',
      menuSwitchToAdmin: 'అడ్మిన్ మోడ్‌కి మారండి',
      menuSwitchToUser: 'వినియోగదారు మోడ్‌కి మారండి',
      menuOtherAccount: 'వేరే ఖాతాతో లాగిన్',
      menuLockApp: 'యాప్ లాక్ చేయండి',
      menuLangLabel: 'భాష మార్చండి',
      menuDarkOn: 'డార్క్ మోడ్ ఆన్ చేయండి',
      menuLightOn: 'లైట్ మోడ్ ఆన్ చేయండి',
      langToast: 'తెలుగు భాష ఎంచుకోబడింది'
    },
    ml: {
      dir: 'ltr',
      appTitle: 'മുഹാസബ-എ-സിന്ദഗി',
      salam: 'അസ്സലാമു അലൈക്കും വറഹ്മത്തുല്ലാഹി വബറകാത്തുഹു',
      adminRole: 'അഡ്മിൻ',
      userRole: 'ഉപയോക്താവ്',
      adminWelcome: 'സ്വാഗതം, അഡ്മിൻ',
      welcomePrefix: 'സ്വാഗതം, ',
      adviceTitle: 'ഇന്നത്തെ നസീഹത്ത്',
      editBtn: 'തിരുത്തുക',
      dateTag: 'ഇന്നത്തെ തീയതി',
      openCalBtn: 'കലണ്ടർ തുറക്കുക',
      dailyHeading: 'ദൈനംദിന അമലുകൾ & മുഹാസബ',
      adminHeading: 'അഡ്മിൻ നിയന്ത്രണം',
      tileNamaz: 'നമസ്കാരം',
      tileWazaif: 'വസായിഫ്',
      tileQaza: 'ഖളാഅ് കണക്ക്',
      tileNaseehat: 'നസീഹത്ത്',
      tileMashwara: 'ഉപദേശം & സന്ദേശങ്ങൾ',
      tileNotes: 'കുറിപ്പുകൾ',
      tileHuqooq: 'നിർബന്ധ ബാധ്യതകൾ',
      tileHuqooqSub: 'ദീനിന്റെയും മനുഷ്യരുടെയും അവകാശങ്ങൾ പാലിക്കുക',
      notifTitle: 'അറിയിപ്പുകൾ',
      adminAhwal: 'അംഗങ്ങളുടെ നില',
      adminIjtimai: 'കൂട്ടായ റിപ്പോർട്ട്',
      adminSathi: 'പുതിയ അംഗം',
      adminQna: 'ചോദ്യോത്തരം',
      navHome: 'ഹോം',
      navRecord: 'രേഖ',
      navProfile: 'പ്രൊഫൈൽ',
      navAbout: 'കുറിച്ച്',
      menuSwitchToAdmin: 'അഡ്മിൻ മോഡിലേക്ക് മാറുക',
      menuSwitchToUser: 'ഉപയോക്തൃ മോഡിലേക്ക് മാറുക',
      menuOtherAccount: 'മറ്റൊരു അക്കൗണ്ടിൽ ലോഗിൻ',
      menuLockApp: 'ആപ്പ് ലോക്ക് ചെയ്യുക',
      menuLangLabel: 'ഭാഷ മാറ്റുക',
      menuDarkOn: 'ഡാർക്ക് മോഡ് ഓണാക്കുക',
      menuLightOn: 'ലൈറ്റ് മോഡ് ഓണാക്കുക',
      langToast: 'മലയാളം ഭാഷ തിരഞ്ഞെടുത്തു'
    },
    hi: {
      dir: 'ltr',
      appTitle: 'मुहासबा-ए-ज़िंदगी',
      salam: 'अस्सलामु अलैकुम व रहमतुल्लाहि व बरकातुहु',
      adminRole: 'एडमिन',
      userRole: 'यूज़र',
      adminWelcome: 'ख़ुश आमदीद, एडमिन',
      welcomePrefix: 'ख़ुश आमदीद, ',
      adviceTitle: 'आज की नसीहत',
      editBtn: 'संपादित करें',
      dateTag: 'आज की तारीख़',
      openCalBtn: 'कैलेंडर खोलें',
      dailyHeading: 'रोज़मर्रा आमाल व मुहासबा',
      adminHeading: 'एडमिन कंट्रोल',
      tileNamaz: 'नमाज़',
      tileWazaif: 'वज़ाइफ़',
      tileQaza: 'क़ज़ा हिसाब',
      tileNaseehat: 'नसीहतें',
      tileMashwara: 'मशवरा व पैग़ाम',
      tileNotes: 'याददाश्त',
      tileHuqooq: 'वाजिबी हुक़ूक़',
      tileHuqooqSub: 'दीन व दुनिया के हुक़ूक़ का ख़याल रखें',
      notifTitle: 'नोटिफ़िकेशन',
      adminAhwal: 'अहवाल',
      adminIjtimai: 'इज्तिमाई रिपोर्ट',
      adminSathi: 'नया साथी',
      adminQna: 'सवाल व जवाब',
      navHome: 'होम',
      navRecord: 'रिकॉर्ड',
      navProfile: 'प्रोफ़ाइल',
      navAbout: 'अबाउट',
      menuSwitchToAdmin: 'एडमिन मोड में जाएं',
      menuSwitchToUser: 'यूज़र मोड में जाएं',
      menuOtherAccount: 'दूसरे अकाउंट से लॉगिन',
      menuLockApp: 'ऐप लॉक करें',
      menuLangLabel: 'भाषा बदलें',
      menuDarkOn: 'डार्क मोड चालू करें',
      menuLightOn: 'लाइट मोड चालू करें',
      langToast: 'हिन्दी भाषा चुनी गई'
    }
  };

  function notify(msg) {
    if (typeof window.showToast === 'function') window.showToast(msg);
  }

  function getSavedUserAccount() {
    try {
      const raw = localStorage.getItem('muhasaba_saved_auth_v1');
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function isRealAdminAccount() {
    const acc = getSavedUserAccount();
    if (!acc) return false;
    return !!(acc.isAdmin === true || String(acc.phone || '').replace(/[^0-9]/g, '') === '0000000000');
  }

  function isAdminActive() {
    if (!isRealAdminAccount()) return false;
    const adminSec = document.getElementById('admin-section');
    return adminSec ? !adminSec.classList.contains('hidden') : false;
  }

  function getSavedLang() {
    const l = localStorage.getItem(KEY_LANG);
    return LANG_TEXT[l] ? l : 'ur';
  }

  function isDarkMode() {
    return document.body.classList.contains('dark-theme');
  }

  const oldStyle = document.getElementById('topbar-menu-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'topbar-menu-styles';
  style.textContent = `
    .hero-header { z-index: 45 !important; }
    .top-actions { position: relative; z-index: 70 !important; }
    .tb-dropdown {
      position: absolute;
      top: 42px;
      left: 0;
      width: 266px;
      background: #FFFFFF;
      border: 1px solid #DCE7DF;
      border-radius: 16px;
      box-shadow: 0 16px 38px rgba(10, 35, 22, 0.28);
      padding: 8px;
      z-index: 9999 !important;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    html[dir="ltr"] .tb-dropdown {
      left: auto;
      right: 0;
    }
    .tb-dropdown.hidden { display: none !important; }
    .tb-item {
      width: 100%;
      background: transparent;
      border: none;
      border-radius: 11px;
      padding: 9px 10px;
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      color: #182921;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      cursor: pointer;
      text-align: start;
      transition: background 0.14s;
    }
    .tb-item:hover { background: #F1F7F3; }
    .tb-item-left {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .tb-divider {
      height: 1px;
      background: #E8EFEA;
      margin: 3px 4px;
    }
    .tb-lang-box { padding: 6px 6px 4px; }
    .tb-lang-title {
      font-size: 11.5px;
      font-weight: 700;
      color: #687A70;
      margin-bottom: 6px;
    }
    .tb-lang-pills {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 5px;
    }
    .tb-lang-btn {
      padding: 6px 5px;
      border-radius: 9px;
      border: 1px solid #D5E2DA;
      background: #F6FAF7;
      color: #182921;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
      text-align: center;
    }
    .tb-lang-btn.active {
      background: #0F5132;
      color: #FFFFFF;
      border-color: #0F5132;
    }

    body.dark-theme {
      background: #08100C !important;
      color: #E7F1EC !important;
    }
    body.dark-theme .app-shell {
      background: #0E1914 !important;
      box-shadow: 0 12px 38px rgba(0, 0, 0, 0.45);
    }
    body.dark-theme .section-heading,
    body.dark-theme .hijri-line,
    body.dark-theme .inner-header-title h2,
    body.dark-theme .quran-box-title,
    body.dark-theme .modal-title {
      color: #8CE0B3 !important;
    }
    body.dark-theme .prayer-card-name,
    body.dark-theme .item-row-info strong {
      color: #ECF5F0 !important;
    }
    body.dark-theme .greg-line,
    body.dark-theme .item-row-info span {
      color: #9FB3A8 !important;
    }
    body.dark-theme .back-btn,
    body.dark-theme .sub-tab-btn,
    body.dark-theme .opt-btn,
    body.dark-theme .check-chip,
    body.dark-theme .amount-pill,
    body.dark-theme .btn-outline {
      background: #172720 !important;
      border-color: #273E33 !important;
      color: #DCECE3 !important;
    }
    body.dark-theme .date-card {
      background: #16251E !important;
      border-color: #263D32 !important;
    }
    body.dark-theme .admin-box-wrap {
      background: #13221B !important;
      border-color: #253C31 !important;
    }
    body.dark-theme .inner-header,
    body.dark-theme .sticky-save-bar,
    body.dark-theme .prayer-detail-card,
    body.dark-theme .item-row-card,
    body.dark-theme .quran-box,
    body.dark-theme .modal-box {
      background: #15231C !important;
      border-color: #253B30 !important;
      color: #E7F1EC !important;
    }
    body.dark-theme .modal-textarea,
    body.dark-theme .pin-input {
      background: #101C16 !important;
      border-color: #2B4538 !important;
      color: #FFFFFF !important;
    }
    body.dark-theme .tb-dropdown {
      background: #16251E !important;
      border-color: #2A4236 !important;
      box-shadow: 0 16px 38px rgba(0, 0, 0, 0.65);
    }
    body.dark-theme .tb-item { color: #E8F3ED !important; }
    body.dark-theme .tb-item:hover { background: #20342A !important; }
    body.dark-theme .tb-divider { background: #263D32 !important; }
    body.dark-theme .tb-lang-title { color: #9FB3A8 !important; }
    body.dark-theme .tb-lang-btn {
      background: #1D3027 !important;
      border-color: #2E4A3C !important;
      color: #E5F1EA !important;
    }
    body.dark-theme .tb-lang-btn.active {
      background: #198754 !important;
      border-color: #198754 !important;
      color: #FFFFFF !important;
    }
  `;
  document.head.appendChild(style);

  function applyTheme(mode) {
    const dark = mode === 'dark';
    document.body.classList.toggle('dark-theme', dark);
    localStorage.setItem(KEY_THEME, dark ? 'dark' : 'light');
    renderMenuContents();
  }

  function applyLanguage(langCode, showMsg) {
    const code = LANG_TEXT[langCode] ? langCode : 'ur';
    const t = LANG_TEXT[code];
    localStorage.setItem(KEY_LANG, code);
    localStorage.setItem('muhasaba_lang', code);
    localStorage.setItem('app_lang', code);

    document.documentElement.lang = code;
    document.documentElement.dir = t.dir;

    const brandH1 = document.querySelector('#home-screen .top-brand h1');
    const salamEl = document.querySelector('#home-screen .salam-sub');
    const roleEl = document.getElementById('role-badge');
    const welcomeEl = document.getElementById('welcome-user-name');
    const adviceLbl = document.getElementById('naseehat-label-txt');
    const editBtn = document.getElementById('edit-naseehat-btn');
    const dateTag = document.getElementById('date-title-tag');
    const dailyHead = document.getElementById('daily-section-heading');
    const adminHead = document.querySelector('#admin-section-heading span');

    if (brandH1) brandH1.textContent = t.appTitle;
    if (salamEl) salamEl.textContent = t.salam;
    if (adviceLbl) adviceLbl.textContent = t.adviceTitle;
    if (editBtn) editBtn.textContent = t.editBtn;
    if (dateTag) dateTag.textContent = t.dateTag;
    if (dailyHead) dailyHead.textContent = t.dailyHeading;
    if (adminHead) adminHead.textContent = t.adminHeading;

    const admin = isAdminActive();
    const acc = getSavedUserAccount();
    const actualUserName = (acc && acc.name) ? acc.name : t.userRole;
    if (roleEl) roleEl.textContent = admin ? t.adminRole : t.userRole;
    if (welcomeEl) welcomeEl.textContent = admin ? t.adminWelcome : (t.welcomePrefix + actualUserName);

    const tNamaz = document.querySelector('.tile-namaz .grid-card-title');
    const tWazaif = document.querySelector('.tile-wazaif .grid-card-title');
    const tQaza = document.querySelector('.tile-qaza .grid-card-title');
    const tNaseehat = document.querySelector('.tile-naseehat .grid-card-title');
    const tMashwara = document.querySelector('.tile-mashwara .grid-card-title');
    const tNotes = document.querySelector('.tile-notes .grid-card-title');
    const tNotif = document.getElementById('home-notif-title');

    if (tNamaz) tNamaz.textContent = t.tileNamaz;
    if (tWazaif) tWazaif.textContent = t.tileWazaif;
    if (tQaza) tQaza.textContent = t.tileQaza;
    if (tNaseehat) tNaseehat.textContent = t.tileNaseehat;
    if (tMashwara) tMashwara.textContent = t.tileMashwara;
    if (tNotes) tNotes.textContent = t.tileNotes;
    if (tNotif) tNotif.textContent = t.notifTitle;

    const hqTitle = document.querySelector('#hq-home-tile .hq-home-card-title');
    if (hqTitle) hqTitle.textContent = t.tileHuqooq;

    if (window.NotificationsModule && typeof window.NotificationsModule.refreshBadges === 'function') {
      window.NotificationsModule.refreshBadges();
    }

    const adminCards = document.querySelectorAll('#admin-section .cards-grid .grid-card');
    if (adminCards[0]) {
      const el = adminCards[0].querySelector('.grid-card-title');
      if (el) el.textContent = t.adminAhwal;
    }
    if (adminCards[1]) {
      const el = adminCards[1].querySelector('.grid-card-title');
      if (el) el.textContent = t.adminIjtimai;
    }
    if (adminCards[2]) {
      const el = adminCards[2].querySelector('.grid-card-title');
      if (el) el.textContent = t.adminSathi;
    }
    if (adminCards[3]) {
      const el = adminCards[3].querySelector('.grid-card-title');
      if (el) el.textContent = t.adminQna;
    }

    document.querySelectorAll('.date-card button:not(.date-nav-btn)').forEach(b => {
      if (/کیلنڈر|التقويم|Calendar|நாட்காட்டி|ಕ್ಯಾಲೆಂಡರ್|క్యాలెండర్|കലണ്ടർ|कैलेंडर/i.test(b.textContent || '')) {
        b.textContent = '📅 ' + t.openCalBtn;
      }
    });

    document.querySelectorAll('#home-screen .bottom-nav .nav-btn').forEach(btn => {
      const sp = btn.querySelector('span');
      if (!sp) return;
      const navKey = btn.getAttribute('data-nav') || '';
      const txt = sp.textContent.trim();
      if (navKey === 'home' || btn.classList.contains('active') || /ہوم|الرئيسية|Home|முகப்பு|ಮುಖಪುಟ|హోమ్|ഹോം|होम/i.test(txt)) sp.textContent = t.navHome;
      else if (navKey === 'record' || /ریکارڈ|السجل|Record|பதிவு|ದಾಖಲೆ|రికార్డ్|രേഖ|रिकॉर्ड/i.test(txt)) sp.textContent = t.navRecord;
      else if (navKey === 'profile' || /پروفائل|الملف|Profile|சுயவிவரம்|ಪ್ರೊಫೈಲ್|ప్రొఫైల్|പ്രൊഫൈൽ|प्रोफ़ाइल/i.test(txt)) sp.textContent = t.navProfile;
      else if (navKey === 'about' || /اباؤٹ|حول|About|பற்றி|ಬಗ್ಗೆ|గురించి|കുറിച്ച്|अबाउट/i.test(txt)) sp.textContent = t.navAbout;
    });

    if (typeof window.renderDualDates === 'function') window.renderDualDates();
    if (typeof window.applyNaseehatTimeTheme === 'function') window.applyNaseehatTimeTheme();
    if (typeof window.polishHuqooqBanner === 'function') window.polishHuqooqBanner();
    if (typeof window.renderPrayerPanels === 'function') window.renderPrayerPanels();
    if (typeof window.translateAllScreens === 'function') window.translateAllScreens();

    renderMenuContents();
    if (showMsg) {
      notify(t.langToast);
    }
  }
  window.applyAppLanguage = applyLanguage;

  function switchRoleAccount() {
    if (!isRealAdminAccount()) {
      closeMenu();
      return;
    }
    const nextAdmin = !isAdminActive();
    const lang = getSavedLang();
    const t = LANG_TEXT[lang];
    const acc = getSavedUserAccount();
    const actualUserName = (acc && acc.name) ? acc.name : t.userRole;

    const adminSec = document.getElementById('admin-section');
    const editBtn = document.getElementById('edit-naseehat-btn');
    const roleEl = document.getElementById('role-badge');
    const welcomeEl = document.getElementById('welcome-user-name');

    if (adminSec) adminSec.classList.toggle('hidden', !nextAdmin);
    if (editBtn) editBtn.classList.toggle('hidden', !nextAdmin);
    if (roleEl) roleEl.textContent = nextAdmin ? t.adminRole : t.userRole;
    if (welcomeEl) welcomeEl.textContent = nextAdmin ? t.adminWelcome : (t.welcomePrefix + actualUserName);

    closeMenu();
    notify(nextAdmin ? t.menuSwitchToAdmin : t.menuSwitchToUser);
  }

  function toggleMenu(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById('tb-more-dropdown');
    if (!menu) return;
    renderMenuContents();
    menu.classList.toggle('hidden');
  }

  function closeMenu() {
    const menu = document.getElementById('tb-more-dropdown');
    if (menu) menu.classList.add('hidden');
  }

  function renderMenuContents() {
    const menu = document.getElementById('tb-more-dropdown');
    if (!menu) return;

    const lang = getSavedLang();
    const t = LANG_TEXT[lang];
    const realAdmin = isRealAdminAccount();
    const admin = isAdminActive();
    const dark = isDarkMode();

    const roleSwitchHtml = realAdmin ? `
      <button type="button" class="tb-item" id="tb-role-switch-btn">
        <span class="tb-item-left">
          <span>👤</span>
          <span>${admin ? t.menuSwitchToUser : t.menuSwitchToAdmin}</span>
        </span>
      </button>
    ` : '';

    menu.innerHTML = `
      ${roleSwitchHtml}

      <button type="button" class="tb-item" id="tb-other-acc-btn">
        <span class="tb-item-left">
          <span>🔄</span>
          <span>${t.menuOtherAccount}</span>
        </span>
      </button>

      <button type="button" class="tb-item" id="tb-lock-app-btn">
        <span class="tb-item-left">
          <span>🔒</span>
          <span>${t.menuLockApp}</span>
        </span>
      </button>

      <div class="tb-divider"></div>

      <button type="button" class="tb-item" id="tb-theme-toggle-btn">
        <span class="tb-item-left">
          <span>${dark ? '☀️' : '🌙'}</span>
          <span>${dark ? t.menuLightOn : t.menuDarkOn}</span>
        </span>
      </button>

      <div class="tb-divider"></div>

      <div class="tb-lang-box">
        <div class="tb-lang-title">🌐 ${t.menuLangLabel}</div>
        <div class="tb-lang-pills">
          <button type="button" class="tb-lang-btn ${lang === 'ur' ? 'active' : ''}" data-lang="ur">اردو</button>
          <button type="button" class="tb-lang-btn ${lang === 'ar' ? 'active' : ''}" data-lang="ar">العربية</button>
          <button type="button" class="tb-lang-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">English</button>
          <button type="button" class="tb-lang-btn ${lang === 'hi' ? 'active' : ''}" data-lang="hi" style="font-family:'Noto Sans Devanagari',sans-serif;">हिन्दी</button>
          <button type="button" class="tb-lang-btn ${lang === 'ta' ? 'active' : ''}" data-lang="ta" style="font-family:'Noto Sans Tamil',sans-serif;">தமிழ்</button>
          <button type="button" class="tb-lang-btn ${lang === 'kn' ? 'active' : ''}" data-lang="kn" style="font-family:'Noto Sans Kannada',sans-serif;">ಕನ್ನಡ</button>
          <button type="button" class="tb-lang-btn ${lang === 'te' ? 'active' : ''}" data-lang="te" style="font-family:'Noto Sans Telugu',sans-serif;">తెలుగు</button>
          <button type="button" class="tb-lang-btn ${lang === 'ml' ? 'active' : ''}" data-lang="ml" style="font-family:'Noto Sans Malayalam',sans-serif;">മലയാളം</button>
        </div>
      </div>
    `;

    const roleBtn = document.getElementById('tb-role-switch-btn');
    if (roleBtn) roleBtn.onclick = switchRoleAccount;

    const otherBtn = document.getElementById('tb-other-acc-btn');
    if (otherBtn) {
      otherBtn.onclick = function () {
        closeMenu();
        if (typeof window.switchToAnotherAccount === 'function') window.switchToAnotherAccount();
        if (window.MuhasabaP2 && typeof window.MuhasabaP2.openAuthOverlay === 'function') { window.MuhasabaP2.openAuthOverlay('welcome'); } else if (typeof window.logoutApp === 'function') { window.logoutApp(); }
      };
    }

    const lockBtn = document.getElementById('tb-lock-app-btn');
    if (lockBtn) {
      lockBtn.onclick = function () {
        closeMenu();
        if (window.MuhasabaP2 && typeof window.MuhasabaP2.openAuthOverlay === 'function') { window.MuhasabaP2.openAuthOverlay('second_lock'); } else if (typeof window.logoutApp === 'function') { window.logoutApp(); }
      };
    }

    const themeBtn = document.getElementById('tb-theme-toggle-btn');
    if (themeBtn) {
      themeBtn.onclick = function () {
        applyTheme(isDarkMode() ? 'light' : 'dark');
        closeMenu();
      };
    }

    menu.querySelectorAll('.tb-lang-btn').forEach(btn => {
      btn.onclick = function () {
        applyLanguage(btn.getAttribute('data-lang'), true);
        closeMenu();
      };
    });
  }

  function mountTopbarMenu() {
    const actions = document.querySelector('#home-screen .top-actions');
    if (!actions) return;

    if (!document.getElementById('tb-more-btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'tb-more-btn';
      btn.className = 'icon-btn';
      btn.title = 'مزید اختیارات';
      btn.innerHTML = `
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="5" r="2"></circle>
          <circle cx="12" cy="12" r="2"></circle>
          <circle cx="12" cy="19" r="2"></circle>
        </svg>
      `;
      btn.addEventListener('click', toggleMenu);
      actions.appendChild(btn);
    }

    if (!document.getElementById('tb-more-dropdown')) {
      const drop = document.createElement('div');
      drop.id = 'tb-more-dropdown';
      drop.className = 'tb-dropdown hidden';
      drop.addEventListener('click', function (e) { e.stopPropagation(); });
      actions.appendChild(drop);
    }

    renderMenuContents();
  }

  document.addEventListener('click', closeMenu);

  const savedTheme = localStorage.getItem(KEY_THEME);
  if (savedTheme === 'dark') document.body.classList.add('dark-theme');

  mountTopbarMenu();
  const savedLang = getSavedLang();
  setTimeout(() => applyLanguage(savedLang, false), 150);
  setTimeout(() => applyLanguage(savedLang, false), 750);

  if (typeof window.handleLogin === 'function') {
    const origLogin = window.handleLogin;
    window.handleLogin = function () {
      origLogin.apply(this, arguments);
      setTimeout(() => {
        mountTopbarMenu();
        applyLanguage(getSavedLang(), false);
      }, 60);
    };
  }
})();
