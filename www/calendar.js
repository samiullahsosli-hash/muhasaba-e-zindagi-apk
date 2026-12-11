(function () {
  const oldStyle = document.getElementById('calendar-module-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'calendar-module-styles';
  style.textContent = `
    #calendar-screen { flex: 1; display: flex; flex-direction: column; padding-bottom: 40px; background: linear-gradient(180deg, #EBF3EE 0%, #F4F8F6 100%); min-height: 100vh; }
    .cal-top-header { position: sticky; top: 0; z-index: 16; background: rgba(255,255,255,0.95); backdrop-filter: blur(10px); border-bottom: 1px solid #DFEAE3; padding: 12px 15px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .cal-header-center { flex: 1; text-align: center; min-width: 0; }
    .cal-header-center h2 { font-size: 16.5px; font-weight: 700; color: #0F5132; }
    .cal-header-center span { display: block; font-size: 11.5px; color: #64786D; }
    .cal-today-btn { padding: 6px 13px; border-radius: 999px; border: 1.5px solid #0F5132; background: #E2F1E8; color: #0F5132; font-family: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    .cal-today-btn:hover { background: #0F5132; color: #FFFFFF; }
    .cal-body { padding: 14px 15px; display: flex; flex-direction: column; gap: 13px; }
    .cal-card { background: #FFFFFF; border: 1px solid #DFEAE3; border-radius: 22px; overflow: hidden; box-shadow: 0 10px 26px rgba(15,81,50,0.08); }
    .cal-hero-banner { background: linear-gradient(135deg, #0B3D26 0%, #0F5132 55%, #1A6E46 100%); color: #FFFFFF; padding: 14px 13px 13px; position: relative; overflow: hidden; }
    .cal-month-nav { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .cal-nav-btn { display: inline-flex; align-items: center; gap: 4px; padding: 7px 11px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.13); color: #FFFFFF; font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    .cal-nav-btn:hover { background: rgba(255,255,255,0.24); }
    .cal-month-titles { text-align: center; flex: 1; min-width: 0; }
    .cal-greg-month { font-size: 16.5px; font-weight: 700; color: #FFFFFF; line-height: 1.3; font-family: system-ui, -apple-system, sans-serif; direction: ltr; }
    .cal-hijri-row { display: inline-flex; align-items: center; justify-content: center; gap: 6px; margin-top: 5px; flex-wrap: wrap; }
    .cal-hijri-month { display: inline-block; padding: 2px 10px; border-radius: 999px; background: rgba(212,175,55,0.2); border: 1px solid rgba(240,210,120,0.38); font-size: 11.5px; color: #FDEEB8; font-weight: 600; }
    .cal-moon-edit-btn { display: inline-flex; align-items: center; gap: 3px; padding: 2px 9px; border-radius: 999px; border: 1px solid rgba(240,210,120,0.65); background: rgba(255,255,255,0.16); color: #FFF5D6; font-family: inherit; font-size: 10.5px; font-weight: 700; cursor: pointer; }
    .cal-moon-edit-btn:hover { background: rgba(240,210,120,0.28); }
    .cal-grid-wrap { padding: 12px 11px 13px; }
    .cal-weekdays { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-bottom: 8px; text-align: center; }
    .cal-weekday { font-size: 11.5px; font-weight: 700; color: #5C7266; padding: 5px 0; border-radius: 8px; }
    .cal-weekday.fri { color: #0F5132; background: #E8F5EE; }
    .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
    .cal-cell { position: relative; min-height: 62px; border-radius: 14px; border: 1px solid #EEF3F0; background: #FCFDFC; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; padding: 5px 2px; cursor: pointer; transition: border-color 0.14s ease, background 0.14s ease; }
    .cal-cell:hover { border-color: #9CC7B0; background: #F1F9F4; }
    .cal-cell.empty { border: none; background: transparent; cursor: default; pointer-events: none; }
    .cal-cell.is-friday { background: #F4FBF7; border-color: #E2F0E8; }
    .cal-cell.is-today { border: 1.5px solid #0F5132; background: #E6F5EC; box-shadow: 0 0 0 2px rgba(15,81,50,0.1); }
    .cal-cell.has-event { border-color: #D9BC6C; background: #FFFDF5; }
    .cal-cell.is-selected { background: linear-gradient(145deg, #0F5132 0%, #197A4E 100%) !important; border-color: #0F5132 !important; color: #FFFFFF !important; box-shadow: 0 6px 14px rgba(15,81,50,0.28); }
    .cal-g-num { font-size: 15px; font-weight: 700; color: #162920; line-height: 1.15; font-family: system-ui, -apple-system, sans-serif; direction: ltr; }
    .cal-h-num { font-size: 11px; color: #677C71; line-height: 1.15; white-space: nowrap; max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
    .cal-h-num.new-h-month { color: #9A6B06; background: #FDF3D6; padding: 0 4px; border-radius: 5px; font-weight: 700; font-size: 9px; }
    .cal-cell.is-selected .cal-g-num, .cal-cell.is-selected .cal-h-num { color: #FFFFFF !important; background: transparent !important; }
    .cal-cell-dots { display: inline-flex; align-items: center; justify-content: center; gap: 3px; min-height: 8px; margin-top: 2px; }
    .cal-dot { width: 6px; height: 6px; border-radius: 50%; background: #16A34A; }
    .cal-dot.gold { background: #D99B16; }
    .cal-dot.ev { background: #0D9488; width: 6px; height: 6px; }
    .cal-dot.art { width: 6px; height: 6px; border-radius: 2px; background: #B45309; }
    .cal-cell.is-selected .cal-dot { background: #86EFAC; }
    .cal-cell.is-selected .cal-dot.gold { background: #FDE047; }
    .cal-cell.is-selected .cal-dot.ev { background: #99F6E4; }
    .cal-cell.is-selected .cal-dot.art { background: #FCD34D; }
    .cal-legend { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 10px; margin-top: 11px; padding-top: 9px; border-top: 1px dashed #E4ECE7; font-size: 10.5px; color: #62776C; }
    .cal-legend-item { display: inline-flex; align-items: center; gap: 4px; }
    .cal-legend-dot { width: 7px; height: 7px; border-radius: 50%; background: #16A34A; }
    .cal-legend-dot.gold { background: #D99B16; }
    .cal-legend-dot.ev { background: #0D9488; }
    .cal-legend-dot.art { border-radius: 2px; background: #B45309; }
    .cal-hint-bar { text-align: center; font-size: 11px; color: #5C7266; margin-top: 7px; }

    /* منتخب دن کا خلاصہ کارڈ اور پروگرام پٹی */
    .cal-summary-card { background: #FFFFFF; border: 1px solid #DFEAE3; border-radius: 20px; padding: 15px; box-shadow: 0 8px 22px rgba(15,81,50,0.06); }
    .cal-sum-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; padding-bottom: 10px; margin-bottom: 10px; border-bottom: 1px solid #EDF3EF; }
    .cal-sum-date { font-size: 14.5px; font-weight: 700; color: #0F5132; }
    .cal-sum-hijri { font-size: 13px; color: #667A70; margin-top: 2px; }
    .cal-sum-status-pill { font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: #E2F1E8; color: #0F5132; white-space: nowrap; }
    .cal-sum-status-pill.empty { background: #F2F5F3; color: #6C7E74; }

    .cal-event-box { background: linear-gradient(180deg, #FFFDF5 0%, #FAF4E3 100%); border: 1px solid #E2D1A2; border-right: 4px solid #C59326; border-radius: 14px; padding: 10px 12px; margin-bottom: 11px; display: flex; flex-direction: column; gap: 7px; }
    .cal-event-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
    .cal-event-text { font-size: 13.5px; font-weight: 700; color: #1A2F24; line-height: 1.55; flex: 1; }
    .cal-event-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .cal-ev-mini-btn { padding: 4px 10px; border-radius: 999px; border: 1px solid #D3BC82; background: #FFFFFF; color: #0F5132; font-family: inherit; font-size: 11px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; }
    .cal-ev-mini-btn:hover { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .cal-ev-add-btn { width: 100%; padding: 9px 12px; border-radius: 12px; border: 1.2px dashed #C7B27A; background: #FFFDF8; color: #0F5132; font-family: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; margin-bottom: 11px; text-align: center; }
    .cal-ev-add-btn:hover { background: #FAF3DF; border-style: solid; }

    .cal-chips { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 13px; }
    .cal-chip { font-size: 12px; font-weight: 700; padding: 6px 11px; border-radius: 11px; background: #EDF7F1; border: 1px solid #D3E8DC; color: #0F5132; }
    .cal-chip.empty-note { background: #F6F9F7; border: 1px dashed #D0DDD6; color: #687A70; font-weight: 500; width: 100%; text-align: center; padding: 10px; }
    .cal-sum-actions { display: flex; gap: 8px; }

    /* ہوم اسکرین تاریخ کارڈ پر ہلکی سی یادداشت پٹی */
    .cal-datebar-interactive { cursor: pointer !important; }
    .cal-home-meta-row { position: relative; z-index: 4; width: 100%; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 6px; margin-top: 2px; }
    .cal-home-pill { display: inline-flex; align-items: center; gap: 4px; padding: 2px 10px; border-radius: 999px; background: #FDF3DC; color: #8A5A00; border: 1px solid #E5CE95; font-size: 10.5px; font-weight: 700; cursor: pointer; font-family: inherit; }
    .cal-home-event-strip { position: relative; z-index: 4; width: 100%; margin-top: 3px; padding: 4px 10px; border-radius: 10px; background: rgba(15, 81, 50, 0.06); border: 1px solid rgba(196, 169, 98, 0.45); display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer; }
    .cal-home-event-txt { font-size: 11.5px; font-weight: 600; color: #193829; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; text-align: right; }
    .cal-home-art-tag { font-size: 10px; font-weight: 700; color: #0F5132; background: #E7F5ED; border: 1px solid #C5E2D2; padding: 1px 7px; border-radius: 999px; white-space: nowrap; flex-shrink: 0; }

    /* موڈلز (چاند ترمیم، یادداشت، اور پوری ایپ کا دوہرا کیلنڈر پکر) */
    .cal-modal-overlay { position: fixed; inset: 0; z-index: 120; background: rgba(10, 35, 22, 0.56); backdrop-filter: blur(3px); display: flex; align-items: center; justify-content: center; padding: 16px; }
    .cal-modal-overlay.hidden { display: none !important; }
    .cal-modal-sheet { width: 100%; max-width: 396px; max-height: 90vh; overflow-y: auto; background: #FFFFFF; border-radius: 22px; border: 1px solid #DFEAE3; box-shadow: 0 18px 42px rgba(0,0,0,0.28); padding: 16px; display: flex; flex-direction: column; gap: 11px; }
    .cal-modal-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 9px; border-bottom: 1px solid #EBF1EE; }
    .cal-modal-title { font-size: 15.5px; font-weight: 700; color: #0F5132; }
    .cal-modal-close { width: 30px; height: 30px; border-radius: 9px; border: 1px solid #D5E2DA; background: #F4F8F6; color: #365043; font-size: 16px; font-weight: 700; cursor: pointer; }
    .cal-modal-date-badge { background: #F5FAF7; border: 1px solid #D4E6DC; border-radius: 12px; padding: 8px 11px; text-align: center; font-size: 12.5px; color: #0F5132; font-weight: 700; line-height: 1.6; }
    .cal-field-lbl { display: block; font-size: 12px; font-weight: 700; color: #2D463A; margin-bottom: 5px; }
    .cal-inp, .cal-ta { width: 100%; border: 1.5px solid #C8D9CF; border-radius: 12px; padding: 10px 12px; font-family: inherit; font-size: 13.5px; color: #162920; background: #FFFDFB; outline: none; }
    .cal-inp:focus, .cal-ta:focus { border-color: #0F5132; }
    .cal-ta { min-height: 115px; resize: vertical; line-height: 1.85; }
    .cal-detail-toggle { width: 100%; padding: 9px 12px; border-radius: 12px; border: 1px solid #D7C696; background: #FCF8EC; color: #6B4D0E; font-family: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: space-between; }
    .cal-detail-box { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 13px; background: #F9FBF9; border: 1px solid #DDE8E1; }
    .cal-detail-box.hidden { display: none; }
    .cal-detail-hint { font-size: 11px; color: #5C7266; line-height: 1.55; }
    .cal-moon-btns { display: flex; align-items: center; gap: 8px; }
    .cal-moon-btn { flex: 1; padding: 10px 8px; border-radius: 12px; border: 1.5px solid #C8B581; background: #FFFDF7; color: #0F5132; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; text-align: center; }
    .cal-moon-btn:hover { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .cal-moon-preview { background: linear-gradient(180deg, #FCF9F1 0%, #F5EEDB 100%); border: 1px solid #E0CF9F; border-radius: 14px; padding: 12px; text-align: center; }
    .cal-moon-preview strong { display: block; font-size: 17px; color: #0F5132; margin-bottom: 3px; }
    .cal-moon-preview span { font-size: 11.5px; color: #5B6F64; }
    .cal-moon-reset-link { background: none; border: none; color: #705722; font-family: inherit; font-size: 11.5px; font-weight: 600; cursor: pointer; text-decoration: underline; align-self: center; margin-top: 2px; }
    .cal-modal-foot { display: flex; gap: 8px; margin-top: 2px; }
    .cal-danger-btn { padding: 10px 12px; border-radius: 12px; border: 1px solid #F2BABA; background: #FDECEC; color: #A61C1C; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }

    /* یونیورسل پکر موڈل */
    .cal-picker-sheet { padding: 0; overflow: hidden; }
    .cal-picker-top { display: flex; align-items: center; justify-content: space-between; padding: 10px 13px; background: #F7FAF8; border-bottom: 1px solid #E2ECE6; }
    .cal-picker-cell { min-height: 50px; }

    /* ڈارک موڈ */
    body.dark-theme #calendar-screen { background: #0E1713 !important; color: #E7F0EB !important; }
    body.dark-theme .cal-top-header { background: rgba(20,34,28,0.95) !important; border-color: #253A30 !important; }
    body.dark-theme .cal-card, body.dark-theme .cal-summary-card, body.dark-theme .cal-modal-sheet { background: #16241E !important; border-color: #263C32 !important; color: #E7F0EB !important; }
    body.dark-theme .cal-picker-top { background: #13201A !important; border-color: #253A30 !important; }
    body.dark-theme .cal-cell { background: #1A2B24 !important; border-color: #253A30 !important; }
    body.dark-theme .cal-cell.is-friday { background: #1C3128 !important; border-color: #2B473B !important; }
    body.dark-theme .cal-cell.is-today { background: #1F3D30 !important; border-color: #34B37A !important; }
    body.dark-theme .cal-cell.has-event { background: #262B1E !important; border-color: #8B7332 !important; }
    body.dark-theme .cal-weekday.fri { background: #1E352B !important; color: #6EE7B7 !important; }
    body.dark-theme .cal-g-num, body.dark-theme .cal-event-text { color: #EEF6F2 !important; }
    body.dark-theme .cal-h-num, body.dark-theme .cal-weekday, body.dark-theme .cal-sum-hijri, body.dark-theme .cal-legend, body.dark-theme .cal-hint-bar, body.dark-theme .cal-detail-hint { color: #9EB5A9 !important; }
    body.dark-theme .cal-sum-date, body.dark-theme .cal-modal-title, body.dark-theme .cal-moon-preview strong { color: #62D9A0 !important; }
    body.dark-theme .cal-event-box, body.dark-theme .cal-moon-preview { background: #1F2B23 !important; border-color: #3C4D3B !important; }
    body.dark-theme .cal-home-event-strip { background: rgba(230,201,122,0.12) !important; border-color: rgba(230,201,122,0.32) !important; }
    body.dark-theme .cal-home-event-txt { color: #F2F7F4 !important; }
    body.dark-theme .cal-inp, body.dark-theme .cal-ta, body.dark-theme .cal-detail-box { background: #101C17 !important; border-color: #2D463A !important; color: #EEF6F2 !important; }
    body.dark-theme .cal-today-btn, body.dark-theme .cal-moon-btn, body.dark-theme .cal-chip, body.dark-theme .cal-sum-status-pill, body.dark-theme .cal-ev-mini-btn, body.dark-theme .cal-modal-date-badge, body.dark-theme .cal-modal-close { background: #1F332A !important; border-color: #2E4A3D !important; color: #BFEBD5 !important; }
    body.dark-theme .cal-detail-toggle, body.dark-theme .cal-ev-add-btn { background: #1E2E26 !important; border-color: #425B4B !important; color: #F4DE9E !important; }
  `;
  document.head.appendChild(style);

  const shell = document.querySelector('.app-shell') || document.body;
  ['calendar-screen', 'cal-moon-modal', 'cal-event-modal', 'cal-universal-picker-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const scr = document.createElement('section');
  scr.id = 'calendar-screen';
  scr.className = 'hidden';
  scr.innerHTML = `
    <header class="cal-top-header">
      <button class="back-btn" onclick="CalendarModule.backHome()">&#8594; واپس</button>
      <div class="cal-header-center">
        <h2>کیلنڈر و تاریخ</h2>
        <span>ہجری و عیسوی تاریخ اور یادداشت</span>
      </div>
      <button class="cal-today-btn" onclick="CalendarModule.goToday()">آج</button>
    </header>
    <div id="cal-main-body" class="cal-body"></div>
  `;
  shell.appendChild(scr);

  const moonModal = document.createElement('div');
  moonModal.id = 'cal-moon-modal';
  moonModal.className = 'cal-modal-overlay hidden';
  moonModal.onclick = e => { if (e.target === moonModal) CalendarModule.closeMoonModal(); };
  moonModal.innerHTML = `<div id="cal-moon-modal-box" class="cal-modal-sheet"></div>`;
  document.body.appendChild(moonModal);

  const eventModal = document.createElement('div');
  eventModal.id = 'cal-event-modal';
  eventModal.className = 'cal-modal-overlay hidden';
  eventModal.onclick = e => { if (e.target === eventModal) CalendarModule.closeEventModal(); };
  eventModal.innerHTML = `<div id="cal-event-modal-box" class="cal-modal-sheet"></div>`;
  document.body.appendChild(eventModal);

  const pickerModal = document.createElement('div');
  pickerModal.id = 'cal-universal-picker-modal';
  pickerModal.className = 'cal-modal-overlay hidden';
  pickerModal.onclick = e => { if (e.target === pickerModal) CalendarModule.closePicker(); };
  pickerModal.innerHTML = `<div id="cal-picker-modal-box" class="cal-modal-sheet cal-picker-sheet"></div>`;
  document.body.appendChild(pickerModal);

  const KEY_HIJRI_OFFSET = 'muhasaba_hijri_offset_v1';
  const KEY_HIJRI_CONFIG = 'muhasaba_hijri_config_v1';
  const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const toUrduDigits = v => String(v).replace(/\d/g, d => URDU_DIGITS[Number(d)]);

  const EN_GREG_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const EN_GREG_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const UR_GREG_MONTHS = ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'];
  const AR_GREG_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const EN_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const URDU_WEEKDAYS = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
  const AR_WEEKDAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const URDU_HIJRI_MONTHS = ['محرم الحرام', 'صفر المظفر', 'ربیع الاول', 'ربیع الثانی', 'جمادی الاول', 'جمادی الثانی', 'رجب المرجب', 'شعبان المعظم', 'رمضان المبارک', 'شوال المکرم', 'ذوالقعدہ', 'ذوالحجہ'];
  const URDU_HIJRI_SHORT = ['محرم', 'صفر', 'ربیع ۱', 'ربیع ۲', 'جمادیٰ ۱', 'جمادیٰ ۲', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذوالقعدہ', 'ذوالحجہ'];

  let viewYear = new Date().getFullYear();
  let viewMonth = new Date().getMonth();
  let selectedCalDate = new Date();
  let tempMoonOffset = 0;
  let editingEventDate = null;

  /* یونیورسل کیلنڈر پکر کی حالت */
  let pickerState = {
    open: false,
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    selected: new Date(),
    title: 'تاریخ منتخب کریں',
    onSelect: null
  };

  function getAppLang() {
    const l = localStorage.getItem('muhasaba_app_lang_v1') || 'ur';
    return (l === 'en' || l === 'ar' || l === 'ur') ? l : 'ur';
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function isAdminMode() {
    try {
      const raw = localStorage.getItem('muhasaba_saved_auth_v1');
      const acc = raw ? JSON.parse(raw) : null;
      const phoneDigits = acc && acc.phone ? String(acc.phone).replace(/[^0-9]/g, '') : '';
      const realAdmin = !!(acc && (acc.isAdmin === true || phoneDigits === '0000000000'));
      if (!realAdmin) return false;
      const adminSec = document.getElementById('admin-section');
      if (adminSec) return !adminSec.classList.contains('hidden');
      const badge = document.getElementById('role-badge');
      return !!(badge && /^(ایڈمن|المشرف|Admin)$/i.test(badge.textContent.trim()));
    } catch (e) {
      return false;
    }
  }

  const getHijriOffset = () => {
    const raw = localStorage.getItem(KEY_HIJRI_OFFSET);
    if (raw !== null && raw !== '') {
      const val = parseInt(raw, 10);
      if (!isNaN(val)) return Math.max(-3, Math.min(3, val));
    }
    try {
      const cfgRaw = localStorage.getItem(KEY_HIJRI_CONFIG);
      if (cfgRaw) {
        const cfg = JSON.parse(cfgRaw);
        const cVal = parseInt(cfg && cfg.offset, 10);
        if (!isNaN(cVal)) return Math.max(-3, Math.min(3, cVal));
      }
    } catch (e) {}
    return 0;
  };

  const setHijriOffset = val => {
    const clamped = Math.max(-3, Math.min(3, parseInt(val, 10) || 0));
    localStorage.setItem(KEY_HIJRI_OFFSET, String(clamped));
    localStorage.setItem(KEY_HIJRI_CONFIG, JSON.stringify({
      offset: clamped,
      updatedAt: Date.now()
    }));
  };

  function getHijriParts(gregDate, customOffset) {
    const off = typeof customOffset === 'number' ? customOffset : getHijriOffset();
    const shifted = new Date(gregDate.getFullYear(), gregDate.getMonth(), gregDate.getDate() + off, 12, 0, 0);
    try {
      const parts = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(shifted);
      const day = parseInt((parts.find(p => p.type === 'day') || {}).value, 10);
      const month = parseInt((parts.find(p => p.type === 'month') || {}).value, 10);
      const year = parseInt((parts.find(p => p.type === 'year') || {}).value, 10);
      if (day && month && year) return { day, month, year, monthName: URDU_HIJRI_MONTHS[month - 1] || '', shortMonth: URDU_HIJRI_SHORT[month - 1] || '' };
    } catch (e) {}
    const jd = Math.floor(shifted.getTime() / 86400000) + 2440588;
    let l = jd - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const month = Math.floor((24 * l) / 709);
    const day = l - Math.floor((709 * month) / 24);
    const year = 30 * n + j - 30;
    return { day, month, year, monthName: URDU_HIJRI_MONTHS[month - 1] || '', shortMonth: URDU_HIJRI_SHORT[month - 1] || '' };
  }

  function formatHijriFull(dt, customOffset) {
    const h = getHijriParts(dt, customOffset);
    return toUrduDigits(h.day) + ' ' + h.monthName + ' ' + toUrduDigits(h.year) + 'ھ';
  }

  function formatGregFull(dt) {
    const lang = getAppLang();
    if (lang === 'en') {
      return EN_WEEKDAYS[dt.getDay()] + ', ' + dt.getDate() + ' ' + EN_GREG_MONTHS[dt.getMonth()] + ' ' + dt.getFullYear();
    }
    if (lang === 'ar') {
      return AR_WEEKDAYS[dt.getDay()] + '، ' + toUrduDigits(dt.getDate()) + ' ' + AR_GREG_MONTHS[dt.getMonth()] + ' ' + toUrduDigits(dt.getFullYear()) + 'م';
    }
    return URDU_WEEKDAYS[dt.getDay()] + '، ' + toUrduDigits(dt.getDate()) + ' ' + UR_GREG_MONTHS[dt.getMonth()] + ' ' + toUrduDigits(dt.getFullYear()) + 'ء';
  }

  function formatGregShort(dt) {
    const lang = getAppLang();
    if (lang === 'en') {
      return dt.getDate() + ' ' + EN_GREG_SHORT[dt.getMonth()] + ' ' + dt.getFullYear();
    }
    return toUrduDigits(dt.getDate()) + ' ' + UR_GREG_MONTHS[dt.getMonth()] + ' ' + toUrduDigits(dt.getFullYear()) + 'ء';
  }

  function toIsoDate(dt) {
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  }

  function parseIsoDate(str) {
    const m = String(str || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
  }

  function getActiveDate() {
    try { if (typeof selectedDate !== 'undefined' && selectedDate instanceof Date) return new Date(selectedDate.getTime()); } catch (e) {}
    return new Date();
  }

  function setGlobalSelectedDate(dt) {
    const target = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate(), 12, 0, 0);
    try {
      if (typeof selectedDate !== 'undefined' && selectedDate instanceof Date) selectedDate.setTime(target.getTime());
      else window.selectedDate = target;
    } catch (e) { window.selectedDate = target; }
  }

  const isSameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const dateKeySuffix = dt => dt.getFullYear() + '_' + String(dt.getMonth() + 1).padStart(2, '0') + '_' + String(dt.getDate()).padStart(2, '0');

  function getCurrentUserId() {
    const b = document.getElementById('role-badge');
    if (b && b.textContent.trim() === 'ایڈمن') return 'admin_0000';
    const nameEl = document.getElementById('welcome-user-name');
    return 'user_' + (nameEl ? nameEl.textContent.trim() : 'user').replace(/\s+/g, '_');
  }

  /* ========= تاریخ وار مختصر یادداشت / پروگرام اسٹوریج ========= */
  function getEventsStoreKey() {
    return 'muhasaba_cal_events_v1_' + getCurrentUserId();
  }

  function readAllEvents() {
    try {
      const raw = localStorage.getItem(getEventsStoreKey());
      const obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) { return {}; }
  }

  function writeAllEvents(map) {
    localStorage.setItem(getEventsStoreKey(), JSON.stringify(map || {}));
  }

  function getEventForDate(dt) {
    const map = readAllEvents();
    const ev = map[dateKeySuffix(dt)];
    if (!ev) return null;
    const hasShort = !!(ev.shortText && ev.shortText.trim());
    let hasNote = false;
    if (ev.noteId && window.NotesModule && typeof window.NotesModule.getNoteById === 'function') {
      hasNote = !!window.NotesModule.getNoteById(ev.noteId);
    } else if (ev.noteId) {
      hasNote = true;
    }
    if (!hasShort && !hasNote) return null;
    return { shortText: (ev.shortText || '').trim(), noteId: hasNote ? ev.noteId : '' };
  }

  function getDayRecordStats(dt) {
    const suffix = dateKeySuffix(dt);
    let fardCount = 0, fardAnyMarked = false, witrDone = false, naflCount = 0, paras = 0, surahCount = 0, tasbeehTotal = 0, azkarDone = 0;
    try {
      const raw = localStorage.getItem('muhasaba_v3_day_' + suffix) || localStorage.getItem('muhasaba_v2_day_' + suffix);
      if (raw) {
        const d = JSON.parse(raw);
        if (d.fard) Object.values(d.fard).forEach(e => {
          if (e && e.status) { fardAnyMarked = true; if (['jamaat', 'infiradi', 'munfarid', 'qaza_ada'].includes(e.status)) fardCount++; }
          if (e && (e.takbeer || e.sunnah)) fardAnyMarked = true;
        });
        witrDone = !!d.witrDone;
        if (d.nafl) naflCount = Object.values(d.nafl).filter(Boolean).length;
        if (d.quran) { paras = Number(d.quran.paras) || 0; if (d.quran.surahs) surahCount = Object.values(d.quran.surahs).filter(Boolean).length; }
        if (d.tasbeeh) tasbeehTotal = (parseInt(d.tasbeeh.kalima, 10) || 0) + (parseInt(d.tasbeeh.durood, 10) || 0) + (parseInt(d.tasbeeh.istighfar, 10) || 0);
      }
    } catch (e) {}
    try {
      const zRaw = localStorage.getItem('muhasaba_azkar_prog_' + getCurrentUserId() + '_' + suffix);
      if (zRaw) {
        const z = JSON.parse(zRaw);
        if (z.doneCats) azkarDone = Object.values(z.doneCats).filter(Boolean).length;
        if (!azkarDone && z.counts && Object.values(z.counts).some(v => v > 0)) azkarDone = 1;
      }
    } catch (e) {}
    const hasEntry = fardAnyMarked || witrDone || naflCount > 0 || paras > 0 || surahCount > 0 || tasbeehTotal > 0 || azkarDone > 0;
    return { hasEntry, isFullDay: fardCount >= 5, fardCount, witrDone, naflCount, paras, surahCount, tasbeehTotal, azkarDone };
  }

  /* ========= ہوم اسکرین تاریخ کارڈ اور ہلکی سی یادداشت پٹی ========= */
  function syncHomeDateBar() {
    const dt = getActiveDate();
    const isToday = isSameDay(dt, new Date());
    const hijriText = formatHijriFull(dt);
    const gregText = formatGregFull(dt);
    const hijriEl = document.getElementById('hijri-date-box');

    if (hijriEl) {
      hijriEl.textContent = hijriText;
      const dateBar = hijriEl.closest('.date-card, .date-bar, .date-strip') || hijriEl.parentElement;
      if (dateBar) {
        dateBar.classList.add('cal-datebar-interactive');
        if (!dateBar.dataset.calBound) {
          dateBar.dataset.calBound = '1';
          dateBar.addEventListener('click', e => {
            if (
              e.target.closest('#date-prev-btn') ||
              e.target.closest('#date-next-btn') ||
              e.target.closest('#cal-return-today-pill') ||
              e.target.closest('#cal-home-event-strip')
            ) return;
            CalendarModule.open();
          });
        }

        const gregEl = document.getElementById('gregorian-date-box') || dateBar.querySelector('[data-cal-greg="1"]');
        if (gregEl) {
          gregEl.dataset.calGreg = '1';
          gregEl.textContent = gregText;
        }

        /* اگر آج کے بجائے کوئی اور تاریخ لگی ہو تو چھوٹا واپسی بٹن */
        let metaRow = document.getElementById('cal-home-meta-row');
        if (!isToday) {
          if (!metaRow) {
            metaRow = document.createElement('div');
            metaRow.id = 'cal-home-meta-row';
            metaRow.className = 'cal-home-meta-row';
            dateBar.appendChild(metaRow);
          }
          metaRow.innerHTML = `<button type="button" id="cal-return-today-pill" class="cal-home-pill" onclick="event.stopPropagation(); CalendarModule.goToday(true)">↺ آج پر واپس جائیں</button>`;
        } else if (metaRow) {
          metaRow.remove();
        }

        /* اگر آج/منتخب تاریخ پر کوئی مختصر یادداشت متعین ہو تو ہلکے انداز میں دکھانا */
        const ev = getEventForDate(dt);
        let evStrip = document.getElementById('cal-home-event-strip');
        if (ev) {
          if (!evStrip) {
            evStrip = document.createElement('div');
            evStrip.id = 'cal-home-event-strip';
            evStrip.className = 'cal-home-event-strip';
            dateBar.appendChild(evStrip);
          }
          const displayTxt = ev.shortText || 'اس تاریخ کا تفصیلی مضمون محفوظ ہے';
          evStrip.innerHTML = `
            <span class="cal-home-event-txt">📌 ${esc(displayTxt)}</span>
            ${ev.noteId ? `<span class="cal-home-art-tag">📝 تفصیل</span>` : ''}
          `;
          evStrip.onclick = e => {
            e.stopPropagation();
            if (ev.noteId && window.NotesModule && typeof window.NotesModule.openReader === 'function') {
              window.NotesModule.openReader(ev.noteId, false);
            } else {
              CalendarModule.open();
              setTimeout(() => CalendarModule.openEventModal(dt.getFullYear(), dt.getMonth(), dt.getDate()), 40);
            }
          };
        } else if (evStrip) {
          evStrip.remove();
        }

        const oldPill = document.getElementById('cal-return-today-pill');
        if (oldPill && oldPill.parentElement === dateBar) oldPill.remove();
      }
    }

    const pSub = document.getElementById('prayers-date-sub') || document.getElementById('inner-date-subtitle');
    if (pSub) pSub.textContent = hijriText + ' • ' + gregText;
    if (typeof window.updateHomeSummary === 'function') window.updateHomeSummary();
  }

  /* ========= کیلنڈر گرڈ کا مشترکہ رینڈر ========= */
  function buildHijriMonthSpan(y, m) {
    const firstDay = new Date(y, m, 1, 12, 0, 0);
    const lastDay = new Date(y, m + 1, 0, 12, 0, 0);
    const hFirst = getHijriParts(firstDay);
    const hLast = getHijriParts(lastDay);
    return hFirst.month === hLast.month
      ? (hFirst.monthName + ' ' + toUrduDigits(hFirst.year) + 'ھ')
      : (hFirst.shortMonth + ' / ' + hLast.shortMonth + ' ' + toUrduDigits(hLast.year) + 'ھ');
  }

  function renderCalendar() {
    const today = new Date();
    const firstDay = new Date(viewYear, viewMonth, 1, 12, 0, 0);
    const lastDay = new Date(viewYear, viewMonth + 1, 0, 12, 0, 0);
    const hijriMonthSpan = buildHijriMonthSpan(viewYear, viewMonth);

    let cellsHtml = '';
    for (let i = 0; i < firstDay.getDay(); i++) cellsHtml += `<div class="cal-cell empty"></div>`;
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const cellDate = new Date(viewYear, viewMonth, d, 12, 0, 0);
      const h = getHijriParts(cellDate);
      const stats = getDayRecordStats(cellDate);
      const ev = getEventForDate(cellDate);
      const isNewH = h.day === 1;
      const hLabel = isNewH ? (toUrduDigits(1) + ' ' + h.shortMonth) : toUrduDigits(h.day);

      let dotsHtml = '';
      if (stats.hasEntry) dotsHtml += `<span class="cal-dot ${stats.isFullDay ? 'gold' : ''}"></span>`;
      if (ev && ev.shortText) dotsHtml += `<span class="cal-dot ev" title="${esc(ev.shortText)}"></span>`;
      if (ev && ev.noteId) dotsHtml += `<span class="cal-dot art" title="تفصیلی مضمون محفوظ ہے"></span>`;

      cellsHtml += `
        <div class="cal-cell ${cellDate.getDay() === 5 ? 'is-friday' : ''} ${isSameDay(cellDate, today) ? 'is-today' : ''} ${ev ? 'has-event' : ''} ${isSameDay(cellDate, selectedCalDate) ? 'is-selected' : ''}"
             onclick="CalendarModule.handleCellTap(${viewYear}, ${viewMonth}, ${d})"
             ondblclick="CalendarModule.openEventModal(${viewYear}, ${viewMonth}, ${d})">
          <span class="cal-g-num">${d}</span>
          <span class="cal-h-num ${isNewH ? 'new-h-month' : ''}">${hLabel}</span>
          <span class="cal-cell-dots">${dotsHtml}</span>
        </div>`;
    }

    const selStats = getDayRecordStats(selectedCalDate);
    const selEv = getEventForDate(selectedCalDate);
    const sy = selectedCalDate.getFullYear(), sm = selectedCalDate.getMonth(), sd = selectedCalDate.getDate();

    const chips = [];
    if (selStats.fardCount > 0 || selStats.hasEntry) chips.push('🕌 نمازیں: ' + toUrduDigits(selStats.fardCount) + ' / ۵');
    if (selStats.witrDone) chips.push('✨ وتر: ادا');
    if (selStats.naflCount > 0) chips.push('🌙 نوافل: ' + toUrduDigits(selStats.naflCount));
    if (selStats.paras > 0) chips.push('📖 تلاوت: ' + (selStats.paras === 0.5 ? 'نصف پارہ' : toUrduDigits(selStats.paras) + ' پارے'));
    if (selStats.tasbeehTotal > 0) chips.push('📿 تسبیحات: ' + toUrduDigits(selStats.tasbeehTotal));
    if (selStats.azkarDone > 0) chips.push('🤲 وظائف: ' + toUrduDigits(selStats.azkarDone) + ' مکمل');

    const chipsHtml = chips.length
      ? chips.map(c => `<span class="cal-chip">${c}</span>`).join('')
      : `<div class="cal-chip empty-note">اس تاریخ میں ابھی کوئی اندراج محفوظ نہیں ہے۔</div>`;

    const eventSectionHtml = selEv ? `
      <div class="cal-event-box">
        <div class="cal-event-top">
          <div class="cal-event-text">📌 ${esc(selEv.shortText || 'تفصیلی مضمون محفوظ ہے')}</div>
        </div>
        <div class="cal-event-actions">
          <button type="button" class="cal-ev-mini-btn" onclick="CalendarModule.openEventModal(${sy}, ${sm}, ${sd})">✎ ترمیم کریں</button>
          ${selEv.noteId ? `<button type="button" class="cal-ev-mini-btn" onclick="CalendarModule.openLinkedNote('${esc(selEv.noteId)}')">📝 تفصیلی مضمون پڑھیں</button>` : ''}
        </div>
      </div>
    ` : `
      <button type="button" class="cal-ev-add-btn" onclick="CalendarModule.openEventModal(${sy}, ${sm}, ${sd})">+ اس تاریخ کا مختصر پروگرام یا تفصیلی یادداشت لکھیں</button>
    `;

    document.getElementById('cal-main-body').innerHTML = `
      <div class="cal-card">
        <div class="cal-hero-banner">
          <div class="cal-month-nav">
            <button class="cal-nav-btn" onclick="CalendarModule.changeMonth(-1)">&#8594; پچھلا</button>
            <div class="cal-month-titles">
              <div class="cal-greg-month">${EN_GREG_MONTHS[viewMonth]} ${viewYear}</div>
              <div class="cal-hijri-row">
                <span class="cal-hijri-month">${hijriMonthSpan}</span>
                ${isAdminMode() ? `<button type="button" class="cal-moon-edit-btn" onclick="CalendarModule.openMoonModal()" title="چاند کے مطابق ہجری تاریخ کی ترمیم (صرف ایڈمن)">✎ ترمیم</button>` : ''}
              </div>
            </div>
            <button class="cal-nav-btn" onclick="CalendarModule.changeMonth(1)">اگلا &#8592;</button>
          </div>
        </div>
        <div class="cal-grid-wrap">
          <div class="cal-weekdays">${URDU_WEEKDAYS.map((w, i) => `<div class="cal-weekday ${i === 5 ? 'fri' : ''}">${w}</div>`).join('')}</div>
          <div class="cal-grid">${cellsHtml}</div>
          <div class="cal-legend">
            <span class="cal-legend-item"><span class="cal-legend-dot gold"></span> ۵ نمازیں</span>
            <span class="cal-legend-item"><span class="cal-legend-dot"></span> اندراج</span>
            <span class="cal-legend-item"><span class="cal-legend-dot ev"></span> مختصر پروگرام</span>
            <span class="cal-legend-item"><span class="cal-legend-dot art"></span> تفصیلی مضمون</span>
          </div>
          <div class="cal-hint-bar">کسی تاریخ پر یادداشت لکھنے کے لیے اسے دو بار کلک کریں</div>
        </div>
      </div>

      <div class="cal-summary-card">
        <div class="cal-sum-head">
          <div>
            <div class="cal-sum-date">${formatGregFull(selectedCalDate)}</div>
            <div class="cal-sum-hijri">${formatHijriFull(selectedCalDate)}</div>
          </div>
          <span class="cal-sum-status-pill ${selStats.hasEntry ? '' : 'empty'}">${selStats.isFullDay ? '★ مکمل دن' : (selStats.hasEntry ? '✓ اندراج موجود' : 'اندراج باقی')}</span>
        </div>
        ${eventSectionHtml}
        <div class="cal-chips">${chipsHtml}</div>
        <div class="cal-sum-actions">
          <button class="btn-primary" style="flex:1.25;" onclick="CalendarModule.openSelectedDayPage()">اس دن کا صفحہ کھولیں</button>
          <button class="btn-outline" style="flex:0.85;" onclick="CalendarModule.applyDateToHome()">ہوم پر لگائیں</button>
        </div>
      </div>
    `;
  }

  /* ========= چاند کی ترمیم کا موڈل ========= */
  function renderMoonModal() {
    const today = new Date();
    const previewDate = formatHijriFull(today, tempMoonOffset);
    const statusLabel = tempMoonOffset === 0
      ? 'حسابی ترتیب'
      : (tempMoonOffset > 0 ? toUrduDigits(tempMoonOffset) + ' دن آگے' : toUrduDigits(Math.abs(tempMoonOffset)) + ' دن پیچھے');

    document.getElementById('cal-moon-modal-box').innerHTML = `
      <div class="cal-modal-head">
        <span class="cal-modal-title">🌙 ہجری تاریخ کی ترمیم</span>
        <button type="button" class="cal-modal-close" onclick="CalendarModule.closeMoonModal()">&times;</button>
      </div>
      <div class="cal-moon-preview">
        <strong>${previewDate}</strong>
        <span>آج کی تاریخ (${statusLabel}) — ایک بار محفوظ کرنے کے بعد یہ مستقل فکس ہو جائے گی، روزانہ خود بخود آگے بڑھے گی اور تمام صارفین کے فون میں اپ ڈیٹ ہو جائے گی۔</span>
      </div>
      <div class="cal-moon-btns">
        <button type="button" class="cal-moon-btn" onclick="CalendarModule.previewMoonAdjust(-1)">−۱ دن (پیچھے)</button>
        <button type="button" class="cal-moon-btn" onclick="CalendarModule.previewMoonAdjust(1)">+۱ دن (آگے)</button>
      </div>
      <div class="cal-modal-foot">
        <button type="button" class="btn-primary" style="flex:1;" onclick="CalendarModule.saveMoonAdjust()">محفوظ کریں</button>
        <button type="button" class="btn-outline" style="flex:0.75;" onclick="CalendarModule.closeMoonModal()">منسوخ</button>
      </div>
      ${tempMoonOffset !== 0 ? `<button type="button" class="cal-moon-reset-link" onclick="CalendarModule.resetMoonAdjust()">حسابی ترتیب بحال کریں</button>` : ''}
    `;
  }

  /* ========= تاریخ پر مختصر یادداشت + تفصیلی مضمون کا موڈل ========= */
  function renderEventModal() {
    if (!editingEventDate) return;
    const ev = getEventForDate(editingEventDate);
    let existingNote = null;
    if (ev && ev.noteId && window.NotesModule && typeof window.NotesModule.getNoteById === 'function') {
      existingNote = window.NotesModule.getNoteById(ev.noteId);
    }
    const showDetailInitially = !!(existingNote && existingNote.body);

    document.getElementById('cal-event-modal-box').innerHTML = `
      <div class="cal-modal-head">
        <span class="cal-modal-title">📌 تاریخ کی یادداشت و پروگرام</span>
        <button type="button" class="cal-modal-close" onclick="CalendarModule.closeEventModal()">&times;</button>
      </div>
      <div class="cal-modal-date-badge">
        ${formatHijriFull(editingEventDate)}<br>
        <span style="font-size:11.5px; font-weight:600; opacity:0.85;">${formatGregFull(editingEventDate)}</span>
      </div>
      <div>
        <label class="cal-field-lbl" for="cal-ev-short-inp">مختصر پروگرام / یادداشت (کیلنڈر اور ہوم اسکرین پر دکھے گی)</label>
        <input id="cal-ev-short-inp" class="cal-inp" type="text" maxlength="90"
               placeholder="مثلاً: سفر پر جانا ہے، اہم ملاقات، یا ضروری کام..."
               value="${esc(ev ? ev.shortText : '')}" />
      </div>
      <button type="button" class="cal-detail-toggle" onclick="CalendarModule.toggleDetailedArea()">
        <span>📝 کیا اس تاریخ کا تفصیلی مضمون بھی لکھنا چاہتے ہیں؟</span>
        <span id="cal-detail-arrow">${showDetailInitially ? '▲' : '▼'}</span>
      </button>
      <div id="cal-detail-box" class="cal-detail-box ${showDetailInitially ? '' : 'hidden'}">
        <input id="cal-ev-art-title" class="cal-inp" type="text" placeholder="مضمون کا عنوان (خالی چھوڑیں تو اوپر والا نام لگے گا)" value="${esc(existingNote ? existingNote.title : '')}" />
        <textarea id="cal-ev-art-body" class="cal-ta" placeholder="مکمل تفصیلی مضمون یہاں لکھیں...">${esc(existingNote ? existingNote.body : '')}</textarea>
        <div class="cal-detail-hint">یہ تفصیلی مضمون کیلنڈر پر جگہ نہیں گھیرے گا، بلکہ صرف ہلکے نشان کے ساتھ آپ کے <strong>«میری یادداشت»</strong> صفحے میں اس تاریخ کے ساتھ محفوظ ہو جائے گا۔</div>
      </div>
      <div class="cal-modal-foot">
        <button type="button" class="btn-primary" style="flex:1;" onclick="CalendarModule.saveEventModal()">محفوظ کریں</button>
        ${ev ? `<button type="button" class="cal-danger-btn" onclick="CalendarModule.deleteEventModal()">حذف</button>` : ''}
        <button type="button" class="btn-outline" style="flex:0.65;" onclick="CalendarModule.closeEventModal()">بند</button>
      </div>
    `;
    setTimeout(() => {
      const inp = document.getElementById('cal-ev-short-inp');
      if (inp) inp.focus();
    }, 50);
  }

  /* ========= پوری ایپ کے لیے یونیورسل دوہرا (ہجری + عیسوی) کیلنڈر پکر ========= */
  function renderUniversalPicker() {
    const today = new Date();
    const y = pickerState.year, m = pickerState.month;
    const firstDay = new Date(y, m, 1, 12, 0, 0);
    const lastDay = new Date(y, m + 1, 0, 12, 0, 0);
    const hijriMonthSpan = buildHijriMonthSpan(y, m);

    let cellsHtml = '';
    for (let i = 0; i < firstDay.getDay(); i++) cellsHtml += `<div class="cal-cell cal-picker-cell empty"></div>`;
    for (let d = 1; d <= lastDay.getDate(); d++) {
      const cellDate = new Date(y, m, d, 12, 0, 0);
      const h = getHijriParts(cellDate);
      const isNewH = h.day === 1;
      const hLabel = isNewH ? (toUrduDigits(1) + ' ' + h.shortMonth) : toUrduDigits(h.day);
      cellsHtml += `
        <div class="cal-cell cal-picker-cell ${cellDate.getDay() === 5 ? 'is-friday' : ''} ${isSameDay(cellDate, today) ? 'is-today' : ''} ${isSameDay(cellDate, pickerState.selected) ? 'is-selected' : ''}"
             onclick="CalendarModule.pickerSelectDate(${y}, ${m}, ${d})">
          <span class="cal-g-num">${d}</span>
          <span class="cal-h-num ${isNewH ? 'new-h-month' : ''}">${hLabel}</span>
        </div>`;
    }

    document.getElementById('cal-picker-modal-box').innerHTML = `
      <div class="cal-picker-top">
        <span style="font-size:13.5px; font-weight:700; color:#0F5132;">📅 ${esc(pickerState.title || 'تاریخ منتخب کریں')}</span>
        <div style="display:flex; align-items:center; gap:6px;">
          <button type="button" class="cal-today-btn" style="padding:3px 10px; font-size:11.5px;" onclick="CalendarModule.pickerGoToday()">آج</button>
          <button type="button" class="cal-modal-close" onclick="CalendarModule.closePicker()">&times;</button>
        </div>
      </div>
      <div class="cal-hero-banner" style="padding:12px;">
        <div class="cal-month-nav">
          <button type="button" class="cal-nav-btn" onclick="CalendarModule.pickerChangeMonth(-1)">&#8594; پچھلا</button>
          <div class="cal-month-titles">
            <div class="cal-greg-month" style="font-size:15.5px;">${EN_GREG_MONTHS[m]} ${y}</div>
            <div class="cal-hijri-row">
              <span class="cal-hijri-month">${hijriMonthSpan}</span>
              ${isAdminMode() ? `<button type="button" class="cal-moon-edit-btn" onclick="CalendarModule.openMoonModal()">✎ ترمیم</button>` : ''}
            </div>
          </div>
          <button type="button" class="cal-nav-btn" onclick="CalendarModule.pickerChangeMonth(1)">اگلا &#8592;</button>
        </div>
      </div>
      <div class="cal-grid-wrap" style="padding:10px;">
        <div class="cal-weekdays">${URDU_WEEKDAYS.map((w, i) => `<div class="cal-weekday ${i === 5 ? 'fri' : ''}">${w}</div>`).join('')}</div>
        <div class="cal-grid" style="gap:5px;">${cellsHtml}</div>
      </div>
    `;
  }

  const notify = msg => { if (typeof showToast === 'function') showToast(msg); };

  function hideOtherScreens() {
    document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
      if (!el.id || el.id === 'calendar-screen' || el.id === 'lock-screen') return;
      el.classList.add('hidden');
    });
  }

  window.CalendarModule = {
    open() {
      const cur = getActiveDate();
      selectedCalDate = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate(), 12, 0, 0);
      viewYear = selectedCalDate.getFullYear();
      viewMonth = selectedCalDate.getMonth();
      hideOtherScreens();
      document.getElementById('calendar-screen').classList.remove('hidden');
      renderCalendar();
      window.scrollTo(0, 0);
    },
    backHome() {
      this.hide();
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
      syncHomeDateBar();
    },
    hide() {
      const s = document.getElementById('calendar-screen');
      if (s) s.classList.add('hidden');
    },
    changeMonth(delta) {
      let m = viewMonth + delta, y = viewYear;
      if (m < 0) { m = 11; y--; }
      if (m > 11) { m = 0; y++; }
      viewYear = y; viewMonth = m;
      renderCalendar();
    },
    selectDate(y, m, d) {
      selectedCalDate = new Date(y, m, d, 12, 0, 0);
      renderCalendar();
    },
    /* پہلی کلک پر تاریخ منتخب، دوبارہ کلک پر یادداشت کا خانہ کھولنا */
    handleCellTap(y, m, d) {
      const tapped = new Date(y, m, d, 12, 0, 0);
      if (isSameDay(tapped, selectedCalDate)) {
        this.openEventModal(y, m, d);
      } else {
        selectedCalDate = tapped;
        renderCalendar();
      }
    },
    goToday(stayOnHome) {
      const now = new Date();
      selectedCalDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
      viewYear = selectedCalDate.getFullYear();
      viewMonth = selectedCalDate.getMonth();
      setGlobalSelectedDate(selectedCalDate);
      syncHomeDateBar();
      if (!stayOnHome) renderCalendar();
      notify('آج کی تاریخ منتخب ہو گئی۔');
    },
    /* اوپری ترمیم بٹن سے چاند کی تاریخ سیٹ کرنا (صرف ایڈمن کے لیے) */
    openMoonModal() {
      if (!isAdminMode()) {
        notify('ہجری تاریخ میں ترمیم کا اختیار صرف ایڈمن کے پاس ہے۔');
        return;
      }
      tempMoonOffset = getHijriOffset();
      renderMoonModal();
      document.getElementById('cal-moon-modal').classList.remove('hidden');
    },
    closeMoonModal() {
      document.getElementById('cal-moon-modal').classList.add('hidden');
    },
    previewMoonAdjust(delta) {
      if (!isAdminMode()) return;
      tempMoonOffset = Math.max(-3, Math.min(3, tempMoonOffset + delta));
      renderMoonModal();
    },
    resetMoonAdjust() {
      if (!isAdminMode()) return;
      tempMoonOffset = 0;
      renderMoonModal();
    },
    saveMoonAdjust() {
      if (!isAdminMode()) {
        notify('ہجری تاریخ میں ترمیم کا اختیار صرف ایڈمن کے پاس ہے۔');
        return;
      }
      setHijriOffset(tempMoonOffset);
      this.closeMoonModal();
      syncHomeDateBar();
      this.refreshIfOpen();
      notify('ہجری تاریخ مستقل فکس ہو گئی اور تمام صارفین کے فون میں اپ ڈیٹ ہو جائے گی۔');
    },
    adjustHijri(delta) {
      if (!isAdminMode()) return;
      setHijriOffset(getHijriOffset() + delta);
      this.refreshIfOpen();
      syncHomeDateBar();
      notify('ہجری تاریخ محفوظ ہو گئی اور سب کے فون میں اپ ڈیٹ ہو جائے گی۔');
    },
    resetHijri() {
      if (!isAdminMode()) return;
      setHijriOffset(0);
      this.refreshIfOpen();
      syncHomeDateBar();
      notify('ہجری تاریخ اصل حساب پر بحال ہو گئی۔');
    },
    refreshIfOpen() {
      const calScr = document.getElementById('calendar-screen');
      if (calScr && !calScr.classList.contains('hidden')) renderCalendar();
      if (pickerState.open) renderUniversalPicker();
    },
    /* تاریخ کی یادداشت اور تفصیلی مضمون موڈل */
    openEventModal(y, m, d) {
      editingEventDate = new Date(y, m, d, 12, 0, 0);
      selectedCalDate = new Date(y, m, d, 12, 0, 0);
      renderCalendar();
      renderEventModal();
      document.getElementById('cal-event-modal').classList.remove('hidden');
    },
    closeEventModal() {
      document.getElementById('cal-event-modal').classList.add('hidden');
    },
    toggleDetailedArea() {
      const box = document.getElementById('cal-detail-box');
      const arr = document.getElementById('cal-detail-arrow');
      if (!box) return;
      const opening = box.classList.contains('hidden');
      box.classList.toggle('hidden', !opening);
      if (arr) arr.textContent = opening ? '▲' : '▼';
      if (opening) {
        const ta = document.getElementById('cal-ev-art-body');
        if (ta) setTimeout(() => ta.focus(), 40);
      }
    },
    saveEventModal() {
      if (!editingEventDate) return;
      const shortInp = document.getElementById('cal-ev-short-inp');
      const artTitleInp = document.getElementById('cal-ev-art-title');
      const artBodyInp = document.getElementById('cal-ev-art-body');

      const shortText = shortInp ? shortInp.value.trim() : '';
      const artTitle = artTitleInp ? artTitleInp.value.trim() : '';
      const artBody = artBodyInp ? artBodyInp.value.trim() : '';

      const key = dateKeySuffix(editingEventDate);
      const map = readAllEvents();
      const prev = map[key] || {};
      let noteId = prev.noteId || '';

      if (artBody) {
        const stamp = formatHijriFull(editingEventDate) + ' • ' + formatGregShort(editingEventDate);
        if (window.NotesModule && typeof window.NotesModule.saveFromCalendar === 'function') {
          noteId = window.NotesModule.saveFromCalendar({
            noteId,
            dateKey: key,
            dateStr: stamp,
            title: artTitle || shortText || ('یادداشت — ' + formatHijriFull(editingEventDate)),
            body: artBody
          });
        }
      }

      if (!shortText && !noteId) {
        delete map[key];
      } else {
        map[key] = { shortText, noteId, updatedAt: Date.now() };
      }
      writeAllEvents(map);

      this.closeEventModal();
      renderCalendar();
      syncHomeDateBar();
      notify(artBody ? 'پروگرام اور تفصیلی مضمون محفوظ ہو گئے۔' : 'تاریخ کی یادداشت محفوظ ہو گئی۔');
    },
    deleteEventModal() {
      if (!editingEventDate) return;
      const key = dateKeySuffix(editingEventDate);
      const map = readAllEvents();
      const prev = map[key];
      if (prev && prev.noteId && window.NotesModule && typeof window.NotesModule.deleteNoteSilent === 'function') {
        if (confirm('کیا اس تاریخ سے منسلک تفصیلی مضمون بھی یادداشت صفحے سے حذف کر دیں؟')) {
          window.NotesModule.deleteNoteSilent(prev.noteId);
        }
      }
      delete map[key];
      writeAllEvents(map);
      this.closeEventModal();
      renderCalendar();
      syncHomeDateBar();
      notify('اس تاریخ کی یادداشت حذف کر دی گئی۔');
    },
    openLinkedNote(noteId) {
      if (window.NotesModule && typeof window.NotesModule.openReader === 'function') {
        this.hide();
        window.NotesModule.openReader(noteId, true);
      }
    },
    /* پوری ایپ کا مشترکہ دوہرا کیلنڈر پکر */
    openPicker(opts) {
      const base = (opts && opts.initialDate instanceof Date && !isNaN(opts.initialDate))
        ? opts.initialDate
        : getActiveDate();
      pickerState = {
        open: true,
        year: base.getFullYear(),
        month: base.getMonth(),
        selected: new Date(base.getFullYear(), base.getMonth(), base.getDate(), 12, 0, 0),
        title: (opts && opts.title) ? opts.title : 'تاریخ منتخب کریں',
        onSelect: (opts && typeof opts.onSelect === 'function') ? opts.onSelect : null
      };
      renderUniversalPicker();
      document.getElementById('cal-universal-picker-modal').classList.remove('hidden');
    },
    closePicker() {
      pickerState.open = false;
      document.getElementById('cal-universal-picker-modal').classList.add('hidden');
    },
    pickerChangeMonth(delta) {
      let m = pickerState.month + delta, y = pickerState.year;
      if (m < 0) { m = 11; y--; }
      if (m > 11) { m = 0; y++; }
      pickerState.year = y; pickerState.month = m;
      renderUniversalPicker();
    },
    pickerGoToday() {
      const now = new Date();
      this.pickerSelectDate(now.getFullYear(), now.getMonth(), now.getDate());
    },
    pickerSelectDate(y, m, d) {
      const dt = new Date(y, m, d, 12, 0, 0);
      const cb = pickerState.onSelect;
      this.closePicker();
      if (cb) cb(dt, toIsoDate(dt), formatHijriFull(dt), formatGregFull(dt));
    },
    applyDateToHome() {
      setGlobalSelectedDate(selectedCalDate);
      this.backHome();
      notify('منتخب تاریخ ہوم اسکرین پر لگ گئی۔');
    },
    openSelectedDayPage() {
      setGlobalSelectedDate(selectedCalDate);
      syncHomeDateBar();
      this.hide();
      const home = document.getElementById('home-screen');
      if (home) home.classList.add('hidden');
      if (typeof window.openPrayersScreen === 'function') window.openPrayersScreen();
      else if (typeof window.openPrayers === 'function') window.openPrayers();
      else {
        const pScr = document.getElementById('prayers-screen');
        if (pScr) pScr.classList.remove('hidden');
        if (typeof window.renderPrayerPanels === 'function') window.renderPrayerPanels();
      }
      window.scrollTo(0, 0);
    },
    formatHijriFull,
    formatGregFull,
    formatGregShort,
    getHijriParts,
    getHijriOffset,
    syncHomeDateBar
  };

  /* ایپ میں کہیں بھی موجود سادہ انگریزی date input پر کلک کرنے پر یہی دوہرا کیلنڈر کھولنا */
  function interceptNativeDateInput(e) {
    const inp = e.target && e.target.closest ? e.target.closest('input[type="date"]') : null;
    if (!inp || inp.disabled || inp.readOnly || inp.dataset.nativeDate === '1') return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof inp.blur === 'function') inp.blur();
    const parsed = parseIsoDate(inp.value) || getActiveDate();
    CalendarModule.openPicker({
      initialDate: parsed,
      title: inp.getAttribute('aria-label') || inp.getAttribute('title') || 'تاریخ منتخب کریں',
      onSelect: function (dt, iso, hijri) {
        inp.value = iso;
        inp.title = hijri;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  }

  document.addEventListener('mousedown', interceptNativeDateInput, true);
  document.addEventListener('click', interceptNativeDateInput, true);

  /* index.html کی تاریخ والی فنکشنز کو چاند کی سیٹ کردہ تاریخ کے ساتھ جوڑنا */
  window.renderDualDates = function () {
    syncHomeDateBar();
  };
  window.openCalendarSafely = function () {
    CalendarModule.open();
  };

  const origHandleLogin = window.handleLogin;
  if (typeof origHandleLogin === 'function') {
    window.handleLogin = function () { origHandleLogin.apply(this, arguments); setTimeout(syncHomeDateBar, 40); };
  }
  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () {
    CalendarModule.hide();
    CalendarModule.closePicker();
    CalendarModule.closeMoonModal();
    CalendarModule.closeEventModal();
    if (typeof origLogoutApp === 'function') origLogoutApp();
  };
  const origOpenModule = window.openModule;
  window.openModule = function (name) { CalendarModule.hide(); if (typeof origOpenModule === 'function') origOpenModule(name); };

  setTimeout(syncHomeDateBar, 60);
})();