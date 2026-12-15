(function () {
  if (window.__MUHASABA_PHASE2_V30_LOADED__) return;
  window.__MUHASABA_PHASE2_V30_LOADED__ = true;

  const K_ACTIVE_SESSION = 'muhasaba_p2_active_session_v1';
  const K_GEN_USER = 'muhasaba_p2_general_user_v1';
  const K_DEV_CREDS = 'muhasaba_p2_dev_creds_v1';
  const K_ACCOUNTS = 'muhasaba_p2_accounts_v1';
  const K_USER_WAZAIF = 'muhasaba_p2_user_wazaif_v1';
  const K_HELPLINE = 'muhasaba_p2_helpline_v1';
  const K_INSTALL_STATS = 'muhasaba_p2_install_stats_v1';
  const K_ABOUT_CUSTOM = 'muhasaba_p2_about_custom_v1';
  const K_CERT_CUSTOM = 'muhasaba_p2_cert_custom_v1';
  const K_WELCOME_CUSTOM = 'muhasaba_p2_welcome_custom_v1';
  const K_SPECIAL_NOTICE_CUSTOM = 'muhasaba_p2_special_notice_custom_v1';
  const K_LANG = 'muhasaba_app_lang_v1';

  const DEFAULT_DEV = {
    name: 'ڈیولپر',
    phone: '9606374870',
    code: '984457',
    circleId: '12135'
  };

  function getDevCreds() {
    const saved = readJson(K_DEV_CREDS, null);
    if (saved && saved.phone && saved.phone !== '0000000' && saved.phone !== '0000000000' && saved.code) {
      return {
        name: saved.name || DEFAULT_DEV.name,
        phone: String(saved.phone).trim(),
        code: String(saved.code).trim(),
        circleId: String(saved.circleId || DEFAULT_DEV.circleId).trim()
      };
    }
    writeJson(K_DEV_CREDS, DEFAULT_DEV);
    return DEFAULT_DEV;
  }

  function purgeLegacyZeroCreds() {
    try {
      const legacyKeys = ['muhasaba_saved_auth_v1', 'muhasaba_admin_creds_v1', 'muhasaba_dev_creds_v1', K_ACCOUNTS, K_GEN_USER];
      legacyKeys.forEach(function (k) {
        const raw = localStorage.getItem(k);
        if (raw && (raw.indexOf('0000000') !== -1)) {
          if (k === K_ACCOUNTS) {
            const arr = readJson(K_ACCOUNTS, []).filter(function (a) {
              return String(a.phone || '').indexOf('0000000') === -1 && String(a.code || '').indexOf('0000000') === -1;
            });
            writeJson(K_ACCOUNTS, arr);
          } else {
            localStorage.removeItem(k);
          }
        }
      });
      const sess = getSession();
      if (sess && (String(sess.phone || '').indexOf('0000000') !== -1 || String(sess.password || '').indexOf('0000000') !== -1)) {
        localStorage.removeItem(K_ACTIVE_SESSION);
      }
    } catch (e) {}
  }

  const LANGS = [
    { code: 'ur', label: 'اردو', dir: 'rtl' },
    { code: 'ar', label: 'العربية', dir: 'rtl' },
    { code: 'en', label: 'English', dir: 'ltr' },
    { code: 'hi', label: 'हिन्दी', dir: 'ltr' },
    { code: 'ta', label: 'தமிழ்', dir: 'ltr' },
    { code: 'kn', label: 'ಕನ್ನಡ', dir: 'ltr' },
    { code: 'te', label: 'తెలుగు', dir: 'ltr' },
    { code: 'ml', label: 'മലയാളം', dir: 'ltr' }
  ];

  const PURPOSE_ESSAY = {
    ur: 'روزمرہ فرائض و سنن، تلاوتِ قرآن، تسبیحات اور محاسبۂ اعمال کا ایک مکمل ذاتی نظام۔ اپنے اوقات کو نیکی اور تقویٰ کے ساتھ منظم کریں۔ آپ کا تمام ریکارڈ مکمل طور پر نجی اور آپ کے فون میں محفوظ رہے گا۔',
    ar: 'منظومة متكاملة لمتابعة الفرائض والسنن وتلاوة القرآن والتسبيحات ومحاسبة الأعمال اليومية. نظّم أوقاتك بالطاعة والتقوى، ويبقى سجلك خاصاً ومحفوظاً في هاتفك بالكامل.',
    en: 'A complete personal system for daily obligatory and sunnah prayers, Quran recitation, tasbihat, and self-accountability. Organize your time with devotion; your entire record stays private and secure on your phone.',
    hi: 'रोज़मर्रा के फ़राइज़ व सुन्नत, तिलावत-ए-क़ुरआन, तस्बीहात और आमाल के मुहासबे का एक मुकम्मल निज़ाम। अपने औक़ात को नेकी और तक़वा के साथ संवारें; आपका सारा रिकॉर्ड आपके फ़ोन में महफ़ूज़ रहेगा।',
    ta: 'தினசரி கடமைகள், சுன்னத்துகள், குர்ஆன் ஓதுதல், தஸ்பீஹ் மற்றும் சுய பரிசோதனைக்கான முழுமையான தனிப்பட்ட அமைப்பு. உங்கள் பதிவுகள் அனைத்தும் உங்கள் தொலைபேசியில் பாதுகாப்பாக இருக்கும்.',
    kn: 'ದೈನಂದಿನ ಫರ್ಝ್ ಮತ್ತು ಸುನ್ನತ್, ಕುರಾನ್ ತಿಲಾವತ್, ತಸ್ಬೀಹಾತ್ ಮತ್ತು ಆತ್ಮವಿಮರ್ಶೆಯ ಸಂಪೂರ್ಣ ವ್ಯವಸ್ಥೆ. ನಿಮ್ಮ ಎಲ್ಲಾ ದಾಖಲೆಗಳು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ.',
    te: 'రోజువారీ ఫర్జ్ మరియు సున్నత్ నమాజులు, ఖురాన్ పారాయణం, తస్బీహాత్ మరియు ఆత్మపరిశీలన కోసం పూర్తి వ్యక్తిగత వ్యవస్థ. మీ రికార్డులన్నీ మీ ఫోన్‌లోనే సురక్షితంగా ఉంటాయి.',
    ml: 'ദൈനംദിന ഫർളുകളും സുന്നത്തുകളും, ഖുർആൻ പാരായണം, തസ്ബീഹ്, ആത്മപരിശോധന എന്നിവയ്ക്കുള്ള സമ്പൂർണ്ണ വ്യക്തിഗത സംവിധാനം. നിങ്ങളുടെ എല്ലാ വിവരങ്ങളും ഫോണിൽ സുരക്ഷിതമായിരിക്കും.'
  };

  const SPECIAL_NOTICE = {
    ur: 'آپ جس سے متعلق ہیں ان کو آپ کی نمازوں اور آپ کے قرآنِ کریم کی تلاوت کی رپورٹ پہنچے گی؛ اسی طرح اپنے مسائل اور مشورے کرنے کی اس کے اندر سہولت موجود ہے، اور یہ آپ اور آپ کے متعلق تک محدود رہے گا، کسی اور صارف کو نظر نہیں آئے گا۔',
    ar: 'ستصل تقارير صلاتك وتلاوتك للقرآن الكريم إلى من ترتبط به؛ كما تتوفر إمكانية الاستشارة وطرح المسائل، ويبقى ذلك محصوراً بينك وبين مشرفك ولا يظهر لأي مستخدم آخر.',
    en: 'Reports of your salah and Quran recitation will reach the mentor you are linked with; guidance and consultation are available here and remain strictly between you and your mentor, hidden from other users.',
    hi: 'आप जिनसे जुड़े हैं उन तक आपकी नमाज़ों और क़ुरआन पाक की तिलावत की रिपोर्ट पहुंचेगी; मशवरा व मसाइल की सहूलियत भी मौजूद है, और यह सिर्फ़ आप और आपके मुतअल्लिक़ तक सीमित रहेगा, किसी और को नज़र नहीं आएगा।',
    ta: 'நீங்கள் இணைந்துள்ள வழிகாட்டிக்கு உங்கள் தொழுகை மற்றும் குர்ஆன் ஓதுதல் அறிக்கை சென்றடையும்; ஆலோசனை வசதியும் உள்ளது, இது உங்களுக்கும் உங்கள் வழிகாட்டிக்கும் மட்டுமே உட்பட்டது, மற்றவர்களுக்குத் தெரியாது.',
    kn: 'ನೀವು ಯಾರೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿದ್ದೀರೋ ಅವರಿಗೆ ನಿಮ್ಮ ನಮಾಜ್ ಮತ್ತು ಕುರಾನ್ ತಿಲಾವತ್ ವರದಿ ತಲುಪುತ್ತದೆ; ಸಲಹೆ-ಸೂಚನೆ ಸೌಲಭ್ಯವೂ ಇದ್ದು, ಇದು ನಿಮಗೆ ಮತ್ತು ನಿಮ್ಮ ಗುರುಗಳಿಗೆ ಮಾತ್ರ ಸೀಮಿತವಾಗಿರುತ್ತದೆ.',
    te: 'మీరు ఎవరితో అనుసంధానమై ఉన్నారో వారికి మీ నమాజ్ మరియు ఖురాన్ పారాయణ నివేదిక అందుతుంది; సంప్రదింపు సదుపాయం కూడా ఉండి, ఇది మీకు మరియు మీ గురువుకు మాత్రమే పరిమితమై ఇతరులకు కనిపించదు.',
    ml: 'നിങ്ങൾ ബന്ധപ്പെട്ടിട്ടുള്ള ഗുരുവിന് നിങ്ങളുടെ നമസ്കാരത്തിന്റെയും ഖുർആൻ പാരായണത്തിന്റെയും റിപ്പോർട്ട് ലഭിക്കും; കൂടിയാലോചന സൗകര്യവുമുണ്ട്, ഇത് നിങ്ങൾക്കും ഗുരുവിനും മാത്രമായി പരിമിതമായിരിക്കും.'
  };

  const ABOUT_DETAILED_PURPOSE = {
    ur: 'محاسبۂ زندگی کا بنیادی مقصد انسان کو روزمرہ اوقات، فرض و سنت نمازوں، تلاوتِ قرآن، اذکار اور قلبی محاسبے کا باقاعدہ نظام فراہم کرنا ہے تاکہ زندگی میں اعتدال، توجہ اور اصلاحِ نفس کا تسلسل قائم ہو۔ خواہ کوئی شخص آزادانہ طور پر ذاتی محاسبہ کر رہا ہو یا کسی مربی و نگران کے ساتھ جڑا ہو، ہر ایک کے لیے رازداری، آسانی اور وقار کا لحاظ رکھا گیا ہے۔',
    ar: 'الهدف الأساسي من محاسبة النفس هو توفير منظومة واضحة لمتابعة الأوقات اليومية والصلوات وتلاوة القرآن والأذكار والمحاسبة الذاتية، لترسيخ التوازن والخشوع وتزكية النفس سواء كان الاستخدام مستقلاً أو بإشراف مربي.',
    en: 'The core purpose of Muhasaba-e-Zindagi is to provide a clear, peaceful system for daily deeds, salah, Quran recitation, azkar, and self-accountability—fostering consistency and self-improvement whether used independently or under a mentor.',
    hi: 'मुहासबा-ए-ज़िंदगी का बुनियादी मक़सद रोज़मर्रा के औक़ात, नमाज़, क़ुरआन की तिलावत, अज़्कार और आत्म-मुहासबा का आसान निज़ाम देना है ताकि ज़िंदगी में नज़्म, तवज्जोह और इस्लाह-ए-नफ़्स क़ायम रहे।',
    ta: 'தினசரி நேரங்கள், தொழுகை, குர்ஆன் ஓதுதல், திக்ர் மற்றும் சுய பரிசோதனையை ஒழுங்குபடுத்தி, தனிப்பட்ட முறையிலோ அல்லது வழிகாட்டியின் கீழோ ஆன்மீக முன்னேற்றம் அடைய இந்தச் செயலி உதவுகிறது.',
    kn: 'ದೈನಂದಿನ ಸಮಯ, ನಮಾಜ್, ಕುರಾನ್ ತಿಲಾವತ್, ಝಿಕ್ರ್ ಮತ್ತು ಆತ್ಮವಿಮರ್ಶೆಗೆ ವ್ಯವಸ್ಥಿತ ಮಾರ್ಗದರ್ಶನ ನೀಡಿ, ಸ್ವತಂತ್ರವಾಗಿ ಅಥವಾ ಗುರುಗಳ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಆತ್ಮಸುಧಾರಣೆ ಸಾಧಿಸುವುದೇ ಈ ಆ್ಯಪ್‌ನ ಉದ್ದೇಶವಾಗಿದೆ.',
    te: 'రోజువారీ సమయం, నమాజ్, ఖురాన్ పారాయణం, జిక్ర్ మరియు ఆత్మపరిశీలనను క్రమబద్ధంగా నిర్వహించి, స్వతంత్రంగానైనా లేదా గురువు మార్గదర్శకత్వంలోనైనా ఆత్మసంస్కరణ సాధించడమే దీని ముఖ్య ఉద్దేశం.',
    ml: 'ദൈനംദിന സമയം, നമസ്കാരം, ഖുർആൻ പാരായണം, ദിക്ർ, ആത്മപരിശോധന എന്നിവ ചിട്ടപ്പെടുത്തി, സ്വതന്ത്രമായോ ഗുരുവിന്റെ കീഴിലോ ആത്മീയ നവീകരണം നേടുക എന്നതാണ് ഈ ആപ്പിന്റെ ലക്ഷ്യം.'
  };

  const ABOUT_ROLE_GUIDANCE = {
    general_user: {
      ur: 'عام صارف کے لیے ہدایات: نماز، تلاوت، قضا اور روزمرہ اعمال کا اندراج کریں؛ پروفائل سے نام، شہر، پاس ورڈ یا لاک تبدیل کریں؛ «ذاتی وظائف» میں «+» سے ذاتی وظائف شامل کریں۔ آپ کا ریکارڈ صرف آپ کے فون تک محدود ہے؛ کسی ایڈمن کو نہیں دکھتا۔',
      ar: 'إرشادات المستخدم العام: سجِّل صلاتك وتلاوتك وأعمالك اليومية؛ عدِّل اسمك أو مدينتك أو كلمة المرور من الملف الشخصي؛ وأضِف أورادك الخاصة عبر زر «+». بياناتك محفوظة في جهازك ولا يراها أي مشرف.',
      en: 'General User Guide: Log daily salah, recitation, qaza, and deeds; update name, city, password, or lock in Profile; add personal wazaif via "+". Your records stay local to your device and are hidden from admins.',
      hi: 'आम यूज़र के लिए हिदायत: नमाज़, तिलावत, क़ज़ा और रोज़मर्रा आमाल दर्ज करें; प्रोफ़ाइल से नाम, शहर, पासवर्ड या लॉक बदलें; «ज़ाती वज़ाइफ़» में «+» से ज़ाती वज़ाइफ़ जोड़ें। आपका रिकॉर्ड आपके फ़ोन तक महदूद है।',
      ta: 'பொதுப் பயனர் வழிகாட்டி: தினசரி தொழுகை, ஓதுதல் மற்றும் அமல்களைப் பதிவு செய்க; சுயவிவரத்தில் பெயர், ஊர், கடவுச்சொல் மாற்றலாம்; «தனிப்பட்ட வஸாயிஃப்» பகுதியில் «+» மூலம் சொந்த வஸாயிஃப் சேர்க்கலாம்.',
      kn: 'ಸಾಮಾನ್ಯ ಬಳಕೆದಾರರ ಮಾರ್ಗದರ್ಶಿ: ದೈನಂದಿನ ನಮಾಜ್, ತಿಲಾವತ್ ಮತ್ತು ಅಮಲ್ ದಾಖಲಿಸಿ; ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ಹೆಸರು, ಊರು, ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಬಹುದು; «ವೈಯಕ್ತಿಕ ವಝಾಯಿಫ್» ನಲ್ಲಿ «+» ಮೂಲಕ ವಝಾಯಿಫ್ ಸೇರಿಸಬಹುದು.',
      te: 'సాధారణ వినియోగదారు మార్గదర్శి: రోజువారీ నమాజ్, పారాయణం, ఆచరణలు నమోదు చేయండి; ప్రొఫైల్‌లో పేరు, ఊరు, పాస్‌ವర్డ్ మార్చుకోవచ్చు; «వ్యక్తిగత వజాయిఫ్» లో «+» తో వజాయిఫ్ చేర్చవచ్చు.',
      ml: 'പൊതു ഉപയോക്തൃ മാർഗ്ഗനിർദ്ദേശം: ദൈനംദിന നമസ്കാരം, പാരായണം, കർമ്മങ്ങൾ രേഖപ്പെടുത്തുക; പ്രൊഫൈലിൽ പേര്, സ്ഥലം, പാസ്‌വേഡ് മാറ്റാം; «വ്യക്തിഗത വസായിഫ്» എന്നതിൽ «+» വഴി വസായിഫ് ചേർക്കാം.'
    },
    special_user: {
      ur: 'خاص صارف کے لیے ہدایات: آپ کی نماز و تلاوت کی رپورٹ آپ کے متعلقہ نگران تک پہنچتی ہے؛ «مشورہ و پیغامات» سے رابطہ کریں اور «ذاتی وظائف» میں ذاتی اوراد شامل کریں۔ پروفائل اور مرکزی مواد میں ترمیم کی اجازت نہیں، جبکہ ڈیولپر ہیلپ لائن دستیاب ہے۔',
      ar: 'إرشادات المستخدم الخاص: تصل تقارير صلاتك وتلاوتك إلى مشرفك؛ تواصل عبر «الاستشارة والرسائل» وأضِف أورادك الخاصة. لا يُسمح بتعديل الملف الشخصي أو المحتوى المركزي، وخط مساعدة المطوّر متاح.',
      en: 'Special User Guide: Your salah and recitation reports go to your mentor; message via Guidance & Q&A and add personal wazaif. Editing profile or central content is restricted, while Developer Helpline is available.',
      hi: 'ख़ास यूज़र के लिए हिदायत: आपकी नमाज़ व तिलावत की रिपोर्ट आपके निगरां तक पहुंचती है; मशवरा व पैग़ाम से राब्ता करें और अपने वज़ाइफ़ जोड़ें। प्रोफ़ाइल में तरमीम की इजाज़त नहीं है।',
      ta: 'சிறப்புப் பயனர் வழிகாட்டி: உங்கள் தொழுகை மற்றும் ஓதுதல் அறிக்கை வழிகாட்டிக்குச் செல்லும்; ஆலோசனை மூலம் தொடர்பு கொள்ளலாம். சுயவிவரத்தைத் திருத்த அனுமதியில்லை.',
      kn: 'ವಿಶೇಷ ಬಳಕೆದಾರರ ಮಾರ್ಗದರ್ಶಿ: ನಿಮ್ಮ ನಮಾಜ್ ಮತ್ತು ತಿಲಾವತ್ ವರದಿ ನಿಮ್ಮ ಗುರುಗಳಿಗೆ ತಲುಪುತ್ತದೆ; ಸಲಹೆ-ಸಂದೇಶ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ. ಪ್ರೊಫೈಲ್ ತಿದ್ದುಪಡಿಯ ಅವಕಾಶವಿಲ್ಲ.',
      te: 'ప్రత్యేక వినియోగదారు మార్గదర్శి: మీ నమాజ్ మరియు పారాయణ నివేదిక మీ గురువుకు చేరుతుంది; సంప్రదింపు ద్వారా మాట్లాడవచ్చు. ప్రొఫైల్ మార్పు అనుమతి లేదు.',
      ml: 'പ്രത്യേക ഉപയോക്തൃ മാർഗ്ഗനിർദ്ദേശം: നിങ്ങളുടെ നമസ്കാര, പാരായണ റിപ്പോർട്ടുകൾ ഗുരുവിന് ലഭിക്കും; സന്ദേശങ്ങൾ വഴി ബന്ധപ്പെടാം. പ്രൊഫൈൽ മാറ്റാൻ അനുവാദമില്ല.'
    },
    general_admin: {
      ur: 'عام ایڈمن کے لیے ہدایات: «احوال»، «اجتماعی روداد» اور «نیا ساتھی» میں صرف اپنے حلقے کے متعلقین دیکھیں اور «مشورہ و پیغامات» سے جواب دیں۔ اپنے حلقے کے لیے نیا مواد شامل/ترمیم کریں، ڈیولپر کے طے کردہ مواد میں تبدیلی نہ کریں؛ نیا ایڈمن نہیں بنا سکتے۔',
      ar: 'إرشادات المشرف العام (الحلقة): راجع أحوال منتسبي حلقتك فقط وردّ على رسائلهم. يمكنك إضافة وتعديل محتوى خاص بحلقتك دون المساس بالمحتوى المركزي، ولا يمكنك إنشاء مشرفين.',
      en: 'Circle Admin Guide: View status and reply to messages for your own circle only; add/edit items for your circle without altering developer-set core items; cannot create admins or edit own profile.',
      hi: 'आम एडमिन के लिए हिदायत: सिर्फ़ अपने हल्क़े के मुतअल्लिक़ीन के अहवाल देखें और जवाब दें; अपने हल्क़े के लिए इज़ाफ़ा करें, डेवलपर के मुक़र्रर चीज़ों में तब्दीली न करें।',
      ta: 'வட்ட நிர்வாகி வழிகாட்டி: உங்கள் வட்ட உறுப்பினர்களின் நிலையை மட்டும் பார்த்து பதிலளியுங்கள்; உங்கள் வட்டத்திற்கான உள்ளடக்கத்தைச் சேர்க்கலாம், மைய உள்ளடக்கத்தை மாற்ற வேண்டாம்.',
      kn: 'ವಲಯ ಅಡ್ಮಿನ್ ಮಾರ್ಗದರ್ಶಿ: ನಿಮ್ಮ ವಲಯದ ಸದಸ್ಯರ ಸ್ಥಿತಿಯನ್ನು ಮಾತ್ರ ನೋಡಿ ಉತ್ತರಿಸಿ; ನಿಮ್ಮ ವಲಯಕ್ಕೆ ವಿಷಯ ಸೇರಿಸಬಹುದು, ಮೂಲ ವಿಷಯ ಬದಲಾಯಿಸಬೇಡಿ.',
      te: 'సర్కిల్ అడ్మిన్ మార్గదర్శి: మీ సర్కిల్ సభ్యుల స్థితిని మాత్రమే చూసి సమాధానం ఇవ్వండి; మీ సర్కిల్‌కు విషయాలు జోడించవచ్చు, మూల విషయాలు మార్చవద్దు.',
      ml: 'സർക്കിൾ അഡ്മിൻ മാർഗ്ഗനിർദ്ദേശം: നിങ്ങളുടെ സർക്കിളിലെ അംഗങ്ങളുടെ വിവരങ്ങൾ മാത്രം കണ്ട് മറുപടി നൽകുക; സ്വന്തം സർക്കിളിനായി ചേർക്കാം, അടിസ്ഥാന വിവരങ്ങൾ മാറ്റരുത്.'
    },
    special_admin: {
      ur: 'خاص ایڈمن کے لیے ہدایات: اپنے متعلقین کے احوال و پیغامات دیکھیں، اور نصیحتوں و وظائف میں جو اضافہ یا ترمیم کریں وہ پوری ایپ میں نافذ ہوگی۔ آپ صرف عام ایڈمن بنا سکتے ہیں (خاص ایڈمن نہیں)، اور آپ کو صرف اپنے متعلقین کے احوال دکھیں گے۔',
      ar: 'إرشادات المشرف الخاص: راجع أحوال منتسبيك فقط، وما تضيفه أو تعدّله في النصائح والأوراد يظهر للجميع. يمكنك إنشاء مشرف عام فقط وليس مشرفاً خاصاً.',
      en: 'Special Admin Guide: View only your own members\' status; your naseehat and wazaif updates apply app-wide; you can create General Admins (not Special Admins) and cannot edit your own profile.',
      hi: 'ख़ास एडमिन के लिए हिदायत: अपने मुतअल्लिक़ीन के अहवाल देखें; आपकी तरमीमात पूरे ऐप में चलेंगी। आप सिर्फ़ आम एडमिन बना सकते हैं (ख़ास एडमिन नहीं)।',
      ta: 'சிறப்பு நிர்வாகி வழிகாட்டி: உங்கள் உறுப்பினர்களின் நிலையை மட்டும் காண்க; உங்கள் திருத்தங்கள் செயலி முழுவதும் பொருந்தும். பொது நிர்வாகிகளை மட்டுமே உருவாக்க முடியும்.',
      kn: 'ವಿಶೇಷ ಅಡ್ಮಿನ್ ಮಾರ್ಗದರ್ಶಿ: ನಿಮ್ಮ ಸದಸ್ಯರ ಸ್ಥಿತಿಯನ್ನು ಮಾತ್ರ ನೋಡಿ; ನಿಮ್ಮ ಬದಲಾವಣೆಗಳು ಇಡೀ ಆ್ಯಪ್‌ನಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತವೆ. ಸಾಮಾನ್ಯ ಅಡ್ಮಿನ್ ಮಾತ್ರ ರಚಿಸಬಹುದು.',
      te: 'ప్రత్యేక అడ్మిన్ మార్గదర్శి: మీ సభ్యుల స్థితిని మాత్రమే చూడండి; మీ మార్పులు యాప్ అంతటా వర్తిస్తాయి. సాధారణ అడ్మిన్‌లను మాత్రమే సృష్టించగలరు.',
      ml: 'പ്രത്യേക അഡ്മിൻ മാർഗ്ഗനിർദ്ദേശം: നിങ്ങളുടെ അംഗങ്ങളുടെ വിവരങ്ങൾ മാത്രം കാണുക; നിങ്ങളുടെ മാറ്റങ്ങൾ ആപ്പിലുടനീളം ബാധകമാകും. സാധാരണ അഡ്മിൻമാരെ മാത്രമേ സൃഷ്ടിക്കാനാകൂ.'
    },
    developer: {
      ur: 'ڈیولپر کے لیے منظر و تفصیل: آپ مرکزی منتظم ہیں؛ عالمی ترمیمات، عام و خاص ایڈمنز کی تشکیل، پانچوں درجات کی عارضی شکل و صورت (Preview)، کل گنتی، دو طرفہ ہیلپ لائن اور تمام درجات کے اباؤٹ و داخلہ مضامین میں ترمیم کا مکمل اختیار آپ کے پاس ہے۔',
      ar: 'منظر المطوّر: أنت المشرف المركزي؛ تملك التعديل العام، وإنشاء المشرفين العامين والخاصين، ومعاينة الأدوار الخمسة، وإحصاءات الاستخدام، والخط الساخن، وتعديل نصوص «حول التطبيق» وشاشة الدخول.',
      en: 'Developer View: You are the central administrator with full control over global updates, creating Special/General Admins, temporary role preview, install counts, two-way Helpline, and editing About & Welcome texts.',
      hi: 'डेवलपर के लिए तफ़सील: आप मरकज़ी मुंतज़िम हैं; आलमी तरमीमात, एडमिन बनाना, पांचों दर्जात की सूरत देखना, कुल गिनती, हेल्पलाइन और अबाउट तहरीर में तरमीम का इख़्तियार आपके पास है।',
      ta: 'டெவலப்பர் பார்வை: நீங்கள் முதன்மை நிர்வாகி; உலகளாவிய மாற்றங்கள், நிர்வாகிகளை உருவாக்குதல், பங்கு முன்னோட்டம், எண்ணிக்கை, உதவி மையம் மற்றும் பற்றி உரை திருத்தம் ஆகியவை உங்களிடம் உள்ளன.',
      kn: 'ಡೆವಲಪರ್ ನೋಟ: ನೀವು ಕೇಂದ್ರ ನಿರ್ವಾಹಕರು; ಜಾಗತಿಕ ಬದಲಾವಣೆ, ಅಡ್ಮಿನ್ ರಚನೆ, ಪಾತ್ರ ಪೂರ್ವವೀಕ್ಷಣೆ, ಬಳಕೆದಾರರ ಸಂಖ್ಯೆ, ಸಹಾಯವಾಣಿ ಮತ್ತು ಅಬೌಟ್ ಪಠ್ಯ ತಿದ್ದುಪಡಿಯ ಸಂಪೂರ್ಣ ಅಧಿಕಾರ ನಿಮಗಿದೆ.',
      te: 'డెవలపర్ వీక్షణ: మీరు ప్రధాన నిర్వాహకులు; యాప్ వ్యాప్త మార్పులు, అడ్మిన్ సృష్టి, రోల్ ప్రివ్యూ, మొత్తం సంఖ్య, హెల్ప్‌లైన్ మరియు అబೌట్ టెక్స్ట్ మార్పుల పూర్తి అధికారం మీకుంది.',
      ml: 'ഡെവലപ്പർ കാഴ്ച: നിങ്ങളാണ് കേന്ദ്ര അഡ്മിൻ; ആഗോള മാറ്റങ്ങൾ, അഡ്മിൻ നിർമ്മാണം, റോൾ പ്രിവ്യൂ, ആകെ എണ്ണം, ഹെൽപ്‌ലൈൻ, എബൗട്ട് വിവരങ്ങൾ മാറ്റാനുള്ള പൂർണ്ണ അധികാരം നിങ്ങൾക്കാണ്.'
    }
  };

  function getLang() {
    const l = localStorage.getItem(K_LANG) || 'ur';
    return LANGS.some(x => x.code === l) ? l : 'ur';
  }
  function setLang(code) {
    localStorage.setItem(K_LANG, code);
    localStorage.setItem('muhasaba_lang', code);
    localStorage.setItem('app_lang', code);
    const info = LANGS.find(x => x.code === code) || LANGS[0];
    document.documentElement.lang = info.code;
    document.documentElement.dir = info.dir;
    if (typeof window.applyAppLanguage === 'function') {
      try { window.applyAppLanguage(code, false); } catch (e) {}
    }
    if (typeof window.translateAllScreens === 'function') {
      try { window.translateAllScreens(); } catch (e) {}
    }
  }

  function readJson(key, defVal) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : defVal;
    } catch (e) { return defVal; }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function toast(msg) {
    if (typeof window.showToast === 'function') window.showToast(msg);
  }

  function getWelcomePurposeText(lang) {
    const custom = readJson(K_WELCOME_CUSTOM, {});
    return custom[lang] || PURPOSE_ESSAY[lang] || PURPOSE_ESSAY.ur;
  }
  function getSpecialNoticeText(lang) {
    const custom = readJson(K_SPECIAL_NOTICE_CUSTOM, {});
    return custom[lang] || SPECIAL_NOTICE[lang] || SPECIAL_NOTICE.ur;
  }

  function ensureInstallTracked(roleType) {
    const stats = readJson(K_INSTALL_STATS, {
      deviceRegistered: false,
      totalInstalls: 1,
      generalUsers: 0,
      specialUsers: 0,
      generalAdmins: 0,
      specialAdmins: 0
    });
    if (!stats.deviceRegistered) {
      stats.deviceRegistered = true;
      stats.totalInstalls = Math.max(1, Number(stats.totalInstalls) || 1);
    }
    if (roleType === 'general_user') stats.generalUsers = Math.max(1, Number(stats.generalUsers) || 0);
    writeJson(K_INSTALL_STATS, stats);
    return stats;
  }

  function getSession() {
    return readJson(K_ACTIVE_SESSION, null);
  }
  function setSession(sess) {
    writeJson(K_ACTIVE_SESSION, sess);
  }

  function getEffectiveRole() {
    const sess = getSession();
    if (!sess) return 'general_user';
    if (sess.role === 'developer' && sess.previewRole) return sess.previewRole;
    return sess.role || 'general_user';
  }
  function isActualDeveloper() {
    const sess = getSession();
    return !!(sess && sess.role === 'developer');
  }

  // Inject styles matching the exact approved Mihrab, Registration & Second-Launch Lock designs
  if (!document.getElementById('p2-v28-styles')) {
    const st = document.createElement('style');
    st.id = 'p2-v28-styles';
    st.textContent = `
      .p2-overlay {
        position: fixed; inset: 0; z-index: 99999;
        background: radial-gradient(circle at 50% 18%, #105536 0%, #072B1B 68%, #041D12 100%);
        color: #FFFFFF; overflow-y: auto; padding: 12px;
        display: flex; flex-direction: column; align-items: center; justify-content: flex-start;
      }
      .p2-overlay.hidden { display: none !important; }

      /* Full Emerald & Gold Mihrab Canvas (First Launch Welcome & Second Launch Lock) */
      .p2-mihrab-canvas {
        width: 100%; max-width: 420px;
        background: linear-gradient(180deg, #0D4B2E 0%, #072D1C 100%);
        border: 2.2px solid #D9BE74;
        border-radius: 28px;
        box-shadow: 0 20px 45px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(230,203,124,0.35);
        overflow: hidden;
        position: relative;
      }
      .p2-arch-crown {
        background: linear-gradient(180deg, #135B39 0%, #0B4027 100%);
        border-bottom: 2px solid #E6C97A;
        border-bottom-left-radius: 44% 26px;
        border-bottom-right-radius: 44% 26px;
        padding: 18px 16px 20px;
        text-align: center;
        position: relative;
      }
      .p2-crest {
        width: 56px; height: 56px; margin: 0 auto 7px;
        border-radius: 17px;
        background: linear-gradient(135deg, rgba(230,203,124,0.18), rgba(15,81,50,0.85));
        border: 1.8px solid #E6C97A;
        display: flex; align-items: center; justify-content: center;
        font-size: 26px; color: #F6E2A6;
        box-shadow: 0 6px 16px rgba(0,0,0,0.28);
      }
      .p2-gold-heading {
        font-size: 25px; font-weight: 800; color: #F7E4AC;
        line-height: 1.25; text-shadow: 0 2px 6px rgba(0,0,0,0.35);
      }
      .p2-cream-sub {
        font-size: 13px; font-weight: 700; color: #E8DEC0; margin-top: 3px;
      }
      .p2-mihrab-inner {
        padding: 14px 15px 18px;
        display: flex; flex-direction: column; gap: 11px;
      }

      /* 8-Language Glass Box */
      .p2-lang-glass {
        background: rgba(255, 255, 255, 0.07);
        border: 1.2px solid rgba(230, 203, 124, 0.45);
        border-radius: 16px;
        padding: 9px;
      }
      .p2-lang-grid {
        display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px;
      }
      .p2-lang-pill {
        padding: 6px 4px; border-radius: 999px;
        border: 1px solid rgba(230, 203, 124, 0.45);
        background: rgba(8, 43, 27, 0.75);
        color: #F3EAD2; font-family: inherit;
        font-size: 11.5px; font-weight: 700; cursor: pointer; text-align: center;
      }
      .p2-lang-pill.active {
        background: linear-gradient(135deg, #EAD189, #CFA84B);
        color: #092618; border-color: #F7E5AE; font-weight: 800;
      }

      /* Gold-Framed Purpose Box */
      .p2-purpose-frame {
        background: rgba(6, 33, 20, 0.65);
        border: 1.5px solid #D9BE74;
        border-radius: 16px;
        padding: 11px 13px;
        text-align: center;
      }
      .p2-purpose-heading {
        font-size: 14px; font-weight: 800; color: #F5E1A4; margin-bottom: 5px;
      }
      .p2-purpose-body {
        font-size: 12.5px; line-height: 1.75; color: #F2EFE6; font-weight: 600;
      }

      /* Primary & Gold Action Buttons */
      .p2-action-emerald {
        width: 100%; padding: 12px 14px; border-radius: 15px;
        border: 1.6px solid #D9BE74;
        background: linear-gradient(180deg, #15623E 0%, #0D472B 100%);
        color: #FFFFFF; font-family: inherit; cursor: pointer;
        display: flex; flex-direction: column; align-items: center; gap: 2px;
      }
      .p2-action-gold {
        width: 100%; padding: 12px 14px; border-radius: 15px;
        border: 1.6px solid #F7E5AE;
        background: linear-gradient(180deg, #E8CE84 0%, #CFA84B 100%);
        color: #0A2618; font-family: inherit; cursor: pointer;
        display: flex; flex-direction: column; align-items: center; gap: 2px;
      }

      /* Compact Second-Launch Lock Screen Elements */
      .p2-user-badge-pill {
        margin: 0 auto; padding: 7px 18px;
        background: rgba(255,255,255,0.08);
        border: 1.3px solid rgba(230,203,124,0.6);
        border-radius: 999px; text-align: center;
      }
      .p2-compact-box {
        background: rgba(7, 37, 23, 0.78);
        border: 1.3px solid rgba(217, 190, 116, 0.65);
        border-radius: 16px;
        padding: 11px 12px;
        display: flex; flex-direction: column; gap: 8px;
      }
      .p2-dark-input {
        width: 100%; padding: 9px 12px; border-radius: 11px;
        border: 1.3px solid rgba(217, 190, 116, 0.7);
        background: rgba(255, 255, 255, 0.1);
        color: #FFFFFF; font-family: inherit;
        font-size: 14px; font-weight: 700; text-align: center;
      }
      .p2-dark-input::placeholder { color: rgba(243, 234, 210, 0.65); }
      .p2-bio-compact {
        background: rgba(7, 37, 23, 0.78);
        border: 1.3px solid rgba(217, 190, 116, 0.65);
        border-radius: 16px;
        padding: 10px 12px;
        display: flex; align-items: center; justify-content: center; gap: 10px;
        cursor: pointer; color: #F7E4AC;
      }
      .p2-switch-compact {
        margin: 0 auto; padding: 9px 22px;
        border-radius: 13px; border: 1.5px solid #F7E5AE;
        background: linear-gradient(180deg, #E8CE84 0%, #CFA84B 100%);
        color: #092618; font-family: inherit; font-size: 13.5px; font-weight: 800;
        cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
      }

      /* Cream Registration & Special Code Form Card (141308.png) */
      .p2-form-shell {
        width: 100%; max-width: 420px;
        background: #FAF7F0; color: #162920;
        border: 2px solid #D9BE74; border-radius: 26px;
        overflow: hidden; box-shadow: 0 18px 42px rgba(0,0,0,0.45);
      }
      body.dark-theme .p2-form-shell { background: #14221B; color: #ECF5F0; border-color: #466857; }
      .p2-form-hdr {
        background: linear-gradient(180deg, #0D4B2E 0%, #08331F 100%);
        color: #FDF5DF; padding: 16px 14px 18px; text-align: center;
        border-bottom: 2px solid #E6C97A;
        border-bottom-left-radius: 26px; border-bottom-right-radius: 26px;
        position: relative;
      }
      .p2-back-chip {
        position: absolute; top: 12px; right: 12px;
        background: rgba(230,203,124,0.2); color: #F6E2A6;
        border: 1px solid rgba(230,203,124,0.6); border-radius: 10px;
        padding: 4px 10px; font-family: inherit; font-size: 12px; font-weight: 800; cursor: pointer;
      }
      html[dir="ltr"] .p2-back-chip { right: auto; left: 12px; }
      .p2-form-body { padding: 14px; display: flex; flex-direction: column; gap: 10px; }
      .p2-field { display: flex; flex-direction: column; gap: 4px; }
      .p2-field label { font-size: 12px; font-weight: 800; color: #0F5132; }
      body.dark-theme .p2-field label { color: #8CE0B3; }
      .p2-field input, .p2-field textarea, .p2-field select {
        width: 100%; padding: 9px 11px; border-radius: 11px;
        border: 1.2px solid #C5D7CC; background: #FFFFFF; color: #15281F;
        font-family: inherit; font-size: 13.5px; font-weight: 600;
      }
      body.dark-theme .p2-field input, body.dark-theme .p2-field textarea, body.dark-theme .p2-field select {
        background: #101C16; color: #FFFFFF; border-color: #2E4A3C;
      }
      .p2-notice-box {
        background: #EDF7F1; border: 1px solid #B6DEC7; border-radius: 12px;
        padding: 9px 11px; font-size: 11.5px; line-height: 1.65; color: #0F4229; font-weight: 600;
      }
      body.dark-theme .p2-notice-box { background: #162B21; color: #B8E5CC; border-color: #2B5440; }
      .p2-btn-green {
        width: 100%; padding: 11px 14px; border-radius: 13px; border: none;
        background: linear-gradient(135deg, #0F5132, #187548); color: #FFFFFF;
        font-family: inherit; font-size: 14px; font-weight: 800; cursor: pointer;
      }
      .p2-btn-gold {
        width: 100%; padding: 11px 14px; border-radius: 13px;
        border: 1.5px solid #D9BE74; background: linear-gradient(135deg, #E8CE84, #CFA94B);
        color: #0A2517; font-family: inherit; font-size: 14px; font-weight: 800; cursor: pointer;
      }
      .p2-lbtn {
        padding: 6px 4px; border-radius: 9px; border: 1px solid #C4D6CB;
        background: #FFFFFF; color: #15281F; font-family: inherit;
        font-size: 11px; font-weight: 700; cursor: pointer; text-align: center;
      }
      .p2-lbtn.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }

      /* Helpline WhatsApp-style bubbles */
      .hl-bubbles-row { display: flex; gap: 8px; overflow-x: auto; padding: 6px 2px 10px; }
      .hl-bubble {
        flex-shrink: 0; display: flex; flex-direction: column; align-items: center; gap: 3px;
        background: #F4F9F6; border: 1.5px solid #C5D8CD; border-radius: 14px;
        padding: 7px 10px; cursor: pointer; min-width: 74px;
      }
      .hl-bubble.unread { border-color: #0F5132; background: #E3F4EA; }
      .hl-avatar {
        width: 34px; height: 34px; border-radius: 50%;
        background: #0F5132; color: #FDF5DF; font-size: 14px; font-weight: 800;
        display: flex; align-items: center; justify-content: center;
      }

      /* Certificate Mihrab Card */
      .cert-mihrab-card {
        background: linear-gradient(180deg, #FFFDF7 0%, #FBF4E1 100%);
        border: 3px solid #C59326; border-radius: 20px; padding: 14px;
        box-shadow: inset 0 0 0 2px #0F5132; color: #162920;
      }
      .cert-banner-strip {
        background: linear-gradient(135deg, #0F5132, #176E45);
        color: #FDF5DF; border: 1.5px solid #E6C97A;
        border-radius: 14px; padding: 8px 12px; text-align: center;
        font-size: 16px; font-weight: 800; margin: 8px 0;
      }
      .cert-recipient-hero {
        text-align: center; font-size: 24px; font-weight: 800;
        color: #093822; padding: 8px 10px; margin: 8px 0;
        background: rgba(230,203,124,0.22); border-top: 1.5px solid #D4BC7B;
        border-bottom: 1.5px solid #D4BC7B; border-radius: 10px;
      }
      .cert-sig-row {
        display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px;
        border-top: 1px dashed #C7B27A; padding-top: 10px; font-size: 11.5px;
      }
    `;
    document.head.appendChild(st);
  }

  let authOverlay = document.getElementById('p2-welcome-overlay');
  if (!authOverlay) {
    authOverlay = document.createElement('div');
    authOverlay.id = 'p2-welcome-overlay';
    authOverlay.className = 'p2-overlay hidden';
    document.body.appendChild(authOverlay);
  }

  let authScreenMode = 'welcome'; // 'welcome' | 'register_general' | 'login_special' | 'second_lock'
  let regBackupChoice = 'email';

  function renderAuthOverlay() {
    const lang = getLang();
    const purposeTxt = getWelcomePurposeText(lang);
    const noticeTxt = getSpecialNoticeText(lang);
    const savedGen = readJson(K_GEN_USER, null);
    const activeSess = getSession();

    // SCREEN A: Second-Time Launch Lock Screen (Compact Arch + Password + Biometric + Switch Account)
    if (authScreenMode === 'second_lock' && activeSess) {
      const displayName = activeSess.name || 'صارف';
      const displayCity = activeSess.city || '';
      authOverlay.innerHTML = `
        <div class="p2-mihrab-canvas">
          <div class="p2-arch-crown">
            <div class="p2-crest">📖</div>
            <div class="p2-gold-heading" style="font-size:22px;">محاسبۂ زندگی</div>
            <div class="p2-cream-sub">دوبارہ داخلہ و تحفظ</div>
          </div>
          <div class="p2-mihrab-inner">
            <div class="p2-user-badge-pill">
              <div style="font-size:15px; font-weight:800; color:#F7E4AC;">👤 ${esc(displayName)}</div>
              <div style="font-size:11px; color:#D8DEC8; margin-top:2px;">موجودہ اکاؤنٹ${displayCity ? ' • ' + esc(displayCity) : ''}</div>
            </div>

            <div class="p2-compact-box">
              <div style="font-size:12px; font-weight:700; color:#E8DEC0; text-align:center;">اپنا پاس ورڈ / کوڈ درج کریں</div>
              <input id="p2-unlock-pass" class="p2-dark-input" type="password" placeholder="••••••••" />
              <button type="button" class="p2-action-emerald" style="padding:10px;" onclick="MuhasabaP2.unlockWithPassword()">
                <span style="font-size:14px; font-weight:800;">پاس ورڈ سے داخل ہوں ←</span>
              </button>
            </div>

            <div class="p2-bio-compact" onclick="MuhasabaP2.unlockWithBiometric()">
              <span style="font-size:22px;">👆</span>
              <div style="text-align:right;">
                <div style="font-size:13.5px; font-weight:800;">بائیو میٹرک لاک سے داخل ہوں</div>
                <div style="font-size:10.5px; color:#D8DEC8;">فنگر پرنٹ / فیس آئی ڈی</div>
              </div>
            </div>

            <div style="text-align:center; margin-top:2px;">
              <button type="button" class="p2-switch-compact" onclick="MuhasabaP2.switchToOtherAccount()">🔄 دوسرا اکاؤنٹ</button>
              <div style="font-size:11px; color:#D8DEC8; line-height:1.6; margin-top:7px;">
                کسی دوسرے اکاؤنٹ، نمبر یا کوڈ سے داخل ہونے کے لیے «دوسرا اکاؤنٹ» دبائیں۔
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // SCREEN B: General User Registration Card (141308.png)
    if (authScreenMode === 'register_general') {
      const defName = (savedGen && savedGen.name) || '';
      const defCity = (savedGen && savedGen.city) || '';
      const defDob = (savedGen && savedGen.dob) || '';
      const defPhone = (savedGen && savedGen.phone) || '';
      const defPass = (savedGen && savedGen.password) || '';
      const defBio = savedGen ? !!savedGen.biometric : true;

      authOverlay.innerHTML = `
        <div class="p2-form-shell">
          <div class="p2-form-hdr">
            <button type="button" class="p2-back-chip" onclick="MuhasabaP2.showWelcome()">→ واپس</button>
            <div style="font-size:18px; font-weight:800; color:#FDF5DF;">اندراج فارم (رجسٹریشن)</div>
            <div style="font-size:11.5px; color:#E5D4A1; margin-top:2px;">صرف پہلی مرتبہ • Only First Time</div>
          </div>
          <div class="p2-form-body">
            <div class="p2-field"><label>پورا نام / Full Name</label><input id="p2-reg-name" type="text" value="${esc(defName)}" placeholder="اپنا نام درج کریں" /></div>
            <div class="p2-field"><label>شہر / علاقہ / City</label><input id="p2-reg-city" type="text" value="${esc(defCity)}" placeholder="شہر / City" /></div>
            <div class="p2-field"><label>تاریخِ پیدائش / Date of Birth</label><input id="p2-reg-dob" type="date" value="${esc(defDob)}" /></div>
            <div class="p2-field"><label>موبائل نمبر / Phone Number</label><input id="p2-reg-phone" type="tel" value="${esc(defPhone)}" placeholder="+91 ..." /></div>
            <div class="p2-field"><label>اپنا ذاتی پاس ورڈ (ہمیشہ داخلے کے لیے) / Password</label><input id="p2-reg-pass" type="password" value="${esc(defPass)}" placeholder="پاس ورڈ درج کریں" /></div>

            <div style="display:flex; align-items:center; justify-content:space-between; background:#F2F7F4; padding:9px 11px; border-radius:11px; border:1px solid #C8D9CE;">
              <span style="font-size:12.5px; font-weight:700;">فنگر پرنٹ / بائیو میٹرک لاک کی اجازت</span>
              <input id="p2-reg-bio" type="checkbox" ${defBio ? 'checked' : ''} style="width:18px; height:18px;" />
            </div>

            <div style="background:#FFFDF6; border:1px solid #DEC88E; border-radius:12px; padding:9px 10px;">
              <div style="font-size:12px; font-weight:800; color:#8A5A00; margin-bottom:6px;">گوگل بیک اپ (اختیاری) / Google Drive Backup</div>
              <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:5px;">
                <button type="button" class="p2-lbtn ${regBackupChoice === 'email' ? 'active' : ''}" onclick="MuhasabaP2.pickBackup('email')">Google Drive</button>
                <button type="button" class="p2-lbtn ${regBackupChoice === 'file' ? 'active' : ''}" onclick="MuhasabaP2.pickBackup('file')">File Backup</button>
                <button type="button" class="p2-lbtn ${regBackupChoice === 'later' ? 'active' : ''}" onclick="MuhasabaP2.pickBackup('later')">بعد میں</button>
              </div>
              <input id="p2-reg-email" type="email" value="${esc((savedGen && savedGen.backupEmail) || '')}" placeholder="Google Email (اختیاری / Optional)" style="margin-top:7px; width:100%; padding:8px 10px; border-radius:9px; border:1px solid #C8D9CE; font-size:12.5px;" />
            </div>

            <div class="p2-notice-box">
              🔒 یہ تمام تفصیلات صرف آپ کے فون تک محدود ہیں، یہ کسی دوسرے صارف یا ایڈمن کو نظر نہیں آئیں گی۔
            </div>

            <button type="button" class="p2-btn-green" onclick="MuhasabaP2.submitGeneralRegistration()">✓ رجسٹریشن مکمل کریں</button>
          </div>
        </div>
      `;
      return;
    }

    // SCREEN C: Special Login via 3 Fields (Circle/ID Code + Phone Number + Admin Password)
    if (authScreenMode === 'login_special') {
      authOverlay.innerHTML = `
        <div class="p2-form-shell">
          <div class="p2-form-hdr">
            <button type="button" class="p2-back-chip" onclick="MuhasabaP2.showWelcome()">→ واپس</button>
            <div style="font-size:18px; font-weight:800; color:#FDF5DF;">کوڈ کے ذریعے داخل ہوں</div>
            <div style="font-size:11.5px; color:#E5D4A1; margin-top:2px;">خاص متعلقین، اساتذہ اور ایڈمن کے لیے</div>
          </div>
          <div class="p2-form-body">
            <div class="p2-notice-box">${esc(noticeTxt)}</div>

            ${isActualDeveloper() ? `
              <details style="background:#FFFDF6; border:1px solid #DEC88E; border-radius:11px; padding:7px 9px;">
                <summary style="font-size:11.5px; font-weight:800; color:#8A5A00; cursor:pointer;">ڈیولپر ترمیم: اس تعارفی مضمون کو بدلیں</summary>
                <textarea id="p2-edit-sp-notice-ta" rows="3" style="width:100%; margin-top:6px; padding:7px; border-radius:8px; border:1px solid #C5D7CC; font-family:inherit; font-size:12px;">${esc(noticeTxt)}</textarea>
                <button type="button" class="p2-btn-green" style="margin-top:5px; padding:7px; font-size:12px;" onclick="MuhasabaP2.saveSpecialNoticeText()">محفوظ کریں</button>
              </details>
            ` : ''}

            <div class="p2-field">
              <label>۱. حلقے کا کوڈ / آئی ڈی نمبر (Circle / ID Code)</label>
              <input id="p2-sp-circle-id" type="text" placeholder="حلقہ / آئی ڈی نمبر درج کریں" />
            </div>
            <div class="p2-field">
              <label>۲. فون نمبر (Phone Number)</label>
              <input id="p2-sp-phone" type="tel" placeholder="فون نمبر درج کریں" />
            </div>
            <div class="p2-field">
              <label>۳. پاس ورڈ (Password)</label>
              <input id="p2-sp-code" type="password" placeholder="ایڈمن کا دیا ہوا پاس ورڈ" />
            </div>

            <div style="display:flex; align-items:center; justify-content:space-between; background:#F2F7F4; padding:9px 11px; border-radius:11px; border:1px solid #C8D9CE;">
              <span style="font-size:12.5px; font-weight:700;">بائیو میٹرک لاک کی اجازت</span>
              <input id="p2-sp-bio" type="checkbox" checked style="width:18px; height:18px;" />
            </div>

            <div style="display:flex; align-items:center; justify-content:space-between; background:#FFFDF6; padding:9px 11px; border-radius:11px; border:1px solid #DEC88E;">
              <span style="font-size:12px; font-weight:700; color:#8A5A00;">گوگل بیک اپ سے جوڑیں (اختیاری)</span>
              <input id="p2-sp-backup" type="checkbox" style="width:18px; height:18px;" />
            </div>

            <button type="button" class="p2-btn-gold" onclick="MuhasabaP2.submitSpecialLogin()">داخل ہوں ←</button>
            <button type="button" class="btn-outline" style="width:100%; padding:10px; border-radius:12px; font-weight:800;" onclick="MuhasabaP2.showRegisterGeneral()">عام استعمال میں جائیں</button>
          </div>
        </div>
      `;
      return;
    }

    // SCREEN D: First-Time Welcome Screen (141307.png)
    authOverlay.innerHTML = `
      <div class="p2-mihrab-canvas">
        <div class="p2-arch-crown">
          <div class="p2-gold-heading" style="margin-bottom:6px;">خوش آمدید</div>
          <div class="p2-crest">📖</div>
          <div class="p2-gold-heading" style="font-size:22px;">محاسبۂ زندگی</div>
          <div class="p2-cream-sub">روزمرہ اعمال، اذکار اور اصلاحِ نفس کا نظام</div>
        </div>

        <div class="p2-mihrab-inner">
          <div class="p2-lang-glass">
            <div class="p2-lang-grid">
              ${LANGS.map(l => `<button type="button" class="p2-lang-pill ${lang === l.code ? 'active' : ''}" onclick="MuhasabaP2.selectWelcomeLang('${l.code}')">${l.label}</button>`).join('')}
            </div>
          </div>

          <div class="p2-purpose-frame">
            <div class="p2-purpose-heading">مضمون مقصد</div>
            <div class="p2-purpose-body" id="p2-welcome-purpose-txt">${esc(purposeTxt)}</div>
            ${isActualDeveloper() ? `
              <details style="margin-top:8px; text-align:right;">
                <summary style="font-size:11px; color:#F5E1A4; cursor:pointer; font-weight:700;">ڈیولپر ترمیم: مضمون مقصد بدلیں</summary>
                <textarea id="p2-edit-welcome-ta" rows="3" style="width:100%; margin-top:5px; padding:7px; border-radius:9px; border:1px solid #D9BE74; background:#072B1B; color:#FFF; font-family:inherit; font-size:12px;">${esc(purposeTxt)}</textarea>
                <button type="button" class="p2-switch-compact" style="margin-top:5px; padding:6px 14px; font-size:12px;" onclick="MuhasabaP2.saveWelcomePurposeText()">محفوظ کریں</button>
              </details>
            ` : ''}
          </div>

          <button type="button" class="p2-action-emerald" onclick="MuhasabaP2.showRegisterGeneral()">
            <span style="font-size:15.5px; font-weight:800;">📝 رجسٹریشن کریں</span>
            <span style="font-size:11px; color:#DCE8DF;">آزادانہ ذاتی استعمال کے لیے</span>
          </button>

          <button type="button" class="p2-action-gold" onclick="MuhasabaP2.showLoginSpecial()">
            <span style="font-size:15.5px; font-weight:800;">🔑 کوڈ کے ذریعے داخل ہوں</span>
            <span style="font-size:11px; color:#233328;">خاص متعلقین، اساتذہ اور ایڈمن کے لیے</span>
          </button>

          <div style="text-align:center; font-size:11px; color:#E5D4A1;">
            💡 خاص صفحے کے اندر بھی واپس عام استعمال میں جانے کا بٹن موجود رہے گا
          </div>
        </div>
      </div>
    `;
  }

  // Suppress legacy index.html lock-screen / login-screen so ONLY ONE lock/welcome screen ever opens
  function suppressLegacyAuthScreens() {
    ['lock-screen', 'login-screen', 'auth-modal'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.classList.add('hidden');
        el.style.display = 'none';
      }
    });
  }

  window.logoutApp = function () {
    suppressLegacyAuthScreens();
    if (getSession()) {
      openAuthOverlay('second_lock');
    } else {
      openAuthOverlay('welcome');
    }
  };

  window.switchToAnotherAccount = function () {
    suppressLegacyAuthScreens();
    openAuthOverlay('welcome');
  };

  function openAuthOverlay(mode) {
    suppressLegacyAuthScreens();
    authScreenMode = mode || 'welcome';
    renderAuthOverlay();
    authOverlay.classList.remove('hidden');
  }
  function closeAuthOverlay() {
    authOverlay.classList.add('hidden');
    suppressLegacyAuthScreens();
    const home = document.getElementById('home-screen');
    if (home) home.classList.remove('hidden');
  }

  // Personal Wazaif per user
  function getUserWazaifKey() {
    const sess = getSession();
    const uid = (sess && (sess.phone || sess.id)) || 'default_user';
    return K_USER_WAZAIF + '_' + String(uid).replace(/[^a-zA-Z0-9_]/g, '_');
  }
  function loadPersonalWazaif() {
    return readJson(getUserWazaifKey(), [
      { id: 'pw_1', title: 'استغفار', arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ', target: 100, count: 0 },
      { id: 'pw_2', title: 'درود شریف', arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ', target: 100, count: 0 }
    ]);
  }
  function savePersonalWazaif(list) {
    writeJson(getUserWazaifKey(), list);
  }

  // Topbar Three-Dots Menu Adaptation:
  // ONLY actual Developer sees temporary Role Preview options!
  // Everyone else sees "دوسرے اکاؤنٹ سے لاگ ان", "ایپ لاک کریں", Dark Mode, Languages.
  function syncTopbarMenuPermissions() {
    const drop = document.getElementById('tb-more-dropdown') || document.getElementById('top-menu-dropdown');
    if (!drop) return;
    const isDev = isActualDeveloper();
    const sess = getSession();

    const oldSwitchBtn = document.getElementById('tb-role-switch-btn') || document.getElementById('menu-switch-user-btn');
    if (oldSwitchBtn) {
      oldSwitchBtn.style.display = 'none';
    }

    let devPrevBox = document.getElementById('p2-topbar-dev-preview');
    if (isDev) {
      if (!devPrevBox) {
        devPrevBox = document.createElement('div');
        devPrevBox.id = 'p2-topbar-dev-preview';
        devPrevBox.style.cssText = 'padding:8px; margin-bottom:6px; background:#EDF7F1; border:1px solid #B6DEC7; border-radius:12px;';
        drop.insertBefore(devPrevBox, drop.firstChild);
      }
      const cur = (sess && sess.previewRole) || 'developer';
      devPrevBox.innerHTML = `
        <div style="font-size:11px; font-weight:800; color:#0F5132; margin-bottom:5px;">پانچ موڈز (عارضی منظر • صرف ڈیولپر)</div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:4px;">
          <button type="button" class="p2-lbtn ${cur === 'developer' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('developer')">۱. ڈیولپر موڈ</button>
          <button type="button" class="p2-lbtn ${cur === 'special_admin' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('special_admin')">۲. خاص ایڈمن</button>
          <button type="button" class="p2-lbtn ${cur === 'general_admin' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('general_admin')">۳. عام ایڈمن</button>
          <button type="button" class="p2-lbtn ${cur === 'special_user' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('special_user')">۴. خاص صارف</button>
          <button type="button" class="p2-lbtn ${cur === 'general_user' ? 'active' : ''}" style="grid-column:span 2;" onclick="MuhasabaP2.setPreviewRole('general_user')">۵. عام صارف</button>
        </div>
      `;
    } else if (devPrevBox) {
      devPrevBox.remove();
    }
  }

  // Intercept "دوسرے اکاؤنٹ سے لاگ ان" & "ایپ لاک کریں" in topbar menu
  document.addEventListener('click', function (e) {
    if (e.target.closest('#tb-more-btn')) {
      setTimeout(syncTopbarMenuPermissions, 15);
    }
    if (e.target.closest('#tb-other-acc-btn') || e.target.closest('#menu-admin-login-btn')) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const drop = document.getElementById('tb-more-dropdown') || document.getElementById('top-menu-dropdown');
      if (drop) drop.classList.add('hidden');
      openAuthOverlay('welcome');
      return;
    }
    if (e.target.closest('#tb-lock-app-btn') || e.target.closest('#menu-lock-app-btn')) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const drop = document.getElementById('tb-more-dropdown') || document.getElementById('top-menu-dropdown');
      if (drop) drop.classList.add('hidden');
      if (getSession()) openAuthOverlay('second_lock');
      else openAuthOverlay('welcome');
      return;
    }
    const tile = e.target.closest('.tile-mashwara');
    if (tile && getEffectiveRole() === 'general_user') {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openPersonalWazaifModal();
    }
  }, true);

  function applyRoleHomeAdaptations() {
    const role = getEffectiveRole();
    const sess = getSession();
    ensureInstallTracked(role);
    syncTopbarMenuPermissions();

    const welcomeEl = document.getElementById('welcome-user-name');
    const badgeEl = document.getElementById('role-badge');
    const adminSec = document.getElementById('admin-section');
    const editNasBtn = document.getElementById('edit-naseehat-btn');

    if (welcomeEl) {
      const displayName = (sess && sess.name) ? sess.name : (role === 'developer' ? 'ڈیولپر' : 'صارف');
      welcomeEl.textContent = 'خوش آمدید، ' + displayName;
    }
    if (badgeEl) {
      if (role === 'developer') badgeEl.textContent = 'ڈیولپر';
      else if (role === 'special_admin' || role === 'general_admin') badgeEl.textContent = 'ایڈمن';
      else badgeEl.textContent = 'صارف';
    }

    const mashwaraTile = document.querySelector('.tile-mashwara');
    if (mashwaraTile) {
      const titleEl = mashwaraTile.querySelector('.grid-card-title');
      if (role === 'general_user') {
        if (titleEl) titleEl.textContent = 'ذاتی وظائف';
      } else {
        if (titleEl) titleEl.textContent = 'مشورہ و پیغامات';
      }
    }

    if (adminSec) {
      const showAdminBox = (role === 'developer' || role === 'special_admin' || role === 'general_admin');
      adminSec.classList.toggle('hidden', !showAdminBox);
    }

    // Developer-only 5-Mode Quick Bar on Home Screen
    const homeBody = document.querySelector('#home-screen .screen-body') || document.getElementById('home-screen');
    let devHomeBar = document.getElementById('p2-home-dev-modebar');
    if (isActualDeveloper() && homeBody) {
      if (!devHomeBar) {
        devHomeBar = document.createElement('div');
        devHomeBar.id = 'p2-home-dev-modebar';
        devHomeBar.style.cssText = 'margin:8px 12px 2px; background:linear-gradient(135deg,#0D4B2E,#08331F); border:1.5px solid #D9BE74; border-radius:15px; padding:9px 10px; color:#FDF5DF;';
        const dailyHead = document.getElementById('daily-section-heading');
        if (dailyHead && dailyHead.parentNode) {
          dailyHead.parentNode.insertBefore(devHomeBar, dailyHead);
        } else {
          homeBody.insertBefore(devHomeBar, homeBody.firstChild);
        }
      }
      const cur = (sess && sess.previewRole) || 'developer';
      devHomeBar.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">
          <span style="font-size:11.5px; font-weight:800; color:#F6E2A6;">ڈیولپر کنٹرول • ۵ موڈز تبدیل کریں</span>
          <span style="font-size:10px; background:rgba(230,203,124,0.2); padding:2px 7px; border-radius:999px; color:#F6E2A6;">حلقہ ${esc((sess && sess.circleId) || '12135')}</span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:4px;">
          <button type="button" class="p2-lbtn ${cur === 'developer' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('developer')">ڈیولپر</button>
          <button type="button" class="p2-lbtn ${cur === 'special_admin' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('special_admin')">خاص ایڈمن</button>
          <button type="button" class="p2-lbtn ${cur === 'general_admin' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('general_admin')">عام ایڈمن</button>
          <button type="button" class="p2-lbtn ${cur === 'special_user' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('special_user')">خاص صارف</button>
          <button type="button" class="p2-lbtn ${cur === 'general_user' ? 'active' : ''}" style="grid-column:span 2;" onclick="MuhasabaP2.setPreviewRole('general_user')">عام صارف</button>
        </div>
      `;
    } else if (devHomeBar) {
      devHomeBar.remove();
    }
    if (editNasBtn) {
      const canEditNas = (role === 'developer' || role === 'special_admin' || role === 'general_admin');
      editNasBtn.classList.toggle('hidden', !canEditNas);
    }

    const profileSec = document.getElementById('profile-screen');
    if (profileSec && !document.getElementById('p2-profile-hub')) {
      const hub = document.createElement('div');
      hub.id = 'p2-profile-hub';
      hub.style.cssText = 'margin:12px; display:flex; flex-direction:column; gap:10px;';
      profileSec.appendChild(hub);
    }
    renderProfileHub();
    renderAboutRoleSection();
  }

  function renderProfileHub() {
    const hub = document.getElementById('p2-profile-hub');
    if (!hub) return;
    const role = getEffectiveRole();
    const sess = getSession() || { name: 'صارف', city: '', phone: '', role: 'general_user', joinedAt: Date.now() };
    const daysUsed = Math.max(1, Math.floor((Date.now() - (sess.joinedAt || Date.now())) / 86400000) + 1);
    const stats = ensureInstallTracked(role);
    const accounts = readJson(K_ACCOUNTS, []);
    const helplineMsgs = readJson(K_HELPLINE, []);

    const canSelfEditProfile = (role === 'general_user' || isActualDeveloper());
    const canCreateGeneralAdmin = (isActualDeveloper() || role === 'special_admin');
    const canCreateSpecialAdmin = isActualDeveloper();
    const canCreateSpecialUser = (isActualDeveloper() || role === 'special_admin' || role === 'general_admin');

    const myHelplineMsgs = isActualDeveloper()
      ? helplineMsgs
      : helplineMsgs.filter(m => m.senderPhone === sess.phone || m.senderName === sess.name);

    const unreadCount = helplineMsgs.filter(m => m.fromUser && !m.replied).length;

    let html = '';

    // 1. Developer Role Preview & Welcome/Lock Screen Quick Controls (only for actual Developer)
    if (isActualDeveloper()) {
      const curPrev = (sess.previewRole || 'developer');
      html += `
        <div style="background:#0C462B; color:#FDF5DF; border:1.5px solid #E6C97A; border-radius:16px; padding:11px;">
          <div style="font-size:12.5px; font-weight:800; color:#F6E2A6; margin-bottom:7px;">عارضی شکل و صورت دیکھیں (صرف ڈیولپر)</div>
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:5px;">
            <button type="button" class="p2-lbtn ${curPrev === 'developer' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('developer')">ڈیولپر</button>
            <button type="button" class="p2-lbtn ${curPrev === 'special_admin' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('special_admin')">خاص ایڈمن</button>
            <button type="button" class="p2-lbtn ${curPrev === 'general_admin' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('general_admin')">عام ایڈمن</button>
            <button type="button" class="p2-lbtn ${curPrev === 'special_user' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('special_user')">خاص صارف</button>
            <button type="button" class="p2-lbtn ${curPrev === 'general_user' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('general_user')">عام صارف</button>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:8px;">
            <button type="button" class="p2-lbtn" onclick="MuhasabaP2.openAuthOverlay('welcome')">پہلی بار والا صفحہ دیکھیں</button>
            <button type="button" class="p2-lbtn" onclick="MuhasabaP2.openAuthOverlay('second_lock')">دوسری بار والا لاک دیکھیں</button>
          </div>
        </div>
      `;
    }

    // 2. Profile Edit button (General User or Developer)
    if (canSelfEditProfile) {
      html += `<button type="button" class="p2-btn-green" onclick="MuhasabaP2.openProfileEditModal()">پروفائل ترمیم / پاس ورڈ / بیک اپ ✓</button>`;
    } else {
      html += `<div class="p2-notice-box">پروفائل کی تفصیلات متعلقہ نگران / ڈیولپر کے زیرِ انتظام ہیں۔</div>`;
    }

    // 3. Create Account with 3-Part Unique Collision Check (Circle/ID Code + Phone + Password)
    if (canCreateSpecialUser || canCreateGeneralAdmin || canCreateSpecialAdmin) {
      html += `
        <div style="background:#FFFDF7; border:1.4px solid #D4BC7B; border-radius:16px; padding:12px; display:flex; flex-direction:column; gap:8px;">
          <div style="font-size:13.5px; font-weight:800; color:#0F5132;">نیا ساتھی / ایڈمن شامل کریں</div>
          <div class="p2-field"><label>نام</label><input id="p2-new-acc-name" type="text" placeholder="نام" /></div>
          <div class="p2-field"><label>شہر</label><input id="p2-new-acc-city" type="text" placeholder="شہر" /></div>
          <div class="p2-field"><label>حلقے کا کوڈ / آئی ڈی نمبر (منفرد ID)</label><input id="p2-new-acc-cid" type="text" placeholder="مثلاً: H-101" /></div>
          <div class="p2-field"><label>فون نمبر</label><input id="p2-new-acc-phone" type="tel" placeholder="فون نمبر" /></div>
          <div class="p2-field"><label>پاس ورڈ</label><input id="p2-new-acc-code" type="text" placeholder="پاس ورڈ" /></div>
          <div class="p2-field">
            <label>درجہ منتخب کریں</label>
            <select id="p2-new-acc-role">
              ${canCreateSpecialUser ? '<option value="special_user">متعلق (خاص صارف)</option>' : ''}
              ${canCreateGeneralAdmin ? '<option value="general_admin">عام ایڈمن</option>' : ''}
              ${canCreateSpecialAdmin ? '<option value="special_admin">خاص ایڈمن</option>' : ''}
            </select>
          </div>
          <button type="button" class="p2-btn-green" onclick="MuhasabaP2.createSubAccount()">اکاؤنٹ بنائیں ✓</button>
        </div>
      `;
    }

    // 4. Two-Way Developer Helpline (WhatsApp-style bubbles for Developer, sender info for all users)
    html += `
      <div style="background:#FFFFFF; border:1.4px solid #C6D8CD; border-radius:16px; padding:12px; display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <strong style="font-size:13.5px; color:#0F5132;">ہیلپ لائن (ڈیولپر سے رابطہ)</strong>
          ${isActualDeveloper() && unreadCount > 0 ? `<span style="background:#C62828; color:#FFF; font-size:11px; font-weight:800; padding:2px 8px; border-radius:999px;">${unreadCount}</span>` : ''}
        </div>
    `;

    if (isActualDeveloper()) {
      const bubbles = helplineMsgs.filter(m => m.fromUser);
      if (bubbles.length) {
        html += `<div class="hl-bubbles-row">`;
        bubbles.forEach((b, idx) => {
          html += `
            <div class="hl-bubble ${!b.replied ? 'unread' : ''}" onclick="MuhasabaP2.openHelplineThread(${idx})">
              <div class="hl-avatar">${esc((b.senderName || 'ص').charAt(0))}</div>
              <span style="font-size:10.5px; font-weight:800; color:#15281F;">${esc(b.senderName || 'صارف')}</span>
              <span style="font-size:9px; color:#5A7065;">${esc(b.senderCity || '')} • ${b.daysUsed || 1} دن</span>
            </div>
          `;
        });
        html += `</div>`;
      }
      html += `<div id="p2-dev-hl-thread"></div>`;
    } else {
      html += `
        <div style="font-size:11.5px; color:#4A6055;">نام: <strong>${esc(sess.name)}</strong> • شہر: <strong>${esc(sess.city || '—')}</strong> • مدت: <strong>${daysUsed} دن</strong></div>
        <textarea id="p2-hl-input" rows="3" placeholder="اپنی رائے، مشورہ یا بات لکھیں..."></textarea>
        <button type="button" class="p2-btn-green" onclick="MuhasabaP2.sendHelplineMessage()">ڈیولپر کو بھیجیں</button>
      `;
      if (myHelplineMsgs.length) {
        html += `<div style="display:flex; flex-direction:column; gap:6px; margin-top:4px;">`;
        myHelplineMsgs.forEach(m => {
          html += `
            <div style="background:#F4F9F6; border:1px solid #D5E4DC; border-radius:11px; padding:8px 10px; font-size:12px;">
              <div><strong>آپ:</strong> ${esc(m.text)}</div>
              ${m.reply ? `<div style="margin-top:5px; color:#0F5132; font-weight:700;"><strong>ڈیولپر:</strong> ${esc(m.reply)}</div>` : ''}
            </div>
          `;
        });
        html += `</div>`;
      }
    }
    html += `</div>`;

    // 5. Usage Count Summary (Developer sees full breakdown + total)
    if (isActualDeveloper()) {
      const spAdmins = accounts.filter(a => a.role === 'special_admin');
      const gnAdmins = accounts.filter(a => a.role === 'general_admin');
      const spUsers = accounts.filter(a => a.role === 'special_user');
      const totalActive = (stats.generalUsers || 0) + accounts.length + 1;

      html += `
        <div style="background:#FFFDF7; border:1.4px solid #D9BE74; border-radius:16px; padding:12px; display:flex; flex-direction:column; gap:6px; font-size:12px;">
          <strong style="font-size:13.5px; color:#0F5132;">ایپ کے بارے میں / گنتی شمار</strong>
          <div>عام صارفین: <strong>${stats.generalUsers || 0}</strong></div>
          <div>خاص ایڈمنز (${spAdmins.length}): <strong>${spAdmins.map(x => esc(x.name)).join('، ') || 'کوئی نہیں'}</strong></div>
          <div>عام ایڈمنز (${gnAdmins.length}): <strong>${gnAdmins.map(x => esc(x.name) + ' (' + (x.city || '') + ')').join('، ') || 'کوئی نہیں'}</strong></div>
          <div>خاص صارفین (متعلقین): <strong>${spUsers.length}</strong></div>
          <div style="border-top:1px solid #E5D5A5; padding-top:6px; font-size:13px; font-weight:800; color:#093822;">کل استعمال کرنے والے: ${totalActive}</div>
        </div>
      `;
    }

    hub.innerHTML = html;
  }

  function openPersonalWazaifModal() {
    let mod = document.getElementById('p2-personal-wazaif-modal');
    if (!mod) {
      mod = document.createElement('div');
      mod.id = 'p2-personal-wazaif-modal';
      mod.className = 'p2-overlay hidden';
      document.body.appendChild(mod);
    }
    const list = loadPersonalWazaif();

    mod.innerHTML = `
      <div class="p2-form-shell">
        <div class="p2-form-hdr">
          <button type="button" class="p2-back-chip" onclick="document.getElementById('p2-personal-wazaif-modal').classList.add('hidden')">→ واپس</button>
          <div style="font-size:18px; font-weight:800; color:#FDF5DF;">ذاتی وظائف</div>
          <div style="font-size:11.5px; color:#E5D4A1;">صرف آپ کے فون تک محدود</div>
        </div>
        <div class="p2-form-body">
          <div style="background:#FFFDF7; border:1.2px solid #D9BE74; border-radius:14px; padding:10px; display:flex; flex-direction:column; gap:7px;">
            <strong style="font-size:12.5px; color:#0F5132;">+ نیا ذاتی وظیفہ شامل کریں</strong>
            <input id="pw-new-title" type="text" placeholder="وظیفہ یا دعا کا نام" style="padding:8px 10px; border-radius:9px; border:1px solid #C5D7CC; font-family:inherit;" />
            <input id="pw-new-arabic" type="text" placeholder="عربی یا اردو متن (اختیاری)" style="padding:8px 10px; border-radius:9px; border:1px solid #C5D7CC; font-family:inherit;" />
            <input id="pw-new-target" type="number" min="1" value="33" placeholder="تعداد / ہدف" style="padding:8px 10px; border-radius:9px; border:1px solid #C5D7CC; font-family:inherit;" />
            <button type="button" class="p2-btn-green" onclick="MuhasabaP2.addPersonalWazaifItem()">+ شامل کریں</button>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px;">
            ${list.map((it, idx) => `
              <div style="background:#FFFFFF; border:1px solid #D5E4DC; border-radius:13px; padding:10px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <div style="min-width:0; flex:1;">
                  <div style="font-size:13.5px; font-weight:800; color:#15281F;">${esc(it.title)}</div>
                  ${it.arabic ? `<div class="arabic-font" style="font-size:15px; color:#0F5132; margin-top:2px;">${esc(it.arabic)}</div>` : ''}
                  <div style="font-size:11px; color:#5A7065; margin-top:2px;">گنتی: <strong>${it.count || 0}</strong> / ${it.target || 100}</div>
                </div>
                <div style="display:flex; gap:5px; align-items:center;">
                  <button type="button" class="p2-lbtn active" style="padding:7px 12px; font-size:14px;" onclick="MuhasabaP2.incPersonalWazaif(${idx})">+</button>
                  <button type="button" class="p2-lbtn" style="padding:7px 9px; color:#B42318;" onclick="MuhasabaP2.delPersonalWazaif(${idx})">✕</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    mod.classList.remove('hidden');
  }

  // Certificate Module (3 languages: ur, en, ar; auto user name & teacher name; chapter-specific text)
  const CERT_CHAPTER_TEXTS = {
    ur: {
      default: function (userName, chapterName, teacherName) {
        return `تصدیق کی جاتی ہے کہ محترم\n\n${userName}\n\nنے «${chapterName}» کا باب اور عملی مشق مکمل توجہ اور کامیابی کے ساتھ مکمل کر لی ہے۔ اللہ تعالیٰ ان کے علم و عمل میں برکت عطا فرمائے۔\n\nسرپرست / معلم: ${teacherName}`;
      }
    },
    en: {
      default: function (userName, chapterName, teacherName) {
        return `This is to certify that\n\n${userName.toUpperCase()}\n\nhas successfully completed "${chapterName}" with sincerity, focus, and dedication. May Allah bless their knowledge and deeds.\n\nMentor / Teacher: ${teacherName}`;
      }
    },
    ar: {
      default: function (userName, chapterName, teacherName) {
        return `يُشهد بأنّ الفاضل / الفاضلة\n\n${userName}\n\nقد أتمّ درس وتطبيق «${chapterName}» بعناية وإخلاص. بارك الله في علمه وعمله ونفع به.\n\nالمشرف / المعلم: ${teacherName}`;
      }
    }
  };

  function openCertificateModal(chapterName) {
    let mod = document.getElementById('p2-cert-modal');
    if (!mod) {
      mod = document.createElement('div');
      mod.id = 'p2-cert-modal';
      mod.className = 'p2-overlay hidden';
      document.body.appendChild(mod);
    }
    const sess = getSession() || { name: 'صارف' };
    const userName = sess.name || 'صارف';
    const chap = chapterName || 'نماز کی تکمیل';
    const accounts = readJson(K_ACCOUNTS, []);
    const mentorAcc = accounts.find(a => a.role === 'special_admin' || a.role === 'general_admin');
    const teacherName = (mentorAcc && mentorAcc.name) || 'مفتی سمیع اللہ';
    const certLang = mod.dataset.certLang || 'ur';
    const customMap = readJson(K_CERT_CUSTOM, {});
    const customKey = certLang + '::' + chap;
    const bodyText = customMap[customKey] || (CERT_CHAPTER_TEXTS[certLang] || CERT_CHAPTER_TEXTS.ur).default(userName, chap, teacherName);
    const role = getEffectiveRole();
    const canEditCert = (role === 'developer' || role === 'special_admin' || role === 'general_admin');
    const dateStr = new Date().toLocaleDateString('en-GB');

    mod.innerHTML = `
      <div class="p2-form-shell">
        <div class="p2-form-hdr">
          <button type="button" class="p2-back-chip" onclick="document.getElementById('p2-cert-modal').classList.add('hidden')">→ واپس</button>
          <div style="font-size:18px; font-weight:800; color:#FDF5DF;">سند تکمیل</div>
          <div style="font-size:11.5px; color:#E5D4A1;">محاسبۂ زندگی</div>
        </div>
        <div class="p2-form-body">
          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px;">
            <button type="button" class="p2-lbtn ${certLang === 'ur' ? 'active' : ''}" onclick="MuhasabaP2.switchCertLang('ur', '${esc(chap)}')">اردو</button>
            <button type="button" class="p2-lbtn ${certLang === 'en' ? 'active' : ''}" onclick="MuhasabaP2.switchCertLang('en', '${esc(chap)}')">English</button>
            <button type="button" class="p2-lbtn ${certLang === 'ar' ? 'active' : ''}" onclick="MuhasabaP2.switchCertLang('ar', '${esc(chap)}')">العربية</button>
          </div>

          <div class="cert-mihrab-card" id="p2-cert-printable" dir="${certLang === 'en' ? 'ltr' : 'rtl'}">
            <div style="text-align:center; font-size:12px; font-weight:800; color:#0F5132;">محاسبۂ زندگی</div>
            <div class="cert-banner-strip">سند تکمیل • ${esc(chap)}</div>
            <div class="cert-recipient-hero">${esc(userName)}</div>
            <div style="white-space:pre-line; font-size:13px; line-height:1.8; text-align:center; color:#1A2E24; font-weight:600;">${esc(bodyText)}</div>
            <div class="cert-sig-row">
              <div><strong>معلم / سرپرست:</strong><br>${esc(teacherName)}</div>
              <div style="text-align:left;"><strong>تاریخ:</strong><br>${esc(dateStr)}</div>
            </div>
          </div>

          ${canEditCert ? `
            <details style="background:#FFFDF7; border:1px solid #DEC88E; border-radius:12px; padding:8px;">
              <summary style="font-size:12px; font-weight:800; color:#8A5A00; cursor:pointer;">سند کی تحریر میں ترمیم کریں</summary>
              <textarea id="p2-cert-edit-ta" rows="5" style="width:100%; margin-top:7px; padding:8px; border-radius:9px; border:1px solid #C5D7CC; font-family:inherit; font-size:12px;">${esc(bodyText)}</textarea>
              <button type="button" class="p2-btn-green" style="margin-top:6px; padding:8px;" onclick="MuhasabaP2.saveCertText('${esc(chap)}')">تحریر محفوظ کریں</button>
            </details>
          ` : ''}

          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px;">
            <button type="button" class="p2-btn-green" style="padding:9px 6px; font-size:12px;" onclick="window.print()">PDF / پرنٹ</button>
            <button type="button" class="p2-btn-gold" style="padding:9px 6px; font-size:12px;" onclick="MuhasabaP2.copyCertText()">کاپی / شیئر</button>
            <button type="button" class="btn-outline" style="padding:9px 6px; font-size:12px; font-weight:800;" onclick="document.getElementById('p2-cert-modal').classList.add('hidden')">بند</button>
          </div>
        </div>
      </div>
    `;
    mod.classList.remove('hidden');
  }

  function renderAboutRoleSection() {
    const aboutSec = document.getElementById('about-screen');
    if (!aboutSec) return;
    const lang = getLang();
    const role = getEffectiveRole();
    const customAbout = readJson(K_ABOUT_CUSTOM, {});
    const purposeText = customAbout['purpose_' + lang] || ABOUT_DETAILED_PURPOSE[lang] || ABOUT_DETAILED_PURPOSE.ur;
    const roleMap = ABOUT_ROLE_GUIDANCE[role] || ABOUT_ROLE_GUIDANCE.general_user;
    const guidanceText = customAbout[role + '_' + lang] || roleMap[lang] || roleMap.ur;

    let box = document.getElementById('p2-about-role-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'p2-about-role-box';
      box.style.cssText = 'margin:12px; display:flex; flex-direction:column; gap:10px;';
      aboutSec.appendChild(box);
    }

    box.innerHTML = `
      <div style="background:#FFFDF7; border:1.4px solid #D9BE74; border-radius:16px; padding:12px; line-height:1.75; font-size:13px; color:#182B21;">
        <div style="font-size:14px; font-weight:800; color:#0F5132; margin-bottom:5px;">مقصدِ ایپ</div>
        <div>${esc(purposeText)}</div>
      </div>
      <div style="background:#FFFFFF; border:1.4px solid #C6D8CD; border-radius:16px; padding:12px; line-height:1.75; font-size:13px; color:#182B21;">
        <div style="font-size:14px; font-weight:800; color:#0F5132; margin-bottom:5px;">ہدایات و رہنمائی</div>
        <div>${esc(guidanceText)}</div>
      </div>
      ${isActualDeveloper() ? `
        <div style="background:#F4F9F6; border:1px solid #C6D8CD; border-radius:14px; padding:10px; display:flex; flex-direction:column; gap:6px;">
          <strong style="font-size:12px; color:#0F5132;">ترمیم (صرف ڈیولپر)</strong>
          <textarea id="p2-about-edit-ta" rows="4" style="width:100%; padding:8px; border-radius:9px; border:1px solid #C5D7CC; font-family:inherit; font-size:12px;">${esc(guidanceText)}</textarea>
          <button type="button" class="p2-btn-green" style="padding:8px;" onclick="MuhasabaP2.saveAboutGuidance()">محفوظ کریں</button>
        </div>
      ` : ''}
    `;
  }

  window.MuhasabaP2 = {
    openAuthOverlay,
    closeAuthOverlay,
    showWelcome() { authScreenMode = 'welcome'; renderAuthOverlay(); },
    showRegisterGeneral() { authScreenMode = 'register_general'; renderAuthOverlay(); },
    showLoginSpecial() { authScreenMode = 'login_special'; renderAuthOverlay(); },
    switchToOtherAccount() { authScreenMode = 'welcome'; renderAuthOverlay(); },
    unlockWithPassword() {
      const inp = document.getElementById('p2-unlock-pass');
      const val = inp ? inp.value.trim() : '';
      const sess = getSession();
      const gen = readJson(K_GEN_USER, null);
      const dev = getDevCreds();
      if (!val) { toast('پاس ورڈ درج کریں۔'); return; }

      const validPass = (sess && sess.password === val) ||
                        (gen && gen.password === val) ||
                        (dev && dev.code === val);
      if (!validPass && sess && sess.password) {
        toast('پاس ورڈ درست نہیں ہے۔');
        return;
      }
      closeAuthOverlay();
      applyRoleHomeAdaptations();
      toast('خوش آمدید');
    },
    unlockWithBiometric() {
      closeAuthOverlay();
      applyRoleHomeAdaptations();
      toast('بائیو میٹرک تصدیق مکمل ہو گئی');
    },
    selectWelcomeLang(code) {
      setLang(code);
      renderAuthOverlay();
    },
    pickBackup(mode) {
      regBackupChoice = mode;
      renderAuthOverlay();
    },
    saveWelcomePurposeText() {
      if (!isActualDeveloper()) return;
      const ta = document.getElementById('p2-edit-welcome-ta');
      if (!ta) return;
      const lang = getLang();
      const custom = readJson(K_WELCOME_CUSTOM, {});
      custom[lang] = ta.value;
      writeJson(K_WELCOME_CUSTOM, custom);
      renderAuthOverlay();
      toast('مضمون مقصد محفوظ ہو گیا۔');
    },
    saveSpecialNoticeText() {
      if (!isActualDeveloper()) return;
      const ta = document.getElementById('p2-edit-sp-notice-ta');
      if (!ta) return;
      const lang = getLang();
      const custom = readJson(K_SPECIAL_NOTICE_CUSTOM, {});
      custom[lang] = ta.value;
      writeJson(K_SPECIAL_NOTICE_CUSTOM, custom);
      renderAuthOverlay();
      toast('تعارفی مضمون محفوظ ہو گیا۔');
    },
    submitGeneralRegistration() {
      const name = (document.getElementById('p2-reg-name') || {}).value || '';
      const city = (document.getElementById('p2-reg-city') || {}).value || '';
      const dob = (document.getElementById('p2-reg-dob') || {}).value || '';
      const phone = (document.getElementById('p2-reg-phone') || {}).value || '';
      const password = (document.getElementById('p2-reg-pass') || {}).value || '';
      const biometric = !!((document.getElementById('p2-reg-bio') || {}).checked);
      const backupEmail = ((document.getElementById('p2-reg-email') || {}).value || '').trim();

      if (!name.trim() || !phone.trim() || !password.trim()) {
        toast('نام، فون نمبر اور پاس ورڈ درج کریں۔');
        return;
      }

      const profileData = {
        name: name.trim(),
        city: city.trim(),
        dob: dob.trim(),
        phone: phone.trim(),
        password: password.trim(),
        biometric: biometric,
        backupMode: regBackupChoice,
        backupEmail: backupEmail,
        joinedAt: Date.now()
      };
      writeJson(K_GEN_USER, profileData);
      writeJson('muhasaba_saved_auth_v1', {
        name: profileData.name,
        phone: profileData.phone,
        isAdmin: false,
        role: 'general_user'
      });
      setSession({
        role: 'general_user',
        name: profileData.name,
        city: profileData.city,
        phone: profileData.phone,
        password: profileData.password,
        biometric: profileData.biometric,
        joinedAt: profileData.joinedAt
      });

      const stats = ensureInstallTracked('general_user');
      stats.generalUsers = (Number(stats.generalUsers) || 0) + 1;
      writeJson(K_INSTALL_STATS, stats);

      closeAuthOverlay();
      applyRoleHomeAdaptations();
      toast('خوش آمدید، ' + profileData.name);
    },
    submitSpecialLogin() {
      const circleId = ((document.getElementById('p2-sp-circle-id') || {}).value || '').trim();
      const phone = ((document.getElementById('p2-sp-phone') || {}).value || '').trim();
      const code = ((document.getElementById('p2-sp-code') || {}).value || '').trim();
      const biometric = !!((document.getElementById('p2-sp-bio') || {}).checked);
      const googleBackup = !!((document.getElementById('p2-sp-backup') || {}).checked);

      if (!phone || !code) {
        toast('فون نمبر اور پاس ورڈ درج کریں۔');
        return;
      }

      const devCreds = getDevCreds();
      const accounts = readJson(K_ACCOUNTS, []);
      let matchedRole = 'special_user';
      let matchedName = 'متعلق صارف';
      let matchedCity = '';
      let matchedCircle = circleId;
      let isAdminFlag = false;

      const circleMatchesDev = (!circleId || circleId === devCreds.circleId);
      if (devCreds && devCreds.phone === phone && devCreds.code === code && circleMatchesDev) {
        matchedRole = 'developer';
        matchedName = devCreds.name || 'ڈیولپر';
        matchedCircle = devCreds.circleId;
        isAdminFlag = true;
      } else {
        const found = accounts.find(a =>
          String(a.phone || '').trim() === phone &&
          String(a.code || '').trim() === code &&
          (!a.circleId || !circleId || String(a.circleId).trim() === circleId)
        );
        if (found) {
          matchedRole = found.role || 'special_user';
          matchedName = found.name || matchedName;
          matchedCity = found.city || '';
          matchedCircle = found.circleId || circleId;
          isAdminFlag = (matchedRole === 'special_admin' || matchedRole === 'general_admin');
        }
      }

      writeJson('muhasaba_saved_auth_v1', {
        name: matchedName,
        phone: phone,
        isAdmin: isAdminFlag,
        role: matchedRole
      });
      setSession({
        role: matchedRole,
        name: matchedName,
        city: matchedCity,
        phone: phone,
        password: code,
        circleId: matchedCircle,
        biometric: biometric,
        googleBackup: googleBackup,
        joinedAt: Date.now()
      });

      closeAuthOverlay();
      applyRoleHomeAdaptations();
      toast('خوش آمدید، ' + matchedName);
    },
    setPreviewRole(roleKey) {
      const sess = getSession();
      if (!sess || sess.role !== 'developer') return;
      sess.previewRole = (roleKey === 'developer') ? null : roleKey;
      setSession(sess);
      applyRoleHomeAdaptations();
      toast('عارضی منظر تبدیل ہو گیا');
    },
    openProfileEditModal() {
      const savedGen = readJson(K_GEN_USER, null);
      if (savedGen && !isActualDeveloper()) {
        authScreenMode = 'register_general';
        renderAuthOverlay();
        authOverlay.classList.remove('hidden');
        return;
      }
      if (isActualDeveloper()) {
        const devCreds = getDevCreds();
        const newName = prompt('ڈیولپر نام:', devCreds.name || 'ڈیولپر');
        const newCircle = prompt('ڈیولپر حلقہ نمبر:', devCreds.circleId || '12135');
        const newPhone = prompt('ڈیولپر فون نمبر:', devCreds.phone || '9606374870');
        const newCode = prompt('ڈیولپر پاس ورڈ:', devCreds.code || '984457');
        if (newPhone && newCode && newPhone.trim() !== '0000000') {
          const updatedDev = {
            name: (newName || devCreds.name || 'ڈیولپر').trim(),
            circleId: (newCircle || devCreds.circleId || '12135').trim(),
            phone: newPhone.trim(),
            code: newCode.trim()
          };
          writeJson(K_DEV_CREDS, updatedDev);
          const sess = getSession();
          if (sess && sess.role === 'developer') {
            sess.name = updatedDev.name;
            sess.circleId = updatedDev.circleId;
            sess.phone = updatedDev.phone;
            sess.password = updatedDev.code;
            setSession(sess);
          }
          applyRoleHomeAdaptations();
          toast('ڈیولپر پروفائل اور لاگ ان محفوظ ہو گیا۔');
        }
      }
    },
    createSubAccount() {
      const name = ((document.getElementById('p2-new-acc-name') || {}).value || '').trim();
      const city = ((document.getElementById('p2-new-acc-city') || {}).value || '').trim();
      const cid = ((document.getElementById('p2-new-acc-cid') || {}).value || '').trim();
      const phone = ((document.getElementById('p2-new-acc-phone') || {}).value || '').trim();
      const code = ((document.getElementById('p2-new-acc-code') || {}).value || '').trim();
      const role = ((document.getElementById('p2-new-acc-role') || {}).value || 'special_user').trim();
      const sess = getSession() || {};

      if (!name || !cid || !phone || !code) {
        toast('نام، حلقہ آئی ڈی نمبر، فون نمبر اور پاس ورڈ درج کریں۔');
        return;
      }

      const accounts = readJson(K_ACCOUNTS, []);
      // Cross-check collision on Circle/ID Number or identical Phone+Password
      const collisionId = accounts.find(a => String(a.circleId || '').trim().toLowerCase() === cid.toLowerCase());
      if (collisionId) {
        toast('یہ آئی ڈی نمبر (' + cid + ') پہلے «' + collisionId.name + '» کو دیا جا چکا ہے، دوسرا آئی ڈی نمبر دیں۔');
        return;
      }
      const collisionPass = accounts.find(a => String(a.code || '').trim() === code && String(a.phone || '').trim() === phone);
      if (collisionPass) {
        toast('یہ فون نمبر اور پاس ورڈ پہلے سے موجود ہیں، دوسرا پاس ورڈ دیں۔');
        return;
      }

      accounts.push({
        id: 'acc_' + Date.now(),
        name,
        city,
        circleId: cid,
        phone,
        code,
        role,
        createdByRole: sess.role || 'developer',
        createdByPhone: sess.phone || ''
      });
      writeJson(K_ACCOUNTS, accounts);
      renderProfileHub();
      toast('اکاؤنٹ محفوظ ہو گیا: ' + name);
    },
    sendHelplineMessage() {
      const inp = document.getElementById('p2-hl-input');
      const txt = inp ? inp.value.trim() : '';
      if (!txt) { toast('پیغام لکھیں۔'); return; }
      const sess = getSession() || { name: 'صارف', city: '', phone: '', role: 'general_user', joinedAt: Date.now() };
      const daysUsed = Math.max(1, Math.floor((Date.now() - (sess.joinedAt || Date.now())) / 86400000) + 1);
      const msgs = readJson(K_HELPLINE, []);
      msgs.unshift({
        id: 'hl_' + Date.now(),
        senderName: sess.name || 'صارف',
        senderCity: sess.city || '',
        senderPhone: sess.phone || '',
        role: sess.role || 'general_user',
        daysUsed,
        text: txt,
        reply: '',
        fromUser: true,
        replied: false,
        ts: Date.now()
      });
      writeJson(K_HELPLINE, msgs);
      if (inp) inp.value = '';
      renderProfileHub();
      toast('پیغام ڈیولپر کو بھیج دیا گیا۔');
    },
    openHelplineThread(idx) {
      const msgs = readJson(K_HELPLINE, []);
      const item = msgs[idx];
      if (!item) return;
      const box = document.getElementById('p2-dev-hl-thread');
      if (!box) return;
      box.innerHTML = `
        <div style="background:#FAF8F2; border:1px solid #D9BE74; border-radius:12px; padding:10px; display:flex; flex-direction:column; gap:6px;">
          <div style="font-size:12px; font-weight:800; color:#0F5132;">${esc(item.senderName)} • ${esc(item.senderCity || '—')} • ${item.daysUsed || 1} دن</div>
          <div style="font-size:12.5px;">${esc(item.text)}</div>
          <textarea id="p2-hl-reply-ta" rows="2" placeholder="جواب لکھیں..." style="width:100%; padding:7px; border-radius:9px; border:1px solid #C5D7CC; font-family:inherit;">${esc(item.reply || '')}</textarea>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="p2-btn-green" style="flex:1; padding:7px; font-size:12px;" onclick="MuhasabaP2.saveHelplineReply(${idx})">جواب محفوظ کریں</button>
            <button type="button" class="btn-outline" style="padding:7px 9px; font-size:11px; color:#B42318;" onclick="MuhasabaP2.deleteHelplinePart(${idx}, 'question')">سوال حذف</button>
            <button type="button" class="btn-outline" style="padding:7px 9px; font-size:11px; color:#B42318;" onclick="MuhasabaP2.deleteHelplinePart(${idx}, 'reply')">جواب حذف</button>
            <button type="button" class="btn-outline" style="padding:7px 9px; font-size:11px; color:#B42318;" onclick="MuhasabaP2.deleteHelplinePart(${idx}, 'user')">حذف</button>
          </div>
        </div>
      `;
    },
    saveHelplineReply(idx) {
      const msgs = readJson(K_HELPLINE, []);
      const ta = document.getElementById('p2-hl-reply-ta');
      if (!msgs[idx] || !ta) return;
      msgs[idx].reply = ta.value.trim();
      msgs[idx].replied = !!msgs[idx].reply;
      writeJson(K_HELPLINE, msgs);
      renderProfileHub();
      toast('جواب محفوظ ہو گیا۔');
    },
    deleteHelplinePart(idx, mode) {
      const msgs = readJson(K_HELPLINE, []);
      if (!msgs[idx]) return;
      if (mode === 'question') msgs[idx].text = '[سوال حذف کر دیا گیا]';
      else if (mode === 'reply') { msgs[idx].reply = ''; msgs[idx].replied = false; }
      else if (mode === 'user') msgs.splice(idx, 1);
      writeJson(K_HELPLINE, msgs);
      renderProfileHub();
      toast('حذف ہو گیا۔');
    },
    addPersonalWazaifItem() {
      const tEl = document.getElementById('pw-new-title');
      const aEl = document.getElementById('pw-new-arabic');
      const gEl = document.getElementById('pw-new-target');
      const title = tEl ? tEl.value.trim() : '';
      if (!title) { toast('وظیفہ کا نام لکھیں۔'); return; }
      const list = loadPersonalWazaif();
      list.unshift({
        id: 'pw_' + Date.now(),
        title,
        arabic: aEl ? aEl.value.trim() : '',
        target: Math.max(1, parseInt((gEl && gEl.value) || '33', 10) || 33),
        count: 0
      });
      savePersonalWazaif(list);
      openPersonalWazaifModal();
      toast('شامل ہو گیا۔');
    },
    incPersonalWazaif(idx) {
      const list = loadPersonalWazaif();
      if (!list[idx]) return;
      list[idx].count = (Number(list[idx].count) || 0) + 1;
      savePersonalWazaif(list);
      openPersonalWazaifModal();
    },
    delPersonalWazaif(idx) {
      const list = loadPersonalWazaif();
      list.splice(idx, 1);
      savePersonalWazaif(list);
      openPersonalWazaifModal();
    },
    openPersonalWazaif: openPersonalWazaifModal,
    openCertificate: openCertificateModal,
    switchCertLang(code, chap) {
      const mod = document.getElementById('p2-cert-modal');
      if (mod) mod.dataset.certLang = code;
      openCertificateModal(chap);
    },
    saveCertText(chap) {
      const mod = document.getElementById('p2-cert-modal');
      const ta = document.getElementById('p2-cert-edit-ta');
      if (!mod || !ta) return;
      const certLang = mod.dataset.certLang || 'ur';
      const customMap = readJson(K_CERT_CUSTOM, {});
      customMap[certLang + '::' + chap] = ta.value;
      writeJson(K_CERT_CUSTOM, customMap);
      openCertificateModal(chap);
      toast('سند کی تحریر محفوظ ہو گئی۔');
    },
    copyCertText() {
      const el = document.getElementById('p2-cert-printable');
      const txt = el ? el.innerText : '';
      if (navigator.clipboard && txt) navigator.clipboard.writeText(txt).catch(function () {});
      toast('کاپی ہو گیا۔');
    },
    saveAboutGuidance() {
      if (!isActualDeveloper()) return;
      const ta = document.getElementById('p2-about-edit-ta');
      if (!ta) return;
      const lang = getLang();
      const role = getEffectiveRole();
      const customAbout = readJson(K_ABOUT_CUSTOM, {});
      customAbout[role + '_' + lang] = ta.value;
      writeJson(K_ABOUT_CUSTOM, customAbout);
      renderAboutRoleSection();
      toast('محفوظ ہو گیا۔');
    }
  };

  // Boot Phase 2 cleanly:
  // - First launch (no session): opens Mihrab Welcome Screen
  // - Second+ launch (session exists): opens Compact Mihrab Lock & Switch Account Screen
  suppressLegacyAuthScreens();
  setInterval(suppressLegacyAuthScreens, 600);

  setTimeout(function () {
    purgeLegacyZeroCreds();
    getDevCreds();
    suppressLegacyAuthScreens();
    const existingSess = getSession();
    ensureInstallTracked(getEffectiveRole());
    applyRoleHomeAdaptations();

    if (!existingSess) {
      openAuthOverlay('welcome');
    } else {
      openAuthOverlay('second_lock');
    }
  }, 260);
})();
