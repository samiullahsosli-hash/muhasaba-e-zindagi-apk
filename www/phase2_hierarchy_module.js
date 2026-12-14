(function () {
  if (window.__MUHASABA_PHASE2_V27_LOADED__) return;
  window.__MUHASABA_PHASE2_V27_LOADED__ = true;

  const K_ACTIVE_SESSION = 'muhasaba_p2_active_session_v1';
  const K_GEN_USER = 'muhasaba_p2_general_user_v1';
  const K_DEV_CREDS = 'muhasaba_p2_dev_creds_v1';
  const K_ACCOUNTS = 'muhasaba_p2_accounts_v1';
  const K_GLOBAL_CONTENT = 'muhasaba_p2_global_content_v1';
  const K_CIRCLE_CONTENT = 'muhasaba_p2_circle_content_v1';
  const K_USER_WAZAIF = 'muhasaba_p2_user_wazaif_v1';
  const K_HELPLINE = 'muhasaba_p2_helpline_v1';
  const K_INSTALL_STATS = 'muhasaba_p2_install_stats_v1';
  const K_ABOUT_CUSTOM = 'muhasaba_p2_about_custom_v1';
  const K_CERT_CUSTOM = 'muhasaba_p2_cert_custom_v1';
  const K_LANG = 'muhasaba_app_lang_v1';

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
    ur: 'یہ ایپ روزمرہ اعمال، نماز، تلاوتِ قرآن، اذکار اور خود احتسابی کو آسان و پُرسکون بنانے کے لیے تیار کی گئی ہے، تاکہ ہر صارف اپنی اصلاح اور ذاتی محاسبہ اعتماد کے ساتھ کر سکے۔',
    ar: 'صُمِّم هذا التطبيق لتيسير متابعة الأعمال اليومية والصلاة وتلاوة القرآن والأذكار ومحاسبة النفس بهدوء وطمأنينة، ليتابع كل مستخدم تزكية نفسه بكل ثقة وخصوصية.',
    en: 'This app is designed to make daily deeds, salah, Quran recitation, azkar, and self-accountability calm and structured so every user can improve with peace of mind.',
    hi: 'यह ऐप रोज़मर्रा के आमाल, नमाज़, क़ुरआन की तिलावत, अज़्कार और आत्म-चिंतन को आसान व सुकून भरा बनाने के लिए तैयार किया गया है ताकि हर कोई अपनी इस्लाह कर सके।',
    ta: 'தினசரி அமல்கள், தொழுகை, குர்ஆன் ஓதுதல், திக்ர் மற்றும் சுய பரிசோதனையை எளிமையாகவும் அமைதியாகவும் மேற்கொள்ள இந்தச் செயலி வடிவமைக்கப்பட்டுள்ளது.',
    kn: 'ದೈನಂದಿನ ಅಮಲ್, ನಮಾಜ್, ಕುರಾನ್ ತಿಲಾವತ್, ಝಿಕ್ರ್ ಮತ್ತು ಆತ್ಮವಿಮರ್ಶೆಯನ್ನು ಸುಲಭ ಮತ್ತು ಶಾಂತಿಯುತವಾಗಿಸಲು ಈ ಆ್ಯಪ್ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.',
    te: 'రోజువారీ ఆచరణలు, నమాజ్, ఖురాన్ పారాయణం, జిక్ర్ మరియు ఆత్మపరిశీలనను సులభంగా, ప్రశాంతంగా కొనసాగించడానికి ఈ యాప్ రూపొందించబడింది.',
    ml: 'ദൈനംദിന കർമ്മങ്ങൾ, നമസ്കാരം, ഖുർആൻ പാരായണം, ദിക്ർ, ആത്മപരിശോധന എന്നിവ ശാന്തമായും എളുപ്പത്തിലും നിർവഹിക്കാൻ ഈ ആപ്പ് സഹായിക്കുന്നു.'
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
      ur: 'عام صارف کے لیے ہدایات: نماز، تلاوت، قضا اور روزمرہ اعمال کا اندراج کریں؛ پروفائل سے نام، شہر، پاس ورڈ یا لاک تبدیل کریں؛ «اپنے وظائف» میں «+» سے ذاتی وظائف شامل کریں۔ آپ کا ریکارڈ صرف آپ کے فون تک محدود ہے؛ کسی ایڈمن کو نہیں دکھتا۔',
      ar: 'إرشادات المستخدم العام: سجِّل صلاتك وتلاوتك وأعمالك اليومية؛ عدِّل اسمك أو مدينتك أو كلمة المرور من الملف الشخصي؛ وأضِف أورادك الخاصة عبر زر «+». بياناتك محفوظة في جهازك ولا يراها أي مشرف.',
      en: 'General User Guide: Log daily salah, recitation, qaza, and deeds; update name, city, password, or lock in Profile; add personal wazaif via "+". Your records stay local to your device and are hidden from admins.',
      hi: 'आम यूज़र के लिए हिदायत: नमाज़, तिलावत, क़ज़ा और रोज़मर्रा आमाल दर्ज करें; प्रोफ़ाइल से नाम, शहर, पासवर्ड या लॉक बदलें; «अपने वज़ाइफ़» में «+» से ज़ाती वज़ाइफ़ जोड़ें। आपका रिकॉर्ड आपके फ़ोन तक महदूद है।',
      ta: 'பொதுப் பயனர் வழிகாட்டி: தினசரி தொழுகை, ஓதுதல் மற்றும் அமல்களைப் பதிவு செய்க; சுயவிவரத்தில் பெயர், ஊர், கடவுச்சொல் மாற்றலாம்; «எனது வஸாயிஃப்» பகுதியில் «+» மூலம் சொந்த வஸாயிஃப் சேர்க்கலாம்.',
      kn: 'ಸಾಮಾನ್ಯ ಬಳಕೆದಾರರ ಮಾರ್ಗದರ್ಶಿ: ದೈನಂದಿನ ನಮಾಜ್, ತಿಲಾವತ್ ಮತ್ತು ಅಮಲ್ ದಾಖಲಿಸಿ; ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ಹೆಸರು, ಊರು, ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಬಹುದು; «ನನ್ನ ವಝಾಯಿಫ್» ನಲ್ಲಿ «+» ಮೂಲಕ ವೈಯಕ್ತಿಕ ವಝಾಯಿಫ್ ಸೇರಿಸಬಹುದು.',
      te: 'సాధారణ వినియోగదారు మార్గదర్శి: రోజువారీ నమాజ్, పారాయణం, ఆచరణలు నమోదు చేయండి; ప్రొఫైల్‌లో పేరు, ఊరు, పాస్‌వర్డ్ మార్చుకోవచ్చు; «నా వజాయిఫ్» లో «+» తో వ్యక్తిగత వజాయిఫ్ చేర్చవచ్చు.',
      ml: 'പൊതു ഉപയോക്തൃ മാർഗ്ഗനിർദ്ദേശം: ദൈനംദിന നമസ്കാരം, പാരായണം, കർമ്മങ്ങൾ രേഖപ്പെടുത്തുക; പ്രൊഫൈലിൽ പേര്, സ്ഥലം, പാസ്‌വേഡ് മാറ്റാം; «എന്റെ വസായിഫ്» എന്നതിൽ «+» വഴി സ്വന്തം വസായിഫ് ചേർക്കാം.'
    },
    special_user: {
      ur: 'خاص صارف کے لیے ہدایات: آپ کی نماز و تلاوت کی رپورٹ آپ کے متعلقہ نگران تک پہنچتی ہے؛ «مشورہ و پیغامات» سے رابطہ کریں اور «اپنے وظائف» میں ذاتی اوراد شامل کریں۔ پروفائل اور مرکزی مواد میں ترمیم کی اجازت نہیں، جبکہ ڈیولپر ہیلپ لائن دستیاب ہے۔',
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
      ur: 'ڈیولپر کے لیے منظر و تفصیل: آپ مرکزی منتظم ہیں؛ عالمی ترمیمات، عام و خاص ایڈمنز کی تشکیل، پانچوں درجات کی شکل و صورت (Preview)، کل گنتی، دو طرفہ ہیلپ لائن اور تمام درجات کے اباؤٹ متن میں ترمیم کا مکمل اختیار آپ کے پاس ہے۔',
      ar: 'منظر المطوّر: أنت المشرف المركزي؛ تملك التعديل العام، وإنشاء المشرفين العامين والخاصين، ومعاينة الأدوار الخمسة، وإحصاءات الاستخدام، والخط الساخن، وتعديل نصوص «حول التطبيق».',
      en: 'Developer View: You are the central administrator with full control over global updates, creating Special/General Admins, role preview, install counts, two-way Helpline, and editing About texts.',
      hi: 'डेवलपर के लिए तफ़सील: आप मरकज़ी मुंतज़िम हैं; आलमी तरमीमात, एडमिन बनाना, पांचों दर्जात की सूरत देखना, कुल गिनती, हेल्पलाइन और अबाउट तहरीर में तरमीम का इख़्तियार आपके पास है।',
      ta: 'டெவலப்பர் பார்வை: நீங்கள் முதன்மை நிர்வாகி; உலகளாவிய மாற்றங்கள், நிர்வாகிகளை உருவாக்குதல், பங்கு முன்னோட்டம், எண்ணிக்கை, உதவி மையம் மற்றும் பற்றி உரை திருத்தம் ஆகியவை உங்களிடம் உள்ளன.',
      kn: 'ಡೆವಲಪರ್ ನೋಟ: ನೀವು ಕೇಂದ್ರ ನಿರ್ವಾಹಕರು; ಜಾಗತಿಕ ಬದಲಾವಣೆ, ಅಡ್ಮಿನ್ ರಚನೆ, ಪಾತ್ರ ಪೂರ್ವವೀಕ್ಷಣೆ, ಬಳಕೆದಾರರ ಸಂಖ್ಯೆ, ಸಹಾಯವಾಣಿ ಮತ್ತು ಅಬೌಟ್ ಪಠ್ಯ ತಿದ್ದುಪಡಿಯ ಸಂಪೂರ್ಣ ಅಧಿಕಾರ ನಿಮಗಿದೆ.',
      te: 'డెవలపర్ వీక్షణ: మీరు ప్రధాన నిర్వాహకులు; యాప్ వ్యాప్త మార్పులు, అడ్మిన్ సృష్టి, రోల్ ప్రివ్యూ, మొత్తం సంఖ్య, హెల్ప్‌లైన్ మరియు అబౌట్ టెక్స్ట్ మార్పుల పూర్తి అధికారం మీకుంది.',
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

  // Ensure install stats exist & increment once per device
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

  // Determine effective role (including Developer preview override!)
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

  // Styles for Welcome Screen, Registration, Special Login, Helpline, About, Certificates
  if (!document.getElementById('p2-v27-styles')) {
    const st = document.createElement('style');
    st.id = 'p2-v27-styles';
    st.textContent = `
      .p2-overlay {
        position: fixed; inset: 0; z-index: 260;
        background: linear-gradient(180deg, #093822 0%, #062516 100%);
        color: #FFFFFF; overflow-y: auto; padding: 14px;
        display: flex; flex-direction: column; align-items: center;
      }
      .p2-overlay.hidden { display: none !important; }
      .p2-card-shell {
        width: 100%; max-width: 430px;
        background: #FAF7F0; color: #162920;
        border: 2px solid #D9BE74; border-radius: 24px;
        overflow: hidden; box-shadow: 0 18px 42px rgba(0,0,0,0.42);
      }
      body.dark-theme .p2-card-shell { background: #14221B; color: #ECF5F0; border-color: #466857; }
      .p2-mihrab-top {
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
      .p2-emblem {
        width: 54px; height: 54px; margin: 0 auto 6px;
        border-radius: 16px; background: rgba(20,94,59,0.85);
        border: 1.8px solid #E6C97A; display: flex; align-items: center; justify-content: center;
        font-size: 25px; color: #F6E2A6;
      }
      .p2-title { font-size: 21px; font-weight: 800; color: #FDF5DF; line-height: 1.3; }
      .p2-sub { font-size: 11.5px; color: #E5D4A1; margin-top: 3px; }
      .p2-body { padding: 14px; display: flex; flex-direction: column; gap: 11px; }
      .p2-lang-panel {
        background: rgba(15,81,50,0.08); border: 1px solid #C7D9CE;
        border-radius: 14px; padding: 8px;
      }
      body.dark-theme .p2-lang-panel { background: rgba(255,255,255,0.05); border-color: #2C4639; }
      .p2-lang-grid {
        display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;
      }
      .p2-lbtn {
        padding: 6px 4px; border-radius: 9px; border: 1px solid #C4D6CB;
        background: #FFFFFF; color: #15281F; font-family: inherit;
        font-size: 11px; font-weight: 700; cursor: pointer; text-align: center;
      }
      .p2-lbtn.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
      body.dark-theme .p2-lbtn { background: #1B2D24; color: #E4F0E9; border-color: #314E40; }
      body.dark-theme .p2-lbtn.active { background: #198754; color: #FFFFFF; border-color: #198754; }
      .p2-purpose-box {
        background: #FFFDF7; border: 1.2px solid #D9BE74; border-right: 4px solid #B4831A;
        border-radius: 14px; padding: 10px 12px; font-size: 12.5px; line-height: 1.7; color: #22372C;
      }
      body.dark-theme .p2-purpose-box { background: #192921; color: #E6F0EA; border-color: #6E5B29; }
      .p2-btn-green {
        width: 100%; padding: 12px 14px; border-radius: 13px; border: none;
        background: linear-gradient(135deg, #0F5132, #187548); color: #FFFFFF;
        font-family: inherit; font-size: 14.5px; font-weight: 800; cursor: pointer;
      }
      .p2-btn-gold {
        width: 100%; padding: 12px 14px; border-radius: 13px;
        border: 1.5px solid #D9BE74; background: linear-gradient(135deg, #E8CE84, #CFA94B);
        color: #0A2517; font-family: inherit; font-size: 14.5px; font-weight: 800; cursor: pointer;
      }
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

      /* Helpline WhatsApp-style bubbles */
      .hl-bubbles-row {
        display: flex; gap: 8px; overflow-x: auto; padding: 6px 2px 10px;
      }
      .hl-bubble {
        flex-shrink: 0; display: flex; flex-direction: column; align-items: center; gap: 3px;
        background: #F4F9F6; border: 1.5px solid #C5D8CD; border-radius: 14px;
        padding: 7px 10px; cursor: pointer; min-width: 72px;
      }
      .hl-bubble.unread { border-color: #0F5132; background: #E3F4EA; }
      .hl-bubble.selected { border-color: #B4831A; background: #FFF7DC; }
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

  // Create Welcome / Auth overlay container
  let authOverlay = document.getElementById('p2-welcome-overlay');
  if (!authOverlay) {
    authOverlay = document.createElement('div');
    authOverlay.id = 'p2-welcome-overlay';
    authOverlay.className = 'p2-overlay hidden';
    document.body.appendChild(authOverlay);
  }

  let authScreenMode = 'welcome'; // 'welcome' | 'register_general' | 'login_special'
  let regBackupChoice = 'email'; // 'email' | 'file' | 'later'

  function renderAuthOverlay() {
    const lang = getLang();
    const purposeTxt = PURPOSE_ESSAY[lang] || PURPOSE_ESSAY.ur;
    const noticeTxt = SPECIAL_NOTICE[lang] || SPECIAL_NOTICE.ur;
    const savedGen = readJson(K_GEN_USER, null);

    if (authScreenMode === 'register_general') {
      const defName = (savedGen && savedGen.name) || '';
      const defCity = (savedGen && savedGen.city) || '';
      const defDob = (savedGen && savedGen.dob) || '';
      const defPhone = (savedGen && savedGen.phone) || '';
      const defPass = (savedGen && savedGen.password) || '';
      const defBio = savedGen ? !!savedGen.biometric : true;

      authOverlay.innerHTML = `
        <div class="p2-card-shell">
          <div class="p2-mihrab-top">
            <button type="button" class="p2-back-chip" onclick="MuhasabaP2.showWelcome()">→ واپس</button>
            <div class="p2-title" style="font-size:18px;">اندراج کارڈ / Registration</div>
            <div class="p2-sub">عام صارف • ذاتی اور محفوظ</div>
          </div>
          <div class="p2-body">
            <div class="p2-field"><label>نام / Name</label><input id="p2-reg-name" type="text" value="${esc(defName)}" placeholder="اپنا نام / Full Name" /></div>
            <div class="p2-field"><label>شہر / City</label><input id="p2-reg-city" type="text" value="${esc(defCity)}" placeholder="شہر / City" /></div>
            <div class="p2-field"><label>تاریخِ پیدائش / Date of Birth</label><input id="p2-reg-dob" type="date" value="${esc(defDob)}" /></div>
            <div class="p2-field"><label>فون نمبر / Phone Number</label><input id="p2-reg-phone" type="tel" value="${esc(defPhone)}" placeholder="+91 ..." /></div>
            <div class="p2-field"><label>پاس ورڈ / Password (ہمیشہ داخلے کے لیے)</label><input id="p2-reg-pass" type="password" value="${esc(defPass)}" placeholder="پاس ورڈ / Password" /></div>

            <div style="display:flex; align-items:center; justify-content:space-between; background:#F2F7F4; padding:9px 11px; border-radius:11px; border:1px solid #C8D9CE;">
              <span style="font-size:12.5px; font-weight:700;">بائیو میٹرک لاک / Biometric Lock</span>
              <input id="p2-reg-bio" type="checkbox" ${defBio ? 'checked' : ''} style="width:18px; height:18px;" />
            </div>

            <div style="background:#FFFDF6; border:1px solid #DEC88E; border-radius:12px; padding:9px 10px;">
              <div style="font-size:12px; font-weight:800; color:#8A5A00; margin-bottom:6px;">گوگل بیک اپ (اختیاری) / Optional Google Backup</div>
              <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:5px;">
                <button type="button" class="p2-lbtn ${regBackupChoice === 'email' ? 'active' : ''}" onclick="MuhasabaP2.pickBackup('email')">Google / Email</button>
                <button type="button" class="p2-lbtn ${regBackupChoice === 'file' ? 'active' : ''}" onclick="MuhasabaP2.pickBackup('file')">File Backup</button>
                <button type="button" class="p2-lbtn ${regBackupChoice === 'later' ? 'active' : ''}" onclick="MuhasabaP2.pickBackup('later')">بعد میں / Later</button>
              </div>
              <input id="p2-reg-email" type="email" value="${esc((savedGen && savedGen.backupEmail) || '')}" placeholder="Google Email (اختیاری / Optional)" style="margin-top:7px; width:100%; padding:8px 10px; border-radius:9px; border:1px solid #C8D9CE; font-size:12.5px;" />
            </div>

            <div class="p2-notice-box">
              یہ تمام تفصیلات آپ تک محدود ہیں، یہ کسی دوسرے صارف کو نظر نہیں آئیں گی۔
            </div>

            <button type="button" class="p2-btn-green" onclick="MuhasabaP2.submitGeneralRegistration()">محفوظ کریں اور داخل ہوں ✓</button>
          </div>
        </div>
      `;
      return;
    }

    if (authScreenMode === 'login_special') {
      authOverlay.innerHTML = `
        <div class="p2-card-shell">
          <div class="p2-mihrab-top">
            <button type="button" class="p2-back-chip" onclick="MuhasabaP2.showWelcome()">→ واپس</button>
            <div class="p2-title" style="font-size:18px;">کوڈ کے ذریعے داخلہ</div>
            <div class="p2-sub">متعلقین • اساتذہ • ایڈمن • ڈیولپر</div>
          </div>
          <div class="p2-body">
            <div class="p2-notice-box">${esc(noticeTxt)}</div>

            <div class="p2-field"><label>فون نمبر</label><input id="p2-sp-phone" type="tel" placeholder="فون نمبر درج کریں" /></div>
            <div class="p2-field"><label>کوڈ / پاس ورڈ</label><input id="p2-sp-code" type="password" placeholder="کوڈ یا پاس ورڈ درج کریں" /></div>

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

    // Default: Welcome Screen
    authOverlay.innerHTML = `
      <div class="p2-card-shell">
        <div class="p2-mihrab-top">
          <div class="p2-emblem">🕌</div>
          <div class="p2-title">خوش آمدید</div>
          <div class="p2-sub">محاسبۂ زندگی</div>
        </div>
        <div class="p2-body">
          <div class="p2-lang-panel">
            <div class="p2-lang-grid">
              ${LANGS.map(l => `<button type="button" class="p2-lbtn ${lang === l.code ? 'active' : ''}" onclick="MuhasabaP2.selectWelcomeLang('${l.code}')">${l.label}</button>`).join('')}
            </div>
          </div>

          <div class="p2-purpose-box" id="p2-welcome-purpose-txt">${esc(purposeTxt)}</div>

          <button type="button" class="p2-btn-green" onclick="MuhasabaP2.showRegisterGeneral()">رجسٹریشن کریں</button>
          <button type="button" class="p2-btn-gold" onclick="MuhasabaP2.showLoginSpecial()">کوڈ کے ذریعے داخل ہوں</button>
        </div>
      </div>
    `;
  }

  function openAuthOverlay(mode) {
    authScreenMode = mode || 'welcome';
    renderAuthOverlay();
    authOverlay.classList.remove('hidden');
  }

  function closeAuthOverlay() {
    authOverlay.classList.add('hidden');
  }

  // Personal Wazaif storage per user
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

  // Apply Home Screen adaptations per role
  function applyRoleHomeAdaptations() {
    const role = getEffectiveRole();
    const sess = getSession();
    const stats = ensureInstallTracked(role);

    // Update welcome user name & role badge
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

    // Tile 5 (mashwara): For general_user -> "ذاتی وظائف" (no chat); for others -> "مشورہ و پیغامات"
    const mashwaraTile = document.querySelector('.tile-mashwara');
    if (mashwaraTile) {
      const titleEl = mashwaraTile.querySelector('.grid-card-title');
      if (role === 'general_user') {
        if (titleEl) titleEl.textContent = 'ذاتی وظائف';
        mashwaraTile.setAttribute('data-p2-mode', 'personal_wazaif');
      } else {
        if (titleEl) titleEl.textContent = 'مشورہ و پیغامات';
        mashwaraTile.setAttribute('data-p2-mode', 'mashwara');
      }
    }

    // Admin section visibility & permissions
    if (adminSec) {
      const showAdminBox = (role === 'developer' || role === 'special_admin' || role === 'general_admin');
      adminSec.classList.toggle('hidden', !showAdminBox);
    }
    if (editNasBtn) {
      const canEditNas = (role === 'developer' || role === 'special_admin' || role === 'general_admin');
      editNasBtn.classList.toggle('hidden', !canEditNas);
    }

    // Inject Developer & Role Management / Helpline / Stats inside Profile section cleanly
    const profileSec = document.getElementById('profile-screen');
    if (profileSec && !document.getElementById('p2-profile-hub')) {
      const hub = document.createElement('div');
      hub.id = 'p2-profile-hub';
      hub.style.cssText = 'margin:12px; display:flex; flex-direction:column; gap:10px;';
      profileSec.appendChild(hub);
    }
    renderProfileHub();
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

    // 1. Developer Role Preview Bar (only for actual Developer)
    if (isActualDeveloper()) {
      const curPrev = (sess.previewRole || 'developer');
      html += `
        <div style="background:#0C462B; color:#FDF5DF; border:1.5px solid #E6C97A; border-radius:16px; padding:11px;">
          <div style="font-size:12.5px; font-weight:800; color:#F6E2A6; margin-bottom:7px;">شکل و صورت دیکھیں (Preview)</div>
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:5px;">
            <button type="button" class="p2-lbtn ${curPrev === 'developer' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('developer')">ڈیولپر</button>
            <button type="button" class="p2-lbtn ${curPrev === 'special_admin' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('special_admin')">خاص ایڈمن</button>
            <button type="button" class="p2-lbtn ${curPrev === 'general_admin' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('general_admin')">عام ایڈمن</button>
            <button type="button" class="p2-lbtn ${curPrev === 'special_user' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('special_user')">خاص صارف</button>
            <button type="button" class="p2-lbtn ${curPrev === 'general_user' ? 'active' : ''}" onclick="MuhasabaP2.setPreviewRole('general_user')">عام صارف</button>
          </div>
        </div>
      `;
    }

    // 2. Profile Edit button (if allowed) or read-only notice
    if (canSelfEditProfile) {
      html += `
        <button type="button" class="p2-btn-green" onclick="MuhasabaP2.openProfileEditModal()">پروفائل ترمیم / بیک اپ / لاک ✓</button>
      `;
    } else {
      html += `
        <div class="p2-notice-box">پروفائل کی تفصیلات متعلقہ نگران / ڈیولپر کے زیرِ انتظام ہیں۔</div>
      `;
    }

    // 3. Account / Circle Member Creation (Developer, Special Admin, General Admin)
    if (canCreateSpecialUser || canCreateGeneralAdmin || canCreateSpecialAdmin) {
      html += `
        <div style="background:#FFFDF7; border:1.4px solid #D4BC7B; border-radius:16px; padding:12px; display:flex; flex-direction:column; gap:8px;">
          <div style="font-size:13.5px; font-weight:800; color:#0F5132;">نیا ساتھی / اکاؤنٹ شامل کریں</div>
          <div class="p2-field"><label>نام</label><input id="p2-new-acc-name" type="text" placeholder="نام" /></div>
          <div class="p2-field"><label>شہر</label><input id="p2-new-acc-city" type="text" placeholder="شہر" /></div>
          <div class="p2-field"><label>فون نمبر</label><input id="p2-new-acc-phone" type="tel" placeholder="فون نمبر" /></div>
          <div class="p2-field"><label>کوڈ / پاس ورڈ</label><input id="p2-new-acc-code" type="text" placeholder="کوڈ" /></div>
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

    // 4. Helpline Box (Available for ALL roles — Developer sees WhatsApp-like bubbles + reply + delete; users send to Developer)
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

    // 5. Usage Count Summary (Developer gets detailed counts; others get simple count)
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

  // Personal Wazaif Modal / Screen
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
      <div class="p2-card-shell">
        <div class="p2-mihrab-top">
          <button type="button" class="p2-back-chip" onclick="document.getElementById('p2-personal-wazaif-modal').classList.add('hidden')">→ واپس</button>
          <div class="p2-title" style="font-size:18px;">ذاتی وظائف</div>
          <div class="p2-sub">صرف آپ کے فون تک محدود</div>
        </div>
        <div class="p2-body">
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

  // Certificate Module (3 languages: ur, en, ar; auto user name & teacher name; chapter-specific text; admin editable)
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
      <div class="p2-card-shell">
        <div class="p2-mihrab-top">
          <button type="button" class="p2-back-chip" onclick="document.getElementById('p2-cert-modal').classList.add('hidden')">→ واپس</button>
          <div class="p2-title" style="font-size:18px;">سند تکمیل</div>
          <div class="p2-sub">محاسبۂ زندگی</div>
        </div>
        <div class="p2-body">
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

  // Expose public API
  window.MuhasabaP2 = {
    openAuthOverlay,
    closeAuthOverlay,
    showWelcome() { authScreenMode = 'welcome'; renderAuthOverlay(); },
    showRegisterGeneral() { authScreenMode = 'register_general'; renderAuthOverlay(); },
    showLoginSpecial() { authScreenMode = 'login_special'; renderAuthOverlay(); },
    selectWelcomeLang(code) {
      setLang(code);
      const pEl = document.getElementById('p2-welcome-purpose-txt');
      if (pEl) pEl.textContent = PURPOSE_ESSAY[code] || PURPOSE_ESSAY.ur;
      renderAuthOverlay();
    },
    pickBackup(mode) {
      regBackupChoice = mode;
      renderAuthOverlay();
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
        password: password,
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
      const phone = ((document.getElementById('p2-sp-phone') || {}).value || '').trim();
      const code = ((document.getElementById('p2-sp-code') || {}).value || '').trim();
      const biometric = !!((document.getElementById('p2-sp-bio') || {}).checked);
      const googleBackup = !!((document.getElementById('p2-sp-backup') || {}).checked);

      if (!phone || !code) {
        toast('فون نمبر اور کوڈ درج کریں۔');
        return;
      }

      const devCreds = readJson(K_DEV_CREDS, null);
      const accounts = readJson(K_ACCOUNTS, []);
      let matchedRole = 'special_user';
      let matchedName = 'متعلق صارف';
      let matchedCity = '';
      let matchedCircle = '';
      let isAdminFlag = false;

      if (devCreds && devCreds.phone === phone && devCreds.code === code) {
        matchedRole = 'developer';
        matchedName = devCreds.name || 'ڈیولپر';
        isAdminFlag = true;
      } else {
        const found = accounts.find(a => String(a.phone || '').trim() === phone && String(a.code || '').trim() === code);
        if (found) {
          matchedRole = found.role || 'special_user';
          matchedName = found.name || matchedName;
          matchedCity = found.city || '';
          matchedCircle = found.circleId || '';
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
      toast('منظر تبدیل ہو گیا');
    },
    openProfileEditModal() {
      const savedGen = readJson(K_GEN_USER, null);
      if (savedGen) {
        authScreenMode = 'register_general';
        renderAuthOverlay();
        authOverlay.classList.remove('hidden');
        return;
      }
      if (isActualDeveloper()) {
        const devCreds = readJson(K_DEV_CREDS, { name: 'ڈیولپر', phone: '', code: '' });
        const newPhone = prompt('ڈیولپر فون نمبر:', devCreds.phone || '');
        const newCode = prompt('ڈیولپر نیا مضبوط کوڈ / پاس ورڈ:', devCreds.code || '');
        if (newPhone && newCode) {
          writeJson(K_DEV_CREDS, { name: devCreds.name || 'ڈیولپر', phone: newPhone.trim(), code: newCode.trim() });
          toast('ڈیولپر لاگ ان محفوظ ہو گیا۔');
        }
      }
    },
    createSubAccount() {
      const name = ((document.getElementById('p2-new-acc-name') || {}).value || '').trim();
      const city = ((document.getElementById('p2-new-acc-city') || {}).value || '').trim();
      const phone = ((document.getElementById('p2-new-acc-phone') || {}).value || '').trim();
      const code = ((document.getElementById('p2-new-acc-code') || {}).value || '').trim();
      const role = ((document.getElementById('p2-new-acc-role') || {}).value || 'special_user').trim();
      const sess = getSession() || {};

      if (!name || !phone || !code) {
        toast('نام، فون نمبر اور کوڈ درج کریں۔');
        return;
      }

      const accounts = readJson(K_ACCOUNTS, []);
      accounts.push({
        id: 'acc_' + Date.now(),
        name,
        city,
        phone,
        code,
        role,
        createdByRole: sess.role || 'developer',
        createdByPhone: sess.phone || '',
        circleId: role === 'general_admin' ? ('circle_' + Date.now()) : (sess.circleId || '')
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
      if (navigator.clipboard && txt) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      toast('کاپی ہو گیا۔');
    }
  };

  // Intercept tile-mashwara click when in general_user mode ("ذاتی وظائف")
  document.addEventListener('click', function (e) {
    const tile = e.target.closest('.tile-mashwara');
    if (!tile) return;
    if (getEffectiveRole() === 'general_user') {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openPersonalWazaifModal();
    }
  }, true);

  // Enhance About section with detailed purpose & role-specific instructions in selected language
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

  window.MuhasabaP2.saveAboutGuidance = function () {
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
  };

  // Boot Phase 2 cleanly without blocking UI
  setTimeout(function () {
    ensureInstallTracked(getEffectiveRole());
    applyRoleHomeAdaptations();
    renderAboutRoleSection();

    // Show Welcome Screen on first launch if no session exists yet
    if (!getSession()) {
      openAuthOverlay('welcome');
    }
  }, 420);
})();
