(function () {
  const KEY_LANG = 'muhasaba_app_lang_v1';
  const SUPPORTED_LANGS = ['ur', 'ar', 'en', 'ta', 'kn'];

  /* صاف تمل اور کنڑا گوگل فونٹس + آف لائن اینڈرائیڈ سسٹم فونٹ فال بیک */
  if (!document.getElementById('muhasaba-indic-fonts-link')) {
    const lk = document.createElement('link');
    lk.id = 'muhasaba-indic-fonts-link';
    lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Kannada:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap';
    document.head.appendChild(lk);
  }

  if (!document.getElementById('muhasaba-indic-font-styles')) {
    const st = document.createElement('style');
    st.id = 'muhasaba-indic-font-styles';
    st.textContent = `
      html[lang="ta"] body,
      html[lang="ta"] button,
      html[lang="ta"] input,
      html[lang="ta"] select {
        font-family: 'Noto Sans Tamil', 'Lohit Tamil', 'IBM Plex Sans Arabic', sans-serif !important;
        letter-spacing: 0 !important;
      }
      html[lang="ta"] .top-brand h1,
      html[lang="ta"] .zk-mihrab-title,
      html[lang="ta"] .ans-hero-title,
      html[lang="ta"] .awq-hero-title,
      html[lang="ta"] .hq-mihrab-title,
      html[lang="ta"] .nas-mihrab-title,
      html[lang="ta"] .nts-mihrab-title,
      html[lang="ta"] .rbt-hero-title {
        font-family: 'Noto Sans Tamil', sans-serif !important;
        font-size: 20px !important;
        line-height: 1.35 !important;
      }
      html[lang="ta"] .grid-card-title,
      html[lang="ta"] .zk-wcard-name {
        font-size: 11.5px !important;
        line-height: 1.4 !important;
      }

      html[lang="kn"] body,
      html[lang="kn"] button,
      html[lang="kn"] input,
      html[lang="kn"] select {
        font-family: 'Noto Sans Kannada', 'Tunga', 'IBM Plex Sans Arabic', sans-serif !important;
        letter-spacing: 0 !important;
      }
      html[lang="kn"] .top-brand h1,
      html[lang="kn"] .zk-mihrab-title,
      html[lang="kn"] .ans-hero-title,
      html[lang="kn"] .awq-hero-title,
      html[lang="kn"] .hq-mihrab-title,
      html[lang="kn"] .nas-mihrab-title,
      html[lang="kn"] .nts-mihrab-title,
      html[lang="kn"] .rbt-hero-title {
        font-family: 'Noto Sans Kannada', sans-serif !important;
        font-size: 20px !important;
        line-height: 1.35 !important;
      }
      html[lang="kn"] .grid-card-title,
      html[lang="kn"] .zk-wcard-name {
        font-size: 12px !important;
        line-height: 1.4 !important;
      }

      .arabic-font,
      .zk-dc-arabic,
      .zk-arabic-text,
      .ans-arabic-box,
      .ans-intro-ayah,
      .qr-top-bismillah {
        direction: rtl !important;
      }
    `;
    document.head.appendChild(st);
  }

  /* [0: ur, 1: ar, 2: en, 3: ta (Tamil), 4: kn (Kannada)] */
  const UI_DICTIONARY = [
    ['واپس', 'رجوع', 'Back', 'பின்செல்', 'ಹಿಂದೆ'],
    ['ہوم', 'الرئيسية', 'Home', 'முகப்பு', 'ಮುಖಪುಟ'],
    ['فہرست', 'القائمة', 'List', 'பட்டியல்', 'ಪಟ್ಟಿ'],
    ['محفوظ کریں', 'حفظ', 'Save', 'சேமி', 'ಉಳಿಸಿ'],
    ['محفوظ کریں اور واپس جائیں', 'حفظ والعودة', 'Save & Return Home', 'சேமித்து முகப்புக்குச் செல்', 'ಉಳಿಸಿ ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ'],
    ['منسوخ', 'إلغاء', 'Cancel', 'ரத்து செய்', 'ರದ್ದುಮಾಡಿ'],
    ['بند', 'إغلاق', 'Close', 'மூடு', 'ಮುಚ್ಚಿ'],
    ['بند کریں', 'إغلاق', 'Close', 'மூடு', 'ಮುಚ್ಚಿ'],
    ['حذف', 'حذف', 'Delete', 'நீக்கு', 'ಅಳಿಸಿ'],
    ['حذف کریں', 'حذف', 'Delete', 'நீக்கு', 'ಅಳಿಸಿ'],
    ['ڈیلیٹ کریں', 'حذف', 'Delete', 'நீக்கு', 'ಅಳಿಸಿ'],
    ['ترمیم', 'تعديل', 'Edit', 'திருத்து', 'ತಿದ್ದುಪಡಿ'],
    ['ترمیم کریں', 'تعديل', 'Edit', 'திருத்து', 'ತಿದ್ದುಪಡಿ'],
    ['کاپی', 'نسخ', 'Copy', 'நகலெடு', 'ನಕಲಿಸಿ'],
    ['کاپی کریں', 'نسخ', 'Copy', 'நகலெடு', 'ನಕಲಿಸಿ'],
    ['کاپی / شیئر', 'نسخ / مشاركة', 'Copy / Share', 'நகலெடு / பகிர்', 'ನಕಲಿಸಿ / ಹಂಚಿ'],
    ['تلاش', 'بحث', 'Search', 'தேடு', 'ಹುಡುಕಿ'],
    ['فونٹ', 'الخط', 'Font', 'எழுத்துரு', 'ಫಾಂಟ್'],
    ['نیا', 'جديد', 'New', 'புதியது', 'ಹೊಸದು'],
    ['شامل', 'إضافة', 'Add', 'சேர்', 'ಸೇರಿಸಿ'],
    ['شامل کریں', 'إضافة', 'Add', 'சேர்', 'ಸೇರಿಸಿ'],
    ['کھولیں', 'فتح', 'Open', 'திற', 'ತೆರೆಯಿರಿ'],
    ['پڑھیں', 'اقرأ', 'Read', 'படி', 'ಓದಿ'],
    ['بھیجیں', 'إرسال', 'Send', 'அனுப்பு', 'ಕಳುಹಿಸಿ'],
    ['شائع کریں', 'نشر', 'Publish', 'வெளியிடு', 'ಪ್ರಕಟಿಸಿ'],
    ['ہاں', 'نعم', 'Yes', 'ஆம்', 'ಹೌದು'],
    ['نہیں', 'لا', 'No', 'இல்லை', 'ಇಲ್ಲ'],
    ['سب', 'الكل', 'All', 'அனைத்தும்', 'ಎಲ್ಲಾ'],
    ['دن', 'الأيام', 'Days', 'நாட்கள்', 'ದಿನಗಳು'],
    ['آج', 'اليوم', 'Today', 'இன்று', 'ಇಂದು'],
    ['ہفتہ', 'الأسبوع', 'Week', 'வாரம்', 'ವಾರ'],
    ['مہینہ', 'الشهر', 'Month', 'மாதம்', 'ತಿಂಗಳು'],
    ['متعین تاریخ', 'تاريخ محدد', 'Custom Date', 'குறிப்பிட்ட தேதி', 'ನಿಗದಿತ ದಿನಾಂಕ'],
    ['پچھلا', 'السابق', 'Prev', 'முந்தைய', 'ಹಿಂದಿನ'],
    ['اگلا', 'التالي', 'Next', 'அடுத்தது', 'ಮುಂದಿನ'],
    ['پچھلا صفحہ', 'الصفحة السابقة', 'Prev Page', 'முந்தைய பக்கம்', 'ಹಿಂದಿನ ಪುಟ'],
    ['اگلا صفحہ', 'الصفحة التالية', 'Next Page', 'அடுத்த பக்கம்', 'ಮುಂದಿನ ಪುಟ'],
    ['آج پر واپس جائیں', 'العودة إلى اليوم', 'Back to Today', 'இன்றைக்குத் திரும்பு', 'ಇಂದಿನ ದಿನಕ್ಕೆ ಹಿಂತಿರುಗಿ'],
    ['داخل ہوں', 'دخول', 'Login', 'உள்நுழை', 'ಲಾಗಿನ್'],
    ['لاگ آؤٹ', 'تسجيل الخروج', 'Logout', 'வெளியேறு', 'ಲಾಗ್ ಔಟ್'],
    ['بائیو میٹرک', 'البصمة', 'Biometric', 'கைரேகை', 'ಬಯೋಮೆಟ್ರಿಕ್'],
    ['دوسرے اکاؤنٹ سے داخل ہوں', 'الدخول بحساب آخر', 'Switch Account', 'வேறு கணக்கு', 'ಬೇರೆ ಖಾತೆ'],

    ['رات', 'الليل', 'Night', 'இரவு', 'ರಾತ್ರಿ'],
    ['سحری', 'السحر', 'Pre-Dawn', 'ஸஹர்', 'ಸಹರಿ'],
    ['صبح صادق', 'الفجر', 'Dawn', 'வைகறை', 'ಬೆಳಗಿನ ಜಾವ'],
    ['صبح و چاشت', 'الضحى', 'Morning', 'காலை', 'ಬೆಳಿಗ್ಗೆ'],
    ['صبح', 'الصباح', 'Morning', 'காலை', 'ಬೆಳಿಗ್ಗೆ'],
    ['دوپہر و زوال', 'الظهر', 'Midday', 'மதியம்', 'ಮಧ್ಯಾಹ್ನ'],
    ['عصر و شام', 'العصر', 'Afternoon', 'மாலை', 'ಸಂಜೆ'],

    ['آج کی نصیحت', 'نصيحة اليوم', "Today's Naseehat", 'இன்றைய நசீஹத்', 'ಇಂದಿನ ನಸೀಹತ್'],
    ['روزمرہ اعمال و محاسبہ', 'الأعمال اليومية والمحاسبة', 'Daily Deeds & Muhasaba', 'தினசரி அமல்கள் & முஹாசபா', 'ದೈನಂದಿನ ಅಮಲ್ ಮತ್ತು ಮುಹಾಸಬ'],
    ['ایڈمن کنٹرول', 'لوحة المشرف', 'Admin Controls', 'நிர்வாகக் கட்டுப்பாடு', 'ಅಡ್ಮಿನ್ ನಿಯಂತ್ರಣ'],
    ['القرآن الکریم', 'القرآن الكريم', 'Al-Quran Al-Kareem', 'அல்-குர்ஆன்', 'ಅಲ್-ಕುರಾನ್'],
    ['تلاوت و مطالعہ • سورتیں اور پارے', 'التلاوة والمطالعة • السور والأجزاء', 'Recitation • Surahs & Paras', 'ஓதுதல் • சூராக்கள் & ஜுஸ்வு', 'ತಿಲಾವತ್ • ಸೂರಾಗಳು ಮತ್ತು ಪಾರಾಗಳು'],
    ['آؤ نماز سیکھیں', 'تعلم الصلاة', 'Learn Salah (Namaz)', 'வாருங்கள் தொழுகை கற்போம்', 'ಬನ್ನಿ ನಮಾಜ್ ಕಲಿಯೋಣ'],
    ['فوکس موڈ اور ہوم ویجٹس', 'وضع التركيز والويدجت', 'Focus Mode & Widgets', 'ஃபோகஸ் & விட்ஜெட்கள்', 'ಫೋಕಸ್ ಮತ್ತು ವಿಜೆಟ್ಸ್'],
    ['فوکس موڈ اور ویجٹس', 'وضع التركيز والويدجت', 'Focus Mode & Widgets', 'ஃபோகஸ் & விட்ஜெட்கள்', 'ಫೋಕಸ್ ಮತ್ತು ವಿಜೆಟ್ಸ್'],
    ['نوٹیفیکشن', 'الإشعارات', 'Notifications', 'அறிவிப்புகள்', 'ಅಧಿಸೂಚನೆಗಳು'],
    ['نوٹیفیکشن و اپڈیٹ', 'الإشعارات والتحديثات', 'Notifications & Updates', 'அறிவிப்புகள் & புதுப்பிப்புகள்', 'ಅಧಿಸೂಚನೆ ಮತ್ತು ಅಪ್‌ಡೇಟ್'],
    ['اطلاعات', 'إشعارات', 'Alerts', 'தகவல்கள்', 'ಮಾಹಿತಿ'],
    ['اپڈیٹ دستیاب', 'تحديث متاح', 'Update Available', 'புதுப்பிப்பு உள்ளது', 'ಅಪ್‌ಡೇಟ್ ಲಭ್ಯ'],
    ['سب پڑھا ہوا', 'تحديد الكل كمقروء', 'Mark All Read', 'அனைத்தும் படித்தது', 'ಎಲ್ಲಾ ಓದಲಾಗಿದೆ'],
    ['نئی اپڈیٹ چیک کریں', 'التحقق من التحديثات', 'Check for Updates', 'புதுப்பிப்பைச் சரிபார்', 'ಅಪ್‌ಡೇಟ್ ಪರಿಶೀಲಿಸಿ'],
    ['ابھی اپڈیٹ کریں (بغیر نئی APK کے)', 'تحديث الآن', 'Update Now', 'இப்போது புதுப்பி', 'ಈಗಲೇ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ'],
    ['تمام صارفین کو اطلاع بھیجیں', 'إرسال إشعار للجميع', 'Send Notice to All', 'அனைவருக்கும் அனுப்பு', 'ಎಲ್ಲರಿಗೂ ಕಳುಹಿಸಿ'],
    ['ایڈمن', 'المشرف', 'Admin', 'நிர்வாகி', 'ಅಡ್ಮಿನ್'],
    ['صارف', 'مستخدم', 'User', 'பயனர்', 'ಬಳಕೆದಾರ'],
    ['رکن', 'عضو', 'Member', 'உறுப்பினர்', 'ಸದಸ್ಯ'],
    ['فعال', 'نشط', 'Active', 'செயலில்', 'ಸಕ್ರಿಯ'],
    ['تیار', 'جاهز', 'Ready', 'தயார்', 'ಸಿದ್ಧ'],
    ['باقی', 'متبقي', 'left', 'மீதம்', 'ಬಾಕಿ'],
    ['اگلی نماز', 'الصلاة القادمة', 'Next Salah', 'அடுத்த தொழுகை', 'ಮುಂದಿನ ನಮಾಜ್'],
    ['اگلی نماز:', 'الصلاة القادمة:', 'Next Salah:', 'அடுத்த தொழுகை:', 'ಮುಂದಿನ ನಮಾಜ್:'],

    ['نمازیں، نوافل و قرآن', 'الصلوات والنوافل والقرآن', 'Salah, Nawafil & Quran', 'தொழுகை, நஃபில் & குர்ஆன்', 'ನಮಾಜ್, ನಫಿಲ್ ಮತ್ತು ಕುರಾನ್'],
    ['فرض و وتر', 'الفرائض والوتر', 'Fard & Witr', 'ஃபர்ழ் & வித்ர்', 'ಫರ್ಝ್ ಮತ್ತು ವಿತ್ರ್'],
    ['فرض نمازیں', 'الفرائض', 'Fard Salah', 'ஃபர்ழ் தொழுகை', 'ಫರ್ಝ್ ನಮಾಜ್'],
    ['نوافل', 'النوافل', 'Nawafil', 'நஃபில்', 'ನಫಿಲ್'],
    ['قرآنِ پاک', 'القرآن الكريم', 'Holy Quran', 'திருக்குர்ஆன்', 'ಪವಿತ್ರ ಕುರಾನ್'],
    ['قرآن و تسبیح', 'القرآن والتسبيح', 'Quran & Tasbih', 'குர்ஆன் & தஸ்பீஹ்', 'ಕುರಾನ್ ಮತ್ತು ತಸ್ಬೀಹ್'],
    ['فجر', 'الفجر', 'Fajr', 'ஃபஜ்ர்', 'ಫಜ್ರ್'],
    ['طلوع', 'الشروق', 'Sunrise', 'உதயம்', 'ಸೂರ್ಯೋದಯ'],
    ['طلوعِ آفتاب', 'شروق الشمس', 'Sunrise', 'சூரிய உதயம்', 'ಸೂರ್ಯೋದಯ'],
    ['ظہر', 'الظهر', 'Dhuhr', 'லுஹர்', 'ಝುಹ್ರ್'],
    ['عصر', 'العصر', 'Asr', 'அஸர்', 'ಅಸ್ರ್'],
    ['مغرب', 'المغرب', 'Maghrib', 'மக்ரிப்', 'ಮಗ್ರಿಬ್'],
    ['مغرب (افطار)', 'المغرب (الإفطار)', 'Maghrib (Iftar)', 'மக்ரிப் (இஃப்தார்)', 'ಮಗ್ರಿಬ್ (ಇಫ್ತಾರ್)'],
    ['عشاء', 'العشاء', 'Isha', 'இஷா', 'ಇಶಾ'],
    ['وتر', 'الوتر', 'Witr', 'வித்ர்', 'ವಿತ್ರ್'],
    ['نمازِ وتر', 'صلاة الوتر', 'Witr Salah', 'வித்ர் தொழுகை', 'ವಿತ್ರ್ ನಮಾಜ್'],
    ['واجب', 'واجب', 'Wajib', 'வாஜிப்', 'ವಾಜಿಬ್'],
    ['باجماعت', 'جماعة', 'Jamaat', 'ஜமாஅத்', 'ಜಮಾಅತ್'],
    ['جماعت', 'جماعة', 'Jamaat', 'ஜமாஅத்', 'ಜಮಾಅತ್'],
    ['انفرادی', 'منفرد', 'Individual', 'தனித்து', 'ಒಂಟಿಯಾಗಿ'],
    ['منفرد', 'منفرد', 'Individual', 'தனித்து', 'ಒಂಟಿಯಾಗಿ'],
    ['قضا', 'قضاء', 'Qaza', 'கழா', 'ಖಝಾ'],
    ['قضا ادا', 'قضاء مؤدى', 'Qaza Paid', 'கழா நிறைவேற்றியது', 'ಖಝಾ ಪೂರ್ಣ'],
    ['قضا باقی', 'قضاء باقي', 'Qaza Due', 'கழா பாக்கி', 'ಖಝಾ ಬಾಕಿ'],
    ['باجماعت ادا', 'أديت جماعة', 'With Jamaat', 'ஜமாஅத்துடன்', 'ಜಮಾಅತ್‌ನೊಂದಿಗೆ'],
    ['انفرادی ادا', 'أديت منفرداً', 'Individually', 'தனித்துத் தொழுதது', 'ಒಂಟಿಯಾಗಿ ನಿರ್ವಹಿಸಿದ್ದು'],
    ['قضا ادا کی', 'قضاء مؤدى', 'Qaza Paid', 'கழா நிறைவேற்றியது', 'ಖಝಾ ಪೂರ್ಣ'],
    ['اندراج باقی', 'بانتظار الإدخال', 'Pending', 'பதிவு பாக்கி', 'ಬಾಕಿ ಇದೆ'],
    ['تکبیرِ اولیٰ', 'تكبيرة الإحرام', 'Takbir-e-Ula', 'தக்பீர் ஊலா', 'ತಕ್ಬೀರ್-ಎ-ಊಲಾ'],
    ['سننِ فجر', 'سنة الفجر', 'Fajr Sunnah', 'ஃபஜ்ர் சுன்னத்', 'ಫಜ್ರ್ ಸುನ್ನತ್'],
    ['سننِ مؤکدہ', 'السنن المؤكدة', 'Sunnah Muakkadah', 'சுன்னத் முஅக்கதா', 'ಸುನ್ನತ್ ಮುಅಕ್ಕದಾ'],
    ['سننِ عصر', 'سنة العصر', 'Asr Sunnah', 'அஸர் சுன்னத்', 'ಅಸ್ರ್ ಸುನ್ನತ್'],
    ['سننِ غیر مؤکدہ', 'السنن القبلية', 'Pre-Asr Sunnah', 'அஸர் சுன்னத்', 'ಅಸ್ರ್ ಸುನ್ನತ್'],
    ['سننِ مغرب', 'سنة المغرب', 'Maghrib Sunnah', 'மக்ரிப் சுன்னத்', 'ಮಗ್ರಿಬ್ ಸುನ್ನತ್'],
    ['سننِ عشاء', 'سنة العشاء', 'Isha Sunnah', 'இஷா சுன்னத்', 'ಇಶಾ ಸುನ್ನತ್'],
    ['سنن اور وتر', 'السنة والوتر', 'Sunnah & Witr', 'சுன்னத் & வித்ர்', 'ಸುನ್ನತ್ ಮತ್ತು ವಿತ್ರ್'],
    ['ادا کر لی', 'أديت', 'Offered', 'தொழுதாயிற்று', 'ನಿರ್ವಹಿಸಲಾಗಿದೆ'],
    ['قضا ہوئی', 'فاتت', 'Missed', 'தவறியது', 'ತಪ್ಪಿಹೋಗಿದೆ'],
    ['نہیں پڑھی', 'لم تصلَّ', 'Not Yet', 'இன்னும் இல்லை', 'ಇನ್ನೂ ಇಲ್ಲ'],
    ['روزہ', 'الصيام', 'Fasting (Roza)', 'நோன்பு', 'ಉಪವಾಸ (ರೋಜಾ)'],
    ['روزہ نہیں', 'لم أصم', 'Not Fasting', 'நோன்பு இல்லை', 'ಉಪವಾಸ ಇಲ್ಲ'],
    ['رمضان فرض', 'فرض رمضان', 'Ramadan Fard', 'ரமலான் ஃபர்ழ்', 'ರಂಜಾನ್ ಫರ್ಝ್'],
    ['رمضان قضا', 'قضاء رمضان', 'Ramadan Qaza', 'ரமலான் கழா', 'ರಂಜಾನ್ ಖಝಾ'],
    ['سنت', 'سنة', 'Sunnah', 'சுன்னத்', 'ಸುನ್ನತ್'],
    ['نفل', 'نفل', 'Nafl', 'நஃபில்', 'ನಫಿಲ್'],
    ['آج کی تلاوتِ قرآن', 'تلاوة القرآن اليوم', "Today's Quran Recitation", 'இன்றைய குர்ஆன் ஓதுதல்', 'ಇಂದಿನ ಕುರಾನ್ ತಿಲಾವತ್'],
    ['یا کل تلاوت شدہ صفحات', 'أو مجموع الصفحات المقروءة', 'Or total pages recited', 'அல்லது ஓதிய பக்கங்கள்', 'ಅಥವಾ ಓದಿದ ಒಟ್ಟು ಪುಟಗಳು'],
    ['نہیں پڑھا', 'لم أقرأ', 'Not recited', 'ஓதவில்லை', 'ಓದಿಲ್ಲ'],
    ['چند آیات', 'بضع آيات', 'Few Ayahs', 'சில வசனங்கள்', 'ಕೆಲವು ಆಯತ್‌ಗಳು'],
    ['نصف پارہ', 'نصف جزء', 'Half Juz', 'அரை ஜுஸ்வு', 'ಅರ್ಧ ಪಾರಾ'],
    ['1 پارہ', 'جزء واحد', '1 Juz', '1 ஜுஸ்வு', '1 ಪಾರಾ'],
    ['2 پارے', 'جزءان', '2 Juz', '2 ஜுஸ்வு', '2 ಪಾರಾ'],
    ['3 پارے', '٣ أجزاء', '3 Juz', '3 ஜுஸ்வு', '3 ಪಾರಾ'],
    ['مسنون سورتیں', 'السور المسنونة', 'Recommended Surahs', 'சுன்னத்தான சூராக்கள்', 'ಮಸ್ನೂನ್ ಸೂರಾಗಳು'],
    ['تسبیحات', 'التسبيحات', 'Tasbeehat', 'தஸ்பீஹ்', 'ತಸ್ಬೀಹಾತ್'],
    ['مرتبہ', 'مرة', 'times', 'முறை', 'ಬಾರಿ'],
    ['صفر', 'صفر', '0', '0', '0'],
    ['ہاتھ سے لکھیں یا + دبائیں:', 'اكتب يدوياً أو اضغط +:', 'Type manually or tap +:', 'எண்ணை உள்ளிடுக அல்லது + அழுத்துக:', 'ಸಂಖ್ಯೆ ಬರೆಯಿರಿ ಅಥವಾ + ಒತ್ತಿರಿ:'],
    ['ذاتی', 'شخصي', 'Personal', 'தனிப்பட்ட', 'ವೈಯಕ್ತಿಕ'],

    ['وظائف', 'الأوراد', 'Wazaif', 'வசாயிஃப்', 'ವಝಾಯಿಫ್'],
    ['وظائف اور اذکار', 'الأوراد والأذكار', 'Wazaif & Azkar', 'வசாயிஃப் & திக்ர்', 'ವಝಾಯಿಫ್ ಮತ್ತು ಝಿಕ್ರ್'],
    ['روزمرہ اذکار، مسنون دعائیں اور اوراد', 'الأذكار اليومية والأدعية المسنونة', 'Daily Azkar, Sunnah Duas & Wazaif', 'தினசரி திக்ர் & சுன்னத் துஆக்கள்', 'ದೈನಂದಿನ ಝಿಕ್ರ್ ಮತ್ತು ದುವಾಗಳು'],
    ['فضیلتِ ذکر و وظائف', 'فضل الذكر والأوراد', 'Virtue of Zikr & Wazaif', 'திக்ர் & வசாயிஃப் சிறப்பு', 'ಝಿಕ್ರ್ ಮತ್ತು ವಝಾಯಿಫ್ ಮಹತ್ವ'],
    ['ترجمہ دیکھیں ▼', 'عرض الترجمة ▼', 'Show Translation ▼', 'பொருள் காட்டு ▼', 'ಅನುವಾದ ನೋಡಿ ▼'],
    ['ترجمہ بند کریں ▲', 'إخفاء الترجمة ▲', 'Hide Translation ▲', 'பொருள் மறை ▲', 'ಅನುವಾದ ಮುಚ್ಚಿ ▲'],
    ['پچھلی جگہ سے جاری', 'متابعة من الموضع السابق', 'Resume Reading', 'தொடர்ந்து படி', 'ಮುಂದುವರಿಸಿ'],
    ['شروع سے پڑھیں ✕', 'القراءة من البداية ✕', 'Start from Top ✕', 'முதலிலிருந்து படி ✕', 'ಮೊದಲಿನಿಂದ ಓದಿ ✕'],
    ['شروع سے پڑھیں', 'القراءة من البداية', 'Start from Top', 'முதலிலிருந்து படி', 'ಮೊದಲಿನಿಂದ ಓದಿ'],
    ['+ ایک بار پڑھ لیا', '+ تمت القراءة مرة', '+ Marked Read Once', '+ 1 முறை ஓதியது', '+ 1 ಬಾರಿ ಓದಲಾಗಿದೆ'],
    ['مکمل', 'مكتمل', 'Done', 'முடிந்தது', 'ಪೂರ್ಣ'],
    ['آج کی منزل', 'منزل اليوم', "Today's Manzil", 'இன்றைய மன்ஜில்', 'ಇಂದಿನ ಮಂಝಿಲ್'],
    ['عربی خط:', 'الخط العربي:', 'Arabic Font:', 'அரபி எழுத்துரு:', 'ಅರೇಬಿಕ್ ಫಾಂಟ್:'],
    ['اردو خط:', 'الخط الأردي:', 'Urdu Font:', 'உருது எழுத்துரு:', 'ಉರ್ದು ಫಾಂಟ್:'],

    ['کیلنڈر و تاریخ', 'التقويم والتاريخ', 'Calendar & Date', 'நாட்காட்டி & தேதி', 'ಕ್ಯಾಲೆಂಡರ್ ಮತ್ತು ದಿನಾಂಕ'],
    ['ہجری و عیسوی تاریخ اور یادداشت', 'التاريخ الهجري والميلادي والملاحظات', 'Hijri & Gregorian Calendar & Notes', 'ஹிஜ்ரி & ஆங்கில நாட்காட்டி', 'ಹಿಜ್ರಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಕ್ಯಾಲೆಂಡರ್'],
    ['اس دن کا صفحہ کھولیں', 'فتح صفحة هذا اليوم', "Open This Day's Page", 'இன்றைய பக்கத்தைத் திற', 'ಈ ದಿನದ ಪುಟ ತೆರೆಯಿರಿ'],
    ['ہوم پر لگائیں', 'تعيين في الرئيسية', 'Set on Home', 'முகப்பில் அமை', 'ಮುಖಪುಟದಲ್ಲಿ ಇರಿಸಿ'],
    ['اوقاتِ صلاۃ', 'مواقيت الصلاة', 'Prayer Times', 'தொழுகை நேரங்கள்', 'ನಮಾಜ್ ಸಮಯಗಳು'],
    ['لوکیشن', 'الموقع', 'Location', 'இடம்', 'ಸ್ಥಳ'],
    ['لوکیشن بدلیں', 'تغيير الموقع', 'Change Location', 'இடம் மாற்று', 'ಸ್ಥಳ ಬದಲಿಸಿ'],
    ['حنفی', 'حنفي', 'Hanafi', 'ஹனஃபி', 'ಹನಫಿ'],
    ['شافعی', 'شافعي', 'Shafi', 'ஷாஃபி', 'ಶಾಫಿ'],
    ['قبلہ نما', 'القبلة', 'Qibla', 'கிப்லா', 'ಖಿಬ್ಲಾ'],
    ['ترتیبات', 'الإعدادات', 'Settings', 'அமைப்புகள்', 'ಸೆಟ್ಟಿಂಗ್ಸ್'],
    ['اشراق و چاشت', 'الإشراق والضحى', 'Ishraq & Chasht', 'இஷ்ராக் & சாஷ்த்', 'ಇಶ್ರಾಖ್ ಮತ್ತು ಚಾಶ್ತ್'],
    ['ضحوۂ کبریٰ', 'الضحوة الكبرى', 'Dahwa Kubra', 'தஹ்வா குப்ரா', 'ದಹ್ವಾ ಕುಬ್ರಾ'],
    ['زوال (ممنوعہ وقت)', 'الزوال (وقت منهي)', 'Zawal (Forbidden)', 'ஜவால் (தடுக்கப்பட்ட நேரம்)', 'ಝವಾಲ್ (ನಿಷಿದ್ಧ ಸಮಯ)'],
    ['ممنوعہ وقت', 'وقت منهي', 'Forbidden', 'தடுக்கப்பட்ட நேரம்', 'ನಿಷಿದ್ಧ ಸಮಯ'],
    ['موجودہ وقت', 'الوقت الحالي', 'Current Time', 'தற்போதைய நேரம்', 'ಪ್ರಸ್ತುತ ಸಮಯ'],
    ['اپنا گاؤں یا شہر منتخب کریں', 'اختر قريتك أو مدينتك', 'Select Village or City', 'ஊர் அல்லது நகரத்தைத் தேர்ந்தெடு', 'ನಿಮ್ಮ ಊರು ಅಥವಾ ನಗರ ಆಯ್ಕೆಮಾಡಿ'],
    ['موجودہ لوکیشن لیں (GPS)', 'تحديد الموقع الحالي (GPS)', 'Use Current GPS Location', 'தற்போதைய இடம் (GPS)', 'ಪ್ರಸ್ತುತ ಸ್ಥಳ ಪಡೆಯಿರಿ (GPS)'],
    ['اوقاتِ صلاۃ کی ترتیبات', 'إعدادات مواقيت الصلاة', 'Prayer Times Settings', 'தொழுகை நேர அமைப்புகள்', 'ನಮಾಜ್ ಸಮಯದ ಸೆಟ್ಟಿಂಗ್ಸ್'],
    ['قبلہ نما (سمتِ قبلہ)', 'بوصلة القبلة', 'Qibla Compass', 'கிப்லா திசைகாட்டி', 'ಖಿಬ್ಲಾ ದಿಕ್ಸೂಚಿ'],

    ['میزانِ قضا', 'ميزان القضاء', 'Qaza Tracker', 'கழா கணக்கு', 'ಖಝಾ ಲೆಕ್ಕ'],
    ['کل باقی قضا نمازیں', 'إجمالي الصلوات الفائتة', 'Total Remaining Qaza', 'மொத்த மீதமுள்ள கழா', 'ಒಟ್ಟು ಬಾಕಿ ಖಝಾ ನಮಾಜ್'],
    ['ادا شدہ قضا', 'القضاء المؤدى', 'Completed Qaza', 'நிறைவேற்றிய கழா', 'ಪೂರ್ಣಗೊಂಡ ಖಝಾ'],

    ['واجبی حقوق', 'الحقوق الواجبة', 'Obligatory Rights', 'கடமையான உரிமைகள்', 'ಕಡ್ಡಾಯ ಹಕ್ಕುಗಳು'],
    ['قرض، امانت اور لین دین کا حساب', 'حساب الديون والأمانات والمعاملات', 'Loans, Trusts & Transactions', 'கடன், அமானத் & கொடுக்கல் வாங்கல்', 'ಸಾಲ, ಅಮಾನತ್ ಮತ್ತು ವ್ಯವಹಾರ ಲೆಕ್ಕ'],
    ['دینا ہے', 'عليك دفع', 'To Pay', 'கொடுக்க வேண்டியது', 'ಕೊಡಬೇಕಾದದ್ದು'],
    ['لینا ہے', 'لك استلام', 'To Receive', 'பெற வேண்டியது', 'ಪಡೆಯಬೇಕಾದದ್ದು'],
    ['برابر', 'متساوي', 'Settled', 'சமம்', 'ಸಮ'],
    ['آپ کو لینا ہے', 'لك استلام', 'You Will Receive', 'நீங்கள் பெற வேண்டியது', 'ನೀವು ಪಡೆಯಬೇಕಾದದ್ದು'],
    ['آپ کو دینا ہے', 'عليك دفع', 'You Have to Pay', 'நீங்கள் கொடுக்க வேண்டியது', 'ನೀವು ಕೊಡಬೇಕಾದದ್ದು'],
    ['حساب برابر', 'الحساب متساوي', 'Account Settled', 'கணக்கு சமம்', 'ಲೆಕ್ಕ ಸಮವಾಗಿದೆ'],
    ['آپ نے دیے', 'أعطيت', 'You Gave', 'நீங்கள் கொடுத்தது', 'ನೀವು ಕೊಟ್ಟಿದ್ದು'],
    ['آپ نے لیے', 'أخذت', 'You Got', 'நீங்கள் வாங்கியது', 'ನೀವು ತೆಗೆದುಕೊಂಡಿದ್ದು'],
    ['آپ نے دیے ₹', 'أعطيت ₹', 'You Gave ₹', 'நீங்கள் கொடுத்தது ₹', 'ನೀವು ಕೊಟ್ಟಿದ್ದು ₹'],
    ['آپ نے لیے ₹', 'أخذت ₹', 'You Got ₹', 'நீங்கள் வாங்கியது ₹', 'ನೀವು ತೆಗೆದುಕೊಂಡಿದ್ದು ₹'],
    ['نیا نام شامل کریں', 'إضافة اسم جديد', 'Add New Account', 'புதிய பெயர் சேர்', 'ಹೊಸ ಹೆಸರು ಸೇರಿಸಿ'],
    ['رپورٹ', 'تقرير', 'Report', 'அறிக்கை', 'ವರದಿ'],
    ['رپورٹ کاپی کریں', 'نسخ التقرير', 'Copy Report', 'அறிக்கை நகலெடு', 'ವರದಿ ನಕಲಿಸಿ'],
    ['فوری ادائیگی', 'دفع سريع', 'Quick Entry', 'விரைவு பதிவு', 'ತ್ವರಿತ ನಮೂದು'],

    ['نصیحتیں', 'النصائح', 'Naseehat', 'நசீஹத்', 'ನಸೀಹತ್'],
    ['نصیحتیں و مضامین', 'النصائح والمقالات', 'Naseehat & Articles', 'நசீஹத் & கட்டுரைகள்', 'ನಸೀಹತ್ ಮತ್ತು ಲೇಖನಗಳು'],
    ['نئی نصیحت', 'نصيحة جديدة', 'New Naseehat', 'புதிய நசீஹத்', 'ಹೊಸ ನಸೀಹತ್'],
    ['مطالعہ نصیحت', 'قراءة النصيحة', 'Read Naseehat', 'நசீஹத் படி', 'ನಸೀಹತ್ ಓದಿ'],
    ['میری یادداشت', 'مذكراتي', 'Personal Notes', 'என் குறிப்புகள்', 'ನನ್ನ ಟಿಪ್ಪಣಿಗಳು'],
    ['ذاتی تحریریں اور اہم باتیں', 'كتابات شخصية وملاحظات مهمة', 'Personal Writings & Notes', 'தனிப்பட்ட குறிப்புகள்', 'ವೈಯಕ್ತಿಕ ಟಿಪ್ಪಣಿಗಳು'],
    ['نئی یادداشت', 'مذكرة جديدة', 'New Note', 'புதிய குறிப்பு', 'ಹೊಸ ಟಿಪ್ಪಣಿ'],
    ['نئی یادداشت لکھیں', 'كتابة مذكرة جديدة', 'Write New Note', 'புதிய குறிப்பு எழுது', 'ಹೊಸ ಟಿಪ್ಪಣಿ ಬರೆಯಿರಿ'],
    ['مطالعہ یادداشت', 'قراءة المذكرة', 'Read Note', 'குறிப்பு படி', 'ಟಿಪ್ಪಣಿ ಓದಿ'],
    ['تاریخ بدلیں', 'تغيير التاريخ', 'Change Date', 'தேதி மாற்று', 'ದಿನಾಂಕ ಬದಲಿಸಿ'],
    ['پن کریں', 'تثبيت', 'Pin', 'பின் செய்', 'ಪಿನ್ ಮಾಡಿ'],
    ['ہٹائیں', 'إلغاء التثبيت', 'Unpin', 'பின் நீக்கு', 'ಅನ್‌ಪಿನ್ ಮಾಡಿ'],
    ['مشورہ و پیغامات', 'الاستشارة والرسائل', 'Guidance & Q&A', 'ஆலோசனை & செய்திகள்', 'ಸಲಹೆ ಮತ್ತು ಸಂದೇಶಗಳು'],
    ['سوال و جواب • پیغامات', 'الأسئلة والأجوبة • الرسائل', 'Q&A & Messages', 'கேள்வி பதில் & செய்திகள்', 'ಪ್ರಶ್ನೋತ್ತರ ಮತ್ತು ಸಂದೇಶ'],
    ['انفرادی چیٹ', 'محادثة فردية', 'Private Chat', 'தனிப்பட்ட உரையாடல்', 'ವೈಯಕ್ತಿಕ ಚಾಟ್'],
    ['گروپ چیٹ', 'محادثة جماعية', 'Group Chat', 'குழு உரையாடல்', 'ಗುಂಪು ಚಾಟ್'],
    ['اجتماعی گروپ', 'المجموعة العامة', 'Group Chat', 'குழு உரையாடல்', 'ಸಾಮೂಹಿಕ ಗುಂಪು'],

    ['میری سندیں', 'شهاداتي', 'My Certificates', 'என் சான்றிதழ்கள்', 'ನನ್ನ ಪ್ರಮಾಣಪತ್ರಗಳು'],
    ['میری سندیں (تکمیلی اسناد)', 'شهاداتي (شهادات الإتمام)', 'My Certificates', 'என் சான்றிதழ்கள்', 'ನನ್ನ ಪ್ರಮಾಣಪತ್ರಗಳು'],
    ['سندِ تکمیل', 'شهادة إتمام', 'Certificate of Completion', 'நிறைவுச் சான்றிதழ்', 'ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ ಪ್ರಮಾಣಪತ್ರ'],
    ['دستخطِ معلم', 'توقيع المعلم', "Teacher's Signature", 'ஆசிரியர் கையொப்பம்', 'ಶಿಕ್ಷಕರ ಸಹಿ'],
    ['دستخط محفوظ کریں', 'حفظ التوقيع', 'Save Signature', 'கையொப்பத்தைச் சேமி', 'ಸಹಿ ಉಳಿಸಿ'],
    ['صاف کریں', 'مسح', 'Clear', 'அழி', 'ಸ್ವಚ್ಛಗೊಳಿಸಿ'],
    ['وقت', 'الوقت', 'Timer', 'நேரம்', 'ಸಮಯ'],
    ['نمازیں', 'الصلوات', 'Prayers', 'தொழுகைகள்', 'ನಮಾಜ್‌ಗಳು'],
    ['ایپس', 'التطبيقات', 'Apps', 'செயலிகள்', 'ಆ್ಯಪ್‌ಗಳು'],
    ['ویجٹس', 'الويدجت', 'Widgets', 'விட்ஜெட்கள்', 'ವಿಜೆಟ್ಸ್'],
    ['فوکس موڈ آن کریں', 'تفعيل وضع التركيز', 'Start Focus Mode', 'ஃபோகஸ் மோடு தொடங்கு', 'ಫೋಕಸ್ ಮೋಡ್ ಆನ್ ಮಾಡಿ'],
    ['فوکس موڈ بند کریں', 'إيقاف وضع التركيز', 'Stop Focus Mode', 'ஃபோகஸ் மோடு நிறுத்து', 'ಫೋಕಸ್ ಮೋಡ್ ಆಫ್ ಮಾಡಿ'],
    ['وقت سیٹ کریں', 'ضبط الوقت', 'Set Time', 'நேரம் அமை', 'ಸಮಯ ಸೆಟ್ ಮಾಡಿ'],
    ['لگائیں', 'إضافة', 'Add Widget', 'சேர்', 'ಸೇರಿಸಿ'],

    ['میرا ریکارڈ', 'سجلي الشخصي', 'My Record', 'என் பதிவு', 'ನನ್ನ ದಾಖಲೆ'],
    ['تاریخ وار ریکارڈ', 'السجل التاريخي', 'Historical Record', 'வரலாற்றுப் பதிவு', 'ದಿನಾಂಕವಾರು ದಾಖಲೆ'],
    ['ریکارڈ', 'السجل', 'Record', 'பதிவு', 'ದಾಖಲೆ'],
    ['پروفائل', 'الملف الشخصي', 'Profile', 'சுயவிவரம்', 'ಪ್ರೊಫೈಲ್'],
    ['اکاؤنٹ کی تفصیل اور ترتیبات', 'تفاصيل الحساب والإعدادات', 'Account Details & Settings', 'கணக்கு விவரம் & அமைப்புகள்', 'ಖಾತೆ ವಿವರ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಸ್'],
    ['ڈارک موڈ', 'الوضع الليلي', 'Dark Mode', 'இருண்ட பயன்முறை', 'ಡಾರ್ಕ್ ಮೋಡ್'],
    ['آج کی نماز', 'صلاة اليوم', "Today's Salah", 'இன்றைய தொழுகை', 'ಇಂದಿನ ನಮಾಜ್'],
    ['اس ہفتے تلاوت', 'تلاوة هذا الأسبوع', 'Weekly Recitation', 'இந்த வார ஓதுதல்', 'ಈ ವಾರದ ತಿಲಾವತ್'],
    ['اکاؤنٹ سے باہر نکلیں', 'تسجيل الخروج من الحساب', 'Sign Out of Account', 'கணக்கிலிருந்து வெளியேறு', 'ಖಾತೆಯಿಂದ ಹೊರಬನ್ನಿ'],
    ['اباؤٹ', 'حول التطبيق', 'About', 'பற்றி', 'ಬಗ್ಗೆ'],
    ['ایپ کا تعارف، مقصد اور ارادہ', 'نبذة عن التطبيق والهدف منه', 'App Overview & Purpose', 'செயலி அறிமுகம் & நோக்கம்', 'ಆ್ಯಪ್ ಪರಿಚಯ ಮತ್ತು ಉದ್ದೇಶ'],
    ['متعلقین کے احوال', 'أحوال المنتسبين', "Members' Status", 'உறுப்பினர் நிலை', 'ಸದಸ್ಯರ ಸ್ಥಿತಿ'],
    ['احوال', 'الأحوال', 'Status', 'நிலை', 'ಸ್ಥಿತಿ'],
    ['اجتماعی روداد', 'التقرير الجماعي', 'Collective Report', 'கூட்டு அறிக்கை', 'ಸಾಮೂಹಿಕ ವರದಿ'],
    ['نیا ساتھی', 'إضافة منتسب', 'Add Member', 'புதிய உறுப்பினர்', 'ಹೊಸ ಸದಸ್ಯರು'],
    ['نیا ساتھی شامل کریں', 'إضافة منتسب جديد', 'Add New Member', 'புதிய உறுப்பினர் சேர்', 'ಹೊಸ ಸದಸ್ಯರನ್ನು ಸೇರಿಸಿ'],
    ['سوال و جواب', 'الأسئلة والأجوبة', 'Q&A Inbox', 'கேள்வி & பதில்', 'ಪ್ರಶ್ನೋತ್ತರ'],
    ['باقاعدہ', 'منتظم', 'Regular', 'தொடர்ச்சியான', 'ನಿಯಮಿತ'],
    ['غیر حاضر', 'غائب', 'Absent', 'வராதவர்', 'ಗೈರುಹಾಜರು'],
    ['متوجہ', 'مهم', 'Focused', 'முக்கியம்', 'ಪ್ರಮುಖ'],
    ['صارفین', 'المستخدمون', 'Users', 'பயனர்கள்', 'ಬಳಕೆದಾರರು'],
    ['موقوف', 'موقوف', 'Suspended', 'நிறுத்தப்பட்டது', 'ಅಮಾನತು'],

    ['نسخہ منتخب کریں', 'اختر نسخة المصحف', 'Select Quran Edition', 'குர்ஆன் பதிப்பைத் தேர்ந்தெடு', 'ಕುರಾನ್ ಆವೃತ್ತಿ ಆಯ್ಕೆಮಾಡಿ'],
    ['جہاں سے پڑھا وہاں سے جاری رکھیں', 'متابعة القراءة من حيث توقفت', 'Resume Last Reading', 'கடைசியாக ஓதிய இடத்திலிருந்து தொடரவும்', 'ಕೊನೆಯದಾಗಿ ಓದಿದಲ್ಲಿಂದ ಮುಂದುವರಿಸಿ'],
    ['پاروں کی فہرست', 'فهرس الأجزاء (٣٠ جزءاً)', 'Para Index (30 Juz)', 'ஜுஸ்வு பட்டியல் (30)', 'ಪಾರಾ ಪಟ್ಟಿ (30)'],
    ['سورتوں کی فہرست', 'فهرس السور (١١٤ سورة)', 'Surah Index (114 Surahs)', 'சூரா பட்டியல் (114)', 'ಸೂರಾ ಪಟ್ಟಿ (114)'],
    ['سورت اور آیت نمبر سے تلاش', 'الانتقال بالسورة ورقم الآية', 'Go by Surah & Ayat', 'சூரா & ஆயத் எண் தேடல்', 'ಸೂರಾ ಮತ್ತು ಆಯತ್ ಹುಡುಕಿ'],
    ['صفحہ نمبر پر جائیں', 'الانتقال إلى رقم الصفحة', 'Go to Page Number', 'பக்க எண்ணுக்குச் செல்', 'ಪುಟ ಸಂಖ್ಯೆಗೆ ಹೋಗಿ'],
    ['نشان زد صفحات', 'الصفحات المحفوظة', 'Bookmarked Pages', 'புக்மார்க் பக்கங்கள்', 'ಬುಕ್‌ಮಾರ್ಕ್ ಪುಟಗಳು'],
    ['صفحہ کھولیں', 'فتح الصفحة', 'Open Page', 'பக்கத்தைத் திற', 'ಪುಟ ತೆರೆಯಿರಿ']
  ];

  const PLACEHOLDER_DICT = [
    ['وظیفہ یا دعا تلاش کریں...', 'ابحث عن ورد أو دعاء...', 'Search Wazaif or Dua...', 'வசாயிஃப் அல்லது துஆ தேடு...', 'ವಝಾಯಿಫ್ ಅಥವಾ ದುವಾ ಹುಡುಕಿ...'],
    ['نام یا کھاتہ تلاش کریں...', 'ابحث بالاسم أو الحساب...', 'Search name or account...', 'பெயர் அல்லது கணக்கு தேடு...', 'ಹೆಸರು ಅಥವಾ ಖಾತೆ ಹುಡುಕಿ...'],
    ['نام یا شہر سے تلاش کریں...', 'ابحث بالاسم أو المدينة...', 'Search by name or city...', 'பெயர் அல்லது ஊர் தேடு...', 'ಹೆಸರು ಅಥವಾ ನಗರ ಹುಡುಕಿ...'],
    ['نام، شہر یا کوڈ تلاش کریں...', 'ابحث بالاسم أو المدينة أو الرمز...', 'Search name, city or code...', 'பெயர், ஊர் அல்லது குறியீடு தேடு...', 'ಹೆಸರು, ನಗರ ಅಥವಾ ಕೋಡ್ ಹುಡುಕಿ...'],
    ['عنوان، تاریخ یا تحریر میں تلاش کریں...', 'ابحث في العنوان أو التاريخ...', 'Search notes...', 'குறிப்புகளில் தேடு...', 'ಟಿಪ್ಪಣಿಗಳಲ್ಲಿ ಹುಡುಕಿ...'],
    ['سورت یا پارہ تلاش کریں...', 'ابحث عن سورة أو جزء...', 'Search Surah or Para...', 'சூரா அல்லது ஜுஸ்வு தேடு...', 'ಸೂರಾ ಅಥವಾ ಪಾರಾ ಹುಡುಕಿ...'],
    ['پاس ورڈ درج کریں', 'أدخل كلمة المرور', 'Enter Password', 'கடவுச்சொல்லை உள்ளிடுக', 'ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ'],
    ['فون نمبر درج کریں (ایڈمن کا درج کردہ)', 'أدخل رقم الهاتف', 'Enter Phone Number', 'தொலைபேசி எண்ணை உள்ளிடுக', 'ಫೋನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ']
  ];

  const LOOKUP = new Map();
  UI_DICTIONARY.forEach(entry => {
    entry.forEach(variant => {
      if (variant) LOOKUP.set(variant.trim(), entry);
    });
  });

  const PH_LOOKUP = new Map();
  PLACEHOLDER_DICT.forEach(entry => {
    entry.forEach(variant => {
      if (variant) PH_LOOKUP.set(variant.trim(), entry);
    });
  });

  const origTextMap = new WeakMap();
  const origPhMap = new WeakMap();

  function getLang() {
    const l = localStorage.getItem(KEY_LANG) || 'ur';
    return SUPPORTED_LANGS.includes(l) ? l : 'ur';
  }

  function langIndex(code) {
    const idx = SUPPORTED_LANGS.indexOf(code);
    return idx >= 0 ? idx : 0;
  }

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
        if (/qaza|القضاء|கழா|ಖಝಾ/i.test(raw)) canonical = CANONICAL_MODULES.qaza;
        else if (/wazaif|azkar|الأوراد|வசாயிஃப்|ವಝಾಯಿಫ್/i.test(raw)) canonical = CANONICAL_MODULES.wazaif;
        else if (/naseehat|النصائح|நசீஹத்|ನಸೀಹತ್/i.test(raw)) canonical = CANONICAL_MODULES.naseehat;
        else if (/guidance|q&a|الاستشارة|ஆலோசனை|ಸಲಹೆ/i.test(raw)) canonical = CANONICAL_MODULES.mashwara;
        else if (/notes|مذكراتي|குறிப்புகள்|ಟಿಪ್ಪಣಿ/i.test(raw)) canonical = CANONICAL_MODULES.notes;
        else if (/rights|الحقوق|உரிமைகள்|ಹಕ್ಕುಗಳು/i.test(raw)) canonical = CANONICAL_MODULES.huqooq;
        else if (/record|السجل|பதிவு|ದಾಖಲೆ/i.test(raw)) canonical = CANONICAL_MODULES.record;
        else if (/profile|الملف|சுயவிவரம்|ಪ್ರೊಫೈಲ್/i.test(raw)) canonical = CANONICAL_MODULES.profile;
        else if (/about|حول|பற்றி|ಬಗ್ಗೆ/i.test(raw)) canonical = CANONICAL_MODULES.about;
        else if (/status|أحوال|நிலை|ಸ್ಥಿತಿ/i.test(raw)) canonical = CANONICAL_MODULES.ahwal;
        else if (/collective|الجماعي|கூட்டு|ಸಾಮೂಹಿಕ/i.test(raw)) canonical = CANONICAL_MODULES.ijtimai;
        else if (/member|منتسب|உறுப்பினர்|ಸದಸ್ಯ/i.test(raw)) canonical = CANONICAL_MODULES.sathi;
        chainOpen.call(this, canonical);
      };
    }
  }, 500);

  function isProtectedNode(el) {
    if (!el) return true;
    return !!el.closest(
      '.zk-dc-arabic, .zk-arabic-text, .zk-urdu-text, .zk-trans-box, .zk-benefit-box, .zk-faz-body, ' +
      '.ans-arabic-box, .ans-intro-ayah, .ans-intro-tr, .ans-intro-text, .ans-ur-text, .ans-rm-text, .ans-cert-body-txt, ' +
      '.arabic-font, .qr-top-bismillah, textarea, input, select, option, [data-no-translate], ' +
      '.user-message-body, .wa-msg-body, .rbt-bubble, .note-content-text, .nts-read-body, .nts-card-preview, ' +
      '.nas-reader-text, .naseehat-body, .pa-about-text, .tb-lang-pills'
    );
  }

  const DECOR_LEAD_RE = /^([\s\u2190-\u2195\u270E\u270F\u2713\u2715\u2699\u2600-\u27BF\u23F0-\u23FF\u2B50\u21BA\u21BB\u22EE+\-•✦★☆❖❀\uD83C-\uDBFF\uDC00-\uDFFF]+)(.+)$/;
  const DECOR_TRAIL_RE = /^(.+?)([\s\u2190-\u2195\u270E\u270F\u2713\u2715\u2699\u2600-\u27BF\u23F0-\u23FF\u2B50\u21BA\u21BB\u22EE•✦★☆❖❀\uD83C-\uDBFF\uDC00-\uDFFF]+)$/;

  function flipArrowsForDir(str, isLtr) {
    if (!isLtr) return str;
    return str.replace(/→/g, '\uE001').replace(/←/g, '→').replace(/\uE001/g, '←');
  }

  function translateStringSmart(originalStr, targetIdx, isLtr) {
    const rawTrim = originalStr.trim();
    if (!rawTrim || rawTrim.length > 75) return null;

    const direct = LOOKUP.get(rawTrim);
    if (direct) {
      return flipArrowsForDir(direct[targetIdx] || direct[0], isLtr);
    }

    let lead = '';
    let trail = '';
    let core = rawTrim;

    const mLead = core.match(DECOR_LEAD_RE);
    if (mLead && mLead[2].trim()) {
      lead = mLead[1];
      core = mLead[2].trim();
    }
    const mTrail = core.match(DECOR_TRAIL_RE);
    if (mTrail && mTrail[1].trim()) {
      core = mTrail[1].trim();
      trail = mTrail[2];
    }

    if (core && core !== rawTrim) {
      const hit = LOOKUP.get(core);
      if (hit) {
        const translatedCore = hit[targetIdx] || hit[0];
        return flipArrowsForDir(lead, isLtr) + translatedCore + flipArrowsForDir(trail, isLtr);
      }
    }
    return null;
  }

  let isTranslating = false;
  let obsTimer = null;

  function translateAllScreens() {
    if (isTranslating) return;
    isTranslating = true;

    try {
      const lang = getLang();
      const targetIdx = langIndex(lang);
      const isLtr = (lang === 'en' || lang === 'ta' || lang === 'kn');

      if (typeof window.polishHuqooqBanner === 'function') {
        try { window.polishHuqooqBanner(); } catch (e) {}
      }

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent || isProtectedNode(parent)) continue;
        if (parent.closest('#home-screen .top-brand, .date-middle, script, style')) continue;

        const curVal = node.nodeValue || '';
        const curTrim = curVal.trim();
        if (!curTrim || curTrim.length > 75) continue;

        let baseVal = origTextMap.get(node);
        if (!baseVal) {
          const testHit = translateStringSmart(curVal, targetIdx, isLtr);
          if (testHit === null) continue;
          origTextMap.set(node, curVal);
          baseVal = curVal;
        }

        const translated = translateStringSmart(baseVal, targetIdx, isLtr);
        if (translated !== null) {
          const leadSp = (baseVal.match(/^\s*/) || [''])[0];
          const trailSp = (baseVal.match(/\s*$/) || [''])[0];
          const finalVal = leadSp + translated + trailSp;
          if (node.nodeValue !== finalVal) {
            node.nodeValue = finalVal;
          }
        }
      }

      document.querySelectorAll('input[placeholder]').forEach(inp => {
        const ph = inp.getAttribute('placeholder') || '';
        if (!ph) return;
        let origPh = origPhMap.get(inp);
        if (!origPh) {
          if (!PH_LOOKUP.has(ph.trim())) return;
          origPhMap.set(inp, ph);
          origPh = ph;
        }
        const entry = PH_LOOKUP.get(origPh.trim());
        if (entry) {
          const want = entry[targetIdx] || entry[0];
          if (inp.getAttribute('placeholder') !== want) {
            inp.setAttribute('placeholder', want);
          }
        }
      });
    } finally {
      setTimeout(() => { isTranslating = false; }, 30);
    }
  }
  window.translateAllScreens = translateAllScreens;

  const domObs = new MutationObserver(() => {
    if (isTranslating) return;
    if (obsTimer) return;
    obsTimer = setTimeout(() => {
      obsTimer = null;
      translateAllScreens();
    }, 90);
  });

  function startLangObserver() {
    if (!document.body) return;
    domObs.observe(document.body, { childList: true, subtree: true });
    translateAllScreens();
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', startLangObserver);
  } else {
    startLangObserver();
  }
  setTimeout(translateAllScreens, 350);
  setTimeout(translateAllScreens, 1100);
})();
