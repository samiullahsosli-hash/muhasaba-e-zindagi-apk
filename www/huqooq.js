(function () {
  const oldStyle = document.getElementById('huqooq-module-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'huqooq-module-styles';
  style.textContent = `
    #huqooq-screen, #huqooq-detail-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: #F6F4EE;
      width: 100%;
    }
    #huqooq-screen { padding-bottom: 44px; }
    #huqooq-detail-screen { padding-bottom: 90px; }

    /* ہوم اسکرین پر ایڈمن سیکشن سے ٹھیک پہلے سلیقہ مند اور قدرے موٹا کارڈ */
    .hq-home-card-btn {
      position: relative;
      width: 100%;
      min-height: 62px;
      margin: 2px 0;
      padding: 15px 18px;
      border-radius: 18px;
      border: 1.5px solid rgba(212, 180, 94, 0.85);
      border-bottom: 3.5px solid #CBB57F;
      background: linear-gradient(155deg, #0D4B2E 0%, #0B4026 55%, #072B19 100%);
      color: #FDF5DF;
      font-family: inherit;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      box-shadow: 0 6px 18px rgba(10, 52, 32, 0.2), inset 0 1px 0 rgba(255, 245, 210, 0.25);
      overflow: hidden;
    }
    .hq-home-card-btn:hover { filter: brightness(1.05); }
    .hq-home-card-title {
      font-size: 17.5px;
      font-weight: 800;
      color: #FDF5DF;
      line-height: 1.35;
      position: relative;
      z-index: 2;
    }
    .hq-ornament {
      color: #E6C97A;
      font-size: 14px;
      opacity: 0.92;
      position: relative;
      z-index: 2;
      user-select: none;
    }

    /* محراب نما سبز و سنہری ہیڈر */
    .hq-mihrab-wrap { padding: 10px 13px 0; }
    .hq-mihrab-header {
      position: relative;
      background: linear-gradient(160deg, #0D4B2E 0%, #0B4026 58%, #072B19 100%);
      color: #FFFFFF;
      padding: 10px 13px 14px;
      border-radius: 22px;
      border: 1.5px solid rgba(226, 198, 120, 0.58);
      box-shadow: 0 8px 22px rgba(10, 52, 32, 0.18);
      overflow: hidden;
    }
    .hq-mihrab-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
    .hq-mihrab-top { position: relative; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .hq-hdr-pill {
      position: relative;
      z-index: 6;
      background: rgba(255, 255, 255, 0.14);
      color: #FAF1D8;
      border: 1px solid rgba(230, 201, 122, 0.5);
      border-radius: 999px;
      padding: 5px 13px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }
    .hq-hdr-pill:hover { background: rgba(255, 255, 255, 0.24); }
    .hq-hdr-pill.gold { background: #FAF4E3; color: #0F5132; border-color: rgba(212, 180, 94, 0.8); }
    .hq-mihrab-center { position: relative; z-index: 3; text-align: center; padding: 4px 16px 2px; display: flex; flex-direction: column; align-items: center; gap: 2px; }
    .hq-mihrab-title { font-family: 'GandharaSuls', 'IBM Plex Sans Arabic', sans-serif; font-size: 24px; font-weight: 700; color: #FDF5DF; line-height: 1.25; text-shadow: 0 2px 8px rgba(0,0,0,0.25); }
    .hq-mihrab-sub { font-size: 11px; color: rgba(248, 232, 184, 0.9); font-weight: 500; }

    .hq-body { padding: 11px 13px 16px; display: flex; flex-direction: column; gap: 11px; flex: 1; }

    /* مجموعی خلاصہ کارڈ (دینا ہے / لینا ہے) */
    .hq-summary {
      background: linear-gradient(180deg, #FFFDF8 0%, #FAF4E5 100%);
      border: 1.2px solid #D5BF86;
      border-radius: 18px;
      padding: 13px 10px;
      display: grid;
      grid-template-columns: 1fr 1px 1fr;
      align-items: center;
      box-shadow: 0 4px 14px rgba(15, 55, 35, 0.06);
    }
    .hq-sum-col { text-align: center; padding: 2px 6px; }
    .hq-sum-div { width: 1px; height: 38px; background: #DFD2AF; }
    .hq-sum-lbl { font-size: 12px; font-weight: 700; margin-bottom: 3px; }
    .hq-sum-lbl.green { color: #0F5132; }
    .hq-sum-lbl.red { color: #B42318; }
    .hq-sum-amt { font-size: 19px; font-weight: 800; font-family: system-ui, -apple-system, sans-serif; direction: ltr; unicode-bidi: embed; }
    .hq-sum-amt.green { color: #0F5132; }
    .hq-sum-amt.red { color: #B42318; }

    /* سرچ بار اور فلٹر */
    .hq-search-box {
      background: #FFFDFB;
      border: 1.2px solid #DCD6C4;
      border-radius: 999px;
      padding: 8px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 3px 10px rgba(15, 55, 35, 0.04);
    }
    .hq-search-box:focus-within { border-color: #0F5132; }
    .hq-search-inp { flex: 1; border: none; background: transparent; font-family: inherit; font-size: 13.5px; color: #162920; outline: none; }
    .hq-field { width: 100%; padding: 10px 12px; border: 1.5px solid #C6D8CD; border-radius: 12px; background: #FFFFFF; font-family: inherit; font-size: 14px; color: #162920; outline: none; }
    .hq-field:focus { border-color: #0F5132; }
    .hq-filters { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px; }
    .hq-chip { padding: 5px 12px; border-radius: 999px; border: 1px solid #D5CFAF; background: #FFFDF9; color: #4A6356; font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    .hq-chip.active { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }

    /* کھاتوں کی فہرست */
    .hq-acc-list { display: flex; flex-direction: column; gap: 9px; }
    .hq-acc-card {
      background: #FFFDFB;
      border: 1px solid #E2DDC9;
      border-radius: 16px;
      padding: 11px 13px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      box-shadow: 0 3px 10px rgba(15, 55, 35, 0.045);
      transition: border-color 0.14s ease;
    }
    .hq-acc-card:hover { border-color: #0F5132; }
    .hq-acc-right { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }
    .hq-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(145deg, #E8F4ED 0%, #F7EFD8 100%);
      color: #0F5132;
      font-size: 14.5px;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      border: 1.2px solid #D4C290;
    }
    .hq-acc-info { min-width: 0; }
    .hq-acc-name { font-size: 15px; font-weight: 700; color: #162920; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .hq-acc-sub { font-size: 11.5px; color: #6C8075; margin-top: 2px; }
    .hq-acc-bal { text-align: left; flex-shrink: 0; }
    .hq-acc-num { font-size: 15.5px; font-weight: 800; font-family: system-ui, -apple-system, sans-serif; direction: ltr; unicode-bidi: embed; }
    .hq-acc-num.green { color: #0F5132; }
    .hq-acc-num.red { color: #B42318; }
    .hq-acc-num.zero { color: #74877D; }
    .hq-acc-tag { display: inline-block; font-size: 10px; font-weight: 700; padding: 1px 7px; border-radius: 999px; margin-top: 2px; background: #E8F4ED; color: #0F5132; }
    .hq-acc-tag.red { background: #FDECEC; color: #B42318; }
    .hq-acc-tag.zero { background: #EEF2F0; color: #64786D; }
    .hq-add-full {
      width: 100%;
      padding: 12px 15px;
      border: 1.2px solid rgba(212, 180, 94, 0.7);
      border-radius: 999px;
      background: linear-gradient(135deg, #0F5132 0%, #176B44 100%);
      color: #FDF5DF;
      font-family: inherit;
      font-size: 14.5px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      box-shadow: 0 5px 15px rgba(15, 81, 50, 0.22);
    }
    .hq-empty { background: #FFFDFB; border: 1px dashed #CFC9B4; border-radius: 16px; padding: 26px 16px; text-align: center; color: #64786D; font-size: 13.5px; line-height: 1.85; }

    /* انفرادی کھاتہ اسکرین */
    .hq-det-bal-card {
      background: linear-gradient(180deg, #FFFDF8 0%, #FAF4E5 100%);
      border: 1.2px solid #D5BF86;
      border-radius: 17px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      box-shadow: 0 4px 12px rgba(15, 55, 35, 0.05);
    }
    .hq-det-bal-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .hq-det-bal-lbl { font-size: 13.5px; font-weight: 700; color: #1A3125; }
    .hq-det-bal-num { font-size: 20px; font-weight: 800; font-family: system-ui, -apple-system, sans-serif; direction: ltr; unicode-bidi: embed; color: #0F5132; }
    .hq-det-bal-num.red { color: #B42318; }
    .hq-det-bal-num.zero { color: #5C7065; }
    .hq-det-actions-row { display: flex; gap: 8px; }
    .hq-det-mini-btn {
      flex: 1;
      padding: 7px 10px;
      border-radius: 10px;
      border: 1px solid #D4C396;
      background: #FFFFFF;
      color: #0F5132;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .hq-det-mini-btn:hover { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }

    .hq-col-head {
      display: grid;
      grid-template-columns: 1.55fr 0.85fr 0.85fr;
      align-items: center;
      padding: 7px 10px;
      border-radius: 10px;
      background: #EDE5CF;
      font-size: 11.5px;
      font-weight: 700;
      color: #3D4E45;
    }
    .hq-col-head .c-red { text-align: center; color: #B42318; }
    .hq-col-head .c-green { text-align: center; color: #0F5132; }
    .hq-entry-list { display: flex; flex-direction: column; gap: 8px; }
    .hq-entry-card {
      background: #FFFDFB;
      border: 1px solid #E2DDC9;
      border-radius: 15px;
      display: grid;
      grid-template-columns: 1.55fr 0.85fr 0.85fr;
      overflow: hidden;
      cursor: pointer;
      box-shadow: 0 2px 7px rgba(15, 55, 35, 0.035);
    }
    .hq-entry-card:hover { border-color: #0F5132; }
    .hq-e-info { padding: 10px 11px; display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .hq-e-date { font-size: 11px; color: #6B7F74; font-family: system-ui, -apple-system, sans-serif; direction: ltr; text-align: right; }
    .hq-e-note { font-size: 13px; font-weight: 600; color: #162920; line-height: 1.45; word-break: break-word; }
    .hq-e-run { align-self: flex-start; font-size: 10.5px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: #E9F4EE; color: #0F5132; }
    .hq-e-run.red { background: #FDECEC; color: #B42318; }
    .hq-e-run.zero { background: #EFF3F1; color: #64786D; }
    .hq-e-cell { display: flex; align-items: center; justify-content: center; padding: 8px 4px; font-size: 14.5px; font-weight: 800; font-family: system-ui, -apple-system, sans-serif; direction: ltr; unicode-bidi: embed; }
    .hq-e-cell.gave { background: #FFF5F5; color: #B42318; border-right: 1px solid #F3E4E4; }
    .hq-e-cell.got { background: #F2FBF6; color: #0F5132; border-right: 1px solid #E2EFE7; }

    /* نیچے فکس لال اور ہرے بٹن */
    .hq-bottom-bar {
      position: fixed;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      max-width: 430px;
      z-index: 20;
      background: #FFFDFB;
      border-top: 1px solid #E2DDC9;
      padding: 10px 13px 13px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      box-shadow: 0 -4px 16px rgba(15, 55, 35, 0.08);
    }
    .hq-btn-gave { padding: 12px 10px; border: 1px solid #D4A97E; border-radius: 14px; background: linear-gradient(135deg, #9F1239 0%, #B91C1C 100%); color: #FFFFFF; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; }
    .hq-btn-got { padding: 12px 10px; border: 1px solid #C9B172; border-radius: 14px; background: linear-gradient(135deg, #0D4B2E 0%, #156640 100%); color: #FFFFFF; font-family: inherit; font-size: 14px; font-weight: 700; cursor: pointer; }
    .hq-type-switch { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
    .hq-ts-btn { padding: 9px; border-radius: 11px; border: 1.5px solid #D5E2DB; background: #F7FAF8; font-family: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; color: #4A6054; }
    .hq-ts-btn.active-gave { background: #B91C1C; color: #FFFFFF; border-color: #B91C1C; }
    .hq-ts-btn.active-got { background: #0F5132; color: #FFFFFF; border-color: #0F5132; }
    .hq-del-btn { padding: 9px 12px; border-radius: 11px; border: 1px solid #F2BABA; background: #FDECEC; color: #A61C1C; font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }

    /* ڈارک موڈ */
    body.dark-theme #huqooq-screen, body.dark-theme #huqooq-detail-screen { background: #0E1914 !important; color: #E7F0EB !important; }
    body.dark-theme .hq-mihrab-header { background: linear-gradient(155deg, #092C1B 0%, #0C3B24 55%, #072215 100%) !important; }
    body.dark-theme .hq-summary, body.dark-theme .hq-det-bal-card { background: #1B2820 !important; border-color: #3C4D3B !important; }
    body.dark-theme .hq-acc-card, body.dark-theme .hq-entry-card, body.dark-theme .hq-empty, body.dark-theme .hq-search-box, body.dark-theme .hq-bottom-bar { background: #16241E !important; border-color: #283F34 !important; }
    body.dark-theme .hq-col-head { background: #1E2E26 !important; color: #B7CEC1 !important; }
    body.dark-theme .hq-acc-name, body.dark-theme .hq-e-note, body.dark-theme .hq-det-bal-lbl, body.dark-theme .hq-search-inp { color: #EEF6F2 !important; }
    body.dark-theme .hq-acc-sub, body.dark-theme .hq-e-date { color: #9EB5A9 !important; }
    body.dark-theme .hq-sum-amt.green, body.dark-theme .hq-acc-num.green, body.dark-theme .hq-sum-lbl.green, body.dark-theme .hq-det-bal-num { color: #6EE7B7 !important; }
    body.dark-theme .hq-sum-amt.red, body.dark-theme .hq-acc-num.red, body.dark-theme .hq-sum-lbl.red, body.dark-theme .hq-det-bal-num.red { color: #FCA5A5 !important; }
    body.dark-theme .hq-e-cell.gave { background: #2B1A1A !important; color: #FCA5A5 !important; border-color: #3D2424 !important; }
    body.dark-theme .hq-e-cell.got { background: #173024 !important; color: #6EE7B7 !important; border-color: #234736 !important; }
    body.dark-theme .hq-avatar, body.dark-theme .hq-chip, body.dark-theme .hq-det-mini-btn, body.dark-theme .hq-e-run { background: #1F332A !important; border-color: #2E4A3D !important; color: #C4EED8 !important; }
    body.dark-theme .hq-chip.active { background: #197A4E !important; color: #FFFFFF !important; }
    body.dark-theme .hq-field { background: #111D18 !important; border-color: #2E4A3D !important; color: #EEF6F2 !important; }
  `;
  document.head.appendChild(style);

  const MIHRAB_SVG = `
    <svg class="hq-mihrab-svg" viewBox="0 0 430 130" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hqMihrabGeo" width="44" height="44" patternUnits="userSpaceOnUse">
          <polygon points="22,3 27,17 41,22 27,27 22,41 17,27 3,22 17,17" fill="none" stroke="#E6C97A" stroke-width="0.65" opacity="0.16"/>
        </pattern>
        <linearGradient id="hqMihrabGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E6C97A" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.03"/>
        </linearGradient>
      </defs>
      <rect width="430" height="130" fill="url(#hqMihrabGeo)" />
      <path d="M 18 130 L 18 86 C 18 64, 48 60, 78 48 C 122 32, 168 22, 215 8 C 262 22, 308 32, 352 48 C 382 60, 412 64, 412 86 L 412 130 Z"
            fill="url(#hqMihrabGlow)" stroke="#E6C97A" stroke-width="1.35" stroke-opacity="0.68"/>
      <path d="M 27 130 L 27 89 C 27 70, 54 66, 84 54 C 126 39, 170 29, 215 16 C 260 29, 304 39, 346 54 C 376 66, 403 70, 403 89 L 403 130"
            fill="none" stroke="#E6C97A" stroke-width="0.7" stroke-opacity="0.38"/>
      <circle cx="215" cy="8" r="2.6" fill="#F2D785" opacity="0.85"/>
    </svg>
  `;

  const shell = document.querySelector('.app-shell') || document.body;
  ['huqooq-screen', 'huqooq-detail-screen', 'hq-acc-modal', 'hq-entry-modal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  // 1. فہرست اسکرین
  const listScr = document.createElement('section');
  listScr.id = 'huqooq-screen';
  listScr.className = 'hidden';
  listScr.innerHTML = `
    <div class="hq-mihrab-wrap">
      <header class="hq-mihrab-header">
        ${MIHRAB_SVG}
        <div class="hq-mihrab-top">
          <button type="button" id="hq-list-back-btn" class="hq-hdr-pill" onclick="HuqooqModule.backHome()">&#8594; واپس</button>
          <button type="button" class="hq-hdr-pill gold" onclick="HuqooqModule.shareAllReport()">📋 رپورٹ</button>
        </div>
        <div class="hq-mihrab-center">
          <div class="hq-mihrab-title">واجبی حقوق</div>
          <div class="hq-mihrab-sub">قرض، امانت اور لین دین کا حساب</div>
        </div>
      </header>
    </div>
    <div class="hq-body">
      <div class="hq-summary">
        <div class="hq-sum-col">
          <div class="hq-sum-lbl red">دینا ہے</div>
          <div id="hq-total-pay" class="hq-sum-amt red">₹ 0</div>
        </div>
        <div class="hq-sum-div"></div>
        <div class="hq-sum-col">
          <div class="hq-sum-lbl green">لینا ہے</div>
          <div id="hq-total-rec" class="hq-sum-amt green">₹ 0</div>
        </div>
      </div>

      <div class="hq-search-box">
        <span style="color:#6D8277; font-size:15px;">🔍</span>
        <input id="hq-search-inp" class="hq-search-inp" type="text" placeholder="نام یا کھاتہ تلاش کریں..." oninput="HuqooqModule.renderAccounts()" />
      </div>

      <div class="hq-filters">
        <button class="hq-chip active" id="hq-flt-all" onclick="HuqooqModule.setFilter('all')">سب</button>
        <button class="hq-chip" id="hq-flt-pay" onclick="HuqooqModule.setFilter('pay')">دینا ہے</button>
        <button class="hq-chip" id="hq-flt-rec" onclick="HuqooqModule.setFilter('rec')">لینا ہے</button>
        <button class="hq-chip" id="hq-flt-zero" onclick="HuqooqModule.setFilter('zero')">برابر</button>
      </div>

      <div id="hq-acc-list" class="hq-acc-list"></div>

      <button class="hq-add-full" onclick="HuqooqModule.openAccModal(null)">
        <span style="font-size:19px; line-height:1;">+</span>
        <span>نیا نام شامل کریں</span>
      </button>
    </div>
  `;
  shell.appendChild(listScr);

  // 2. انفرادی کھاتہ اسکرین
  const detScr = document.createElement('section');
  detScr.id = 'huqooq-detail-screen';
  detScr.className = 'hidden';
  detScr.innerHTML = `
    <div class="hq-mihrab-wrap">
      <header class="hq-mihrab-header">
        ${MIHRAB_SVG}
        <div class="hq-mihrab-top">
          <button type="button" id="hq-det-back-btn" class="hq-hdr-pill" onclick="HuqooqModule.backToList()">&#8594; فہرست</button>
          <button type="button" class="hq-hdr-pill gold" onclick="HuqooqModule.openAccModal(HuqooqModule.getActiveId())">✎ ترمیم</button>
        </div>
        <div class="hq-mihrab-center">
          <div id="hq-det-name" class="hq-mihrab-title" style="font-size:21px;" data-no-translate="1">ذاتی کھاتہ</div>
          <div id="hq-det-note" class="hq-mihrab-sub">لین دین کی تفصیل</div>
        </div>
      </header>
    </div>
    <div class="hq-body">
      <div class="hq-det-bal-card">
        <div class="hq-det-bal-top">
          <span id="hq-det-bal-lbl" class="hq-det-bal-lbl">حساب برابر</span>
          <span id="hq-det-bal-num" class="hq-det-bal-num zero">₹ 0</span>
        </div>
        <div class="hq-det-actions-row">
          <button type="button" class="hq-det-mini-btn" onclick="HuqooqModule.shareStatement()">📋 رپورٹ کاپی کریں</button>
          <button type="button" class="hq-det-mini-btn" onclick="HuqooqModule.openEntryModal('gave', null)">+ فوری ادائیگی</button>
        </div>
      </div>

      <div class="hq-col-head">
        <span>اندراج و بقایا</span>
        <span class="c-red">آپ نے دیے</span>
        <span class="c-green">آپ نے لیے</span>
      </div>
      <div id="hq-entry-list" class="hq-entry-list"></div>
    </div>
    <div class="hq-bottom-bar">
      <button class="hq-btn-gave" onclick="HuqooqModule.openEntryModal('gave', null)">آپ نے دیے ₹</button>
      <button class="hq-btn-got" onclick="HuqooqModule.openEntryModal('got', null)">آپ نے لیے ₹</button>
    </div>
  `;
  shell.appendChild(detScr);

  // 3. نیا نام / کھاتہ موڈل
  const accModal = document.createElement('div');
  accModal.id = 'hq-acc-modal';
  accModal.className = 'modal-backdrop hidden';
  accModal.innerHTML = `
    <div class="modal-box">
      <div id="hq-acc-modal-title" class="modal-title">نیا نام یا کھاتہ شامل کریں</div>
      <input id="hq-acc-name-inp" class="hq-field" style="margin-bottom:9px;" type="text" placeholder="نام یا مد درج کریں (مثلاً: مفتی مزمل، زکوٰۃ)..." />
      <input id="hq-acc-note-inp" class="hq-field" style="margin-bottom:12px;" type="text" placeholder="مختصر تعارف یا فون نمبر (اختیاری)..." />
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="HuqooqModule.saveAccount()">محفوظ کریں</button>
        <button id="hq-acc-del-btn" class="hq-del-btn hidden" onclick="HuqooqModule.deleteAccount()">حذف</button>
        <button class="btn-outline" onclick="HuqooqModule.closeAccModal()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(accModal);

  // 4. رقم اندراج موڈل
  const entryModal = document.createElement('div');
  entryModal.id = 'hq-entry-modal';
  entryModal.className = 'modal-backdrop hidden';
  entryModal.innerHTML = `
    <div class="modal-box">
      <div id="hq-entry-modal-title" class="modal-title">رقم کا اندراج</div>
      <div class="hq-type-switch">
        <button id="hq-ts-gave" class="hq-ts-btn" onclick="HuqooqModule.setEntryType('gave')">آپ نے دیے ₹</button>
        <button id="hq-ts-got" class="hq-ts-btn" onclick="HuqooqModule.setEntryType('got')">آپ نے لیے ₹</button>
      </div>
      <input id="hq-e-amt" class="hq-field" style="margin-bottom:9px; font-size:17px; font-weight:700; direction:ltr; text-align:right;" type="number" min="0" step="any" placeholder="رقم (₹) درج کریں..." />
      <input id="hq-e-note" class="hq-field" style="margin-bottom:9px;" type="text" placeholder="تفصیل لکھیں (مثلاً: قرض لیا، پہلی قسط، امانت)..." />
      <input id="hq-e-date" class="hq-field" style="margin-bottom:12px;" type="date" />
      <div class="modal-actions">
        <button class="btn-primary" style="flex:1;" onclick="HuqooqModule.saveEntry()">محفوظ کریں</button>
        <button id="hq-e-del-btn" class="hq-del-btn hidden" onclick="HuqooqModule.deleteEntry()">حذف</button>
        <button class="btn-outline" onclick="HuqooqModule.closeEntryModal()">منسوخ</button>
      </div>
    </div>
  `;
  shell.appendChild(entryModal);

  const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let activeAccountId = null;
  let editingAccountId = null;
  let editingEntryId = null;
  let entryType = 'gave';
  let activeFilter = 'all';

  function getUserKey() {
    const b = document.getElementById('role-badge');
    if ((function(){ var s=document.getElementById('admin-section'); if(s) return !s.classList.contains('hidden'); try{ var a=JSON.parse(localStorage.getItem('muhasaba_saved_auth_v1')||'null'); return !!(a && (a.isAdmin===true || String(a.phone||'').replace(/[^0-9]/g,'')==='0000000000')); }catch(e){ return false; } })()) return 'muhasaba_huqooq_v1_admin_0000';
    const nameEl = document.getElementById('welcome-user-name');
    const nm = nameEl && nameEl.textContent.trim() ? nameEl.textContent.trim().replace(/\s+/g, '_') : 'user';
    return 'muhasaba_huqooq_v1_user_' + nm;
  }

  function readData() {
    try {
      const raw = localStorage.getItem(getUserKey());
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (e) {}
    return [];
  }

  function writeData(list) { localStorage.setItem(getUserKey(), JSON.stringify(list)); }

  function fmtINR(num) {
    const abs = Math.abs(Number(num) || 0);
    return '₹ ' + abs.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  function fmtDateShort(dateStr, ts) {
    let d;
    if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      const [y, m, day] = dateStr.split('-').map(Number);
      d = new Date(y, m - 1, day);
    } else {
      d = new Date(ts || Date.now());
    }
    const yr = String(d.getFullYear()).slice(-2);
    const timePart = ts ? (' • ' + new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) : '';
    return d.getDate() + ' ' + EN_MONTHS[d.getMonth()] + ' ' + yr + timePart;
  }

  function todayISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function notify(msg) { if (typeof showToast === 'function') showToast(msg); }

  function getInitials(name) {
    const parts = (name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'ح';
    if (parts.length === 1) return parts[0].slice(0, 2);
    return parts[0][0] + ' ' + parts[1][0];
  }

  function computeAccountNet(acc) {
    let net = 0;
    (acc.entries || []).forEach(e => {
      const amt = Number(e.amount) || 0;
      net += (e.type === 'gave' ? amt : -amt);
    });
    return Math.round(net * 100) / 100;
  }

  function computeRunningEntries(acc) {
    const sorted = (acc.entries || []).slice().sort((a, b) => {
      const da = a.dateStr || '';
      const db = b.dateStr || '';
      if (da !== db) return da.localeCompare(db);
      return (a.createdAt || 0) - (b.createdAt || 0);
    });
    let run = 0;
    const withRun = sorted.map(e => {
      const amt = Number(e.amount) || 0;
      run += (e.type === 'gave' ? amt : -amt);
      run = Math.round(run * 100) / 100;
      return Object.assign({}, e, { runningNet: run });
    });
    return withRun.reverse();
  }

  /* صرف hidden کلاس استعمال کرنا، inline display:none ہرگز نہ لگانا تاکہ کوئی صفحہ سفید نہ ہو */
  function hideAllAppScreens(keepId) {
    document.querySelectorAll('.app-shell > section, [id$="-screen"]').forEach(el => {
      if (!el.id || el.id === 'lock-screen') return;
      el.style.display = '';
      if (keepId && el.id === keepId) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
    if (window.ZikrGridModule && typeof window.ZikrGridModule.hide === 'function') {
      window.ZikrGridModule.hide();
    }
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => notify(successMsg)).catch(() => fallback(text));
    } else {
      fallback(text);
    }
    function fallback(t) {
      const ta = document.createElement('textarea');
      ta.value = t;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); notify(successMsg); } catch (e) {}
      ta.remove();
    }
  }

  function buildHuqooqButton() {
    const btn = document.createElement('button');
    btn.id = 'hq-home-tile';
    btn.type = 'button';
    btn.className = 'hq-home-card-btn';
    btn.innerHTML = `
      <span class="hq-ornament">❖ ❀ ❖</span>
      <span class="hq-home-card-title">واجبی حقوق</span>
      <span class="hq-ornament">❖ ❀ ❖</span>
    `;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      HuqooqModule.open();
    });
    return btn;
  }

  /* ایڈمن کنٹرول سیکشن (#admin-section) سے ٹھیک پہلے لگانا */
  function placeHuqooqBeforeAdmin() {
    const home = document.getElementById('home-screen');
    if (!home) return;

    const existing = document.getElementById('hq-home-tile');
    const adminSec = document.getElementById('admin-section');
    const grid = document.getElementById('main-cards-grid');

    if (existing) {
      if (adminSec && existing.nextElementSibling === adminSec) return;
      existing.remove();
    }

    const btn = buildHuqooqButton();
    if (adminSec && adminSec.parentElement) {
      adminSec.parentElement.insertBefore(btn, adminSec);
    } else if (grid && grid.parentElement) {
      grid.parentElement.insertBefore(btn, grid.nextSibling);
    } else {
      const wrap = home.querySelector('.home-body-wrap') || home;
      wrap.appendChild(btn);
    }
  }

  window.HuqooqModule = {
    getActiveId() { return activeAccountId; },
    open() {
      hideAllAppScreens('huqooq-screen');
      this.renderAccounts();
      window.scrollTo(0, 0);
    },
    backHome() {
      this.closeAccModal();
      this.closeEntryModal();
      hideAllAppScreens('home-screen');
      placeHuqooqBeforeAdmin();
      if (typeof window.updateHomeSummary === 'function') window.updateHomeSummary();
      if (typeof window.applyNaseehatTimeTheme === 'function') window.applyNaseehatTimeTheme();
    },
    hide() {
      ['huqooq-screen', 'huqooq-detail-screen', 'hq-acc-modal', 'hq-entry-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.classList.add('hidden');
          el.style.display = '';
        }
      });
    },
    setFilter(f) {
      activeFilter = f;
      ['all', 'rec', 'pay', 'zero'].forEach(k => {
        const btn = document.getElementById('hq-flt-' + k);
        if (btn) btn.classList.toggle('active', k === f);
      });
      this.renderAccounts();
    },
    renderAccounts() {
      const all = readData();
      let totalRec = 0, totalPay = 0;
      const enriched = all.map(acc => {
        const net = computeAccountNet(acc);
        if (net > 0) totalRec += net;
        else if (net < 0) totalPay += Math.abs(net);
        return { acc, net };
      });

      document.getElementById('hq-total-rec').textContent = fmtINR(totalRec);
      document.getElementById('hq-total-pay').textContent = fmtINR(totalPay);

      const q = (document.getElementById('hq-search-inp').value || '').trim().toLowerCase();
      const filtered = enriched
        .filter(({ acc, net }) => {
          if (q && !(acc.name || '').toLowerCase().includes(q) && !(acc.note || '').toLowerCase().includes(q)) return false;
          if (activeFilter === 'rec') return net > 0;
          if (activeFilter === 'pay') return net < 0;
          if (activeFilter === 'zero') return net === 0;
          return true;
        })
        .sort((a, b) => (b.acc.updatedAt || b.acc.createdAt || 0) - (a.acc.updatedAt || a.acc.createdAt || 0));

      const wrap = document.getElementById('hq-acc-list');
      if (!filtered.length) {
        wrap.innerHTML = `<div class="hq-empty">${
          q || activeFilter !== 'all'
            ? 'اس فلٹر یا تلاش میں کوئی کھاتہ نہیں ملا۔'
            : 'ابھی کوئی کھاتہ شامل نہیں ہے۔<br>نیچے <strong>+ نیا نام شامل کریں</strong> دبا کر قرض، امانت یا لین دین کا حساب شروع کریں۔'
        }</div>`;
        return;
      }

      wrap.innerHTML = filtered.map(({ acc, net }) => {
        const cls = net > 0 ? 'green' : (net < 0 ? 'red' : 'zero');
        const tag = net > 0 ? 'لینا ہے' : (net < 0 ? 'دینا ہے' : 'برابر');
        const lastTs = acc.updatedAt || acc.createdAt;
        return `
          <div class="hq-acc-card" onclick="HuqooqModule.openDetail('${acc.id}')">
            <div class="hq-acc-right">
              <span class="hq-avatar" data-no-translate="1">${escapeHtml(getInitials(acc.name))}</span>
              <div class="hq-acc-info">
                <div class="hq-acc-name" data-no-translate="1">${escapeHtml(acc.name)}</div>
                <div class="hq-acc-sub">${acc.note ? escapeHtml(acc.note) + ' • ' : ''}${fmtDateShort('', lastTs)}</div>
              </div>
            </div>
            <div class="hq-acc-bal">
              <div class="hq-acc-num ${cls}">${fmtINR(net)}</div>
              <div class="hq-acc-tag ${cls === 'red' ? 'red' : (cls === 'zero' ? 'zero' : '')}">${tag}</div>
            </div>
          </div>
        `;
      }).join('');
    },
    openDetail(accId) {
      const acc = readData().find(a => a.id === accId);
      if (!acc) { this.open(); return; }
      activeAccountId = accId;
      hideAllAppScreens('huqooq-detail-screen');
      this.renderDetail();
      window.scrollTo(0, 0);
    },
    backToList() {
      activeAccountId = null;
      this.open();
    },
    renderDetail() {
      const acc = readData().find(a => a.id === activeAccountId);
      if (!acc) { this.backToList(); return; }

      const net = computeAccountNet(acc);
      document.getElementById('hq-det-name').textContent = acc.name;
      document.getElementById('hq-det-note').textContent = acc.note || 'ذاتی کھاتہ';

      const lbl = document.getElementById('hq-det-bal-lbl');
      const num = document.getElementById('hq-det-bal-num');
      if (net > 0) {
        lbl.textContent = 'آپ کو لینا ہے';
        num.className = 'hq-det-bal-num';
        num.textContent = fmtINR(net);
      } else if (net < 0) {
        lbl.textContent = 'آپ کو دینا ہے';
        num.className = 'hq-det-bal-num red';
        num.textContent = fmtINR(net);
      } else {
        lbl.textContent = 'حساب برابر';
        num.className = 'hq-det-bal-num zero';
        num.textContent = '₹ 0';
      }

      const entries = computeRunningEntries(acc);
      const wrap = document.getElementById('hq-entry-list');
      if (!entries.length) {
        wrap.innerHTML = `<div class="hq-empty">اس کھاتے میں ابھی کوئی اندراج نہیں ہے۔<br>نیچے <strong>آپ نے دیے ₹</strong> یا <strong>آپ نے لیے ₹</strong> دبا کر پہلا اندراج محفوظ کریں۔</div>`;
        return;
      }

      wrap.innerHTML = entries.map(e => {
        const rNet = e.runningNet;
        const rCls = rNet > 0 ? '' : (rNet < 0 ? 'red' : 'zero');
        const rLbl = rNet > 0 ? ('بقایا لینا: ' + fmtINR(rNet)) : (rNet < 0 ? ('بقایا دینا: ' + fmtINR(rNet)) : 'برابر: ₹ 0');
        return `
          <div class="hq-entry-card" onclick="HuqooqModule.openEntryModal('${e.type}', '${e.id}')">
            <div class="hq-e-info">
              <div class="hq-e-date">${fmtDateShort(e.dateStr, e.createdAt)}</div>
              ${e.note ? `<div class="hq-e-note" data-no-translate="1">${escapeHtml(e.note)}</div>` : ''}
              <span class="hq-e-run ${rCls}">${rLbl}</span>
            </div>
            <div class="hq-e-cell gave">${e.type === 'gave' ? fmtINR(e.amount) : ''}</div>
            <div class="hq-e-cell got">${e.type === 'got' ? fmtINR(e.amount) : ''}</div>
          </div>
        `;
      }).join('');
    },
    openAccModal(accId) {
      editingAccountId = accId || null;
      const titleEl = document.getElementById('hq-acc-modal-title');
      const nameInp = document.getElementById('hq-acc-name-inp');
      const noteInp = document.getElementById('hq-acc-note-inp');
      const delBtn = document.getElementById('hq-acc-del-btn');

      if (editingAccountId) {
        const acc = readData().find(a => a.id === editingAccountId);
        if (!acc) return;
        titleEl.textContent = 'کھاتے میں ترمیم';
        nameInp.value = acc.name || '';
        noteInp.value = acc.note || '';
        delBtn.classList.remove('hidden');
      } else {
        titleEl.textContent = 'نیا نام یا کھاتہ شامل کریں';
        nameInp.value = '';
        noteInp.value = '';
        delBtn.classList.add('hidden');
      }
      document.getElementById('hq-acc-modal').classList.remove('hidden');
      setTimeout(() => nameInp.focus(), 60);
    },
    closeAccModal() { document.getElementById('hq-acc-modal').classList.add('hidden'); },
    saveAccount() {
      const name = document.getElementById('hq-acc-name-inp').value.trim();
      const note = document.getElementById('hq-acc-note-inp').value.trim();
      if (!name) { notify('براہِ کرم نام یا کھاتے کا عنوان لکھیں۔'); return; }

      const list = readData();
      if (editingAccountId) {
        const idx = list.findIndex(a => a.id === editingAccountId);
        if (idx !== -1) {
          list[idx].name = name;
          list[idx].note = note;
          list[idx].updatedAt = Date.now();
        }
        writeData(list);
        this.closeAccModal();
        if (activeAccountId) this.renderDetail();
        else this.renderAccounts();
        notify('کھاتے کی تفصیل اپ ڈیٹ ہو گئی۔');
      } else {
        const newAcc = { id: 'hq_' + Date.now(), name, note, entries: [], createdAt: Date.now(), updatedAt: Date.now() };
        list.unshift(newAcc);
        writeData(list);
        this.closeAccModal();
        this.openDetail(newAcc.id);
        notify('نیا کھاتہ شامل ہو گیا۔');
      }
    },
    deleteAccount() {
      if (!editingAccountId) return;
      if (!confirm('کیا آپ واقعی یہ پورا کھاتہ اور اس کے تمام اندراجات حذف کرنا چاہتے ہیں؟')) return;
      writeData(readData().filter(a => a.id !== editingAccountId));
      this.closeAccModal();
      this.backToList();
      notify('کھاتہ حذف کر دیا گیا۔');
    },
    setEntryType(t) {
      entryType = t;
      document.getElementById('hq-ts-gave').className = 'hq-ts-btn ' + (t === 'gave' ? 'active-gave' : '');
      document.getElementById('hq-ts-got').className = 'hq-ts-btn ' + (t === 'got' ? 'active-got' : '');
    },
    openEntryModal(type, entryId) {
      editingEntryId = entryId || null;
      const amtInp = document.getElementById('hq-e-amt');
      const noteInp = document.getElementById('hq-e-note');
      const dateInp = document.getElementById('hq-e-date');
      const delBtn = document.getElementById('hq-e-del-btn');
      const titleEl = document.getElementById('hq-entry-modal-title');

      if (editingEntryId) {
        const acc = readData().find(a => a.id === activeAccountId);
        const ent = acc && (acc.entries || []).find(e => e.id === editingEntryId);
        if (!ent) return;
        titleEl.textContent = 'اندراج میں ترمیم';
        this.setEntryType(ent.type);
        amtInp.value = ent.amount;
        noteInp.value = ent.note || '';
        dateInp.value = ent.dateStr || todayISO();
        delBtn.classList.remove('hidden');
      } else {
        titleEl.textContent = type === 'gave' ? 'آپ نے دیے ₹ (ادائیگی / قرض)' : 'آپ نے لیے ₹ (وصول / قرض لیا)';
        this.setEntryType(type);
        amtInp.value = '';
        noteInp.value = '';
        dateInp.value = todayISO();
        delBtn.classList.add('hidden');
      }
      document.getElementById('hq-entry-modal').classList.remove('hidden');
      setTimeout(() => amtInp.focus(), 60);
    },
    closeEntryModal() { document.getElementById('hq-entry-modal').classList.add('hidden'); },
    saveEntry() {
      const amount = parseFloat(document.getElementById('hq-e-amt').value);
      const note = document.getElementById('hq-e-note').value.trim();
      const dateStr = document.getElementById('hq-e-date').value || todayISO();
      if (isNaN(amount) || amount <= 0) { notify('براہِ کرم درست رقم درج کریں۔'); return; }

      const list = readData();
      const acc = list.find(a => a.id === activeAccountId);
      if (!acc) return;
      acc.entries = acc.entries || [];

      if (editingEntryId) {
        const idx = acc.entries.findIndex(e => e.id === editingEntryId);
        if (idx !== -1) {
          acc.entries[idx].type = entryType;
          acc.entries[idx].amount = amount;
          acc.entries[idx].note = note;
          acc.entries[idx].dateStr = dateStr;
        }
      } else {
        acc.entries.push({
          id: 'hqe_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
          type: entryType,
          amount,
          note,
          dateStr,
          createdAt: Date.now()
        });
      }
      acc.updatedAt = Date.now();
      writeData(list);
      this.closeEntryModal();
      this.renderDetail();
      notify('اندراج محفوظ ہو گیا اور باقی رقم اپ ڈیٹ کر دی گئی۔');
    },
    deleteEntry() {
      if (!editingEntryId) return;
      if (!confirm('کیا آپ یہ اندراج حذف کرنا چاہتے ہیں؟')) return;
      const list = readData();
      const acc = list.find(a => a.id === activeAccountId);
      if (!acc) return;
      acc.entries = (acc.entries || []).filter(e => e.id !== editingEntryId);
      acc.updatedAt = Date.now();
      writeData(list);
      this.closeEntryModal();
      this.renderDetail();
      notify('اندراج حذف کر دیا گیا۔');
    },
    shareStatement() {
      const acc = readData().find(a => a.id === activeAccountId);
      if (!acc) return;
      const net = computeAccountNet(acc);
      const status = net > 0 ? ('آپ کو لینا ہے: ' + fmtINR(net)) : (net < 0 ? ('آپ کو دینا ہے: ' + fmtINR(net)) : 'حساب برابر (₹ 0)');
      const recent = computeRunningEntries(acc).slice(0, 12).map(e =>
        `• ${e.dateStr} | ${e.type === 'gave' ? 'دیے' : 'لیے'}: ${fmtINR(e.amount)}${e.note ? ' (' + e.note + ')' : ''}`
      ).join('\n');
      const text = `حساب کا خلاصہ — ${acc.name}\n${status}\n${recent ? '\nحالیہ اندراجات:\n' + recent : ''}`;
      copyToClipboard(text, 'حساب کا خلاصہ کاپی ہو گیا، اب واٹس ایپ پر پیسٹ کر سکتے ہیں۔');
    },
    shareAllReport() {
      const all = readData();
      let totalRec = 0, totalPay = 0;
      const lines = all.map(acc => {
        const net = computeAccountNet(acc);
        if (net > 0) totalRec += net;
        else if (net < 0) totalPay += Math.abs(net);
        if (net === 0) return null;
        return `• ${acc.name}: ${net > 0 ? 'لینا ہے' : 'دینا ہے'} ${fmtINR(net)}`;
      }).filter(Boolean);
      const text = `واجبی حقوق — مجموعی رپورٹ\nکل دینا ہے: ${fmtINR(totalPay)}\nکل لینا ہے: ${fmtINR(totalRec)}\n${lines.length ? '\nتفصیل:\n' + lines.join('\n') : ''}`;
      copyToClipboard(text, 'مجموعی رپورٹ کاپی ہو گئی۔');
    }
  };

  placeHuqooqBeforeAdmin();
  setTimeout(placeHuqooqBeforeAdmin, 150);
  setTimeout(placeHuqooqBeforeAdmin, 600);

  const origOpenModule = window.openModule;
  window.openModule = function (name) {
    if (name && /(واجبی|حقوق|قرض|کھاتہ|لین دین|huqooq)/i.test(name)) {
      HuqooqModule.open();
      return;
    }
    HuqooqModule.hide();
    if (typeof origOpenModule === 'function') origOpenModule(name);
  };

  const origHandleLogin = window.handleLogin;
  if (typeof origHandleLogin === 'function') {
    window.handleLogin = function () {
      origHandleLogin.apply(this, arguments);
      setTimeout(placeHuqooqBeforeAdmin, 80);
    };
  }

  const origLogoutApp = window.logoutApp;
  window.logoutApp = function () {
    HuqooqModule.hide();
    if (typeof origLogoutApp === 'function') origLogoutApp();
  };
})();