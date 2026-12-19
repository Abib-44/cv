<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="csrf-token" content="{{ csrf_token() }}">
<title>CV Studio</title>
<link id="favicon" rel="icon" type="image/svg+xml" href="">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Lato:wght@400;700;900&family=Poppins:wght@400;500;600;700;800&family=Source+Sans+3:wght@400;600;700;800&family=Merriweather:wght@400;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">




@vite('resources/css/cv-studio.css')
</head>
<body data-view="edit">
<div id="bgFlow" aria-hidden="true"><div class="flow-track"></div></div>
<div class="editor" id="editorBox">
  <div class="editor-header" id="editorHeader">
    <div class="brand">
      <div class="brand-l">
        <button id="headPhoto" class="head-photo" type="button" data-for="cv" data-i18n-title="headPhotoTitle"></button>
        <div class="brand-t"><h2>CV Studio</h2><span data-i18n="brandSub"></span></div>
      </div>
      <div class="brand-r">
        <div class="lang-sw" id="langSw">
          <button class="lang-btn" data-lang="fr" type="button">FR</button>
          <button class="lang-btn" data-lang="en" type="button">EN</button>
          <button class="lang-btn" data-lang="it" type="button">IT</button>
        </div>
        <button id="btnHeadFold" class="fold-head" type="button" aria-expanded="true" data-i18n-title="headFoldTitle"><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></button>
      </div>
    </div>
    <div class="head-collapse">
      <div class="head-inner">
        <div class="head-row">
          <select id="presetSel" data-i18n-title="presetTitle"></select>
          <button id="btnReset" class="icon-btn" data-i18n-title="resetTitle">↺</button>
          <button id="btnUndo" class="icon-btn" data-i18n-title="undo" disabled>↶</button>
          <button id="btnRedo" class="icon-btn" data-i18n-title="redo" disabled>↷</button>
          <button id="btnSaveDb" class="icon-btn" type="button" title="Save CV to MinIO" aria-label="Save CV to MinIO">💾</button>
          <button id="btnSaved" class="icon-btn" data-i18n-title="personal"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></svg></button>
        </div>
        <div class="lang-sw doc-sw seg" id="docSw">
          <button class="lang-btn" data-doc="cv" type="button"><span>CV</span></button>
          <button class="lang-btn" data-doc="letter" type="button"><span data-i18n="docLetter"></span></button>
        </div>
        <section class="export-card">
          <div class="export-head">
            <div class="lang-sw seg seg-sm" id="scopeSw" data-i18n-title="scopeTitle">
              <button class="lang-btn" data-scope="cv" type="button" data-i18n="scopeCv"></button>
              <button class="lang-btn" data-scope="both" type="button" data-i18n="scopeBoth"></button>
              <button class="lang-btn" data-scope="letter" type="button" data-i18n="scopeLetter"></button>
            </div>
          </div>
          <div class="export-row">
            <button id="btnPdf" class="export-main" type="button" data-i18n-title="exportPdfTitle"><svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14"/></svg><span data-i18n="exportPdf"></span></button>
            <div class="export-alt">
              <button id="btnDownload" type="button" data-i18n-title="htmlTitle"><svg viewBox="0 0 24 24"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg><span class="sr" data-i18n="html"></span></button>
              <button id="btnCopy" type="button" data-i18n-title="copyTitle"><svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/></svg><span class="sr" data-i18n="copy"></span></button>
              <button id="btnPrint" type="button" data-i18n-title="printTitle"><svg viewBox="0 0 24 24"><path d="M7 9V3h10v6M7 17H5a2 2 0 01-2-2v-4a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2h-2"/><rect x="7" y="14" width="10" height="7"/></svg><span class="sr" data-i18n="print"></span></button>
            </div>
          </div>
          <div class="doc-title" id="docTitleBar">
            <div class="doc-title-row"><input type="text" id="docTitleInput" spellcheck="false" autocomplete="off" autocapitalize="off"><span class="ext">.pdf</span><button id="btnTitleAuto" type="button" data-i18n-title="docTitleAuto"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button></div>
          </div>
        </section>
      </div>
    </div>
  </div>
  <div class="tabs">
    <button class="tab active" id="tab_json" type="button" data-i18n="tabJson" data-i18n-title="tabJsonTitle"></button>
    <button class="tab" id="tab_form" type="button" data-i18n="tabForm" data-i18n-title="tabFormTitle"></button>
    <button class="tab fold" id="btnFoldForm" type="button" hidden></button>
  </div>
  <div class="jerr-banner" hidden></div>
  <div id="formEditor"></div>
  <div id="jsonWrap"><div id="jsonGutter"><div id="jsonGutterIn"></div></div><pre id="jsonHl" aria-hidden="true"></pre><textarea id="jsonInput" spellcheck="false" wrap="off" autocapitalize="off" autocomplete="off"></textarea></div>
  <div id="status"></div>
</div>
<div class="preview-wrap"><div class="page-box" id="pageBox"><div class="sheet" id="sheet0"><div class="page" id="preview"></div></div><div class="page-guides" id="pageGuides"></div></div></div>
<aside class="panel" id="panelEl">
  <div class="panel-top">
    <div class="panel-head"><h3 data-i18n="settings"></h3><span data-i18n="livePreview"></span></div>
    <div class="jerr-banner" hidden></div>
  </div>
  <div class="controls">
    <section class="grp">
      <div class="ctl-label" data-i18n="cvLang"></div>
      <select id="cvLangSel"><option value="fr">Français</option><option value="en">English</option><option value="it">Italiano</option></select>
      <p class="hint" data-i18n="cvLangHint"></p>
    </section>

    <div class="cards-head"><h4 data-i18n="cardsTitle"></h4><button id="btnFold" type="button"></button></div>

    <details class="card" id="cardDesign" data-for="cv"><summary data-i18n="design"></summary>
      <div class="card-body">
        <div class="theme-picker" id="themePicker"></div>
      </div>
    </details>

    <details class="card" id="cardLetterDesign" data-for="letter" hidden><summary data-i18n="cardLetterDesign"></summary>
      <div class="card-body">
        <div class="theme-picker" id="letterPicker"></div>
      </div>
    </details>

    <details class="card"><summary data-i18n="cardColor"></summary>
      <div class="card-body">
        <div class="palettes" id="palettes"></div>
        <div class="rows">
          <label class="row"><span><span data-i18n="accent"></span><small data-i18n="accentHint"></small></span><input type="color" id="accentInput"></label>
          <label class="row"><span><span data-i18n="band"></span><small data-i18n="bandHint"></small></span><input type="color" id="cBand"></label>
          <label class="row"><span><span data-i18n="bandText"></span><small data-i18n="bandTextHint"></small></span><input type="color" id="cBandText"></label>
          <label class="row"><span data-i18n="bg"></span><input type="color" id="cBg"></label>
          <label class="row" data-for="cv"><span><span data-i18n="linkColor"></span><small data-i18n="linkColorHint"></small></span><input type="color" id="cLink"></label>
        </div>
      </div>
    </details>

    <details class="card"><summary data-i18n="cardText"></summary>
      <div class="card-body">
        <div class="palettes" id="textPalettes"></div>
        <div class="rows">
          <label class="row"><span><span data-i18n="ink"></span><small data-i18n="inkHint"></small></span><input type="color" id="cInk"></label>
          <label class="row"><span data-i18n="body"></span><input type="color" id="cText"></label>
        </div>
      </div>
    </details>

    <details class="card" id="cardPhoto" data-for="cv"><summary data-i18n="cardPhoto"></summary>
      <div class="card-body">
        <div class="photo-row">
          <div class="photo-thumb" id="photoThumb"></div>
          <div class="photo-btns">
            <button id="btnPhoto" class="primary" type="button" data-i18n="photoAdd"></button>
            <button id="btnPhotoDel" type="button" data-i18n="del"></button>
          </div>
        </div>
        <input type="file" id="photoFile" accept="image/*" hidden>
        <div class="rows">
          <div class="row stack"><span><span data-i18n="photoUrl"></span><small data-i18n="photoUrlHint"></small></span><input type="text" id="photoUrl" class="txt" placeholder="https://…" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
          <div class="row stack"><span data-i18n="shape"></span><select id="avatarShape"><option value="round" data-i18n="round"></option><option value="square" data-i18n="square"></option></select></div>
          <div class="row stack"><span><span data-i18n="side"></span><small data-i18n="sideHint"></small></span><select id="avatarSide"><option value="right" data-i18n="right"></option><option value="left" data-i18n="left"></option></select></div>
          <label class="row"><span><span data-i18n="avSize"></span><small data-i18n="avSizeHint"></small></span><span class="ctl"><input type="range" id="avSize" min="50" max="200" step="5"><output id="vAvSize"></output></span></label>
          <label class="row"><span><span data-i18n="avZoom"></span><small data-i18n="avZoomHint"></small></span><span class="ctl"><input type="range" id="avZoom" min="100" max="300" step="5"><output id="vAvZoom"></output></span></label>
          <label class="row"><span><span data-i18n="avPos"></span><small data-i18n="avPosHint"></small></span><span class="ctl"><input type="range" id="avPos" min="0" max="100" step="1"><output id="vPos"></output></span></label>
          <label class="row"><span><span data-i18n="avEdge"></span><small data-i18n="avEdgeHint"></small></span><span class="ctl"><input type="range" id="avEdge" min="0" max="30" step="1"><output id="vAvEdge"></output></span></label>
          <label class="row"><span><span data-i18n="avGap"></span><small data-i18n="avGapHint"></small></span><span class="ctl"><input type="range" id="avGap" min="0" max="25" step="1"><output id="vAvGap"></output></span></label>
        </div>
        <button id="btnAvReset" type="button" data-i18n="avReset"></button>
        <p class="hint" data-i18n="photoHint"></p>
      </div>
    </details>

    <details class="card"><summary data-i18n="cardFont"></summary>
      <div class="card-body">
        <div class="rows">
          <div class="row stack"><span data-i18n="font"></span><select id="cFont"></select></div>
          <label class="row"><span data-i18n="fontSize"></span><span class="ctl"><input type="range" id="cSize" min="9.5" max="14" step=".25"><output id="vSize"></output></span></label>
          <label class="row"><span data-i18n="spacing"></span><span class="ctl"><input type="range" id="cSpace" min=".6" max="1.6" step=".05"><output id="vSpace"></output></span></label>
          <label class="row"><span data-i18n="margins"></span><span class="ctl"><input type="range" id="cMargin" min="8" max="24" step="1"><output id="vMargin"></output></span></label>
        </div>
      </div>
    </details>

    <details class="card" id="cardSections" data-for="cv"><summary data-i18n="cardSections"></summary>
      <div class="card-body"><div id="sectionChecks"></div></div>
    </details>

    <details class="card" id="cardOrder" data-for="cv"><summary data-i18n="fs.order"></summary>
      <div class="card-body">
        <p class="hint" data-i18n="f.orderHint"></p>
        <div id="ordList"></div>
      </div>
    </details>

    <details class="card" id="cardAts" data-for="cv"><summary data-i18n="cardAts"></summary>
      <div class="card-body">
        <div id="atsReport" class="ats-list"></div>
        <div class="grp">
          <div class="ctl-label" data-i18n="atsJobLabel"></div>
          <textarea id="jobText" class="txt" rows="6" spellcheck="false"></textarea>
          <p class="hint" data-i18n="atsJobHint"></p>
        </div>
        <div id="atsKw"></div>
      </div>
    </details>

    <section class="opts" data-for="cv">
      <div class="check-row"><input type="checkbox" id="showUrls"><label for="showUrls" data-i18n="showUrls" data-i18n-title="showUrlsTitle"></label></div>
      <div class="check-row"><input type="checkbox" id="onePage"><label for="onePage" data-i18n="onePage"></label><span id="pageInfo"></span></div>
    </section>
  </div>
</aside>
<nav class="mnav">
  <button data-v="edit" class="on" type="button"><svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg><span data-i18n="navEdit"></span></button>
  <button data-v="prev" type="button"><svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span data-i18n="navPrev"></span></button>
  <button data-v="set" type="button"><svg viewBox="0 0 24 24"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg><span data-i18n="navSet"></span></button>
</nav>
<button class="mfab" id="btnPdfM" type="button"><svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg><span data-i18n="exportPdf"></span></button>
<div id="savedModal" class="modal" hidden>
  <div class="modal-box">
    <div class="modal-head"><h3 data-i18n="personal"></h3><button id="btnSavedClose" type="button">✕</button></div>
    <div class="modal-save"><input type="text" id="saveName" data-i18n-ph="saveNamePh" autocomplete="off"><button id="btnSaveNew" class="primary" type="button" data-i18n="saveNew"></button></div>
    <p class="hint" data-i18n="savedHint"></p>
    <div class="modal-tools">
      <label class="check-row"><input type="checkbox" id="svAll"><span data-i18n="selectAll"></span></label>
      <button id="btnSvDelSel" type="button" class="sv-del" disabled></button>
    </div>
    <div id="savedList"></div>
    <div class="btns">
      <button id="btnSvExport" type="button" data-i18n="exportSaved"></button>
      <button id="btnSvImport" type="button" data-i18n="importSaved"></button>
      <button id="btnRestorePresets" type="button" data-i18n="restoreBuiltin" hidden></button>
    </div>
    <input type="file" id="svImportFile" accept="application/json,.json" hidden>
  </div>
</div>
<div id="toast"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
@vite('resources/js/cv-studio.js')

</body>
</html>

