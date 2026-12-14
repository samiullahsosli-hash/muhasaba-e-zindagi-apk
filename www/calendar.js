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
    return (['ur','ar','en','ta','kn','te','ml','hi'].includes(l)) ? l : 'ur';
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
    if (lang === 'ta' || lang === 'kn') { try { return new Intl.DateTimeFormat(lang === 'ta' ? 'ta-IN' : 'kn-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }).format(dt); } catch (e) {} }
    if (lang === 'en') { return EN_WEEKDAYS[dt.getDay()] + ', ' + dt.getDate() + ' ' + EN_GREG_MONTHS[dt.getMonth()] + ' ' + dt.getFullYear();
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
    if ((function(){ var s=document.getElementById('admin-section'); if(s) return !s.classList.contains('hidden'); try{ var a=JSON.parse(localStorage.getItem('muhasaba_saved_auth_v1')||'null'); return !!(a && (a.isAdmin===true || String(a.phone||'').replace(/[^0-9]/g,'')==='0000000000')); }catch(e){ return false; } })()) return 'admin_0000';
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
    if (window.AwqatModule) {
      if (typeof window.AwqatModule.syncHomeCard === 'function') window.AwqatModule.syncHomeCard();
      if (typeof window.AwqatModule.refreshIfOpen === 'function') window.AwqatModule.refreshIfOpen();
    }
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
/* =====================================================================
   اوقاتِ صلاۃ ماڈیول (مکمل آف لائن فلکیاتی حساب + GPS + گاؤں/شہر تلاش)
   ===================================================================== */
(function () {
  const oldSt = document.getElementById('awqat-module-styles');
  if (oldSt) oldSt.remove();

  const st = document.createElement('style');
  st.id = 'awqat-module-styles';
  st.textContent = `
    /* ہوم اسکرین پر اوقاتِ صلاۃ کا متحد دو قطاروں والا کارڈ */
    #awqat-home-wrap {
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    .awq-home-card {
      background: linear-gradient(180deg, #FFFDF9 0%, #FAF6EC 100%);
      border: 1.2px solid #D3BC82;
      border-radius: 16px;
      padding: 8px 10px 9px;
      box-shadow: 0 3px 12px rgba(15, 55, 35, 0.06);
      cursor: pointer;
      transition: box-shadow 0.2s ease, border-color 0.2s ease;
    }
    .awq-home-card:hover {
      border-color: #B89D5A;
      box-shadow: 0 5px 16px rgba(15, 55, 35, 0.1);
    }
    .awq-home-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding-bottom: 7px;
      border-bottom: 1px solid rgba(203, 181, 127, 0.36);
      margin-bottom: 7px;
    }
    .awq-home-loc-btn {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      background: rgba(15, 81, 50, 0.06);
      border: 1px solid rgba(196, 169, 98, 0.48);
      border-radius: 999px;
      padding: 2px 8px;
      color: #163024;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
      max-width: 115px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .awq-home-loc-btn:hover { background: #E7F5ED; color: #0F5132; }
    .awq-home-next-txt {
      font-size: 12px;
      font-weight: 600;
      color: #465B50;
      white-space: nowrap;
      text-align: center;
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .awq-home-next-txt strong {
      color: #0F5132;
      font-weight: 800;
    }
    .awq-home-cd-pill {
      background: #0F5132;
      color: #FFFFFF;
      font-size: 10.5px;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 999px;
      white-space: nowrap;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }
    .awq-home-cd-num {
      font-family: system-ui, -apple-system, sans-serif;
      direction: ltr;
      unicode-bidi: isolate;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.2px;
    }
    .awq-home-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 4px;
    }
    .awq-home-slot {
      border-radius: 10px;
      padding: 5px 2px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1px;
      border: 1px solid transparent;
      transition: background 0.18s ease, border-color 0.18s ease;
    }
    .awq-slot-name {
      font-size: 10.5px;
      font-weight: 600;
      color: #5C6E64;
      line-height: 1.25;
      white-space: nowrap;
    }
    .awq-slot-time {
      font-size: 11.5px;
      font-weight: 800;
      color: #162820;
      font-family: system-ui, -apple-system, sans-serif;
      direction: ltr;
      font-variant-numeric: tabular-nums;
      line-height: 1.25;
    }
    .awq-home-slot.is-current {
      background: linear-gradient(145deg, #0F5132 0%, #166842 100%);
      border-color: #0F5132;
      box-shadow: 0 3px 8px rgba(15, 81, 50, 0.22);
    }
    .awq-home-slot.is-current .awq-slot-name { color: rgba(255, 250, 236, 0.92); }
    .awq-home-slot.is-current .awq-slot-time { color: #FFFFFF; }

    .awq-home-slot.is-next {
      background: #FDF3D6;
      border-color: #D3BC82;
    }
    .awq-home-slot.is-next .awq-slot-name { color: #0F5132; font-weight: 700; }
    .awq-home-slot.is-next .awq-slot-time { color: #0F5132; }

    /* ہوم اسکرین پر اوقاتِ صلاۃ کارڈ کے نیچے ہلکی سنہری مارجن پٹی */
    .awq-home-margin-line {
      height: 1px;
      background: linear-gradient(90deg, transparent 0%, rgba(203, 181, 127, 0.85) 20%, rgba(203, 181, 127, 0.85) 80%, transparent 100%);
      margin: 9px 10px 1px;
    }

    /* مکمل اوقاتِ صلاۃ صفحہ */
    #awqat-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding-bottom: 84px;
      background: var(--bg-page, #F6F4EE);
      min-height: 100vh;
    }
    .awq-hero {
      position: relative;
      background: linear-gradient(160deg, #0D4B2E 0%, #0B4026 58%, #072B19 100%);
      color: #FFFFFF;
      padding: 18px 14px 26px;
      min-height: 212px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-bottom-left-radius: 28px;
      border-bottom-right-radius: 28px;
      border-bottom: 1.8px solid rgba(230, 201, 122, 0.62);
      box-shadow: 0 10px 26px rgba(10, 52, 32, 0.22);
      overflow: hidden;
    }
    .awq-hero-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }
    .awq-hero-top {
      position: relative;
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 4px;
      margin-bottom: 22px;
    }
    .awq-hero-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid rgba(230, 201, 122, 0.55);
      background: rgba(255, 252, 240, 0.94);
      color: #0F5132;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .awq-hero-btn:hover { background: #FFFFFF; }
    .awq-hero-title {
      font-family: 'GandharaSuls', 'IBM Plex Sans Arabic', sans-serif;
      font-size: 27px;
      font-weight: 700;
      color: #FDF5DF;
      text-align: center;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
      line-height: 1.3;
      padding-top: 2px;
    }
    .awq-hero-card {
      position: relative;
      z-index: 5;
      background: rgba(8, 43, 26, 0.64);
      border: 1.2px solid rgba(230, 201, 122, 0.58);
      border-radius: 18px;
      padding: 14px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      backdrop-filter: blur(6px);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
    }
    .awq-hero-loc-side {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
      min-width: 0;
    }
    .awq-hero-city {
      font-size: 16px;
      font-weight: 800;
      color: #FFFFFF;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      line-height: 1.3;
    }
    .awq-change-loc-pill {
      padding: 3px 11px;
      border-radius: 999px;
      border: 1px solid rgba(230, 201, 122, 0.72);
      background: #DFC682;
      color: #163324;
      font-family: inherit;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
    }
    .awq-change-loc-pill:hover { background: #F0DA98; }
    .awq-hero-next-side {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
      text-align: left;
      flex-shrink: 0;
    }
    .awq-hero-next-line {
      font-size: 12.5px;
      color: #F6F0DF;
      font-weight: 600;
    }
    .awq-hero-next-line strong {
      color: #FFFFFF;
      font-weight: 800;
    }
    .awq-hero-cd-badge {
      padding: 3px 11px;
      border-radius: 999px;
      background: #F5EED6;
      color: #0F5132;
      font-size: 11.5px;
      font-weight: 800;
      white-space: nowrap;
    }

    .awq-body {
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .awq-controls-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .awq-madhab-switch {
      display: inline-flex;
      background: #FFFFFF;
      border: 1.2px solid #D3BC82;
      border-radius: 999px;
      padding: 3px;
      gap: 3px;
      box-shadow: 0 2px 8px rgba(15, 55, 35, 0.05);
    }
    .awq-madhab-btn {
      padding: 5px 16px;
      border-radius: 999px;
      border: none;
      background: transparent;
      color: #365043;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.18s ease, color 0.18s ease;
    }
    .awq-madhab-btn.active {
      background: #0F5132;
      color: #FFFFFF;
    }
    .awq-settings-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid #C8D9CF;
      background: #FFFFFF;
      color: #0F5132;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .awq-settings-btn:hover { background: #EBF5EF; }

    .awq-date-bar {
      background: linear-gradient(180deg, #FFFDF9 0%, #FAF6EC 100%);
      border: 1.2px solid #D3BC82;
      border-radius: 14px;
      padding: 7px 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .awq-date-center {
      flex: 1;
      text-align: center;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .awq-date-hijri { font-size: 14px; font-weight: 700; color: #142B20; }
    .awq-date-greg { font-size: 11.5px; font-weight: 600; color: #4A6055; }

    .awq-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .awq-row {
      background: #FFFFFF;
      border: 1px solid #E2EAE5;
      border-radius: 14px;
      padding: 11px 13px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      box-shadow: 0 2px 7px rgba(15, 55, 35, 0.04);
    }
    .awq-row.is-next {
      background: #EEF8F2;
      border: 1.8px solid #0F5132;
      box-shadow: 0 4px 12px rgba(15, 81, 50, 0.1);
    }
    .awq-row.is-current {
      background: #F6FBF8;
      border-color: #9BCBB1;
      border-right: 4px solid #0F5132;
    }
    .awq-row.is-forbidden {
      background: linear-gradient(135deg, #FFF9E6 0%, #FDF1CC 100%);
      border-color: #E3C16B;
    }
    .awq-row-right {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex: 1;
    }
    .awq-row-icon {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      background: #FAF5E6;
      color: #B48A1E;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .awq-row.is-next .awq-row-icon,
    .awq-row.is-current .awq-row-icon {
      background: #E2F2E8;
      color: #0F5132;
    }
    .awq-row-titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .awq-row-name-line {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .awq-row-name {
      font-size: 14.5px;
      font-weight: 800;
      color: #162820;
    }
    .awq-row-sub {
      font-size: 11px;
      color: #63766B;
      margin-top: 1px;
    }
    .awq-pill-tag {
      font-size: 10px;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .awq-pill-next { background: #0F5132; color: #FFFFFF; }
    .awq-pill-curr { background: #DDF2E5; color: #0F5132; border: 1px solid #A8D4BB; }
    .awq-pill-forb { background: #C28A1A; color: #FFFFFF; }

    .awq-row-time {
      font-size: 15px;
      font-weight: 800;
      color: #152920;
      font-family: system-ui, -apple-system, sans-serif;
      direction: ltr;
      white-space: nowrap;
      flex-shrink: 0;
      font-variant-numeric: tabular-nums;
    }
    .awq-row.is-next .awq-row-time { color: #0F5132; }
    .awq-row.is-forbidden .awq-row-time { color: #8A5A00; font-size: 13.5px; }

    .awq-footer-note {
      text-align: center;
      font-size: 11.5px;
      color: #5C7065;
      padding: 6px 4px 2px;
      line-height: 1.7;
    }
    .awq-footer-link {
      background: none;
      border: none;
      color: #0F5132;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: underline;
    }

    /* لوکیشن اور ترتیبات موڈل */
    .awq-gps-btn {
      width: 100%;
      padding: 11px 14px;
      border-radius: 13px;
      border: 1.5px solid #0F5132;
      background: linear-gradient(135deg, #0F5132 0%, #176D45 100%);
      color: #FFFFFF;
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
    }
    .awq-gps-btn:disabled { opacity: 0.65; cursor: wait; }
    .awq-search-row {
      display: flex;
      gap: 6px;
    }
    .awq-search-btn {
      padding: 0 14px;
      border-radius: 12px;
      border: 1px solid #0F5132;
      background: #E8F5EE;
      color: #0F5132;
      font-family: inherit;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .awq-search-btn:hover { background: #0F5132; color: #FFFFFF; }
    .awq-status-note {
      font-size: 11.5px;
      color: #51665B;
      background: #F4F9F6;
      border: 1px solid #DCE8E1;
      border-radius: 10px;
      padding: 7px 10px;
      line-height: 1.55;
    }
    .awq-saved-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .awq-saved-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid #C8D9CF;
      background: #F7FBF9;
      color: #163024;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .awq-saved-chip.active {
      background: #0F5132;
      color: #FFFFFF;
      border-color: #0F5132;
    }
    .awq-saved-del {
      background: none;
      border: none;
      color: inherit;
      opacity: 0.75;
      font-size: 13px;
      cursor: pointer;
      padding: 0 2px;
      line-height: 1;
    }
    .awq-city-list {
      max-height: 225px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 5px;
      padding-left: 2px;
    }
    .awq-city-item {
      width: 100%;
      text-align: right;
      padding: 9px 11px;
      border-radius: 11px;
      border: 1px solid #E3ECE6;
      background: #FCFDFC;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-family: inherit;
    }
    .awq-city-item:hover { background: #ECF7F1; border-color: #9CC7B0; }
    .awq-city-main { font-size: 13px; font-weight: 700; color: #162820; display: block; }
    .awq-city-sub { font-size: 11px; color: #63766B; display: block; margin-top: 1px; }
    .awq-city-badge {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: #EEF5F1;
      color: #0F5132;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .awq-online-btn {
      width: 100%;
      padding: 9px 12px;
      border-radius: 11px;
      border: 1.2px dashed #0F5132;
      background: #F4FAF6;
      color: #0F5132;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .awq-online-btn:hover { background: #E4F4EB; }

    .awq-set-section {
      background: #F8FBF9;
      border: 1px solid #DCE8E1;
      border-radius: 14px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .awq-set-title { font-size: 12.5px; font-weight: 800; color: #0F5132; }
    .awq-method-opt {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid #DCE6E0;
      background: #FFFFFF;
      cursor: pointer;
      font-size: 12.5px;
      font-weight: 600;
      color: #1A2F24;
    }
    .awq-method-opt.active {
      border-color: #0F5132;
      background: #EAF6EF;
      color: #0F5132;
      font-weight: 700;
    }
    .awq-toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 12.5px;
      font-weight: 700;
      color: #1A2F24;
    }
    .awq-toggle-pill {
      padding: 4px 12px;
      border-radius: 999px;
      border: 1px solid #C5D7CC;
      background: #FFFFFF;
      color: #55685E;
      font-family: inherit;
      font-size: 11.5px;
      font-weight: 800;
      cursor: pointer;
    }
    .awq-toggle-pill.on {
      background: #0F5132;
      color: #FFFFFF;
      border-color: #0F5132;
    }
    .awq-adj-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 4px 0;
      border-bottom: 1px dashed #E2ECE6;
      font-size: 12.5px;
      font-weight: 700;
      color: #1A2F24;
    }
    .awq-adj-row:last-child { border-bottom: none; }
    .awq-adj-ctrl {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .awq-adj-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: 1px solid #C2D6CA;
      background: #FFFFFF;
      color: #0F5132;
      font-size: 16px;
      font-weight: 800;
      cursor: pointer;
    }
    .awq-adj-val {
      min-width: 34px;
      text-align: center;
      font-family: system-ui, -apple-system, sans-serif;
      direction: ltr;
      font-weight: 800;
      color: #0F5132;
    }

    /* قبلہ نما کمپاس (Qibla Compass) */
    .awq-qibla-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 11px;
      border-radius: 999px;
      border: 1.2px solid #D3BC82;
      background: #FFFDF7;
      color: #0F5132;
      font-family: inherit;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
    }
    .awq-qibla-btn:hover { background: #FAF3DF; }
    .awq-qibla-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      padding: 8px 4px;
    }
    .awq-compass-ring {
      width: 226px;
      height: 226px;
      border-radius: 50%;
      background: radial-gradient(circle at center, #0F5132 0%, #093520 74%, #062416 100%);
      border: 3px solid #D3BC82;
      box-shadow: 0 10px 26px rgba(10, 48, 28, 0.28), inset 0 0 0 3px rgba(230, 201, 122, 0.25);
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: box-shadow 0.25s ease, border-color 0.25s ease;
    }
    .awq-compass-ring.aligned {
      border-color: #4ADE80;
      box-shadow: 0 0 26px rgba(34, 197, 94, 0.55), inset 0 0 0 3px rgba(74, 222, 128, 0.45);
    }
    .awq-compass-dial {
      width: 100%;
      height: 100%;
      position: relative;
      transition: transform 0.14s linear;
    }
    .awq-qibla-status {
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 800;
      background: #EEF7F2;
      color: #0F5132;
      border: 1px solid #C6E2D2;
      text-align: center;
    }
    .awq-qibla-status.aligned {
      background: #0F5132;
      color: #FFFFFF;
      border-color: #0F5132;
    }
    .awq-qibla-meta {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .awq-qibla-stat {
      background: #F7FBF9;
      border: 1px solid #DCE8E1;
      border-radius: 12px;
      padding: 8px 10px;
      text-align: center;
    }
    .awq-qibla-stat small { display: block; font-size: 10.5px; color: #5C7065; }
    .awq-qibla-stat strong { display: block; font-size: 13.5px; color: #0F5132; margin-top: 2px; }
    body.dark-theme .awq-qibla-btn,
    body.dark-theme .awq-qibla-stat {
      background: #16261E !important;
      border-color: #2B4538 !important;
      color: #F0F7F3 !important;
    }
    body.dark-theme .awq-qibla-stat strong { color: #8CE0B3 !important; }

    /* ڈارک موڈ */
    body.dark-theme .awq-home-card,
    body.dark-theme .awq-date-bar,
    body.dark-theme .awq-row,
    body.dark-theme .awq-madhab-switch,
    body.dark-theme .awq-settings-btn,
    body.dark-theme .awq-city-item,
    body.dark-theme .awq-method-opt {
      background: #16261E !important;
      border-color: #2B4538 !important;
      color: #EEF6F1 !important;
    }
    body.dark-theme .awq-home-top { border-bottom-color: rgba(230, 201, 122, 0.22) !important; }
    body.dark-theme .awq-home-loc-btn { background: #1E352A !important; color: #F4DE9E !important; border-color: #355444 !important; }
    body.dark-theme .awq-home-next-txt,
    body.dark-theme .awq-slot-name,
    body.dark-theme .awq-date-greg,
    body.dark-theme .awq-row-sub,
    body.dark-theme .awq-city-sub,
    body.dark-theme .awq-footer-note { color: #A6BDB0 !important; }
    body.dark-theme .awq-home-next-txt strong,
    body.dark-theme .awq-slot-time,
    body.dark-theme .awq-date-hijri,
    body.dark-theme .awq-row-name,
    body.dark-theme .awq-row-time,
    body.dark-theme .awq-city-main,
    body.dark-theme .awq-toggle-row,
    body.dark-theme .awq-adj-row { color: #F0F7F3 !important; }
    body.dark-theme .awq-home-slot.is-next { background: #2A291B !important; border-color: #8C7537 !important; }
    body.dark-theme .awq-home-slot.is-next .awq-slot-name,
    body.dark-theme .awq-home-slot.is-next .awq-slot-time { color: #F7DF9B !important; }
    body.dark-theme .awq-row.is-next { background: #1A3628 !important; border-color: #35B076 !important; }
    body.dark-theme .awq-row.is-current { background: #182E23 !important; border-right-color: #35B076 !important; }
    body.dark-theme .awq-row.is-forbidden { background: #2D2618 !important; border-color: #8A6B29 !important; }
    body.dark-theme .awq-row.is-forbidden .awq-row-time { color: #F6D582 !important; }
    body.dark-theme .awq-row-icon { background: #1E3328 !important; color: #F0D488 !important; }
    body.dark-theme #awqat-screen { background: #0E1713 !important; }
    body.dark-theme .awq-set-section,
    body.dark-theme .awq-status-note { background: #122019 !important; border-color: #253B30 !important; color: #D7E6DE !important; }
    body.dark-theme .awq-madhab-btn { color: #B4C8BC !important; }
    body.dark-theme .awq-madhab-btn.active { background: #1C7C4F !important; color: #FFFFFF !important; }
    body.dark-theme .awq-saved-chip { background: #1B2F25 !important; border-color: #2D4A3C !important; color: #E4F2EB !important; }
    body.dark-theme .awq-saved-chip.active { background: #1C7C4F !important; color: #FFFFFF !important; }
    body.dark-theme .awq-adj-btn { background: #1B2F25 !important; border-color: #335243 !important; color: #8CE0B3 !important; }
    body.dark-theme .awq-adj-val { color: #8CE0B3 !important; }
  `;
  document.head.appendChild(st);

  const KEY_AWQAT_CFG = 'muhasaba_awqat_settings_v1';
  const KEY_AWQAT_SAVED = 'muhasaba_awqat_saved_places_v1';

  const METHODS = {
    india:  { id: 'india',  name: 'ہندوستان (معیاری ۱۸°)', fajr: 18.0, isha: 18.0, ishaMin: null },
    makkah: { id: 'makkah', name: 'ام القریٰ مکہ مکرمہ (۱۸.۵°)', fajr: 18.5, isha: null, ishaMin: 90 },
    mwl:    { id: 'mwl',    name: 'رابطہ عالمِ اسلامی (۱۸° / ۱۷°)', fajr: 18.0, isha: 17.0, ishaMin: null },
    egypt:  { id: 'egypt',  name: 'مصری جنرل اتھارٹی (۱۹.۵°)', fajr: 19.5, isha: 17.5, ishaMin: null }
  };

  /* ہندوستان، کرناٹک اور عالمِ اسلام کے اہم شہروں و قصبوں کی آف لائن فہرست */
  const OFFLINE_PLACES = [
    { name: 'بنگلور', en: 'Bengaluru Bangalore', sub: 'کرناٹک، ہندوستان', lat: 12.9716, lon: 77.5946, tz: 5.5 },
    { name: 'میسور', en: 'Mysuru Mysore', sub: 'کرناٹک، ہندوستان', lat: 12.2958, lon: 76.6394, tz: 5.5 },
    { name: 'ٹی نرس پور / سوسلی', en: 'T Narasipura Sosale Tirumakudal', sub: 'میسور، کرناٹک', lat: 12.2121, lon: 76.9016, tz: 5.5 },
    { name: 'منڈیا', en: 'Mandya', sub: 'کرناٹک، ہندوستان', lat: 12.5218, lon: 76.8951, tz: 5.5 },
    { name: 'چناپٹنہ', en: 'Channapatna', sub: 'رامنگر، کرناٹک', lat: 12.6518, lon: 77.2067, tz: 5.5 },
    { name: 'رامنگر', en: 'Ramanagara', sub: 'کرناٹک، ہندوستان', lat: 12.7209, lon: 77.2799, tz: 5.5 },
    { name: 'ملولی', en: 'Malavalli', sub: 'منڈیا، کرناٹک', lat: 12.3853, lon: 77.0581, tz: 5.5 },
    { name: 'کولیگال', en: 'Kollegal Kollegala', sub: 'چامراج نگر، کرناٹک', lat: 12.1552, lon: 77.1086, tz: 5.5 },
    { name: 'چامراج نگر', en: 'Chamarajanagar', sub: 'کرناٹک، ہندوستان', lat: 11.9261, lon: 76.9437, tz: 5.5 },
    { name: 'ننجنگوڈ', en: 'Nanjangud', sub: 'میسور، کرناٹک', lat: 12.1200, lon: 76.6800, tz: 5.5 },
    { name: 'ہنسور', en: 'Hunsur', sub: 'میسور، کرناٹک', lat: 12.3075, lon: 76.2869, tz: 5.5 },
    { name: 'بھٹکل', en: 'Bhatkal', sub: 'اتر کنڑ، کرناٹک', lat: 13.9975, lon: 74.5446, tz: 5.5 },
    { name: 'منگلور', en: 'Mangaluru Mangalore', sub: 'کرناٹک، ہندوستان', lat: 12.9141, lon: 74.8560, tz: 5.5 },
    { name: 'اڈپی', en: 'Udupi', sub: 'کرناٹک، ہندوستان', lat: 13.3409, lon: 74.7421, tz: 5.5 },
    { name: 'ہبلی / دھارواڑ', en: 'Hubballi Hubli Dharwad', sub: 'کرناٹک، ہندوستان', lat: 15.3647, lon: 75.1240, tz: 5.5 },
    { name: 'گلبرگہ (کلبرگی)', en: 'Kalaburagi Gulbarga', sub: 'کرناٹک، ہندوستان', lat: 17.3297, lon: 76.8343, tz: 5.5 },
    { name: 'بیدر', en: 'Bidar', sub: 'کرناٹک، ہندوستان', lat: 17.9104, lon: 77.5199, tz: 5.5 },
    { name: 'بیجاپور (وجے پورہ)', en: 'Vijayapura Bijapur', sub: 'کرناٹک، ہندوستان', lat: 16.8302, lon: 75.7100, tz: 5.5 },
    { name: 'بیلگام (بیلگاوی)', en: 'Belagavi Belgaum', sub: 'کرناٹک، ہندوستان', lat: 15.8497, lon: 74.4977, tz: 5.5 },
    { name: 'شیموگہ', en: 'Shivamogga Shimoga', sub: 'کرناٹک، ہندوستان', lat: 13.9299, lon: 75.5681, tz: 5.5 },
    { name: 'داونگیرے', en: 'Davanagere', sub: 'کرناٹک، ہندوستان', lat: 14.4644, lon: 75.9218, tz: 5.5 },
    { name: 'تمکور', en: 'Tumakuru Tumkur', sub: 'کرناٹک، ہندوستان', lat: 13.3379, lon: 77.1173, tz: 5.5 },
    { name: 'کولار', en: 'Kolar', sub: 'کرناٹک، ہندوستان', lat: 13.1362, lon: 78.1291, tz: 5.5 },
    { name: 'چک بلہ پور', en: 'Chikkaballapur', sub: 'کرناٹک، ہندوستان', lat: 13.4355, lon: 77.7315, tz: 5.5 },
    { name: 'حسن', en: 'Hassan', sub: 'کرناٹک، ہندوستان', lat: 13.0033, lon: 76.1004, tz: 5.5 },
    { name: 'چک منگلور', en: 'Chikkamagaluru Chikmagalur', sub: 'کرناٹک، ہندوستان', lat: 13.3161, lon: 75.7720, tz: 5.5 },
    { name: 'رائے چور', en: 'Raichur', sub: 'کرناٹک، ہندوستان', lat: 16.2120, lon: 77.3439, tz: 5.5 },
    { name: 'بلاری', en: 'Ballari Bellary', sub: 'کرناٹک، ہندوستان', lat: 15.1394, lon: 76.9214, tz: 5.5 },
    { name: 'یادگیر', en: 'Yadgir', sub: 'کرناٹک، ہندوستان', lat: 16.7700, lon: 77.1376, tz: 5.5 },
    { name: 'چتردرگ', en: 'Chitradurga', sub: 'کرناٹک، ہندوستان', lat: 14.2251, lon: 76.3980, tz: 5.5 },
    { name: 'مدیکری / کورگ', en: 'Madikeri Kodagu Coorg', sub: 'کرناٹک، ہندوستان', lat: 12.4244, lon: 75.7382, tz: 5.5 },
    { name: 'دیوبند', en: 'Deoband', sub: 'اتر پردیش، ہندوستان', lat: 29.6946, lon: 77.6776, tz: 5.5 },
    { name: 'سہارنپور', en: 'Saharanpur', sub: 'اتر پردیش، ہندوستان', lat: 29.9680, lon: 77.5552, tz: 5.5 },
    { name: 'نئی دہلی', en: 'New Delhi Delhi', sub: 'دہلی، ہندوستان', lat: 28.6139, lon: 77.2090, tz: 5.5 },
    { name: 'لکھنؤ', en: 'Lucknow', sub: 'اتر پردیش، ہندوستان', lat: 26.8467, lon: 80.9462, tz: 5.5 },
    { name: 'حیدرآباد', en: 'Hyderabad', sub: 'تلنگانہ، ہندوستان', lat: 17.3850, lon: 78.4867, tz: 5.5 },
    { name: 'ممبئی', en: 'Mumbai Bombay', sub: 'مہاراشٹر، ہندوستان', lat: 19.0760, lon: 72.8777, tz: 5.5 },
    { name: 'پونے', en: 'Pune Poona', sub: 'مہاراشٹر، ہندوستان', lat: 18.5204, lon: 73.8567, tz: 5.5 },
    { name: 'مالیگاؤں', en: 'Malegaon', sub: 'مہاراشٹر، ہندوستان', lat: 20.5579, lon: 74.5287, tz: 5.5 },
    { name: 'اورنگ آباد', en: 'Aurangabad Chhatrapati Sambhajinagar', sub: 'مہاراشٹر، ہندوستان', lat: 19.8762, lon: 75.3433, tz: 5.5 },
    { name: 'ناگپور', en: 'Nagpur', sub: 'مہاراشٹر، ہندوستان', lat: 21.1458, lon: 79.0882, tz: 5.5 },
    { name: 'شولاپور', en: 'Solapur', sub: 'مہاراشٹر، ہندوستان', lat: 17.6599, lon: 75.9064, tz: 5.5 },
    { name: 'چنئی', en: 'Chennai Madras', sub: 'تمل ناڈو، ہندوستان', lat: 13.0827, lon: 80.2707, tz: 5.5 },
    { name: 'ویلور / آمبور', en: 'Vellore Ambur Vaniyambadi', sub: 'تمل ناڈو، ہندوستان', lat: 12.9165, lon: 79.1325, tz: 5.5 },
    { name: 'کوئمبٹور', en: 'Coimbatore', sub: 'تمل ناڈو، ہندوستان', lat: 11.0168, lon: 76.9558, tz: 5.5 },
    { name: 'مدورئی', en: 'Madurai', sub: 'تمل ناڈو، ہندوستان', lat: 9.9252, lon: 78.1198, tz: 5.5 },
    { name: 'کالیکٹ (کوزیکوڈ)', en: 'Kozhikode Calicut', sub: 'کیرالہ، ہندوستان', lat: 11.2588, lon: 75.7804, tz: 5.5 },
    { name: 'ملاپورم', en: 'Malappuram', sub: 'کیرالہ، ہندوستان', lat: 11.0510, lon: 76.0711, tz: 5.5 },
    { name: 'کوچی', en: 'Kochi Cochin', sub: 'کیرالہ، ہندوستان', lat: 9.9312, lon: 76.2673, tz: 5.5 },
    { name: 'کاسرگوڈ', en: 'Kasaragod', sub: 'کیرالہ، ہندوستان', lat: 12.4996, lon: 74.9869, tz: 5.5 },
    { name: 'احمد آباد', en: 'Ahmedabad', sub: 'گجرات، ہندوستان', lat: 23.0225, lon: 72.5714, tz: 5.5 },
    { name: 'سورت', en: 'Surat', sub: 'گجرات، ہندوستان', lat: 21.1702, lon: 72.8311, tz: 5.5 },
    { name: 'بھروچ', en: 'Bharuch', sub: 'گجرات، ہندوستان', lat: 21.7051, lon: 72.9959, tz: 5.5 },
    { name: 'وڈودرا', en: 'Vadodara Baroda', sub: 'گجرات، ہندوستان', lat: 22.3072, lon: 73.1812, tz: 5.5 },
    { name: 'کولکاتا', en: 'Kolkata Calcutta', sub: 'مغربی بنگال، ہندوستان', lat: 22.5726, lon: 88.3639, tz: 5.5 },
    { name: 'پٹنہ', en: 'Patna', sub: 'بہار، ہندوستان', lat: 25.5941, lon: 85.1376, tz: 5.5 },
    { name: 'کشن گنج', en: 'Kishanganj', sub: 'بہار، ہندوستان', lat: 26.0917, lon: 87.9383, tz: 5.5 },
    { name: 'دربھنگہ', en: 'Darbhanga', sub: 'بہار، ہندوستان', lat: 26.1542, lon: 85.8918, tz: 5.5 },
    { name: 'رانچی', en: 'Ranchi', sub: 'جھارکھنڈ، ہندوستان', lat: 23.3441, lon: 85.3096, tz: 5.5 },
    { name: 'بھوپال', en: 'Bhopal', sub: 'مدھیہ پردیش، ہندوستان', lat: 23.2599, lon: 77.4126, tz: 5.5 },
    { name: 'اندور', en: 'Indore', sub: 'مدھیہ پردیش، ہندوستان', lat: 22.7196, lon: 75.8577, tz: 5.5 },
    { name: 'جے پور', en: 'Jaipur', sub: 'راجستھان، ہندوستان', lat: 26.9124, lon: 75.7873, tz: 5.5 },
    { name: 'اجمیر', en: 'Ajmer', sub: 'راجستھان، ہندوستان', lat: 26.4499, lon: 74.6399, tz: 5.5 },
    { name: 'علی گڑھ', en: 'Aligarh', sub: 'اتر پردیش، ہندوستان', lat: 27.8974, lon: 78.0880, tz: 5.5 },
    { name: 'اعظم گڑھ', en: 'Azamgarh', sub: 'اتر پردیش، ہندوستان', lat: 26.0739, lon: 83.1859, tz: 5.5 },
    { name: 'مرادآباد', en: 'Moradabad', sub: 'اتر پردیش، ہندوستان', lat: 28.8386, lon: 78.7733, tz: 5.5 },
    { name: 'رام پور', en: 'Rampur', sub: 'اتر پردیش، ہندوستان', lat: 28.8089, lon: 79.0250, tz: 5.5 },
    { name: 'بریلی', en: 'Bareilly', sub: 'اتر پردیش، ہندوستان', lat: 28.3670, lon: 79.4304, tz: 5.5 },
    { name: 'کانپور', en: 'Kanpur', sub: 'اتر پردیش، ہندوستان', lat: 26.4499, lon: 80.3319, tz: 5.5 },
    { name: 'میرٹھ', en: 'Meerut', sub: 'اتر پردیش، ہندوستان', lat: 28.9845, lon: 77.7064, tz: 5.5 },
    { name: 'مظفرنگر', en: 'Muzaffarnagar', sub: 'اتر پردیش، ہندوستان', lat: 29.4727, lon: 77.7085, tz: 5.5 },
    { name: 'گوہاٹی', en: 'Guwahati', sub: 'آسام، ہندوستان', lat: 26.1445, lon: 91.7362, tz: 5.5 },
    { name: 'سری نگر', en: 'Srinagar', sub: 'جموں و کشمیر', lat: 34.0837, lon: 74.7973, tz: 5.5 },
    { name: 'مکہ مکرمہ', en: 'Makkah Mecca', sub: 'سعودی عرب', lat: 21.4225, lon: 39.8262, tz: 3.0 },
    { name: 'مدینہ منورہ', en: 'Madinah Medina', sub: 'سعودی عرب', lat: 24.4672, lon: 39.6111, tz: 3.0 },
    { name: 'ریاض', en: 'Riyadh', sub: 'سعودی عرب', lat: 24.7136, lon: 46.6753, tz: 3.0 },
    { name: 'جدہ', en: 'Jeddah', sub: 'سعودی عرب', lat: 21.4858, lon: 39.1925, tz: 3.0 },
    { name: 'دبئی', en: 'Dubai', sub: 'متحدہ عرب امارات', lat: 25.2048, lon: 55.2708, tz: 4.0 }
  ];

  const DEFAULT_CFG = {
    cityName: 'بنگلور',
    subName: 'کرناٹک، ہندوستان',
    lat: 12.9716,
    lon: 77.5946,
    tz: 5.5,
    madhab: 'hanafi',
    method: 'india',
    autoTravel: false,
    userPicked: false,
    adj: { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }
  };

  let awqatViewDate = new Date();
  let onlineSearchResults = [];
  let onlineSearchBusy = false;
  let onlineSearchStatus = '';
  let gpsBusy = false;

  const UR_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const toUr = v => String(v).replace(/\d/g, d => UR_DIGITS[Number(d)]);
  const escHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const notifyMsg = msg => { if (typeof showToast === 'function') showToast(msg); };

  function loadCfg() {
    try {
      const raw = localStorage.getItem(KEY_AWQAT_CFG);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_CFG));
      const p = JSON.parse(raw);
      if (p && p.method === 'karachi') p.method = 'india';
      return Object.assign({}, DEFAULT_CFG, p, {
        adj: Object.assign({}, DEFAULT_CFG.adj, (p && p.adj) || {})
      });
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_CFG));
    }
  }

  function saveCfg(cfg) {
    localStorage.setItem(KEY_AWQAT_CFG, JSON.stringify(cfg));
  }

  function loadSavedPlaces() {
    try {
      const raw = localStorage.getItem(KEY_AWQAT_SAVED);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function savePlaceToHistory(place) {
    if (!place || !place.name) return;
    let list = loadSavedPlaces();
    list = list.filter(p => !(p.name === place.name || (Math.abs(p.lat - place.lat) < 0.01 && Math.abs(p.lon - place.lon) < 0.01)));
    list.unshift({
      name: place.name,
      sub: place.sub || '',
      lat: Number(place.lat),
      lon: Number(place.lon),
      tz: typeof place.tz === 'number' ? place.tz : getDeviceTzOffset()
    });
    if (list.length > 6) list = list.slice(0, 6);
    localStorage.setItem(KEY_AWQAT_SAVED, JSON.stringify(list));
  }

  function getDeviceTzOffset() {
    return -new Date().getTimezoneOffset() / 60;
  }

  /* ========= فلکیاتی حساب (مکمل آف لائن) ========= */
  const dtr = d => (d * Math.PI) / 180.0;
  const rtd = r => (r * 180.0) / Math.PI;
  const fixAngle = a => a - 360.0 * Math.floor(a / 360.0);
  const fixHour = h => h - 24.0 * Math.floor(h / 24.0);

  function julianDate(year, month, day) {
    if (month <= 2) { year -= 1; month += 12; }
    const A = Math.floor(year / 100.0);
    const B = 2 - A + Math.floor(A / 4.0);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
  }

  function sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * D);
    const q = fixAngle(280.459 + 0.98564736 * D);
    const L = fixAngle(q + 1.915 * Math.sin(dtr(g)) + 0.020 * Math.sin(dtr(2 * g)));
    const e = 23.439 - 0.00000036 * D;
    let RA = rtd(Math.atan2(Math.cos(dtr(e)) * Math.sin(dtr(L)), Math.cos(dtr(L)))) / 15.0;
    RA = fixHour(RA);
    const decl = rtd(Math.asin(Math.sin(dtr(e)) * Math.sin(dtr(L))));
    let eqt = q / 15.0 - RA;
    if (eqt > 12) eqt -= 24;
    if (eqt < -12) eqt += 24;
    return { decl, eqt };
  }

  function calculatePrayerHours(dt, cfg) {
    const y = dt.getFullYear(), m = dt.getMonth() + 1, d = dt.getDate();
    const lat = Number(cfg.lat);
    const lon = Number(cfg.lon);
    const tz = typeof cfg.tz === 'number' ? cfg.tz : getDeviceTzOffset();
    const meth = METHODS[cfg.method] || METHODS.india;
    const asrFactor = cfg.madhab === 'shafi' ? 1 : 2;
    const jd = julianDate(y, m, d) - lon / (15.0 * 24.0);

    function midDay(tFrac) {
      const { eqt } = sunPosition(jd + tFrac);
      return fixHour(12.0 - eqt);
    }

    function sunAngleTime(angle, tFrac, ccw) {
      const { decl } = sunPosition(jd + tFrac);
      const noon = midDay(tFrac);
      let cosV = (-Math.sin(dtr(angle)) - Math.sin(dtr(decl)) * Math.sin(dtr(lat))) / (Math.cos(dtr(decl)) * Math.cos(dtr(lat)));
      cosV = Math.max(-1.0, Math.min(1.0, cosV));
      const t = rtd(Math.acos(cosV)) / 15.0;
      return ccw ? noon - t : noon + t;
    }

    function asrTime(factor, tFrac) {
      const { decl } = sunPosition(jd + tFrac);
      const angle = -rtd(Math.atan(1.0 / (factor + Math.tan(Math.abs(dtr(lat - decl))))));
      return sunAngleTime(angle, tFrac, false);
    }

    const t = { fajr: 5 / 24, sunrise: 6 / 24, dhuhr: 12 / 24, asr: 13 / 24, sunset: 18 / 24, isha: 18 / 24 };
    for (let i = 0; i < 2; i++) {
      t.fajr = sunAngleTime(meth.fajr, t.fajr, true) / 24.0;
      t.sunrise = sunAngleTime(0.833, t.sunrise, true) / 24.0;
      t.dhuhr = midDay(t.dhuhr) / 24.0;
      t.asr = asrTime(asrFactor, t.asr) / 24.0;
      t.sunset = sunAngleTime(0.833, t.sunset, false) / 24.0;
      if (meth.ishaMin !== null) {
        t.isha = (t.sunset * 24.0 + meth.ishaMin / 60.0) / 24.0;
      } else {
        t.isha = sunAngleTime(meth.isha, t.isha, false) / 24.0;
      }
    }

    const adj = cfg.adj || {};
    const toLocal = v => v * 24.0 + tz - lon / 15.0;

    const fajr = toLocal(t.fajr) + (Number(adj.fajr) || 0) / 60.0;
    const sunrise = toLocal(t.sunrise);
    const solarNoon = toLocal(t.dhuhr);
    const dhuhr = solarNoon + (Number(adj.dhuhr) || 0) / 60.0;
    const asr = toLocal(t.asr) + (Number(adj.asr) || 0) / 60.0;
    const sunset = toLocal(t.sunset);
    const maghrib = sunset + (Number(adj.maghrib) || 0) / 60.0;
    const isha = toLocal(t.isha) + (Number(adj.isha) || 0) / 60.0;

    const sehriEnd = fajr - 5 / 60.0;
    const ishraq = sunrise + 15 / 60.0;
    const dahwa = (fajr + sunset) / 2.0;
    const zawalStart = solarNoon - 5 / 60.0;
    const zawalEnd = solarNoon;
    const nightLen = fixHour(fajr - sunset);
    const midnight = fixHour(sunset + nightLen / 2.0);

    return {
      sehriEnd, fajr, sunrise, ishraq, dahwa,
      zawalStart, zawalEnd, dhuhr, asr, sunset, maghrib, isha, midnight
    };
  }

  function formatTime12(hours, withAmPm) {
    const hFixed = fixHour(hours + 0.5 / 60.0);
    const hh = Math.floor(hFixed);
    const mm = Math.floor((hFixed - hh) * 60);
    const h12 = hh % 12 || 12;
    const hhStr = withAmPm ? String(h12) : String(h12).padStart(2, '0');
    const mmStr = String(mm).padStart(2, '0');
    if (!withAmPm) return hhStr + ':' + mmStr;
    return hhStr + ':' + mmStr + ' ' + (hh >= 12 ? 'PM' : 'AM');
  }

  function getNowStatus(cfg) {
    const now = new Date();
    const nowHours = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
    const todayT = calculatePrayerHours(now, cfg);

    const slots = [
      { key: 'fajr',    name: 'فجر',   h: todayT.fajr },
      { key: 'sunrise', name: 'طلوع',  h: todayT.sunrise },
      { key: 'dhuhr',   name: 'ظہر',   h: todayT.dhuhr },
      { key: 'asr',     name: 'عصر',   h: todayT.asr },
      { key: 'maghrib', name: 'مغرب',  h: todayT.maghrib },
      { key: 'isha',    name: 'عشاء',  h: todayT.isha }
    ];

    let currentKey = 'isha';
    let nextSlot = null;

    for (let i = 0; i < slots.length; i++) {
      if (nowHours < slots[i].h) {
        nextSlot = slots[i];
        currentKey = i === 0 ? 'isha' : slots[i - 1].key;
        break;
      }
    }

    let diffSec = 0;
    if (nextSlot) {
      diffSec = Math.max(0, Math.floor((nextSlot.h - nowHours) * 3600));
    } else {
      const tom = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12, 0, 0);
      const tomT = calculatePrayerHours(tom, cfg);
      nextSlot = { key: 'fajr', name: 'فجر', h: tomT.fajr };
      currentKey = 'isha';
      diffSec = Math.max(0, Math.floor(((24 - nowHours) + tomT.fajr) * 3600));
    }

    const hrs = Math.floor(diffSec / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    const secs = diffSec % 60;
    const pad2 = n => String(n).padStart(2, '0');
    const hms = hrs + ':' + pad2(mins) + ':' + pad2(secs);
    const urduCd = hrs > 0
      ? (toUr(hrs) + ' گھنٹے ' + toUr(mins) + ' منٹ باقی')
      : (mins > 0 ? (toUr(mins) + ' منٹ ' + toUr(secs) + ' سیکنڈ باقی') : (toUr(secs) + ' سیکنڈ باقی'));

    return { todayT, currentKey, nextSlot, hms, urduCd };
  }

  function isSameCalDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function getHomeActiveDate() {
    try { if (typeof selectedDate !== 'undefined' && selectedDate instanceof Date) return new Date(selectedDate.getTime()); } catch (e) {}
    return new Date();
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = dtr(lat2 - lat1);
    const dLon = dtr(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(dtr(lat1)) * Math.cos(dtr(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function findNearestOfflinePlace(lat, lon) {
    let best = OFFLINE_PLACES[0], bestDist = Infinity;
    for (const p of OFFLINE_PLACES) {
      const dist = haversineKm(lat, lon, p.lat, p.lon);
      if (dist < bestDist) { bestDist = dist; best = p; }
    }
    return { place: best, distKm: bestDist };
  }

  /* ========= DOM تخلیق: ہوم کارڈ + مکمل صفحہ + موڈلز ========= */
  const shell = document.querySelector('.app-shell') || document.body;
  ['awqat-screen', 'awqat-loc-modal', 'awqat-settings-modal', 'awqat-qibla-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const awqatScr = document.createElement('section');
  awqatScr.id = 'awqat-screen';
  awqatScr.className = 'hidden';
  shell.appendChild(awqatScr);

  const locModal = document.createElement('div');
  locModal.id = 'awqat-loc-modal';
  locModal.className = 'cal-modal-overlay hidden';
  locModal.onclick = e => { if (e.target === locModal) AwqatModule.closeLocationModal(); };
  locModal.innerHTML = `<div id="awqat-loc-modal-box" class="cal-modal-sheet"></div>`;
  document.body.appendChild(locModal);

  const setModal = document.createElement('div');
  setModal.id = 'awqat-settings-modal';
  setModal.className = 'cal-modal-overlay hidden';
  setModal.onclick = e => { if (e.target === setModal) AwqatModule.closeSettingsModal(); };
  setModal.innerHTML = `<div id="awqat-settings-modal-box" class="cal-modal-sheet"></div>`;
  document.body.appendChild(setModal);

  const qiblaModal = document.createElement('div');
  qiblaModal.id = 'awqat-qibla-modal';
  qiblaModal.className = 'cal-modal-overlay hidden';
  qiblaModal.onclick = e => { if (e.target === qiblaModal) AwqatModule.closeQiblaModal(); };
  qiblaModal.innerHTML = `<div id="awqat-qibla-modal-box" class="cal-modal-sheet"></div>`;
  document.body.appendChild(qiblaModal);

  function ensureHomeCardPlacement() {
    const bodyWrap = document.querySelector('#home-screen .home-body-wrap');
    const dateCard = document.querySelector('#home-screen .date-card');
    if (!bodyWrap || !dateCard) return null;

    let wrap = document.getElementById('awqat-home-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'awqat-home-wrap';
      dateCard.insertAdjacentElement('afterend', wrap);
    } else if (dateCard.nextElementSibling !== wrap) {
      /* ہمیشہ تاریخ کارڈ کے فوراً نیچے اور القرآن الکریم پٹی سے اوپر رکھنا */
      dateCard.insertAdjacentElement('afterend', wrap);
    }
    return wrap;
  }

  function renderHomeCard() {
    const wrap = ensureHomeCardPlacement();
    if (!wrap) return;

    const cfg = loadCfg();
    const activeDt = getHomeActiveDate();
    const viewingToday = isSameCalDay(activeDt, new Date());
    const times = calculatePrayerHours(activeDt, cfg);
    const stInfo = getNowStatus(cfg);

    const cols = [
      { key: 'fajr',    name: 'فجر',   h: times.fajr },
      { key: 'sunrise', name: 'طلوع',  h: times.sunrise },
      { key: 'dhuhr',   name: 'ظہر',   h: times.dhuhr },
      { key: 'asr',     name: 'عصر',   h: times.asr },
      { key: 'maghrib', name: 'مغرب',  h: times.maghrib },
      { key: 'isha',    name: 'عشاء',  h: times.isha }
    ];

    const gridHtml = cols.map(c => {
      const cls = viewingToday
        ? (c.key === stInfo.currentKey ? 'is-current' : (c.key === stInfo.nextSlot.key ? 'is-next' : ''))
        : '';
      return `
        <div class="awq-home-slot ${cls}">
          <span class="awq-slot-name">${c.name}</span>
          <span class="awq-slot-time">${formatTime12(c.h, false)}</span>
        </div>`;
    }).join('');

    wrap.innerHTML = `
      <div class="awq-home-card" onclick="AwqatModule.open()">
        <div class="awq-home-top">
          <button type="button" class="awq-home-loc-btn" onclick="event.stopPropagation(); AwqatModule.openLocationModal()" title="شہر یا گاؤں تبدیل کریں">
            <span>📍</span>
            <span>${escHtml(cfg.cityName)}</span>
          </button>
          <div class="awq-home-next-txt">اگلی نماز: <strong>${stInfo.nextSlot.name}</strong></div>
          <span class="awq-home-cd-pill">
            <span id="awq-home-cd-num" class="awq-home-cd-num">${stInfo.hms}</span>
            <span>باقی</span>
          </span>
        </div>
        <div class="awq-home-grid">${gridHtml}</div>
      </div>
      <div class="awq-home-margin-line"></div>
    `;
  }

  function prayerIconSvg(kind) {
    if (kind === 'moon') {
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`;
    }
    if (kind === 'sunrise') {
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 18a5 5 0 00-10 0"/><line x1="12" y1="2" x2="12" y2="9"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/><line x1="23" y1="22" x2="1" y2="22"/><polyline points="8 6 12 2 16 6"/></svg>`;
    }
    if (kind === 'sunset') {
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 18a5 5 0 00-10 0"/><line x1="12" y1="9" x2="12" y2="2"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/><line x1="23" y1="22" x2="1" y2="22"/><polyline points="16 5 12 9 8 5"/></svg>`;
    }
    if (kind === 'zawal') {
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`;
    }
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
  }

  function renderFullPage() {
    const cfg = loadCfg();
    const times = calculatePrayerHours(awqatViewDate, cfg);
    const stInfo = getNowStatus(cfg);
    const isToday = isSameCalDay(awqatViewDate, new Date());
    const meth = METHODS[cfg.method] || METHODS.india;

    const hijriStr = (window.CalendarModule && typeof window.CalendarModule.formatHijriFull === 'function')
      ? window.CalendarModule.formatHijriFull(awqatViewDate)
      : '';
    const gregStr = (window.CalendarModule && typeof window.CalendarModule.formatGregFull === 'function')
      ? window.CalendarModule.formatGregFull(awqatViewDate)
      : awqatViewDate.toDateString();

    const rows = [
      { key: 'fajr',    name: 'فجر',                 sub: 'انتہائے سحری: ' + formatTime12(times.sehriEnd, true), time: formatTime12(times.fajr, true),    icon: 'sunrise' },
      { key: 'sunrise', name: 'طلوعِ آفتاب',         sub: 'اختتامِ وقتِ فجر',                                     time: formatTime12(times.sunrise, true), icon: 'sunrise' },
      { key: 'ishraq',  name: 'اشراق و چاشت',        sub: 'طلوع کے ۱۵ منٹ بعد اشراق کا آغاز',                     time: formatTime12(times.ishraq, true),  icon: 'sun' },
      { key: 'dahwa',   name: 'ضحوۂ کبریٰ',          sub: 'نصف النہارِ شرعی (روزے کی نیت کا آخری وقت)',           time: formatTime12(times.dahwa, true),   icon: 'sun' },
      { key: 'zawal',   name: 'زوال (ممنوعہ وقت)',    sub: 'نماز پڑھنا مکروہِ تحریمی ہے',                          time: formatTime12(times.zawalStart, false) + ' – ' + formatTime12(times.zawalEnd, true), icon: 'zawal', forbidden: true },
      { key: 'dhuhr',   name: 'ظہر',                 sub: 'زوال کے بعد ابتدائی وقت',                              time: formatTime12(times.dhuhr, true),   icon: 'sun' },
      { key: 'asr',     name: 'عصر',                 sub: cfg.madhab === 'shafi' ? 'مسلکِ شافعی (مثلِ اول)' : 'مسلکِ حنفی (مثلِ ثانی)', time: formatTime12(times.asr, true), icon: 'sun' },
      { key: 'maghrib', name: 'مغرب (افطار)',         sub: 'غروبِ آفتاب: ' + formatTime12(times.sunset, true),     time: formatTime12(times.maghrib, true), icon: 'sunset' },
      { key: 'isha',    name: 'عشاء',                sub: 'نصفِ شبِ شرعی: ' + formatTime12(times.midnight, true), time: formatTime12(times.isha, true),    icon: 'moon' }
    ];

    const listHtml = rows.map(r => {
      const isNext = isToday && r.key === stInfo.nextSlot.key;
      const isCurr = isToday && r.key === stInfo.currentKey && !r.forbidden;
      const rowCls = r.forbidden ? 'is-forbidden' : (isNext ? 'is-next' : (isCurr ? 'is-current' : ''));
      const badge = r.forbidden
        ? `<span class="awq-pill-tag awq-pill-forb">ممنوعہ وقت</span>`
        : (isNext ? `<span class="awq-pill-tag awq-pill-next">اگلی نماز</span>` : (isCurr ? `<span class="awq-pill-tag awq-pill-curr">موجودہ وقت</span>` : ''));

      return `
        <div class="awq-row ${rowCls}">
          <div class="awq-row-right">
            <div class="awq-row-icon">${prayerIconSvg(r.icon)}</div>
            <div class="awq-row-titles">
              <div class="awq-row-name-line">
                <span class="awq-row-name">${r.name}</span>
                ${badge}
              </div>
              <span class="awq-row-sub">${r.sub}</span>
            </div>
          </div>
          <div class="awq-row-time">${r.time}</div>
        </div>`;
    }).join('');

    awqatScr.innerHTML = `
      <div class="awq-hero">
        <svg class="awq-hero-svg" viewBox="0 0 430 220" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="awqGeo" width="44" height="44" patternUnits="userSpaceOnUse">
              <polygon points="22,3 27,17 41,22 27,27 22,41 17,27 3,22 17,17" fill="none" stroke="#E6C97A" stroke-width="0.65" opacity="0.16"/>
            </pattern>
            <linearGradient id="awqMihrabGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#E6C97A" stop-opacity="0.15"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          <rect width="430" height="220" fill="url(#awqGeo)" />
          <path d="M 15 220 L 15 112 C 15 76, 48 68, 86 50 C 132 29, 174 19, 215 6 C 256 19, 298 29, 344 50 C 382 68, 415 76, 415 112 L 415 220 Z"
                fill="url(#awqMihrabGlow)" stroke="#E6C97A" stroke-width="1.4" stroke-opacity="0.72"/>
          <path d="M 24 220 L 24 116 C 24 83, 55 75, 92 58 C 136 37, 176 28, 215 16 C 254 28, 294 37, 338 58 C 375 75, 406 83, 406 116 L 406 220"
                fill="none" stroke="#E6C97A" stroke-width="0.75" stroke-opacity="0.42"/>
          <circle cx="215" cy="7" r="2.8" fill="#F2D785" opacity="0.9"/>
        </svg>

        <div class="awq-hero-top">
          <button type="button" class="back-btn awq-hero-btn" onclick="AwqatModule.backHome()">&#8594; واپس</button>
          <div class="awq-hero-title">اوقاتِ صلاۃ</div>
          <button type="button" class="awq-hero-btn" onclick="AwqatModule.detectGpsLocation(false)" title="موجودہ لوکیشن سے اوقات تازہ کریں">
            ${gpsBusy ? '⏳' : '↻'} لوکیشن
          </button>
        </div>

        <div class="awq-hero-card">
          <div class="awq-hero-loc-side">
            <div class="awq-hero-city"><span>📍</span><span>${escHtml(cfg.cityName)}</span></div>
            <button type="button" class="awq-change-loc-pill" onclick="AwqatModule.openLocationModal()">لوکیشن بدلیں</button>
          </div>
          <div class="awq-hero-next-side">
            <div class="awq-hero-next-line">اگلی نماز: <strong>${stInfo.nextSlot.name}</strong> • <span dir="ltr">${formatTime12(stInfo.nextSlot.h, true)}</span></div>
            <div id="awq-page-cd-badge" class="awq-hero-cd-badge">${stInfo.urduCd}</div>
          </div>
        </div>
      </div>

      <div class="awq-body">
        <div class="awq-controls-row">
          <div class="awq-madhab-switch">
            <button type="button" class="awq-madhab-btn ${cfg.madhab !== 'shafi' ? 'active' : ''}" onclick="AwqatModule.setMadhab('hanafi')">حنفی</button>
            <button type="button" class="awq-madhab-btn ${cfg.madhab === 'shafi' ? 'active' : ''}" onclick="AwqatModule.setMadhab('shafi')">شافعی</button>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <button type="button" class="awq-qibla-btn" onclick="AwqatModule.openQiblaModal()">🧭 قبلہ نما</button>
            <button type="button" class="awq-settings-btn" onclick="AwqatModule.openSettingsModal()">⚙ ترتیبات</button>
          </div>
        </div>

        <div class="awq-date-bar">
          <button type="button" class="date-nav-btn" onclick="AwqatModule.changeDay(-1)" title="پچھلا دن">&#8250;</button>
          <div class="awq-date-center" onclick="AwqatModule.goToday()" title="آج کی تاریخ پر واپس جائیں">
            <span class="awq-date-hijri arabic-font">${hijriStr}</span>
            <span class="date-sep-line"></span>
            <span class="awq-date-greg">${gregStr}</span>
          </div>
          <button type="button" class="date-nav-btn" onclick="AwqatModule.changeDay(1)" title="اگلا دن">&#8249;</button>
        </div>

        <div class="awq-list">${listHtml}</div>

        <div class="awq-footer-note">
          معیاری وقت: <strong>${cfg.tz === 5.5 ? 'ہندوستان (IST)' : 'مقامی وقت'}</strong> • طریقۂ حساب: <strong>${meth.name}</strong> • <strong>${cfg.madhab === 'shafi' ? 'شافعی' : 'حنفی'}</strong><br>
          <button type="button" class="awq-footer-link" onclick="AwqatModule.openLocationModal()">گاؤں یا شہر تبدیل کریں</button>
          &nbsp;•&nbsp;
          <button type="button" class="awq-footer-link" onclick="AwqatModule.openSettingsModal()">± منٹ تصحیح</button>
        </div>
      </div>
    `;
  }

  /* ========= لوکیشن انتخاب موڈل (GPS + آف لائن فہرست + آن لائن ہر گاؤں کی تلاش) ========= */
  function buildLocationResultsHtml(q) {
    const cfg = loadCfg();
    const saved = loadSavedPlaces();
    const qTrim = String(q || '').trim();
    const qLow = qTrim.toLowerCase();

    const filteredOffline = OFFLINE_PLACES.filter(p => {
      if (!qLow) return true;
      return p.name.toLowerCase().includes(qLow) || (p.en && p.en.toLowerCase().includes(qLow)) || (p.sub && p.sub.toLowerCase().includes(qLow));
    }).slice(0, qTrim ? 25 : 18);

    const savedHtml = saved.length ? `
      <div>
        <div class="cal-field-lbl">پسندیدہ / محفوظ مقامات (ایک کلک میں بدلیں)</div>
        <div class="awq-saved-chips">
          ${saved.map((p, idx) => `
            <span class="awq-saved-chip ${p.name === cfg.cityName ? 'active' : ''}" onclick="AwqatModule.selectSavedPlace(${idx})">
              <span>📍 ${escHtml(p.name)}</span>
              <button type="button" class="awq-saved-del" onclick="event.stopPropagation(); AwqatModule.removeSavedPlace(${idx})" title="حذف">&times;</button>
            </span>
          `).join('')}
        </div>
      </div>
    ` : '';

    const onlineHtml = onlineSearchResults.length ? `
      <div>
        <div class="cal-field-lbl">🌐 آن لائن تلاش کے نتائج (محفوظ کرنے کے بعد آف لائن چلیں گے)</div>
        <div class="awq-city-list" style="max-height:150px;">
          ${onlineSearchResults.map((r, idx) => `
            <button type="button" class="awq-city-item" onclick="AwqatModule.selectOnlineResult(${idx})">
              <div>
                <span class="awq-city-main">${escHtml(r.name)}</span>
                <span class="awq-city-sub">${escHtml(r.sub)}</span>
              </div>
              <span class="awq-city-badge">منتخب کریں</span>
            </button>
          `).join('')}
        </div>
      </div>
    ` : '';

    const offlineListHtml = filteredOffline.length
      ? filteredOffline.map(p => {
          const origIdx = OFFLINE_PLACES.indexOf(p);
          return `
            <button type="button" class="awq-city-item" onclick="AwqatModule.selectOfflinePlace(${origIdx})">
              <div>
                <span class="awq-city-main">${escHtml(p.name)}</span>
                <span class="awq-city-sub">${escHtml(p.sub)}</span>
              </div>
              <span class="awq-city-badge">${p.name === cfg.cityName ? '✓ موجودہ' : 'آف لائن'}</span>
            </button>`;
        }).join('')
      : `<div class="awq-status-note">آف لائن فہرست میں «${escHtml(qTrim)}» نہیں ملا۔ اوپر دیے گئے <strong>«آن لائن تلاش کریں»</strong> بٹن سے دنیا کا کوئی بھی گاؤں تلاش کریں۔</div>`;

    return `
      ${onlineSearchStatus ? `<div class="awq-status-note">${escHtml(onlineSearchStatus)}</div>` : ''}
      ${qTrim.length >= 2 ? `<button type="button" class="awq-online-btn" ${onlineSearchBusy ? 'disabled' : ''} onclick="AwqatModule.searchVillageOnline()">${onlineSearchBusy ? '⏳ تلاش جاری ہے...' : '🌐 «' + escHtml(qTrim) + '» کو آن لائن نقشے پر تلاش کریں (ہر چھوٹا گاؤں)'}</button>` : ''}
      ${onlineHtml}
      ${savedHtml}
      <div>
        <div class="cal-field-lbl">آف لائن شہروں اور قصبوں کی فہرست</div>
        <div class="awq-city-list">${offlineListHtml}</div>
      </div>
    `;
  }

  function renderLocationResultsOnly(q) {
    const dyn = document.getElementById('awq-loc-dynamic-results');
    const gpsBtn = document.getElementById('awq-gps-action-btn');
    if (gpsBtn) {
      gpsBtn.disabled = !!gpsBusy;
      gpsBtn.innerHTML = `<span>${gpsBusy ? '⏳ لوکیشن حاصل کی جا رہی ہے...' : '📍 موجودہ لوکیشن لیں (GPS)'}</span>`;
    }
    if (dyn) {
      dyn.innerHTML = buildLocationResultsHtml(q);
      return true;
    }
    return false;
  }

  function renderLocationModal(queryText) {
    const cfg = loadCfg();
    const existingInp = document.getElementById('awq-loc-search');
    const q = (queryText !== undefined ? queryText : (existingInp ? existingInp.value : '')).trim();
    if (existingInp && renderLocationResultsOnly(q)) {
      return;
    }

    document.getElementById('awqat-loc-modal-box').innerHTML = `
      <div class="cal-modal-head">
        <span class="cal-modal-title">📍 اپنا گاؤں یا شہر منتخب کریں</span>
        <button type="button" class="cal-modal-close" onclick="AwqatModule.closeLocationModal()">&times;</button>
      </div>

      <button type="button" id="awq-gps-action-btn" class="awq-gps-btn" ${gpsBusy ? 'disabled' : ''} onclick="AwqatModule.detectGpsLocation(true)">
        <span>${gpsBusy ? '⏳ لوکیشن حاصل کی جا رہی ہے...' : '📍 موجودہ لوکیشن لیں (GPS)'}</span>
      </button>

      <div>
        <label class="cal-field-lbl" for="awq-loc-search">گاؤں، قصبہ یا شہر تلاش کریں (اردو یا انگریزی)</label>
        <div class="awq-search-row">
          <input id="awq-loc-search" class="cal-inp" type="text" placeholder="مثلاً: Sosale، Mysuru، بنگلور، دیوبند..." value="${escHtml(q)}" oninput="AwqatModule.onLocationSearchInput(this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault(); AwqatModule.searchVillageOnline();}" />
          <button type="button" class="awq-search-btn" onclick="AwqatModule.searchVillageOnline()">تلاش</button>
        </div>
      </div>

      <div id="awq-loc-dynamic-results" style="display:flex; flex-direction:column; gap:10px;">
        ${buildLocationResultsHtml(q)}
      </div>

      <button type="button" class="cal-detail-toggle" onclick="document.getElementById('awq-manual-coords').classList.toggle('hidden')">
        <span>🧭 دستی عرض و طولِ بلد (Coordinates) درج کریں</span>
        <span>▼</span>
      </button>
      <div id="awq-manual-coords" class="cal-detail-box hidden">
        <input id="awq-man-name" class="cal-inp" type="text" placeholder="گاؤں یا علاقے کا نام" value="${escHtml(cfg.cityName)}" />
        <div style="display:flex; gap:6px;">
          <input id="awq-man-lat" class="cal-inp" type="number" step="0.0001" placeholder="Latitude (مثلاً 12.21)" value="${cfg.lat}" style="direction:ltr;" />
          <input id="awq-man-lon" class="cal-inp" type="number" step="0.0001" placeholder="Longitude (مثلاً 76.90)" value="${cfg.lon}" style="direction:ltr;" />
        </div>
        <button type="button" class="btn-primary" onclick="AwqatModule.saveManualCoords()">محفوظ کریں</button>
      </div>
    `;
  }

  /* ========= ترتیبات اور ± منٹ تصحیح موڈل ========= */
  function renderSettingsModal() {
    const cfg = loadCfg();
    const methHtml = Object.values(METHODS).map(m => `
      <div class="awq-method-opt ${cfg.method === m.id ? 'active' : ''}" onclick="AwqatModule.setMethod('${m.id}')">
        <span>${m.name}</span>
        <span>${cfg.method === m.id ? '✓' : ''}</span>
      </div>
    `).join('');

    const adjItems = [
      ['fajr', 'فجر'],
      ['dhuhr', 'ظہر'],
      ['asr', 'عصر'],
      ['maghrib', 'مغرب'],
      ['isha', 'عشاء']
    ];

    const adjHtml = adjItems.map(([k, lbl]) => {
      const v = Number((cfg.adj && cfg.adj[k]) || 0);
      const sign = v > 0 ? '+' : '';
      return `
        <div class="awq-adj-row">
          <span>${lbl}</span>
          <div class="awq-adj-ctrl">
            <button type="button" class="awq-adj-btn" onclick="AwqatModule.adjustMinutes('${k}', -1)">−</button>
            <span class="awq-adj-val">${sign}${v}m</span>
            <button type="button" class="awq-adj-btn" onclick="AwqatModule.adjustMinutes('${k}', 1)">+</button>
          </div>
        </div>`;
    }).join('');

    document.getElementById('awqat-settings-modal-box').innerHTML = `
      <div class="cal-modal-head">
        <span class="cal-modal-title">⚙ اوقاتِ صلاۃ کی ترتیبات</span>
        <button type="button" class="cal-modal-close" onclick="AwqatModule.closeSettingsModal()">&times;</button>
      </div>

      <div class="awq-set-section">
        <div class="awq-set-title">حسابی طریقہ (Calculation Method)</div>
        ${methHtml}
      </div>

      <div class="awq-set-section">
        <div class="awq-toggle-row">
          <div>
            <div>سفر میں لوکیشن خود اپڈیٹ ہو</div>
            <div style="font-size:11px; font-weight:500; color:#63766B; margin-top:2px;">۵ کلومیٹر سے زیادہ سفر پر ایپ کھلتے ہی نئے گاؤں کے اوقات لگ جائیں</div>
          </div>
          <button type="button" class="awq-toggle-pill ${cfg.autoTravel ? 'on' : ''}" onclick="AwqatModule.toggleAutoTravel()">${cfg.autoTravel ? 'آن ہے' : 'بند ہے'}</button>
        </div>
      </div>

      <div class="awq-set-section">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <span class="awq-set-title">مقامی مسجد کے مطابق تصحیح (± منٹ)</span>
          <button type="button" class="cal-moon-reset-link" onclick="AwqatModule.resetAdjustments()">سب صفر کریں</button>
        </div>
        ${adjHtml}
      </div>

      <button type="button" class="btn-primary" onclick="AwqatModule.closeSettingsModal()">محفوظ ہو گیا — بند کریں</button>
    `;
  }

  /* ========= قبلہ نما کمپاس (مکمل آف لائن حساب + لائیو سینسر) ========= */
  let qiblaSensorActive = false;
  let qiblaHeading = null;
  let qiblaListenerRef = null;

  function calcQiblaInfo(lat, lon) {
    const kLat = dtr(21.422487);
    const kLon = dtr(39.826206);
    const p1 = dtr(lat);
    const l1 = dtr(lon);
    const dl = kLon - l1;
    const y = Math.sin(dl);
    const x = Math.cos(p1) * Math.tan(kLat) - Math.sin(p1) * Math.cos(dl);
    const bearing = (rtd(Math.atan2(y, x)) + 360) % 360;
    const distKm = Math.round(haversineKm(lat, lon, 21.422487, 39.826206));
    const dirs = ['شمال', 'شمال مشرق', 'مشرق', 'جنوب مشرق', 'جنوب', 'جنوب مغرب', 'مغرب', 'شمال مغرب'];
    const dirLabel = dirs[Math.round(bearing / 45) % 8];
    return { bearing, distKm, dirLabel };
  }

  function updateQiblaVisuals() {
    const dial = document.getElementById('awq-compass-dial');
    const ring = document.getElementById('awq-compass-ring');
    const stEl = document.getElementById('awq-qibla-status');
    const hdgEl = document.getElementById('awq-qibla-hdg-txt');
    if (!dial || !ring || !stEl) return;

    const cfg = loadCfg();
    const info = calcQiblaInfo(Number(cfg.lat), Number(cfg.lon));
    if (qiblaHeading === null || isNaN(qiblaHeading)) {
      dial.style.transform = 'rotate(0deg)';
      ring.classList.remove('aligned');
      stEl.classList.remove('aligned');
      stEl.textContent = 'فون کو سیدھا رکھ کر آہستہ گھمائیں (قبلہ: ' + toUr(Math.round(info.bearing)) + '° ' + info.dirLabel + ')';
      return;
    }

    const rotDeg = ((info.bearing - qiblaHeading + 540) % 360) - 180;
    dial.style.transform = 'rotate(' + rotDeg.toFixed(1) + 'deg)';
    let diff = rotDeg;
    const absDiff = Math.abs(diff);
    if (hdgEl) hdgEl.textContent = toUr(Math.round(qiblaHeading)) + '°';

    if (absDiff <= 6) {
      ring.classList.add('aligned');
      stEl.classList.add('aligned');
      stEl.textContent = '✓ ماشاء اللہ! قبلہ کی درست سمت مل گئی';
    } else {
      ring.classList.remove('aligned');
      stEl.classList.remove('aligned');
      stEl.textContent = diff > 0
        ? ('فون کو ' + toUr(Math.round(absDiff)) + '° دائیں جانب گھمائیں ↻')
        : ('فون کو ' + toUr(Math.round(absDiff)) + '° بائیں جانب گھمائیں ↺');
    }
  }

  function stopQiblaSensor() {
    if (qiblaListenerRef) {
      window.removeEventListener('deviceorientationabsolute', qiblaListenerRef, true);
      window.removeEventListener('deviceorientation', qiblaListenerRef, true);
      qiblaListenerRef = null;
    }
    qiblaSensorActive = false;
  }

  function startQiblaSensor() {
    stopQiblaSensor();
    const onOrient = function (ev) {
      let hdg = null;
      if (typeof ev.webkitCompassHeading === 'number' && !isNaN(ev.webkitCompassHeading)) {
        hdg = ev.webkitCompassHeading;
      } else if (typeof ev.alpha === 'number' && !isNaN(ev.alpha)) {
        hdg = (360 - ev.alpha) % 360;
      }
      if (hdg !== null) {
        qiblaHeading = hdg;
        updateQiblaVisuals();
      }
    };
    qiblaListenerRef = onOrient;
    qiblaSensorActive = true;
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission().then(res => {
        if (res === 'granted') {
          window.addEventListener('deviceorientation', onOrient, true);
        }
      }).catch(() => {});
    } else {
      window.addEventListener('deviceorientationabsolute', onOrient, true);
      window.addEventListener('deviceorientation', onOrient, true);
    }
  }

  function renderQiblaModal() {
    const cfg = loadCfg();
    const info = calcQiblaInfo(Number(cfg.lat), Number(cfg.lon));
    const qDeg = info.bearing.toFixed(1);

    document.getElementById('awqat-qibla-modal-box').innerHTML = `
      <div class="cal-modal-head">
        <span class="cal-modal-title">🧭 قبلہ نما (سمتِ قبلہ)</span>
        <button type="button" class="cal-modal-close" onclick="AwqatModule.closeQiblaModal()">&times;</button>
      </div>

      <div class="awq-qibla-stage">
        <div style="font-size:12px; color:#0F5132; font-weight:700;">▲ فون کا اوپری سرا اس طرف رکھیں</div>
        <div id="awq-compass-ring" class="awq-compass-ring">
          <div id="awq-compass-dial" class="awq-compass-dial">
            <svg viewBox="0 0 220 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <circle cx="110" cy="110" r="96" fill="none" stroke="#E6C97A" stroke-width="1" stroke-dasharray="3 5" opacity="0.55"/>
              <text x="110" y="25" text-anchor="middle" fill="#F87171" font-size="14" font-weight="800">N شمال</text>
              <text x="110" y="206" text-anchor="middle" fill="#D5E8DC" font-size="12" font-weight="700">S جنوب</text>
              <text x="197" y="114" text-anchor="middle" fill="#D5E8DC" font-size="12" font-weight="700">E</text>
              <text x="23" y="114" text-anchor="middle" fill="#D5E8DC" font-size="12" font-weight="700">W</text>
              <g>
                <line x1="110" y1="110" x2="110" y2="34" stroke="#F4D88A" stroke-width="4" stroke-linecap="round"/>
                <polygon points="110,24 101,44 119,44" fill="#F4D88A"/>
                <rect x="102" y="45" width="16" height="16" rx="3" fill="#111827" stroke="#F4D88A" stroke-width="1.6"/>
                <line x1="102" y1="50" x2="118" y2="50" stroke="#F4D88A" stroke-width="1.5"/>
              </g>
              <circle cx="110" cy="110" r="7" fill="#F4D88A" stroke="#0B3E26" stroke-width="2"/>
            </svg>
          </div>
        </div>
        <div id="awq-qibla-status" class="awq-qibla-status">قبلہ کی سمت: ${toUr(Math.round(info.bearing))}° (${info.dirLabel})</div>
      </div>

      <div class="awq-qibla-meta">
        <div class="awq-qibla-stat">
          <small>زاویۂ قبلہ (${escHtml(cfg.cityName)})</small>
          <strong>${toUr(Math.round(info.bearing))}° • ${info.dirLabel}</strong>
        </div>
        <div class="awq-qibla-stat">
          <small>خانہ کعبہ سے فاصلہ</small>
          <strong>${toUr(info.distKm)} کلومیٹر</strong>
        </div>
      </div>

      <div class="awq-status-note" style="text-align:center;">
        درست سمت کے لیے موبائل کو زمین کے متوازی سیدھا رکھیں اور مقناطیس یا لوہے سے دور رہیں۔ (موجودہ رخ: <strong id="awq-qibla-hdg-txt">—</strong>)
      </div>

      <button type="button" class="btn-primary" onclick="AwqatModule.closeQiblaModal()">بند کریں</button>
    `;
  }

  function applyPlaceAndSave(place, toastText) {
    const cfg = loadCfg();
    cfg.cityName = place.name;
    cfg.subName = place.sub || '';
    cfg.lat = Number(place.lat);
    cfg.lon = Number(place.lon);
    cfg.tz = typeof place.tz === 'number' ? place.tz : getDeviceTzOffset();
    cfg.userPicked = true;
    saveCfg(cfg);
    savePlaceToHistory(place);
    renderHomeCard();
    if (!awqatScr.classList.contains('hidden')) renderFullPage();
    if (toastText) notifyMsg(toastText);
  }

  async function reverseGeocodeVillage(lat, lon) {
    try {
      const url = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=' + encodeURIComponent(lat) + '&lon=' + encodeURIComponent(lon) + '&accept-language=ur,en';
      const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
      if (res && res.ok) {
        const d = await res.json();
        const a = d.address || {};
        const name = a.village || a.town || a.suburb || a.city_district || a.city || a.county || a.state_district || '';
        const sub = [a.county || a.state_district || '', a.state || ''].filter(Boolean).join('، ');
        if (name) return { name, sub };
      }
    } catch (e) {}
    const near = findNearestOfflinePlace(lat, lon);
    if (near.distKm <= 35) {
      return { name: near.place.name + ' (قریب)', sub: near.place.sub };
    }
    return { name: 'موجودہ مقام (' + lat.toFixed(2) + ', ' + lon.toFixed(2) + ')', sub: 'GPS لوکیشن' };
  }

  function hideOtherScreensForAwqat() {
    document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
      if (!el.id || el.id === 'awqat-screen' || el.id === 'lock-screen') return;
      el.classList.add('hidden');
    });
  }

  let lastCountdownMinuteKey = '';
  function tickLiveCountdowns() {
    const homeEl = document.getElementById('home-screen');
    const homeVisible = homeEl && !homeEl.classList.contains('hidden');
    const pageVisible = !awqatScr.classList.contains('hidden');
    if (!homeVisible && !pageVisible) return;

    const cfg = loadCfg();
    const stInfo = getNowStatus(cfg);
    const minKey = stInfo.currentKey + '_' + stInfo.nextSlot.key + '_' + new Date().toDateString();

    if (lastCountdownMinuteKey && minKey !== lastCountdownMinuteKey) {
      lastCountdownMinuteKey = minKey;
      if (homeVisible) renderHomeCard();
      if (pageVisible) renderFullPage();
      return;
    }
    lastCountdownMinuteKey = minKey;

    const homeCd = document.getElementById('awq-home-cd-num');
    if (homeCd) homeCd.textContent = stInfo.hms;

    const pageCd = document.getElementById('awq-page-cd-badge');
    if (pageCd) pageCd.textContent = stInfo.urduCd;
  }

  window.AwqatModule = {
    open() {
      awqatViewDate = new Date();
      hideOtherScreensForAwqat();
      awqatScr.classList.remove('hidden');
      renderFullPage();
      window.scrollTo(0, 0);
    },
    backHome() {
      awqatScr.classList.add('hidden');
      const home = document.getElementById('home-screen');
      if (home) home.classList.remove('hidden');
      renderHomeCard();
    },
    hide() {
      awqatScr.classList.add('hidden');
    },
    syncHomeCard() {
      renderHomeCard();
    },
    refreshIfOpen() {
      if (!awqatScr.classList.contains('hidden')) renderFullPage();
    },
    changeDay(delta) {
      awqatViewDate = new Date(awqatViewDate.getFullYear(), awqatViewDate.getMonth(), awqatViewDate.getDate() + delta, 12, 0, 0);
      renderFullPage();
    },
    goToday() {
      awqatViewDate = new Date();
      renderFullPage();
      notifyMsg('آج کے اوقاتِ صلاۃ دکھائے جا رہے ہیں۔');
    },
    setMadhab(m) {
      const cfg = loadCfg();
      cfg.madhab = (m === 'shafi') ? 'shafi' : 'hanafi';
      saveCfg(cfg);
      renderHomeCard();
      renderFullPage();
      notifyMsg(cfg.madhab === 'shafi' ? 'مسلکِ شافعی (مثلِ اول) منتخب ہو گیا۔' : 'مسلکِ حنفی (مثلِ ثانی) منتخب ہو گیا۔');
    },
    openLocationModal() {
      onlineSearchResults = [];
      onlineSearchStatus = '';
      document.getElementById('awqat-loc-modal-box').innerHTML = '';
      renderLocationModal('');
      locModal.classList.remove('hidden');
    },
    closeLocationModal() {
      locModal.classList.add('hidden');
    },
    onLocationSearchInput(val) {
      onlineSearchStatus = '';
      renderLocationResultsOnly(val);
    },
    selectOfflinePlace(idx) {
      const p = OFFLINE_PLACES[idx];
      if (!p) return;
      applyPlaceAndSave(p, 'لوکیشن «' + p.name + '» پر محفوظ ہو گئی (اب آف لائن چلے گی)۔');
      this.closeLocationModal();
    },
    selectSavedPlace(idx) {
      const saved = loadSavedPlaces();
      const p = saved[idx];
      if (!p) return;
      applyPlaceAndSave(p, 'لوکیشن «' + p.name + '» پر تبدیل ہو گئی۔');
      this.closeLocationModal();
    },
    removeSavedPlace(idx) {
      const saved = loadSavedPlaces();
      saved.splice(idx, 1);
      localStorage.setItem(KEY_AWQAT_SAVED, JSON.stringify(saved));
      renderLocationModal();
    },
    async searchVillageOnline() {
      const inp = document.getElementById('awq-loc-search');
      const q = inp ? inp.value.trim() : '';
      if (q.length < 2) {
        notifyMsg('براہِ کرم گاؤں یا شہر کا کم از کم ۲ حروف کا نام لکھیں۔');
        return;
      }
      if (!navigator.onLine) {
        onlineSearchStatus = 'اس وقت انٹرنیٹ بند ہے۔ نیچے دی گئی آف لائن فہرست سے قریبی شہر منتخب کریں یا انٹرنیٹ آن کر کے تلاش کریں۔';
        renderLocationModal(q);
        return;
      }
      onlineSearchBusy = true;
      onlineSearchStatus = 'گاؤں/شہر تلاش کیا جا رہا ہے...';
      renderLocationModal(q);
      try {
        const url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&addressdetails=1&accept-language=ur,en&q=' + encodeURIComponent(q);
        const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const list = await res.json();
        onlineSearchResults = (Array.isArray(list) ? list : []).map(item => {
          const a = item.address || {};
          const shortName = a.village || a.town || a.city || a.suburb || (item.display_name || '').split(',')[0].trim();
          const sub = [a.county || a.state_district || '', a.state || '', a.country || ''].filter(Boolean).join('، ');
          return {
            name: shortName || q,
            sub: sub || item.display_name || '',
            lat: parseFloat(item.lat),
            lon: parseFloat(item.lon),
            tz: (a.country_code && a.country_code.toLowerCase() === 'in') ? 5.5 : getDeviceTzOffset()
          };
        }).filter(x => !isNaN(x.lat) && !isNaN(x.lon));

        onlineSearchStatus = onlineSearchResults.length
          ? 'نتائج مل گئے ہیں؛ اپنے گاؤں پر کلک کریں تاکہ وہ مستقل آف لائن محفوظ ہو جائے۔'
          : 'اس نام سے کوئی جگہ نہیں ملی، براہِ کرم انگریزی اسپیلنگ کے ساتھ گاؤں + ضلع کا نام لکھ کر تلاش کریں (مثلاً: Sosale Mysuru)۔';
      } catch (e) {
        onlineSearchStatus = 'تلاش میں نیٹ ورک رکاوٹ آئی، براہِ کرم دوبارہ کوشش کریں یا آف لائن فہرست استعمال کریں۔';
      } finally {
        onlineSearchBusy = false;
        renderLocationModal(q);
      }
    },
    selectOnlineResult(idx) {
      const r = onlineSearchResults[idx];
      if (!r) return;
      applyPlaceAndSave(r, '«' + r.name + '» مستقل محفوظ ہو گیا؛ اب یہ آف لائن کام کرے گا۔');
      this.closeLocationModal();
    },
    saveManualCoords() {
      const name = (document.getElementById('awq-man-name') ? document.getElementById('awq-man-name').value : '').trim() || 'میرا مقام';
      const lat = parseFloat(document.getElementById('awq-man-lat') ? document.getElementById('awq-man-lat').value : '');
      const lon = parseFloat(document.getElementById('awq-man-lon') ? document.getElementById('awq-man-lon').value : '');
      if (isNaN(lat) || isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
        notifyMsg('درست عرض و طولِ بلد (Latitude / Longitude) درج کریں۔');
        return;
      }
      applyPlaceAndSave({ name, sub: 'دستی مقام', lat, lon, tz: getDeviceTzOffset() }, 'مقام «' + name + '» محفوظ ہو گیا۔');
      this.closeLocationModal();
    },
    detectGpsLocation(fromModal, silent) {
      if (!navigator.geolocation) {
        if (!silent) {
          onlineSearchStatus = 'اس ڈیوائس پر GPS دستیاب نہیں ہے؛ نیچے اپنا گاؤں یا شہر لکھ کر منتخب کریں۔';
          if (fromModal) renderLocationModal();
          notifyMsg('GPS دستیاب نہیں؛ دستی تلاش سے گاؤں منتخب کریں۔');
        }
        return;
      }
      gpsBusy = true;
      if (fromModal) renderLocationModal();
      if (!awqatScr.classList.contains('hidden')) renderFullPage();

      navigator.geolocation.getCurrentPosition(
        async pos => {
          try {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            const cfg = loadCfg();
            if (silent && haversineKm(cfg.lat, cfg.lon, lat, lon) < 5) {
              return;
            }
            const info = await reverseGeocodeVillage(lat, lon);
            applyPlaceAndSave(
              { name: info.name, sub: info.sub, lat, lon, tz: getDeviceTzOffset() },
              silent ? ('نئی لوکیشن «' + info.name + '» کے اوقات اپ ڈیٹ ہو گئے۔') : ('موجودہ لوکیشن «' + info.name + '» محفوظ ہو گئی۔')
            );
            if (fromModal) this.closeLocationModal();
          } finally {
            gpsBusy = false;
            if (!awqatScr.classList.contains('hidden')) renderFullPage();
          }
        },
        err => {
          gpsBusy = false;
          if (!silent) {
            const msg = 'فون کی GPS اجازت بند ہے یا سگنل کمزور ہے۔ براہِ کرم نیچے اپنے گاؤں/شہر کا نام لکھ کر «تلاش» دبائیں۔';
            onlineSearchStatus = msg;
            if (fromModal) renderLocationModal();
            else {
              this.openLocationModal();
              onlineSearchStatus = msg;
              renderLocationModal();
            }
            notifyMsg('GPS بند ہے؛ اپنا گاؤں یا شہر تلاش کر کے منتخب کریں۔');
          }
          if (!awqatScr.classList.contains('hidden')) renderFullPage();
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
      );
    },
    openSettingsModal() {
      renderSettingsModal();
      setModal.classList.remove('hidden');
    },
    closeSettingsModal() {
      setModal.classList.add('hidden');
    },
    openQiblaModal() {
      qiblaHeading = null;
      renderQiblaModal();
      qiblaModal.classList.remove('hidden');
      startQiblaSensor();
      setTimeout(updateQiblaVisuals, 100);
    },
    closeQiblaModal() {
      stopQiblaSensor();
      qiblaModal.classList.add('hidden');
    },
    setMethod(id) {
      if (!METHODS[id]) return;
      const cfg = loadCfg();
      cfg.method = id;
      saveCfg(cfg);
      renderSettingsModal();
      renderHomeCard();
      if (!awqatScr.classList.contains('hidden')) renderFullPage();
      notifyMsg('حسابی طریقہ تبدیل ہو گیا۔');
    },
    toggleAutoTravel() {
      const cfg = loadCfg();
      cfg.autoTravel = !cfg.autoTravel;
      saveCfg(cfg);
      renderSettingsModal();
      notifyMsg(cfg.autoTravel ? 'سفر میں خودکار لوکیشن اپڈیٹ آن ہو گیا۔' : 'خودکار لوکیشن اپڈیٹ بند کر دیا گیا۔');
    },
    adjustMinutes(key, delta) {
      const cfg = loadCfg();
      cfg.adj = cfg.adj || { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
      cfg.adj[key] = Math.max(-15, Math.min(15, (Number(cfg.adj[key]) || 0) + delta));
      saveCfg(cfg);
      renderSettingsModal();
      renderHomeCard();
      if (!awqatScr.classList.contains('hidden')) renderFullPage();
    },
    resetAdjustments() {
      const cfg = loadCfg();
      cfg.adj = { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
      saveCfg(cfg);
      renderSettingsModal();
      renderHomeCard();
      if (!awqatScr.classList.contains('hidden')) renderFullPage();
      notifyMsg('تمام اوقات کی ± منٹ تصحیح صفر کر دی گئی۔');
    }
  };

  /* quran.js یا دیگر ماڈیولز کے لوڈ ہونے پر بھی اوقاتِ صلاۃ کارڈ کو تاریخ کے فوراً نیچے رکھنا */
  function attachPlacementObserver() {
    const bodyWrap = document.querySelector('#home-screen .home-body-wrap');
    if (!bodyWrap || bodyWrap.dataset.awqObs) return;
    bodyWrap.dataset.awqObs = '1';
    const obs = new MutationObserver(() => {
      const dateCard = document.querySelector('#home-screen .date-card');
      const wrap = document.getElementById('awqat-home-wrap');
      if (dateCard && wrap && dateCard.nextElementSibling !== wrap) {
        dateCard.insertAdjacentElement('afterend', wrap);
      }
    });
    obs.observe(bodyWrap, { childList: true });
  }

  /* لاگ آؤٹ یا دوسرے ماڈیول کھلنے پر اوقات صفحہ چھپانا */
  const origLogout2 = window.logoutApp;
  window.logoutApp = function () {
    AwqatModule.hide();
    AwqatModule.closeLocationModal();
    AwqatModule.closeSettingsModal();
    AwqatModule.closeQiblaModal();
    if (typeof origLogout2 === 'function') origLogout2();
  };
  const origOpenMod2 = window.openModule;
  window.openModule = function (name) {
    AwqatModule.hide();
    if (typeof origOpenMod2 === 'function') origOpenMod2(name);
  };

  function bootAwqat() {
    renderHomeCard();
    attachPlacementObserver();
    const cfg = loadCfg();
    if (cfg.autoTravel) {
      setTimeout(() => AwqatModule.detectGpsLocation(false, true), 1500);
    }
  }

  setTimeout(bootAwqat, 90);
  setTimeout(ensureHomeCardPlacement, 600);
  setTimeout(ensureHomeCardPlacement, 1600);
  setInterval(tickLiveCountdowns, 1000);
})();
