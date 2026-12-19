(function() {
  var _root = document.getElementById('app');
  if (_root) _root.innerHTML = "<div class=\"ta-app\">\n<div class=\"ta-app\">\n  <div class=\"sidebar-overlay\" id=\"sidebar-overlay\"></div>\n  <aside class=\"ta-sidebar\" id=\"sidebar\">\n    <!-- 頂部一列：頭像、新對話、暫時聊天、搜尋、收合 -->\n    <div class=\"sb-top\">\n      <a href=\"/\" class=\"brand-logo\" title=\"Personal AI\"><img src=\"/avatar.png\" alt=\"Personal AI\" class=\"brand-avatar\"></a>\n      <button id=\"new-chat-btn\" class=\"new-chat-btn\" type=\"button\" title=\"Ctrl K\">\n        <span class=\"nc-main\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><path d=\"M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6\"/><path d=\"M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8 8 16l1.2-4z\"/></svg><span data-i18n=\"newChat\">Nueva conversación</span></span>\n      </button>\n      <button id=\"temp-chat-btn\" class=\"sb-icon-btn\" type=\"button\" title=\"Chat temporal (Ctrl ⇧ N)\" aria-label=\"Chat temporal\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><circle cx=\"12\" cy=\"12\" r=\"9\" stroke-dasharray=\"3 3\"/><path d=\"M12 7v5l3 2\"/></svg></button>\n      <button id=\"history-search-btn\" class=\"sb-icon-btn\" type=\"button\" title=\"搜尋聊天\" aria-label=\"搜尋聊天\" aria-expanded=\"false\" aria-controls=\"history-search-box\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg></button>\n      <button id=\"sidebar-collapse-btn\" class=\"sb-icon-btn\" type=\"button\" title=\"收合側邊欄\" aria-label=\"收合側邊欄\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 4v16\"/><path d=\"m15 10-2 2 2 2\"/></svg></button>\n      <button id=\"sidebar-close-btn\" class=\"sb-icon-btn\" type=\"button\" title=\"Cerrar\" aria-label=\"Cerrar\" style=\"display:none\">✕</button>\n    </div>\n    <div class=\"history-search-box\" id=\"history-search-box\" hidden>\n      <input type=\"search\" id=\"history-search\" class=\"history-search-input\" placeholder=\"Buscar…\" autocomplete=\"off\" data-i18n=\"searchPh\" data-i18n-attr=\"placeholder\">\n    </div>\n    <!-- 專案／文件／Prompts 在主畫面開完整頁面 -->\n    <nav class=\"sb-nav\" aria-label=\"頁面\">\n      <button type=\"button\" class=\"sb-nav-btn\" data-page=\"projects\" id=\"tab-projects\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/></svg><span data-i18n=\"projects\">Proyectos</span></button>\n      <button type=\"button\" class=\"sb-nav-btn\" data-page=\"docs\" id=\"tab-docs\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5\"/><path d=\"M9 13h6M9 17h4\"/></svg><span data-i18n=\"docs\">Documentos</span></button>\n      <button type=\"button\" class=\"sb-nav-btn\" data-page=\"prompts\" id=\"tab-prompts\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><path d=\"M4 6h16M4 12h10M4 18h7\"/><path d=\"m17 15 3 3-3 3\"/></svg><span>Prompts</span></button>\n    </nav>\n    <div class=\"history-list\" id=\"history-list\"></div>\n    <!-- 底部一列：帳戶、設定、語言 -->\n    <div class=\"sb-foot\">\n      <div class=\"sb-account\">\n        <button type=\"button\" class=\"user-pill\" id=\"user-profile-pill\" data-open-settings=\"pane-account\">\n          <div class=\"avatar-letter\" id=\"user-letter\">T</div>\n          <div class=\"user-pill-text\">\n            <div class=\"user-info-name\" id=\"user-display-name\">Invitado</div>\n            <div class=\"user-info-tier\" id=\"user-display-tier\">50K tokens / día</div>\n          </div>\n        </button>\n        <button type=\"button\" id=\"open-settings-btn\" class=\"sb-icon-btn\" data-open-settings=\"pane-general\" data-i18n=\"settings\" data-i18n-attr=\"title\" title=\"Ajustes\" aria-label=\"Ajustes\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/></svg></button>\n        <div id=\"lang-select\" class=\"lang-picker\" aria-label=\"Language\"></div>\n      </div>\n    </div>\n    <div class=\"sb-resizer\" id=\"sb-resizer\" role=\"separator\" aria-orientation=\"vertical\" aria-label=\"調整側邊欄寬度（雙擊還原）\" tabindex=\"0\"></div>\n  </aside>\n\n  <main class=\"ta-main\">\n    <header class=\"ta-topbar\">\n      <div class=\"topbar-left\">\n        <button id=\"sidebar-toggle-btn\" class=\"icon-btn menu-toggle-btn\" type=\"button\" title=\"Menú\" aria-label=\"Menú\">\n          <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\"/><line x1=\"3\" y1=\"6\" x2=\"21\" y2=\"6\"/><line x1=\"3\" y1=\"18\" x2=\"21\" y2=\"18\"/></svg>\n        </button>\n        <div class=\"model-picker\" id=\"model-picker\">\n          <button type=\"button\" class=\"model-picker-btn\" id=\"model-picker-btn\" aria-haspopup=\"listbox\" aria-expanded=\"false\">\n            <span class=\"model-picker-label\" id=\"model-picker-label\">GPT OSS 120B</span>\n            <svg class=\"model-picker-caret\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M6 9l6 6 6-6\"/></svg>\n          </button>\n          <div class=\"model-menu\" id=\"model-menu\" role=\"listbox\"></div>\n        </div>\n      </div>\n      <div class=\"topbar-right\">\n        <span id=\"temp-badge\" class=\"temp-badge\" data-i18n=\"tempOn\">Temporal</span>\n        <button id=\"cmd-open-btn\" class=\"topbar-icon-btn\" type=\"button\" title=\"Ctrl+P\" data-i18n=\"commandPalette\" data-i18n-attr=\"title\" aria-label=\"Comandos\">\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>\n        </button>\n        <button id=\"export-chat-btn\" class=\"topbar-icon-btn\" type=\"button\" data-i18n=\"exportChat\" data-i18n-attr=\"title\" aria-label=\"Exportar\">\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3v12\"/><path d=\"M8 11l4 4 4-4\"/><path d=\"M5 21h14\"/></svg>\n        </button>\n        <button id=\"topbar-auth-btn\" class=\"topbar-action-btn primary\" type=\"button\" data-open-settings=\"pane-general\">\n          <span class=\"avatar-letter\" id=\"topbar-letter\" hidden>T</span>\n          <span id=\"topbar-auth-text\">設定</span>\n        </button>\n      </div>\n    </header>\n    <section class=\"ta-page\" id=\"main-page\" hidden aria-labelledby=\"main-page-title\">\n      <div class=\"ta-page-inner\">\n        <div class=\"ta-page-head\">\n          <h1 class=\"ta-page-title\" id=\"main-page-title\"></h1>\n          <input type=\"search\" id=\"main-page-search\" class=\"history-search-input ta-page-search\" placeholder=\"Buscar…\" autocomplete=\"off\" data-i18n=\"searchPh\" data-i18n-attr=\"placeholder\">\n          <button type=\"button\" id=\"main-page-close\" class=\"sb-icon-btn\" title=\"關閉\" aria-label=\"關閉\">✕</button>\n        </div>\n        <div class=\"ta-page-list\" id=\"main-page-list\"></div>\n      </div>\n    </section>\n    <div class=\"ta-chat-scroll\" id=\"chat-scroll\">\n      <div class=\"ta-chat-wrap\" id=\"chat-container\"></div>\n    </div>\n    <footer class=\"ta-input-dock\">\n      <div class=\"capsule-box\">\n        <div id=\"attached-badge\" class=\"file-badge-preview\">\n          <img id=\"attached-thumb\" alt=\"\" hidden>\n          <span id=\"attached-kind\">Documento</span>\n          <span id=\"attached-name\">documento.txt</span>\n          <button id=\"remove-file-btn\" type=\"button\" style=\"background:none;border:none;color:var(--dim);cursor:pointer\">✕</button>\n        </div>\n        <textarea id=\"prompt-input\" class=\"prompt-textarea\" rows=\"1\" placeholder=\"Pregunta lo que quieras…\" data-i18n=\"askPh\" data-i18n-attr=\"placeholder\"></textarea>\n        <div class=\"dock-controls\">\n          <div class=\"dock-plus\" id=\"dock-plus\">\n            <button type=\"button\" class=\"dock-btn dock-plus-btn\" id=\"dock-plus-btn\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-controls=\"dock-plus-menu\" aria-label=\"Más opciones\" title=\"Más opciones\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></button>\n            <div class=\"dock-plus-menu\" id=\"dock-plus-menu\" role=\"menu\" hidden>\n              <button type=\"button\" role=\"menuitem\" class=\"dpm-item\" data-dpm=\"attach\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><path d=\"M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48\"/></svg><span class=\"dpm-label\">Adjuntar archivo</span></button>\n              <button type=\"button\" role=\"menuitemcheckbox\" aria-checked=\"false\" class=\"dpm-item\" data-dpm=\"web\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/></svg><span class=\"dpm-label\">Buscar en la web</span><span class=\"dpm-check\" aria-hidden=\"true\">✓</span></button>\n              <button type=\"button\" role=\"menuitemcheckbox\" aria-checked=\"false\" class=\"dpm-item\" data-dpm=\"image\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"sb-ico\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"m21 16-5-5-9 9\"/></svg><span class=\"dpm-label\">Crear imagen</span><span class=\"dpm-check\" aria-hidden=\"true\">✓</span></button>\n                          </div>\n          </div>\n          <div class=\"control-pills\">\n            <button id=\"web-search-pill\" class=\"dock-pill\" type=\"button\" data-i18n=\"searchWeb\">Buscar</button>\n            <button id=\"image-gen-pill\" class=\"dock-pill\" type=\"button\" data-i18n=\"image\">Imagen</button>\n            <select id=\"skill-pill\" class=\"dock-pill skill-pill\" aria-label=\"技能\" hidden></select>\n            <div class=\"length-segmented-pill\" style=\"display:none;\" title=\"Longitud\"><button class=\"length-opt-btn active\" data-len=\"normal\" id=\"len-btn-normal\" type=\"button\" data-i18n=\"normal\">Normal</button></div>\n          </div>\n          <div class=\"dock-action-buttons\">\n            <input type=\"file\" id=\"file-uploader\" style=\"display:none\" accept=\"image/jpeg,image/png,image/webp,image/gif,.txt,.md,.json,.js,.ts,.py,.csv,.log,.html,.css\">\n            <button id=\"attach-file-btn\" class=\"dock-btn\" type=\"button\" title=\"Adjuntar archivo o imagen\" aria-label=\"Adjuntar\" data-i18n=\"attach\" data-i18n-attr=\"title\">\n              <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48\"/></svg>\n            </button>\n            <button id=\"mic-btn\" class=\"dock-btn\" type=\"button\" title=\"Grabar voz\" aria-label=\"Grabar voz\" data-i18n=\"dictate\" data-i18n-attr=\"title\">\n              <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"2\" width=\"6\" height=\"12\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0\"/><path d=\"M12 18v4\"/><path d=\"M8 22h8\"/></svg>\n            </button>\n            <button id=\"speak-last-btn\" class=\"dock-btn\" type=\"button\" title=\"Leer respuesta\" aria-label=\"Leer\" data-i18n=\"speakLast\" data-i18n-attr=\"title\">\n              <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 5L6 9H3v6h3l5 4V5z\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7\"/><path d=\"M18.5 6a8.5 8.5 0 0 1 0 12\"/></svg>\n            </button>\n            <button id=\"send-btn\" class=\"send-submit-btn\" type=\"button\" title=\"Enviar\">\n              <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"><path d=\"M12 19V5M5 12l7-7 7 7\"/></svg>\n            </button>\n          </div>\n        </div>\n      </div>\n      <p class=\"disclaimer\"><span data-i18n=\"disclaimer\">Personal AI puede equivocarse.</span></p>\n    </footer>\n  </main>\n\n  <aside class=\"art-panel\" id=\"art-panel\" aria-label=\"Artefacto\">\n    <div class=\"art-head\">\n      <div class=\"art-head-top\">\n        <div class=\"art-title-wrap\">\n          <textarea class=\"art-title-input\" id=\"art-title\" maxlength=\"72\" rows=\"2\" placeholder=\"Título corto (máx. 72)\" data-art-i18n-ph=\"titlePh\" aria-label=\"Título\">Artifact</textarea>\n          <div class=\"art-title-count\" id=\"art-title-count\">0/72</div>\n        </div>\n        <button type=\"button\" class=\"icon-btn\" id=\"art-close-btn\" data-art-i18n-title=\"close\" title=\"Cerrar\" aria-label=\"Cerrar\">✕</button>\n      </div>\n      <div class=\"art-toolbar\">\n        <select id=\"art-format\" class=\"art-format\" title=\"Formato\" aria-label=\"Formato del artifact\"></select>\n        <button type=\"button\" class=\"topbar-action-btn\" id=\"art-copy-btn\" data-art-i18n=\"copy\">Copiar</button>\n        <button type=\"button\" class=\"topbar-action-btn\" id=\"art-save-btn\" data-art-i18n=\"save\">Guardar</button>\n      </div>\n      <div class=\"art-viewbar\">\n        <div class=\"art-view\" role=\"tablist\" aria-label=\"Vista\">\n          <button type=\"button\" class=\"art-view-btn active\" role=\"tab\" aria-selected=\"true\" data-view=\"preview\" id=\"art-view-preview\" data-art-i18n=\"preview\">Vista previa</button>\n          <button type=\"button\" class=\"art-view-btn\" role=\"tab\" aria-selected=\"false\" data-view=\"code\" id=\"art-view-code\" data-art-i18n=\"code\">Código</button>\n        </div>\n        <select id=\"art-version\" class=\"art-format art-version\" aria-label=\"Versión\" hidden></select>\n        <span class=\"art-viewbar-spacer\"></span>\n        <button type=\"button\" class=\"icon-btn art-icon-btn\" id=\"art-download-btn\" data-art-i18n-title=\"download\" title=\"Descargar\" aria-label=\"Descargar\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 4v11\"/><path d=\"m7 10 5 5 5-5\"/><path d=\"M5 20h14\"/></svg></button>\n        <button type=\"button\" class=\"icon-btn art-icon-btn\" id=\"art-fs-btn\" data-art-i18n-title=\"fullscreen\" title=\"Pantalla completa\" aria-label=\"Pantalla completa\" aria-pressed=\"false\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 9V4h5\"/><path d=\"M20 9V4h-5\"/><path d=\"M4 15v5h5\"/><path d=\"M20 15v5h-5\"/></svg></button>\n      </div>\n      \n    </div>\n    <div class=\"art-extras\">\n      <button type=\"button\" class=\"art-extras-toggle\" id=\"art-extras-toggle\" data-art-i18n=\"extras\">Fuentes, recursos y widgets</button>\n      <div class=\"art-extras-body\" id=\"art-extras-body\" hidden>\n        <label for=\"art-sources\" data-art-i18n=\"sources\">Fuentes propias (una por línea: Título | https://…)</label>\n        <textarea id=\"art-sources\" placeholder=\"SEC 10-K | https://www.sec.gov/…\"></textarea>\n        <label for=\"art-resources\" data-art-i18n=\"resources\">Recursos (una por línea)</label>\n        <textarea id=\"art-resources\" placeholder=\"Modelo Excel | https://…\"></textarea>\n        <label for=\"art-widgets\">Widgets (quote:MSFT · note:texto · https://…)</label>\n        <textarea id=\"art-widgets\" placeholder=\"quote:MSFT&#10;note:Riesgo: múltiplo elevado&#10;https://www.tradingview.com/symbols/MSFT/\"></textarea>\n      </div>\n    </div>\n    <div class=\"art-split\" id=\"art-split\">\n      <textarea class=\"art-editor\" id=\"art-editor\" spellcheck=\"false\" data-art-i18n-ph=\"editorPh\" placeholder=\"Escribe aquí el contenido. La IA genera una base; tú la editas.\" aria-label=\"Editor del artifact\"></textarea>\n      <iframe class=\"art-preview\" id=\"art-preview\" hidden sandbox=\"allow-scripts allow-forms allow-modals allow-popups\" referrerpolicy=\"no-referrer\" title=\"Vista del artifact\"></iframe>\n    </div>\n  </aside>\n</div>\n\n<div class=\"modal-backdrop\" id=\"modal-settings\">\n  <div class=\"modal-card settings-wide\">\n    <div class=\"modal-header\"><div class=\"modal-title\" data-i18n=\"settings\">Ajustes</div><button class=\"modal-close-btn\" data-modal=\"modal-settings\" type=\"button\" aria-label=\"Cerrar\" data-i18n=\"close\" data-i18n-attr=\"aria-label\">✕</button></div>\n    <div class=\"settings-layout\">\n      <nav class=\"settings-nav\" aria-label=\"設定\">\n        <div class=\"settings-nav-label\">應用程式</div>\n        <button type=\"button\" class=\"settings-nav-btn active\" data-pane=\"pane-general\" data-i18n=\"tabGeneral\">一般</button>\n        <div class=\"settings-nav-label\">模型與工具</div>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-providers\">模型供應商</button>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-agents\">Agent／角色</button>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-search\">網路搜尋</button>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-mcp\">MCP 工具</button>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-kb\">知識庫檢索</button>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-tool-rules\">工具規則</button>\n        <div class=\"settings-nav-label\">個人</div>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-appearance\" data-i18n=\"tabAppearance\">外觀</button>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-behavior\" data-i18n=\"tabBehavior\">行為</button>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-customize\" data-i18n=\"tabCustomize\">個人化</button>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-skills\">技能</button>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-memory\">記憶</button>\n        <div class=\"settings-nav-label\">資料</div>\n        <button type=\"button\" class=\"settings-nav-btn\" data-pane=\"pane-data\" data-i18n=\"tabData\">資料控制</button>\n      </nav>\n      <div class=\"settings-main\">\n        <div id=\"pane-general\" class=\"settings-pane active\">\n          <div class=\"settings-section-title\" data-i18n=\"tabGeneral\">General</div>\n          <p class=\"settings-section-desc\" data-i18n=\"generalDesc\">Idioma, modelo por defecto y longitud de respuesta.</p>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"language\">Idioma</label>\n            <div id=\"set-lang\" class=\"lang-picker open-down\"></div>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"setDefaultModel\">Modelo por defecto</label>\n            <select id=\"set-default-model\" class=\"form-input\"></select>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"setDefaultLength\">Longitud por defecto</label>\n            <div class=\"choice-row\" id=\"set-default-length\">\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_len_mode\" data-value=\"corto\" data-i18n=\"short\">Corto</button>\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_len_mode\" data-value=\"normal\" data-i18n=\"normal\">Normal</button>\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_len_mode\" data-value=\"extendido\" data-i18n=\"long\">Largo</button>\n            </div>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\">溫度（越低越穩定，越高越有變化）</label>\n            <div class=\"settings-row\">\n              <input type=\"range\" id=\"set-temperature\" min=\"0\" max=\"2\" step=\"0.1\" value=\"0.7\" oninput=\"document.getElementById('temp-value').textContent=this.value\">\n              <span id=\"temp-value\">0.7</span>\n            </div>\n          </div>\n          <p class=\"settings-hint\">Personal AI · 2026.2 · ai.personal-ai.workers.dev</p>\n        </div>\n\n        <div id=\"pane-account\" class=\"settings-pane\">\n          <div class=\"settings-section-title\" data-i18n=\"tabAccount\">Cuenta</div>\n          <p class=\"settings-section-desc\" data-i18n=\"accountDesc\">Tu perfil, plan, correos y acceso.</p>\n          <div id=\"account-guest\" style=\"display:none;text-align:center;padding:18px 8px;\">\n            <p style=\"font-size:0.84rem;color:var(--muted);margin-bottom:12px\" data-i18n=\"needLogin\">Inicia sesión para sincronizar la cuenta.</p>\n            <a href=\"/login\" class=\"topbar-action-btn primary\" style=\"text-decoration:none\" data-i18n=\"signIn\">Acceder</a>\n          </div>\n          <div id=\"account-authed\">\n            <div class=\"settings-card\">\n              <div class=\"settings-kv\">\n                <div class=\"settings-kv-label\" data-i18n=\"displayName\">Nombre</div>\n                <div class=\"settings-kv-control\">\n                  <input type=\"text\" id=\"set-display-name\" class=\"form-input\" maxlength=\"80\" autocomplete=\"name\">\n                </div>\n              </div>\n              <div class=\"settings-kv\">\n                <div class=\"settings-kv-label\" data-i18n=\"emailLabel\">Correo</div>\n                <div class=\"settings-kv-value\" id=\"account-email-display\"></div>\n              </div>\n              <div class=\"settings-kv\">\n                <div class=\"settings-kv-label\" data-i18n=\"tabPlan\">Plan y facturación</div>\n                <span class=\"plan-badge\" id=\"account-plan-badge\">FREE</span>\n              </div>\n            </div>\n\n            <div class=\"settings-block-title\" data-i18n=\"emailPrefs\">Correos</div>\n            <p class=\"settings-hint\" data-i18n=\"emailsHint\">Elige qué correos quieres recibir en tu bandeja.</p>\n            <div class=\"settings-card\">\n              <label class=\"toggle-row\"><span data-i18n=\"notifyProduct\">Novedades de producto</span><input type=\"checkbox\" id=\"set-notify-product\" checked></label>\n              <label class=\"toggle-row\"><span data-i18n=\"notifySecurity\">Alertas de seguridad</span><input type=\"checkbox\" id=\"set-notify-security\" checked></label>\n              <label class=\"toggle-row\"><span data-i18n=\"notifyDigest\">Resumen ocasional</span><input type=\"checkbox\" id=\"set-notify-digest\"></label>\n              <div class=\"settings-actions\">\n                <button type=\"button\" id=\"test-email-btn\" class=\"topbar-action-btn\" data-i18n=\"testEmail\">Enviar correo de prueba</button>\n              </div>\n            </div>\n\n            <p id=\"oauth-pass-hint\" class=\"settings-hint\" style=\"display:none;margin-top:16px\"></p>\n            <div id=\"password-fields\">\n              <div class=\"settings-block-title\" data-i18n=\"passwordSection\">Contraseña</div>\n              <div class=\"settings-card\">\n                <div class=\"form-group\">\n                  <label class=\"form-label\" data-i18n=\"currentPassword\">Contraseña actual</label>\n                  <input type=\"password\" id=\"set-cur-pass\" class=\"form-input\" autocomplete=\"current-password\">\n                </div>\n                <div class=\"form-group\">\n                  <label class=\"form-label\" data-i18n=\"newPassword\">Nueva contraseña</label>\n                  <input type=\"password\" id=\"set-new-pass\" class=\"form-input\" autocomplete=\"new-password\" minlength=\"6\">\n                </div>\n                <div class=\"settings-actions\">\n                  <button type=\"button\" id=\"change-pass-btn\" class=\"topbar-action-btn primary\" data-i18n=\"changePassword\">Cambiar contraseña</button>\n                </div>\n              </div>\n            </div>\n\n            <div class=\"settings-block-title\" data-i18n=\"sessionTitle\">Sesión</div>\n            <div class=\"settings-card\" style=\"padding:16px\">\n              <div class=\"settings-kv-label\" data-i18n=\"logout\">Cerrar sesión</div>\n              <p class=\"settings-kv-sub\" data-i18n=\"sessionHint\">Cierra la sesión en este navegador. El historial local se queda.</p>\n              <button type=\"button\" id=\"settings-logout-btn-legacy\" class=\"logout-big-btn\" data-i18n=\"logout\">Cerrar sesión</button>\n            </div>\n          </div>\n        </div>\n\n        <div id=\"pane-appearance\" class=\"settings-pane\">\n          <div class=\"settings-section-title\" data-i18n=\"tabAppearance\">Apariencia</div>\n          <p class=\"settings-section-desc\" data-i18n=\"appearanceDesc\">Tema, tamaño de letra y densidad de la interfaz.</p>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"appearanceTheme\">Tema</label>\n            <div class=\"theme-grid\">\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"dark\"><span class=\"theme-swatch\" data-swatch=\"dark\"></span><span data-i18n=\"themeDark\">Oscuro</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"gray\"><span class=\"theme-swatch\" data-swatch=\"gray\"></span><span data-i18n=\"themeGray\">Gris</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"dim\"><span class=\"theme-swatch\" data-swatch=\"dim\"></span><span data-i18n=\"themeDim\">Carbón</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"navy\"><span class=\"theme-swatch\" data-swatch=\"navy\"></span><span data-i18n=\"themeNavy\">Marino</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"light\"><span class=\"theme-swatch\" data-swatch=\"light\"></span><span data-i18n=\"themeLight\">Claro</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"paper\"><span class=\"theme-swatch\" data-swatch=\"paper\"></span><span data-i18n=\"themePaper\">Papel</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"hacker\"><span class=\"theme-swatch\" data-swatch=\"hacker\"></span><span>Hacker</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"cyberpunk\"><span class=\"theme-swatch\" data-swatch=\"cyberpunk\"></span><span>Cyberpunk</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"sunset\"><span class=\"theme-swatch\" data-swatch=\"sunset\"></span><span>Sunset</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"ocean\"><span class=\"theme-swatch\" data-swatch=\"ocean\"></span><span>Ocean</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"forest\"><span class=\"theme-swatch\" data-swatch=\"forest\"></span><span>Forest</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"rose\"><span class=\"theme-swatch\" data-swatch=\"rose\"></span><span>Rose</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"lavender\"><span class=\"theme-swatch\" data-swatch=\"lavender\"></span><span>Lavender</span></button>\n              <button type=\"button\" class=\"theme-card\" data-pref=\"ta_theme\" data-value=\"system\"><span class=\"theme-swatch\" data-swatch=\"system\"></span><span data-i18n=\"themeSystem\">Sistema</span></button>\n            </div>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"accentLabel\">Acento</label>\n            <div class=\"accent-row\">\n              <button type=\"button\" class=\"accent-dot accent-auto\" data-pref=\"ta_accent\" data-value=\"auto\" title=\"Neutro\" aria-label=\"Neutro\"></button>\n              <button type=\"button\" class=\"accent-dot\" data-pref=\"ta_accent\" data-value=\"#38bdf8\" style=\"background:#38bdf8\" title=\"Cielo\"></button>\n              <button type=\"button\" class=\"accent-dot\" data-pref=\"ta_accent\" data-value=\"#a1a1aa\" style=\"background:#a1a1aa\" title=\"Gris\"></button>\n              <button type=\"button\" class=\"accent-dot\" data-pref=\"ta_accent\" data-value=\"#34d399\" style=\"background:#34d399\" title=\"Menta\"></button>\n              <button type=\"button\" class=\"accent-dot\" data-pref=\"ta_accent\" data-value=\"#2dd4bf\" style=\"background:#2dd4bf\" title=\"Teal\"></button>\n              <button type=\"button\" class=\"accent-dot\" data-pref=\"ta_accent\" data-value=\"#818cf8\" style=\"background:#818cf8\" title=\"Índigo\"></button>\n              <button type=\"button\" class=\"accent-dot\" data-pref=\"ta_accent\" data-value=\"#a78bfa\" style=\"background:#a78bfa\" title=\"Violeta\"></button>\n              <button type=\"button\" class=\"accent-dot\" data-pref=\"ta_accent\" data-value=\"#f59e0b\" style=\"background:#f59e0b\" title=\"Ámbar\"></button>\n              <button type=\"button\" class=\"accent-dot\" data-pref=\"ta_accent\" data-value=\"#fb7185\" style=\"background:#fb7185\" title=\"Rosa\"></button>\n            </div>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"fontSize\">Tamaño de letra</label>\n            <div class=\"choice-row\">\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_font\" data-value=\"sm\" data-i18n=\"fontSm\">Compacto</button>\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_font\" data-value=\"md\" data-i18n=\"fontMd\">Normal</button>\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_font\" data-value=\"lg\" data-i18n=\"fontLg\">Grande</button>\n            </div>\n          </div>\n          <div class=\"settings-card\">\n            <label class=\"toggle-row\"><span data-i18n=\"compactSidebar\">Barra lateral compacta</span><input type=\"checkbox\" id=\"set-compact-sb\"></label>\n            <label class=\"toggle-row\"><span data-i18n=\"reduceMotion\">Reducir movimiento</span><input type=\"checkbox\" id=\"set-reduce-motion\"></label>\n          </div>\n        </div>\n\n        <div id=\"pane-behavior\" class=\"settings-pane\">\n          <div class=\"settings-section-title\" data-i18n=\"tabBehavior\">Comportamiento</div>\n          <p class=\"settings-section-desc\" data-i18n=\"behaviorDesc\">Cómo envía, busca y confirma el workspace.</p>\n          <div class=\"settings-card\">\n            <label class=\"toggle-row\"><span data-i18n=\"enterToSend\">Enter envía el mensaje</span><input type=\"checkbox\" id=\"set-enter-send\" checked></label>\n            <label class=\"toggle-row\"><span data-i18n=\"autoSearch\">Buscar en la web por defecto</span><input type=\"checkbox\" id=\"set-auto-search\"></label>\n            <label class=\"toggle-row\"><span data-i18n=\"showTimestamps\">Mostrar hora en los mensajes</span><input type=\"checkbox\" id=\"set-show-time\"></label>\n            <label class=\"toggle-row\"><span data-i18n=\"confirmDeleteChat\">Confirmar al borrar un chat</span><input type=\"checkbox\" id=\"set-confirm-del\" checked></label>\n            <label class=\"toggle-row\"><span data-i18n=\"autoRead\">Leer en voz alta las respuestas</span><input type=\"checkbox\" id=\"set-auto-read\"></label>\n          </div>\n          <p class=\"settings-hint\" data-i18n=\"autoReadHint\">Al terminar cada respuesta, el navegador la lee. También puedes pulsar el altavoz del compositor o «Escuchar» en cada mensaje.</p>\n        </div>\n\n        <div id=\"pane-customize\" class=\"settings-pane\">\n          <div class=\"settings-section-title\" data-i18n=\"tabCustomize\">Personalizar</div>\n          <p class=\"settings-section-desc\" data-i18n=\"customizeDesc\">Instrucciones propias y tono de respuesta.</p>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"toneLabel\">Tono</label>\n            <div class=\"choice-row\">\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_tone\" data-value=\"auto\" data-i18n=\"toneAuto\">Auto</button>\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_tone\" data-value=\"direct\" data-i18n=\"toneDirect\">Directo</button>\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_tone\" data-value=\"technical\" data-i18n=\"toneTechnical\">Técnico</button>\n              <button type=\"button\" class=\"choice-pill\" data-pref=\"ta_tone\" data-value=\"concise\" data-i18n=\"toneConcise\">Conciso</button>\n            </div>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"systemPrompt\">Instrucción de sistema</label>\n            <textarea id=\"custom-system-prompt\" class=\"form-textarea\" placeholder=\"Cómo debe responder Personal AI…\"></textarea>\n          </div>\n          <div class=\"settings-card\">\n            <label class=\"toggle-row\"><span data-i18n=\"useDocsContext\">Usar documentos como memoria</span><input type=\"checkbox\" id=\"set-use-docs\" checked></label>\n            <label class=\"toggle-row\"><span data-i18n=\"adaptOn\">Adaptarse a mí</span><input type=\"checkbox\" id=\"set-adapt\" checked></label>\n          </div>\n          <p class=\"settings-hint\" data-i18n=\"adaptHint\">Personal recuerda cómo te llamas, lo que le pides que no olvide y los temas que sueles tratar. Dile «recuerda que…» o «olvida eso».</p>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"adaptSummary\">Lo que sé de ti</label>\n            <div id=\"adapt-summary\" class=\"settings-hint\">—</div>\n          </div>\n          <div id=\"adapt-notes\" class=\"settings-card\"></div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"adaptAdd\">Añadir un hecho</label>\n            <div style=\"display:flex;gap:6px\">\n              <input type=\"text\" id=\"adapt-note-input\" class=\"form-input\" style=\"flex:1\" data-i18n=\"adaptAddPh\" data-i18n-attr=\"placeholder\" placeholder=\"Recuerda que…\">\n              <button type=\"button\" id=\"adapt-note-btn\" class=\"topbar-action-btn primary\" data-i18n=\"save\">Guardar</button>\n            </div>\n          </div>\n          <button type=\"button\" id=\"adapt-forget-btn\" class=\"topbar-action-btn\" data-i18n=\"adaptForget\">Olvidar mi perfil</button>\n        </div>\n\n        \n        <div id=\"pane-providers\" class=\"settings-pane\">\n          <div class=\"settings-section-title\">模型供應商</div>\n          <p class=\"settings-section-desc\">連線到任何 OpenAI 相容的 <code>/chat/completions</code> 服務。API Key 在伺服器端加密保存，不會回傳到瀏覽器；自建模型可以不填 Key。點選供應商可編輯連線與管理模型。</p>\n          <p class=\"settings-hint\" id=\"server-default-hint\">沒有內建供應商：可在下方新增，或由部署者用 <code>PROVIDER_N_*</code> 環境變數設定（唯讀顯示）。新增後請到「一般」選擇預設模型。</p>\n          <p class=\"settings-hint\" id=\"provider-env-errors\" style=\"display:none;color:var(--red)\"></p>\n          <div class=\"prov-toolbar\">\n            <span class=\"form-label\" style=\"margin:0\">已新增的供應商</span>\n            <button type=\"button\" id=\"provider-new-btn\" class=\"topbar-action-btn primary\">＋ 新增供應商</button>\n          </div>\n          <div id=\"provider-list\" class=\"prov-list\" role=\"list\"></div>\n          <div class=\"settings-card prov-detail\" id=\"provider-detail\" hidden>\n            <div class=\"prov-detail-head\">\n              <button type=\"button\" id=\"provider-back-btn\" class=\"topbar-action-btn\" title=\"回到供應商清單\">← 清單</button>\n              <span id=\"provider-detail-title\" class=\"form-label\" style=\"margin:0;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap\"></span>\n              <button type=\"button\" id=\"provider-up-btn\" class=\"topbar-action-btn\" title=\"往前移（模型選單也依此排序）\">↑</button>\n              <button type=\"button\" id=\"provider-down-btn\" class=\"topbar-action-btn\" title=\"往後移\">↓</button>\n            </div>\n            <div class=\"settings-kv\">\n              <div class=\"settings-kv-label\">名稱</div>\n              <div class=\"settings-kv-control\"><input id=\"provider-name\" class=\"form-input\" type=\"text\" maxlength=\"60\" placeholder=\"例如 OpenAI\"></div>\n            </div>\n            <div class=\"settings-kv\">\n              <div class=\"settings-kv-label\">Base URL</div>\n              <div class=\"settings-kv-control\"><input id=\"provider-base\" class=\"form-input\" type=\"url\" placeholder=\"https://api.example.com/v1\" autocomplete=\"off\"></div>\n            </div>\n            <div class=\"settings-kv\">\n              <div class=\"settings-kv-label\">API Key</div>\n              <div class=\"settings-kv-control\"><input id=\"provider-key\" class=\"form-input\" type=\"password\" placeholder=\"sk-…（自建模型可留空）\" autocomplete=\"off\"><label class=\"settings-hint\" style=\"display:flex;gap:6px;align-items:center;margin-top:4px\"><input type=\"checkbox\" id=\"provider-clear-key\" disabled> 清除已儲存的 Key</label></div>\n            </div>\n            <p id=\"provider-env-note\" class=\"settings-hint\" style=\"display:none\"></p>\n            <div class=\"settings-actions\" style=\"display:flex;gap:6px;flex-wrap:wrap\">\n              <button type=\"button\" id=\"provider-test-btn\" class=\"topbar-action-btn\">測試連線</button>\n              <button type=\"button\" id=\"provider-save-btn\" class=\"topbar-action-btn primary\">儲存</button>\n              <button type=\"button\" id=\"provider-delete-btn\" class=\"topbar-action-btn btn-danger\">刪除</button>\n            </div>\n            <p id=\"provider-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n            <div class=\"mm\" id=\"model-manager\">\n              <div class=\"mm-head\">\n                <span class=\"form-label\" style=\"margin:0\">已加入的模型 <span id=\"mm-count\" class=\"settings-hint\"></span></span>\n                <button type=\"button\" id=\"provider-models-btn\" class=\"topbar-action-btn\">抓取模型</button>\n              </div>\n              <p class=\"settings-hint\" style=\"margin:2px 0 6px\">預設每個模型都支援工具與推理；👁 視覺需逐一確認（供應商資料、名稱推測或按「測試視覺」）。點徽章可手動切換。</p>\n              <div id=\"mm-added\" class=\"mm-list\"></div>\n              <div class=\"mm-manual\">\n                <input id=\"mm-manual-id\" class=\"form-input\" type=\"text\" placeholder=\"手動加入模型 ID，例如 gpt-4o-mini\" autocomplete=\"off\">\n                <select id=\"mm-manual-kind\" class=\"form-input\" style=\"width:auto\"><option value=\"chat\">聊天</option><option value=\"embed\">嵌入</option></select>\n                <button type=\"button\" id=\"mm-manual-add\" class=\"topbar-action-btn\">加入</button>\n              </div>\n              <div id=\"mm-available\" class=\"mm-available\" hidden>\n                <div class=\"mm-filters\">\n                  <input id=\"mm-filter\" class=\"form-input\" type=\"search\" placeholder=\"搜尋模型…\" autocomplete=\"off\">\n                  <select id=\"mm-cap-filter\" class=\"form-input\"><option value=\"\">全部能力</option><option value=\"vision\">👁 視覺</option><option value=\"tools\">🛠 工具</option><option value=\"reasoning\">🧠 推理</option><option value=\"embed\">嵌入</option></select>\n                  <select id=\"mm-state-filter\" class=\"form-input\"><option value=\"\">全部</option><option value=\"new\">未加入</option><option value=\"added\">已加入</option></select>\n                </div>\n                <div class=\"mm-bulk\">\n                  <span id=\"mm-avail-count\" class=\"settings-hint\"></span>\n                  <button type=\"button\" id=\"mm-add-selected\" class=\"topbar-action-btn\">勾選的加入聊天</button>\n                  <button type=\"button\" id=\"mm-add-selected-embed\" class=\"topbar-action-btn\">勾選的加入嵌入</button>\n                </div>\n                <div id=\"mm-avail-list\" class=\"mm-list mm-avail-list\"></div>\n              </div>\n            </div>\n          </div>\n          <p class=\"settings-hint\">只允許公開 HTTPS 位址。localhost、私有 IP、<code>.local</code>、<code>.internal</code> 會被拒絕。</p>\n        </div>\n\n        <div id=\"pane-agents\" class=\"settings-pane\">\n          <div class=\"settings-section-title\">Agent／角色</div>\n          <p class=\"settings-section-desc\">輸入框的角色選單與專案的「預設角色」都使用這裡的清單。每個 Agent 有自己的系統提示、預設模型與工具權限；權限由伺服器執行，被禁止的工具不會提供給模型。</p>\n          <div class=\"prov-toolbar\">\n            <span class=\"form-label\" style=\"margin:0\">全部 Agent</span>\n            <button type=\"button\" id=\"agent-new-btn\" class=\"topbar-action-btn primary\">＋ 新增 Agent</button>\n          </div>\n          <div id=\"agent-list\" class=\"prov-list\" role=\"list\"></div>\n          <div class=\"settings-card\" id=\"agent-editor\" hidden>\n            <div class=\"prov-detail-head\">\n              <button type=\"button\" id=\"agent-back-btn\" class=\"topbar-action-btn\">← 清單</button>\n              <span id=\"agent-editor-title\" class=\"form-label\" style=\"margin:0;flex:1\"></span>\n            </div>\n            <div class=\"settings-kv\"><div class=\"settings-kv-label\">圖示／名稱</div><div class=\"settings-kv-control\" style=\"display:flex;gap:6px\"><input id=\"agent-icon\" class=\"form-input\" style=\"width:56px;text-align:center\" maxlength=\"8\" placeholder=\"🤖\"><input id=\"agent-name\" class=\"form-input\" style=\"flex:1\" maxlength=\"60\" placeholder=\"例如：法規助理\"></div></div>\n            <div class=\"form-group\"><label class=\"form-label\" for=\"agent-prompt\">系統提示</label><textarea id=\"agent-prompt\" class=\"form-textarea\" rows=\"5\" maxlength=\"8000\" placeholder=\"描述這個 Agent 的身分、任務與回答方式\"></textarea></div>\n            <div class=\"settings-kv\"><div class=\"settings-kv-label\">預設模型</div><div class=\"settings-kv-control\"><select id=\"agent-model\" class=\"form-input\"></select></div></div>\n            <div class=\"settings-kv\"><div class=\"settings-kv-label\">溫度</div><div class=\"settings-kv-control\"><input id=\"agent-temp\" class=\"form-input\" type=\"number\" min=\"0\" max=\"2\" step=\"0.1\" placeholder=\"不指定（用輸入框設定）\"></div></div>\n            <div class=\"settings-kv\"><div class=\"settings-kv-label\">推理強度</div><div class=\"settings-kv-control\"><select id=\"agent-effort\" class=\"form-input\"><option value=\"\">依模型設定</option><option value=\"off\">關閉</option><option value=\"low\">低</option><option value=\"medium\">中</option><option value=\"high\">高</option></select></div></div>\n            <div class=\"form-label\" style=\"margin:10px 0 4px\">工具權限</div>\n            <p class=\"settings-hint\" style=\"margin:0 0 6px\">自動執行＝不詢問直接執行；每次詢問＝顯示「允許」卡片；禁止＝不提供給模型，伺服器也會拒絕。</p>\n            <div id=\"agent-perms\" class=\"agent-perms\"></div>\n            <details id=\"agent-tool-perms-box\" style=\"margin-top:6px\"><summary class=\"settings-hint\" style=\"cursor:pointer\">個別工具（覆寫上面的群組設定）</summary><div id=\"agent-tool-perms\" class=\"agent-perms\"></div></details>\n            <details style=\"margin-top:6px\"><summary class=\"settings-hint\" style=\"cursor:pointer\">這個 Agent 的選工具規則（留空＝用「工具規則」的全域設定）</summary><textarea id=\"agent-tool-rule\" class=\"form-textarea\" rows=\"3\" maxlength=\"4000\" style=\"margin-top:4px\"></textarea></details>\n            <div class=\"settings-actions\" style=\"display:flex;gap:6px;flex-wrap:wrap;margin-top:10px\">\n              <button type=\"button\" id=\"agent-save-btn\" class=\"topbar-action-btn primary\">儲存</button>\n              <button type=\"button\" id=\"agent-dup-btn\" class=\"topbar-action-btn\">複製</button>\n              <button type=\"button\" id=\"agent-reset-btn\" class=\"topbar-action-btn\">還原預設</button>\n              <button type=\"button\" id=\"agent-delete-btn\" class=\"topbar-action-btn btn-danger\">刪除</button>\n            </div>\n          </div>\n          <p id=\"agent-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n        </div>\n\n        <div id=\"pane-search\" class=\"settings-pane\">\n          <div class=\"settings-section-title\">網路搜尋</div>\n          <p class=\"settings-section-desc\">搜尋服務供輸入框的「網路搜尋」與模型的 web__search 工具共用。</p>\n          <div class=\"settings-card\" id=\"ws-card\" style=\"margin-top:10px\">\n            <div class=\"form-label\" style=\"margin-bottom:6px\">搜尋服務</div>\n            <p class=\"settings-hint\" style=\"margin-top:0\">輸入框「搜尋」開啟時，伺服器先用這裡的服務搜尋，再把摘要交給模型。Key 加密存在資料庫；用完額度時貼上新 Key 儲存即可，不用重新部署。</p>\n            <div style=\"display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px\">\n              <select id=\"ws-provider\" class=\"form-input\" style=\"flex:1;min-width:160px\">\n                <option value=\"\">自動（有 Key 的先用，Jina 優先）</option>\n                <option value=\"jina\">Jina（s.jina.ai）</option>\n                <option value=\"tavily\">Tavily</option>\n                <option value=\"off\">關閉</option>\n              </select>\n            </div>\n            <div style=\"display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px\">\n              <select id=\"ws-key-provider\" class=\"form-input\" style=\"width:120px\">\n                <option value=\"jina\">Jina Key</option>\n                <option value=\"tavily\">Tavily Key</option>\n              </select>\n              <input type=\"password\" id=\"ws-key\" class=\"form-input\" style=\"flex:1;min-width:160px\" placeholder=\"貼上新 Key（留空不變）\" autocomplete=\"off\">\n              <button type=\"button\" id=\"ws-key-clear-btn\" class=\"topbar-action-btn\">刪除此 Key</button>\n            </div>\n            <div style=\"display:flex;gap:6px;flex-wrap:wrap;align-items:center\">\n              <label class=\"settings-hint\" style=\"margin:0\">結果數 <input type=\"number\" id=\"ws-max\" class=\"form-input\" style=\"width:64px\" min=\"1\" max=\"5\"></label>\n              <label class=\"settings-hint\" style=\"margin:0\">每則字數 <input type=\"number\" id=\"ws-snippet\" class=\"form-input\" style=\"width:80px\" min=\"100\" max=\"1200\" step=\"50\"></label>\n              <label class=\"settings-hint\" style=\"margin:0\">總字數 <input type=\"number\" id=\"ws-context\" class=\"form-input\" style=\"width:84px\" min=\"300\" max=\"6000\" step=\"100\"></label>\n              <button type=\"button\" id=\"ws-save-btn\" class=\"topbar-action-btn primary\">儲存</button>\n            </div>\n            <p id=\"ws-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n          </div>\n          <div class=\"settings-card\" id=\"web-tools-card\" style=\"margin-top:14px\">\n            <div class=\"form-label\" style=\"margin-bottom:6px\">網路搜尋工具</div>\n            <label style=\"display:flex;align-items:center;gap:6px;cursor:pointer\">\n              <input type=\"checkbox\" id=\"web-tools-toggle\"> 讓模型自行搜尋網路（web__search，免確認）\n            </label>\n            <p class=\"settings-hint\" style=\"margin:4px 0 0\">需先在上方「搜尋服務」設定 Jina 或 Tavily 的 Key。開啟後，即使輸入框的「網路搜尋」沒開，模型需要即時資訊時也能自己搜尋並附上來源。</p>\n            <p id=\"web-tools-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n          </div>\n        </div>\n\n        <div id=\"pane-mcp\" class=\"settings-pane\">\n          <div class=\"settings-section-title\">MCP 工具</div>\n          <p class=\"settings-section-desc\">遠端 MCP 伺服器與它們提供的工具。工具的分類與優先順序在「工具規則」設定，誰能用在「Agent／角色」設定。</p>\n          <div class=\"settings-card\" id=\"mcp-card\" style=\"margin-top:14px\">\n            <div class=\"form-label\" style=\"margin-bottom:6px\">MCP 伺服器</div>\n            <p class=\"settings-hint\" style=\"margin-top:0\">連接遠端 MCP 伺服器（Streamable HTTP，需 HTTPS）。每個工具可單獨開關；是否需要你按「允許」才執行，由「Agent／角色」的權限決定（預設每次詢問）。Token 加密存在資料庫。本機（stdio）類 MCP 無法在 Netlify 上執行。</p>\n            <div id=\"mcp-list\"></div>\n            <div style=\"display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 6px\">\n              <input type=\"text\" id=\"mcp-name\" class=\"form-input\" style=\"width:140px\" placeholder=\"名稱\" autocomplete=\"off\">\n              <input type=\"url\" id=\"mcp-url\" class=\"form-input\" style=\"flex:1;min-width:200px\" placeholder=\"https://example.com/mcp\" autocomplete=\"off\">\n            </div>\n            <label style=\"display:flex;align-items:center;gap:6px;margin:4px 0 6px;cursor:pointer\">\n              <input type=\"checkbox\" id=\"mcp-auth\"> 需要認證（Authorization: Bearer Token）\n            </label>\n            <div id=\"mcp-auth-fields\" style=\"display:none;margin-bottom:6px\">\n              <input type=\"password\" id=\"mcp-token\" class=\"form-input\" style=\"width:100%\" placeholder=\"Token\" autocomplete=\"off\">\n              <details style=\"margin-top:4px\"><summary class=\"settings-hint\" style=\"cursor:pointer\">進階：伺服器要求其他標頭名稱（例如 X-API-Key）</summary>\n                <input type=\"text\" id=\"mcp-header\" class=\"form-input\" style=\"width:200px;margin-top:4px\" placeholder=\"Authorization\" autocomplete=\"off\">\n              </details>\n            </div>\n            <div style=\"display:flex;gap:6px;flex-wrap:wrap\">\n              <button type=\"button\" id=\"mcp-add-btn\" class=\"topbar-action-btn primary\">新增並連線</button>\n            </div>\n            <p id=\"mcp-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n          </div>\n        </div>\n\n        <div id=\"pane-kb\" class=\"settings-pane\">\n          <div class=\"settings-section-title\">知識庫檢索</div>\n          <p class=\"settings-section-desc\">知識庫（文件）的檢索方式，以及模型能否自行讀寫文件。</p>\n          <div class=\"settings-card\" id=\"doc-tools-card\" style=\"margin-top:14px\">\n            <div class=\"form-label\" style=\"margin-bottom:6px\">文件工具</div>\n            <label style=\"display:flex;align-items:center;gap:6px;cursor:pointer\">\n              <input type=\"checkbox\" id=\"doc-tools-toggle\"> 讓模型使用文件工具（讀取免確認，寫入需確認）\n            </label>\n            <p class=\"settings-hint\" style=\"margin:4px 0 0\">開啟後，模型可自行列出、搜尋、讀取知識庫文件；新增或修改文件前會先顯示確認卡，你按「允許」才會儲存。</p>\n            <p id=\"doc-tools-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n          </div>\n          <div class=\"settings-card\" id=\"embed-card\" style=\"margin-top:14px\">\n            <div class=\"form-label\" style=\"margin-bottom:6px\">語意檢索（嵌入模型）</div>\n            <p class=\"settings-hint\" style=\"margin-top:0\">選一個提供 <code>/embeddings</code> 的供應商（例如 OpenAI 的 text-embedding-3-small）。知識庫會同時用關鍵字與語意找段落。未設定時只用關鍵字檢索。</p>\n            <div style=\"display:flex;gap:6px;flex-wrap:wrap\">\n              <select id=\"embed-provider\" class=\"form-input\" style=\"flex:1;min-width:140px\"></select>\n              <input id=\"embed-model\" class=\"form-input\" style=\"flex:1;min-width:160px\" type=\"text\" list=\"embed-model-list\" placeholder=\"text-embedding-3-small\" autocomplete=\"off\"><datalist id=\"embed-model-list\"></datalist>\n            </div>\n            <div class=\"settings-actions\" style=\"display:flex;gap:6px;flex-wrap:wrap;margin-top:8px\">\n              <button type=\"button\" id=\"embed-save-btn\" class=\"topbar-action-btn primary\">儲存並測試</button>\n              <button type=\"button\" id=\"embed-run-btn\" class=\"topbar-action-btn\">補建索引</button>\n            </div>\n            <p id=\"embed-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n          </div>\n          <div class=\"settings-card\" id=\"kw-card\" style=\"margin-top:14px\">\n            <div class=\"form-label\" style=\"margin-bottom:6px\">關鍵字檢索</div>\n            <p class=\"settings-hint\" style=\"margin-top:0\">「自動」在資料庫支援時用中文斷詞＋BM25 排序（Neon Lakebase Search），沒有結果或出錯時退回二字組比對；也可固定只用其中一種。</p>\n            <div style=\"display:flex;gap:6px;flex-wrap:wrap\">\n              <select id=\"kw-mode\" class=\"form-input\" style=\"flex:1;min-width:160px\">\n                <option value=\"auto\">自動（建議）</option>\n                <option value=\"bm25\">中文斷詞＋BM25</option>\n                <option value=\"bigram\">二字組（舊版）</option>\n              </select>\n              <button type=\"button\" id=\"kw-save-btn\" class=\"topbar-action-btn primary\">儲存</button>\n            </div>\n            <p id=\"kw-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n          </div>\n        </div>\n\n        <div id=\"pane-tool-rules\" class=\"settings-pane\">\n          <div class=\"settings-section-title\">工具規則</div>\n          <p class=\"settings-section-desc\">決定模型何時、怎麼選擇工具。規則文字會放進系統提示；分類與優先順序會影響自動產生的規則（例如「抓網頁優先用 X」）。</p>\n          <div class=\"settings-card\">\n            <div class=\"settings-kv\"><div class=\"settings-kv-label\">使用工具</div><div class=\"settings-kv-control\"><select id=\"tp-mode\" class=\"form-input\"><option value=\"auto\">自動（模型自行判斷）</option><option value=\"needed\">需要時才用</option><option value=\"none\">禁止工具</option></select></div></div>\n            <div class=\"settings-kv\"><div class=\"settings-kv-label\">工具回合上限</div><div class=\"settings-kv-control\"><input id=\"tp-max-rounds\" class=\"form-input\" type=\"number\" min=\"1\" max=\"20\" step=\"1\"></div></div>\n            <div class=\"settings-kv\"><div class=\"settings-kv-label\">允許一次呼叫多個工具</div><div class=\"settings-kv-control\"><input id=\"tp-parallel\" type=\"checkbox\"></div></div>\n          </div>\n          <div class=\"settings-card\" style=\"margin-top:10px\">\n            <div class=\"form-label\" style=\"margin-bottom:4px\">選工具規則（注入系統提示）</div>\n            <textarea id=\"tp-rule\" class=\"form-textarea\" rows=\"5\" maxlength=\"4000\"></textarea>\n            <p class=\"settings-hint\" style=\"margin:4px 0\">與預設相同時會隨可用工具自動更新；修改後就固定使用你的文字。各 Agent 可另外覆寫。</p>\n            <button type=\"button\" id=\"tp-rule-reset\" class=\"topbar-action-btn\">還原預設</button>\n          </div>\n          <div class=\"settings-card\" style=\"margin-top:10px\">\n            <div class=\"form-label\" style=\"margin-bottom:4px\">工具分類與優先順序</div>\n            <p class=\"settings-hint\" style=\"margin:0 0 6px\">越上面越優先。分類選「自動」時依名稱與說明判斷。MCP 伺服器的分類會套用到它的所有工具（個別工具的設定優先）。</p>\n            <div id=\"tp-tools\" class=\"tp-tools\"></div>\n          </div>\n          <div class=\"settings-actions\" style=\"display:flex;gap:6px;flex-wrap:wrap;margin-top:10px\">\n            <button type=\"button\" id=\"tp-save-btn\" class=\"topbar-action-btn primary\">儲存工具規則</button>\n          </div>\n          <p id=\"tp-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n        </div>\n\n        <div id=\"pane-plan\" class=\"settings-pane\">\n          <div class=\"settings-section-title\" data-i18n=\"tabPlan\">Plan y facturación</div>\n          <p class=\"settings-section-desc\" data-i18n=\"planDesc\">Tu plan actual. El cobro con tarjeta llegará cuando se active Stripe.</p>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"currentPlan\">Plan actual</label>\n            <div><span class=\"plan-badge\" id=\"plan-current-badge\">FREE</span></div>\n          </div>\n          <a class=\"topbar-action-btn\" href=\"mailto:owner@personal-ai.workers.dev?subject=Personal%20AI%20Enterprise\" style=\"text-decoration:none;width:fit-content\" data-i18n=\"planContact\">Contactar para Enterprise</a>\n        </div>\n\n        <div id=\"pane-usage\" class=\"settings-pane\">\n          <div class=\"settings-section-title\" data-i18n=\"tabUsage\">Uso</div>\n          <p class=\"settings-section-desc\" data-i18n=\"usageDesc\">Consumo diario y cuándo se reinicia el cupo.</p>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"usageUsed\">Tokens de hoy</label>\n            <div id=\"usage-used\" style=\"font-weight:650\">—</div>\n            <div class=\"usage-bar\"><span id=\"usage-bar-fill\"></span></div>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"usageReset\">Reinicio disponible</label>\n            <div id=\"usage-reset\">00:00 UTC</div>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"opsToday\">Actividad de hoy (servicio)</label>\n            <div class=\"ops-grid\">\n              <div class=\"ops-stat\"><b id=\"ops-chats\">—</b><span data-i18n=\"opsChats\">Chats</span></div>\n              <div class=\"ops-stat\"><b id=\"ops-images\">—</b><span data-i18n=\"opsImages\">Imágenes</span></div>\n              <div class=\"ops-stat\"><b id=\"ops-voice\">—</b><span data-i18n=\"opsVoice\">Voz</span></div>\n              <div class=\"ops-stat\"><b id=\"ops-ideas\">—</b><span data-i18n=\"opsIdeas\">Ideas</span></div>\n            </div>\n          </div>\n        </div>\n\n        <div id=\"pane-ideas\" class=\"settings-pane\">\n          <div class=\"settings-section-title\" data-i18n=\"ideas\">Qué quieres añadir</div>\n          <p class=\"settings-section-desc\" data-i18n=\"ideasDesc\">Cuéntale a Owner qué función, corrección o mejora quieres. Llega a owner@personal-ai.workers.dev y entra en el informe diario.</p>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"ideaCat\">Tipo</label>\n            <div class=\"choice-row\">\n              <button type=\"button\" class=\"choice-pill active\" data-idea-cat=\"feat\" data-i18n=\"ideaCatFeat\">Función</button>\n              <button type=\"button\" class=\"choice-pill\" data-idea-cat=\"fix\" data-i18n=\"ideaCatFix\">Corrección</button>\n              <button type=\"button\" class=\"choice-pill\" data-idea-cat=\"other\" data-i18n=\"ideaCatOther\">Otro</button>\n            </div>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"ideas\">Idea</label>\n            <textarea id=\"idea-text\" class=\"form-input\" rows=\"5\" data-i18n=\"ideasPh\" data-i18n-attr=\"placeholder\" placeholder=\"Quiero que la IA…\"></textarea>\n          </div>\n          <div class=\"form-group\">\n            <label class=\"form-label\" data-i18n=\"ideasEmail\">Tu email (opcional)</label>\n            <input type=\"email\" id=\"idea-email\" class=\"form-input\" autocomplete=\"email\">\n          </div>\n          <input type=\"text\" class=\"hp-field\" id=\"idea-website\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\">\n          <div class=\"settings-actions\">\n            <button type=\"button\" id=\"idea-send-btn\" class=\"topbar-action-btn primary\" data-i18n=\"ideasSend\">Enviar a Owner</button>\n          </div>\n          <p class=\"settings-hint\" id=\"idea-status\"></p>\n        </div>\n\n        <div id=\"pane-skills\" class=\"settings-pane\">\n          <div class=\"settings-section-title\">技能</div>\n          <p class=\"settings-section-desc\">技能是一段固定指示，由伺服器在對話時加入。可設定每次都用、訊息含關鍵字時用，或在輸入框旁手動選用。</p>\n          <p class=\"settings-hint\" id=\"skills-offline\" style=\"display:none\">技能需要伺服器資料庫（DATABASE_URL）。</p>\n          <div id=\"skills-online\">\n            <label class=\"toggle-row\"><span>在對話中使用技能</span><input type=\"checkbox\" id=\"set-use-skills\" checked></label>\n            <div id=\"skills-list\" style=\"margin:10px 0\"></div>\n            <div class=\"settings-card\">\n              <div class=\"form-label\" id=\"skill-f-title\" style=\"margin-bottom:8px\">新增技能</div>\n              <div class=\"form-group\"><label class=\"form-label\" for=\"skill-f-name\">名稱</label><input id=\"skill-f-name\" class=\"form-input\" type=\"text\" maxlength=\"200\" placeholder=\"例：翻譯助手\"></div>\n              <div class=\"form-group\"><label class=\"form-label\" for=\"skill-f-desc\">說明（選填）</label><input id=\"skill-f-desc\" class=\"form-input\" type=\"text\" maxlength=\"2000\" placeholder=\"一句話說明用途\"></div>\n              <div class=\"form-group\"><label class=\"form-label\" for=\"skill-f-instr\">指示</label><textarea id=\"skill-f-instr\" class=\"form-textarea\" rows=\"5\" maxlength=\"50000\" placeholder=\"例：翻成英文，保留原文段落，專有名詞附原文。\"></textarea></div>\n              <div class=\"form-group\"><label class=\"form-label\" for=\"skill-f-trigger\">何時使用</label>\n                <select id=\"skill-f-trigger\" class=\"form-input\"><option value=\"manual\">手動選用</option><option value=\"keyword\">訊息含關鍵字時</option><option value=\"always\">每次對話</option></select></div>\n              <div class=\"form-group\" id=\"skill-f-keywords-row\" style=\"display:none\"><label class=\"form-label\" for=\"skill-f-keywords\">關鍵字（逗號分隔）</label><input id=\"skill-f-keywords\" class=\"form-input\" type=\"text\" placeholder=\"翻譯, translate\"></div>\n              <div style=\"display:flex;gap:6px;justify-content:flex-end\">\n                <button type=\"button\" id=\"skill-f-cancel\" class=\"topbar-action-btn\">清除</button>\n                <button type=\"button\" id=\"skill-f-save\" class=\"topbar-action-btn primary\">儲存技能</button>\n              </div>\n            </div>\n            <p class=\"settings-hint\" id=\"skills-status\" style=\"min-height:18px\"></p>\n          </div>\n        </div>\n        <div id=\"pane-memory\" class=\"settings-pane\">\n          <div class=\"settings-section-title\">記憶</div>\n          <p class=\"settings-section-desc\">記憶是關於你的事實與偏好，伺服器會挑相關的加入對話。只有你按「記住」或自己新增的內容才會保存。</p>\n          <p class=\"settings-hint\" id=\"memory-offline\" style=\"display:none\">記憶需要伺服器資料庫（DATABASE_URL）。</p>\n          <div id=\"memory-online\">\n            <label class=\"toggle-row\"><span>在對話中使用記憶</span><input type=\"checkbox\" id=\"set-use-memory\" checked></label>\n            <label class=\"toggle-row\"><span>回覆後建議可記住的事（會多呼叫一次模型）</span><input type=\"checkbox\" id=\"set-mem-suggest\" checked></label>\n            <div class=\"settings-card\" style=\"margin-top:10px\">\n              <div class=\"form-group\"><label class=\"form-label\" for=\"mem-f-content\">新增記憶</label><textarea id=\"mem-f-content\" class=\"form-textarea\" rows=\"2\" maxlength=\"4000\" placeholder=\"例：使用者偏好條列式回答\"></textarea></div>\n              <div style=\"display:flex;gap:6px;flex-wrap:wrap\">\n                <select id=\"mem-f-kind\" class=\"form-input\" style=\"flex:1;min-width:110px\"><option value=\"fact\">事實</option><option value=\"preference\">偏好</option><option value=\"instruction\">指示</option><option value=\"note\">備註</option></select>\n                <select id=\"mem-f-scope\" class=\"form-input\" style=\"flex:2;min-width:150px\"></select>\n                <button type=\"button\" id=\"mem-f-save\" class=\"topbar-action-btn primary\">記住</button>\n              </div>\n            </div>\n            <div class=\"form-label\" style=\"margin:12px 0 8px\">已保存（<span id=\"memory-count\">0</span>）</div>\n            <div id=\"memory-list\"></div>\n            <p class=\"settings-hint\" id=\"memory-status\" style=\"min-height:18px\"></p>\n          </div>\n        </div>\n        <div id=\"pane-data\" class=\"settings-pane\">\n          <div class=\"settings-section-title\" data-i18n=\"tabData\">Controles de datos</div>\n          <p class=\"settings-section-desc\" data-i18n=\"dataDesc\">Exportar, vaciar o no persistir el workspace en este navegador.</p>\n          <div class=\"settings-card\">\n            <label class=\"toggle-row\"><span data-i18n=\"sessionOnly\">No guardar chats al cerrar</span><input type=\"checkbox\" id=\"set-ephemeral\"></label>\n          </div>\n          <p class=\"settings-hint\" data-i18n=\"sessionOnlyHint\">Si está activo, el historial no se escribe en localStorage.</p>\n          <div class=\"settings-card\">\n            <div class=\"settings-actions\">\n              <button type=\"button\" id=\"btn-export-all\" class=\"topbar-action-btn\" data-i18n=\"exportAll\">Exportar chats y documentos</button>\n            </div>\n            <div class=\"settings-actions\">\n              <button type=\"button\" id=\"btn-clear-chats\" class=\"topbar-action-btn\" data-i18n=\"clearChats\">Vaciar historial de chats</button>\n            </div>\n            <div class=\"settings-actions\">\n              <button type=\"button\" id=\"btn-clear-docs\" class=\"topbar-action-btn\" data-i18n=\"empty\">Vaciar documentos</button>\n            </div>\n          </div>\n          <div class=\"settings-card\" id=\"backup-card\">\n            <div class=\"form-label\" style=\"margin-bottom:6px\">伺服器完整備份</div>\n            <p class=\"settings-hint\" style=\"margin-top:0\">包含對話、專案、知識庫、技能、記憶、設定與供應商（不含 API Key 與上傳檔案本體）。</p>\n            <div class=\"settings-actions\" style=\"display:flex;gap:6px;flex-wrap:wrap\">\n              <button type=\"button\" id=\"backup-download-btn\" class=\"topbar-action-btn\">下載備份</button>\n              <button type=\"button\" id=\"backup-restore-btn\" class=\"topbar-action-btn\">從備份還原</button>\n              <input type=\"file\" id=\"backup-restore-input\" accept=\"application/json,.json\" style=\"display:none\">\n            </div>\n            <p id=\"backup-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n          </div>\n          <div class=\"settings-card\" id=\"keys-card\">\n            <div class=\"form-label\" style=\"margin-bottom:6px\">API Key 加密金鑰</div>\n            <p class=\"settings-hint\" style=\"margin-top:0\">輪替時把新金鑰設為 ENCRYPTION_KEY、舊的設為 ENCRYPTION_KEY_PREVIOUS，部署後在這裡重新加密。</p>\n            <div class=\"settings-actions\"><button type=\"button\" id=\"rekey-btn\" class=\"topbar-action-btn\" style=\"display:none\">重新加密</button></div>\n            <p id=\"keys-status\" class=\"settings-hint\" style=\"min-height:18px\"></p>\n          </div>\n          <div class=\"settings-card\">\n            <div class=\"settings-actions\" style=\"display:flex;gap:6px;flex-wrap:wrap\">\n              <button type=\"button\" id=\"sync-now-btn\" class=\"topbar-action-btn\">與伺服器同步</button>\n              <button type=\"button\" id=\"settings-logout-btn\" class=\"topbar-action-btn\">登出</button>\n            </div>\n            <p id=\"sync-status\" class=\"settings-hint\" style=\"min-height:18px\">尚未連線伺服器</p>\n          </div>\n        </div>\n      </div>\n    </div>\n    <div class=\"modal-footer\">\n      <span id=\"settings-status\" class=\"settings-status\"></span>\n      <button class=\"settings-foot-btn\" data-modal=\"modal-settings\" type=\"button\" data-i18n=\"cancel\">Cancelar</button>\n      <button id=\"save-settings-btn\" class=\"settings-foot-btn primary\" type=\"button\" data-i18n=\"save\">Guardar</button>\n    </div>\n  </div>\n</div>\n\n<div class=\"modal-backdrop\" id=\"modal-profile\">\n  <div class=\"modal-card\">\n    <div class=\"modal-header\"><div class=\"modal-title\">Cuenta</div><button class=\"modal-close-btn\" data-modal=\"modal-profile\" type=\"button\">✕</button></div>\n    <div class=\"modal-body\" id=\"profile-modal-body\"></div>\n  </div>\n</div>\n\n<div class=\"modal-backdrop\" id=\"modal-knowledge\">\n  <div class=\"modal-card\">\n    <div class=\"modal-header\"><div class=\"modal-title\">Nuevo documento</div><button class=\"modal-close-btn\" data-modal=\"modal-knowledge\" type=\"button\">✕</button></div>\n    <div class=\"modal-body\">\n      <div class=\"form-group\">\n        <label class=\"form-label\">Título</label>\n        <input type=\"text\" id=\"train-title\" class=\"form-input\" placeholder=\"Especificación, notas, reglas…\">\n      </div>\n      <div class=\"form-group\">\n        <label class=\"form-label\">專案（資料夾）</label>\n        <select id=\"train-project\" class=\"form-input\"><option value=\"\">未分類</option></select>\n      </div>\n      <div class=\"form-group\">\n        <label class=\"form-label\">Contenido</label>\n        <textarea id=\"train-content\" class=\"form-textarea\" placeholder=\"Pega el texto…\"></textarea>\n      </div>\n      <div style=\"display:flex;justify-content:space-between;align-items:center\">\n        <input type=\"file\" id=\"import-rag-file\" style=\"display:none\" multiple accept=\".pdf,.docx,.txt,.md,.markdown,.json,.csv,.tsv,.log,.html,.htm,.xml,.yaml,.yml,.js,.ts,.py,.css,.sql,.srt\">\n        <button type=\"button\" id=\"import-docs-btn\" class=\"topbar-action-btn\">Importar archivos</button>\n        <button id=\"save-knowledge-btn\" class=\"topbar-action-btn primary\" type=\"button\">Guardar</button>\n      </div>\n      <div>\n        <div style=\"display:flex;justify-content:space-between;margin-bottom:8px\">\n          <span class=\"form-label\">Activos (<span id=\"knowledge-count\">0</span>/20)</span>\n          <button id=\"clear-rag-btn\" type=\"button\" style=\"background:none;border:none;color:var(--red);font-size:0.72rem;cursor:pointer\">Vaciar</button>\n        </div>\n        <div id=\"knowledge-list-box\"></div>\n      </div>\n      <div id=\"server-files-wrap\" style=\"display:none\">\n        <div style=\"display:flex;justify-content:space-between;margin:12px 0 8px\">\n          <span class=\"form-label\" id=\"server-files-title\">已上傳檔案</span>\n        </div>\n        <div id=\"server-files-box\"></div>\n        <p class=\"settings-hint\" id=\"files-status\" style=\"min-height:18px\"></p>\n        <p class=\"settings-hint\">PDF、DOCX、純文字會在瀏覽器抽出文字後加入知識庫；掃描型 PDF 沒有文字層，只保存檔案。</p>\n      </div>\n    </div>\n  </div>\n</div>\n\n<div class=\"cmd-overlay\" id=\"cmd-overlay\" role=\"dialog\" aria-label=\"Paleta de comandos\">\n  <div class=\"cmd-box\">\n    <input id=\"cmd-input\" type=\"search\" autocomplete=\"off\" placeholder=\"Ir a un comando…\" data-i18n=\"palettePh\" data-i18n-attr=\"placeholder\">\n    <div id=\"cmd-list\"></div>\n  </div>\n</div>\n\n</div>";


  // ── 錯誤回報 ─────────────────────────────────────────
  // 以前很多 try/catch 直接吞掉錯誤，畫面只剩空白或「出錯了」，無從追查。
  // reportError：寫進主控台、送到 /api/client-error（Netlify 日誌可查），visible=true 時在畫面下方顯示一條提示。
  var errQueue = [], errSent = 0, errTimer = null, errSeen = {};
  function errText(e) { return e && e.message ? String(e.message) : String(e || '未知錯誤'); }
  function showErrorBanner(msg) {
    try {
      var bar = document.getElementById('ta-error-banner');
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'ta-error-banner';
        bar.setAttribute('role', 'alert');
        bar.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);max-width:min(92vw,640px);z-index:99999;background:var(--elev,#222);color:var(--text,#fff);border:1px solid var(--red,#f87171);border-radius:10px;padding:10px 36px 10px 14px;font-size:0.85rem;box-shadow:0 6px 24px rgba(0,0,0,.35);word-break:break-word';
        var x = document.createElement('button');
        x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', '關閉');
        x.style.cssText = 'position:absolute;right:8px;top:6px;background:none;border:0;color:inherit;font-size:1.1rem;cursor:pointer';
        x.onclick = function() { bar.style.display = 'none'; };
        var span = document.createElement('span'); span.className = 'ta-error-text';
        bar.appendChild(span); bar.appendChild(x);
        document.body.appendChild(bar);
      }
      bar.querySelector('.ta-error-text').textContent = msg;
      bar.style.display = 'block';
      clearTimeout(bar._t);
      bar._t = setTimeout(function() { bar.style.display = 'none'; }, 12000);
    } catch (e2) {}
  }
  function flushErrors() {
    errTimer = null;
    if (!errQueue.length || errSent >= 30) { errQueue = []; return; }
    var batch = errQueue.splice(0, 20);
    errSent += batch.length;
    try {
      fetch('/api/client-error', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ errors: batch }), keepalive: true }).catch(function() {});
    } catch (e3) {}
  }
  function reportError(where, e, visible) {
    var msg = errText(e);
    try { console.error('[' + where + ']', e); } catch (e1) {}
    var key = where + '|' + msg;
    if (!errSeen[key]) {
      errSeen[key] = 1;
      var v = '';
      try { var sc = document.querySelector('script[src*="app.js"]'); v = sc ? (/[?&]v=([^&]+)/.exec(sc.getAttribute('src')) || [])[1] || '' : ''; } catch (e4) {}
      errQueue.push({ where: where, message: msg, stack: e && e.stack ? String(e.stack) : '', url: location.pathname, v: v, at: new Date().toISOString() });
      if (!errTimer) errTimer = setTimeout(flushErrors, 1500);
    }
    if (visible) showErrorBanner((typeof visible === 'string' ? visible : '發生錯誤') + '：' + msg);
  }
  window.TA_REPORT_ERROR = reportError;
  window.addEventListener('error', function(ev) {
    if (!ev || !ev.error) return; // 圖片等資源載入失敗沒有 error 物件，不提示
    reportError('window', ev.error, '程式錯誤');
  });
  window.addEventListener('unhandledrejection', function(ev) {
    var r = ev && ev.reason;
    if (r && (r.name === 'AbortError' || /abort/i.test(r.message || ''))) return;
    reportError('promise', r, '程式錯誤');
  });

  var currentChatId = Date.now().toString();
  var chats = {};
  try {
    var raw = localStorage.getItem('ta_ai_chats');
    if (raw) chats = JSON.parse(raw);
    if (!chats || typeof chats !== 'object' || Array.isArray(chats)) chats = {};
  } catch(e) { chats = {}; }

  var isGenerating = false;
  var isWebSearch = localStorage.getItem('ta_auto_search') === '1';
  var isImageMode = false;
  var currentLength = localStorage.getItem('ta_len_mode') || 'normal';
  var attachedFile = null;
  var currentUser = { name: 'Owner' };
  var authToken = 'cookie';
  (function consumeSocialCallback() {
    try {
      var params = new URLSearchParams(location.search);
      var state = params.get('state') || '';
      if (params.get('auth') !== 'x_callback' && state.indexOf('x_oauth_') !== 0) return;
      var code = params.get('code');
      history.replaceState({}, document.title, '/');
      if (!code) return;
      fetch('/api/auth/x', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: code, redirectUri: location.origin + '/?auth=x_callback' })
      }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok || !res.d.token) return;
          localStorage.setItem('personal_ai_token', res.d.token);
          localStorage.setItem('personal_ai_user', JSON.stringify(res.d.user));
          location.reload();
        }).catch(function () {});
    } catch (e) {}
  })();
  var knowledge = [];
  try {
    var rawK = localStorage.getItem('ta_knowledge');
    if (rawK) knowledge = JSON.parse(rawK);
    if (!Array.isArray(knowledge)) knowledge = [];
  } catch(e) { knowledge = []; }
  var customProviders = [];
  try {
    var rawC = localStorage.getItem('ta_providers');
    if (rawC) customProviders = JSON.parse(rawC);
    if (!Array.isArray(customProviders)) customProviders = [];
  } catch(e) { customProviders = []; }

  var documents = [];
  try {
    var rawD = localStorage.getItem('ta_documents');
    if (rawD) documents = JSON.parse(rawD);
    if (!Array.isArray(documents)) documents = [];
  } catch(e) { documents = []; }
  if (!documents.length && knowledge.length) {
    documents = knowledge.map(function(k, i) {
      return { id: 'doc_mig_' + i, title: k.title || 'Nota', content: k.content || '', type: 'note', created: Date.now(), projectId: null };
    });
  }

  var projects = [];
  try {
    var rawP = localStorage.getItem('ta_projects');
    if (rawP) projects = JSON.parse(rawP);
    if (!Array.isArray(projects)) projects = [];
  } catch(e) { projects = []; }
  var currentProjectId = null;
  try {
    var savedProj = localStorage.getItem('ta_project_active');
    if (savedProj && projects.some(function(p) { return p && p.id === savedProj; })) currentProjectId = savedProj;
  } catch(eAp) {}
  var sidebarView = 'chats';
  var publishedArtifacts = [];
  var abortCtl = null;
  // 沒有預設模型：使用者在設定選了才有（provider_id + model）
  var selectedModel = localStorage.getItem('ta_model') || '';
  try { localStorage.removeItem('ta_custom_key'); } catch(e) {} // 舊版瀏覽器 BYOK 欄位已移除
  // 沒有內建模型：舊的瀏覽器模式只列使用者自己加的模型（ensureModel）。
  var MODELS = [];
  var NO_MODEL_MSG = '請先在設定中新增供應商並選擇模型';
  var PROVIDERS_KEY = 'ta_providers_v1';
  var PROVIDER_ACTIVE_KEY = 'ta_provider_active';
  // 伺服器模式（Netlify + Neon）：供應商與 Key 存在伺服器（Key 加密、不回傳），模型選單依供應商分組。
  // 環境變數供應商（id env-N，source 'env'）唯讀：Key 只在伺服器環境變數，面板只顯示名稱、Base URL 與模型。
  var SERVER_PROVIDERS = [];   // [{id, name, base_url, has_key, api_key_hint, source, readonly, models:[{model_id, display_name}], embed_models:[...]}]
  var MODEL_GROUPS = [];       // [{provider:{id,name,source,readonly,has_key}, models:[{id,name}]}]（只有聊天模型）
  var ENV_PROVIDER_ERRORS = []; // [{index, error}]：PROVIDER_N_* 設定錯誤
  var selectedProviderId = '';
  try { selectedProviderId = localStorage.getItem(PROVIDER_ACTIVE_KEY) || ''; } catch(e) {}
  function serverMode() { return !!(syncMeta && syncMeta.enabled); }
  function findModel(pid, mid) {
    for (var i = 0; i < MODEL_GROUPS.length; i++) {
      var g = MODEL_GROUPS[i];
      if (g.provider.id !== pid) continue;
      for (var j = 0; j < g.models.length; j++) if (g.models[j].id === mid) return { group: g, model: g.models[j] };
    }
    return null;
  }
  async function loadServerProviders() {
    if (!serverMode()) return;
    var r = await storeFetch('GET', '/api/providers');
    SERVER_PROVIDERS = Array.isArray(r.providers) ? r.providers : [];
    ENV_PROVIDER_ERRORS = Array.isArray(r.env_errors) ? r.env_errors : [];
    var g = await storeFetch('GET', '/api/models/grouped');
    MODEL_GROUPS = Array.isArray(g.groups) ? g.groups : [];
    // 不自動選模型：預設模型由使用者在設定中選擇
    refreshProviderSelect();
    renderModelPicker();
    fillDefaultModelSelect();
  }
  function readProviders() {
    if (serverMode()) {
      return SERVER_PROVIDERS.map(function(p) {
        return { id: p.id, name: p.name, baseUrl: p.base_url, apiKey: '', hasKey: !!p.has_key, keyHint: p.api_key_hint || '',
          readonly: !!p.readonly, source: p.source || 'db', note: p.note || '',
          models: (p.models || []).map(function(m) { return m.model_id; }), model: p.models && p.models[0] ? p.models[0].model_id : '',
          embedModels: (p.embed_models || []).map(function(m) { return m.model_id; }) };
      });
    }
    try {
      var list = JSON.parse(localStorage.getItem(PROVIDERS_KEY) || '[]');
      return Array.isArray(list) ? list.filter(function(p) { return p && p.id && p.baseUrl; }) : [];
    } catch(e) { return []; }
  }
  function writeProviders(list) {
    try { localStorage.setItem(PROVIDERS_KEY, JSON.stringify(list)); } catch(e) {}
  }
  function providerById(id) {
    var list = readProviders();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  // 只用於舊的「瀏覽器保存 Key」模式；伺服器模式回傳 null，聊天改送 provider_id。
  function activeProvider() {
    if (serverMode()) return null;
    var list = readProviders();
    if (!list.length) return null;
    var id = localStorage.getItem(PROVIDER_ACTIVE_KEY) || '';
    return providerById(id) || list[0];
  }
  function ensureModel(id) {
    if (!id || serverMode()) return;
    for (var i = 0; i < MODELS.length; i++) if (MODELS[i].id === id) return;
    MODELS.push({ id: id, name: id, desc: '' });
  }
  function parseModelList(text) {
    var seen = {}, out = [];
    String(text || '').split(/[,\n]/).forEach(function(s) { s = s.trim(); if (s && !seen[s] && s.length <= 200) { seen[s] = true; out.push(s); } });
    return out.slice(0, 200);
  }
  // ── 供應商面板：上方列出全部供應商（卡片），點選後在下方編輯連線與管理模型 ─────────────
  // provEditingId：'' ＝沒有打開編輯；'__new' ＝新增中；其他＝編輯中的供應商 id
  var provEditingId = '';
  // 模型管理器狀態：chat／embed 為已加入的模型 {model_id, display_name, enabled, caps}；available 為「抓取模型」結果
  var MM = { pid: '', chat: [], embed: [], available: [], checked: {}, fetched: false };
  var CAP_LABEL = { vision: '👁 視覺', tools: '🛠 工具', reasoning: '🧠 推理' };
  var CAP_SRC = { meta: '供應商資料', heuristic: '名稱推測', probe: '已測試', manual: '手動' };
  function providerFormValues() {
    var get = function(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
    var clr = document.getElementById('provider-clear-key');
    return { name: get('provider-name'), baseUrl: get('provider-base'), apiKey: get('provider-key'), clearKey: !!(clr && clr.checked) };
  }
  function setProviderStatus(text, bad) {
    var el = document.getElementById('provider-status');
    if (!el) return;
    el.textContent = text || '';
    el.style.color = bad ? 'var(--red)' : 'var(--green)';
  }
  function editingProviderId() {
    return provEditingId && provEditingId !== '__new' ? provEditingId : '';
  }
  function serverProviderRaw(id) {
    for (var i = 0; i < SERVER_PROVIDERS.length; i++) if (SERVER_PROVIDERS[i].id === id) return SERVER_PROVIDERS[i];
    return null;
  }
  function providerHost(url) { try { return new URL(url).host; } catch(e) { return String(url || ''); } }
  function renderProviderList() {
    var box = document.getElementById('provider-list');
    if (!box) return;
    var list = readProviders();
    if (!list.length) { box.innerHTML = '<p class="settings-hint" style="margin:4px 0">尚未新增任何供應商。按「＋ 新增供應商」開始。</p>'; return; }
    var dbCount = list.filter(function(p) { return !p.readonly; }).length;
    var dbIdx = 0;
    box.innerHTML = list.map(function(p) {
      var raw = serverMode() ? serverProviderRaw(p.id) : null;
      var enabled = !raw || raw.enabled !== false;
      var nChat = serverMode() ? ((raw && raw.models) || []).length : (p.models && p.models.length ? p.models.length : (p.model ? 1 : 0));
      var nEmbed = serverMode() ? ((raw && raw.embed_models) || []).length : 0;
      var key = p.readonly ? (p.hasKey ? 'Key：環境變數' : '無 Key') : serverMode() ? (p.hasKey ? 'Key ' + (p.keyHint || '已設定') : '無 Key') : (p.apiKey ? 'Key 已設定' : '無 Key');
      var tags = (p.readonly ? '<span class="prov-tag">環境變數</span>' : '') + (serverMode() && p.id === selectedProviderId ? '<span class="prov-tag">使用中</span>' : '');
      var actions = '';
      if (!p.readonly && serverMode()) {
        var i = dbIdx++;
        actions = '<label class="settings-hint" title="停用後不會出現在模型選單" style="display:flex;align-items:center;gap:4px;margin:0"><input type="checkbox" data-prov-toggle="' + escapeHtml(p.id) + '"' + (enabled ? ' checked' : '') + '>啟用</label>' +
          '<button type="button" class="topbar-action-btn" data-prov-move="' + escapeHtml(p.id) + '" data-dir="-1" title="往前移"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
          '<button type="button" class="topbar-action-btn" data-prov-move="' + escapeHtml(p.id) + '" data-dir="1" title="往後移"' + (i === dbCount - 1 ? ' disabled' : '') + '>↓</button>';
      }
      return '<div class="prov-card' + (p.id === provEditingId ? ' active' : '') + (enabled ? '' : ' off') + '" role="listitem" data-provider-id="' + escapeHtml(p.id) + '" tabindex="0">' +
        '<div class="prov-card-main"><div class="prov-card-name">' + escapeHtml(p.name || providerHost(p.baseUrl)) + ' ' + tags + '</div>' +
        '<div class="prov-card-sub">' + escapeHtml(providerHost(p.baseUrl)) + '　·　' + escapeHtml(key) + '　·　' + nChat + ' 個聊天模型' + (nEmbed ? '、' + nEmbed + ' 個嵌入模型' : '') + '</div></div>' +
        '<div class="prov-card-actions">' + actions + '</div></div>';
    }).join('');
  }
  function capsOf(m) { return m && m.caps ? m.caps : { vision: false, tools: true, reasoning: true, effort: '', source: 'heuristic' }; }
  function mmLoadFrom(p, keepAvailable) {
    if (!keepAvailable) {
      MM.available = []; MM.checked = {}; MM.fetched = false;
      var av = document.getElementById('mm-available'); if (av) av.hidden = true;
    }
    MM.pid = p ? p.id : '';
    if (!p) { MM.chat = []; MM.embed = []; return; }
    if (serverMode()) {
      var raw = serverProviderRaw(p.id) || {};
      MM.chat = (raw.models || []).map(function(m) { return { model_id: m.model_id, display_name: m.display_name || '', enabled: m.enabled !== false, caps: m.caps || null }; });
      MM.embed = (raw.embed_models || []).map(function(m) { return { model_id: m.model_id, display_name: m.display_name || '', enabled: m.enabled !== false }; });
    } else {
      var ids = p.models && p.models.length ? p.models : (p.model ? [p.model] : []);
      MM.chat = ids.map(function(id) { return { model_id: id, display_name: '', enabled: true }; });
      MM.embed = [];
    }
  }
  function loadProviderForm(id) {
    var p = id && id !== '__new' ? providerById(id) : null;
    var detail = document.getElementById('provider-detail');
    if (detail) detail.hidden = !id;
    var set = function(elId, value) { var el = document.getElementById(elId); if (el) el.value = value || ''; };
    set('provider-name', p ? p.name : '');
    set('provider-base', p ? p.baseUrl : '');
    set('provider-key', serverMode() ? '' : (p ? p.apiKey : ''));
    var ro = !!(p && p.readonly);
    ['provider-name', 'provider-base', 'provider-key'].forEach(function(elId) { var el = document.getElementById(elId); if (el) el.readOnly = ro; });
    ['provider-save-btn', 'provider-delete-btn', 'mm-manual-add', 'mm-manual-id', 'mm-add-selected', 'mm-add-selected-embed'].forEach(function(elId) { var el = document.getElementById(elId); if (el) el.disabled = ro; });
    var del = document.getElementById('provider-delete-btn'); if (del) del.hidden = !p;
    ['provider-up-btn', 'provider-down-btn'].forEach(function(elId) { var el = document.getElementById(elId); if (el) el.hidden = !p || ro || !serverMode(); });
    var note = document.getElementById('provider-env-note');
    if (note) { note.style.display = ro ? '' : 'none'; note.textContent = ro ? (p.note || '由環境變數管理') + '：要修改連線或模型清單請到部署平台的 PROVIDER_N_* 環境變數，Key 不會傳到瀏覽器；模型能力（👁／🛠／🧠）仍可在下方調整。' : ''; }
    var keyEl = document.getElementById('provider-key');
    if (keyEl) keyEl.placeholder = ro ? (p.hasKey ? '由環境變數提供' : '未設定 Key') : serverMode() && p ? (p.hasKey ? ('已加密保存（' + p.keyHint + '），留空表示不變') : '未設定 Key（可留空）') : 'sk-…（自建模型可留空）';
    var clr = document.getElementById('provider-clear-key');
    if (clr) { clr.checked = false; clr.disabled = ro || !(serverMode() && p && p.hasKey); }
    var title = document.getElementById('provider-detail-title');
    if (title) title.textContent = p ? (p.name || p.baseUrl) : '新增供應商';
    var embedOpt = document.querySelector('#mm-manual-kind option[value="embed"]'); if (embedOpt) embedOpt.disabled = !serverMode();
    mmLoadFrom(p);
    renderModelManager();
    setProviderStatus(ro ? ('由環境變數管理：' + (p.name || p.baseUrl)) : p ? ('編輯中：' + (p.name || p.baseUrl)) : (id ? '新增供應商：填好連線資料、加入模型後按「儲存」' : ''), false);
    var errEl = document.getElementById('provider-env-errors');
    if (errEl) {
      errEl.style.display = ENV_PROVIDER_ERRORS.length ? '' : 'none';
      errEl.textContent = ENV_PROVIDER_ERRORS.length ? '環境變數供應商設定有誤（已略過）：' + ENV_PROVIDER_ERRORS.map(function(e) { return e.error; }).join('；') : '';
    }
  }
  function openProvider(id) {
    provEditingId = id || '';
    renderProviderList();
    loadProviderForm(provEditingId);
    var d = document.getElementById('provider-detail');
    if (d && provEditingId && d.scrollIntoView) { try { d.scrollIntoView({ block: 'nearest' }); } catch(e) {} }
  }
  // 舊名稱保留：其他程式（loadServerProviders 等）在資料更新後呼叫
  function refreshProviderSelect() {
    var list = readProviders();
    if (provEditingId && provEditingId !== '__new' && !list.some(function(p) { return p.id === provEditingId; })) provEditingId = '';
    renderProviderList();
    var id = editingProviderId();
    if (id && MM.pid === id) {
      // 同一個供應商的資料更新（例如加入模型、改能力）：只更新模型清單，保留表單輸入與抓取結果
      mmLoadFrom(providerById(id), true);
      renderModelManager();
      return;
    }
    loadProviderForm(provEditingId);
  }
  // 供應商排序：只調整資料庫中的供應商（環境變數供應商唯讀），把 sort_order 依新順序重寫
  async function moveProvider(delta, pid) {
    var id = pid || editingProviderId();
    if (!serverMode() || !id) return;
    var db = SERVER_PROVIDERS.filter(function(p) { return !p.readonly && p.source !== 'env'; });
    var i = -1;
    for (var k = 0; k < db.length; k++) if (db[k].id === id) i = k;
    if (i < 0) { setProviderStatus('環境變數供應商無法排序', true); return; }
    var j = i + delta;
    if (j < 0 || j >= db.length) return;
    var tmp = db[i]; db[i] = db[j]; db[j] = tmp;
    try {
      for (var n = 0; n < db.length; n++) {
        if (db[n].sort_order !== n) await storeFetch('PATCH', '/api/providers/' + encodeURIComponent(db[n].id), { sort_order: n });
      }
      await loadServerProviders();
      setProviderStatus('已調整順序', false);
    } catch (e) { setProviderStatus(e.message || '排序失敗', true); }
  }
  async function toggleProviderEnabled(id, on) {
    try {
      await storeFetch('PATCH', '/api/providers/' + encodeURIComponent(id), { enabled: !!on });
      await loadServerProviders();
      setProviderStatus(on ? '已啟用' : '已停用（不會出現在模型選單）', false);
    } catch(e) { setProviderStatus(e.message || '儲存失敗', true); renderProviderList(); }
  }
  function mmModelsBody() {
    var pack = function(list) { return list.map(function(m) { return { model_id: m.model_id, display_name: m.display_name || null, enabled: m.enabled !== false }; }); };
    return { models: pack(MM.chat), embed_models: pack(MM.embed) };
  }
  // 已存在的資料庫供應商：模型變更立即寫回；新增中：等按「儲存」一起送出
  async function mmPersist(msg) {
    renderModelManager();
    var id = editingProviderId();
    var p = id ? providerById(id) : null;
    if (!p || p.readonly) { if (!p) setProviderStatus('記得按「儲存」建立供應商。', false); return; }
    if (!serverMode()) {
      var list = readProviders();
      for (var i = 0; i < list.length; i++) if (list[i].id === id) { list[i].models = MM.chat.map(function(m) { return m.model_id; }); list[i].model = list[i].models[0] || ''; ensureModel(list[i].model); }
      writeProviders(list);
      renderProviderList();
      setProviderStatus(msg || '已更新模型清單', false);
      return;
    }
    try {
      await storeFetch('PUT', '/api/providers/' + encodeURIComponent(id) + '/models', mmModelsBody());
      await loadServerProviders();
      setProviderStatus(msg || '已更新模型清單', false);
    } catch(e) { setProviderStatus(e.message || '儲存模型失敗', true); }
  }
  function capBadges(m, kindChat, editable) {
    if (!kindChat || !serverMode()) return '';
    var c = capsOf(m);
    return ['vision', 'tools', 'reasoning'].map(function(k) {
      var on = k === 'vision' ? !!c.vision : c[k] !== false;
      return '<button type="button" class="cap-badge' + (on ? ' on' : '') + (editable ? '' : ' static') + '"' + (editable ? ' data-cap="' + k + '" data-model-id="' + escapeHtml(m.model_id) + '"' : ' tabindex="-1"') + ' title="' + (on ? '支援' : '不支援') + '（' + (CAP_SRC[c.source] || c.source || '') + '）' + (editable ? '，點一下切換' : '') + '">' + CAP_LABEL[k] + (on ? '' : ' ✕') + '</button>';
    }).join('');
  }
  function renderModelManager() {
    var box = document.getElementById('mm-added');
    if (!box) return;
    var id = editingProviderId();
    var p = id ? providerById(id) : null;
    var ro = !!(p && p.readonly);
    var canCaps = serverMode() && !!p; // 能力存在伺服器：新增中的供應商先儲存才能調整
    var cnt = document.getElementById('mm-count');
    if (cnt) cnt.textContent = '（聊天 ' + MM.chat.length + (serverMode() ? '、嵌入 ' + MM.embed.length : '') + '）';
    var rows = [];
    MM.chat.forEach(function(m) { rows.push(mmAddedRow(m, 'chat', ro, canCaps)); });
    MM.embed.forEach(function(m) { rows.push(mmAddedRow(m, 'embed', ro, canCaps)); });
    box.innerHTML = rows.length ? rows.join('') : '<p class="settings-hint" style="margin:2px 0">還沒有模型：按「抓取模型」從供應商取得清單，或在下方手動輸入模型 ID。</p>';
    renderAvailableModels();
  }
  function mmAddedRow(m, kind, ro, canCaps) {
    var c = capsOf(m);
    var mid = escapeHtml(m.model_id);
    var tools = '';
    if (kind === 'chat' && serverMode()) {
      tools += capBadges(m, true, canCaps);
      if (canCaps) {
        tools += '<select class="form-input" data-mm-effort="' + mid + '" title="推理強度（只在模型支援推理時送出）">' +
          [['', '推理：預設'], ['off', '推理：關'], ['low', '推理：低'], ['medium', '推理：中'], ['high', '推理：高']].map(function(o) { return '<option value="' + o[0] + '"' + ((c.effort || '') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
          '<button type="button" class="topbar-action-btn" data-mm-probe="vision" data-model-id="' + mid + '" title="送一張紅色小圖給模型，看它能否認出顏色">測試視覺</button>' +
          '<button type="button" class="topbar-action-btn" data-mm-probe="tools" data-model-id="' + mid + '" title="送一個測試工具，看模型是否回傳工具呼叫">測試工具</button>';
        tools += '<span class="cap-src">' + escapeHtml(CAP_SRC[c.source] || '') + '</span>';
      }
    }
    if (!ro) {
      tools += '<label class="settings-hint" style="display:flex;align-items:center;gap:3px;margin:0"><input type="checkbox" data-mm-enable="' + mid + '" data-kind="' + kind + '"' + (m.enabled !== false ? ' checked' : '') + '>啟用</label>' +
        '<button type="button" class="topbar-action-btn" data-mm-remove="' + mid + '" data-kind="' + kind + '" title="移除這個模型">移除</button>';
    }
    return '<div class="mm-row' + (m.enabled === false ? ' off' : '') + '" data-mm-row="' + mid + '">' +
      '<div class="mm-row-main">' + (ro ? '<div class="mm-row-name">' + escapeHtml(m.display_name || m.model_id) + '</div>'
        : '<input class="mm-row-name" data-mm-name="' + mid + '" data-kind="' + kind + '" value="' + escapeHtml(m.display_name || '') + '" placeholder="' + mid + '" title="顯示名稱（留空＝用模型 ID）" maxlength="200">') +
      '<div class="mm-row-id">' + mid + '　<span class="prov-tag">' + (kind === 'embed' ? '嵌入' : '聊天') + '</span></div></div>' +
      '<div class="mm-row-tools">' + tools + '</div></div>';
  }
  function mmHas(id, kind) {
    var list = kind === 'embed' ? MM.embed : MM.chat;
    for (var i = 0; i < list.length; i++) if (list[i].model_id === id) return true;
    return false;
  }
  function availableFiltered() {
    var q = ((document.getElementById('mm-filter') || {}).value || '').trim().toLowerCase();
    var cap = (document.getElementById('mm-cap-filter') || {}).value || '';
    var st = (document.getElementById('mm-state-filter') || {}).value || '';
    return MM.available.filter(function(it) {
      if (q && (it.id + ' ' + (it.name || '')).toLowerCase().indexOf(q) < 0) return false;
      var c = it.caps || {};
      if (cap === 'vision' && !c.vision) return false;
      if (cap === 'tools' && c.tools === false) return false;
      if (cap === 'reasoning' && c.reasoning === false) return false;
      if (cap === 'embed' && !it.embed) return false;
      var added = mmHas(it.id, 'chat') || mmHas(it.id, 'embed');
      if (st === 'new' && added) return false;
      if (st === 'added' && !added) return false;
      return true;
    });
  }
  function renderAvailableModels() {
    var wrap = document.getElementById('mm-available');
    var box = document.getElementById('mm-avail-list');
    if (!wrap || !box) return;
    wrap.hidden = !MM.fetched;
    if (!MM.fetched) return;
    var id = editingProviderId();
    var p = id ? providerById(id) : null;
    var ro = !!(p && p.readonly);
    var list = availableFiltered();
    var cnt = document.getElementById('mm-avail-count');
    if (cnt) cnt.textContent = '供應商共 ' + MM.available.length + ' 個模型，顯示 ' + Math.min(list.length, 300) + ' 個';
    box.innerHTML = list.length ? list.slice(0, 300).map(function(it) {
      var mid = escapeHtml(it.id);
      var inChat = mmHas(it.id, 'chat'), inEmbed = mmHas(it.id, 'embed');
      var c = it.caps || {};
      var badges = it.embed ? '<span class="cap-badge static on">嵌入</span>' : ['vision', 'tools', 'reasoning'].map(function(k) {
        var on = k === 'vision' ? !!c.vision : c[k] !== false;
        return on ? '<span class="cap-badge static on" title="' + escapeHtml(CAP_SRC[c.source] || '') + '">' + CAP_LABEL[k] + '</span>' : '';
      }).join('');
      var btns = ro ? '' : (inChat ? '<span class="prov-tag">已加入聊天</span>' : '<button type="button" class="topbar-action-btn" data-mm-add="chat" data-model-id="' + mid + '">加入聊天</button>') +
        (serverMode() ? (inEmbed ? '<span class="prov-tag">已加入嵌入</span>' : '<button type="button" class="topbar-action-btn" data-mm-add="embed" data-model-id="' + mid + '">加入嵌入</button>') : '');
      return '<div class="mm-row">' + (ro ? '' : '<input type="checkbox" data-mm-check="' + mid + '"' + (MM.checked[it.id] ? ' checked' : '') + ' aria-label="勾選 ' + mid + '">') +
        '<div class="mm-row-main"><div class="mm-row-name">' + escapeHtml(it.name || it.id) + '</div>' + (it.name ? '<div class="mm-row-id">' + mid + '</div>' : '') + '</div>' +
        '<div class="mm-row-tools">' + badges + btns + '</div></div>';
    }).join('') : '<p class="settings-hint">沒有符合條件的模型。</p>';
  }
  function mmAdd(ids, kind) {
    var added = 0;
    ids.forEach(function(id) {
      id = String(id || '').trim();
      if (!id || id.length > 200 || mmHas(id, kind)) return;
      var it = null;
      for (var i = 0; i < MM.available.length; i++) if (MM.available[i].id === id) it = MM.available[i];
      var row = { model_id: id, display_name: it && it.name ? it.name : '', enabled: true };
      if (kind === 'chat') { row.caps = it && it.caps ? { vision: !!it.caps.vision, tools: it.caps.tools !== false, reasoning: it.caps.reasoning !== false, effort: '', source: it.caps.source } : null; MM.chat.push(row); }
      else MM.embed.push(row);
      added++;
    });
    return added;
  }
  async function mmProbe(btn, modelId, kind) {
    var id = editingProviderId();
    if (!id || !serverMode()) return;
    btn.disabled = true;
    var orig = btn.textContent;
    btn.textContent = '測試中…';
    try {
      var r = await storeFetch('POST', '/api/providers/' + encodeURIComponent(id) + '/models/probe', { model_id: modelId, kind: kind });
      var label = kind === 'vision' ? '視覺' : '工具呼叫';
      if (r.supported === true) setProviderStatus(modelId + '：支援' + label + '。' + (r.detail ? '（' + r.detail + '）' : ''), false);
      else if (r.supported === false) setProviderStatus(modelId + '：不支援' + label + '。' + (r.detail ? '（' + r.detail + '）' : ''), true);
      else setProviderStatus(modelId + '：無法判斷' + label + '支援（' + (r.detail || '') + '），可手動切換徽章。', true);
      await loadServerProviders();
    } catch(e) { setProviderStatus('測試失敗：' + (e.message || ''), true); }
    finally { btn.disabled = false; btn.textContent = orig; }
  }
  async function mmSetCaps(modelId, patch, msg) {
    var id = editingProviderId();
    if (!id || !serverMode()) return;
    try {
      await storeFetch('PUT', '/api/providers/' + encodeURIComponent(id) + '/models/caps', Object.assign({ model_id: modelId }, patch));
      await loadServerProviders();
      setProviderStatus(msg || '已更新模型能力', false);
    } catch(e) { setProviderStatus(e.message || '儲存失敗', true); }
  }
  async function modelManagerClick(ev) {
    var t = ev.target.closest ? ev.target.closest('button,input') : ev.target;
    if (!t) return;
    var mid = t.getAttribute('data-model-id');
    if (t.hasAttribute('data-cap') && mid) {
      var k = t.getAttribute('data-cap');
      var m = null;
      for (var i = 0; i < MM.chat.length; i++) if (MM.chat[i].model_id === mid) m = MM.chat[i];
      var c = capsOf(m);
      var on = k === 'vision' ? !!c.vision : c[k] !== false;
      var patch = {}; patch[k] = !on;
      await mmSetCaps(mid, patch, mid + '：' + CAP_LABEL[k] + (on ? ' 已設為不支援' : ' 已設為支援'));
    } else if (t.hasAttribute('data-mm-probe') && mid) {
      await mmProbe(t, mid, t.getAttribute('data-mm-probe'));
    } else if (t.hasAttribute('data-mm-remove')) {
      var rid = t.getAttribute('data-mm-remove'), kind = t.getAttribute('data-kind');
      if (kind === 'embed') MM.embed = MM.embed.filter(function(x) { return x.model_id !== rid; });
      else MM.chat = MM.chat.filter(function(x) { return x.model_id !== rid; });
      await mmPersist('已移除：' + rid);
    } else if (t.hasAttribute('data-mm-add') && mid) {
      if (mmAdd([mid], t.getAttribute('data-mm-add'))) await mmPersist('已加入：' + mid);
    }
  }
  async function modelManagerChange(ev) {
    var t = ev.target;
    var id;
    if ((id = t.getAttribute('data-mm-enable'))) {
      var list = t.getAttribute('data-kind') === 'embed' ? MM.embed : MM.chat;
      list.forEach(function(m) { if (m.model_id === id) m.enabled = !!t.checked; });
      await mmPersist(t.checked ? '已啟用：' + id : '已停用：' + id);
    } else if ((id = t.getAttribute('data-mm-name'))) {
      var l2 = t.getAttribute('data-kind') === 'embed' ? MM.embed : MM.chat;
      l2.forEach(function(m) { if (m.model_id === id) m.display_name = t.value.trim().slice(0, 200); });
      await mmPersist('已更新顯示名稱');
    } else if ((id = t.getAttribute('data-mm-effort'))) {
      await mmSetCaps(id, { effort: t.value }, '已設定推理強度');
    } else if ((id = t.getAttribute('data-mm-check'))) {
      if (t.checked) MM.checked[id] = true; else delete MM.checked[id];
    }
  }
  async function addCheckedModels(kind) {
    var ids = Object.keys(MM.checked);
    if (!ids.length) { setProviderStatus('請先勾選要加入的模型', true); return; }
    var n = mmAdd(ids, kind);
    MM.checked = {};
    if (n) await mmPersist('已加入 ' + n + ' 個' + (kind === 'embed' ? '嵌入' : '聊天') + '模型');
    else { renderModelManager(); setProviderStatus('勾選的模型都已加入', false); }
  }
  async function addManualModel() {
    var el = document.getElementById('mm-manual-id');
    var kindEl = document.getElementById('mm-manual-kind');
    var ids = parseModelList(el ? el.value : '');
    if (!ids.length) { setProviderStatus('請輸入模型 ID', true); return; }
    var kind = kindEl && kindEl.value === 'embed' && serverMode() ? 'embed' : 'chat';
    var n = mmAdd(ids, kind);
    if (el) el.value = '';
    if (n) await mmPersist('已加入：' + ids.join('、'));
    else setProviderStatus('這些模型已在清單中', false);
  }
  async function saveProvider() {
    var v = providerFormValues();
    var currentId = editingProviderId();
    var editing = currentId ? providerById(currentId) : null;
    if (editing && editing.readonly) { setProviderStatus('此供應商由環境變數管理，無法在這裡修改', true); return; }
    if (!v.name) v.name = '供應商';
    if (!/^https:\/\//i.test(v.baseUrl)) { setProviderStatus('Base URL 必須是 HTTPS', true); return; }
    try { new URL(v.baseUrl); } catch(e) { setProviderStatus('Base URL 格式不正確', true); return; }
    // 輸入框還有沒按「加入」的模型 ID：一起加入
    var pendingEl = document.getElementById('mm-manual-id');
    if (pendingEl && pendingEl.value.trim()) { mmAdd(parseModelList(pendingEl.value), (document.getElementById('mm-manual-kind') || {}).value === 'embed' && serverMode() ? 'embed' : 'chat'); pendingEl.value = ''; renderModelManager(); }
    if (!serverMode() && !MM.chat.length) { setProviderStatus('請加入至少一個模型（按「抓取模型」或手動輸入）', true); return; }
    // API Key 可以留空：自建模型或不需驗證的相容閘道。
    if (serverMode()) {
      var body = { name: v.name, base_url: v.baseUrl.replace(/\/+$/, '') };
      if (!currentId) Object.assign(body, mmModelsBody());
      if (v.apiKey) body.api_key = v.apiKey;
      else if (currentId && v.clearKey) { body.api_key = ''; body.clear_key = true; }
      setProviderStatus('儲存中…', false);
      try {
        var r = currentId ? await storeFetch('PATCH', '/api/providers/' + encodeURIComponent(currentId), body)
                          : await storeFetch('POST', '/api/providers', body);
        var saved = r.provider;
        if (saved) provEditingId = saved.id;
        await loadServerProviders();
        if (saved && !currentId && saved.models && saved.models.length && !selectedModel) setModel(saved.id + '|' + saved.models[0].model_id);
        var keyEl = document.getElementById('provider-key'); if (keyEl) keyEl.value = '';
        setProviderStatus('已儲存：' + v.name + (saved && saved.has_key ? '（Key 已加密）' : '（無 Key）') + (saved && !saved.models.length && !saved.embed_models.length ? '。接著按「抓取模型」加入模型。' : ''), false);
      } catch(e) { setProviderStatus(e && e.message ? e.message : '儲存失敗', true); }
      return;
    }
    var list = readProviders();
    var existing = currentId ? providerById(currentId) : null;
    var ids = MM.chat.map(function(m) { return m.model_id; });
    var item = { id: existing ? existing.id : ('p' + Date.now()), name: v.name, baseUrl: v.baseUrl.replace(/\/+$/, ''), apiKey: v.apiKey, model: ids[0], models: ids };
    if (existing) {
      for (var i = 0; i < list.length; i++) if (list[i].id === existing.id) list[i] = item;
    } else list.push(item);
    writeProviders(list);
    localStorage.setItem(PROVIDER_ACTIVE_KEY, item.id);
    ids.forEach(ensureModel);
    provEditingId = item.id;
    setModel(item.model);
    renderProviderList();
    setProviderStatus('已儲存：' + item.name, false);
  }
  async function deleteProvider() {
    var id = editingProviderId();
    if (!id) { setProviderStatus('目前沒有可刪除的供應商', true); return; }
    var target = providerById(id);
    if (target && target.readonly) { setProviderStatus('此供應商由環境變數管理，無法刪除', true); return; }
    if (!confirm('刪除這個供應商設定？')) return;
    if (serverMode()) {
      try { await storeFetch('DELETE', '/api/providers/' + encodeURIComponent(id)); } catch(e) { setProviderStatus(e.message || '刪除失敗', true); return; }
      provEditingId = '';
      await loadServerProviders();
      setProviderStatus('已刪除', false);
      return;
    }
    var list = readProviders().filter(function(p) { return p.id !== id; });
    writeProviders(list);
    localStorage.setItem(PROVIDER_ACTIVE_KEY, list[0] ? list[0].id : '');
    provEditingId = '';
    refreshProviderSelect();
    setProviderStatus('已刪除', false);
  }
  // 測試連線（apply=false）或抓取模型清單（apply=true，顯示在可搜尋的清單中供勾選加入）
  async function fetchProviderModels(apply) {
    var v = providerFormValues();
    var currentId = editingProviderId();
    var current = currentId ? providerById(currentId) : null;
    var ro = !!(current && current.readonly);
    if (!v.baseUrl) { setProviderStatus('請先填寫 Base URL', true); return; }
    setProviderStatus('正在連線…', false);
    try {
      var data;
      if (serverMode() && currentId && (ro || !v.apiKey)) {
        // 已儲存的供應商：由伺服器解密 Key（或讀環境變數 Key）後代為查詢，Key 不經過瀏覽器
        data = await storeFetch('POST', '/api/providers/' + encodeURIComponent(currentId) + '/discover', {});
      } else {
        var res = await fetch('/api/models', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ baseUrl: v.baseUrl, apiKey: v.apiKey }) });
        data = await res.json().catch(function() { return {}; });
        if (!res.ok) throw new Error(data.message || data.error || ('HTTP ' + res.status));
      }
      var items = Array.isArray(data.items) ? data.items : (Array.isArray(data.models) ? data.models : []).map(function(id) { return { id: id, name: '', caps: null, embed: /embed/i.test(id) }; });
      if (apply) {
        MM.available = items; MM.checked = {}; MM.fetched = true;
        renderModelManager();
        // 中繼資料能力已由伺服器記下：重新整理已加入模型的徽章
        if (serverMode() && currentId) { try { await loadServerProviders(); } catch(e) { reportError('loadServerProviders', e); } }
      }
      setProviderStatus('連線成功，取得 ' + items.length + ' 個模型' + (apply ? (ro ? '（環境變數供應商的模型清單請改 PROVIDER_N_MODELS / PROVIDER_N_EMBED_MODELS）' : '，在下方搜尋、篩選並勾選要加入的模型') : ''), false);
    } catch(e) {
      setProviderStatus(e && e.message ? e.message : '連線失敗', true);
    }
  }
  function initProviderUI() {
    refreshProviderSelect();
    var bind = function(id, fn) { var el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
    var list = document.getElementById('provider-list');
    if (list) {
      list.addEventListener('click', function(ev) {
        var t = ev.target;
        var mv = t.closest && t.closest('[data-prov-move]');
        if (mv) { ev.stopPropagation(); moveProvider(Number(mv.getAttribute('data-dir')) || 0, mv.getAttribute('data-prov-move')); return; }
        if (t.hasAttribute && (t.hasAttribute('data-prov-toggle') || (t.closest && t.closest('label')))) return;
        var card = t.closest && t.closest('[data-provider-id]');
        if (card) openProvider(card.getAttribute('data-provider-id'));
      });
      list.addEventListener('change', function(ev) {
        var id = ev.target.getAttribute && ev.target.getAttribute('data-prov-toggle');
        if (id) toggleProviderEnabled(id, ev.target.checked);
      });
      list.addEventListener('keydown', function(ev) {
        if (ev.key !== 'Enter' && ev.key !== ' ') return;
        var card = ev.target.getAttribute && ev.target.getAttribute('data-provider-id');
        if (card) { ev.preventDefault(); openProvider(card); }
      });
    }
    bind('provider-up-btn', function() { moveProvider(-1); });
    bind('provider-down-btn', function() { moveProvider(1); });
    bind('provider-new-btn', function() { openProvider('__new'); var n = document.getElementById('provider-name'); if (n && n.focus) n.focus(); });
    bind('provider-back-btn', function() { openProvider(''); });
    bind('provider-save-btn', saveProvider);
    bind('provider-delete-btn', deleteProvider);
    bind('provider-test-btn', function() { fetchProviderModels(false); });
    bind('provider-models-btn', function() { fetchProviderModels(true); });
    bind('mm-manual-add', addManualModel);
    bind('mm-add-selected', function() { addCheckedModels('chat'); });
    bind('mm-add-selected-embed', function() { addCheckedModels('embed'); });
    var manual = document.getElementById('mm-manual-id');
    if (manual) manual.addEventListener('keydown', function(ev) { if (ev.key === 'Enter') { ev.preventDefault(); addManualModel(); } });
    var mmBox = document.getElementById('model-manager');
    if (mmBox) { mmBox.addEventListener('click', modelManagerClick); mmBox.addEventListener('change', modelManagerChange); }
    ['mm-filter', 'mm-cap-filter', 'mm-state-filter'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener(id === 'mm-filter' ? 'input' : 'change', renderAvailableModels);
    });
    var active = activeProvider();
    if (active) { ensureModel(active.model); (active.models || []).forEach(ensureModel); if (active.model) setModel(active.model); }
  }
  // ── 伺服器儲存（Netlify + Neon）─────────────────────────────────
  // 取代舊 D1 同步：伺服器為主，localStorage 只當快取。
  // 推送：saveChats / saveDocuments / saveProjects / 儲存設定 → scheduleSync() → 1.5 秒後把有變動的項目送到伺服器。
  // 拉取：啟動時與按「立即同步」時，以伺服器為準更新本機；本機尚未送出的修改保留並稍後送出。
  var STORE_META_KEY = 'ta_store_meta_v2';
  var syncMeta = { enabled: false, applying: false, busy: false, timer: 0, pending: false, hashes: {}, srv: {}, providersImported: false };
  try {
    var savedStore = JSON.parse(localStorage.getItem(STORE_META_KEY) || '{}');
    if (savedStore && typeof savedStore === 'object') {
      syncMeta.hashes = savedStore.hashes && typeof savedStore.hashes === 'object' ? savedStore.hashes : {};
      syncMeta.srv = savedStore.srv && typeof savedStore.srv === 'object' ? savedStore.srv : {};
      syncMeta.providersImported = !!savedStore.providersImported;
    }
    localStorage.removeItem('ta_sync_meta_v1');
  } catch(eStore) {}
  function saveSyncMeta() {
    try { localStorage.setItem(STORE_META_KEY, JSON.stringify({ hashes: syncMeta.hashes, srv: syncMeta.srv, providersImported: syncMeta.providersImported })); } catch(e) {}
  }
  function setSyncStatus(text, bad) {
    var el = document.getElementById('sync-status');
    if (!el) return;
    el.textContent = text || '';
    el.style.color = bad ? 'var(--red)' : 'var(--muted)';
  }
  // localStorage 鍵 → 伺服器 settings 鍵。ta_ephemeral、ta_project_active 是裝置狀態，不上傳。
  var STORE_SETTINGS = {
    ta_custom_prompt: 'custom_prompt', ta_tone: 'tone', ta_len_mode: 'len_mode', ta_auto_search: 'auto_search',
    ta_use_docs: 'use_docs', ta_timezone: 'timezone', ta_adapt: 'adapt',
    ta_prompt_favs: 'prompt_favs', ta_prompt_recent: 'prompt_recent',
    ta_model: 'active_model_id', ta_provider_active: 'active_provider_id',
    ta_theme: 'ui.theme', ta_font: 'ui.font', ta_accent: 'ui.accent', ta_compact_sb: 'ui.compact_sb',
    ta_reduce_motion: 'ui.reduce_motion', ta_show_time: 'ui.show_time', ta_enter_send: 'ui.enter_send',
    ta_confirm_del: 'ui.confirm_del', ta_auto_read: 'ui.auto_read',
    ta_use_skills: 'use_skills', ta_use_memory: 'use_memory', ta_mem_suggest: 'memory_suggest'
  };
  function storeHash(value) {
    var s = typeof value === 'string' ? value : JSON.stringify(value);
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; }
    return s.length + ':' + h.toString(36);
  }
  async function storeFetch(method, path, body) {
    var opts = { method: method, credentials: 'same-origin', headers: {} };
    if (body !== undefined) { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body); }
    var res = await fetch(path, opts);
    if (res.status === 401) { location.href = '/login'; throw new Error('請重新登入'); }
    var data = await res.json().catch(function() { return {}; });
    if (!res.ok && !(method === 'DELETE' && res.status === 404)) throw new Error(data.message || data.error || ('HTTP ' + res.status));
    return data;
  }
  window.TA_STORE = { fetch: storeFetch };

  // 本機格式 ↔ 伺服器格式
  function chatForHash(c) {
    return { title: c.title || '', projectId: c.projectId || null, pinned: !!c.pinned, archived: !!c.archived,
      messages: (c.messages || []).map(function(m) { return [m.role, m.content, m.sources || [], m.image || '']; }) };
  }
  function chatToServer(id, c) {
    return { id: id, title: String(c.title || '').slice(0, 300), project_id: c.projectId || null, pinned: !!c.pinned, archived: !!c.archived,
      messages: (c.messages || []).map(function(m) {
        var big = m.image && String(m.image).length > 2000;
        return { role: m.role === 'ai' ? 'assistant' : m.role, content: m.content || '', sources: m.sources || [], at: m.at, image: m.image && !big ? m.image : undefined,
          attachments: big ? [{ type: 'image', placeholder: true, mime: 'image/jpeg' }] : undefined, mid: m.mid || undefined };
      }) };
  }
  function chatFromServer(sc) {
    return { title: sc.title || '', projectId: sc.project_id || null, pinned: !!sc.pinned, archived: !!sc.archived,
      updatedAt: Date.parse(sc.updated_at) || Date.now(),
      messages: (sc.messages || []).map(function(m) {
        var out = { role: m.role === 'assistant' ? 'ai' : m.role, content: m.content || '', sources: m.sources || [], at: Date.parse(m.created_at) || Date.now() };
        if (m.meta && m.meta.image) out.image = m.meta.image;
        if (m.meta && m.meta.mid) out.mid = m.meta.mid;
        return out;
      }) };
  }
  function docForHash(d) { return { t: d.title || '', c: d.content || '', ty: d.type || 'note', p: d.projectId || null, f: d.fileId || null }; }
  function docToServer(d) {
    var ty = d.type === 'file' || d.type === 'web' || d.type === 'knowledge' ? d.type : 'note';
    return { id: d.id, title: String(d.title || '').slice(0, 500), content: String(d.content || ''), doc_type: ty, project_id: d.projectId || null,
      data: { legacy_type: d.type || null, created: d.created || null, lang: d.lang || null, size: d.size || null } };
  }
  function docFromServer(sd) {
    var data = sd.data || {};
    var out = { id: sd.id, title: sd.title || '', content: sd.content || '', type: data.legacy_type || sd.doc_type || 'note',
      projectId: sd.project_id || null, created: data.created || Date.parse(sd.created_at) || Date.now(), lang: data.lang || undefined,
      updatedAt: Date.parse(sd.updated_at) || Date.now() };
    if (sd.file_id) { out.fileId = sd.file_id; out.fullLength = Number(sd.length) || 0; if (data.file) out.file = data.file; }
    return out;
  }
  function projectForHash(p) { var c = {}; Object.keys(p).forEach(function(k) { if (k !== 'updatedAt') c[k] = p[k]; }); return c; }
  function projectToServer(p) {
    var data = {};
    Object.keys(p).forEach(function(k) { if (['id', 'name', 'description', 'instructions', 'updatedAt'].indexOf(k) === -1) data[k] = p[k]; });
    return { id: p.id, name: String(p.name || '未命名專案').slice(0, 200), description: p.description || '', instructions: p.instructions || '', data: data };
  }
  function projectFromServer(sp) {
    var p = {};
    var data = sp.data || {};
    Object.keys(data).forEach(function(k) { p[k] = data[k]; });
    p.id = sp.id; p.name = sp.name; p.description = sp.description || ''; p.instructions = sp.instructions || '';
    p.updatedAt = Date.parse(sp.updated_at) || Date.now();
    return p;
  }
  function settingsSnapshot() {
    var out = {};
    Object.keys(STORE_SETTINGS).forEach(function(lk) {
      var v = null;
      try { v = localStorage.getItem(lk); } catch(e) {}
      if (v !== null) out[STORE_SETTINGS[lk]] = v;
    });
    return out;
  }
  function localProfileRaw() { try { return localStorage.getItem('ta_profile') || ''; } catch(e) { return ''; } }

  async function pullSync() {
    if (!syncMeta.enabled || syncMeta.busy) return false;
    syncMeta.busy = true;
    syncMeta.applying = true;
    var imported = 0;
    try {
      // 1) 設定：伺服器有值 → 覆蓋本機；本機有、伺服器沒有 → 稍後推送
      var sres = await storeFetch('GET', '/api/settings');
      var serverSettings = sres.settings || {};
      var autoBefore = localStorage.getItem('ta_auto_search');
      Object.keys(STORE_SETTINGS).forEach(function(lk) {
        var sk = STORE_SETTINGS[lk];
        if (!(sk in serverSettings)) return;
        var v = serverSettings[sk];
        var str = typeof v === 'string' ? v : JSON.stringify(v);
        var local = localStorage.getItem(lk);
        var h = syncMeta.hashes['setting:' + sk];
        if (local !== null && h && h !== storeHash(local)) return; // 本機有未送出的修改
        try { localStorage.setItem(lk, str); } catch(e) {}
        syncMeta.hashes['setting:' + sk] = storeHash(str);
      });
      selectedModel = localStorage.getItem('ta_model') || selectedModel;
      // 「預設網路搜尋」由伺服器同步改變時（例如另一台裝置開啟），立即套用到輸入框開關，不必重新整理
      if (localStorage.getItem('ta_auto_search') !== autoBefore) {
        isWebSearch = localStorage.getItem('ta_auto_search') === '1';
        var wsp = document.getElementById('web-search-pill');
        if (wsp) wsp.classList.toggle('active', isWebSearch);
        try { syncDockMenu(); } catch(eDock) {}
      }
      // 2) 個人資料
      var pres = await storeFetch('GET', '/api/profile');
      if (pres.profile && Object.keys(pres.profile).length) {
        var pstr = JSON.stringify(pres.profile);
        var ph = syncMeta.hashes.profile;
        if (!(ph && ph !== storeHash(localProfileRaw()))) {
          try { localStorage.setItem('ta_profile', pstr); } catch(e) {}
          syncMeta.hashes.profile = storeHash(pstr);
        }
      }
      // 3) 專案
      var prj = (await storeFetch('GET', '/api/projects?limit=2000')).items || [];
      var touchedProjects = false;
      var serverProjectIds = {};
      prj.forEach(function(sp) {
        serverProjectIds[sp.id] = true;
        var local = null, idx = -1;
        for (var i = 0; i < projects.length; i++) if (projects[i] && projects[i].id === sp.id) { local = projects[i]; idx = i; break; }
        var key = 'project:' + sp.id;
        if (local && syncMeta.hashes[key] && syncMeta.hashes[key] !== storeHash(projectForHash(local))) return;
        if (syncMeta.srv[key] === sp.updated_at && local) return;
        var np = projectFromServer(sp);
        if (idx >= 0) projects[idx] = np; else projects.push(np);
        syncMeta.hashes[key] = storeHash(projectForHash(np));
        syncMeta.srv[key] = sp.updated_at;
        touchedProjects = true;
      });
      projects = projects.filter(function(p) {
        if (!p || !p.id || serverProjectIds[p.id]) return true;
        if (syncMeta.hashes['project:' + p.id]) { delete syncMeta.hashes['project:' + p.id]; touchedProjects = true; return false; } // 其他裝置已刪除
        imported++; return true; // 從未上傳 → 保留並推送
      });
      // 4) 文件（知識庫）
      var docs = (await storeFetch('GET', '/api/documents?full=compact&limit=2000')).items || [];
      var touchedDocs = false;
      var serverDocIds = {};
      docs.forEach(function(sd) {
        serverDocIds[sd.id] = true;
        var local = null, idx = -1;
        for (var i = 0; i < documents.length; i++) if (documents[i] && documents[i].id === sd.id) { local = documents[i]; idx = i; break; }
        var key = 'doc:' + sd.id;
        if (local && syncMeta.hashes[key] && syncMeta.hashes[key] !== storeHash(docForHash(local))) return;
        if (syncMeta.srv[key] === sd.updated_at && local) return;
        var nd = docFromServer(sd);
        if (idx >= 0) documents[idx] = nd; else documents.push(nd);
        syncMeta.hashes[key] = storeHash(docForHash(nd));
        syncMeta.srv[key] = sd.updated_at;
        touchedDocs = true;
      });
      documents = documents.filter(function(d) {
        if (!d || !d.id || serverDocIds[d.id]) return true;
        if (syncMeta.hashes['doc:' + d.id]) { delete syncMeta.hashes['doc:' + d.id]; touchedDocs = true; return false; }
        imported++; return true;
      });
      // 5) 對話：列表只含標題與時間，有變動的才抓完整內容
      var convs = (await storeFetch('GET', '/api/conversations?limit=1000')).conversations || [];
      var touchedChats = false;
      var serverChatIds = {};
      for (var ci = 0; ci < convs.length; ci++) {
        var sc = convs[ci];
        serverChatIds[sc.id] = true;
        var ckey = 'chat:' + sc.id;
        var lc = chats[sc.id];
        // 正在產生回答（含工具回合、確認卡）的對話不在此時覆蓋／重繪，避免畫面上的工具小字與確認卡被清掉；下次同步再對齊
        if (isGenerating && sc.id === currentChatId) continue;
        if (lc && syncMeta.hashes[ckey] && syncMeta.hashes[ckey] !== storeHash(chatForHash(lc))) continue;
        if (lc && syncMeta.srv[ckey] === sc.updated_at) continue;
        var full = (await storeFetch('GET', '/api/conversations/' + encodeURIComponent(sc.id))).conversation;
        if (!full) continue;
        var nc = chatFromServer(full);
        chats[sc.id] = nc;
        syncMeta.hashes[ckey] = storeHash(chatForHash(nc));
        syncMeta.srv[ckey] = sc.updated_at;
        touchedChats = true;
      }
      Object.keys(chats).forEach(function(id) {
        var c = chats[id];
        if (!c || c.ephemeral || c.readOnly || serverChatIds[id]) return;
        if (syncMeta.hashes['chat:' + id]) { delete chats[id]; delete syncMeta.hashes['chat:' + id]; touchedChats = true; return; }
        if (c.messages && c.messages.length) imported++;
      });
      if (touchedProjects) { saveProjects(); }
      if (touchedDocs) { saveDocuments(); }
      if (touchedChats) {
        saveChats();
        var curC = chats[currentChatId];
        if (currentProjectId && !isGenerating && (!curC || !curC.messages || !curC.messages.length)) openProjectChat(currentProjectId);
        else if (curC && !isGenerating) loadChatView();
      }
      if (touchedProjects || touchedDocs || touchedChats) renderSidebar();
      saveSyncMeta();
      setSyncStatus(imported ? ('正在把 ' + imported + ' 項本機資料上傳到伺服器…') : '已與伺服器同步', false);
      return true;
    } catch(e) {
      setSyncStatus('讀取伺服器資料失敗：' + (e && e.message ? e.message : '網路錯誤'), true);
      return false;
    } finally {
      syncMeta.busy = false;
      syncMeta.applying = false;
    }
  }

  async function pushSync() {
    if (!syncMeta.enabled) return false;
    if (syncMeta.busy) { syncMeta.pending = true; return false; }
    syncMeta.busy = true;
    var sent = 0;
    try {
      // 設定
      var snap = settingsSnapshot();
      var patch = {}, any = false;
      Object.keys(snap).forEach(function(sk) {
        if (syncMeta.hashes['setting:' + sk] !== storeHash(snap[sk])) { patch[sk] = snap[sk]; any = true; }
      });
      if (any) {
        await storeFetch('PUT', '/api/settings', { settings: patch });
        Object.keys(patch).forEach(function(sk) { syncMeta.hashes['setting:' + sk] = storeHash(patch[sk]); sent++; });
      }
      // 個人資料
      var praw = localProfileRaw();
      if (praw && syncMeta.hashes.profile !== storeHash(praw)) {
        var pobj = null; try { pobj = JSON.parse(praw); } catch(e) {}
        if (pobj && typeof pobj === 'object') { await storeFetch('PUT', '/api/profile', { profile: pobj }); sent++; }
        syncMeta.hashes.profile = storeHash(praw);
      }
      // 專案（先送，文件與對話會參照）
      var present = {};
      for (var i = 0; i < projects.length; i++) {
        var p = projects[i];
        if (!p || !p.id) continue;
        var key = 'project:' + p.id; present[key] = true;
        var h = storeHash(projectForHash(p));
        if (syncMeta.hashes[key] === h) continue;
        var r = await storeFetch('POST', '/api/projects', projectToServer(p));
        syncMeta.hashes[key] = h; if (r.item) syncMeta.srv[key] = r.item.updated_at; sent++;
      }
      for (var j = 0; j < documents.length; j++) {
        var d = documents[j];
        if (!d || !d.id) continue;
        var dkey = 'doc:' + d.id; present[dkey] = true;
        if (d.fileId) continue; // 檔案抽出的文件由伺服器管理，本機只有前 3000 字，不回寫
        var dh = storeHash(docForHash(d));
        if (syncMeta.hashes[dkey] === dh) continue;
        var dr = await storeFetch('POST', '/api/documents', docToServer(d));
        syncMeta.hashes[dkey] = dh; if (dr.item) syncMeta.srv[dkey] = dr.item.updated_at; sent++;
      }
      var ids = Object.keys(chats);
      for (var k = 0; k < ids.length; k++) {
        var id = ids[k], c = chats[id];
        if (!c || c.ephemeral || c.readOnly || !c.messages || !c.messages.length) continue;
        if (!/^[A-Za-z0-9_-]{1,100}$/.test(id)) continue;
        var ckey = 'chat:' + id; present[ckey] = true;
        var ch = storeHash(chatForHash(c));
        if (syncMeta.hashes[ckey] === ch) continue;
        var cr = await storeFetch('PUT', '/api/conversations/' + encodeURIComponent(id), chatToServer(id, c));
        syncMeta.hashes[ckey] = ch; if (cr.conversation) syncMeta.srv[ckey] = cr.conversation.updated_at; sent++;
      }
      // 本機刪除 → 伺服器軟刪除
      var kinds = { project: '/api/projects/', doc: '/api/documents/', chat: '/api/conversations/' };
      var hkeys = Object.keys(syncMeta.hashes);
      for (var x = 0; x < hkeys.length; x++) {
        var hk = hkeys[x], type = hk.split(':')[0], hid = hk.slice(type.length + 1);
        if (!kinds[type] || present[hk]) continue;
        if (type === 'chat' && chats[hid]) continue; // 還在但沒有訊息
        await storeFetch('DELETE', kinds[type] + encodeURIComponent(hid));
        delete syncMeta.hashes[hk]; delete syncMeta.srv[hk]; sent++;
      }
      saveSyncMeta();
      setSyncStatus(sent ? ('已儲存到伺服器（' + sent + ' 項）') : '已與伺服器同步', false);
      return true;
    } catch(e) {
      saveSyncMeta();
      setSyncStatus('儲存到伺服器失敗：' + (e && e.message ? e.message : '網路錯誤') + '（資料仍在本機，稍後重試）', true);
      clearTimeout(syncMeta.timer);
      syncMeta.timer = setTimeout(function() { pushSync(); }, 15000);
      return false;
    } finally {
      syncMeta.busy = false;
      if (syncMeta.pending) { syncMeta.pending = false; scheduleSync(); }
    }
  }
  function scheduleSync() {
    if (!syncMeta.enabled || syncMeta.applying) return;
    clearTimeout(syncMeta.timer);
    syncMeta.timer = setTimeout(function() { pushSync(); }, 1500);
  }
  // 舊版瀏覽器內的供應商（含 API Key）→ 伺服器加密保存，成功後從瀏覽器移除 Key。
  async function importLocalProviders() {
    if (syncMeta.providersImported) return 0;
    var list = [];
    try { list = JSON.parse(localStorage.getItem(PROVIDERS_KEY) || '[]'); } catch(e) {}
    if (!Array.isArray(list)) list = [];
    var existing = {};
    SERVER_PROVIDERS.forEach(function(p) { existing[p.id] = true; });
    var n = 0, failed = 0;
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!p || !p.baseUrl) continue;
      var pid = /^[A-Za-z0-9_-]{1,64}$/.test(String(p.id || '')) ? String(p.id) : undefined;
      if (pid && existing[pid]) continue;
      try {
        await storeFetch('POST', '/api/providers', { id: pid, name: p.name || '供應商', base_url: p.baseUrl, api_key: p.apiKey || '', models: Array.isArray(p.models) && p.models.length ? p.models : (p.model ? [p.model] : []) });
        n++;
      } catch(e) { failed++; }
    }
    if (!failed) {
      try { localStorage.removeItem(PROVIDERS_KEY); } catch(e) {}
      syncMeta.providersImported = true;
      saveSyncMeta();
    }
    return n;
  }
  async function syncBootstrap() {
    if (!syncMeta.enabled) { setSyncStatus('此部署未設定伺服器儲存，資料只保存在這個瀏覽器', false); return; }
    setSyncStatus('正在讀取伺服器資料…', false);
    await pullSync();
    try {
      await loadServerProviders();
      if (await importLocalProviders()) await loadServerProviders();
    } catch(e) { setProviderStatus('讀取供應商失敗：' + (e && e.message ? e.message : ''), true); }
    await loadAgentsForComposer();
    await pushSync();
    if (serverFilesEnabled) refreshServerFiles();
    loadSkills();
    maybeBackfillEmbeddings();
  }
  function syncNow() {
    if (!syncMeta.enabled) { setSyncStatus('此部署未設定伺服器儲存', true); return; }
    setSyncStatus('同步中…', false);
    pullSync().then(function() { return loadServerProviders(); }).then(function() { return loadAgentsForComposer(); }).then(function() { return pushSync(); });
  }

  // ── 檔案上傳（第三階段）──────────────────────────────────────
  // 1) POST /api/files 取得 presigned PUT → 2) 瀏覽器直傳物件儲存（不經 Netlify Function）
  // 3) 瀏覽器抽文字（PDF: pdf.js、DOCX: mammoth、文字檔直接讀）→ 4) POST /api/files/:id/complete 寫入知識庫
  var PDFJS_BASE = window.__TA_PDFJS_BASE || '/assets/vendor/pdfjs-6.5.438/'; // __TA_PDFJS_* 只給測試用
  var MAMMOTH_SRC = '/assets/vendor/mammoth-1.8.0.min.js';
  var MAX_EXTRACT_CHARS = 900000;
  var serverFilesEnabled = false;
  var serverMaxUploadMb = 25;
  var serverFiles = [];
  var pdfjsPromise = null, mammothPromise = null;
  var TEXT_EXT = /\.(txt|md|markdown|json|csv|tsv|log|html?|css|js|mjs|ts|tsx|jsx|py|rb|go|rs|java|kt|c|h|cpp|hpp|cs|php|sh|sql|xml|ya?ml|toml|ini|srt|vtt)$/i;
  function fileKind(f) {
    var n = String(f.name || '').toLowerCase();
    if (/\.pdf$/.test(n) || f.type === 'application/pdf') return 'pdf';
    if (/\.docx$/.test(n) || f.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') return 'docx';
    if (TEXT_EXT.test(n) || /^text\//.test(f.type || '') || f.type === 'application/json') return 'text';
    return 'binary';
  }
  function loadPdfjs() {
    if (window.__TA_PDFJS) return Promise.resolve(window.__TA_PDFJS);
    if (!pdfjsPromise) {
      pdfjsPromise = import(PDFJS_BASE + 'pdf.min.mjs').then(function(lib) {
        lib.GlobalWorkerOptions.workerSrc = PDFJS_BASE + 'pdf.worker.min.mjs';
        return lib;
      }).catch(function(e) { pdfjsPromise = null; throw e; });
    }
    return pdfjsPromise;
  }
  function loadMammoth() {
    if (window.mammoth) return Promise.resolve(window.mammoth);
    if (!mammothPromise) {
      mammothPromise = new Promise(function(resolve, reject) {
        var s = document.createElement('script');
        s.src = MAMMOTH_SRC;
        s.onload = function() { window.mammoth ? resolve(window.mammoth) : reject(new Error('mammoth 載入失敗')); };
        s.onerror = function() { mammothPromise = null; reject(new Error('mammoth 載入失敗')); };
        document.head.appendChild(s);
      });
    }
    return mammothPromise;
  }
  // 回傳 { text, extract: 'ok' | 'none' | 'failed', pages?, error? }
  async function extractFileText(f, onStatus) {
    var kind = fileKind(f);
    try {
      if (kind === 'text') {
        var t0 = await f.text();
        return { text: t0.slice(0, MAX_EXTRACT_CHARS), extract: t0.trim() ? 'ok' : 'none' };
      }
      if (kind === 'docx') {
        var mammoth = await loadMammoth();
        var r = await mammoth.extractRawText({ arrayBuffer: await f.arrayBuffer() });
        var t1 = String(r.value || '').replace(/\n{3,}/g, '\n\n');
        return { text: t1.slice(0, MAX_EXTRACT_CHARS), extract: t1.trim() ? 'ok' : 'none' };
      }
      if (kind === 'pdf') {
        var pdfjs = await loadPdfjs();
        var loadingTask = pdfjs.getDocument({
          data: new Uint8Array(await f.arrayBuffer()),
          cMapUrl: PDFJS_BASE + 'cmaps/', cMapPacked: true,
          standardFontDataUrl: PDFJS_BASE + 'standard_fonts/',
          isEvalSupported: false
        });
        var pdf = await loadingTask.promise;
        var parts = [], total = 0;
        for (var p = 1; p <= pdf.numPages; p++) {
          if (onStatus) onStatus('抽取文字 ' + p + '/' + pdf.numPages + ' 頁');
          var page = await pdf.getPage(p);
          var tc = await page.getTextContent();
          var line = '';
          tc.items.forEach(function(it) { line += (it.str || '') + (it.hasEOL ? '\n' : ''); });
          parts.push(line.trim());
          total += line.length;
          page.cleanup();
          if (total > MAX_EXTRACT_CHARS) break;
        }
        var pages = pdf.numPages;
        await loadingTask.destroy(); // pdf.js 6 起 PDFDocumentProxy 沒有 destroy()
        var t2 = parts.join('\n\n').slice(0, MAX_EXTRACT_CHARS);
        // 幾乎沒有文字 → 多半是掃描檔（只有圖片），需要 OCR，第一版不處理
        return { text: t2.replace(/\s/g, '').length >= 10 ? t2 : '', extract: t2.replace(/\s/g, '').length >= 10 ? 'ok' : 'none', pages: pages };
      }
      return { text: '', extract: 'none' };
    } catch(e) {
      return { text: '', extract: 'failed', error: (e && e.message ? e.message : '抽取失敗').slice(0, 200) };
    }
  }
  function putWithProgress(url, file, contentType, onProgress) {
    return new Promise(function(resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open('PUT', url, true);
      xhr.setRequestHeader('Content-Type', contentType);
      xhr.upload.onprogress = function(ev) { if (ev.lengthComputable && onProgress) onProgress(ev.loaded / ev.total); };
      xhr.onload = function() { xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error('上傳失敗（HTTP ' + xhr.status + '）')); };
      xhr.onerror = function() { reject(new Error('上傳失敗：無法連線到物件儲存（請確認 CORS 設定）')); };
      xhr.send(file);
    });
  }
  async function uploadFileToServer(f, opts) {
    opts = opts || {};
    var status = opts.onStatus || function() {};
    if (f.size > serverMaxUploadMb * 1048576) throw new Error(f.name + ' 超過 ' + serverMaxUploadMb + ' MB 上限');
    var mime = f.type || (fileKind(f) === 'pdf' ? 'application/pdf' : 'application/octet-stream');
    status('準備上傳 ' + f.name);
    var created = await storeFetch('POST', '/api/files', { filename: f.name, mime: mime, size: f.size, project_id: opts.projectId || null });
    await putWithProgress(created.upload.url, f, created.upload.headers['Content-Type'], function(r) { status('上傳 ' + f.name + ' ' + Math.round(r * 100) + '%'); });
    status('抽取文字 ' + f.name);
    var ex = await extractFileText(f, status);
    var done = await storeFetch('POST', '/api/files/' + encodeURIComponent(created.file.id) + '/complete', {
      title: f.name.replace(/\.[^/.]+$/, ''), text: ex.text, extract: ex.extract, pages: ex.pages, error: ex.error
    });
    setTimeout(maybeBackfillEmbeddings, 0);
    return { file: done.file, documentId: done.document_id, truncated: !!done.truncated, extract: ex.extract };
  }
  function setFilesStatus(text, bad) {
    var el = document.getElementById('files-status');
    if (!el) return;
    el.textContent = text || '';
    el.style.color = bad ? 'var(--red)' : 'var(--muted)';
  }
  function fileStatusLabel(f) {
    if (f.status === 'extracted') return '已加入知識庫';
    if (f.error === 'no_text_layer') return '無文字層（可能是掃描檔）';
    if (f.status === 'failed') return '抽取失敗';
    return '已上傳';
  }
  function formatBytes(n) {
    n = Number(n) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(1) + ' MB';
  }
  function renderServerFiles() {
    var wrap = document.getElementById('server-files-wrap');
    var box = document.getElementById('server-files-box');
    if (wrap) wrap.style.display = serverFilesEnabled ? '' : 'none';
    if (!box || !serverFilesEnabled) return;
    var list = currentProjectId ? serverFiles.filter(function(f) { return f.project_id === currentProjectId; }) : serverFiles;
    var title = document.getElementById('server-files-title');
    if (title) title.textContent = (currentProjectId ? '此專案的檔案' : '已上傳檔案') + '（' + list.length + '）';
    if (!list.length) { box.innerHTML = '<div class="empty-side">尚無檔案</div>'; return; }
    box.innerHTML = list.map(function(f) {
      return '<div class="server-file-row">' +
        '<div class="server-file-main"><div class="server-file-name">' + escapeHtml(f.filename) + '</div>' +
        '<div class="server-file-meta">' + formatBytes(f.size_bytes) + ' · ' + fileStatusLabel(f) + '</div></div>' +
        '<button type="button" class="mini-x" data-file-dl="' + escapeHtml(f.id) + '" title="下載">↓</button>' +
        '<button type="button" class="mini-x" data-file-del="' + escapeHtml(f.id) + '" title="刪除">✕</button></div>';
    }).join('');
  }
  async function refreshServerFiles() {
    if (!serverFilesEnabled) { renderServerFiles(); return; }
    try {
      serverFiles = (await storeFetch('GET', '/api/files')).files || [];
    } catch(e) { setFilesStatus('讀取檔案清單失敗：' + (e.message || ''), true); }
    renderServerFiles();
  }
  async function downloadServerFile(id) {
    try {
      var r = await storeFetch('GET', '/api/files/' + encodeURIComponent(id) + '/download');
      if (r.url) window.open(r.url, '_blank', 'noopener');
    } catch(e) { setFilesStatus('下載失敗：' + (e.message || ''), true); }
  }
  async function deleteServerFile(id, silent) {
    var f = serverFiles.filter(function(x) { return x.id === id; })[0];
    if (!silent && !confirm('刪除「' + (f ? f.filename : '檔案') + '」？檔案本體與知識庫內容都會刪除。')) return;
    try {
      await storeFetch('DELETE', '/api/files/' + encodeURIComponent(id));
      // 本機快取同步移除對應的知識庫文件
      var before = documents.length;
      documents = documents.filter(function(d) {
        if (d.fileId !== id) return true;
        delete syncMeta.hashes['doc:' + d.id]; delete syncMeta.srv['doc:' + d.id];
        return false;
      });
      if (documents.length !== before) { syncMeta.applying = true; saveDocuments(); syncMeta.applying = false; saveSyncMeta(); }
      serverFiles = serverFiles.filter(function(x) { return x.id !== id; });
      renderServerFiles(); renderKnowledgeList(); renderSidebar();
      setFilesStatus('已刪除', false);
    } catch(e) { setFilesStatus('刪除失敗：' + (e.message || ''), true); }
  }
  async function uploadFilesToServer(files, projectId, onStatus) {
    var ok = 0, notes = [];
    var report = onStatus || function(s, bad) { setFilesStatus(s, bad); };
    for (var i = 0; i < files.length; i++) {
      try {
        var r = await uploadFileToServer(files[i], { projectId: projectId === undefined ? currentProjectId : projectId, onStatus: function(s) { report(s, false); } });
        ok++;
        if (r.extract === 'none') notes.push(files[i].name + '：沒有可抽取的文字');
        else if (r.extract === 'failed') notes.push(files[i].name + '：抽取失敗，只保存檔案');
        else if (r.truncated) notes.push(files[i].name + '：文字超過 90 萬字，只保存前段');
      } catch(e) {
        notes.push(files[i].name + '：' + (e && e.message ? e.message : '失敗'));
      }
    }
    await pullSync();
    await refreshServerFiles();
    renderKnowledgeList(); renderSidebar();
    var summary = '上傳完成 ' + ok + '/' + files.length + (notes.length ? '。' + notes.join('；') : '');
    report(summary, ok !== files.length);
    return summary;
  }
  window.TA_FILES = { extract: extractFileText, upload: uploadFileToServer, refresh: refreshServerFiles };

  // ── 技能與 Memory（第四階段）─────────────────────────────────
  // 技能、Memory 只存在伺服器（不進 localStorage），由伺服器在聊天時注入。
  // Memory 建議：回覆後請模型找出值得記住的事，**使用者按「記住」才寫入**。
  var skillsCache = [];
  var memoriesCache = [];
  var editingSkillId = null;
  var MEM_KIND_LABEL = { fact: '事實', preference: '偏好', instruction: '指示', note: '備註' };
  var SKILL_TRIGGER_LABEL = { always: '每次對話', keyword: '關鍵字', manual: '手動選用' };
  function prefOn(key) { return localStorage.getItem(key) !== '0'; }
  function setPref(key, on) {
    try { localStorage.setItem(key, on ? '1' : '0'); } catch(e) {}
    if (typeof scheduleSync === 'function') scheduleSync();
  }
  function activeSkillId() { return localStorage.getItem('ta_active_skill') || ''; }
  function projectName(id) {
    var p = (projects || []).filter(function(x) { return x.id === id; })[0];
    return p ? p.name : '';
  }
  function smSetStatus(id, text, bad) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = text || '';
    el.style.color = bad ? 'var(--red)' : 'var(--muted)';
  }

  // ---- 技能 ----
  async function loadSkills() {
    if (!serverMode()) { renderSkillsPane(); return; }
    try { skillsCache = (await storeFetch('GET', '/api/skills?limit=500')).items || []; }
    catch(e) { smSetStatus('skills-status', '讀取技能失敗：' + (e.message || ''), true); }
    renderSkillsPane();
    renderSkillPill();
  }
  function renderSkillsPane() {
    var off = document.getElementById('skills-offline');
    var on = document.getElementById('skills-online');
    if (off) off.style.display = serverMode() ? 'none' : '';
    if (on) on.style.display = serverMode() ? '' : 'none';
    var useEl = document.getElementById('set-use-skills');
    if (useEl) useEl.checked = prefOn('ta_use_skills');
    var box = document.getElementById('skills-list');
    if (!box) return;
    if (!skillsCache.length) { box.innerHTML = '<div class="empty-side">還沒有技能。技能是一段固定指示，例如「翻譯時附上原文」。</div>'; return; }
    box.innerHTML = skillsCache.map(function(s) {
      var trig = SKILL_TRIGGER_LABEL[s.trigger_mode] || s.trigger_mode;
      if (s.trigger_mode === 'keyword' && s.keywords && s.keywords.length) trig += '：' + s.keywords.join('、');
      return '<div class="sm-row' + (s.enabled ? '' : ' sm-off') + '">' +
        '<label class="sm-check" title="啟用"><input type="checkbox" data-skill-toggle="' + escapeHtml(s.id) + '"' + (s.enabled ? ' checked' : '') + '></label>' +
        '<div class="sm-main"><div class="sm-title">' + escapeHtml(s.name) + '</div><div class="sm-meta">' + escapeHtml(trig) + (s.description ? ' · ' + escapeHtml(s.description) : '') + '</div></div>' +
        '<button type="button" class="topbar-action-btn" data-skill-edit="' + escapeHtml(s.id) + '">編輯</button>' +
        '<button type="button" class="mini-x" data-skill-del="' + escapeHtml(s.id) + '" title="刪除">✕</button></div>';
    }).join('');
  }
  function fillSkillForm(s) {
    editingSkillId = s ? s.id : null;
    document.getElementById('skill-f-name').value = s ? s.name : '';
    document.getElementById('skill-f-desc').value = s ? (s.description || '') : '';
    document.getElementById('skill-f-instr').value = s ? (s.instructions || '') : '';
    document.getElementById('skill-f-trigger').value = s ? s.trigger_mode : 'manual';
    document.getElementById('skill-f-keywords').value = s && s.keywords ? s.keywords.join(', ') : '';
    document.getElementById('skill-f-title').textContent = s ? '編輯技能' : '新增技能';
    syncSkillKeywordField();
  }
  function syncSkillKeywordField() {
    var row = document.getElementById('skill-f-keywords-row');
    var trig = document.getElementById('skill-f-trigger');
    if (row && trig) row.style.display = trig.value === 'keyword' ? '' : 'none';
  }
  async function saveSkillForm() {
    var name = document.getElementById('skill-f-name').value.trim();
    var instr = document.getElementById('skill-f-instr').value.trim();
    var trig = document.getElementById('skill-f-trigger').value;
    var keywords = document.getElementById('skill-f-keywords').value.split(/[,，、\n]/).map(function(x) { return x.trim(); }).filter(Boolean);
    if (!name) return smSetStatus('skills-status', '請輸入技能名稱', true);
    if (!instr) return smSetStatus('skills-status', '請輸入技能指示', true);
    if (trig === 'keyword' && !keywords.length) return smSetStatus('skills-status', '關鍵字觸發需要至少一個關鍵字', true);
    var body = { name: name, description: document.getElementById('skill-f-desc').value.trim(), instructions: instr, trigger_mode: trig, keywords: keywords };
    try {
      if (editingSkillId) await storeFetch('PATCH', '/api/skills/' + encodeURIComponent(editingSkillId), body);
      else { body.enabled = true; await storeFetch('POST', '/api/skills', body); }
      fillSkillForm(null);
      smSetStatus('skills-status', '已儲存', false);
      await loadSkills();
    } catch(e) { smSetStatus('skills-status', '儲存失敗：' + (e.message || ''), true); }
  }
  async function toggleSkill(id, on) {
    try { await storeFetch('PATCH', '/api/skills/' + encodeURIComponent(id), { enabled: on }); await loadSkills(); }
    catch(e) { smSetStatus('skills-status', '更新失敗：' + (e.message || ''), true); }
  }
  async function deleteSkill(id) {
    var s = skillsCache.filter(function(x) { return x.id === id; })[0];
    if (!confirm('刪除技能「' + (s ? s.name : '') + '」？')) return;
    try {
      await storeFetch('DELETE', '/api/skills/' + encodeURIComponent(id));
      if (activeSkillId() === id) localStorage.removeItem('ta_active_skill');
      if (editingSkillId === id) fillSkillForm(null);
      await loadSkills();
    } catch(e) { smSetStatus('skills-status', '刪除失敗：' + (e.message || ''), true); }
  }
  // 輸入框旁的技能選單：列出手動與關鍵字技能，選了就在之後的訊息都套用，直到改回「無」
  function renderSkillPill() {
    var sel = document.getElementById('skill-pill');
    if (!sel) return;
    var usable = skillsCache.filter(function(s) { return s.enabled && s.trigger_mode !== 'always'; });
    if (!serverMode() || !prefOn('ta_use_skills') || !usable.length) { sel.hidden = true; return; }
    var cur = activeSkillId();
    if (cur && !usable.some(function(s) { return s.id === cur; })) { cur = ''; localStorage.removeItem('ta_active_skill'); }
    sel.innerHTML = '<option value="">技能：無</option>' + usable.map(function(s) {
      return '<option value="' + escapeHtml(s.id) + '"' + (s.id === cur ? ' selected' : '') + '>技能：' + escapeHtml(s.name) + '</option>';
    }).join('');
    sel.hidden = false;
    sel.classList.toggle('active', !!cur);
  }

  // ---- Memory ----
  async function loadMemories() {
    if (!serverMode()) { renderMemoryPane(); return; }
    try { memoriesCache = (await storeFetch('GET', '/api/memories?limit=1000')).items || []; }
    catch(e) { smSetStatus('memory-status', '讀取記憶失敗：' + (e.message || ''), true); }
    renderMemoryPane();
  }
  function renderMemoryPane() {
    var off = document.getElementById('memory-offline');
    var on = document.getElementById('memory-online');
    if (off) off.style.display = serverMode() ? 'none' : '';
    if (on) on.style.display = serverMode() ? '' : 'none';
    var useEl = document.getElementById('set-use-memory');
    var sugEl = document.getElementById('set-mem-suggest');
    if (useEl) useEl.checked = prefOn('ta_use_memory');
    if (sugEl) { sugEl.checked = prefOn('ta_mem_suggest'); sugEl.disabled = !prefOn('ta_use_memory'); }
    var scope = document.getElementById('mem-f-scope');
    if (scope) {
      var pn = currentProjectId ? projectName(currentProjectId) : '';
      scope.innerHTML = '<option value="">全部對話</option>' + (pn ? '<option value="' + escapeHtml(currentProjectId) + '">只在專案「' + escapeHtml(pn) + '」</option>' : '');
    }
    var count = document.getElementById('memory-count');
    if (count) count.textContent = memoriesCache.length;
    var box = document.getElementById('memory-list');
    if (!box) return;
    if (!memoriesCache.length) { box.innerHTML = '<div class="empty-side">還沒有記憶。聊天時若出現值得記住的事，會先詢問你。</div>'; return; }
    box.innerHTML = memoriesCache.map(function(m) {
      var meta = (MEM_KIND_LABEL[m.kind] || m.kind) + (m.project_id ? ' · 專案：' + escapeHtml(projectName(m.project_id) || '（已刪除）') : '');
      return '<div class="sm-row">' +
        '<button type="button" class="sm-pin' + (m.pinned ? ' on' : '') + '" data-mem-pin="' + escapeHtml(m.id) + '" title="' + (m.pinned ? '取消釘選' : '釘選（每次都帶入）') + '">★</button>' +
        '<div class="sm-main"><div class="sm-title sm-wrap">' + escapeHtml(m.content) + '</div><div class="sm-meta">' + meta + '</div></div>' +
        '<button type="button" class="topbar-action-btn" data-mem-edit="' + escapeHtml(m.id) + '">編輯</button>' +
        '<button type="button" class="mini-x" data-mem-del="' + escapeHtml(m.id) + '" title="刪除">✕</button></div>';
    }).join('');
  }
  async function addMemory(content, kind, projectId) {
    content = String(content || '').trim();
    if (!content) throw new Error('請輸入內容');
    var r = await storeFetch('POST', '/api/memories', { content: content.slice(0, 4000), kind: kind || 'fact', project_id: projectId || null });
    memoriesCache.unshift(r.item);
    return r.item;
  }
  async function saveMemoryForm() {
    var el = document.getElementById('mem-f-content');
    try {
      await addMemory(el.value, document.getElementById('mem-f-kind').value, document.getElementById('mem-f-scope').value);
      el.value = '';
      smSetStatus('memory-status', '已記住', false);
      await loadMemories();
    } catch(e) { smSetStatus('memory-status', e.message || '儲存失敗', true); }
  }
  async function editMemory(id) {
    var m = memoriesCache.filter(function(x) { return x.id === id; })[0];
    if (!m) return;
    var next = prompt('編輯記憶', m.content);
    if (next == null) return;
    next = next.trim();
    if (!next) return deleteMemory(id, true);
    try { await storeFetch('PATCH', '/api/memories/' + encodeURIComponent(id), { content: next }); await loadMemories(); }
    catch(e) { smSetStatus('memory-status', '更新失敗：' + (e.message || ''), true); }
  }
  async function pinMemory(id) {
    var m = memoriesCache.filter(function(x) { return x.id === id; })[0];
    if (!m) return;
    try { await storeFetch('PATCH', '/api/memories/' + encodeURIComponent(id), { pinned: !m.pinned }); await loadMemories(); }
    catch(e) { smSetStatus('memory-status', '更新失敗：' + (e.message || ''), true); }
  }
  async function deleteMemory(id, skipConfirm) {
    if (!skipConfirm && !confirm('刪除這條記憶？')) return;
    try { await storeFetch('DELETE', '/api/memories/' + encodeURIComponent(id)); await loadMemories(); }
    catch(e) { smSetStatus('memory-status', '刪除失敗：' + (e.message || ''), true); }
  }

  // ---- 聊天整合 ----
  function serverContextPayload(payload) {
    if (!serverMode()) return payload;
    payload.project_id = currentProjectId || null;
    payload.use_skills = prefOn('ta_use_skills');
    payload.use_memory = prefOn('ta_use_memory');
    var sk = activeSkillId();
    if (sk && payload.use_skills) payload.skill_ids = [sk];
    return payload;
  }
  function showAppliedContext(contentCol, response) {
    if (!contentCol || !response || !serverMode()) return;
    var names = [];
    try { names = JSON.parse(decodeURIComponent(response.headers.get('x-skills') || '%5B%5D')) || []; } catch(e) {}
    if (!names.length) return;
    var note = document.createElement('div');
    note.className = 'msg-time applied-skills';
    note.textContent = '已套用技能：' + names.join('、');
    contentCol.appendChild(note);
  }
  // 只在使用者訊息看起來在談自己時才問模型，避免每則回覆都多花一次呼叫
  var MEM_HINT = /我|俺|本人|記住|記得|以後|往後|偏好|喜歡|討厭|習慣|\bI\b|\bI'm\b|\bmy\b|\bme\b|remember|prefer/i;
  function shouldSuggestMemory(userText) {
    return serverMode() && prefOn('ta_use_memory') && prefOn('ta_mem_suggest') && String(userText || '').trim().length >= 6 && MEM_HINT.test(userText);
  }
  async function suggestMemories(contentCol, chatMessages, providerId, model) {
    var last = chatMessages[chatMessages.length - 2];
    if (!contentCol || !last || !shouldSuggestMemory(last.content)) return;
    var data;
    try {
      data = await storeFetch('POST', '/api/memories/suggest', {
        provider_id: providerId || undefined, model: model,
        messages: chatMessages.slice(-4).map(function(m) { return { role: m.role === 'user' ? 'user' : 'assistant', content: String(m.content || '').slice(0, 2000) }; })
      });
    } catch(e) { return; }
    var list = (data && data.suggestions) || [];
    if (!list.length) return;
    var box = document.createElement('div');
    box.className = 'mem-suggest';
    box.innerHTML = '<div class="mem-suggest-title">要記住這些嗎？</div>' + list.map(function(s, i) {
      return '<div class="mem-suggest-row" data-i="' + i + '"><span class="mem-suggest-text">' + escapeHtml(s.content) + '</span>' +
        '<button type="button" class="topbar-action-btn primary" data-mem-accept="' + i + '">記住</button>' +
        '<button type="button" class="topbar-action-btn" data-mem-skip="' + i + '">略過</button></div>';
    }).join('');
    box.addEventListener('click', async function(e) {
      var acc = e.target.closest('[data-mem-accept]');
      var skip = e.target.closest('[data-mem-skip]');
      var btn = acc || skip;
      if (!btn) return;
      var row = btn.closest('.mem-suggest-row');
      var s = list[Number(btn.getAttribute(acc ? 'data-mem-accept' : 'data-mem-skip'))];
      if (acc) {
        btn.disabled = true;
        try { await addMemory(s.content, s.kind, null); row.innerHTML = '<span class="mem-suggest-text">已記住：' + escapeHtml(s.content) + '</span>'; }
        catch(err) { btn.disabled = false; row.title = err.message || ''; return; }
      } else {
        row.remove();
      }
      if (!box.querySelector('[data-mem-accept]')) setTimeout(function() { if (box.querySelectorAll('.mem-suggest-row').length === 0) box.remove(); }, 0);
    });
    contentCol.appendChild(box);
  }
  window.TA_SM = { loadSkills: loadSkills, loadMemories: loadMemories };

  // ── 語意檢索、金鑰、備份（第五階段）──────────────────────────
  var embedRunning = false;
  function p5Status(id, text, bad) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = text || '';
    el.style.color = bad ? 'var(--red)' : 'var(--muted)';
  }
  function embedStatusText(st) {
    if (!st.vector_available) return '資料庫尚未啟用 pgvector（需套用 0002_vectors）。';
    if (!st.configured) return '未使用：知識庫只用關鍵字檢索。要開啟語意檢索，請選擇供應商與嵌入模型後按「儲存並測試」。';
    return '已索引 ' + st.embedded + ' / ' + st.total + ' 段' + (st.pending ? '，' + st.pending + ' 段待處理' : '') + '（' + st.model + (st.dims ? '，' + st.dims + ' 維' : '') + '）';
  }
  function kwStatusText(st) {
    var eng = st.engine === 'bm25' ? '目前使用：中文斷詞＋BM25' : '目前使用：二字組';
    if (st.mode !== 'bigram' && !st.bm25_available) eng += '（資料庫尚未啟用 BM25，需在 Neon 套用 0004_cjk_bm25）';
    return eng;
  }
  async function loadKeywordPane() {
    var card = document.getElementById('kw-card');
    if (!card) return;
    card.style.display = serverMode() ? '' : 'none';
    if (!serverMode()) return;
    try {
      var st = (await storeFetch('GET', '/api/search/status')).status;
      document.getElementById('kw-mode').value = st.mode || 'auto';
      p5Status('kw-status', kwStatusText(st), st.mode !== 'bigram' && !st.bm25_available);
    } catch(e) { p5Status('kw-status', '讀取失敗：' + (e.message || ''), true); }
  }
  async function saveKeywordMode() {
    var mode = document.getElementById('kw-mode').value;
    try {
      var r = await storeFetch('PUT', '/api/search/config', { keyword: mode });
      p5Status('kw-status', '已儲存。' + kwStatusText(r.status), r.status.mode !== 'bigram' && !r.status.bm25_available);
    } catch(e) { p5Status('kw-status', '儲存失敗：' + (e.message || ''), true); }
  }
  function wsStatusText(st) {
    var parts = (st.providers || []).map(function(p) {
      return p.label + '：' + (p.has_key ? '已設定 ' + (p.hint || '') : (p.env_key ? '環境變數' : '未設定'));
    });
    var act = st.active ? ('目前使用 ' + (st.active === 'jina' ? 'Jina' : 'Tavily')) : '目前沒有可用的搜尋服務';
    if (!st.encryption) act += '（伺服器未設定 ENCRYPTION_KEY，無法儲存 Key）';
    return act + '。' + parts.join('，') + '。';
  }
  function fillWsForm(st) {
    document.getElementById('ws-provider').value = st.provider || '';
    if (st.provider === 'jina' || st.provider === 'tavily') document.getElementById('ws-key-provider').value = st.provider;
    var l = st.limits || {};
    document.getElementById('ws-max').value = l.maxResults || 3;
    document.getElementById('ws-snippet').value = l.snippetChars || 400;
    document.getElementById('ws-context').value = l.contextChars || 1500;
    document.getElementById('ws-key').value = '';
  }
  async function loadWebSearchPane() {
    var card = document.getElementById('ws-card');
    if (!card) return;
    card.style.display = serverMode() ? '' : 'none';
    if (!serverMode()) return;
    try {
      var st = (await storeFetch('GET', '/api/search/web')).status;
      fillWsForm(st);
      p5Status('ws-status', wsStatusText(st), !st.active);
    } catch(e) { p5Status('ws-status', '讀取失敗：' + (e.message || ''), true); }
  }
  async function saveWebSearch(clearKey) {
    var body = {
      provider: document.getElementById('ws-provider').value || null,
      maxResults: document.getElementById('ws-max').value,
      snippetChars: document.getElementById('ws-snippet').value,
      contextChars: document.getElementById('ws-context').value
    };
    var key = document.getElementById('ws-key').value.trim();
    if (clearKey === true) {
      if (!window.confirm('刪除這個搜尋服務的 Key？')) return;
      body.api_key = ''; body.key_provider = document.getElementById('ws-key-provider').value;
    } else if (key) {
      body.api_key = key; body.key_provider = document.getElementById('ws-key-provider').value;
    }
    try {
      var r = await storeFetch('PUT', '/api/search/web', body);
      fillWsForm(r.status);
      p5Status('ws-status', '已儲存。' + wsStatusText(r.status), !r.status.active);
    } catch(e) { p5Status('ws-status', '儲存失敗：' + (e.message || ''), true); }
  }
  var mcpServersCache = [];
  function mcpServerHtml(sv) {
    var off = {}; (sv.disabled_tools || []).forEach(function(n) { off[n] = 1; });
    var tools = (sv.tools || []).map(function(t) {
      return '<label style="display:flex;gap:6px;align-items:flex-start;font-size:0.78rem;margin:2px 0"><input type="checkbox" data-mcp-tool="' + escapeHtml(sv.id) + '" value="' + escapeHtml(t.name) + '"' + (off[t.name] ? '' : ' checked') + '><span><b>' + escapeHtml(t.name) + '</b>' + (t.readOnly ? '（唯讀）' : '') + (t.description ? ' — ' + escapeHtml(String(t.description).slice(0, 140)) : '') + '</span></label>';
    }).join('');
    var state = sv.tools_error ? '<span style="color:var(--red)">連線失敗：' + escapeHtml(sv.tools_error) + '</span>' : (sv.tools || []).length + ' 個工具';
    return '<div class="mcp-server" style="border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin-bottom:6px">' +
      '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">' +
        '<label style="display:flex;gap:6px;align-items:center;flex:1;min-width:160px"><input type="checkbox" data-mcp-enable="' + escapeHtml(sv.id) + '"' + (sv.enabled ? ' checked' : '') + '><b>' + escapeHtml(sv.name) + '</b></label>' +
        '<button type="button" class="topbar-action-btn" data-mcp-move="' + escapeHtml(sv.id) + '" data-dir="up" title="往前移">↑</button>' +
        '<button type="button" class="topbar-action-btn" data-mcp-move="' + escapeHtml(sv.id) + '" data-dir="down" title="往後移">↓</button>' +
        '<button type="button" class="topbar-action-btn" data-mcp-refresh="' + escapeHtml(sv.id) + '">重新連線</button>' +
        '<button type="button" class="topbar-action-btn" data-mcp-token="' + escapeHtml(sv.id) + '">換 Token</button>' +
        '<button type="button" class="topbar-action-btn" data-mcp-del="' + escapeHtml(sv.id) + '">刪除</button>' +
      '</div>' +
      '<div class="settings-hint" style="margin:4px 0">' + escapeHtml(sv.url) + (sv.has_token ? '　Token ' + escapeHtml(sv.token_hint || '已設定') : '　無 Token') + '　' + state + '</div>' +
      (tools ? '<details><summary class="settings-hint" style="cursor:pointer">工具（取消勾選＝不提供給模型）</summary>' + tools + '</details>' : '') +
    '</div>';
  }
  function renderMcpList() {
    var box = document.getElementById('mcp-list');
    if (!box) return;
    box.innerHTML = mcpServersCache.length ? mcpServersCache.map(mcpServerHtml).join('') : '<p class="settings-hint">尚未新增 MCP 伺服器。</p>';
  }
  function mcpReplace(sv) {
    var found = false;
    mcpServersCache = mcpServersCache.map(function(x) { if (x.id === sv.id) { found = true; return sv; } return x; });
    if (!found) mcpServersCache.push(sv);
    renderMcpList();
  }
  async function loadMcpPane() {
    var card = document.getElementById('mcp-card');
    if (!card) return;
    var authBox = document.getElementById('mcp-auth');
    if (authBox && !authBox._bound) { authBox._bound = true; authBox.addEventListener('change', function() { document.getElementById('mcp-auth-fields').style.display = authBox.checked ? '' : 'none'; }); }
    card.style.display = serverMode() ? '' : 'none';
    if (!serverMode()) return;
    try {
      var r = await storeFetch('GET', '/api/mcp/servers');
      mcpServersCache = r.servers || [];
      renderMcpList();
      p5Status('mcp-status', r.encryption ? '' : '伺服器未設定 ENCRYPTION_KEY，無法儲存 Token。', !r.encryption);
    } catch(e) { p5Status('mcp-status', '讀取失敗：' + (e.message || ''), true); }
  }
  async function addMcpServer() {
    var body = {
      name: document.getElementById('mcp-name').value.trim(),
      url: document.getElementById('mcp-url').value.trim(),
      header_name: (document.getElementById('mcp-auth').checked && document.getElementById('mcp-header').value.trim()) || 'Authorization',
      token: document.getElementById('mcp-auth').checked ? document.getElementById('mcp-token').value.trim() : ''
    };
    if (document.getElementById('mcp-auth').checked && !body.token) { p5Status('mcp-status', '已勾選需要認證，請填 Token。', true); return; }
    if (!body.url) { p5Status('mcp-status', '請填寫 MCP 網址', true); return; }
    p5Status('mcp-status', '正在連線…', false);
    try {
      var r = await storeFetch('POST', '/api/mcp/servers', body);
      mcpReplace(r.server);
      ['mcp-name', 'mcp-url', 'mcp-header', 'mcp-token'].forEach(function(id) { document.getElementById(id).value = ''; });
      document.getElementById('mcp-auth').checked = false; document.getElementById('mcp-auth-fields').style.display = 'none';
      p5Status('mcp-status', r.server.tools_error ? '已新增，但連線失敗，請檢查網址或 Token。' : '已新增，取得 ' + (r.server.tools || []).length + ' 個工具。', !!r.server.tools_error);
    } catch(e) { p5Status('mcp-status', '新增失敗：' + (e.message || ''), true); }
  }
  async function mcpListClick(ev) {
    var t = ev.target;
    var id;
    try {
      if ((id = t.getAttribute('data-mcp-move'))) {
        var dir = t.getAttribute('data-dir') === 'up' ? 'up' : 'down';
        var rm = await storeFetch('PATCH', '/api/mcp/servers/' + encodeURIComponent(id), { move: dir });
        if (Array.isArray(rm.order)) {
          var byId = {}; mcpServersCache.forEach(function(x) { byId[x.id] = x; });
          mcpServersCache = rm.order.map(function(x) { return byId[x]; }).filter(Boolean);
        }
        renderMcpList();
      } else if ((id = t.getAttribute('data-mcp-refresh'))) {
        p5Status('mcp-status', '正在連線…', false);
        var r = await storeFetch('POST', '/api/mcp/servers/' + encodeURIComponent(id) + '/refresh');
        mcpReplace(r.server);
        p5Status('mcp-status', r.server.tools_error ? '連線失敗。' : '已更新工具清單。', !!r.server.tools_error);
      } else if ((id = t.getAttribute('data-mcp-del'))) {
        if (!window.confirm('刪除這個 MCP 伺服器與它的 Token？')) return;
        await storeFetch('DELETE', '/api/mcp/servers/' + encodeURIComponent(id));
        mcpServersCache = mcpServersCache.filter(function(x) { return x.id !== id; });
        renderMcpList();
        p5Status('mcp-status', '已刪除。', false);
      } else if ((id = t.getAttribute('data-mcp-token'))) {
        var tok = window.prompt('貼上新的 Token（留空＝刪除 Token）', '');
        if (tok === null) return;
        var r2 = await storeFetch('PATCH', '/api/mcp/servers/' + encodeURIComponent(id), { token: tok.trim() });
        mcpReplace(r2.server);
        p5Status('mcp-status', 'Token 已更新。', false);
      }
    } catch(e) { p5Status('mcp-status', '操作失敗：' + (e.message || ''), true); }
  }
  async function mcpListChange(ev) {
    var t = ev.target;
    var id;
    try {
      if ((id = t.getAttribute('data-mcp-enable'))) {
        var r = await storeFetch('PATCH', '/api/mcp/servers/' + encodeURIComponent(id), { enabled: !!t.checked });
        mcpReplace(r.server);
      } else if ((id = t.getAttribute('data-mcp-tool'))) {
        var off = [];
        document.querySelectorAll('[data-mcp-tool="' + id + '"]').forEach(function(cb) { if (!cb.checked) off.push(cb.value); });
        var r2 = await storeFetch('PATCH', '/api/mcp/servers/' + encodeURIComponent(id), { disabled_tools: off });
        mcpReplace(r2.server);
      }
    } catch(e) { p5Status('mcp-status', '儲存失敗：' + (e.message || ''), true); }
  }
  // ── Agent／角色（settings.agents、active_agent；權限由伺服器執行）──────────────────────
  var AGENTS = [];                         // /api/agents 的合併清單（內建＋覆寫、自訂）
  var AGENTS_SETTING = { overrides: {}, custom: [] }; // 原始設定（儲存時整份送回）
  var AGENT_TOOLS = { tools: [], servers: [] };       // 工具與 MCP 伺服器（個別權限用）
  var agentEditingId = '';                 // '' 未編輯；其他＝編輯中的 Agent id（新增時先建立自訂 Agent）
  var PERM_GROUP_LABEL = { web: '網路搜尋（web__search）', fetch: '讀取網頁（fetch 類工具）', docs_read: '文件工具：讀取', docs_write: '文件工具：寫入（新增／修改／刪除／建立資料夾）', mcp: '其他 MCP 工具' };
  var PERM_LABEL = { auto: '自動執行', ask: '每次詢問', deny: '禁止' };
  function agentLang() { try { return (window.TA && TA.lang) ? TA.lang() : 'zh-TW'; } catch(e) { return 'zh-TW'; } }
  function agentById(id) { for (var i = 0; i < AGENTS.length; i++) if (AGENTS[i].id === id) return AGENTS[i]; return null; }
  // 舊版本機「自訂角色」文字：第一次載入伺服器 Agent 時轉成自訂 Agent（只做一次）
  async function migrateLegacyCustomRole() {
    var text = '', role = '';
    try { role = localStorage.getItem('ta_prompt_role') || ''; text = (localStorage.getItem('ta_prompt_role_custom') || '').trim(); } catch(e) {}
    if (!text || localStorage.getItem('ta_custom_role_migrated') === '1') return false;
    var id = 'legacy-custom';
    if (!AGENTS_SETTING.custom.some(function(c) { return c.id === id; })) {
      AGENTS_SETTING.custom.push({ id: id, name: '自訂角色', icon: '✨', prompt: text.slice(0, 8000), permissions: {} });
      try {
        var r = await storeFetch('PUT', '/api/agents', { custom: AGENTS_SETTING.custom, lang: agentLang(), active_agent: role === 'custom' ? id : undefined });
        try { localStorage.setItem('ta_custom_role_migrated', '1'); if (role === 'custom') localStorage.setItem('ta_prompt_role', id); } catch(e) {}
        applyAgentsPayload(r, true);
        return true;
      } catch(e) { return false; }
    }
    return false;
  }
  function applyAgentsPayload(r, skipMigrate) {
    AGENTS = Array.isArray(r.agents) ? r.agents : [];
    AGENTS_SETTING = r.setting && typeof r.setting === 'object' ? r.setting : { overrides: {}, custom: [] };
    if (!AGENTS_SETTING.overrides) AGENTS_SETTING.overrides = {};
    if (!Array.isArray(AGENTS_SETTING.custom)) AGENTS_SETTING.custom = [];
    // 輸入框角色選單與專案預設角色改用伺服器清單
    if (window.TAP && TAP.setAgents) TAP.setAgents(AGENTS, r.active_agent);
    else window.TA_PENDING_AGENTS = { agents: AGENTS, active: r.active_agent };
    if (!skipMigrate) migrateLegacyCustomRole();
  }
  async function loadAgentsForComposer() {
    if (!serverMode()) return;
    try { applyAgentsPayload(await storeFetch('GET', '/api/agents?lang=' + encodeURIComponent(agentLang()))); } catch(e) { reportError('loadAgents', e); }
  }
  // 輸入框切換角色：記到伺服器（跨裝置），有預設模型就切換過去
  window.TA_AGENT_CHANGED = function(id) {
    if (!serverMode()) return;
    storeFetch('PUT', '/api/agents', { active_agent: id }).catch(function() {});
    var a = agentById(id);
    if (a && a.model && findModel(a.model.provider_id, a.model.model_id)) setModel(a.model.provider_id + '|' + a.model.model_id);
    renderAgentList();
  };
  window.TA_OPEN_AGENTS = function() { openSettingsModal('pane-agents'); };
  function setAgentStatus(text, bad) { p5Status('agent-status', text, !!bad); }
  function permSummary(a) {
    var g = (a.permissions && a.permissions.groups) || {};
    var deny = Object.keys(g).filter(function(k) { return g[k] === 'deny'; }).map(function(k) { return PERM_GROUP_LABEL[k].split('（')[0]; });
    var auto = Object.keys(g).filter(function(k) { return g[k] === 'auto' && (k === 'docs_write' || k === 'mcp' || k === 'fetch'); }).map(function(k) { return PERM_GROUP_LABEL[k].split('（')[0]; });
    var out = [];
    if (deny.length) out.push('禁止：' + deny.join('、'));
    if (auto.length) out.push('自動：' + auto.join('、'));
    return out.join('　');
  }
  function renderAgentList() {
    var box = document.getElementById('agent-list');
    if (!box) return;
    if (!serverMode()) { box.innerHTML = '<p class="settings-hint">需要伺服器儲存（DATABASE_URL）才能管理 Agent 與權限。</p>'; return; }
    var active = window.TAP && TAP._ && TAP._.currentRoleId ? TAP._.currentRoleId() : '';
    box.innerHTML = AGENTS.map(function(a) {
      var tags = '<span class="prov-tag">' + (a.builtin ? '內建' : '自訂') + '</span>' + (a.builtin && a.customized ? '<span class="prov-tag">已修改</span>' : '') +
        (a.id === active ? '<span class="prov-tag">使用中</span>' : '') + (a.hidden ? '<span class="prov-tag">已隱藏</span>' : '');
      var sub = [String(a.prompt || '（不加系統提示）').replace(/\s+/g, ' ').slice(0, 60), permSummary(a)].filter(Boolean).join('　·　');
      return '<div class="prov-card' + (a.id === agentEditingId ? ' active' : '') + (a.hidden ? ' off' : '') + '" role="listitem" tabindex="0" data-agent-id="' + escapeHtml(a.id) + '">' +
        '<div style="font-size:1.2rem;width:28px;text-align:center">' + escapeHtml(a.icon || '🤖') + '</div>' +
        '<div class="prov-card-main"><div class="prov-card-name">' + escapeHtml(a.name) + ' ' + tags + '</div><div class="prov-card-sub">' + escapeHtml(sub) + '</div></div></div>';
    }).join('');
  }
  function agentModelOptions(sel, current) {
    if (!sel) return;
    var cur = current ? current.provider_id + '|' + current.model_id : '';
    var html = '<option value="">不指定（沿用目前選的模型）</option>';
    var found = !cur;
    MODEL_GROUPS.forEach(function(g) {
      if (!g.models.length) return;
      html += '<optgroup label="' + escapeHtml(g.provider.name) + '">' + g.models.map(function(m) {
        var v = g.provider.id + '|' + m.id;
        if (v === cur) found = true;
        return '<option value="' + escapeHtml(v) + '"' + (v === cur ? ' selected' : '') + '>' + escapeHtml(m.name) + (m.caps && m.caps.vision ? ' 👁' : '') + '</option>';
      }).join('') + '</optgroup>';
    });
    if (!found) html += '<option value="' + escapeHtml(cur) + '" selected>' + escapeHtml(current.model_id) + '（已不在清單）</option>';
    sel.innerHTML = html;
  }
  function permSelect(attr, key, value, allowInherit) {
    var opts = (allowInherit ? [['', '依群組設定']] : []).concat([['auto', PERM_LABEL.auto], ['ask', PERM_LABEL.ask], ['deny', PERM_LABEL.deny]]);
    return '<select class="form-input" ' + attr + '="' + escapeHtml(key) + '">' + opts.map(function(o) { return '<option value="' + o[0] + '"' + ((value || '') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
  }
  function openAgentEditor(id) {
    agentEditingId = id || '';
    renderAgentList();
    var ed = document.getElementById('agent-editor');
    if (ed) ed.hidden = !agentEditingId;
    var a = agentById(agentEditingId);
    if (!a) return;
    var set = function(elId, v) { var el = document.getElementById(elId); if (el) el.value = v == null ? '' : v; };
    set('agent-icon', a.icon || '');
    set('agent-name', a.name || '');
    set('agent-prompt', a.prompt || '');
    set('agent-temp', a.temperature == null ? '' : a.temperature);
    set('agent-effort', a.effort || '');
    set('agent-tool-rule', a.tool_rule || '');
    agentModelOptions(document.getElementById('agent-model'), a.model);
    var title = document.getElementById('agent-editor-title');
    if (title) title.textContent = (a.builtin ? '內建角色：' : '自訂 Agent：') + a.name;
    var reset = document.getElementById('agent-reset-btn'); if (reset) reset.hidden = !a.builtin;
    var del = document.getElementById('agent-delete-btn'); if (del) del.hidden = !!a.builtin;
    var perms = a.permissions || { groups: {}, mcp: {}, tools: {} };
    var pBox = document.getElementById('agent-perms');
    if (pBox) {
      pBox.innerHTML = ['web', 'fetch', 'docs_read', 'docs_write', 'mcp'].map(function(g) {
        return '<div class="agent-perm-row"><span>' + escapeHtml(PERM_GROUP_LABEL[g]) + '</span>' + permSelect('data-perm-group', g, (perms.groups || {})[g] || 'ask', false) + '</div>';
      }).join('') + (AGENT_TOOLS.servers || []).map(function(sv) {
        return '<div class="agent-perm-row"><span>MCP：' + escapeHtml(sv.name) + '</span>' + permSelect('data-perm-mcp', sv.id, (perms.mcp || {})[sv.id] || '', true) + '</div>';
      }).join('');
    }
    var tBox = document.getElementById('agent-tool-perms');
    if (tBox) {
      var tools = AGENT_TOOLS.tools || [];
      tBox.innerHTML = tools.length ? tools.map(function(t) {
        return '<div class="agent-perm-row"><span title="' + escapeHtml(t.description || '') + '">' + escapeHtml(t.name) + '　<small class="settings-hint">' + escapeHtml(t.server_name || '') + '</small></span>' + permSelect('data-perm-tool', t.name, (perms.tools || {})[t.name] || '', true) + '</div>';
      }).join('') : '<p class="settings-hint">目前沒有可用的工具。</p>';
    }
    setAgentStatus('', false);
  }
  function agentEditorValues() {
    var get = function(id) { var el = document.getElementById(id); return el ? el.value : ''; };
    var groups = {}, mcp = {}, tools = {};
    document.querySelectorAll('#agent-perms [data-perm-group]').forEach(function(s) { groups[s.getAttribute('data-perm-group')] = s.value; });
    document.querySelectorAll('#agent-perms [data-perm-mcp]').forEach(function(s) { if (s.value) mcp[s.getAttribute('data-perm-mcp')] = s.value; });
    document.querySelectorAll('#agent-tool-perms [data-perm-tool]').forEach(function(s) { if (s.value) tools[s.getAttribute('data-perm-tool')] = s.value; });
    var mv = get('agent-model');
    var bar = mv.indexOf('|');
    var temp = get('agent-temp').trim();
    return {
      name: get('agent-name').trim().slice(0, 60), icon: get('agent-icon').trim().slice(0, 8), prompt: get('agent-prompt'),
      model: bar > 0 ? { provider_id: mv.slice(0, bar), model_id: mv.slice(bar + 1) } : null,
      temperature: temp === '' ? null : Math.min(2, Math.max(0, Number(temp) || 0)),
      effort: get('agent-effort'), tool_rule: get('agent-tool-rule'),
      permissions: { groups: groups, mcp: mcp, tools: tools }
    };
  }
  async function putAgents(extra, msg) {
    try {
      var r = await storeFetch('PUT', '/api/agents', Object.assign({ overrides: AGENTS_SETTING.overrides, custom: AGENTS_SETTING.custom, lang: agentLang() }, extra || {}));
      applyAgentsPayload(r);
      renderAgentList();
      if (agentEditingId && agentById(agentEditingId)) openAgentEditor(agentEditingId); else openAgentEditor('');
      setAgentStatus(msg || '已儲存', false);
    } catch(e) { setAgentStatus('儲存失敗：' + (e.message || ''), true); }
  }
  async function saveAgent() {
    var a = agentById(agentEditingId);
    if (!a) return;
    var v = agentEditorValues();
    if (a.builtin) {
      var o = { permissions: v.permissions, model: v.model, temperature: v.temperature, effort: v.effort, tool_rule: v.tool_rule };
      if (v.name && v.name !== a.default_name) o.name = v.name;
      if (v.icon) o.icon = v.icon;
      if (v.prompt !== a.default_prompt) o.prompt = v.prompt;
      AGENTS_SETTING.overrides[a.id] = o;
    } else {
      if (!v.name) { setAgentStatus('請輸入名稱', true); return; }
      AGENTS_SETTING.custom = AGENTS_SETTING.custom.map(function(c) { return c.id === a.id ? Object.assign({ id: a.id }, v) : c; });
    }
    await putAgents(null, '已儲存：' + (v.name || a.name));
  }
  function newAgentId() { return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  async function createAgent(from) {
    var base = from || { name: '新 Agent', icon: '🤖', prompt: '', model: null, temperature: null, effort: '', tool_rule: '', permissions: {} };
    var id = newAgentId();
    AGENTS_SETTING.custom.push(Object.assign({}, base, { id: id }));
    agentEditingId = id;
    await putAgents(null, from ? '已複製，可以開始修改。' : '已新增 Agent，填好名稱與系統提示後按「儲存」。');
  }
  async function agentButtons(ev) {
    var id = ev.target && ev.target.id;
    var a = agentById(agentEditingId);
    if (id === 'agent-new-btn') return createAgent(null);
    if (id === 'agent-back-btn') return openAgentEditor('');
    if (!a) return;
    if (id === 'agent-save-btn') return saveAgent();
    if (id === 'agent-dup-btn') { var v = agentEditorValues(); v.name = (v.name || a.name) + '（副本）'; return createAgent(v); }
    if (id === 'agent-reset-btn' && a.builtin) {
      if (!window.confirm('把「' + a.name + '」還原成預設？')) return;
      delete AGENTS_SETTING.overrides[a.id];
      return putAgents(null, '已還原預設');
    }
    if (id === 'agent-delete-btn' && !a.builtin) {
      if (!window.confirm('刪除 Agent「' + a.name + '」？')) return;
      AGENTS_SETTING.custom = AGENTS_SETTING.custom.filter(function(c) { return c.id !== a.id; });
      agentEditingId = '';
      return putAgents(null, '已刪除');
    }
  }
  async function loadAgentsPane() {
    var box = document.getElementById('agent-list');
    if (!box) return;
    var nb = document.getElementById('agent-new-btn'); if (nb) nb.disabled = !serverMode();
    if (!serverMode()) { renderAgentList(); return; }
    try {
      var r = await storeFetch('GET', '/api/agents?lang=' + encodeURIComponent(agentLang()));
      applyAgentsPayload(r);
      try { var tp = await storeFetch('GET', '/api/tool-policy'); AGENT_TOOLS = { tools: tp.tools || [], servers: tp.servers || [] }; } catch(e2) {}
      renderAgentList();
      if (agentEditingId && agentById(agentEditingId)) openAgentEditor(agentEditingId);
    } catch(e) { setAgentStatus('讀取失敗：' + (e.message || ''), true); }
  }
  function initAgentsUI() {
    var list = document.getElementById('agent-list');
    if (list && !list._bound) {
      list._bound = true;
      list.addEventListener('click', function(ev) { var c = ev.target.closest && ev.target.closest('[data-agent-id]'); if (c) openAgentEditor(c.getAttribute('data-agent-id')); });
      list.addEventListener('keydown', function(ev) { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.getAttribute('data-agent-id')) { ev.preventDefault(); openAgentEditor(ev.target.getAttribute('data-agent-id')); } });
    }
    ['agent-new-btn', 'agent-back-btn', 'agent-save-btn', 'agent-dup-btn', 'agent-reset-btn', 'agent-delete-btn'].forEach(function(id) {
      var el = document.getElementById(id); if (el) el.addEventListener('click', agentButtons);
    });
  }

  // ── 工具規則（settings.tool_policy）─────────────────────────
  var TP = null; // {policy, default_rule, tools, servers}
  var TP_ORDER = [];
  var TP_ROLE_LABEL = { '': '自動', search: '搜尋', fetch: '讀取網頁', code: '執行程式', docs: '文件', other: '其他' };
  function tpRoleSelect(key, value, autoRole) {
    return '<select class="form-input" data-tp-role="' + escapeHtml(key) + '" title="分類">' + ['', 'search', 'fetch', 'code', 'docs', 'other'].map(function(r) {
      var label = r ? TP_ROLE_LABEL[r] : '自動' + (autoRole ? '（' + (TP_ROLE_LABEL[autoRole] || '其他') + '）' : '');
      return '<option value="' + r + '"' + ((value || '') === r ? ' selected' : '') + '>' + escapeHtml(label) + '</option>';
    }).join('') + '</select>';
  }
  function renderToolRules() {
    var box = document.getElementById('tp-tools');
    if (!box || !TP) return;
    var ov = (TP.policy && TP.policy.role_overrides) || {};
    var byName = {};
    (TP.tools || []).forEach(function(t) { byName[t.name] = t; });
    var servers = (TP.servers || []).map(function(sv) {
      return '<div class="tp-row"><div class="tp-row-main"><b>MCP 伺服器：' + escapeHtml(sv.name) + '</b><small>套用到這個伺服器的全部工具</small></div>' + tpRoleSelect(sv.id, ov[sv.id] || '', '') + '</div>';
    }).join('');
    var rows = TP_ORDER.filter(function(n) { return byName[n]; }).map(function(n, i, arr) {
      var t = byName[n];
      return '<div class="tp-row" data-tp-row="' + escapeHtml(n) + '"><div class="tp-row-main">' + escapeHtml(n) + '<small>' + escapeHtml((t.server_name ? t.server_name + '・' : '') + (t.description || '')) + '</small></div>' +
        tpRoleSelect(n, ov[n] || '', t.auto_role === 'other' ? '' : t.auto_role) +
        '<button type="button" class="topbar-action-btn" data-tp-move="' + escapeHtml(n) + '" data-dir="-1" title="提高優先"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
        '<button type="button" class="topbar-action-btn" data-tp-move="' + escapeHtml(n) + '" data-dir="1" title="降低優先"' + (i === arr.length - 1 ? ' disabled' : '') + '>↓</button></div>';
    }).join('');
    box.innerHTML = servers + (rows || '<p class="settings-hint">目前沒有可用的工具（文件工具、網路搜尋或 MCP 都未開啟）。</p>');
  }
  async function loadToolRulesPane() {
    if (!document.getElementById('tp-tools')) return;
    var save = document.getElementById('tp-save-btn'); if (save) save.disabled = !serverMode();
    if (!serverMode()) { p5Status('tp-status', '需要伺服器儲存（DATABASE_URL）才能設定工具規則。', true); return; }
    try {
      TP = await storeFetch('GET', '/api/tool-policy');
      var p = TP.policy || {};
      var set = function(id, v) { var el = document.getElementById(id); if (el) el.value = v; };
      set('tp-mode', p.mode || 'auto');
      set('tp-max-rounds', p.max_rounds || 8);
      var par = document.getElementById('tp-parallel'); if (par) par.checked = p.parallel !== false;
      set('tp-rule', p.rule_text || TP.default_rule || '');
      var ruleEl = document.getElementById('tp-rule');
      if (ruleEl) ruleEl.placeholder = TP.default_rule ? '' : '目前的工具組合不需要額外規則；可自行輸入，例如「抓網頁優先用 X」。';
      var pri = Array.isArray(p.priority) ? p.priority : [];
      var names = (TP.tools || []).map(function(t) { return t.name; });
      TP_ORDER = pri.filter(function(n) { return names.indexOf(n) >= 0; }).concat(names.filter(function(n) { return pri.indexOf(n) < 0; }));
      renderToolRules();
      p5Status('tp-status', '', false);
    } catch(e) { p5Status('tp-status', '讀取失敗：' + (e.message || ''), true); }
  }
  async function saveToolRules() {
    if (!TP) return;
    var get = function(id) { var el = document.getElementById(id); return el ? el.value : ''; };
    var ov = {};
    document.querySelectorAll('#tp-tools [data-tp-role]').forEach(function(s) { if (s.value) ov[s.getAttribute('data-tp-role')] = s.value; });
    var rule = get('tp-rule');
    var body = {
      mode: get('tp-mode') || 'auto',
      max_rounds: Math.min(20, Math.max(1, Math.floor(Number(get('tp-max-rounds')) || 8))),
      parallel: !!(document.getElementById('tp-parallel') || {}).checked,
      // 與預設規則相同就存空字串：之後會隨可用工具自動更新
      rule_text: rule.trim() === String(TP.default_rule || '').trim() ? '' : rule,
      role_overrides: ov,
      priority: TP_ORDER.slice(0, 100)
    };
    try {
      TP = await storeFetch('PUT', '/api/tool-policy', body);
      var set = function(id, v) { var el = document.getElementById(id); if (el) el.value = v; };
      set('tp-rule', TP.policy.rule_text || TP.default_rule || '');
      renderToolRules();
      p5Status('tp-status', '已儲存工具規則。', false);
    } catch(e) { p5Status('tp-status', '儲存失敗：' + (e.message || ''), true); }
  }
  function initToolRulesUI() {
    var box = document.getElementById('tp-tools');
    if (box && !box._bound) {
      box._bound = true;
      box.addEventListener('click', function(ev) {
        var b = ev.target.closest && ev.target.closest('[data-tp-move]');
        if (!b) return;
        var n = b.getAttribute('data-tp-move'), d = Number(b.getAttribute('data-dir')) || 0;
        var i = TP_ORDER.indexOf(n), j = i + d;
        if (i < 0 || j < 0 || j >= TP_ORDER.length) return;
        TP_ORDER[i] = TP_ORDER[j]; TP_ORDER[j] = n;
        // 保留畫面上尚未儲存的分類選擇
        if (TP && TP.policy) {
          var ov = {};
          document.querySelectorAll('#tp-tools [data-tp-role]').forEach(function(s) { if (s.value) ov[s.getAttribute('data-tp-role')] = s.value; });
          TP.policy.role_overrides = ov;
        }
        renderToolRules();
      });
    }
    var reset = document.getElementById('tp-rule-reset');
    if (reset) reset.addEventListener('click', function() { var el = document.getElementById('tp-rule'); if (el && TP) el.value = TP.default_rule || ''; p5Status('tp-status', '已填入預設規則，按「儲存工具規則」生效。', false); });
    var save = document.getElementById('tp-save-btn');
    if (save) save.addEventListener('click', saveToolRules);
  }
  async function loadEmbeddingPane() {
    var card = document.getElementById('embed-card');
    if (!card) return;
    card.style.display = serverMode() ? '' : 'none';
    if (!serverMode()) return;
    var sel = document.getElementById('embed-provider');
    var st;
    try { st = (await storeFetch('GET', '/api/embeddings/status')).status; }
    catch(e) { p5Status('embed-status', '讀取失敗：' + (e.message || ''), true); return; }
    // 每個供應商（環境變數與面板）只列它的嵌入模型；聊天模型不出現在這裡。也可以自由輸入。
    var opts = (Array.isArray(st.options) ? st.options : []).map(function(o) {
      return { id: o.provider.id, name: o.provider.name + (o.provider.readonly ? '（環境變數）' : ''), models: o.models || [] };
    });
    sel.innerHTML = '<option value="">不使用（只用關鍵字）</option>' + opts.map(function(p) {
      return '<option value="' + escapeHtml(p.id) + '"' + (st.provider_id === p.id ? ' selected' : '') + '>' + escapeHtml(p.name) + '</option>';
    }).join('');
    var fillEmbedModels = function(fillFirst) {
      var o = null;
      for (var i = 0; i < opts.length; i++) if (opts[i].id === sel.value) o = opts[i];
      var dl = document.getElementById('embed-model-list');
      if (dl) dl.innerHTML = (o ? o.models : []).map(function(m) { return '<option value="' + escapeHtml(m) + '"></option>'; }).join('');
      var input = document.getElementById('embed-model');
      if (fillFirst && input && o && o.models.length && o.models.indexOf(input.value) < 0) input.value = o.models[0];
    };
    sel.onchange = function() { fillEmbedModels(true); };
    document.getElementById('embed-model').value = st.model || '';
    fillEmbedModels(false);
    document.getElementById('embed-run-btn').disabled = !st.configured || !st.pending;
    p5Status('embed-status', embedStatusText(st), !st.vector_available);
  }
  async function saveEmbeddingConfig() {
    var pid = document.getElementById('embed-provider').value;
    var model = document.getElementById('embed-model').value.trim();
    if (pid && !model) return p5Status('embed-status', '請輸入嵌入模型名稱，例如 text-embedding-3-small', true);
    p5Status('embed-status', pid ? '測試嵌入模型…' : '關閉中…');
    try {
      var r = await storeFetch('PUT', '/api/embeddings/config', { provider_id: pid || null, model: model });
      p5Status('embed-status', embedStatusText(r.status));
      if (r.config && r.status.pending) runEmbeddingBackfill(false);
      else loadEmbeddingPane();
    } catch(e) { p5Status('embed-status', '設定失敗：' + (e.message || ''), true); }
  }
  // 前端迴圈：每次請求伺服器最多處理約 40 秒，直到沒有待處理段落
  async function runEmbeddingBackfill(silent) {
    if (embedRunning || !serverMode()) return;
    embedRunning = true;
    try {
      for (var round = 0; round < 500; round++) {
        var r = await storeFetch('POST', '/api/embeddings/backfill', {});
        if (!silent) p5Status('embed-status', '建立索引中… 剩 ' + r.remaining + ' / ' + r.total + ' 段');
        if (!r.remaining || !r.done) break;
      }
      if (!silent) loadEmbeddingPane();
    } catch(e) {
      if (!silent) p5Status('embed-status', '建立索引失敗：' + (e.message || ''), true);
    } finally { embedRunning = false; }
  }
  async function maybeBackfillEmbeddings() {
    if (!serverMode()) return;
    try {
      var st = (await storeFetch('GET', '/api/embeddings/status')).status;
      if (st.configured && st.pending) runEmbeddingBackfill(true);
    } catch(e) { reportError('embeddingsStatus', e); }
  }

  async function loadKeyStatus() {
    var card = document.getElementById('keys-card');
    if (!card) return;
    card.style.display = serverMode() ? '' : 'none';
    if (!serverMode()) return;
    try {
      var k = (await storeFetch('GET', '/api/admin/keys')).keys;
      var parts = Object.keys(k.versions).map(function(v) { return v + '：' + k.versions[v] + ' 個'; });
      var text = '目前金鑰版本 ' + k.current + '。' + (parts.length ? '已加密的 Key：' + parts.join('、') + '。' : '尚無已儲存的 Key。');
      if (k.unreadable.length) text += ' 無法解密的版本：' + k.unreadable.join('、') + '（請設定 ENCRYPTION_KEY_PREVIOUS）。';
      else if (k.outdated) text += ' 有 ' + k.outdated + ' 個 Key 使用舊金鑰，可重新加密。';
      p5Status('keys-status', text, !!k.unreadable.length);
      document.getElementById('rekey-btn').style.display = k.outdated && !k.unreadable.length ? '' : 'none';
    } catch(e) { p5Status('keys-status', '讀取失敗：' + (e.message || ''), true); }
  }
  async function rekeyNow() {
    try {
      var r = await storeFetch('POST', '/api/admin/rekey', {});
      p5Status('keys-status', '已重新加密 ' + r.rekeyed + ' 個 Key' + (r.failed.length ? '，' + r.failed.length + ' 個失敗' : '') + '。', !!r.failed.length);
      setTimeout(loadKeyStatus, 1200);
    } catch(e) { p5Status('keys-status', '重新加密失敗：' + (e.message || ''), true); }
  }

  var BACKUP_BATCH_BYTES = 3000000;
  async function downloadServerBackup() {
    var btn = document.getElementById('backup-download-btn');
    btn.disabled = true;
    try {
      var meta = await storeFetch('GET', '/api/backup');
      var out = { format: meta.format, version: meta.version, exported_at: new Date().toISOString(), tables: {} };
      for (var i = 0; i < meta.tables.length; i++) {
        var table = meta.tables[i];
        out.tables[table] = [];
        var cursor = '';
        do {
          p5Status('backup-status', '匯出 ' + table + '…（' + out.tables[table].length + ' 列）');
          var page = await storeFetch('GET', '/api/backup?table=' + encodeURIComponent(table) + '&cursor=' + encodeURIComponent(cursor || ''));
          Array.prototype.push.apply(out.tables[table], page.rows || []);
          cursor = page.next_cursor;
        } while (cursor);
      }
      var blob = new Blob([JSON.stringify(out)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'personal-ai-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(function() { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      var total = 0;
      Object.keys(out.tables).forEach(function(t) { total += out.tables[t].length; });
      p5Status('backup-status', '備份完成：' + total + ' 列。API Key 不含在備份中，還原後需重新輸入。');
    } catch(e) { p5Status('backup-status', '匯出失敗：' + (e.message || ''), true); }
    finally { btn.disabled = false; }
  }
  async function restoreServerBackup(file) {
    if (!file) return;
    var data;
    try { data = JSON.parse(await file.text()); } catch(e) { return p5Status('backup-status', '檔案不是有效的 JSON', true); }
    if (!data || data.format !== 'personal-ai-backup' || !data.tables) return p5Status('backup-status', '這不是 Personal AI 的備份檔', true);
    if (!confirm('從備份還原？相同 id 的資料會被備份內容覆寫，其他資料保留。')) return;
    try {
      var meta = await storeFetch('GET', '/api/backup');
      var count = 0;
      for (var i = 0; i < meta.tables.length; i++) {
        var table = meta.tables[i];
        var rows = data.tables[table] || [];
        var batch = [], bytes = 0;
        var flush = async function() {
          if (!batch.length) return;
          var r = await storeFetch('POST', '/api/backup/restore', { table: table, rows: batch });
          count += r.restored || 0;
          batch = []; bytes = 0;
          p5Status('backup-status', '還原 ' + table + '…（共 ' + count + ' 列）');
        };
        for (var j = 0; j < rows.length; j++) {
          var size = JSON.stringify(rows[j]).length * 3;
          if (batch.length && (bytes + size > BACKUP_BATCH_BYTES || batch.length >= 500)) await flush();
          batch.push(rows[j]); bytes += size;
        }
        await flush();
      }
      p5Status('backup-status', '還原完成：' + count + ' 列。重新整理頁面以載入。');
      maybeBackfillEmbeddings();
    } catch(e) { p5Status('backup-status', '還原失敗：' + (e.message || ''), true); }
  }

  var TONES = {
    auto: '',
    direct: 'Responde de forma directa y sin rodeos.',
    technical: 'Prioriza precisión técnica, nombres de APIs y código.',
    concise: 'Responde en el mínimo de palabras útil.'
  };
  function t(k) { return (window.TA && TA.t) ? TA.t(k) : k; }
  var THEME_COLORS = { dark: '#000000', gray: '#18181b', dim: '#0d1117', navy: '#0b1220', light: '#f4f4f5', paper: '#f4efe6', hacker: '#000000', cyberpunk: '#0d021a', sunset: '#1f101d', ocean: '#061325', forest: '#07130e', rose: '#fff1f2', lavender: '#f8f6fc' };
  var ACCENT_OK = { 'auto': 1, '#38bdf8': 1, '#a1a1aa': 1, '#34d399': 1, '#2dd4bf': 1, '#818cf8': 1, '#a78bfa': 1, '#f59e0b': 1, '#fb7185': 1 };
  function applyAppearance() {
    var theme = localStorage.getItem('ta_theme') || 'dark';
    var resolved = theme;
    if (theme === 'system') {
      resolved = (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
    }
    if (!THEME_COLORS[resolved]) resolved = 'dark';
    var accent = localStorage.getItem('ta_accent') || 'auto';
    if (!ACCENT_OK[accent]) accent = 'auto';
    document.documentElement.setAttribute('data-theme', resolved);
    if (accent === 'auto') document.documentElement.style.removeProperty('--blue');
    else document.documentElement.style.setProperty('--blue', accent);
    document.documentElement.setAttribute('data-font', localStorage.getItem('ta_font') || 'md');
    document.documentElement.classList.toggle('compact-sb', localStorage.getItem('ta_compact_sb') === '1');
    document.documentElement.classList.toggle('reduce-motion', localStorage.getItem('ta_reduce_motion') === '1');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[resolved] || '#000000');
  }
  applyAppearance();
  if (window.matchMedia) {
    try { window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyAppearance); } catch (e) {}
  }
  if (localStorage.getItem('ta_ephemeral') === '1') chats = {};
  var SEND_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  var STOP_ICON = '<svg width="14" height="14" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor"/></svg>';
  var currentArtifact = null;
  var artPreviewTimer = 0;
  var artifactDest = 'artifact';
  var shareReadOnly = false;
  var showArchived = false;

  function escapeHtml(str) {
    return (str || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  function parseMarkdownFull(src) {
    if (!src) return '';
    var text = src;
    var codeBlocks = [];
    text = text.replace(/```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g, function(match, lang, code) {
      var placeholder = '§§CODEBLOCK_' + codeBlocks.length + '§§';
      var safeLang = lang.trim() || 'code';
      var html = '<div class="code-block-box"><div class="code-block-header"><span>' + escapeHtml(safeLang) + '</span>' +
        '<button class="code-copy-btn" data-code="' + encodeURIComponent(code) + '">' + artT('copy') + '</button></div>' +
        '<pre class="code-block-pre"><code>' + escapeHtml(code) + '</code></pre></div>';
      codeBlocks.push(html);
      return placeholder;
    });
    text = escapeHtml(text);
    text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, function(match, alt, url) {
      return '<div class="ai-image-card"><img src="' + url + '" alt="' + alt + '" class="ai-image-img" data-img-url="' + url + '" loading="lazy">' +
        '<div class="ai-image-footer"><span style="font-size:0.75rem;font-weight:600">' + alt + '</span>' +
        '<a href="' + url + '" target="_blank" download="personal-ai-visual.jpg" class="topbar-action-btn" style="text-decoration:none;padding:3px 8px;font-size:0.7rem">' + artT('download') + '</a></div></div>';
    });
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--blue);text-decoration:none">$1</a>');
    var lines = text.split(/\r?\n/);
    var inTable = false; var tableRows = []; var newLines = [];
    function buildHtmlTable(rows) {
      if (!rows.length) return '';
      var hasSep = rows.some(function(r) { return r.type === 'sep'; });
      var html = '<div class="table-wrapper"><table class="ta-table">';
      var headerDone = false; var tbodyOpen = false;
      for (var r = 0; r < rows.length; r++) {
        var item = rows[r];
        if (item.type === 'sep') { headerDone = true; continue; }
        if (!headerDone && hasSep && r === 0) {
          html += '<thead><tr>';
          for (var c = 0; c < item.cells.length; c++) html += '<th>' + item.cells[c] + '</th>';
          html += '</tr></thead>';
        } else {
          if (!tbodyOpen) { html += '<tbody>'; tbodyOpen = true; }
          html += '<tr>';
          for (var c2 = 0; c2 < item.cells.length; c2++) html += '<td>' + item.cells[c2] + '</td>';
          html += '</tr>';
        }
      }
      if (tbodyOpen) html += '</tbody>';
      return html + '</table></div>';
    }
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line.startsWith('|') && line.endsWith('|')) {
        if (!inTable) inTable = true;
        if (/^\|(\s*[-:]+[-| :]*)\|$/.test(line)) tableRows.push({ type: 'sep' });
        else tableRows.push({ type: 'row', cells: line.slice(1, -1).split('|').map(function(c) { return c.trim(); }) });
      } else {
        if (inTable) { newLines.push(buildHtmlTable(tableRows)); tableRows = []; inTable = false; }
        newLines.push(lines[i]);
      }
    }
    if (inTable) newLines.push(buildHtmlTable(tableRows));
    text = newLines.join('\n');
    text = text.replace(/(?:^|\n)(?:&gt;|>)\s*([\s\S]*?)(?=\n\n|\n(?!&gt;|>)|$)/g, function(match, quoteContent) {
      return '\n<blockquote class="ta-blockquote">' + quoteContent.replace(/^(?:&gt;|>)\s?/gm, '') + '</blockquote>\n';
    });
    text = text.replace(/^(?:---|___|\*\*\*)\s*$/gm, '<hr class="ta-hr">');
    text = text.replace(/^#### (.*$)/gim, '<h4>$1</h4>').replace(/^### (.*$)/gim, '<h3>$1</h3>').replace(/^## (.*$)/gim, '<h2>$1</h2>').replace(/^# (.*$)/gim, '<h1>$1</h1>');
    text = text.replace(/`([^`]+)`/g, '<code class="ta-inline-code">$1</code>');
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
    text = text.replace(/(?:^|\n)[-•*]\s+([\s\S]*?)(?=\n\n|\n[^-•*\s]|$)/g, function(match) {
      var items = match.trim().split(/\n[-•*]\s+/);
      var listHtml = '<ul class="ta-ul">';
      for (var k = 0; k < items.length; k++) {
        var it = items[k].replace(/^[-•*]\s+/, '').trim();
        if (it) listHtml += '<li>' + it + '</li>';
      }
      return '\n' + listHtml + '</ul>\n';
    });
    text = text.replace(/(?:^|\n)\d+\.\s+([\s\S]*?)(?=\n\n|\n(?!\d+\.)|$)/g, function(match) {
      var items = match.trim().split(/\n\d+\.\s+/);
      var listHtml = '<ol class="ta-ol">';
      for (var k = 0; k < items.length; k++) {
        var it = items[k].replace(/^\d+\.\s+/, '').trim();
        if (it) listHtml += '<li>' + it + '</li>';
      }
      return '\n' + listHtml + '</ol>\n';
    });
    var blocks = text.split(/\n{2,}/);
    text = blocks.map(function(b) {
      var trimmed = b.trim();
      if (!trimmed) return '';
      if (/^<(div|table|blockquote|ul|ol|h[1-6]|hr|pre)/i.test(trimmed) || /^§§CODEBLOCK_\d+§§$/.test(trimmed)) return trimmed;
      return '<p>' + trimmed.replace(/\n/g, '<br>') + '</p>';
    }).join('\n\n');
    for (var c = 0; c < codeBlocks.length; c++) text = text.replace('§§CODEBLOCK_' + c + '§§', codeBlocks[c]);
    return text;
  }

  // Allowlist HTML sanitizer for model/shared content rendered with innerHTML.
  var SAFE_TAGS = { A:1, ABBR:1, B:1, BLOCKQUOTE:1, BR:1, BUTTON:1, CODE:1, DEL:1, DETAILS:1, DIV:1, EM:1, H1:1, H2:1, H3:1, H4:1, H5:1, H6:1, HR:1, I:1, IMG:1, INPUT:1, KBD:1, LI:1, MARK:1, OL:1, P:1, PRE:1, S:1, SMALL:1, SPAN:1, STRONG:1, SUB:1, SUMMARY:1, SUP:1, TABLE:1, TBODY:1, TD:1, TFOOT:1, TH:1, THEAD:1, TR:1, U:1, UL:1 };
  var DROP_TAGS = { SCRIPT:1, STYLE:1, IFRAME:1, OBJECT:1, EMBED:1, LINK:1, META:1, BASE:1, FORM:1, TEXTAREA:1, SELECT:1, SVG:1, MATH:1, TEMPLATE:1, NOSCRIPT:1, FRAME:1, FRAMESET:1, AUDIO:1, VIDEO:1, SOURCE:1, PORTAL:1 };
  var SAFE_ATTRS = { href:1, src:1, alt:1, title:1, 'class':1, style:1, target:1, rel:1, download:1, loading:1, colspan:1, rowspan:1, align:1, start:1, type:1, checked:1, disabled:1, open:1 };
  function safeUrl(v, isImg) {
    var u = String(v || '').replace(/[\u0000-\u0020\u007f-\u009f]+/g, '');
    if (/^(https?:|mailto:|#|\/(?!\/)|\.\/)/i.test(u)) return true;
    if (isImg && /^(data:image\/(png|jpe?g|gif|webp);|blob:)/i.test(u)) return true;
    return !/^[a-z][a-z0-9+.\-]*:/i.test(u) && u.indexOf('//') !== 0;
  }
  function sanitizeHtml(html) {
    // DOMParser documents have no browsing context: nothing runs or loads while we clean.
    var doc = new DOMParser().parseFromString('<!DOCTYPE html><body>' + String(html || ''), 'text/html');
    var root = doc.body;
    (function walk(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      for (var i = 0; i < kids.length; i++) {
        var el = kids[i];
        if (el.nodeType === 8) { el.remove(); continue; }
        if (el.nodeType !== 1) continue;
        var tag = el.tagName;
        if (DROP_TAGS[tag]) { el.remove(); continue; }
        if (!SAFE_TAGS[tag]) { walk(el); while (el.firstChild) el.parentNode.insertBefore(el.firstChild, el); el.remove(); continue; }
        Array.prototype.slice.call(el.attributes).forEach(function (a) {
          var n = a.name.toLowerCase();
          if (!(SAFE_ATTRS[n] || /^data-[\w-]+$/.test(n))) { el.removeAttribute(a.name); return; }
          if ((n === 'href' || n === 'src') && !safeUrl(a.value, tag === 'IMG')) { el.removeAttribute(a.name); return; }
          if (n.indexOf('data-') === 0 && /^\s*javascript:/i.test(a.value)) { el.removeAttribute(a.name); return; }
          if (n === 'style' && /url\s*\(|expression|@import|position\s*:\s*fixed/i.test(a.value)) el.removeAttribute(a.name);
        });
        if (tag === 'INPUT' && (el.getAttribute('type') || '').toLowerCase() !== 'checkbox') { el.remove(); continue; }
        if (tag === 'INPUT') el.setAttribute('disabled', '');
        if (tag === 'BUTTON') el.setAttribute('type', 'button');
        if (tag === 'A' && el.getAttribute('target')) el.setAttribute('rel', 'noopener noreferrer');
        walk(el);
      }
    })(root);
    return root.innerHTML;
  }
  function renderMarkdown(text) {
    if (!text) return '';
    if (typeof marked !== 'undefined' && typeof marked.parse === 'function') {
      try {
        var rawHtml = marked.parse(text, { gfm: true, breaks: true });
        rawHtml = rawHtml.replace(/<table>([\s\S]*?)<\/table>/g, '<div class="table-wrapper"><table class="ta-table">$1</table></div>');
        rawHtml = rawHtml.replace(/<pre><code(?:\s+class="language-([^"]*)")?>([\s\S]*?)<\/code><\/pre>/g, function(match, lang, code) {
          var safeLang = (lang || 'code').trim();
          var rawCode = code.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#039;/g, "'");
          return '<div class="code-block-box"><div class="code-block-header"><span>' + escapeHtml(safeLang) + '</span>' +
            '<button class="code-copy-btn" data-code="' + encodeURIComponent(rawCode) + '">' + artT('copy') + '</button></div>' +
            '<pre class="code-block-pre"><code>' + code + '</code></pre></div>';
        });
        rawHtml = rawHtml.replace(/<img\s+src="([^"]*)"\s+alt="([^"]*)"[^>]*>/g, function(match, src, alt) {
          return '<div class="ai-image-card"><img src="' + src + '" alt="' + alt + '" class="ai-image-img" data-img-url="' + src + '" loading="lazy">' +
            '<div class="ai-image-footer"><span style="font-size:0.75rem;font-weight:600">' + alt + '</span>' +
            '<a href="' + src + '" target="_blank" download="personal-ai-visual.jpg" class="topbar-action-btn" style="text-decoration:none;padding:3px 8px;font-size:0.7rem">' + artT('download') + '</a></div></div>';
        });
        return sanitizeHtml(rawHtml);
      } catch(e) { reportError('renderMarkdown', e); }
    }
    return sanitizeHtml(parseMarkdownFull(text));
  }

  var currentUtterance = null;
  var speakKeepAlive = null;
  var speakQueue = [];
  var speakActiveBtn = null;

  function resetSpeakButtons() {
    document.querySelectorAll('.speak-msg-btn').forEach(function(b) {
      b.classList.remove('speaking');
      b.innerHTML = '<span>' + t('listen') + '</span>';
    });
    var dockSpeak = document.getElementById('speak-last-btn');
    if (dockSpeak) dockSpeak.classList.remove('speaking');
  }

  function stopSpeakKeepAlive() {
    if (speakKeepAlive) { clearInterval(speakKeepAlive); speakKeepAlive = null; }
  }

  function startSpeakKeepAlive() {
    stopSpeakKeepAlive();
    speakKeepAlive = setInterval(function() {
      if (!window.speechSynthesis || !window.speechSynthesis.speaking) {
        stopSpeakKeepAlive();
        return;
      }
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }, 8000);
  }

  function uiLangBcp47() {
    var id = (window.TA && TA.lang) ? TA.lang() : 'es';
    var map = {
      es: 'es-ES', en: 'en-US', pt: 'pt-PT', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', ca: 'ca-ES',
      zh: 'zh-CN', 'zh-TW': 'zh-TW', ja: 'ja-JP', ko: 'ko-KR', ar: 'ar-SA', hi: 'hi-IN', ru: 'ru-RU',
      nl: 'nl-NL', pl: 'pl-PL', tr: 'tr-TR', vi: 'vi-VN', th: 'th-TH', uk: 'uk-UA', he: 'he-IL',
      sv: 'sv-SE', da: 'da-DK', fi: 'fi-FI', nb: 'nb-NO', cs: 'cs-CZ', hu: 'hu-HU', ro: 'ro-RO',
      el: 'el-GR', id: 'id-ID', ms: 'ms-MY', fil: 'fil-PH', hr: 'hr-HR', bg: 'bg-BG', fa: 'fa-IR',
      ur: 'ur-PK', bn: 'bn-IN', ta: 'ta-IN', te: 'te-IN', mr: 'mr-IN'
    };
    return map[id] || 'es-ES';
  }
  function pickUiVoice() {
    var want = uiLangBcp47().toLowerCase();
    var prefix = want.slice(0, 2);
    var voices = Array.prototype.slice.call(window.speechSynthesis.getVoices() || []);
    var exact = voices.filter(function(v) { return (v.lang || '').toLowerCase() === want; });
    if (exact.length) return exact[0];
    var pref = voices.filter(function(v) { return (v.lang || '').toLowerCase().indexOf(prefix) === 0; });
    if (pref.length) return pref[0];
    for (var j = 0; j < voices.length; j++) {
      if (voices[j].default) return voices[j];
    }
    return voices[0] || null;
  }

  function splitSpeakChunks(text) {
    var max = 180;
    var parts = [];
    var rest = (text || '').replace(/\s+/g, ' ').trim();
    while (rest.length > max) {
      var slice = rest.slice(0, max);
      var cut = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('? '), slice.lastIndexOf('! '), slice.lastIndexOf(', '), slice.lastIndexOf(' '));
      if (cut < 40) cut = max;
      parts.push(rest.slice(0, cut + 1).trim());
      rest = rest.slice(cut + 1).trim();
    }
    if (rest) parts.push(rest);
    return parts;
  }

  function stopSpeaking() {
    speakQueue = [];
    speakActiveBtn = null;
    currentUtterance = null;
    stopSpeakKeepAlive();
    try { window.speechSynthesis.cancel(); } catch (e) {}
    resetSpeakButtons();
  }

  function speakNextChunk() {
    if (!speakQueue.length) {
      stopSpeakKeepAlive();
      resetSpeakButtons();
      currentUtterance = null;
      speakActiveBtn = null;
      return;
    }
    var chunk = speakQueue.shift();
    var ut = new SpeechSynthesisUtterance(chunk);
    var voice = pickUiVoice();
    if (voice) {
      ut.voice = voice;
      ut.lang = voice.lang;
    } else {
      ut.lang = uiLangBcp47();
    }
    ut.rate = 1.02;
    ut.volume = 1;
    currentUtterance = ut;
    ut.onend = function() {
      if (speakActiveBtn) speakNextChunk();
    };
    ut.onerror = function() {
      if (speakQueue.length) speakNextChunk();
      else {
        stopSpeakKeepAlive();
        resetSpeakButtons();
        currentUtterance = null;
        speakActiveBtn = null;
      }
    };
    startSpeakKeepAlive();
    window.speechSynthesis.speak(ut);
  }

  function speakText(text, btn) {
    if (!('speechSynthesis' in window)) return alert('Este navegador no puede leer en voz alta.');
    if (speakActiveBtn && btn && speakActiveBtn === btn && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      stopSpeaking();
      return;
    }
    stopSpeaking();
    var clean = (text || '')
      .replace(/```[\s\S]*?```/g, ' bloque de código omitido. ')
      .replace(/!\[[^\]]*\]\([^)]+\)/g, ' imagen. ')
      .replace(/https?:\/\/\S+/g, ' enlace. ')
      .replace(/[#*_>`]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return;
    speakActiveBtn = btn;
    speakQueue = splitSpeakChunks(clean);
    if (btn) {
      btn.classList.add('speaking');
      if (!btn.classList.contains('dock-btn')) {
        btn.innerHTML = '<span>' + t('stopListen') + '</span>';
      }
    }
    window.speechSynthesis.getVoices();
    setTimeout(function() {
      if (!speakActiveBtn) return;
      try { window.speechSynthesis.cancel(); } catch (e) {}
      setTimeout(speakNextChunk, 60);
    }, 40);
  }

  if (window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = function() { window.speechSynthesis.getVoices(); };
  }

  function saveChats() {
    try {
      if (!syncMeta.applying && currentChatId && chats[currentChatId]) chats[currentChatId].updatedAt = Date.now();
      if (localStorage.getItem('ta_ephemeral') === '1') { localStorage.removeItem('ta_ai_chats'); return; }
      var persist = {};
      Object.keys(chats).forEach(function(k) {
        if (chats[k] && !chats[k].ephemeral) persist[k] = chats[k];
      });
      var dump = JSON.parse(JSON.stringify(persist));
      var kept = 0;
      Object.keys(dump).sort(function(a, b) { return Number(b) - Number(a); }).forEach(function(k) {
        var msgs = dump[k] && dump[k].messages;
        if (!Array.isArray(msgs)) return;
        for (var i = msgs.length - 1; i >= 0; i--) {
          if (msgs[i] && msgs[i].image) {
            kept++;
            if (kept > 4) delete msgs[i].image;
          }
        }
      });
      localStorage.setItem('ta_ai_chats', JSON.stringify(dump));
    } catch(e) {
      var quota = e && (e.name === 'QuotaExceededError' || /quota/i.test(e.message || ''));
      reportError('saveChats', e, quota ? '本機儲存空間已滿，對話只存在伺服器' : '儲存對話失敗');
    }
    scheduleSync();
  }
  function emptyLocalProfile() {
    return { enabled: true, name: '', notes: [], topics: {}, summary: '', turns: 0 };
  }
  function loadLocalProfile() {
    try {
      var raw = localStorage.getItem('ta_profile');
      if (!raw) return emptyLocalProfile();
      var p = JSON.parse(raw);
      return p && typeof p === 'object' ? p : emptyLocalProfile();
    } catch (e) { return emptyLocalProfile(); }
  }
  function saveLocalProfile(p) {
    try { localStorage.setItem('ta_profile', JSON.stringify(p || emptyLocalProfile())); } catch (e) {}
  }
  function adaptEnabled() { return localStorage.getItem('ta_adapt') !== '0'; }
  function renderAdaptPane() {
    var p = loadLocalProfile();
    var sum = document.getElementById('adapt-summary');
    var box = document.getElementById('adapt-notes');
    var toggle = document.getElementById('set-adapt');
    if (toggle) toggle.checked = adaptEnabled();
    if (sum) {
      var bits = [];
      if (p.name) bits.push(p.name);
      if (p.summary) bits.push(p.summary);
      else if (p.notes && p.notes.length) bits.push((p.notes.length) + ' ' + t('adaptAdd').toLowerCase());
      sum.textContent = bits.join(' · ') || t('adaptEmpty');
    }
    if (!box) return;
    box.innerHTML = '';
    (p.notes || []).slice().reverse().forEach(function(n) {
      var row = document.createElement('div');
      row.className = 'settings-kv';
      var meta = [n.category, n.expiresAt ? ('hasta ' + new Date(n.expiresAt).toISOString().slice(0, 10)) : '']
        .filter(Boolean).join(' · ');
      row.innerHTML = '<div><div class="settings-kv-sub" style="color:var(--text)">' + escapeHtml(n.fact || n.text || '') + '</div>' +
        (meta ? '<div class="settings-hint">' + escapeHtml(meta) + '</div>' : '') + '</div>' +
        '<button type="button" class="mini-x" data-del-note="' + escapeHtml(n.id || '') + '">✕</button>';
      box.appendChild(row);
    });
  }
  function postProfile(body) {
    // Personal AI stores the adaptation profile only in this browser. It is
    // optional context for chat, not account data and not a server profile.
    var p = loadLocalProfile();
    body = body && typeof body === 'object' ? body : {};
    if (body.enabled === false) p.enabled = false;
    else if (body.enabled === true) p.enabled = true;
    if (body.forgetAll) p = emptyLocalProfile();
    if (body.note) {
      p.notes = Array.isArray(p.notes) ? p.notes : [];
      p.notes.push({ id: String(Date.now()), text: String(body.note), fact: String(body.note) });
      if (p.notes.length > 50) p.notes = p.notes.slice(-50);
    }
    if (body.deleteNoteId && Array.isArray(p.notes)) {
      p.notes = p.notes.filter(function(n) { return n && n.id !== body.deleteNoteId; });
    }
    saveLocalProfile(p);
    renderAdaptPane();
    return Promise.resolve({ profile: p });
  }
  function pullProfile() {
    renderAdaptPane();
    return Promise.resolve({ profile: loadLocalProfile() });
  }
  function isTempChat() {
    return !!(chats[currentChatId] && chats[currentChatId].ephemeral);
  }
  function updateTempBadge() {
    var badge = document.getElementById('temp-badge');
    if (badge) badge.classList.toggle('on', isTempChat() || localStorage.getItem('ta_ephemeral') === '1');
  }
  function startTempChat() {
    if (shareReadOnly) { shareReadOnly = false; history.replaceState({}, '', '/'); }
    currentChatId = Date.now().toString();
    chats[currentChatId] = { title: t('tempChat'), messages: [], ephemeral: true, projectId: currentProjectId };
    closeMainPage(true);
    loadChatView();
    renderSidebar();
    updateTempBadge();
    if (window.innerWidth <= 860) toggleSidebar(false);
    var pi = document.getElementById('prompt-input');
    if (pi) pi.focus();
  }
  function saveDocuments() {
    var now = Date.now();
    if (!syncMeta.applying) documents.forEach(function(d) { if (d) d.updatedAt = now; });
    try { localStorage.setItem('ta_documents', JSON.stringify(documents)); } catch(e) {}
    knowledge = documents.map(function(d) { return { title: d.title, content: d.content }; });
    try { localStorage.setItem('ta_knowledge', JSON.stringify(knowledge)); } catch(e) {}
    scheduleSync();
  }
  function saveProjects() {
    var now = Date.now();
    if (!syncMeta.applying) projects.forEach(function(pr) { if (pr) pr.updatedAt = now; });
    try { localStorage.setItem('ta_projects', JSON.stringify(projects)); } catch(e) {}
    scheduleSync();
  }

  function startNewChat() {
    if (shareReadOnly) { shareReadOnly = false; history.replaceState({}, '', '/'); }
    // 專案只有一個對話：在專案裡按「新對話」＝離開專案、開一般對話
    if (currentProjectId) { currentProjectId = null; try { localStorage.removeItem('ta_project_active'); } catch(eNp) {} }
    currentChatId = Date.now().toString();
    closeMainPage(true);
    loadChatView();
    renderSidebar();
    updateTempBadge();
    if (window.innerWidth <= 860) toggleSidebar(false);
  }

  var CHIP_STOP = {
    el:1, la:1, los:1, las:1, un:1, una:1, de:1, del:1, en:1, y:1, o:1, que:1, para:1, con:1, por:1,
    the:1, a:1, an:1, of:1, to:1, and:1, or:1, is:1, it:1, this:1, that:1, hola:1, hey:1, ok:1, si:1,
    me:1, mi:1, tu:1, su:1, al:1, lo:1, se:1, es:1, da:1, um:1, le:1, les:1, des:1, du:1, et:1,
    you:1, we:1, i:1, my:1, your:1, how:1, what:1, why:1, can:1, please:1, gracias:1, como:1
  };

  function chatStamp(id, chat) {
    return Number((chat && (chat.updatedAt || chat.updated)) || id) || 0;
  }

  function firstUserText(chat) {
    if (!chat || !Array.isArray(chat.messages)) return '';
    for (var i = 0; i < chat.messages.length; i++) {
      if (chat.messages[i] && chat.messages[i].role === 'user' && chat.messages[i].content) {
        return String(chat.messages[i].content).replace(/\s+/g, ' ').trim();
      }
    }
    return '';
  }

  function chipTokens(text) {
    return String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/https?:\/\/\S+/g, ' ')
      .split(/[^a-z0-9$]+/)
      .filter(function(w) { return w.length > 2 && !CHIP_STOP[w]; });
  }

  function isGenericChipTitle(title) {
    var s = String(title || '').trim().toLowerCase();
    if (!s || s.length < 3) return true;
    return /^(conversaci[oó]n|nueva conversaci[oó]n|new chat|chat|untitled|sin t[ií]tulo|nova conversa)$/i.test(s);
  }

  function recentChatsForRecs(n) {
    return Object.keys(chats)
      .map(function(id) { return chats[id] ? { id: id, c: chats[id] } : null; })
      .filter(function(x) {
        return x && x.c && !x.c.ephemeral && !x.c.archived && x.c.messages && x.c.messages.length;
      })
      .sort(function(a, b) { return chatStamp(b.id, b.c) - chatStamp(a.id, a.c); })
      .slice(0, n)
      .map(function(x) { return x.c; });
  }

  function genericHeroChips() {
    return [
      { label: t('chipDoc'), prompt: t('chipDoc') },
      { label: t('chipArch'), prompt: t('chipArch') },
      { label: t('chipBtc'), prompt: t('chipBtc') },
      { label: t('chipImage'), prompt: t('chipImage') }
    ];
  }

  function recommendHeroChips() {
    var generic = genericHeroChips();
    var recent = recentChatsForRecs(5);
    if (!recent.length) return generic;
    var recs = [];
    var seen = {};
    recent.forEach(function(c) {
      var first = firstUserText(c);
      var title = String(c.title || '').replace(/\s+/g, ' ').trim();
      var label = !isGenericChipTitle(title) ? title.slice(0, 48) : first.slice(0, 48);
      if (!label) return;
      var sig = chipTokens(label).slice(0, 4).join(' ');
      if (!sig || seen[sig]) return;
      seen[sig] = 1;
      var prompt = first
        ? (first.length <= 220 ? first : ((t('chipContinue') || 'Continúa con esto:') + ' ' + label))
        : label;
      recs.push({ label: label, prompt: prompt });
    });
    generic.forEach(function(g) {
      if (recs.length >= 4) return;
      recs.push(g);
    });
    return recs.slice(0, 4);
  }

  function renderHeroChips() {
    return recommendHeroChips().map(function(c) {
      return '<button type="button" class="hero-chip" data-prompt="' + escapeHtml(c.prompt) + '">' + escapeHtml(c.label) + '</button>';
    }).join('');
  }

  function loadChatView() {
    var container = document.getElementById('chat-container');
    if (!container) return;
    var chat = chats[currentChatId];
    if (!chat || !Array.isArray(chat.messages) || chat.messages.length === 0) {
      container.innerHTML = '<div class="ta-hero">' +
        projectHeroHtml() +
        '<img src="/avatar.png" alt="Personal AI" class="hero-logo-img">' +
        '<h1 class="hero-heading">' + t('heroTitle') + '</h1>' +
        '<p class="hero-subheading">' + t('heroSub') + '</p>' +
        '<div class="hero-chips">' + renderHeroChips() + '</div></div>';
      if (window.TAP) { try { TAP.mountHero(); } catch (eTap) {} }
      var phEdit = document.getElementById('proj-hero-edit');
      if (phEdit) phEdit.onclick = function() { var cp = projectById(currentProjectId); if (cp) openProjectModal(cp); };
      var phExit = document.getElementById('proj-hero-exit');
      if (phExit) phExit.onclick = function() { switchProject(null); };
      return;
    }
    container.innerHTML = '';
    chat.messages.forEach(function(m, i) {
      if (m && m.content) {
        try {
          var refs = addMessageToDOM(m.role, m.content, m.sources, m.at, i, m.feedback, m.image);
          if (m.role !== 'user' && refs && refs.contentCol) {
            var hArt = extractArtifact(m.content);
            if (hArt) appendArtifactChip(refs.contentCol, hArt);
          }
        } catch(e) { reportError('renderHistoryMessage', e, '有一則訊息無法顯示'); }
      }
    });
    scrollToEnd();
  }

  function sendQuick(text) {
    var inp = document.getElementById('prompt-input');
    if (!inp) return;
    inp.value = text;
    handleSend();
  }

  function formatMsgTime(at) {
    var d = at ? new Date(at) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  // 合併串流中的 tool_calls 片段。
  // 部分供應商（例如 Gemini 的 OpenAI 相容端點、部分 vLLM／代理）平行呼叫多個工具時全部用 index 0 或不給 index，
  // 舊寫法會把名稱與參數接成一筆（web__searchweb__search…、{..}{..}），導致「找不到這個網路工具」。
  // 規則：遇到不同的 id，或目前這筆參數已是完整 JSON 又來一個新名稱，就開新的一筆；重複送同一名稱不再串接。
  function toolArgsComplete(s) {
    s = String(s || '').trim();
    if (!s) return false;
    try { JSON.parse(s); return true; } catch(e) { return false; }
  }
  function mergeToolCallDeltas(acc, deltas) {
    if (!acc._map) { acc._map = {}; acc._last = -1; }
    deltas.forEach(function(d, k) {
      if (!d) return;
      var fn = d.function || {};
      var key = typeof d.index === 'number' ? d.index : null;
      var slot = key != null && acc._map[key] != null ? acc._map[key] : (key == null && acc._last >= 0 ? acc._last : -1);
      var c = slot >= 0 ? acc[slot] : null;
      var isNew = !c || (d.id && c.id
        ? d.id !== c.id || (fn.name && c.name && fn.name !== c.name)
        : !!(fn.name && c.name && toolArgsComplete(c.arguments)));
      if (isNew) {
        slot = (key != null && acc._map[key] == null && !acc[key]) ? key : acc.length;
        c = acc[slot] = { id: '', name: '', arguments: '' };
      }
      if (key != null) acc._map[key] = slot;
      acc._last = slot;
      if (d.id) c.id = d.id;
      if (fn.name && !c.name) c.name = fn.name;
      if (fn.arguments) {
        var a = typeof fn.arguments === 'string' ? fn.arguments : JSON.stringify(fn.arguments);
        // 有些供應商每個片段都重送完整參數：已完整且內容相同就不再串接
        if (!(toolArgsComplete(c.arguments) && c.arguments.trim() === a.trim())) c.arguments += a;
      }
    });
  }
  function toolLabel(name) {
    if (/^docs__/.test(String(name || ''))) return { server: '文件', tool: String(name).slice(6) };
    if (/^web__/.test(String(name || ''))) return { server: '網路', tool: String(name).slice(5) };
    var m = String(name || '').match(/^(mcp[0-9a-f]+)__(.*)$/);
    if (!m) return { server: '', tool: name };
    var sv = null;
    for (var i = 0; i < mcpServersCache.length; i++) if (mcpServersCache[i].id === m[1]) sv = mcpServersCache[i];
    return { server: sv ? sv.name : 'MCP', tool: m[2] };
  }
  // 文件工具：docs__list / docs__search / docs__read 免確認；docs__save 一律顯示確認卡
  // 網路搜尋工具 web__search：唯讀、無副作用，同樣免確認並在同輪去重
  var DOC_READ_TOOLS = { docs__list: 1, docs__search: 1, docs__read: 1, web__search: 1, docs__create_folder: 1 };
  var DOC_WRITE_TOOLS = { docs__save: 1, docs__edit: 1, docs__delete: 1 };
  function isAutoTool(name) { return !!DOC_READ_TOOLS[name]; }
  // 伺服器依目前 Agent 權限回報每個工具的核准方式（X-Tool-Policies：auto＝自動執行、ask＝每次詢問；禁止的工具不會提供給模型）
  var toolRun = { policies: null, maxRounds: 8, parallel: true };
  function readToolHeaders(resp) {
    if (!resp || !resp.headers) return;
    var pol = resp.headers.get('x-tool-policies');
    if (pol) { try { toolRun.policies = JSON.parse(decodeURIComponent(pol)) || null; } catch(e) {} }
    var mr = Number(resp.headers.get('x-tool-max-rounds'));
    if (mr >= 1 && mr <= 20) toolRun.maxRounds = Math.floor(mr);
    var par = resp.headers.get('x-tool-parallel');
    if (par === '0' || par === '1') toolRun.parallel = par === '1';
  }
  function toolPolicy(name) {
    if (toolRun.policies && (toolRun.policies[name] === 'auto' || toolRun.policies[name] === 'ask')) return toolRun.policies[name];
    return isAutoTool(name) ? 'auto' : 'ask';
  }
  function docSaveConfirmHtml(call) {
    var a = {};
    try { a = JSON.parse(call.arguments || '{}') || {}; } catch(e) { a = {}; }
    var existing = null;
    if (a.id) for (var i = 0; i < documents.length; i++) if (documents[i] && documents[i].id === String(a.id)) existing = documents[i];
    var isNew = !a.id;
    var action = isNew ? '新增文件' : (a.mode === 'append' ? '修改文件（附加到文末）' : '修改文件（取代全文）');
    var title = a.title ? String(a.title) : (existing ? existing.title : '');
    var proj = '';
    if (a.project_id != null && String(a.project_id).trim()) {
      var pv = String(a.project_id).trim(), pr = projectById(pv);
      if (!pr) for (var k = 0; k < projects.length; k++) if (projects[k] && String(projects[k].name || '').toLowerCase() === pv.toLowerCase()) pr = projects[k];
      proj = pr ? pr.name : pv + '（找不到時會失敗）';
    } else if (!isNew && existing && existing.projectId) { var ep = projectById(existing.projectId); proj = ep ? ep.name + '（不變）' : ''; }
    var content = typeof a.content === 'string' ? a.content : '';
    var preview = content.slice(0, 500) + (content.length > 500 ? '\n…（共 ' + content.length + ' 字）' : '');
    return '<div class="sources-title">要' + escapeHtml(isNew ? '新增' : '修改') + '文件嗎？</div>' +
      '<div class="doc-save-meta" style="font-size:0.85rem;margin:4px 0;line-height:1.6">' +
        '<div>動作：<b>' + escapeHtml(action) + '</b></div>' +
        '<div>標題：<b>' + escapeHtml(title || '（未提供）') + '</b></div>' +
        '<div>專案：' + escapeHtml(proj || '（無）') + '</div>' +
      '</div>' +
      '<pre class="doc-save-preview" style="max-height:220px;overflow:auto;font-size:0.75rem;white-space:pre-wrap;margin:4px 0">' + escapeHtml(preview || '（空白）') + '</pre>' +
      '<div style="display:flex;gap:6px"><button type="button" class="topbar-action-btn primary" data-act="allow">允許</button><button type="button" class="topbar-action-btn" data-act="deny">拒絕</button></div>';
  }
  // 工具新增／修改文件後，立即把該文件放進本機快取並刷新列表（不觸發回寫）
  function applyServerDoc(sd) {
    if (!sd || !sd.id) return;
    var nd = docFromServer(sd), idx = -1;
    for (var i = 0; i < documents.length; i++) if (documents[i] && documents[i].id === sd.id) idx = i;
    if (idx >= 0) documents[idx] = nd; else documents.unshift(nd);
    syncMeta.hashes['doc:' + sd.id] = storeHash(docForHash(nd));
    syncMeta.srv['doc:' + sd.id] = sd.updated_at;
    syncMeta.applying = true;
    try { saveDocuments(); } finally { syncMeta.applying = false; }
    saveSyncMeta();
    try { renderKnowledgeList(); } catch(e) { reportError('renderKnowledgeList', e); }
    try { renderSidebar(); } catch(e) { reportError('renderSidebar', e); }
    try { maybeBackfillEmbeddings(); } catch(e) { reportError('maybeBackfillEmbeddings', e); }
  }
  function docEditConfirmHtml(call) {
    var a = {};
    try { a = JSON.parse(call.arguments || '{}') || {}; } catch(e) { a = {}; }
    var doc = null;
    for (var i = 0; i < documents.length; i++) if (documents[i] && documents[i].id === String(a.id)) doc = documents[i];
    var title = doc ? doc.title : String(a.id || '');
    var buttons = '<div style="display:flex;gap:6px"><button type="button" class="topbar-action-btn primary" data-act="allow">允許</button><button type="button" class="topbar-action-btn" data-act="deny">拒絕</button></div>';
    if (call.name === 'docs__delete') {
      return '<div class="sources-title">要刪除文件嗎？</div><div style="font-size:0.85rem;margin:4px 0">文件：<b>' + escapeHtml(title || '（未指定）') + '</b></div>' + buttons;
    }
    var cut = function(v) { v = typeof v === 'string' ? v : ''; return v.length > 400 ? v.slice(0, 400) + '…' : v; };
    return '<div class="sources-title">要修改文件嗎？</div><div style="font-size:0.85rem;margin:4px 0">文件：<b>' + escapeHtml(title || '（未指定）') + '</b>' + (a.replace_all ? '（全部取代）' : '') + '</div>' +
      '<pre class="doc-save-preview" style="max-height:160px;overflow:auto;font-size:0.75rem;white-space:pre-wrap;margin:4px 0;text-decoration:line-through;opacity:.7">' + escapeHtml(cut(a.old_text) || '（空白）') + '</pre>' +
      '<pre class="doc-save-preview" style="max-height:160px;overflow:auto;font-size:0.75rem;white-space:pre-wrap;margin:4px 0">' + escapeHtml(cut(a.new_text) || '（刪除）') + '</pre>' + buttons;
  }
  function removeLocalDoc(id) {
    documents = documents.filter(function(d) { return !d || d.id !== id; });
    delete syncMeta.hashes['doc:' + id]; delete syncMeta.srv['doc:' + id];
    syncMeta.applying = true;
    try { saveDocuments(); } finally { syncMeta.applying = false; }
    saveSyncMeta();
    try { renderKnowledgeList(); } catch(e) { reportError('renderKnowledgeList', e); }
    try { renderSidebar(); } catch(e) { reportError('renderSidebar', e); }
  }
  // 工具建立資料夾（專案）後，放進本機專案清單（不觸發回寫）
  function applyServerProject(sp) {
    if (!sp || !sp.id) return;
    var np = projectFromServer(sp), idx = -1;
    for (var i = 0; i < projects.length; i++) if (projects[i] && projects[i].id === sp.id) idx = i;
    if (idx >= 0) projects[idx] = np; else projects.unshift(np);
    syncMeta.hashes['project:' + sp.id] = storeHash(projectForHash(np));
    syncMeta.srv['project:' + sp.id] = sp.updated_at;
    syncMeta.applying = true;
    try { saveProjects(); } finally { syncMeta.applying = false; }
    saveSyncMeta();
    try { renderSidebar(); } catch(e) { reportError('renderSidebar', e); }
  }
  // 設定頁：網路搜尋工具開關（settings 的 tools.web，未設定＝開啟）；設定值由 loadDocToolsSetting 一起讀取（只打一次 /api/settings）
  function bindWebToolsToggle(st) {
    var cb = document.getElementById('web-tools-toggle');
    var card = document.getElementById('web-tools-card');
    if (!cb || !card) return;
    card.style.display = serverMode() ? '' : 'none';
    if (!serverMode()) return;
    if (!cb._bound) {
      cb._bound = true;
      cb.addEventListener('change', async function() {
        try {
          await storeFetch('PUT', '/api/settings', { 'tools.web': !!cb.checked });
          p5Status('web-tools-status', cb.checked ? '已開啟網路搜尋工具。' : '已關閉網路搜尋工具，模型將無法自行搜尋網路。', false);
        } catch(e) { cb.checked = !cb.checked; p5Status('web-tools-status', '儲存失敗：' + (e.message || ''), true); }
      });
    }
    if (st) {
      var v = st['tools.web'];
      cb.checked = !(v === false || v === 0 || v === '0' || String(v).toLowerCase() === 'false' || String(v).toLowerCase() === 'off');
    }
  }
  async function loadDocToolsSetting() {
    var cb = document.getElementById('doc-tools-toggle');
    var card = document.getElementById('doc-tools-card');
    if (!cb || !card) return;
    card.style.display = serverMode() ? '' : 'none';
    bindWebToolsToggle(null);
    if (!serverMode()) return;
    if (!cb._bound) {
      cb._bound = true;
      cb.addEventListener('change', async function() {
        try {
          await storeFetch('PUT', '/api/settings', { 'tools.docs': !!cb.checked });
          p5Status('doc-tools-status', cb.checked ? '已開啟文件工具。' : '已關閉文件工具，模型將無法讀寫文件。', false);
        } catch(e) { cb.checked = !cb.checked; p5Status('doc-tools-status', '儲存失敗：' + (e.message || ''), true); }
      });
    }
    try {
      var st = (await storeFetch('GET', '/api/settings')).settings || {};
      var v = st['tools.docs'];
      cb.checked = !(v === false || v === 0 || v === '0' || String(v).toLowerCase() === 'false' || String(v).toLowerCase() === 'off');
      bindWebToolsToggle(st);
    } catch(e) { p5Status('doc-tools-status', '讀取失敗：' + (e.message || ''), true); bindWebToolsToggle(null); }
  }
  function askToolPermission(container, call) {
    return new Promise(function(resolve) {
      var lb = toolLabel(call.name);
      var args = call.arguments || '{}';
      try { args = JSON.stringify(JSON.parse(args), null, 2); } catch(e) {}
      var box = document.createElement('div');
      box.className = 'sources-box mcp-confirm';
      if (call.name === 'docs__save') box.innerHTML = docSaveConfirmHtml(call);
      else if (call.name === 'docs__edit' || call.name === 'docs__delete') box.innerHTML = docEditConfirmHtml(call);
      else box.innerHTML = '<div class="sources-title">要執行工具嗎？</div>' +
        '<div style="font-size:0.85rem;margin:4px 0"><b>' + escapeHtml(lb.tool) + '</b>' + (lb.server ? '（' + escapeHtml(lb.server) + '）' : '') + '</div>' +
        '<pre style="max-height:220px;overflow:auto;font-size:0.75rem;white-space:pre-wrap;margin:4px 0">' + escapeHtml(args) + '</pre>' +
        '<div style="display:flex;gap:6px"><button type="button" class="topbar-action-btn primary" data-act="allow">允許</button><button type="button" class="topbar-action-btn" data-act="deny">拒絕</button></div>';
      if (container) container.appendChild(box);
      scrollToEnd();
      box.addEventListener('click', function(ev) {
        var act = ev.target.getAttribute && ev.target.getAttribute('data-act');
        if (!act) return;
        box.querySelectorAll('button').forEach(function(b) { b.disabled = true; });
        resolve({ allowed: act === 'allow', box: box });
      });
      if (abortCtl && abortCtl.signal) abortCtl.signal.addEventListener('abort', function() { resolve({ allowed: false, box: box, aborted: true }); });
    });
  }
  var LENGTH_CUT_NOTE = '回答達到輸出長度上限而被截斷。可請模型「繼續」，或提高 CHAT_MAX_TOKENS';
  function newMid() { return 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  // 工具回合上限：第 MAX_TOOL_ROUNDS 回合的後續請求不再送工具（tools_exhausted），強制模型根據已取得的結果回答
  var MAX_TOOL_ROUNDS = 8;
  var MAX_TOOL_ROUNDS_CAP = 20; // 「工具規則」可調整回合上限（伺服器以 X-Tool-Max-Rounds 告知）
  var DUP_TOOL_NOTE = '（與先前相同的呼叫，結果同上，請直接使用先前結果）';
  // 參數 JSON 正規化（鍵排序、去空白）；不是 JSON 時用原字串
  function canonJson(v) {
    if (Array.isArray(v)) return '[' + v.map(canonJson).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function(k) { return JSON.stringify(k) + ':' + canonJson(v[k]); }).join(',') + '}';
    return JSON.stringify(v === undefined ? null : v);
  }
  function toolCallKey(name, args) {
    var a = args;
    if (typeof a === 'string') { try { a = a.trim() ? JSON.parse(a) : {}; } catch(e) { return String(name) + '|' + a.trim(); } }
    return String(name) + '|' + canonJson(a || {});
  }
  // 工具小字：工具名與重點參數（列出文件／搜尋：關鍵字／讀取：標題）
  function toolCallLabel(name, args) {
    var a = {};
    try { a = (typeof args === 'string' ? JSON.parse(args || '{}') : args) || {}; } catch(e) { a = {}; }
    var short = function(v, n) { v = String(v == null ? '' : v); return v.length > (n || 40) ? v.slice(0, n || 40) + '…' : v; };
    var projName = function(v) {
      if (v == null || !String(v).trim()) return '';
      var pr = projectById(String(v));
      if (!pr) for (var k = 0; k < projects.length; k++) if (projects[k] && String(projects[k].name || '').toLowerCase() === String(v).toLowerCase()) pr = projects[k];
      return pr ? pr.name : String(v);
    };
    if (name === 'docs__list') {
      var bits = [];
      if (projName(a.project_id)) bits.push('資料夾「' + short(projName(a.project_id), 30) + '」');
      if (a.query) bits.push('標題含「' + short(a.query, 30) + '」');
      return '列出文件' + (bits.length ? '：' + bits.join('，') : '');
    }
    if (name === 'docs__search') return '搜尋：' + short(a.query) + (projName(a.project_id) ? '（' + short(projName(a.project_id), 30) + '）' : '');
    if (name === 'docs__read') {
      var title = '';
      for (var i = 0; i < documents.length; i++) if (documents[i] && documents[i].id === String(a.id)) title = documents[i].title;
      return '讀取：' + short(title || a.id || '（未指定）') + (a.offset ? '（從第 ' + a.offset + ' 字）' : '');
    }
    if (name === 'docs__save') return (a.id ? '修改文件：' : '儲存：') + short(a.title || a.id || '');
    if (name === 'docs__edit' || name === 'docs__delete') {
      var et = '';
      for (var ei = 0; ei < documents.length; ei++) if (documents[ei] && documents[ei].id === String(a.id)) et = documents[ei].title;
      return (name === 'docs__edit' ? '局部修改：' : '刪除文件：') + short(et || a.id || '');
    }
    if (name === 'docs__create_folder') return '建立資料夾：' + short(a.name || '');
    if (name === 'web__search') return '網路搜尋：' + short(a.query || '（未指定）');
    var lb = toolLabel(name);
    return '工具：' + lb.tool + (lb.server ? '（' + lb.server + '）' : '');
  }
  async function streamToolRound(payload, tc) {
    var resp = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: abortCtl ? abortCtl.signal : undefined, body: JSON.stringify(payload) });
    if (!resp.ok) { var ej = await resp.json().catch(function() { return {}; }); throw new Error(ej.message || ej.error || ('HTTP ' + resp.status)); }
    var reader = resp.body.getReader(), dec = new TextDecoder(), buf = '', text = '', calls = [], done = false, cut = false;
    while (true) {
      var ch = await reader.read();
      if (ch.done) break;
      buf += dec.decode(ch.value, { stream: true });
      var lines = buf.split(String.fromCharCode(10)); buf = lines.pop() || '';
      for (var j = 0; j < lines.length; j++) {
        var tr = lines[j].trim();
        if (!tr.startsWith('data:')) continue;
        var ds = tr.replace(/^data:\s*/, '');
        if (ds === '[DONE]') { done = true; continue; }
        var p; try { p = JSON.parse(ds); } catch(e) { continue; }
        if (p.choices && p.choices[0] && p.choices[0].finish_reason) { done = true; if (p.choices[0].finish_reason === 'length') cut = true; }
        if (p.error) throw new Error(typeof p.error === 'string' ? p.error : (p.error.message || '供應商錯誤'));
        var d = p.content;
        if (!d && p.choices && p.choices[0]) {
          var cc = p.choices[0];
          d = (cc.delta && cc.delta.content) || (cc.message && cc.message.content) || '';
          if (cc.delta && Array.isArray(cc.delta.tool_calls)) mergeToolCallDeltas(calls, cc.delta.tool_calls);
        }
        if (d) { text += d; if (tc) { tc.innerHTML = renderMarkdown(text) + '<span class="pulse-cursor"></span>'; scrollToEnd(); } }
      }
    }
    if (!done) {
      reportError('toolRoundTruncated', new Error('stream ended without [DONE] or finish_reason'));
      if (!text && !calls.filter(Boolean).length) throw new Error('連線在工具回合完成前中斷（可能是伺服器逾時或網路不穩），請重試');
    }
    if (tc) tc.innerHTML = renderMarkdown(text) + (!done ? '<div class="msg-time" style="color:var(--red)">連線提早結束，回答可能不完整</div>' : cut ? '<div class="msg-time" style="color:var(--red)">' + LENGTH_CUT_NOTE + '</div>' : '');
    return { resp: resp, text: text, calls: calls.filter(Boolean) };
  }
  function mergeSources(a, b) {
    var out = (a || []).slice(), have = {};
    out.forEach(function(s) { if (s && s.url) have[s.url] = 1; });
    (b || []).forEach(function(s) { if (s && s.url && /^https?:\/\//i.test(s.url) && !have[s.url]) { have[s.url] = 1; out.push({ title: String(s.title || s.url), url: String(s.url) }); } });
    return out;
  }
  // 網路搜尋未執行時的小字（X-Search-Status）
  function searchStatusNote(status) {
    var st = String(status || '');
    if (!st || st === 'off' || st === 'ok' || st === 'cached' || st === 'reused') return '';
    if (st === 'no_key') return '網路搜尋未執行：未設定搜尋 Key（設定 →「網路搜尋」）';
    if (st === 'skipped') return '網路搜尋未執行：訊息太短或不需要搜尋';
    if (st === 'timeout') return '網路搜尋失敗：逾時';
    var m = /^search_http_(\d+)$/.exec(st);
    if (m) return '網路搜尋失敗：搜尋服務回應 HTTP ' + m[1] + (m[1] === '401' || m[1] === '403' ? '（Key 無效）' : (m[1] === '429' || m[1] === '402' || m[1] === '432' ? '（額度用完或過於頻繁）' : ''));
    return '網路搜尋失敗：' + st;
  }
  function showSearchStatus(contentCol, status) {
    var text = searchStatusNote(status);
    if (!text || !contentCol) return;
    var note = document.createElement('div');
    note.className = 'msg-time search-status-note';
    note.textContent = text;
    contentCol.appendChild(note);
  }
  async function runToolLoop(basePayload, firstText, firstCalls, contentCol, textContainer, searchCtx) {
    var turns = [], roundMid = '';
    var seen = {}; // 同一輪問答的工具呼叫去重：key → 先前結果
    var text = firstText, calls = firstCalls, col = contentCol, tc = textContainer, resp = null, srcs = null;
    var agentId = basePayload.agent_id || undefined;
    for (var round = 0; calls.length; round++) {
      var results = [];
      for (var i = 0; i < calls.length; i++) {
        var c = calls[i];
        if (!c.id) c.id = 'call_' + round + '_' + i;
        // 工具規則：不允許一次呼叫多個工具時，只執行第一個
        if (i > 0 && !toolRun.parallel) { results.push({ id: c.id, content: '一次只能執行一個工具；請根據第一個工具的結果再決定下一步。' }); continue; }
        var key = toolCallKey(c.name, c.arguments);
        var pol = toolPolicy(c.name);
        var dedupe = pol === 'auto' || isAutoTool(c.name) || !!DOC_WRITE_TOOLS[c.name];
        if (pol === 'auto') {
          // 唯讀文件工具：不顯示確認卡，只留一行小字（工具名＋重點參數）
          var label = toolCallLabel(c.name, c.arguments);
          var line = document.createElement('div');
          line.className = 'settings-hint doc-tool-line';
          line.textContent = label + '…';
          if (col) col.appendChild(line);
          if (seen[key]) {
            results.push({ id: c.id, content: DUP_TOOL_NOTE });
            line.textContent = label + ' → 重複呼叫，沿用先前結果';
            continue;
          }
          try {
            var ra = await storeFetch('POST', '/api/tools/call', { name: c.name, arguments: c.arguments, agent_id: agentId });
            results.push({ id: c.id, content: (ra.result.is_error ? '工具回報錯誤：' : '') + ra.result.content });
            line.textContent = label + ' → ' + (ra.result.summary || (ra.result.is_error ? '工具回報錯誤。' : '完成'));
            if (!ra.result.is_error) seen[key] = 1;
            if (!ra.result.is_error && ra.result.project) applyServerProject(ra.result.project);
            // Agent 設為「自動執行」的寫入工具：同樣更新本機文件快取
            if (!ra.result.is_error && ra.result.item) applyServerDoc(ra.result.item);
            if (!ra.result.is_error && ra.result.deleted_id) removeLocalDoc(ra.result.deleted_id);
            // 網路搜尋結果的來源：併入回答下方的來源框（之後只顯示回答中實際引用的）
            if (!ra.result.is_error && Array.isArray(ra.result.sources)) srcs = mergeSources(srcs, ra.result.sources);
          } catch(e) {
            results.push({ id: c.id, content: '工具執行失敗：' + (e.message || '') });
            line.textContent = label + ' → 執行失敗：' + (e.message || '');
          }
          continue;
        }
        if (dedupe && seen[key]) {
          // docs__save 相同內容：不再詢問、不重複寫入
          var dl = document.createElement('div');
          dl.className = 'settings-hint doc-tool-line';
          dl.textContent = toolCallLabel(c.name, c.arguments) + ' → 重複呼叫，未再執行';
          if (col) col.appendChild(dl);
          results.push({ id: c.id, content: seen[key] === 'denied' ? '使用者已拒絕過相同的呼叫，請不要再嘗試，直接回答使用者。' : DUP_TOOL_NOTE });
          continue;
        }
        var ans = await askToolPermission(col, c);
        var note = document.createElement('div');
        note.className = 'settings-hint';
        if (ans.aborted) throw Object.assign(new Error('aborted'), { name: 'AbortError' });
        if (!ans.allowed) {
          results.push({ id: c.id, content: '使用者拒絕執行這個工具。' });
          note.textContent = '已拒絕。';
          if (dedupe) seen[key] = 'denied';
        } else {
          note.textContent = '執行中…';
          ans.box.appendChild(note);
          try {
            var r = await storeFetch('POST', '/api/tools/call', { name: c.name, arguments: c.arguments, agent_id: agentId });
            results.push({ id: c.id, content: (r.result.is_error ? '工具回報錯誤：' : '') + r.result.content });
            note.textContent = r.result.is_error ? ('工具回報錯誤' + (r.result.content ? '：' + String(r.result.content).slice(0, 200) : '。')) : (r.result.summary || '已執行。');
            if (!r.result.is_error && r.result.item) applyServerDoc(r.result.item);
            if (!r.result.is_error && r.result.deleted_id) removeLocalDoc(r.result.deleted_id);
            if (dedupe && !r.result.is_error) seen[key] = 1;
          } catch(e) {
            results.push({ id: c.id, content: '工具執行失敗：' + (e.message || '') });
            note.textContent = '執行失敗：' + (e.message || '');
          }
        }
        if (!note.parentNode) ans.box.appendChild(note);
      }
      turns.push({ content: text || '', tool_calls: calls.map(function(c) { return { id: c.id, name: c.name, arguments: c.arguments || '{}' }; }), results: results });
      // 已用完回合：最後這次請求不送工具，伺服器把工具結果轉成文字並要求直接回答
      var lastRound = round >= Math.min(MAX_TOOL_ROUNDS_CAP, toolRun.maxRounds || MAX_TOOL_ROUNDS) - 1;
      roundMid = newMid();
      // 沿用首輪的 search_web；首輪搜尋結果（search_context）一起送回，伺服器不重新搜尋（不重複計費）
      var payload2 = Object.assign({}, basePayload, { tool_turns: turns, search_web: !!basePayload.search_web });
      if (basePayload.search_web && searchCtx && searchCtx.length) payload2.search_context = searchCtx;
      else delete payload2.search_context;
      if (lastRound) { payload2.use_tools = false; payload2.tools_exhausted = true; }
      if (basePayload.persist) payload2.persist = Object.assign({}, basePayload.persist, { user: null, assistant_mid: roundMid });
      var dom = addMessageToDOM('ai', '');
      col = dom.contentCol; tc = dom.textContainer;
      if (tc) tc.innerHTML = '<span class="pulse-cursor"></span>';
      var out = await streamToolRound(payload2, tc);
      resp = out.resp; text = out.text; calls = out.calls;
      readToolHeaders(resp);
      if (lastRound) {
        calls = [];
        if (!text.trim()) {
          text = '（模型在工具使用次數用完後沒有給出回答。）';
          if (tc) tc.innerHTML = '<p class="settings-hint tool-final-error">' + escapeHtml(text) + '</p>';
        }
        break;
      }
      if (calls.length && text) { chats[currentChatId].messages.push({ role: 'ai', content: text, sources: [], at: Date.now(), mid: roundMid }); saveChats(); }
    }
    return { text: text, contentCol: col, textContainer: tc, response: resp, sources: srcs, mid: roundMid };
  }
  function citedSources(list, text) {
    var body = String(text || '').toLowerCase();
    return (list || []).filter(function(s) {
      var u = String(s && s.url || '').toLowerCase().replace(/\/+$/, '');
      if (!u) return false;
      if (body.indexOf(u) >= 0) return true;
      var host = u.replace(/^https?:\/\//, '').split('/')[0].replace(/^www\./, '');
      return !!host && body.indexOf(host) >= 0;
    });
  }
  function addMessageToDOM(role, content, sources, at, msgIndex, feedback, image) {
    sources = sources || [];
    var container = document.getElementById('chat-container');
    if (!container) return { row: null, textContainer: null, contentCol: null };
    var hero = container.querySelector('.ta-hero');
    if (hero) hero.remove();
    var row = document.createElement('div');
    row.className = 'msg-row ' + (role === 'user' ? 'user' : 'ai');
    var textContainer, contentCol, bubble;
    var showTime = localStorage.getItem('ta_show_time') === '1';
    if (role === 'user') {
      var holder = document.createElement('div');
      holder.style.cssText = 'display:flex;flex-direction:column;align-items:flex-end;max-width:78%';
      bubble = document.createElement('div');
      bubble.className = 'user-bubble';
      bubble.style.maxWidth = '100%';
      if (image) {
        var im = document.createElement('img');
        im.src = image;
        im.alt = t('imageAttached') === 'imageAttached' ? 'Imagen' : t('imageAttached');
        im.style.cssText = 'max-width:220px;max-height:180px;object-fit:cover;border-radius:10px;margin:0 0 6px;display:block';
        holder.appendChild(im);
      }
      bubble.textContent = content || '';
      if (!content && image) bubble.style.display = 'none';
      holder.appendChild(bubble);
      var userActs = document.createElement('div');
      userActs.className = 'msg-actions';
      userActs.style.justifyContent = 'flex-end';
      var uCopy = document.createElement('button');
      uCopy.className = 'msg-action-btn';
      uCopy.textContent = t('copy');
      uCopy.onclick = function() {
        navigator.clipboard.writeText(content || '');
        uCopy.textContent = t('copied');
        setTimeout(function() { uCopy.textContent = t('copy'); }, 1800);
      };
      userActs.appendChild(uCopy);
      if (typeof msgIndex === 'number' && !shareReadOnly) {
        var uEdit = document.createElement('button');
        uEdit.className = 'msg-action-btn';
        uEdit.textContent = t('edit');
        uEdit.onclick = function() { editUserAt(msgIndex); };
        userActs.appendChild(uEdit);
      }
      holder.appendChild(userActs);
      if (showTime) {
        var tm = document.createElement('div');
        tm.className = 'msg-time';
        tm.textContent = formatMsgTime(at);
        holder.appendChild(tm);
      }
      row.appendChild(holder);
    } else {
      var avatarCol = document.createElement('div');
      avatarCol.className = 'ai-avatar-col';
      avatarCol.innerHTML = '<img src="/avatar.png" alt="Personal AI" class="ai-avatar-img">';
      contentCol = document.createElement('div');
      contentCol.className = 'ai-content-col';
      textContainer = document.createElement('div');
      textContainer.className = 'prose-ai';
      textContainer.innerHTML = renderMarkdown(content || '');
      contentCol.appendChild(textContainer);
      if (sources && sources.length > 0) {
        var srcBox = document.createElement('div');
        srcBox.className = 'sources-box';
        srcBox.innerHTML = '<div class="sources-title">' + t('sources') + '</div><div class="sources-list">' +
          sources.map(function(s) { return '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener" class="source-tag">' + escapeHtml(s.title) + '</a>'; }).join('') +
          '</div>';
        contentCol.appendChild(srcBox);
      }
      var actions = document.createElement('div');
      actions.className = 'msg-actions';
      var copyBtn = document.createElement('button');
      copyBtn.className = 'msg-action-btn';
      copyBtn.innerHTML = '<span>' + t('copy') + '</span>';
      copyBtn.onclick = function() {
        navigator.clipboard.writeText(content || '');
        copyBtn.innerHTML = '<span style="color:var(--green)">' + t('copied') + '</span>';
        setTimeout(function() { copyBtn.innerHTML = '<span>' + t('copy') + '</span>'; }, 1800);
      };
      actions.appendChild(copyBtn);
      var voiceBtn = document.createElement('button');
      voiceBtn.className = 'msg-action-btn speak-msg-btn';
      voiceBtn.innerHTML = '<span>' + t('listen') + '</span>';
      voiceBtn.onclick = function() { speakText(content || '', voiceBtn); };
      actions.appendChild(voiceBtn);
      var regenBtn = document.createElement('button');
      regenBtn.className = 'msg-action-btn';
      regenBtn.innerHTML = '<span>' + t('regenerate') + '</span>';
      regenBtn.onclick = function() { regenerateLast(); };
      actions.appendChild(regenBtn);
      if (typeof msgIndex === 'number' && !shareReadOnly) {
        var up = document.createElement('button');
        up.className = 'msg-action-btn' + (feedback === 'up' ? ' on' : '');
        up.textContent = t('useful');
        up.onclick = function() { setFeedback(msgIndex, 'up'); };
        var down = document.createElement('button');
        down.className = 'msg-action-btn' + (feedback === 'down' ? ' on' : '');
        down.textContent = t('notUseful');
        down.onclick = function() { setFeedback(msgIndex, 'down'); };
        actions.appendChild(up);
        actions.appendChild(down);
      }
      contentCol.appendChild(actions);
      if (showTime) {
        var tmAi = document.createElement('div');
        tmAi.className = 'msg-time';
        tmAi.textContent = formatMsgTime(at);
        contentCol.appendChild(tmAi);
      }
      row.appendChild(avatarCol);
      row.appendChild(contentCol);
    }
    container.appendChild(row);
    scrollToEnd();
    return { row: row, textContainer: textContainer, contentCol: contentCol };
  }

  function extractArtifact(markdown) {
    if (!markdown) return null;
    var cands = [];
    var re = /```([a-zA-Z0-9_+-]*)[^\n]*\r?\n([\s\S]*?)(?:```|$(?![\s\S]))/g;
    var m;
    while ((m = re.exec(markdown))) {
      var body = (m[2] || '').replace(/\s+$/, '');
      var lang = (m[1] || 'text').trim() || 'text';
      var kind = artifactKind({ lang: lang, content: body });
      var rich = kind === 'html' || kind === 'svg' || kind === 'mermaid';
      if (body.split('\n').length >= 10 || body.length > 360 || (rich && body.length > 80)) {
        cands.push({ lang: lang, content: body, rich: rich, title: guessArtTitle(lang, body) });
      }
      if (m[0].length === 0) re.lastIndex++;
    }
    var best = null;
    cands.forEach(function(c) {
      if (!best || (c.rich && !best.rich) || (c.rich === best.rich && c.content.length > best.content.length)) best = c;
    });
    if (best) {
      var heading = (markdown.match(/^#{1,3}\s+(.+)/m) || [])[1];
      if (heading && /^[<!{\[]/.test((best.title || '').trim())) best.title = clampArtTitle(heading);
      if (/^(<!doctype|<html)/i.test(best.title || '')) {
        var tt = best.content.match(/<title[^>]*>([^<]{1,120})<\/title>/i);
        best.title = clampArtTitle(tt ? tt[1] : (heading || 'HTML · Personal'));
      }
      delete best.rich;
    }
    if (!best && /^#\s+.+/m.test(markdown) && markdown.length > 500) {
      best = { lang: 'markdown', content: markdown, title: clampArtTitle((markdown.match(/^#\s+(.+)/m) || [,'Documento'])[1]) };
    }
    return best;
  }
  function guessArtTitle(lang, body) {
    var first = (body.split('\n').find(function(l) { return l.trim(); }) || '').replace(/^[#/*\s-]+/, '');
    return clampArtTitle(first) || ((lang || 'documento') + ' · Personal');
  }
  function clampArtTitle(value) {
    var s = String(value || '').replace(/\s+/g, ' ').trim();
    if (s.length <= 72) return s;
    var cut = s.slice(0, 72);
    var sp = cut.lastIndexOf(' ');
    return (sp >= 36 ? cut.slice(0, sp) : cut).replace(/[–—:,.-]+$/, '').trim();
  }
  function parseExtraLines(text, kind) {
    return String(text || '').split(/\n/).map(function(line) {
      line = line.trim();
      if (!line) return null;
      if (kind === 'widget') {
        var q = line.match(/^(?:quote|chart):?\s*\$?([A-Za-z0-9.=^-]{1,12})$/i);
        if (q) return { type: /^chart/i.test(line) ? 'chart' : 'quote', symbol: q[1].toUpperCase(), label: q[1].toUpperCase() };
        if (/^\$[A-Za-z]/.test(line)) return { type: 'quote', symbol: line.replace(/^\$/, '').toUpperCase().slice(0, 12) };
        if (/^note:\s*/i.test(line)) return { type: 'note', text: line.replace(/^note:\s*/i, '').slice(0, 280) };
        if (/^https?:\/\//i.test(line)) return { type: 'embed', url: line };
        var wp = line.split('|');
        if (wp.length >= 2) return { type: 'link', label: wp[0].trim(), url: wp.slice(1).join('|').trim() };
        return { type: 'note', text: line.slice(0, 280) };
      }
      var parts = line.split('|');
      if (parts.length >= 2) return { title: clampArtTitle(parts[0]), url: parts.slice(1).join('|').trim() };
      if (/^https?:\/\//i.test(line)) return { title: line, url: line };
      return { title: clampArtTitle(line), url: '' };
    }).filter(Boolean);
  }
  function extrasToText(list, kind) {
    return (list || []).map(function(it) {
      if (kind === 'widget') {
        if (it.type === 'quote' || it.type === 'chart') return (it.type === 'chart' ? 'chart:' : 'quote:') + (it.symbol || '');
        if (it.type === 'note') return 'note:' + (it.text || '');
        if (it.url && it.label) return it.label + ' | ' + it.url;
        return it.url || it.text || '';
      }
      if (it.title && it.url) return it.title + ' | ' + it.url;
      return it.url || it.title || '';
    }).join('\n');
  }
  function readArtExtras() {
    return {
      sources: parseExtraLines((document.getElementById('art-sources') || {}).value, 'source'),
      resources: parseExtraLines((document.getElementById('art-resources') || {}).value, 'resource'),
      widgets: parseExtraLines((document.getElementById('art-widgets') || {}).value, 'widget')
    };
  }
  function fillArtExtras(extras) {
    extras = extras || { sources: [], resources: [], widgets: [] };
    var s = document.getElementById('art-sources');
    var r = document.getElementById('art-resources');
    var w = document.getElementById('art-widgets');
    if (s) s.value = extrasToText(extras.sources, 'source');
    if (r) r.value = extrasToText(extras.resources, 'resource');
    if (w) w.value = extrasToText(extras.widgets, 'widget');
  }
  function updateTitleCount() {
    var title = document.getElementById('art-title');
    var count = document.getElementById('art-title-count');
    if (!title || !count) return;
    var n = (title.value || '').length;
    count.textContent = n + '/72';
  }
  var ART_FORMATS = [
    { id: 'html', label: 'HTML' },
    { id: 'markdown', label: 'Markdown' },
    { id: 'plaintext', label: 'Texto' },
    { id: 'code', label: 'Código' },
    { id: 'javascript', label: 'JavaScript' },
    { id: 'python', label: 'Python' },
    { id: 'json', label: 'JSON' },
    { id: 'csv', label: 'CSV / tabla' },
    { id: 'svg', label: 'SVG' },
    { id: 'mermaid', label: 'Mermaid' }
  ];
  function artifactKind(art) {
    var l = String((art && art.lang) || '').toLowerCase();
    var map = { html:'html', htm:'html', react:'html', jsx:'html', markdown:'markdown', md:'markdown', plaintext:'plaintext', text:'plaintext', txt:'plaintext', code:'code', javascript:'javascript', js:'javascript', ts:'javascript', typescript:'javascript', python:'python', py:'python', json:'json', csv:'csv', tsv:'csv', svg:'svg', mermaid:'mermaid', mmd:'mermaid' };
    if (map[l]) return map[l];
    var c = String((art && art.content) || '').trim();
    if (/^<svg[\s>]/i.test(c)) return 'svg';
    if (/^<!doctype html/i.test(c) || /^<html[\s>]/i.test(c)) return 'html';
    if (/^(graph|flowchart|sequenceDiagram|classDiagram|erDiagram|pie |gantt|mindmap)\b/m.test(c)) return 'mermaid';
    if (/^[\[{]/.test(c)) {
      try { JSON.parse(c); return 'json'; } catch (e) {}
    }
    return 'markdown';
  }
  function fillArtFormatSelect() {
    var sel = document.getElementById('art-format');
    if (!sel || sel.options.length) return;
    ART_FORMATS.forEach(function(f) {
      var o = document.createElement('option');
      o.value = f.id;
      o.textContent = f.label;
      sel.appendChild(o);
    });
  }
  function readArtifactDraft() {
    if (!currentArtifact) currentArtifact = { title: 'Artifact', content: '', lang: 'markdown' };
    var title = document.getElementById('art-title');
    var editor = document.getElementById('art-editor');
    var sel = document.getElementById('art-format');
    if (title) currentArtifact.title = clampArtTitle(title.value || '');
    currentArtifact.extras = readArtExtras();
    if (editor) currentArtifact.content = editor.value || '';
    if (sel && sel.value) currentArtifact.lang = sel.value;
    return currentArtifact;
  }
  function artPreviewShell(body, extraCss) {
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>html,body{margin:0;padding:0;background:#fff;color:#0f172a;font-family:Inter,ui-sans-serif,system-ui,sans-serif}body{padding:18px 20px;line-height:1.6}' +
      (extraCss || '') + '</style></head><body>' + body + '</body></html>';
  }
  function artCsvTable(text) {
    var rows = String(text || '').trim().split(/\r?\n/).filter(Boolean);
    if (!rows.length) return '<p>CSV vacío</p>';
    var cells = function(line, tag) {
      return line.split(',').map(function(cell) {
        return '<' + tag + '>' + escapeHtml(cell.trim()) + '</' + tag + '>';
      }).join('');
    };
    var html = '<table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr>' + cells(rows[0], 'th') + '</tr></thead><tbody>';
    rows.slice(1).forEach(function(r) { html += '<tr>' + cells(r, 'td') + '</tr>'; });
    return html + '</tbody></table>';
  }
  function artPreviewSrcdoc(kind, content) {
    var raw = content || '';
    if (kind === 'html') return raw;
    if (kind === 'svg') {
      return '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>html,body{margin:0;height:100%;background:#fff;display:flex;align-items:center;justify-content:center}svg{max-width:96%;max-height:96%}</style></head><body>' + raw + '</body></html>';
    }
    if (kind === 'mermaid') {
      return '<!DOCTYPE html><html><head><meta charset="UTF-8"><script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"><\/script></head><body style="background:#080c14;margin:16px"><pre class="mermaid">' +
        String(raw).replace(/</g, '&lt;') + '</pre><script>mermaid.initialize({startOnLoad:true,theme:"dark",securityLevel:"strict"});<\/script></body></html>';
    }
    if (kind === 'markdown') {
      var html = raw;
      try {
        if (window.marked && typeof marked.parse === 'function') html = sanitizeHtml(marked.parse(raw));
        else html = '<pre>' + escapeHtml(raw) + '</pre>';
      } catch (e) { html = '<pre>' + escapeHtml(raw) + '</pre>'; }
      return artPreviewShell(html, 'pre{background:#0f172a;color:#e2e8f0;padding:12px;border-radius:8px;overflow:auto}code{font-family:ui-monospace,monospace}a{color:#0284c7}h1,h2,h3{margin:1.1em 0 .4em}th,td{border:1px solid #e2e8f0;padding:6px 8px}');
    }
    if (kind === 'csv') {
      return artPreviewShell(artCsvTable(raw), 'th,td{border:1px solid #e2e8f0;padding:6px 8px;text-align:left}th{background:#f8fafc}');
    }
    if (kind === 'json') {
      var pretty = raw;
      try { pretty = JSON.stringify(JSON.parse(raw), null, 2); } catch (e) {}
      return '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{margin:0;background:#0c1220;color:#e2e8f0}pre{margin:0;padding:16px;font:13px/1.55 ui-monospace,monospace;white-space:pre-wrap}</style></head><body><pre>' + escapeHtml(pretty) + '</pre></body></html>';
    }
    if (kind === 'plaintext') {
      return artPreviewShell('<p style="white-space:pre-wrap;margin:0">' + escapeHtml(raw) + '</p>');
    }
    return '';
  }
  // Artifact previews load an isolated document from /sandbox/frame (own strict CSP,
  // opaque origin because the iframe sandbox lacks allow-same-origin) and receive
  // their HTML by postMessage. srcdoc would inherit the app's nonce CSP.
  var artFrameSeq = 0;
  function setPreviewFrame(frame, html) {
    if (!frame) return;
    frame._taHtml = typeof html === 'string' ? html : '';
    frame.removeAttribute('srcdoc');
    if (!frame._taHtml) { frame.src = 'about:blank'; return; }
    artFrameSeq += 1;
    frame.src = '/sandbox/frame?n=' + artFrameSeq;
  }
  window.addEventListener('message', function(e) {
    var d = e.data;
    if (!d || d.type !== 'ta-preview-ready') return;
    var frames = document.querySelectorAll('iframe.art-preview, iframe[data-ta-preview]');
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i];
      if (f.contentWindow && e.source === f.contentWindow && typeof f._taHtml === 'string' && f._taHtml) {
        f.contentWindow.postMessage({ type: 'ta-preview', html: f._taHtml }, '*');
      }
    }
  });
  var artView = 'preview';
  var ART_I18N = {
    es: { preview: 'Vista previa', code: 'Código', download: 'Descargar', fullscreen: 'Pantalla completa', exitfs: 'Salir de pantalla completa', copied: 'Copiado', copy: 'Copiar', version: 'Versión', open: 'Abrir artifact', save: 'Guardar', close: 'Cerrar', extras: 'Fuentes, recursos y widgets', sources: 'Fuentes propias (una por línea: Título | https://…)', resources: 'Recursos (una por línea)', titlePh: 'Título corto (máx. 72)', editorPh: 'Escribe aquí el contenido. La IA genera una base; tú la editas.' },
    en: { preview: 'Preview', code: 'Code', download: 'Download', fullscreen: 'Full screen', exitfs: 'Exit full screen', copied: 'Copied', copy: 'Copy', version: 'Version', open: 'Open artifact', save: 'Save', close: 'Close', extras: 'Sources, resources and widgets', sources: 'Your sources (one per line: Title | https://…)', resources: 'Resources (one per line)', titlePh: 'Short title (max. 72)', editorPh: 'Write the content here. The AI drafts a base; you edit it.' },
    'zh-TW': { preview: '預覽', code: '程式碼', download: '下載', fullscreen: '全螢幕', exitfs: '離開全螢幕', copied: '已複製', copy: '複製', version: '版本', open: '開啟 artifact', save: '儲存', close: '關閉', extras: '來源、資源與小工具', sources: '自訂來源（每行一筆：標題 | https://…）', resources: '資源（每行一筆）', titlePh: '短標題（最多 72 字）', editorPh: '在這裡輸入內容。AI 先產生初稿，你再編輯。' },
    zh: { preview: '预览', code: '代码', download: '下载', fullscreen: '全屏', exitfs: '退出全屏', copied: '已复制', copy: '复制', version: '版本', open: '打开 artifact', save: '保存', close: '关闭', extras: '来源、资源与小组件', sources: '自定义来源（每行一条：标题 | https://…）', resources: '资源（每行一条）', titlePh: '短标题（最多 72 字）', editorPh: '在这里输入内容。AI 先生成初稿，你再编辑。' },
    ca: { preview: 'Vista prèvia', code: 'Codi', download: 'Baixa', fullscreen: 'Pantalla completa', exitfs: 'Surt de pantalla completa', copied: 'Copiat', copy: 'Copia', version: 'Versió', open: 'Obre l\'artifact' }
  };
  // 依介面語言挑字典：完整 id（zh-TW）→ 前兩碼（zh）→ 英文（其他語言不再退回西班牙文）
  function uiLangDict(dicts) {
    var l = (window.TA && TA.lang) ? String(TA.lang()) : String(document.documentElement.lang || 'en');
    if (l === 'zh-Hant') l = 'zh-TW';
    return dicts[l] || dicts[l.slice(0, 2)] || dicts.en;
  }
  function artT(k) {
    var d = uiLangDict(ART_I18N);
    return d[k] || ART_I18N.en[k] || k;
  }
  function localizeArtPanel() {
    document.querySelectorAll('[data-art-i18n]').forEach(function(el) { el.textContent = artT(el.getAttribute('data-art-i18n')); });
    document.querySelectorAll('[data-art-i18n-title]').forEach(function(el) {
      var v = artT(el.getAttribute('data-art-i18n-title'));
      el.title = v; el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-art-i18n-ph]').forEach(function(el) { el.placeholder = artT(el.getAttribute('data-art-i18n-ph')); });
    var vs = document.getElementById('art-version');
    if (vs) vs.setAttribute('aria-label', artT('version'));
    var fs = document.getElementById('art-fs-btn');
    var panel = document.getElementById('art-panel');
    if (fs && panel && panel.classList.contains('fs')) { fs.title = artT('exitfs'); fs.setAttribute('aria-label', artT('exitfs')); }
  }
  function artIsLive(kind) {
    return kind === 'html' || kind === 'svg' || kind === 'mermaid' || kind === 'markdown' || kind === 'json' || kind === 'csv' || kind === 'plaintext';
  }
  function setArtView(view) {
    var live = artIsLive(artifactKind(currentArtifact));
    artView = (view === 'code' || !live) ? 'code' : 'preview';
    var split = document.getElementById('art-split');
    if (split) {
      split.classList.toggle('view-code', artView === 'code');
      split.classList.toggle('view-preview', artView === 'preview');
    }
    document.querySelectorAll('.art-view-btn').forEach(function(b) {
      var on = b.getAttribute('data-view') === artView;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      if (b.getAttribute('data-view') === 'preview') b.disabled = !live;
    });
    if (artView === 'preview') {
      if (artPreviewTimer) { clearTimeout(artPreviewTimer); artPreviewTimer = 0; }
      readArtifactDraft();
      refreshArtifactPreview();
    }
  }
  function artPushVersion(art, content) {
    if (!art) return;
    if (!Array.isArray(art.versions)) art.versions = [];
    var last = art.versions[art.versions.length - 1];
    if (last && last.content === content) return;
    art.versions.push({ at: Date.now(), content: content });
    if (art.versions.length > 20) art.versions.shift();
  }
  function renderArtVersions() {
    var sel = document.getElementById('art-version');
    if (!sel) return;
    var vs = (currentArtifact && currentArtifact.versions) || [];
    sel.hidden = vs.length < 2;
    sel.innerHTML = '';
    vs.forEach(function(v, i) {
      var o = document.createElement('option');
      o.value = String(i);
      var d = new Date(v.at);
      o.textContent = 'v' + (i + 1) + ' · ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      sel.appendChild(o);
    });
    var cur = currentArtifact ? currentArtifact.content : '';
    var idx = vs.length - 1;
    for (var i = vs.length - 1; i >= 0; i--) { if (vs[i].content === cur) { idx = i; break; } }
    if (vs.length) sel.value = String(idx);
  }
  var ART_EXT = { html: ['html', 'text/html'], svg: ['svg', 'image/svg+xml'], markdown: ['md', 'text/markdown'], json: ['json', 'application/json'], csv: ['csv', 'text/csv'], mermaid: ['mmd', 'text/plain'], python: ['py', 'text/x-python'], javascript: ['js', 'text/javascript'], plaintext: ['txt', 'text/plain'], code: ['txt', 'text/plain'] };
  function downloadArtifact() {
    readArtifactDraft();
    if (!currentArtifact) return;
    var kind = artifactKind(currentArtifact);
    var ext = ART_EXT[kind] || ['txt', 'text/plain'];
    var name = (slugifyArtifact(currentArtifact.title) || 'artifact') + '.' + ext[0];
    var blob = new Blob([currentArtifact.content || ''], { type: ext[1] + ';charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function() { URL.revokeObjectURL(url); }, 1500);
  }
  function setArtFullscreen(on) {
    var panel = document.getElementById('art-panel');
    var btn = document.getElementById('art-fs-btn');
    if (!panel) return;
    panel.classList.toggle('fs', !!on);
    if (btn) {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var v = artT(on ? 'exitfs' : 'fullscreen');
      btn.title = v; btn.setAttribute('aria-label', v);
    }
  }
  function appendArtifactChip(container, art) {
    if (!container || !art) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'art-chip';
    var kind = artifactKind(art);
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>' +
      '<span class="art-chip-title"></span><span class="art-chip-kind"></span>';
    b.querySelector('.art-chip-title').textContent = art.title || 'Artifact';
    b.querySelector('.art-chip-kind').textContent = kind;
    b.setAttribute('aria-label', artT('open') + ': ' + (art.title || 'Artifact'));
    b.addEventListener('click', function() { openArtifact(art); });
    container.appendChild(b);
  }
  function refreshArtifactPreview() {
    var kind = artifactKind(currentArtifact);
    var live = artIsLive(kind);
    var preview = document.getElementById('art-preview');
    var split = document.getElementById('art-split');
    if (split) split.classList.toggle('no-preview', !live);
    if (!preview) return;
    if (!live) {
      preview.hidden = true;
      setPreviewFrame(preview, '');
      return;
    }
    preview.hidden = false;
    if (artView === 'code') { setPreviewFrame(preview, ''); return; }
    setPreviewFrame(preview, artPreviewSrcdoc(kind, (currentArtifact && currentArtifact.content) || ''));
  }
  function scheduleArtifactPreview() {
    if (artPreviewTimer) clearTimeout(artPreviewTimer);
    artPreviewTimer = setTimeout(function() {
      artPreviewTimer = 0;
      readArtifactDraft();
      refreshArtifactPreview();
    }, 220);
  }
  function requireAccount(action) {
    if (authToken && currentUser && (currentUser.email || currentUser.id)) return true;
    alert('Crea una cuenta o inicia sesión para ' + (action || 'publicar') + '. Las publicaciones van a tu @usuario y no se mezclan con las de otros.');
    if (typeof openSettingsModal === 'function') openSettingsModal('pane-account');
    return false;
  }
  function myHandle() {
    return (currentUser && currentUser.handle) || '';
  }
  function setArtifactDest(dest, persist) {
    artifactDest = dest === 'guide' ? 'guide' : 'artifact';
    if (persist && currentArtifact) currentArtifact.dest = artifactDest;
    document.querySelectorAll('.art-dest-btn').forEach(function(btn) {
      btn.classList.toggle('active', btn.getAttribute('data-dest') === artifactDest);
    });
    var hint = document.getElementById('art-dest-hint');
    var h = myHandle() || 'usuario';
    if (hint) {
      hint.textContent = artifactDest === 'guide'
        ? 'Se publica en Guides: guides.personal-ai.workers.dev/g/slug (URL automática).'
        : 'Se publica en Library: ai.personal-ai.workers.dev/library/slug (URL automática, sin @usuario).';
    }
  }
  function syncArtifactActions() {
    var openBtn = document.getElementById('art-open-btn');
    var unBtn = document.getElementById('art-unpublish-btn');
    var pubBtn = document.getElementById('art-publish-btn');
    var published = !!(currentArtifact && currentArtifact.url);
    if (openBtn) { openBtn.hidden = false; openBtn.disabled = !published; }
    if (unBtn) { unBtn.hidden = false; unBtn.disabled = !published; }
    if (pubBtn) { pubBtn.hidden = false; pubBtn.textContent = published ? 'Actualizar' : 'Publicar'; }
    setArtifactDest((currentArtifact && currentArtifact.dest) || artifactDest, false);
  }
  function openArtifact(art, opts) {
    currentArtifact = art || { title: 'Artifact', content: '', lang: 'markdown', dest: artifactDest };
    if (!currentArtifact.dest) currentArtifact.dest = artifactDest;
    setArtifactDest(currentArtifact.dest, false);
    fillArtFormatSelect();
    var kind = artifactKind(currentArtifact);
    currentArtifact.lang = kind;
    var panel = document.getElementById('art-panel');
    var title = document.getElementById('art-title');
    var editor = document.getElementById('art-editor');
    var sel = document.getElementById('art-format');
    if (title) title.value = clampArtTitle(currentArtifact.title || 'Artifact');
    if (editor) editor.value = currentArtifact.content || '';
    fillArtExtras(currentArtifact.extras);
    updateTitleCount();
    if (sel) sel.value = kind;
    artPushVersion(currentArtifact, currentArtifact.content || '');
    renderArtVersions();
    localizeArtPanel();
    artView = (opts && opts.view) || (artIsLive(kind) ? 'preview' : 'code');
    setArtView(artView);
    syncArtifactActions();
    if (panel) panel.classList.add('open');
    if (opts && opts.focus && editor) {
      editor.focus();
    }
  }
  function closeArtifact() {
    readArtifactDraft();
    var panel = document.getElementById('art-panel');
    var preview = document.getElementById('art-preview');
    if (preview) setPreviewFrame(preview, '');
    setArtFullscreen(false);
    if (panel) panel.classList.remove('open');
  }
  function slugifyArtifact(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48);
  }
  async function publishArtifact() {
    readArtifactDraft();
    if (!currentArtifact) return;
    if (!requireAccount('publicar')) return;
    if (!(currentArtifact.content || '').trim()) {
      alert('Escribe algo en el editor antes de publicar.');
      return;
    }
    var dest = artifactDest === 'guide' ? 'guide' : 'artifact';
    currentArtifact.dest = dest;
    currentArtifact.title = clampArtTitle(currentArtifact.title || '');
    var handle = myHandle() || 'usuario';
    var btn = document.getElementById('art-publish-btn');
    if (btn) { btn.disabled = true; btn.textContent = 'Publicando…'; }
    try {
      var res = await fetch('/api/artifact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + authToken },
        body: JSON.stringify({
          title: currentArtifact.title,
          slug: currentArtifact.slug || '',
          content: currentArtifact.content,
          lang: currentArtifact.lang || 'markdown',
          dest: dest,
          extras: currentArtifact.extras || readArtExtras()
        })
      });
      var data = await res.json().catch(function() { return {}; });
      if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
      currentArtifact.slug = data.slug || slug;
      currentArtifact.url = data.url;
      currentArtifact.dest = data.dest || dest;
      currentArtifact.handle = data.handle || handle;
      if (data.user) {
        currentUser = data.user;
        try { localStorage.setItem('personal_ai_user', JSON.stringify(currentUser)); } catch (e) {}
        updateUserUI();
      }
      syncArtifactActions();
      if (data.url && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(data.url).catch(function() {});
      }
      if (data.url) window.open(data.url, '_blank', 'noopener');
      if (sidebarView === 'artifacts') loadPublishedArtifacts();
    } catch (err) {
      alert(err.message || 'No se pudo publicar');
      if (btn) btn.textContent = 'Publicar';
    } finally {
      if (btn) btn.disabled = false;
      syncArtifactActions();
    }
  }
  async function unpublishArtifact() {
    if (!currentArtifact || !currentArtifact.slug) return;
    if (!requireAccount('despublicar')) return;
    var dest = currentArtifact.dest === 'guide' ? 'guide' : 'artifact';
    if (!window.confirm('¿Despublicar ' + (currentArtifact.url || currentArtifact.slug) + '?')) return;
    var btn = document.getElementById('art-unpublish-btn');
    if (btn) btn.disabled = true;
    try {
      var res = await fetch('/api/artifact/' + encodeURIComponent(currentArtifact.slug) + '?dest=' + dest, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + authToken }
      });
      var data = await res.json().catch(function() { return {}; });
      if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
      currentArtifact.url = '';
      currentArtifact.slug = '';
      syncArtifactActions();
      if (sidebarView === 'artifacts') loadPublishedArtifacts();
    } catch (err) {
      alert(err.message || 'No se pudo despublicar');
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function handleSend() {
    if (isGenerating || shareReadOnly) return;
    var input = document.getElementById('prompt-input');
    if (!input) return;
    var promptText = input.value.trim();
    if (!promptText && !attachedFile) return;
    if (window.TAP && promptText && !TAP.beforeSend(promptText)) return;
    isGenerating = true;
    abortCtl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    setGenerating(true);
    var nl = String.fromCharCode(10);
    var fullPrompt = promptText;
    var pendingImage = null;
    var pendingImageName = '';
    if (attachedFile) {
      if (attachedFile.kind === 'image') {
        pendingImage = attachedFile.dataUrl;
        pendingImageName = attachedFile.name || '';
        fullPrompt = promptText || t('imageAttached');
      } else {
        fullPrompt = '[DOCUMENTO ADJUNTO: ' + attachedFile.name + ']:' + nl + attachedFile.content + nl + nl + (promptText || 'Analiza este documento.');
        addDocument({ title: attachedFile.name, content: attachedFile.content, type: 'upload' });
      }
      removeAttachedFile();
    }
    input.value = '';
    autoResize(input);
    if (!chats[currentChatId] || typeof chats[currentChatId] !== 'object') {
      chats[currentChatId] = { title: promptText.slice(0, 42) || 'Conversación', messages: [], projectId: currentProjectId };
    }
    if (!Array.isArray(chats[currentChatId].messages)) chats[currentChatId].messages = [];
    if (chats[currentChatId].title === 'Nueva conversación' && promptText) chats[currentChatId].title = promptText.slice(0, 42);
    var userLabel = promptText || (pendingImage ? t('imageAttached') : 'Documento adjunto');
    var userMid = newMid(), aiMid = newMid(), userAt = Date.now();
    chats[currentChatId].messages.push({ role: 'user', content: userLabel, at: userAt, image: pendingImage || undefined, mid: userMid });
    saveChats();
    renderSidebar();
    addMessageToDOM('user', userLabel, null, Date.now(), chats[currentChatId].messages.length - 1, null, pendingImage);
    var isImgRequest = isImageMode || /^(genera una imagen|dibuja|crea una imagen|haz una foto|imagen de|generate image)/i.test(promptText);
    var msgDom = addMessageToDOM('ai', '');
    var textContainer = msgDom.textContainer;
    var contentCol = msgDom.contentCol;
    if (textContainer) textContainer.innerHTML = '<span class="pulse-cursor"></span>';
    var fullText = '';
    var sources = [];
    var rememberedFacts = [];
    var toolCalls = [];
    try {
      if (isImgRequest) {
        if (textContainer) textContainer.innerHTML = '<span style="color:var(--purple);font-weight:600;font-size:0.85rem">' + t('genImage') + '</span><span class="pulse-cursor"></span>';
        var imgRes = await fetch('/api/image', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: abortCtl ? abortCtl.signal : undefined, body: JSON.stringify({ prompt: promptText }) });
        var imgData = await imgRes.json();
        if (imgData.ok && imgData.imageUrl) {
          var imgMd = '![' + (promptText.slice(0, 60) || 'Imagen') + '](' + (imgData.proxyUrl || imgData.imageUrl) + ')';
          if (textContainer) textContainer.innerHTML = renderMarkdown(imgMd);
          chats[currentChatId].messages.push({ role: 'ai', content: imgMd, sources: [], at: Date.now() });
          saveChats();
        } else {
          throw new Error(imgData.error || 'Error al generar imagen');
        }
        return;
      }
      var customPrompt = localStorage.getItem('ta_custom_prompt') || '';
      var provider = activeProvider();
      var useServerProvider = serverMode() && !!selectedProviderId;
      if (serverMode() ? (!useServerProvider || !selectedModel || (MODEL_GROUPS.length && !findModel(selectedProviderId, selectedModel))) : !provider) throw new Error(NO_MODEL_MSG);
      // 圖片只送給支援視覺（👁）的模型；伺服器也會再檢查
      if (pendingImage && !currentModelVision()) throw new Error(NO_VISION_MSG);
      var headers = { 'Content-Type': 'application/json' };
      var snippets = [];
      if (localStorage.getItem('ta_use_docs') !== '0' && serverMode() && documents.length) {
        // 伺服器知識庫檢索（中文斷詞 BM25 或二字組，視設定；可再合併語意），只帶最相關的段落
        try {
          var sr = await storeFetch('GET', '/api/documents/search?q=' + encodeURIComponent(String(promptText || '').slice(0, 300)) + (currentProjectId ? '&project_id=' + encodeURIComponent(currentProjectId) : ''));
          snippets = (sr.results || []).map(function(r) { return { title: r.title, content: String(r.content || '').slice(0, 2500) }; });
        } catch(eDocs) { snippets = []; }
      }
      if (localStorage.getItem('ta_use_docs') !== '0' && !snippets.length) {
        snippets = documents.filter(function(d) {
          return !currentProjectId || d.projectId === currentProjectId || !d.projectId;
        }).sort(function(x, y) { return (x.projectId === currentProjectId ? 1 : 0) - (y.projectId === currentProjectId ? 1 : 0); }).slice(-6).map(function(d) { return { title: d.title, content: String(d.content || '').slice(0, 2500) }; });
      }
      var langInstr = t('replyLang');
      var toneInstr = TONES[localStorage.getItem('ta_tone') || 'auto'] || '';
      var tzVal = localStorage.getItem('ta_timezone');
      var resolvedTz = (tzVal && tzVal !== 'auto') ? tzVal : (function() {
        try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Taipei'; } catch(e) { return 'Asia/Taipei'; }
      })();
      var resolvedModel = useServerProvider ? selectedModel : (provider.model || selectedModel);
      var temperature = Number(localStorage.getItem('ta_temperature') || 0.7);
      if (!Number.isFinite(temperature)) temperature = 0.7;
      temperature = Math.min(2, Math.max(0, temperature));
      var payload = {
          prompt: fullPrompt,
          model: resolvedModel,
          temperature: temperature,
          // Agent／角色：伺服器模式送 agent_id，由伺服器從設定載入系統提示與權限；本機模式沿用前端角色文字
          custom_prompt: [projectContext(), (window.TAP && !currentAgentId() ? TAP.roleContext() : ''), langInstr, toneInstr, customPrompt].filter(Boolean).join('\n'),
          knowledge_snippets: snippets,
          search_web: isWebSearch && !pendingImage,
          // 歷史訊息不重送圖片：伺服器會把有圖片的訊息標成「[圖片]」
          chat_history: chats[currentChatId].messages.slice(-8).map(function(m) {
            return m.image ? { role: m.role, content: m.content, image: true } : { role: m.role, content: m.content };
          }),
          length_mode: currentLength,
          locale: (window.TA && TA.lang) ? TA.lang() : 'es',
          timezone: resolvedTz,
          client_time: new Date().toISOString(),
          adapt: adaptEnabled(),
          profile: adaptEnabled() ? loadLocalProfile() : undefined
        };
      serverContextPayload(payload);
      if (useServerProvider) payload.provider_id = selectedProviderId;
      if (currentAgentId()) payload.agent_id = currentAgentId();
      // 伺服器端保存回答：關掉或重新整理頁面，回答仍會寫進對話（以 mid 去重）
      if (serverMode() && localStorage.getItem('ta_ephemeral') !== '1' && !chats[currentChatId].ephemeral && /^[A-Za-z0-9_-]{1,100}$/.test(String(currentChatId))) {
        payload.persist = { conversation_id: String(currentChatId), title: chats[currentChatId].title || '', project_id: chats[currentChatId].projectId || null,
          user: { mid: userMid, content: userLabel, at: userAt, attachments: pendingImage ? [{ type: 'image', name: pendingImageName || 'image.jpg', mime: 'image/jpeg' }] : undefined }, assistant_mid: aiMid };
      }
      else if (provider) payload.provider = { baseUrl: provider.baseUrl, apiKey: provider.apiKey, model: provider.model || selectedModel };
      if (window.TAP) { var tapPreset = TAP.rolePreset(); if (tapPreset) payload.role_preset = tapPreset; }
      // 圖片只放在本輪（OpenAI content parts，由伺服器組裝）；資料庫只存「有圖片」的標記，不存 base64
      if (pendingImage) payload.images = [pendingImage];
      toolRun.policies = null; toolRun.maxRounds = MAX_TOOL_ROUNDS; toolRun.parallel = true;
      var response = await fetch('/api/chat', {
        method: 'POST',
        headers: headers,
        signal: abortCtl ? abortCtl.signal : undefined,
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        var errJson = await response.json().catch(function() { return {}; });
        throw new Error(errJson.message || errJson.error || ('HTTP ' + response.status));
      }
      readToolHeaders(response);
      var reader = response.body.getReader();
      var decoder = new TextDecoder();
      var buffer = '';
      var srcHeader = response.headers.get('x-sources') || '';
      var cutByLength = false; // finish_reason=length：回答被輸出上限截斷
      var streamDone = false; // 收到 [DONE] 或 finish_reason：用來分辨正常結束與半路斷線
      var streamErr = null; // 串流中的供應商錯誤：之前被 try/catch 吞掉，畫面只剩空白回答
      var searchCtx = null; // 首輪網頁搜尋結果（伺服器以 SSE 事件送來），工具回合原樣回傳
      var firstSearchStatus = response.headers.get('x-search-status') || '';
      if (srcHeader) {
        try { sources = JSON.parse(decodeURIComponent(srcHeader)) || []; } catch(eSrc) {}
      }
      while (true) {
        var chunkRes = await reader.read();
        if (chunkRes.done) break;
        buffer += decoder.decode(chunkRes.value, { stream: true });
        var lines = buffer.split(nl);
        buffer = lines.pop() || '';
        for (var i = 0; i < lines.length; i++) {
          var trimmed = lines[i].trim();
          if (!trimmed || !trimmed.startsWith('data:')) continue;
          var dataStr = trimmed.replace(/^data:\s*/, '');
          if (dataStr === '[DONE]') { streamDone = true; continue; }
          var p;
          try { p = JSON.parse(dataStr); } catch(eParse) { continue; } // 非 JSON 的 keep-alive 等，略過
          try {
            if (p.choices && p.choices[0] && p.choices[0].finish_reason) { streamDone = true; if (p.choices[0].finish_reason === 'length') cutByLength = true; }
            if (p.sources) sources = p.sources;
            if (Array.isArray(p.search_context)) searchCtx = p.search_context;
            if (p.profile) saveLocalProfile(p.profile);
            if (p.remembered && p.remembered.length) rememberedFacts = p.remembered;
            var delta = p.content;
            if (!delta && p.choices && p.choices[0]) {
              var choice = p.choices[0];
              delta = (choice.delta && (choice.delta.content || choice.delta.text)) || (choice.message && choice.message.content) || '';
              if (choice.delta && Array.isArray(choice.delta.tool_calls)) mergeToolCallDeltas(toolCalls, choice.delta.tool_calls);
            }
            if (p.error) { streamErr = new Error(typeof p.error === 'string' ? p.error : (p.error.message || '供應商錯誤')); break; }
            if (delta) {
              fullText += delta;
              if (textContainer) {
                textContainer.innerHTML = renderMarkdown(fullText) + '<span class="pulse-cursor"></span>';
                scrollToEnd();
              }
            }
          } catch(eLine) { reportError('streamLine', eLine); }
        }
        if (streamErr) break;
      }
      if (streamErr) {
        // 已經收到部分回答時保留它，錯誤附在後面，不讓整段消失
        if (fullText && chats[currentChatId]) {
          chats[currentChatId].messages.push({ role: 'ai', content: fullText, sources: sources || [], at: Date.now(), mid: aiMid });
          saveChats();
          if (textContainer) textContainer.innerHTML = renderMarkdown(fullText) + '<div style="color:var(--red);font-weight:600;margin-top:8px">' + t('error') + ': ' + escapeHtml(streamErr.message) + '</div>';
          textContainer = null;
        }
        throw streamErr;
      }
      if (!streamDone) {
        reportError('streamTruncated', new Error('stream ended without [DONE] or finish_reason'));
        if (!fullText && !toolCalls.length) throw new Error('連線在回答完成前中斷（可能是伺服器逾時或網路不穩），請重試');
      }
      if (!fullText && !toolCalls.filter(Boolean).length) throw new Error('模型沒有回傳任何內容。可換一個模型，或檢查供應商設定與額度');
      if (textContainer) textContainer.innerHTML = renderMarkdown(fullText) + (!streamDone ? '<div class="msg-time" style="color:var(--red)">連線提早結束，回答可能不完整</div>' : cutByLength ? '<div class="msg-time" style="color:var(--red)">' + LENGTH_CUT_NOTE + '</div>' : '');
      if (toolCalls.length) {
        // 工具：唯讀文件工具直接執行，其餘顯示確認卡；結果送回模型繼續回答（最多 8 回合，用完強制回答）
        if (fullText) { chats[currentChatId].messages.push({ role: 'ai', content: fullText, sources: [], at: Date.now(), mid: aiMid }); saveChats(); }
        var loopOut = await runToolLoop(payload, fullText, toolCalls.filter(Boolean), contentCol, textContainer, searchCtx);
        fullText = loopOut.text; contentCol = loopOut.contentCol; textContainer = loopOut.textContainer; aiMid = loopOut.mid || aiMid;
        if (loopOut.response) response = loopOut.response;
        if (loopOut.sources) sources = mergeSources(sources, loopOut.sources);
      }
      if (rememberedFacts.length && contentCol) {
        var memNote = document.createElement('div');
        memNote.className = 'msg-time';
        memNote.textContent = t('adaptRemembered') + ' ' + rememberedFacts[0];
        contentCol.appendChild(memNote);
      }
      // 只顯示回答裡實際引用到的來源（網址或網域出現在回答中）；模型沒有引用任何一個時不顯示來源框
      if (sources && sources.length) sources = citedSources(sources, fullText);
      if (sources && sources.length > 0 && contentCol) {
        var srcBox = document.createElement('div');
        srcBox.className = 'sources-box';
        srcBox.innerHTML = '<div class="sources-title">' + t('sources') + '</div><div class="sources-list">' +
          sources.map(function(s) { return '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener" class="source-tag">' + escapeHtml(s.title) + '</a>'; }).join('') +
          '</div>';
        contentCol.appendChild(srcBox);
      }
      chats[currentChatId].messages.push({ role: 'ai', content: fullText, sources: sources, at: Date.now(), mid: aiMid });
      saveChats();
      showAppliedContext(contentCol, response);
      if (payload.search_web) showSearchStatus(contentCol, firstSearchStatus);
      if (fullText) suggestMemories(contentCol, chats[currentChatId].messages.slice(), useServerProvider ? selectedProviderId : '', resolvedModel);
      if (window.TAP && fullText && promptText) { try { TAP.recordSent(promptText); } catch (eTap2) {} }
      var art = extractArtifact(fullText);
      if (art) {
        var artPanelEl = document.getElementById('art-panel');
        if (currentArtifact && artPanelEl && artPanelEl.classList.contains('open') && artifactKind(currentArtifact) === artifactKind(art) && currentArtifact.content !== art.content && !currentArtifact.url) {
          readArtifactDraft();
          artPushVersion(currentArtifact, currentArtifact.content || '');
          art.versions = (currentArtifact.versions || []).slice();
        }
        appendArtifactChip(contentCol, art);
        openArtifact(art);
      }
      if (localStorage.getItem('ta_auto_read') === '1' && fullText) {
        var lastSpeak = document.querySelector('.msg-row.ai:last-child .speak-msg-btn');
        speakText(fullText, lastSpeak);
      }
    } catch(err) {
      var aborted = err && (err.name === 'AbortError' || /abort/i.test(err.message || ''));
      if (aborted) {
        if (fullText && chats[currentChatId]) {
          chats[currentChatId].messages.push({ role: 'ai', content: fullText, sources: sources || [], at: Date.now(), mid: aiMid });
          saveChats();
          if (textContainer) textContainer.innerHTML = renderMarkdown(fullText);
        } else if (textContainer) {
          textContainer.innerHTML = '<span style="color:var(--dim)">' + t('stopped') + '</span>';
        }
      } else if (textContainer) {
        textContainer.innerHTML = '<span style="color:var(--red);font-weight:600">' + t('error') + ': ' + escapeHtml(err.message) + '</span>';
      }
    } finally {
      isGenerating = false;
      abortCtl = null;
      setGenerating(false);
      scrollToEnd();
    }
  }

  function setGenerating(on) {
    isGenerating = on;
    var sendBtn = document.getElementById('send-btn');
    if (!sendBtn) return;
    sendBtn.innerHTML = on ? STOP_ICON : SEND_ICON;
    sendBtn.title = on ? t('stopGen') : t('send');
    sendBtn.classList.toggle('stopping', !!on);
    sendBtn.disabled = false;
  }
  function abortGeneration() {
    if (abortCtl) abortCtl.abort();
  }
  var NO_VISION_MSG = '目前模型不支援圖片，請改選有 👁 的模型';
  // 目前模型是否支援影像輸入（模型能力 caps.vision；本機模式交給伺服器判斷）
  function currentModelVision() {
    if (!serverMode() || !MODEL_GROUPS.length) return true;
    var f = findModel(selectedProviderId, selectedModel);
    return !!(f && f.model.caps && f.model.caps.vision);
  }
  // 目前 Agent（伺服器模式且角色清單來自伺服器時才送 agent_id）
  function currentAgentId() {
    try { return serverMode() && window.TAP && TAP.agentId ? (TAP.agentId() || '') : ''; } catch(e) { return ''; }
  }
  function modelCapsHtml(m) {
    var c = m && m.caps;
    if (!c) return '';
    var out = '';
    if (c.vision) out += '<span class="model-cap" title="支援圖片輸入">👁 視覺</span>';
    if (c.tools === false) out += '<span class="model-cap" title="不支援工具呼叫">🛠✕</span>';
    if (c.reasoning === false) out += '<span class="model-cap" title="不送推理參數">🧠✕</span>';
    return out;
  }
  // 已附加圖片但換成不支援視覺的模型：提示使用者
  function paintVisionNotice() {
    var host = document.getElementById('attached-badge');
    var note = document.getElementById('vision-notice');
    var need = !!(attachedFile && attachedFile.kind === 'image' && !currentModelVision());
    if (!need) { if (note) note.remove(); return; }
    if (!note && host && host.parentNode) {
      note = document.createElement('div');
      note.id = 'vision-notice';
      note.className = 'vision-notice';
      note.setAttribute('role', 'alert');
      host.parentNode.insertBefore(note, host.nextSibling);
    }
    if (note) note.textContent = NO_VISION_MSG;
  }
  function currentModelMeta() {
    if (MODEL_GROUPS.length) {
      var f = findModel(selectedProviderId, selectedModel);
      if (f) return { id: f.model.id, name: f.model.name, desc: f.group.provider.name };
    }
    if (serverMode() || !selectedModel) return { id: '', name: '選擇模型', desc: '' };
    for (var i = 0; i < MODELS.length; i++) if (MODELS[i].id === selectedModel) return MODELS[i];
    return { id: selectedModel, name: selectedModel, desc: '' };
  }
  function renderModelPicker() {
    var label = document.getElementById('model-picker-label');
    var menu = document.getElementById('model-menu');
    var meta = currentModelMeta();
    if (label) label.textContent = meta.name;
    if (!menu) return;
    if (MODEL_GROUPS.length) {
      // 依供應商分組：每個環境變數供應商與設定面板供應商各自一組（沒有內建組）
      menu.innerHTML = MODEL_GROUPS.map(function(g) {
        var head = '<div class="model-group-label" role="presentation">' + escapeHtml(g.provider.name) + (g.provider.has_key ? '' : ' · 無 Key') + '</div>';
        if (!g.models.length) return head + '<div class="model-option-desc model-group-empty">尚未設定模型</div>';
        return head + g.models.map(function(m) {
          var active = g.provider.id === selectedProviderId && m.id === selectedModel;
          var desc = m.name !== m.id ? m.id : '';
          return '<button type="button" class="model-option' + (active ? ' active' : '') + '" data-model="' + escapeHtml(g.provider.id + '|' + m.id) + '" role="option">' +
            '<div class="model-option-name">' + escapeHtml(m.name) + modelCapsHtml(m) + '</div>' + (desc ? '<div class="model-option-desc">' + escapeHtml(desc) + '</div>' : '') + '</button>';
        }).join('');
      }).join('');
      return;
    }
    if (!MODELS.length) { menu.innerHTML = '<div class="model-option-desc model-group-empty">' + escapeHtml(NO_MODEL_MSG) + '</div>'; return; }
    menu.innerHTML = MODELS.map(function(m) {
      return '<button type="button" class="model-option' + (m.id === selectedModel ? ' active' : '') + '" data-model="' + escapeHtml(m.id) + '" role="option">' +
        '<div class="model-option-name">' + escapeHtml(m.name) + '</div>' +
        (m.desc ? '<div class="model-option-desc">' + escapeHtml(m.desc) + '</div>' : '') + '</button>';
    }).join('');
  }
  function setModel(id) {
    id = String(id || '');
    var bar = id.indexOf('|');
    if (bar > 0) {
      selectedProviderId = id.slice(0, bar);
      id = id.slice(bar + 1);
      try { localStorage.setItem(PROVIDER_ACTIVE_KEY, selectedProviderId); } catch(e) {}
    }
    selectedModel = id;
    try { localStorage.setItem('ta_model', id); } catch(e) {}
    scheduleSync();
    renderModelPicker();
    try { paintVisionNotice(); } catch(e) {}
    var picker = document.getElementById('model-picker');
    if (picker) picker.classList.remove('open');
    var btn = document.getElementById('model-picker-btn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  function fillDefaultModelSelect() {
    var modelSel = document.getElementById('set-default-model');
    if (!modelSel) return;
    if (MODEL_GROUPS.length) {
      var hasSel = !!findModel(selectedProviderId, selectedModel);
      modelSel.innerHTML = (hasSel ? '' : '<option value="" selected>— 請選擇模型 —</option>') + MODEL_GROUPS.filter(function(g) { return g.models.length; }).map(function(g) {
        return '<optgroup label="' + escapeHtml(g.provider.name) + '">' + g.models.map(function(m) {
          var v = g.provider.id + '|' + m.id;
          var sel = g.provider.id === selectedProviderId && m.id === selectedModel;
          return '<option value="' + escapeHtml(v) + '"' + (sel ? ' selected' : '') + '>' + escapeHtml(m.name) + '</option>';
        }).join('') + '</optgroup>';
      }).join('');
      return;
    }
    if (!MODELS.length) { modelSel.innerHTML = '<option value="">尚未設定供應商</option>'; return; }
    modelSel.innerHTML = MODELS.map(function(m) {
      return '<option value="' + escapeHtml(m.id) + '"' + (m.id === selectedModel ? ' selected' : '') + '>' + escapeHtml(m.name) + '</option>';
    }).join('');
  }
  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var k = el.getAttribute('data-i18n');
      var attr = el.getAttribute('data-i18n-attr');
      if (attr) {
        el.setAttribute(attr, t(k));
        if (attr === 'title') el.setAttribute('aria-label', t(k));
      } else el.textContent = t(k);
    });
    try { if (window.TAP && TAP.localizeRewrite) TAP.localizeRewrite(); } catch (e) {}
    try { localizeDockMenu(); } catch (e) {}
    renderModelPicker();
    var chat = chats[currentChatId];
    if (currentProjectId && (!chat || !chat.messages || !chat.messages.length) && projectChatKey(currentProjectId)) openProjectChat(currentProjectId);
    else if (!chat || !chat.messages || !chat.messages.length) loadChatView();
    renderSidebar();
    updateUserUI();
    fillLangSelect();
  }
  window.TA_applyI18n = applyI18n;
  function fillLangSelect() {
    if (!window.TA || !TA.mountPicker) return;
    TA.mountPicker(document.getElementById('lang-select'));
    TA.mountPicker(document.getElementById('set-lang'));
  }
  function exportChat() {
    var chat = chats[currentChatId];
    if (!chat || !chat.messages || !chat.messages.length) return;
    var md = '# ' + (chat.title || 'Personal AI') + '\n\n';
    chat.messages.forEach(function(m) {
      md += '## ' + (m.role === 'user' ? 'User' : 'Personal AI') + '\n\n' + (m.content || '') + '\n\n';
    });
    var blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (chat.title || 'personal-ai').replace(/[^\w\-]+/g, '_').slice(0, 40) + '.md';
    a.click();
    setTimeout(function() { URL.revokeObjectURL(a.href); }, 1500);
  }
  function commandItems() {
    return [
      { id: 'new', label: t('newChat'), hint: '⌘K', run: startNewChat },
      { id: 'temp', label: t('tempChat'), hint: '⌘⇧N', run: startTempChat },
      { id: 'settings', label: t('settings'), hint: '⌘,', run: function() { openSettingsModal('pane-general'); } },
      { id: 'export', label: t('exportChat'), run: exportChat },
      { id: 'search', label: t('searchPh'), run: function() { if (isDesktop()) setSidebarCollapsed(false); else toggleSidebar(true); showHistorySearch(true); } }
    ];
  }
  function renderCommandPalette(q) {
    var list = document.getElementById('cmd-list');
    if (!list) return;
    q = (q || '').trim().toLowerCase();
    var items = commandItems().filter(function(c) { return !q || (c.label || '').toLowerCase().indexOf(q) !== -1; });
    list.innerHTML = '';
    items.forEach(function(c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cmd-item' + (i === 0 ? ' active' : '');
      b.innerHTML = '<span>' + escapeHtml(c.label) + '</span>' + (c.hint ? '<kbd>' + escapeHtml(c.hint) + '</kbd>' : '');
      b.onclick = function() { closeCommandPalette(); c.run(); };
      list.appendChild(b);
    });
  }
  function openCommandPalette() {
    var ov = document.getElementById('cmd-overlay');
    var inp = document.getElementById('cmd-input');
    if (!ov) return;
    ov.classList.add('open');
    renderCommandPalette('');
    if (inp) { inp.value = ''; inp.focus(); }
  }
  function closeCommandPalette() {
    var ov = document.getElementById('cmd-overlay');
    if (ov) ov.classList.remove('open');
  }
  function regenerateLast() {
    if (isGenerating) return;
    var chat = chats[currentChatId];
    if (!chat || !chat.messages || chat.messages.length < 2) return;
    var last = chat.messages[chat.messages.length - 1];
    if (last.role === 'ai' || last.role === 'assistant') chat.messages.pop();
    var userMsg = chat.messages[chat.messages.length - 1];
    if (!userMsg || userMsg.role !== 'user') return;
    chat.messages.pop();
    saveChats();
    var inp = document.getElementById('prompt-input');
    if (inp) inp.value = userMsg.content || '';
    handleSend();
  }
  function editUserAt(index) {
    if (isGenerating || shareReadOnly) return;
    var chat = chats[currentChatId];
    if (!chat || !chat.messages || !chat.messages[index] || chat.messages[index].role !== 'user') return;
    var text = chat.messages[index].content || '';
    chat.messages = chat.messages.slice(0, index);
    saveChats();
    loadChatView();
    var inp = document.getElementById('prompt-input');
    if (inp) {
      inp.value = text;
      autoResize(inp);
      inp.focus();
    }
  }
  function setFeedback(index, value) {
    var chat = chats[currentChatId];
    if (!chat || !chat.messages || !chat.messages[index]) return;
    chat.messages[index].feedback = chat.messages[index].feedback === value ? '' : value;
    saveChats();
    loadChatView();
  }
  function autoResize(el) {
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = (el.value.trim() ? Math.min(el.scrollHeight, 180) : 44) + 'px';
  }
  function setLengthMode(mode) {
    currentLength = mode;
    try { localStorage.setItem('ta_len_mode', mode); } catch(e) {}
    ['corto', 'normal', 'extendido'].forEach(function(m) {
      var btn = document.getElementById('len-btn-' + m);
      if (btn) { if (m === mode) btn.classList.add('active'); else btn.classList.remove('active'); }
    });
  }
  var DPM_I18N = {
    es: { more: 'Más opciones', attach: 'Adjuntar archivo', web: 'Buscar en la web', image: 'Crear imagen', providers: 'Conectores' },
    en: { more: 'More options', attach: 'Attach a file', web: 'Search the web', image: 'Create an image', providers: 'Providers' },
    ca: { more: 'Més opcions', attach: 'Adjunta un fitxer', web: 'Cerca al web', image: 'Crea una imatge', providers: 'Providers' },
    'zh-TW': { more: '更多選項', attach: '附加檔案', web: '搜尋網路', image: '產生圖片', providers: '供應商' },
    zh: { more: '更多选项', attach: '附加文件', web: '搜索网络', image: '生成图片', providers: '供应商' }
  };
  function localizeDockMenu() {
    var d = uiLangDict(DPM_I18N);
    document.querySelectorAll('.dpm-item').forEach(function(it) {
      var lab = it.querySelector('.dpm-label');
      if (lab) lab.textContent = d[it.getAttribute('data-dpm')] || lab.textContent;
    });
    var b = document.getElementById('dock-plus-btn');
    if (b) { b.title = d.more; b.setAttribute('aria-label', d.more); }
  }
  function syncDockMenu() {
    var w = document.querySelector('.dpm-item[data-dpm="web"]');
    var im = document.querySelector('.dpm-item[data-dpm="image"]');
    if (w) w.setAttribute('aria-checked', isWebSearch ? 'true' : 'false');
    if (im) im.setAttribute('aria-checked', isImageMode ? 'true' : 'false');
    var dc = document.querySelector('.dock-controls');
    if (dc) dc.classList.toggle('has-mode', !!(isWebSearch || isImageMode));
  }
  function setDockMenu(open) {
    var m = document.getElementById('dock-plus-menu');
    var b = document.getElementById('dock-plus-btn');
    if (!m || !b) return;
    m.hidden = !open;
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { syncDockMenu(); var f = m.querySelector('.dpm-item'); if (f) f.focus(); }
  }
  function initDockMenu() {
    var b = document.getElementById('dock-plus-btn');
    var m = document.getElementById('dock-plus-menu');
    if (!b || !m) return;
    localizeDockMenu();
    b.addEventListener('click', function(e) { e.stopPropagation(); setDockMenu(m.hidden); });
    m.addEventListener('click', function(e) {
      var it = e.target.closest('.dpm-item');
      if (!it) return;
      var k = it.getAttribute('data-dpm');
      setDockMenu(false);
      var map = { attach: 'attach-file-btn', web: 'web-search-pill', image: 'image-gen-pill', providers: 'quick-providers-pill' };
      var tgt = document.getElementById(map[k]);
      if (tgt) tgt.click();
      syncDockMenu();
      if (k !== 'attach' && k !== 'providers') b.focus();
    });
    m.addEventListener('keydown', function(e) {
      var items = Array.prototype.slice.call(m.querySelectorAll('.dpm-item'));
      var i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setDockMenu(false); b.focus(); }
      else if (e.key === 'Tab') { setDockMenu(false); }
    });
    document.addEventListener('click', function(e) { if (!m.hidden && !e.target.closest('#dock-plus')) setDockMenu(false); });
    ['web-search-pill', 'image-gen-pill'].forEach(function(id) {
      var p = document.getElementById(id);
      if (p) p.addEventListener('click', function() { setTimeout(syncDockMenu, 0); });
    });
  }
  function toggleWebSearch() {
    isWebSearch = !isWebSearch;
    var btn = document.getElementById('web-search-pill');
    if (btn) { if (isWebSearch) btn.classList.add('active'); else btn.classList.remove('active'); }
  }
  function toggleImageMode() {
    isImageMode = !isImageMode;
    var btn = document.getElementById('image-gen-pill');
    var inp = document.getElementById('prompt-input');
    if (btn) {
      if (isImageMode) { btn.classList.add('active-purple'); if (inp) inp.placeholder = 'Describe la imagen…'; }
      else { btn.classList.remove('active-purple'); if (inp) inp.placeholder = 'Pregunta lo que quieras…'; }
    }
  }
  function toggleSidebar(open) {
    var sb = document.getElementById('sidebar');
    var ov = document.getElementById('sidebar-overlay');
    var closeBtn = document.getElementById('sidebar-close-btn');
    if (!sb) return;
    if (open) { sb.classList.add('open'); if (ov) ov.classList.add('active'); if (closeBtn) closeBtn.style.display = 'flex'; }
    else { sb.classList.remove('open'); if (ov) ov.classList.remove('active'); if (closeBtn) closeBtn.style.display = 'none'; }
  }

  function dayBucket(ts) {
    var d = new Date(Number(ts));
    var now = new Date();
    var start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (d.getTime() >= start) return t('today');
    if (d.getTime() >= start - 86400000) return t('yesterday');
    if (d.getTime() >= start - 6 * 86400000) return t('week');
    return t('older');
  }

  // sidebarView 現在代表「主畫面開著哪個完整頁面」：'chats' = 沒有開頁面（顯示聊天）。
  // 側邊欄永遠顯示最近專案捷徑＋依日期分組的聊天記錄；專案／文件／Prompts 在主畫面開。
  var MAIN_PAGES = ['projects', 'docs', 'prompts', 'artifacts'];
  function setSidebarView(view) {
    if (MAIN_PAGES.indexOf(view) >= 0) openMainPage(view);
    else closeMainPage();
  }
  function pageTitle(view) {
    var nb = document.getElementById('tab-' + view);
    var lbl = nb && nb.querySelector('span');
    return (lbl && lbl.textContent) || (view === 'prompts' ? 'Prompts' : t(view));
  }
  function openMainPage(view) {
    sidebarView = view;
    var main = document.querySelector('.ta-main');
    var page = document.getElementById('main-page');
    MAIN_PAGES.forEach(function(v) {
      var el = document.getElementById('tab-' + v);
      if (el) { el.classList.toggle('active', v === view); if (v === view) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current'); }
    });
    if (main) main.classList.add('page-open');
    if (page) page.hidden = false;
    var ttl = document.getElementById('main-page-title');
    if (ttl) ttl.textContent = pageTitle(view);
    var q = document.getElementById('main-page-search');
    if (q) q.value = '';
    if (window.innerWidth <= 860) toggleSidebar(false);
    if (view === 'artifacts') loadPublishedArtifacts();
    else renderSidebar();
  }
  // noRender：呼叫端稍後自己會 renderSidebar（例如切換聊天）
  function closeMainPage(noRender) {
    var wasOpen = sidebarView !== 'chats';
    sidebarView = 'chats';
    var main = document.querySelector('.ta-main');
    var page = document.getElementById('main-page');
    if (main) main.classList.remove('page-open');
    if (page) page.hidden = true;
    MAIN_PAGES.forEach(function(v) {
      var el = document.getElementById('tab-' + v);
      if (el) { el.classList.remove('active'); el.removeAttribute('aria-current'); }
    });
    if (!noRender) renderSidebar();
    if (wasOpen) { var pi = document.getElementById('prompt-input'); if (pi && window.innerWidth > 860) pi.focus(); }
  }
  function renderMainPage() {
    var list = document.getElementById('main-page-list');
    if (!list || sidebarView === 'chats') return;
    var q = document.getElementById('main-page-search');
    var filterText = ((q && q.value) || '').trim().toLowerCase();
    list.innerHTML = '';
    if (sidebarView === 'projects') return renderProjectsList(list, filterText);
    if (sidebarView === 'docs') return renderDocsList(list, filterText);
    if (sidebarView === 'artifacts') return renderArtifactsList(list, filterText);
    if (sidebarView === 'prompts') { if (window.TAP) TAP.renderSidebar(list, filterText); }
  }
  window.TA_PAGE_RERENDER = function(view) { if (sidebarView === view) renderMainPage(); };

  function renderSidebar(filterText) {
    filterText = (filterText || (document.getElementById('history-search') && document.getElementById('history-search').value) || '').trim().toLowerCase();
    var list = document.getElementById('history-list');
    if (list) {
      list.innerHTML = '';
      renderHistoryList(list, filterText);
    }
    renderMainPage();
  }

  // 側邊欄上方的最近專案捷徑（最多 5 個，依最近對話時間），完整清單在「專案」頁面
  var RECENT_PROJECTS = 5;
  function renderRecentProjects(list) {
    if (!Array.isArray(projects) || !projects.length) return;
    var last = {};
    Object.keys(chats).forEach(function(k) {
      var c = chats[k];
      if (c && c.projectId) last[c.projectId] = Math.max(last[c.projectId] || 0, Number((c.updatedAt || c.updated)) || Number(k) || 0);
    });
    var recent = projects.filter(Boolean).slice().sort(function(a, b) { return (last[b.id] || 0) - (last[a.id] || 0); }).slice(0, RECENT_PROJECTS);
    var h = document.createElement('div');
    h.className = 'history-section-title sb-section-head';
    h.innerHTML = '<span>' + escapeHtml(t('projects')) + '</span>' +
      (projects.length > RECENT_PROJECTS ? '<button type="button" class="sb-section-link" id="recent-projects-all">' + escapeHtml(t('seeAll')) + '</button>' : '');
    list.appendChild(h);
    var all = h.querySelector('#recent-projects-all');
    if (all) all.onclick = function() { openMainPage('projects'); };
    recent.forEach(function(p) {
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'history-item proj-shortcut' + (p.id === currentProjectId ? ' active' : '');
      item.setAttribute('data-proj-shortcut', p.id);
      item.title = p.name || '';
      item.innerHTML = PROJ_ICON + '<span class="history-title">' + escapeHtml(p.name || '—') + '</span>';
      item.onclick = function() { switchProject(p.id); if (window.innerWidth <= 860) toggleSidebar(false); };
      list.appendChild(item);
    });
  }

  // ---- 側邊欄：桌面版收合與拖曳調整寬度（存在 localStorage）----
  var SB_MIN = 220, SB_MAX = 480;
  function isDesktop() { return window.innerWidth > 860; }
  function setSidebarCollapsed(on) {
    document.documentElement.classList.toggle('sb-collapsed', !!on);
    try { if (on) localStorage.setItem('ta_sb_collapsed', '1'); else localStorage.removeItem('ta_sb_collapsed'); } catch(e) {}
  }
  function setSidebarWidth(px, save) {
    var w = Math.max(SB_MIN, Math.min(SB_MAX, Math.round(px)));
    document.documentElement.style.setProperty('--sb', w + 'px');
    if (save) { try { localStorage.setItem('ta_sb_width', String(w)); } catch(e) {} }
    return w;
  }
  function resetSidebarWidth() {
    document.documentElement.style.removeProperty('--sb');
    try { localStorage.removeItem('ta_sb_width'); } catch(e) {}
  }
  function showHistorySearch(focus) {
    var box = document.getElementById('history-search-box');
    var btn = document.getElementById('history-search-btn');
    if (box) box.hidden = false;
    if (btn) btn.setAttribute('aria-expanded', 'true');
    var inp = document.getElementById('history-search');
    if (focus && inp) inp.focus();
  }
  function hideHistorySearch() {
    var box = document.getElementById('history-search-box');
    var btn = document.getElementById('history-search-btn');
    var inp = document.getElementById('history-search');
    if (inp && inp.value) { inp.value = ''; renderSidebar(''); }
    if (box) box.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  var sidebarLayoutReady = false;
  function initSidebarLayout() {
    if (sidebarLayoutReady) return; // 初始化可能被呼叫兩次（DOMContentLoaded＋load），避免重複掛事件
    sidebarLayoutReady = true;
    try {
      if (localStorage.getItem('ta_sb_collapsed') === '1') document.documentElement.classList.add('sb-collapsed');
      var sw = Number(localStorage.getItem('ta_sb_width'));
      if (sw) setSidebarWidth(sw, false);
    } catch(e) {}
    var collapseBtn = document.getElementById('sidebar-collapse-btn');
    if (collapseBtn) collapseBtn.addEventListener('click', function() {
      if (isDesktop()) setSidebarCollapsed(true); else toggleSidebar(false);
    });
    var searchBtn = document.getElementById('history-search-btn');
    if (searchBtn) searchBtn.addEventListener('click', function() {
      var box = document.getElementById('history-search-box');
      if (box && !box.hidden) hideHistorySearch(); else showHistorySearch(true);
    });
    var hs = document.getElementById('history-search');
    if (hs) hs.addEventListener('keydown', function(e) { if (e.key === 'Escape') { e.preventDefault(); hideHistorySearch(); } });
    document.querySelectorAll('.sb-nav-btn').forEach(function(b) {
      b.addEventListener('click', function() {
        var v = b.getAttribute('data-page');
        if (sidebarView === v) closeMainPage(); else openMainPage(v);
      });
    });
    var pq = document.getElementById('main-page-search');
    if (pq) pq.addEventListener('input', renderMainPage);
    var pc = document.getElementById('main-page-close');
    if (pc) pc.addEventListener('click', function() { closeMainPage(); });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && sidebarView !== 'chats' && !document.querySelector('dialog[open], .modal.open, .tap-dialog[open]')) closeMainPage();
    });
    var rz = document.getElementById('sb-resizer');
    var sb = document.getElementById('sidebar');
    if (rz && sb) {
      var dragging = false;
      rz.addEventListener('pointerdown', function(e) {
        if (!isDesktop()) return;
        dragging = true;
        try { rz.setPointerCapture(e.pointerId); } catch(err) {}
        document.documentElement.classList.add('sb-resizing');
        e.preventDefault();
      });
      rz.addEventListener('pointermove', function(e) {
        if (!dragging) return;
        setSidebarWidth(e.clientX - sb.getBoundingClientRect().left, false);
      });
      var end = function(e) {
        if (!dragging) return;
        dragging = false;
        document.documentElement.classList.remove('sb-resizing');
        setSidebarWidth(sb.getBoundingClientRect().width, true);
      };
      rz.addEventListener('pointerup', end);
      rz.addEventListener('pointercancel', end);
      rz.addEventListener('dblclick', resetSidebarWidth);
      rz.addEventListener('keydown', function(e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        setSidebarWidth(sb.getBoundingClientRect().width + (e.key === 'ArrowRight' ? 16 : -16), true);
      });
    }
  }

  async function loadPublishedArtifacts() {
    if (!authToken) {
      publishedArtifacts = [];
      renderSidebar();
      return;
    }
    try {
      var res = await fetch('/api/artifact', { headers: { 'Authorization': 'Bearer ' + authToken } });
      var data = await res.json().catch(function() { return {}; });
      publishedArtifacts = Array.isArray(data.artifacts) ? data.artifacts : [];
      if (data.handle && currentUser) {
        currentUser.handle = data.handle;
        try { localStorage.setItem('personal_ai_user', JSON.stringify(currentUser)); } catch (e2) {}
        updateUserUI();
      }
    } catch (e) {
      publishedArtifacts = [];
    }
    renderSidebar();
  }

  async function openPublishedArtifact(slug, dest) {
    if (!authToken || !slug) return;
    try {
      var res = await fetch('/api/artifact/' + encodeURIComponent(slug) + '?dest=' + encodeURIComponent(dest || 'artifact'), {
        headers: { 'Authorization': 'Bearer ' + authToken }
      });
      var data = await res.json().catch(function() { return {}; });
      if (!res.ok || !data.artifact) throw new Error(data.error || 'No se pudo abrir');
      var rec = data.artifact;
      openArtifact({
        title: rec.title,
        content: rec.content,
        lang: rec.lang || 'markdown',
        slug: rec.slug,
        url: rec.url,
        dest: rec.dest || 'artifact',
        handle: rec.handle || '',
        extras: rec.extras || { sources: [], resources: [], widgets: [] }
      }, { focus: true });
    } catch (err) {
      alert(err.message || 'No se pudo abrir el artifact');
    }
  }

  function renderArtifactsList(list, filterText) {
    var neu = document.createElement('button');
    neu.type = 'button';
    neu.className = 'new-chat-btn';
    neu.style.margin = '4px 4px 6px';
    neu.innerHTML = '<span>+ Nuevo artifact</span>';
    neu.addEventListener('click', function() {
      openArtifact({ title: 'Artifact', content: '', lang: 'markdown' }, { focus: true });
    });
    list.appendChild(neu);
    var head = document.createElement('a');
    head.href = '/artifact';
    head.target = '_blank';
    head.rel = 'noopener';
    head.className = 'new-chat-btn ghost';
    head.style.margin = '0 4px 10px';
    head.style.textDecoration = 'none';
    head.innerHTML = '<span>Ver página pública</span>';
    list.appendChild(head);
    if (!authToken) {
      var need = document.createElement('div');
      need.className = 'empty-side';
      need.textContent = 'Crea una cuenta o inicia sesión. Solo verás lo tuyo, firmado con @usuario.';
      list.appendChild(need);
      return;
    }
    var filtered = publishedArtifacts.filter(function(a) {
      if (!filterText) return true;
      return (a.title || '').toLowerCase().includes(filterText) || (a.slug || '').toLowerCase().includes(filterText);
    });
    if (!filtered.length) {
      var emptyA = document.createElement('div');
      emptyA.className = 'empty-side';
      emptyA.textContent = 'Aún no has publicado artifacts.';
      list.appendChild(emptyA);
      return;
    }
    filtered.forEach(function(a) {
      var item = document.createElement('div');
      item.className = 'doc-item art-row';
      var top = document.createElement('div');
      var title = document.createElement('span');
      title.className = 'doc-title';
      title.textContent = a.title || a.slug;
      top.appendChild(title);
      item.appendChild(top);
      var slugEl = document.createElement('div');
      slugEl.className = 'art-row-slug';
      var destLabel = a.dest === 'guide' ? 'Guides' : 'Library';
      slugEl.innerHTML = '<span class="art-row-dest">' + destLabel + '</span> · ' +
        escapeHtml((a.handle ? '@' + a.handle + '/' : '') + a.slug);
      item.appendChild(slugEl);
      var actions = document.createElement('div');
      actions.className = 'art-row-actions';
      var openPub = document.createElement('button');
      openPub.type = 'button';
      openPub.className = 'topbar-action-btn';
      openPub.textContent = 'Abrir';
      openPub.addEventListener('click', function(e) {
        e.stopPropagation();
        window.open(a.url || (a.dest === 'guide'
          ? ('https://guides.personal-ai.workers.dev/u/@' + (a.handle || '') + '/' + a.slug)
          : ('/library/' + a.slug)), '_blank', 'noopener');
      });
      var preview = document.createElement('button');
      preview.type = 'button';
      preview.className = 'topbar-action-btn';
      preview.textContent = 'Ver';
      preview.addEventListener('click', function(e) {
        e.stopPropagation();
        openPublishedArtifact(a.slug, a.dest);
      });
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'topbar-action-btn';
      del.textContent = 'Despublicar';
      del.addEventListener('click', function(e) {
        e.stopPropagation();
        currentArtifact = { title: a.title, slug: a.slug, url: a.url, content: '', lang: a.lang, dest: a.dest || 'artifact', handle: a.handle };
        unpublishArtifact().then(function() { loadPublishedArtifacts(); });
      });
      actions.appendChild(preview);
      actions.appendChild(openPub);
      actions.appendChild(del);
      item.appendChild(actions);
      item.addEventListener('click', function() { openPublishedArtifact(a.slug, a.dest); });
      list.appendChild(item);
    });
  }

  function renderHistoryList(list, filterText) {
    var keys = Object.keys(chats).sort(function(a, b) {
      var pa = chats[a] && chats[a].pinned ? 1 : 0;
      var pb = chats[b] && chats[b].pinned ? 1 : 0;
      if (pa !== pb) return pb - pa;
      return Number(b) - Number(a);
    });
    keys = keys.filter(function(k) {
      var c = chats[k];
      if (!c) return false;
      if (currentProjectId && c.projectId !== currentProjectId) return false;
      if (!!c.archived !== showArchived) return false;
      if (filterText && !(c.title || '').toLowerCase().includes(filterText)) return false;
      return true;
    });
    var archCount = Object.keys(chats).filter(function(k) { return chats[k] && chats[k].archived; }).length;
    if (archCount || showArchived) {
      var archBar = document.createElement('div');
      archBar.className = 'hist-bar';
      archBar.innerHTML = '<button type="button" class="hist-bar-btn" id="toggle-archived">' +
        (showArchived ? '← ' + t('chats') : t('archived') + (archCount ? ' (' + archCount + ')' : '')) + '</button>';
      list.appendChild(archBar);
    }
    if (currentProjectId) {
      var proj = projects.find(function(p) { return p.id === currentProjectId; });
      var bar = document.createElement('div');
      bar.className = 'proj-bar';
      bar.innerHTML = PROJ_ICON + '<span class="proj-bar-name">' + escapeHtml((proj && proj.name) || '—') + '</span>' +
        '<button type="button" class="hist-bar-btn" id="clear-project-filter">' + escapeHtml(pt('exit')) + '</button>';
      list.appendChild(bar);
    }
    if (!currentProjectId && !showArchived && !filterText) renderRecentProjects(list);
    if (!keys.length) {
      var emptyH = document.createElement('div');
      emptyH.className = 'empty-side';
      emptyH.textContent = t('noChats');
      list.appendChild(emptyH);
      return;
    }
    var lastBucket = '';
    keys.forEach(function(k) {
      var bucket = dayBucket(k);
      if (bucket !== lastBucket) {
        var h = document.createElement('div');
        h.className = 'history-section-title';
        h.textContent = bucket;
        list.appendChild(h);
        lastBucket = bucket;
      }
      var item = document.createElement('div');
      item.className = 'history-item' + (k === currentChatId ? ' active' : '');
      item.innerHTML = '<span class="history-title">' + (chats[k].pinned ? '• ' : '') + escapeHtml(chats[k].title || t('chats')) + '</span>' +
        '<button class="history-del-btn" data-arch-id="' + k + '" title="' + (chats[k].archived ? t('unarchive') : t('archive')) + '">▭</button>' +
        '<button class="history-del-btn" data-pin-id="' + k + '" title="' + t('pin') + '">*</button>' +
        '<button class="history-del-btn" data-del-id="' + k + '" title="✕">✕</button>';
      item.onclick = function(e) {
        if (e.target.getAttribute('data-arch-id')) {
          chats[k].archived = !chats[k].archived;
          saveChats();
          renderSidebar();
          return;
        }
        if (e.target.getAttribute('data-pin-id')) {
          chats[k].pinned = !chats[k].pinned;
          saveChats();
          renderSidebar();
          return;
        }
        if (e.target.classList.contains('history-del-btn')) {
          var delId = e.target.getAttribute('data-del-id') || k;
          if (localStorage.getItem('ta_confirm_del') !== '0' && !confirm(t('confirmDeleteOne'))) return;
          delete chats[delId];
          saveChats();
          if (delId === currentChatId) startNewChat();
          else renderSidebar();
          return;
        }
        if (chats[k].projectId && projectById(chats[k].projectId) && chats[k].projectId !== currentProjectId) {
          switchProject(chats[k].projectId);
          if (window.innerWidth <= 860) toggleSidebar(false);
          return;
        }
        closeMainPage(true);
        currentChatId = k;
        loadChatView();
        renderSidebar();
        updateTempBadge();
        if (window.innerWidth <= 860) toggleSidebar(false);
      };
      list.appendChild(item);
    });
  }

  var PROJ_ICON = '<svg class="proj-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v6.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z"/></svg>';
  var PROJ_EDIT_ICON = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
  var PROJ_DEL_ICON = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
  var PROJ_I18N = {
    es: { emptyTitle: 'Aún no hay proyectos', newProject: 'Nuevo proyecto', editProject: 'Editar proyecto', name: 'Nombre', namePh: 'Ej.: Lanzamiento de la web', desc: 'Descripción', descPh: '¿De qué trata este proyecto?', instr: 'Instrucciones', instrPh: 'Cómo debe responder el asistente en este proyecto: contexto, tono, formato…', role: 'Rol por defecto', files: 'Archivos', filesHint: 'Texto, Markdown, CSV, JSON o código · máx. 200 KB por archivo. Se usan como contexto en los chats del proyecto.', addFiles: 'Añadir archivos', noFiles: 'Sin archivos todavía', remove: 'Quitar', cancel: 'Cancelar', save: 'Guardar', create: 'Crear proyecto', del: 'Eliminar', delTitle: '¿Eliminar el proyecto?', delBody: 'Se eliminarán «{n}» y sus archivos. Las conversaciones se conservan, sin proyecto.', edit: 'Editar', exit: 'Salir', label: 'Proyecto', chatsN: '{n} chats', chat1: '1 chat', filesN: '{n} archivos', file1: '1 archivo', empty: 'Agrupa chats, instrucciones y archivos por tema.', nameReq: 'Ponle un nombre al proyecto.', tooBig: '{f}: demasiado grande (máx. 200 KB)', notText: '{f}: formato no compatible', created: 'Proyecto creado', saved: 'Proyecto guardado', deleted: 'Proyecto eliminado', switched: 'Proyecto activo: {n}', left: 'Sin proyecto activo', ctxHead: 'Contexto del proyecto «{n}»', instrHead: 'Instrucciones del proyecto' },
    en: { emptyTitle: 'No projects yet', newProject: 'New project', editProject: 'Edit project', name: 'Name', namePh: 'e.g. Website launch', desc: 'Description', descPh: 'What is this project about?', instr: 'Instructions', instrPh: 'How the assistant should answer in this project: context, tone, format…', role: 'Default role', files: 'Files', filesHint: 'Text, Markdown, CSV, JSON or code · max 200 KB per file. Used as context in this project’s chats.', addFiles: 'Add files', noFiles: 'No files yet', remove: 'Remove', cancel: 'Cancel', save: 'Save', create: 'Create project', del: 'Delete', delTitle: 'Delete project?', delBody: '“{n}” and its files will be deleted. Conversations are kept, without a project.', edit: 'Edit', exit: 'Exit', label: 'Project', chatsN: '{n} chats', chat1: '1 chat', filesN: '{n} files', file1: '1 file', empty: 'Group chats, instructions and files by topic.', nameReq: 'Give the project a name.', tooBig: '{f}: too large (max 200 KB)', notText: '{f}: unsupported format', created: 'Project created', saved: 'Project saved', deleted: 'Project deleted', switched: 'Active project: {n}', left: 'No active project', ctxHead: 'Context for project “{n}”', instrHead: 'Project instructions' },
    ca: { emptyTitle: 'Encara no hi ha projectes', newProject: 'Nou projecte', editProject: 'Edita el projecte', name: 'Nom', namePh: 'P. ex.: Llançament del web', desc: 'Descripció', descPh: 'De què tracta aquest projecte?', instr: 'Instruccions', instrPh: 'Com ha de respondre l’assistent en aquest projecte: context, to, format…', role: 'Rol per defecte', files: 'Fitxers', filesHint: 'Text, Markdown, CSV, JSON o codi · màx. 200 KB per fitxer. S’usen com a context als xats del projecte.', addFiles: 'Afegeix fitxers', noFiles: 'Encara no hi ha fitxers', remove: 'Treu', cancel: 'Cancel·la', save: 'Desa', create: 'Crea el projecte', del: 'Elimina', delTitle: 'Vols eliminar el projecte?', delBody: 'S’eliminaran «{n}» i els seus fitxers. Les converses es conserven, sense projecte.', edit: 'Edita', exit: 'Surt', label: 'Projecte', chatsN: '{n} xats', chat1: '1 xat', filesN: '{n} fitxers', file1: '1 fitxer', empty: 'Agrupa xats, instruccions i fitxers per tema.', nameReq: 'Posa un nom al projecte.', tooBig: '{f}: massa gran (màx. 200 KB)', notText: '{f}: format no compatible', created: 'Projecte creat', saved: 'Projecte desat', deleted: 'Projecte eliminat', switched: 'Projecte actiu: {n}', left: 'Cap projecte actiu', ctxHead: 'Context del projecte «{n}»', instrHead: 'Instruccions del projecte' },
    'zh-TW': { emptyTitle: '還沒有專案', newProject: '新專案', editProject: '編輯專案', name: '名稱', namePh: '例：網站上線', desc: '說明', descPh: '這個專案在做什麼？', instr: '指示', instrPh: '助理在這個專案中應如何回答：背景、語氣、格式…', role: '預設角色', files: '檔案', filesHint: '文字、Markdown、CSV、JSON 或程式碼・每個檔案最多 200 KB，會作為本專案對話的背景資料。', addFiles: '新增檔案', noFiles: '還沒有檔案', remove: '移除', cancel: '取消', save: '儲存', create: '建立專案', del: '刪除', delTitle: '要刪除專案嗎？', delBody: '「{n}」和它的檔案會被刪除。對話會保留，但不再屬於任何專案。', edit: '編輯', exit: '離開', label: '專案', chatsN: '{n} 個對話', chat1: '1 個對話', filesN: '{n} 個檔案', file1: '1 個檔案', empty: '依主題整理對話、指示與檔案。', nameReq: '請替專案取個名字。', tooBig: '{f}：檔案太大（最多 200 KB）', notText: '{f}：不支援的格式', created: '專案已建立', saved: '專案已儲存', deleted: '專案已刪除', switched: '目前專案：{n}', left: '未選擇專案', ctxHead: '專案「{n}」的背景資料', instrHead: '專案指示' },
    zh: { emptyTitle: '还没有项目', newProject: '新项目', editProject: '编辑项目', name: '名称', namePh: '例：网站上线', desc: '说明', descPh: '这个项目是做什么的？', instr: '指示', instrPh: '助手在这个项目中应如何回答：背景、语气、格式…', role: '默认角色', files: '文件', filesHint: '文本、Markdown、CSV、JSON 或代码・每个文件最多 200 KB，会作为本项目对话的背景资料。', addFiles: '添加文件', noFiles: '还没有文件', remove: '移除', cancel: '取消', save: '保存', create: '创建项目', del: '删除', delTitle: '要删除项目吗？', delBody: '「{n}」及其文件将被删除。对话会保留，但不再属于任何项目。', edit: '编辑', exit: '退出', label: '项目', chatsN: '{n} 个对话', chat1: '1 个对话', filesN: '{n} 个文件', file1: '1 个文件', empty: '按主题整理对话、指示与文件。', nameReq: '请给项目起个名字。', tooBig: '{f}：文件太大（最多 200 KB）', notText: '{f}：不支持的格式', created: '项目已创建', saved: '项目已保存', deleted: '项目已删除', switched: '当前项目：{n}', left: '未选择项目', ctxHead: '项目「{n}」的背景资料', instrHead: '项目指示' }
  };
  function pt(k) {
    var d = uiLangDict(PROJ_I18N);
    return d[k] != null ? d[k] : PROJ_I18N.en[k];
  }
  function projectById(id) { if (!id) return null; for (var i = 0; i < projects.length; i++) if (projects[i] && projects[i].id === id) return projects[i]; return null; }
  function projectDocs(id) { return documents.filter(function(d) { return d.projectId === id; }); }
  function projCount(n, one, many) { return n === 1 ? pt(one) : pt(many).replace('{n}', n); }
  function projAnnounce(msg) { try { if (window.TAP && TAP._ && TAP._.announce) TAP._.announce(msg); } catch(eA) {} }
  function projectContext() {
    var p = projectById(currentProjectId);
    if (!p) return '';
    var parts = [pt('ctxHead').replace('{n}', p.name), '目前專案（資料夾）id：' + p.id + '。使用者說「這個專案／這個資料夾」時，文件工具的 project_id 用這個 id；新文件預設存進這裡。'];
    if (p.description) parts.push(String(p.description).slice(0, 300));
    if (p.instructions) parts.push(pt('instrHead') + ':\n' + String(p.instructions).slice(0, 4000));
    return parts.join('\n');
  }
  function projectHeroHtml() {
    var p = projectById(currentProjectId);
    if (!p) return '';
    return '<div class="proj-hero">' + PROJ_ICON + '<span class="proj-hero-label">' + escapeHtml(pt('label')) + '</span>' +
      '<strong class="proj-hero-name">' + escapeHtml(p.name) + '</strong>' +
      '<button type="button" class="hist-bar-btn" id="proj-hero-edit">' + escapeHtml(pt('edit')) + '</button>' +
      '<button type="button" class="hist-bar-btn" id="proj-hero-exit">' + escapeHtml(pt('exit')) + '</button></div>';
  }
  // 一個專案＝一個對話：回傳該專案唯一的對話 key。
  // 舊資料若同一專案有多個對話，依建立順序把訊息併進最早那個（其他的刪除，伺服器端軟刪除），不遺失任何訊息。
  function projectChatKey(pid) {
    if (!pid) return null;
    var keys = Object.keys(chats).filter(function(k) {
      var c = chats[k];
      return c && !c.ephemeral && !c.readOnly && c.projectId === pid;
    }).sort(function(a, b) { return (Number(a) || 0) - (Number(b) || 0); });
    if (!keys.length) return null;
    var main = keys[0];
    if (keys.length > 1) {
      var merged = [], seenMid = {};
      keys.forEach(function(k) {
        (chats[k].messages || []).forEach(function(m) {
          if (!m) return;
          if (m.mid) { if (seenMid[m.mid]) return; seenMid[m.mid] = 1; }
          merged.push(m);
        });
      });
      chats[main].messages = merged;
      chats[main].archived = false;
      keys.slice(1).forEach(function(k) { delete chats[k]; });
      saveChats();
    }
    var proj = projectById(pid);
    if (proj && chats[main].title !== proj.name) { chats[main].title = proj.name; saveChats(); }
    return main;
  }
  // 進入專案：直接載入這個專案的完整對話歷史（沒有就準備一個空白的專案對話，第一則訊息送出時才建立）
  function openProjectChat(pid) {
    var key = projectChatKey(pid);
    var cur = chats[currentChatId];
    if (key) currentChatId = key;
    else if (!cur || (cur.messages && cur.messages.length) || cur.projectId !== pid) currentChatId = Date.now().toString();
    loadChatView();
    renderSidebar();
    updateTempBadge();
  }
  function switchProject(id) {
    var p = projectById(id);
    currentProjectId = p ? p.id : null;
    try { if (currentProjectId) localStorage.setItem('ta_project_active', currentProjectId); else localStorage.removeItem('ta_project_active'); } catch(eS) {}
    if (p && p.role && window.TAP && TAP._ && TAP._.setRole) { try { TAP._.setRole(p.role); } catch(eR) {} }
    closeMainPage(true);
    if (p) openProjectChat(p.id);
    else {
      // 離開專案：回到一般的新對話
      var cur = chats[currentChatId];
      if (cur && cur.projectId) currentChatId = Date.now().toString();
      loadChatView();
      renderSidebar();
    }
    projAnnounce(p ? pt('switched').replace('{n}', p.name) : pt('left'));
  }

  function renderProjectsList(list, filterText) {
    var head = document.createElement('button');
    head.type = 'button';
    head.className = 'new-chat-btn proj-new-btn';
    head.id = 'new-project-btn';
    head.innerHTML = '<span class="nc-main"><svg class="nc-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>' + escapeHtml(pt('newProject')) + '</span></span>';
    head.onclick = function() { openProjectModal(null); };
    list.appendChild(head);
    var filtered = projects.filter(function(p) {
      if (!p) return false;
      if (!filterText) return true;
      return ((p.name || '') + ' ' + (p.description || '')).toLowerCase().includes(filterText);
    });
    if (!filtered.length) {
      var emptyP = document.createElement('div');
      emptyP.className = 'empty-side proj-empty';
      emptyP.innerHTML = '<strong>' + escapeHtml(pt('emptyTitle')) + '</strong><span>' + escapeHtml(pt('empty')) + '</span>';
      list.appendChild(emptyP);
      return;
    }
    var wrap = document.createElement('div');
    wrap.className = 'proj-cards';
    wrap.setAttribute('role', 'list');
    filtered.forEach(function(p) {
      var nChats = Object.keys(chats).filter(function(k) { return chats[k] && chats[k].projectId === p.id; }).length;
      var nFiles = projectDocs(p.id).length;
      var active = currentProjectId === p.id;
      var card = document.createElement('div');
      card.className = 'proj-card' + (active ? ' active' : '');
      card.setAttribute('role', 'listitem');
      card.setAttribute('data-proj', p.id);
      var main = document.createElement('button');
      main.type = 'button';
      main.className = 'proj-card-main';
      if (active) main.setAttribute('aria-current', 'true');
      main.innerHTML = '<span class="proj-card-ico">' + PROJ_ICON + '</span><span class="proj-card-body">' +
        '<span class="proj-card-name">' + escapeHtml(p.name) + '</span>' +
        (p.description ? '<span class="proj-card-desc">' + escapeHtml(p.description) + '</span>' : '') +
        '<span class="proj-card-meta">' + escapeHtml(projCount(nChats, 'chat1', 'chatsN') + ' · ' + projCount(nFiles, 'file1', 'filesN')) + '</span></span>';
      main.onclick = function() { switchProject(p.id); if (window.innerWidth <= 860) toggleSidebar(false); };
      var acts = document.createElement('div');
      acts.className = 'proj-card-acts';
      var eb = document.createElement('button');
      eb.type = 'button'; eb.className = 'proj-act'; eb.setAttribute('data-proj-edit', p.id);
      eb.setAttribute('aria-label', pt('edit') + ': ' + p.name); eb.title = pt('edit');
      eb.innerHTML = PROJ_EDIT_ICON;
      eb.onclick = function(e) { e.stopPropagation(); openProjectModal(p); };
      var db = document.createElement('button');
      db.type = 'button'; db.className = 'proj-act'; db.setAttribute('data-proj-del', p.id);
      db.setAttribute('aria-label', pt('del') + ': ' + p.name); db.title = pt('del');
      db.innerHTML = PROJ_DEL_ICON;
      db.onclick = function(e) { e.stopPropagation(); confirmDeleteProject(p); };
      acts.appendChild(eb); acts.appendChild(db);
      card.appendChild(main); card.appendChild(acts);
      wrap.appendChild(card);
    });
    list.appendChild(wrap);
  }

  function deleteProject(id) {
    projects = projects.filter(function(x) { return x && x.id !== id; });
    Object.keys(chats).forEach(function(k) { if (chats[k] && chats[k].projectId === id) chats[k].projectId = null; });
    documents = documents.filter(function(d) { return d.projectId !== id; });
    if (currentProjectId === id) { currentProjectId = null; try { localStorage.removeItem('ta_project_active'); } catch(eD) {} }
    saveProjects(); saveChats(); saveDocuments();
    renderSidebar();
    var c = chats[currentChatId];
    if (!c || !c.messages || !c.messages.length) loadChatView();
    var nb = document.getElementById('new-project-btn'); if (nb && sidebarView === 'projects') nb.focus();
    projAnnounce(pt('deleted'));
  }

  function confirmDeleteProject(p) {
    if (!(window.TAP && TAP._ && TAP._.dialog)) { if (window.confirm(pt('delTitle'))) deleteProject(p.id); return; }
    var U = TAP._;
    var d;
    var cancel = U.btn(pt('cancel'), '', function() { d.close(); });
    var del = U.btn(pt('del'), 'primary danger', function() { d.close('ok'); deleteProject(p.id); });
    del.id = 'proj-del-confirm';
    d = U.dialog({
      title: pt('delTitle'),
      body: U.el('p', { class: 'proj-del-body', text: pt('delBody').replace('{n}', p.name) }),
      buttons: [cancel, del],
      initialFocus: cancel,
      returnFocus: document.getElementById('tab-projects') || undefined
    });
    d.card.classList.add('proj-dialog-sm');
  }

  var PROJ_TEXT_EXT = /\.(txt|md|markdown|csv|tsv|json|html?|css|js|mjs|ts|tsx|jsx|py|rb|go|rs|java|c|cpp|h|sh|xml|ya?ml|toml|ini|sql|log)$/i;
  function openProjectModal(p) {
    if (!(window.TAP && TAP._ && TAP._.dialog)) {
      var nm = prompt(t('projName'));
      if (!nm || !nm.trim()) return;
      var np = { id: 'p_' + Date.now(), name: nm.trim().slice(0, 60), description: '', instructions: '', role: '', created: Date.now() };
      projects.unshift(np); saveProjects(); switchProject(np.id);
      return;
    }
    var U = TAP._;
    var editing = !!p;
    var name = U.el('input', { class: 'form-input', type: 'text', maxlength: '60', placeholder: pt('namePh'), autocomplete: 'off', id: 'proj-f-name', required: true });
    var desc = U.el('textarea', { class: 'form-textarea proj-desc', rows: '2', maxlength: '300', placeholder: pt('descPh'), id: 'proj-f-desc' });
    var instr = U.el('textarea', { class: 'form-textarea', rows: '5', maxlength: '4000', placeholder: pt('instrPh'), id: 'proj-f-instr' });
    var role = U.el('select', { class: 'form-input proj-role', id: 'proj-f-role' });
    var roleList = [];
    try { roleList = (U.roles() || []).filter(function(r) { return r.id !== 'custom'; }); } catch(eRl) {}
    roleList.forEach(function(r) { role.appendChild(U.el('option', { value: r.id === 'none' ? '' : r.id, text: r.name })); });
    if (editing) { name.value = p.name || ''; desc.value = p.description || ''; instr.value = p.instructions || ''; role.value = p.role || ''; }
    var err = U.el('p', { class: 'proj-err', role: 'alert', id: 'proj-f-err' });
    var keep = editing ? projectDocs(p.id).map(function(d) { return { id: d.id, title: d.title, size: String(d.content || '').length }; }) : [];
    var removed = {};
    var added = [];
    var fileList = U.el('ul', { class: 'proj-files', id: 'proj-f-files' });
    function paintFiles() {
      fileList.innerHTML = '';
      var items = keep.filter(function(f) { return !removed[f.id]; }).concat(added);
      if (!items.length) { fileList.appendChild(U.el('li', { class: 'proj-file-empty', text: pt('noFiles') })); return; }
      items.forEach(function(f) {
        var kb = Math.max(1, Math.round((f.size || 0) / 1024)) + ' KB';
        var x = U.el('button', { type: 'button', class: 'proj-file-x', 'aria-label': pt('remove') + ': ' + f.title, title: pt('remove'), text: '✕', onclick: function() {
          if (f.id) removed[f.id] = true; else added = added.filter(function(a) { return a !== f; });
          paintFiles();
        } });
        fileList.appendChild(U.el('li', { class: 'proj-file' }, [U.el('span', { class: 'proj-file-name', text: f.title }), U.el('span', { class: 'proj-file-size', text: kb }), x]));
      });
    }
    paintFiles();
    var picker = U.el('input', { type: 'file', multiple: true, class: 'proj-file-input', id: 'proj-f-input', tabindex: '-1', 'aria-hidden': 'true',
      accept: (serverFilesEnabled ? '.pdf,.docx,' : '') + '.txt,.md,.markdown,.csv,.tsv,.json,.html,.htm,.css,.js,.mjs,.ts,.tsx,.jsx,.py,.rb,.go,.rs,.java,.c,.cpp,.h,.sh,.xml,.yaml,.yml,.toml,.ini,.sql,.log,text/*' });
    picker.addEventListener('change', function() {
      var fs = Array.prototype.slice.call(picker.files || []);
      var msgs = [];
      if (serverFilesEnabled) {
        // 伺服器模式：先暫存 File，按「儲存」後直傳物件儲存並抽文字
        fs.forEach(function(f) {
          if (f.size > serverMaxUploadMb * 1048576) { msgs.push(f.name + ' 超過 ' + serverMaxUploadMb + ' MB'); return; }
          added.push({ title: f.name.slice(0, 120), size: f.size, file: f });
        });
        picker.value = ''; err.textContent = msgs.join(' · '); paintFiles();
        return;
      }
      var jobs = fs.map(function(f) {
        if (f.size > 200 * 1024) { msgs.push(pt('tooBig').replace('{f}', f.name)); return Promise.resolve(); }
        if (!(PROJ_TEXT_EXT.test(f.name) || /^text\//.test(f.type || ''))) { msgs.push(pt('notText').replace('{f}', f.name)); return Promise.resolve(); }
        return f.text().then(function(txt) {
          if (txt.indexOf('\u0000') !== -1) { msgs.push(pt('notText').replace('{f}', f.name)); return; }
          added.push({ title: f.name.slice(0, 120), content: txt.slice(0, 20000), size: Math.min(txt.length, 20000), lang: (f.name.split('.').pop() || '').toLowerCase() });
        }).catch(function() { msgs.push(pt('notText').replace('{f}', f.name)); });
      });
      Promise.all(jobs).then(function() { picker.value = ''; err.textContent = msgs.join(' · '); paintFiles(); });
    });
    var addBtn = U.el('button', { type: 'button', class: 'settings-foot-btn proj-add-files', id: 'proj-f-add', text: '+ ' + pt('addFiles'), onclick: function() { picker.click(); } });
    var filesGroup = U.el('div', { class: 'form-group proj-files-group' }, [
      U.el('span', { class: 'form-label', id: 'proj-f-files-l', text: pt('files') }),
      U.el('p', { class: 'proj-hint', text: pt('filesHint') }),
      fileList, addBtn, picker
    ]);
    fileList.setAttribute('aria-labelledby', 'proj-f-files-l');
    var rowTop = U.el('div', { class: 'proj-row' }, [U.field(pt('name'), name), roleList.length ? U.field(pt('role'), role) : null]);
    var body = U.el('div', { class: 'proj-form' }, [rowTop, U.field(pt('desc'), desc), U.field(pt('instr'), instr), filesGroup, err]);
    var d;
    function save() {
      var n = name.value.trim();
      if (!n) { err.textContent = pt('nameReq'); name.setAttribute('aria-invalid', 'true'); name.focus(); return; }
      var obj = editing ? p : { id: 'p_' + Date.now() + Math.random().toString(36).slice(2, 6), created: Date.now() };
      obj.name = n.slice(0, 60);
      obj.description = desc.value.trim().slice(0, 300);
      obj.instructions = instr.value.trim().slice(0, 4000);
      obj.role = role.value || '';
      obj.updated = Date.now();
      if (!editing) projects.unshift(obj);
      var rawFiles = added.filter(function(a) { return a.file; }).map(function(a) { return a.file; });
      added = added.filter(function(a) { return !a.file; });
      documents.forEach(function(x) { if (removed[x.id] && x.fileId && serverFilesEnabled) deleteServerFile(x.fileId, true); });
      documents = documents.filter(function(x) { return !removed[x.id] || (x.fileId && serverFilesEnabled); });
      added.forEach(function(f, i) {
        documents.push({ id: 'doc_' + Date.now() + '_' + i, title: f.title, content: f.content, type: 'file', lang: f.lang, created: Date.now(), projectId: obj.id });
      });
      while (!serverMode() && documents.length > 40) {
        var idx = documents.findIndex(function(x) { return !x.projectId; });
        documents.splice(idx === -1 ? 0 : idx, 1);
      }
      saveProjects(); saveDocuments();
      if (rawFiles.length) {
        // 專案要先存在伺服器（檔案的 project_id 才有效），再上傳
        projAnnounce('上傳 ' + rawFiles.length + ' 個檔案中…');
        pushSync().then(function() {
          return uploadFilesToServer(rawFiles, obj.id, function(msg) { projAnnounce(msg); });
        });
      }
      d.close('ok');
      if (!editing) { switchProject(obj.id); if (window.innerWidth <= 860) toggleSidebar(false); }
      else {
        if (currentProjectId === obj.id && obj.role && window.TAP && TAP._ && TAP._.setRole) { try { TAP._.setRole(obj.role); } catch(eR2) {} }
        renderSidebar();
        var cc = chats[currentChatId];
        if (!cc || !cc.messages || !cc.messages.length) loadChatView();
      }
      projAnnounce(editing ? pt('saved') : pt('created'));
    }
    var saveBtn = U.btn(editing ? pt('save') : pt('create'), 'primary', save);
    saveBtn.id = 'proj-f-save';
    var buttons = [U.btn(pt('cancel'), 'proj-cancel', function() { d.close(); }), saveBtn];
    if (editing) {
      var delBtn = U.btn(pt('del'), 'proj-del-link', function() { d.close('del'); confirmDeleteProject(p); });
      buttons.unshift(delBtn);
    }
    name.addEventListener('keydown', function(e) { if (e.key === 'Enter') { e.preventDefault(); save(); } });
    d = U.dialog({ title: editing ? pt('editProject') : pt('newProject'), body: body, buttons: buttons, initialFocus: name, wide: false });
    d.card.classList.add('proj-dialog');
    d.card.id = 'proj-dialog';
  }

  // 文件依專案分組：專案即資料夾；沒有專案（或專案已不存在）的放「未分類」
  function docFolders(docs) {
    var groups = [], byKey = {};
    projects.forEach(function(p) {
      if (!p || !p.id) return;
      var g = { key: p.id, projectId: p.id, name: p.name || '未命名專案', docs: [] };
      byKey[p.id] = g; groups.push(g);
    });
    var none = { key: '__none', projectId: null, name: '未分類', docs: [] };
    docs.forEach(function(d) { (d.projectId && byKey[d.projectId] ? byKey[d.projectId] : none).docs.push(d); });
    groups.push(none);
    return groups;
  }
  function docFolderState() {
    try { var v = JSON.parse(localStorage.getItem('ta_doc_folders') || '{}'); return v && typeof v === 'object' ? v : {}; } catch(e) { return {}; }
  }
  function setDocFolderOpen(key, open) {
    var st = docFolderState(); st[key] = !!open;
    try { localStorage.setItem('ta_doc_folders', JSON.stringify(st)); } catch(e) {}
  }
  function renderDocsList(list, filterText) {
    var head = document.createElement('button');
    head.type = 'button';
    head.className = 'new-chat-btn';
    head.style.margin = '4px 4px 10px';
    head.innerHTML = '<span>+ ' + t('addDoc') + '</span>';
    head.onclick = function() { openKnowledgeModal(); };
    list.appendChild(head);
    var filtered = documents.filter(function(d) {
      if (currentProjectId && d.projectId && d.projectId !== currentProjectId) return false;
      if (filterText && !(d.title || '').toLowerCase().includes(filterText)) return false;
      return true;
    });
    var folders = docFolders(filtered).filter(function(g) {
      if (currentProjectId && g.projectId && g.projectId !== currentProjectId) return false;
      // 搜尋時只顯示有符合文件的資料夾；未分類沒有文件時也不顯示
      if (filterText || !g.projectId) return g.docs.length > 0;
      return true;
    });
    if (!filtered.length && !folders.length) {
      var emptyD = document.createElement('div');
      emptyD.className = 'empty-side';
      emptyD.textContent = t('noDocs');
      list.appendChild(emptyD);
      return;
    }
    var st = docFolderState();
    folders.forEach(function(g) {
      var open = filterText ? true : (st[g.key] !== undefined ? !!st[g.key] : (g.projectId ? g.projectId === currentProjectId : true));
      var box = document.createElement('div');
      box.className = 'doc-folder' + (open ? ' open' : '');
      box.setAttribute('data-folder', g.key);
      var row = document.createElement('div');
      row.className = 'doc-folder-row';
      var hb = document.createElement('button');
      hb.type = 'button';
      hb.className = 'doc-folder-head';
      hb.setAttribute('aria-expanded', open ? 'true' : 'false');
      hb.innerHTML = '<span class="doc-folder-caret" aria-hidden="true">▸</span>' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>' +
        '<span class="doc-folder-name">' + escapeHtml(g.name) + '</span><span class="doc-folder-count">' + g.docs.length + '</span>';
      hb.onclick = function() {
        var now = !box.classList.contains('open');
        box.classList.toggle('open', now);
        hb.setAttribute('aria-expanded', now ? 'true' : 'false');
        setDocFolderOpen(g.key, now);
      };
      var add = document.createElement('button');
      add.type = 'button';
      add.className = 'doc-folder-add';
      add.setAttribute('data-folder-add', g.key);
      add.title = '在「' + g.name + '」新增文件';
      add.setAttribute('aria-label', add.title);
      add.textContent = '+';
      add.onclick = function(e) { e.stopPropagation(); openKnowledgeModal(g.projectId || ''); };
      row.appendChild(hb); row.appendChild(add);
      var body = document.createElement('div');
      body.className = 'doc-folder-body';
      if (!g.docs.length) {
        var em = document.createElement('div');
        em.className = 'doc-folder-empty';
        em.textContent = '（沒有文件）';
        body.appendChild(em);
      }
      g.docs.slice().reverse().forEach(function(d) {
        var item = document.createElement('div');
        item.className = 'doc-item';
        item.setAttribute('data-doc', d.id);
        item.innerHTML = '<span class="doc-title">' + (d.fileId ? '<span class="doc-file-tag">檔案</span>' : '') + escapeHtml(d.title || 'Documento') + '</span>' +
          '<button class="mini-x" data-del-doc="' + escapeHtml(d.id) + '">✕</button>';
        item.onclick = function(e) {
          if (e.target.getAttribute('data-del-doc')) {
            if (d.fileId && serverFilesEnabled) { deleteServerFile(d.fileId); return; }
            documents = documents.filter(function(x) { return x.id !== d.id; });
            saveDocuments();
            renderSidebar();
            return;
          }
          openArtifact({ title: d.title, content: d.content, lang: d.lang || 'text' }, { focus: true });
        };
        body.appendChild(item);
      });
      box.appendChild(row); box.appendChild(body);
      list.appendChild(box);
    });
  }

  function createProject() { openProjectModal(null); }

  function addDocument(doc) {
    documents.push({
      id: 'doc_' + Date.now(),
      title: doc.title || 'Documento',
      content: String(doc.content || '').slice(0, serverMode() ? 200000 : 20000),
      type: doc.type || 'note',
      lang: doc.lang || '',
      created: Date.now(),
      projectId: doc.projectId !== undefined ? (doc.projectId || null) : currentProjectId
    });
    while (!serverMode() && documents.length > 40) {
      var evict = documents.findIndex(function(x) { return !x.projectId; });
      documents.splice(evict === -1 ? 0 : evict, 1);
    }
    saveDocuments();
  }

  function scrollToEnd() {
    var s = document.getElementById('chat-scroll');
    if (s) s.scrollTop = s.scrollHeight;
  }

  function paintAttachedBadge(file) {
    var nameEl = document.getElementById('attached-name');
    var kindEl = document.getElementById('attached-kind');
    var thumb = document.getElementById('attached-thumb');
    var badge = document.getElementById('attached-badge');
    if (nameEl) nameEl.textContent = file.name;
    if (kindEl) kindEl.textContent = file.kind === 'image' ? t('image') : t('attached');
    if (thumb) {
      if (file.kind === 'image' && file.dataUrl) {
        thumb.src = file.dataUrl;
        thumb.hidden = false;
      } else {
        thumb.removeAttribute('src');
        thumb.hidden = true;
      }
    }
    if (badge) badge.classList.add('active');
  }
  function compressImageFile(file, maxDim, quality) {
    return new Promise(function(resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function() {
        var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        var w = Math.max(1, Math.round(img.width * scale));
        var h = Math.max(1, Math.round(img.height * scale));
        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = function() {
        URL.revokeObjectURL(url);
        reject(new Error('image'));
      };
      img.src = url;
    });
  }
  function attachDroppedFile(f) {
    if (!f) return;
    if (/^image\//.test(f.type)) {
      if (f.size > 8 * 1024 * 1024) return alert(t('maxImage'));
      // 只有支援視覺（👁）的模型能附加圖片
      if (!currentModelVision()) { showComposerNotice(NO_VISION_MSG); return; }
      compressImageFile(f, 1568, 0.85).then(function(dataUrl) {
        attachedFile = { name: f.name, kind: 'image', dataUrl: dataUrl, mime: 'image/jpeg' };
        paintAttachedBadge(attachedFile);
      }).catch(function() { alert(t('error')); });
      return;
    }
    if (f.size > 250000) return alert('Tamaño máximo: 250 KB.');
    var reader = new FileReader();
    reader.onload = function(ev) {
      attachedFile = { name: f.name, kind: 'text', content: ev.target.result };
      paintAttachedBadge(attachedFile);
    };
    reader.readAsText(f);
  }
  function handleFileUpload(e) {
    var f = e.target.files[0];
    attachDroppedFile(f);
  }
  function showComposerNotice(text) {
    var host = document.getElementById('attached-badge') || document.getElementById('prompt-input');
    var note = document.getElementById('vision-notice');
    if (!note && host && host.parentNode) {
      note = document.createElement('div');
      note.id = 'vision-notice';
      note.className = 'vision-notice';
      note.setAttribute('role', 'alert');
      host.parentNode.insertBefore(note, host.nextSibling);
    }
    if (note) {
      note.textContent = text;
      clearTimeout(note._t);
      note._t = setTimeout(function() { if (note.parentNode && !(attachedFile && attachedFile.kind === 'image' && !currentModelVision())) note.remove(); }, 6000);
    }
  }
  function removeAttachedFile() {
    var vn = document.getElementById('vision-notice'); if (vn) vn.remove();
    attachedFile = null;
    var badge = document.getElementById('attached-badge');
    if (badge) badge.classList.remove('active');
    var thumb = document.getElementById('attached-thumb');
    if (thumb) { thumb.hidden = true; thumb.removeAttribute('src'); }
    var up = document.getElementById('file-uploader');
    if (up) up.value = '';
  }

  var speechRec = null;
  var mediaRec = null;
  var mediaChunks = [];
  var mediaStream = null;
  function stopMicVisual() {
    var btn = document.getElementById('mic-btn');
    if (btn) btn.classList.remove('recording');
  }
  function appendTranscript(text) {
    if (!text) return;
    var inp = document.getElementById('prompt-input');
    if (!inp) return;
    inp.value = (inp.value ? inp.value.replace(/\s+$/, '') + ' ' : '') + text;
    autoResize(inp);
  }
  async function transcribeBlob(blob) {
    var headers = {};
    if (authToken) headers['Authorization'] = 'Bearer ' + authToken;
    var fd = new FormData();
    fd.append('file', blob, 'voice.webm');
    var lang = (window.TA && TA.lang) ? TA.lang() : 'es';
    var res = await fetch('/api/transcribe?lang=' + encodeURIComponent(lang), { method: 'POST', headers: headers, body: fd });
    var data = await res.json().catch(function() { return {}; });
    if (!res.ok) throw new Error(data.error || t('error'));
    return data.text || '';
  }
  function toggleSpeech() {
    var btn = document.getElementById('mic-btn');
    if (speechRec || mediaRec) {
      if (speechRec) { try { speechRec.stop(); } catch (e) {} speechRec = null; }
      if (mediaRec && mediaRec.state !== 'inactive') { try { mediaRec.stop(); } catch (e) {} }
      return;
    }
    stopSpeaking();
    var liveText = '';
    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      speechRec = new SpeechRec();
      speechRec.lang = uiLangBcp47();
      speechRec.interimResults = true;
      speechRec.continuous = true;
      speechRec.onstart = function() { if (btn) btn.classList.add('recording'); };
      speechRec.onresult = function(ev) {
        var out = '';
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          if (ev.results[i].isFinal) out += ev.results[i][0].transcript;
        }
        if (out) { liveText += (liveText ? ' ' : '') + out; appendTranscript(out); }
      };
      speechRec.onerror = function() {};
      try { speechRec.start(); } catch (e) { speechRec = null; }
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (!speechRec) alert(t('voiceUnsupported'));
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function(stream) {
      mediaStream = stream;
      mediaChunks = [];
      var mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
      mediaRec = new MediaRecorder(stream);
      mediaRec.ondataavailable = function(ev) { if (ev.data && ev.data.size) mediaChunks.push(ev.data); };
      mediaRec.onstart = function() { if (btn) btn.classList.add('recording'); };
      mediaRec.onstop = function() {
        stopMicVisual();
        if (mediaStream) mediaStream.getTracks().forEach(function(tr) { tr.stop(); });
        mediaStream = null;
        mediaRec = null;
        if (speechRec) { try { speechRec.stop(); } catch (e2) {} speechRec = null; }
        if (liveText.trim()) return;
        if (!mediaChunks.length) return;
        var blob = new Blob(mediaChunks, { type: mime });
        mediaChunks = [];
        var inp = document.getElementById('prompt-input');
        if (inp) inp.placeholder = t('transcribing');
        transcribeBlob(blob).then(function(text) {
          appendTranscript(text);
          if (inp) inp.placeholder = t('askPh');
        }).catch(function() {
          if (inp) inp.placeholder = t('askPh');
          alert(t('error'));
        });
      };
      mediaRec.start();
      setTimeout(function() {
        if (mediaRec && mediaRec.state === 'recording') mediaRec.stop();
      }, 45000);
    }).catch(function() {
      if (!speechRec) alert(t('voiceUnsupported'));
    });
  }
  function speakLastReply() {
    var chat = chats[currentChatId];
    if (!chat || !chat.messages) return;
    for (var i = chat.messages.length - 1; i >= 0; i--) {
      if (chat.messages[i].role === 'ai' || chat.messages[i].role === 'assistant') {
        var btn = document.getElementById('speak-last-btn');
        speakText(chat.messages[i].content || '', btn);
        return;
      }
    }
  }

  function openModal(id) { var m = document.getElementById(id); if (m) m.classList.add('active'); }
  function closeModal(id) { var m = document.getElementById(id); if (m) m.classList.remove('active'); }
  function showSettingsPane(id) {
    if (id === 'pane-skills') loadSkills();
    if (id === 'pane-memory') loadMemories();
    if (id === 'pane-providers') { if (serverMode()) loadServerProviders().catch(function() {}); else refreshProviderSelect(); }
    if (id === 'pane-search') { loadWebSearchPane(); loadDocToolsSetting(); }
    if (id === 'pane-mcp') loadMcpPane();
    if (id === 'pane-kb') { loadEmbeddingPane(); loadKeywordPane(); loadDocToolsSetting(); }
    if (id === 'pane-agents') loadAgentsPane();
    if (id === 'pane-tool-rules') loadToolRulesPane();
    if (id === 'pane-data') { loadKeyStatus(); var bc = document.getElementById('backup-card'); if (bc) bc.style.display = serverMode() ? '' : 'none'; }
    document.querySelectorAll('.settings-pane').forEach(function(p) { p.classList.toggle('active', p.id === id); });
    document.querySelectorAll('.settings-nav-btn').forEach(function(b) { b.classList.toggle('active', b.getAttribute('data-pane') === id); });
  }
  function setChoice(pref, value) {
    document.querySelectorAll('[data-pref="' + pref + '"]').forEach(function(b) {
      b.classList.toggle('active', b.getAttribute('data-value') === value);
    });
  }
  function planLabel() {
    if (currentUser && currentUser.tier === 'enterprise') return 'ENTERPRISE';
    return 'FREE';
  }
  function refreshUsagePane() {}
  var ideaCat = 'feat';
  function submitIdea() {
    var textEl = document.getElementById('idea-text');
    var mailEl = document.getElementById('idea-email');
    var status = document.getElementById('idea-status');
    var text = textEl ? textEl.value.trim() : '';
    if (text.length < 8) {
      if (status) status.textContent = t('ideaTooShort');
      return;
    }
    var btn = document.getElementById('idea-send-btn');
    if (btn) btn.disabled = true;
    if (btn && btn.getAttribute('data-ticket')) {
      fetch('/api/mail/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticket: btn.getAttribute('data-ticket'), website: (document.getElementById('idea-website') || {}).value || '' })
      }).then(function(r) { return r.json().then(function(d) { return { ok: r.ok, d: d }; }); })
        .then(function(res) {
          if (status) status.textContent = res.ok ? t('ideasOk') : (res.d.error || t('ideasErr'));
          if (res.ok && textEl) textEl.value = '';
          if (btn) { btn.removeAttribute('data-ticket'); btn.textContent = t('ideasSend') || 'Enviar a Owner'; }
        })
        .catch(function() { if (status) status.textContent = t('ideasErr'); })
        .then(function() { if (btn) btn.disabled = false; });
      return;
    }
    fetch('/api/ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        idea: text,
        email: (mailEl && mailEl.value) || (currentUser && currentUser.email) || '',
        name: (currentUser && currentUser.name) || '',
        cat: ideaCat,
        website: (document.getElementById('idea-website') || {}).value || ''
      })
    }).then(function(r) { return r.json().then(function(d) { return { ok: r.ok, d: d }; }); })
      .then(function(res) {
        if (res.ok && res.d && res.d.needsClick && res.d.ticket) {
          if (btn) { btn.setAttribute('data-ticket', res.d.ticket); btn.textContent = 'Haz clic para enviar el correo'; btn.disabled = false; }
          if (status) status.textContent = 'Confirma que eres una persona: pulsa el botón otra vez para enviar.';
          return;
        }
        if (status) status.textContent = res.ok ? t('ideasOk') : (res.d.message || t('ideasErr'));
        if (res.ok && textEl) textEl.value = '';
        if (btn) btn.disabled = false;
      })
      .catch(function() { if (status) status.textContent = t('ideasErr'); if (btn) btn.disabled = false; });
  }
  function openSettingsModal(tab) {
    if (typeof tab !== 'string') tab = 'pane-general';
    var pEl = document.getElementById('custom-system-prompt');
    if (pEl) pEl.value = localStorage.getItem('ta_custom_prompt') || '';
    var enterEl = document.getElementById('set-enter-send');
    var autoEl = document.getElementById('set-auto-search');
    if (enterEl) enterEl.checked = localStorage.getItem('ta_enter_send') !== '0';
    if (autoEl) autoEl.checked = localStorage.getItem('ta_auto_search') === '1';
    var autoReadEl = document.getElementById('set-auto-read');
    if (autoReadEl) autoReadEl.checked = localStorage.getItem('ta_auto_read') === '1';
    var ideaMail = document.getElementById('idea-email');
    if (ideaMail && currentUser && currentUser.email && !ideaMail.value) ideaMail.value = currentUser.email;
    var timeEl = document.getElementById('set-show-time');
    var confEl = document.getElementById('set-confirm-del');
    var compactEl = document.getElementById('set-compact-sb');
    var motionEl = document.getElementById('set-reduce-motion');
    var docsEl = document.getElementById('set-use-docs');
    var ephEl = document.getElementById('set-ephemeral');
    if (timeEl) timeEl.checked = localStorage.getItem('ta_show_time') === '1';
    if (confEl) confEl.checked = localStorage.getItem('ta_confirm_del') !== '0';
    if (compactEl) compactEl.checked = localStorage.getItem('ta_compact_sb') === '1';
    if (motionEl) motionEl.checked = localStorage.getItem('ta_reduce_motion') === '1';
    if (docsEl) docsEl.checked = localStorage.getItem('ta_use_docs') !== '0';
    var tempEl = document.getElementById('set-temperature');
    if (tempEl) tempEl.value = localStorage.getItem('ta_temperature') || '0.7';
    var tempValEl = document.getElementById('temp-value');
    if (tempValEl && tempEl) tempValEl.textContent = tempEl.value;
    var adaptEl = document.getElementById('set-adapt');
    if (adaptEl) adaptEl.checked = adaptEnabled();
    pullProfile();
    if (ephEl) ephEl.checked = localStorage.getItem('ta_ephemeral') === '1';
    setChoice('ta_theme', localStorage.getItem('ta_theme') || 'dark');
    setChoice('ta_accent', localStorage.getItem('ta_accent') || 'auto');
    setChoice('ta_font', localStorage.getItem('ta_font') || 'md');
    setChoice('ta_len_mode', localStorage.getItem('ta_len_mode') || 'normal');
    setChoice('ta_tone', localStorage.getItem('ta_tone') || 'auto');
    if (window.TA && TA.mountPicker) TA.mountPicker(document.getElementById('set-lang'));
    fillDefaultModelSelect();
    var guest = document.getElementById('account-guest');
    var authed = document.getElementById('account-authed');
    if (currentUser && authToken) {
      if (guest) guest.style.display = 'none';
      if (authed) authed.style.display = 'block';
      var nameIn = document.getElementById('set-display-name');
      if (nameIn) nameIn.value = currentUser.name || '';
      var emailIn = document.getElementById('account-email-display');
      if (emailIn) emailIn.textContent = currentUser.email || '';
      var np = document.getElementById('set-notify-product');
      var ns = document.getElementById('set-notify-security');
      if (np) np.checked = currentUser.notifyProduct !== false;
      if (ns) ns.checked = currentUser.notifySecurity !== false;
      var nd = document.getElementById('set-notify-digest');
      if (nd) nd.checked = currentUser.notifyDigest === true;
      var curPass = document.getElementById('set-cur-pass');
      var neu = document.getElementById('set-new-pass');
      if (curPass) { curPass.value = ''; curPass.placeholder = t('currentPassword'); }
      if (neu) { neu.value = ''; neu.placeholder = t('newPassword'); }
      var passWrap = document.getElementById('password-fields');
      var oauthHint = document.getElementById('oauth-pass-hint');
      var oauthOnly = !currentUser.hasPassword && currentUser.provider && currentUser.provider !== 'email';
      if (passWrap) passWrap.style.display = oauthOnly ? 'none' : 'block';
      if (oauthHint) {
        oauthHint.style.display = oauthOnly ? 'block' : 'none';
        oauthHint.textContent = currentUser.provider === 'x' ? t('linkedX') : t('linkedGoogle');
      }
    } else {
      if (guest) guest.style.display = 'block';
      if (authed) authed.style.display = 'none';
    }
    var st = document.getElementById('settings-status');
    if (st) st.style.display = 'none';
    refreshUsagePane();
    showSettingsPane(tab || 'pane-general');
    openModal('modal-settings');
  }
  async function saveSettings() {
    var pEl = document.getElementById('custom-system-prompt');
    var p = pEl ? pEl.value.trim() : '';
    if (p) localStorage.setItem('ta_custom_prompt', p); else localStorage.removeItem('ta_custom_prompt');
    var enterEl = document.getElementById('set-enter-send');
    var autoEl = document.getElementById('set-auto-search');
    localStorage.setItem('ta_enter_send', enterEl && enterEl.checked ? '1' : '0');
    localStorage.setItem('ta_auto_search', autoEl && autoEl.checked ? '1' : '0');
    var autoReadEl = document.getElementById('set-auto-read');
    localStorage.setItem('ta_auto_read', autoReadEl && autoReadEl.checked ? '1' : '0');
    var timeEl = document.getElementById('set-show-time');
    var confEl = document.getElementById('set-confirm-del');
    var compactEl = document.getElementById('set-compact-sb');
    var motionEl = document.getElementById('set-reduce-motion');
    var docsEl = document.getElementById('set-use-docs');
    var ephEl = document.getElementById('set-ephemeral');
    var tempEl = document.getElementById('set-temperature');
    localStorage.setItem('ta_show_time', timeEl && timeEl.checked ? '1' : '0');
    localStorage.setItem('ta_confirm_del', confEl && confEl.checked ? '1' : '0');
    localStorage.setItem('ta_compact_sb', compactEl && compactEl.checked ? '1' : '0');
    localStorage.setItem('ta_reduce_motion', motionEl && motionEl.checked ? '1' : '0');
    localStorage.setItem('ta_use_docs', docsEl && docsEl.checked ? '1' : '0');
    localStorage.setItem('ta_ephemeral', ephEl && ephEl.checked ? '1' : '0');
    localStorage.setItem('ta_temperature', tempEl ? tempEl.value : '0.7');
    var modelSel = document.getElementById('set-default-model');
    if (modelSel && modelSel.value) setModel(modelSel.value);
    applyAppearance();
    if (ephEl && ephEl.checked) saveChats();
    if (autoEl) isWebSearch = !!autoEl.checked;
    var webBtn = document.getElementById('web-search-pill');
    if (webBtn) { if (isWebSearch) webBtn.classList.add('active'); else webBtn.classList.remove('active'); }
    updateUserUI();
    scheduleSync();
    var st = document.getElementById('settings-status');
    if (st) { st.textContent = t('saved'); st.style.display = 'block'; }
    setTimeout(function() { closeModal('modal-settings'); }, 500);
  }
  async function changePasswordFromSettings() {
    if (!authToken) return;
    var cur = (document.getElementById('set-cur-pass') || {}).value || '';
    var neu = (document.getElementById('set-new-pass') || {}).value || '';
    if (neu.length < 6) return alert(t('newPassword'));
    try {
      var res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + authToken },
        body: JSON.stringify({ currentPassword: cur, newPassword: neu })
      });
      var data = await res.json();
      if (!res.ok) throw new Error(data.error || t('error'));
      document.getElementById('set-cur-pass').value = '';
      document.getElementById('set-new-pass').value = '';
      var st = document.getElementById('settings-status');
      if (st) { st.textContent = t('saved'); st.style.display = 'block'; }
    } catch (err) { alert(err.message); }
  }
  async function deleteAccountFromSettings() {
    if (!authToken) return;
    if (!confirm(t('deleteConfirm'))) return;
    var oauthOnly = currentUser && !currentUser.hasPassword && currentUser.provider && currentUser.provider !== 'email';
    var pw = oauthOnly ? '' : (prompt(t('currentPassword')) || '');
    try {
      var res = await fetch('/api/auth/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + authToken },
        body: JSON.stringify({ password: pw })
      });
      var data = await res.json();
      if (!res.ok) throw new Error(data.error || t('error'));
      logout();
    } catch (err) { alert(err.message); }
  }
  function openProfileModal() {
    openSettingsModal('pane-account');
  }
  function logout() {
    authToken = ''; currentUser = null;
    publishedArtifacts = [];
    try { fetch('/api/logout', { method: 'POST', credentials: 'same-origin' }).catch(function() {}); } catch (e) {}
    setTimeout(function() { location.href = '/login'; }, 120);
  }
  function updateUserUI() {
    var nameEl = document.getElementById('user-display-name');
    var tierEl = document.getElementById('user-display-tier');
    var topText = document.getElementById('topbar-auth-text');
    var letter = document.getElementById('user-letter');
    var topLetter = document.getElementById('topbar-letter');
    var topBtn = document.getElementById('topbar-auth-btn');
    if (currentUser && authToken) {
      var name = currentUser.name || currentUser.email;
      if (nameEl) nameEl.textContent = name;
      if (tierEl) {
        if (currentUser.handle) tierEl.textContent = '@' + currentUser.handle;
        else tierEl.textContent = currentUser.tier === 'enterprise' ? 'Enterprise' : t('verified');
      }
      if (topText) topText.textContent = name.split(' ')[0];
      if (letter) letter.textContent = (name[0] || 'T').toUpperCase();
      if (topLetter) { topLetter.hidden = false; topLetter.textContent = (name[0] || 'T').toUpperCase(); }
      if (topBtn) { topBtn.classList.remove('primary'); topBtn.classList.add('topbar-user-btn'); }
      var navOut = document.getElementById('nav-logout-btn');
      if (navOut) navOut.hidden = false;
    } else {
      if (nameEl) nameEl.textContent = t('guest');
      if (tierEl) tierEl.textContent = t('tokensDay');
      if (topText) topText.textContent = t('access');
      if (letter) letter.textContent = 'T';
      if (topLetter) topLetter.hidden = true;
      if (topBtn) { topBtn.classList.add('primary'); topBtn.classList.remove('topbar-user-btn'); }
      var navOut2 = document.getElementById('nav-logout-btn');
      if (navOut2) navOut2.hidden = true;
    }
  }

  function openProvidersModal() { renderCustomProviders(); openModal('modal-providers'); }
  function renderCustomProviders() {
    var box = document.getElementById('custom-conn-list');
    if (!box) return;
    if (!customProviders.length) { box.innerHTML = '<div class="empty-side">Sin webhooks propios.</div>'; return; }
    box.innerHTML = customProviders.map(function(c, i) {
      return '<div class="connector-card" style="padding:8px 10px"><div class="connector-info"><div class="connector-name">' + escapeHtml(c.name) + '</div>' +
        '<div class="connector-desc" style="font-family:var(--mono)">' + escapeHtml(c.url) + '</div></div>' +
        '<button data-del-conn-idx="' + i + '" class="del-conn-btn mini-x" style="opacity:1" type="button">✕</button></div>';
    }).join('');
  }
  function addCustomConnector() {
    var nameEl = document.getElementById('custom-conn-name');
    var urlEl = document.getElementById('custom-conn-url');
    var name = nameEl ? nameEl.value.trim() : '';
    var url = urlEl ? urlEl.value.trim() : '';
    if (!name || !url) return alert('Nombre y URL.');
    customProviders.push({ name: name, url: url, active: true });
    try { localStorage.setItem('ta_providers', JSON.stringify(customProviders)); } catch(e) {}
    if (nameEl) nameEl.value = '';
    if (urlEl) urlEl.value = '';
    renderCustomProviders();
  }
  function deleteConnector(idx) {
    customProviders.splice(idx, 1);
    try { localStorage.setItem('ta_providers', JSON.stringify(customProviders)); } catch(e) {}
    renderCustomProviders();
  }

  // projectId：undefined ＝預設目前專案；'' ＝未分類；其他＝該專案（從資料夾的「+」開啟時）
  function fillKnowledgeProjectSelect(projectId) {
    var sel = document.getElementById('train-project');
    if (!sel) return;
    var want = projectId === undefined ? (currentProjectId || '') : (projectId || '');
    sel.innerHTML = '<option value="">未分類</option>' + projects.filter(function(p) { return p && p.id; }).map(function(p) {
      return '<option value="' + escapeHtml(p.id) + '">' + escapeHtml(p.name || '未命名專案') + '</option>';
    }).join('');
    sel.value = want;
    if (sel.value !== want) sel.value = '';
    sel.setAttribute('data-filled', '1');
  }
  function knowledgeProjectId() {
    var sel = document.getElementById('train-project');
    return sel && sel.getAttribute('data-filled') ? (sel.value || null) : currentProjectId;
  }
  function openKnowledgeModal(projectId) { fillKnowledgeProjectSelect(projectId); renderKnowledgeList(); openModal('modal-knowledge'); }
  function renderKnowledgeList() {
    var count = document.getElementById('knowledge-count');
    var box = document.getElementById('knowledge-list-box');
    if (count) count.textContent = documents.length;
    if (!box) return;
    renderServerFiles();
    if (!documents.length) { box.innerHTML = '<div class="empty-side">Sin documentos.</div>'; return; }
    var row = function(item) {
      return '<div style="background:var(--elev);border:1px solid var(--line);padding:6px 8px;border-radius:8px;display:flex;justify-content:space-between;gap:8px;margin-bottom:4px">' +
        '<div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;font-size:0.75rem">' + (item.fileId ? '<span class="doc-file-tag">檔案</span>' : '') + escapeHtml(item.title) + '</div>' +
        '<button data-del-doc="' + escapeHtml(item.id) + '" class="del-rag-item-btn mini-x" style="opacity:1" type="button">✕</button></div>';
    };
    box.innerHTML = docFolders(documents).filter(function(g) { return g.docs.length; }).map(function(g) {
      return '<div class="kb-group" data-kb-folder="' + escapeHtml(g.key) + '"><div class="kb-group-title">📁 ' + escapeHtml(g.name) + '（' + g.docs.length + '）</div>' +
        g.docs.map(row).join('') + '</div>';
    }).join('');
  }
  function saveKnowledge() {
    var titleEl = document.getElementById('train-title');
    var contentEl = document.getElementById('train-content');
    var title = titleEl ? titleEl.value.trim() : '';
    var content = contentEl ? contentEl.value.trim() : '';
    if (!content) return alert('Introduce contenido.');
    addDocument({ title: title || 'Nota', content: content, type: 'note', projectId: knowledgeProjectId() });
    if (titleEl) titleEl.value = '';
    if (contentEl) contentEl.value = '';
    renderKnowledgeList();
    renderSidebar();
  }
  function deleteKnowledgeById(id) {
    var target = documents.filter(function(d) { return d.id === id; })[0];
    if (target && target.fileId && serverFilesEnabled) { deleteServerFile(target.fileId); return; }
    documents = documents.filter(function(d) { return d.id !== id; });
    saveDocuments();
    renderKnowledgeList();
    renderSidebar();
  }
  function clearAllKnowledge() {
    if (!confirm(t('confirmClear'))) return;
    documents = [];
    saveDocuments();
    renderKnowledgeList();
    renderSidebar();
  }
  async function handleImportKnowledge(e) {
    var files = e.target.files;
    if (!files || !files.length) return;
    if (serverFilesEnabled) {
      var picked = Array.prototype.slice.call(files);
      e.target.value = '';
      await uploadFilesToServer(picked, knowledgeProjectId());
      return;
    }
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      if (f.size > 200000) continue;
      var txt = await f.text();
      addDocument({ title: f.name.replace(/\.[^/.]+$/, ''), content: txt.slice(0, 8000), type: 'upload', projectId: knowledgeProjectId() });
    }
    e.target.value = '';
    renderKnowledgeList();
    renderSidebar();
  }

  async function openShareModal() {
    var chat = chats[currentChatId];
    if (!chat || !Array.isArray(chat.messages) || !chat.messages.length) return alert('No hay mensajes para compartir.');
    var input = document.getElementById('share-link-input');
    var toast = document.getElementById('share-toast');
    if (input) input.value = 'Generando enlace…';
    if (toast) toast.style.display = 'none';
    openModal('modal-share');
    try {
      var modelEl = document.getElementById('model-select');
      var res = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: chat.title || 'Conversación en Personal AI', messages: chat.messages, model: modelEl ? modelEl.value : 'openai/gpt-oss-120b' })
      });
      var d = await res.json();
      if (!res.ok || !d.ok) throw new Error(d.error || 'Error');
      if (input) { input.value = d.shareUrl; input.select(); }
      await navigator.clipboard.writeText(d.shareUrl).catch(function() {});
      if (toast) toast.style.display = 'block';
    } catch(e) {
      if (input) input.value = 'Error al generar enlace';
    }
  }
  function copyShareLink() {
    var input = document.getElementById('share-link-input');
    if (input && input.value && !input.value.startsWith('Error')) {
      navigator.clipboard.writeText(input.value);
      var toast = document.getElementById('share-toast');
      if (toast) toast.style.display = 'block';
      var btn = document.getElementById('share-copy-btn');
      if (btn) { btn.textContent = artT('copied'); setTimeout(function() { btn.textContent = artT('copy'); }, 1800); }
    }
  }

  async function loadSharedIfNeeded() {
    var m = location.pathname.match(/^\/share\/([^/]+)/);
    if (!m) return;
    try {
      var res = await fetch('/api/share/' + encodeURIComponent(m[1]));
      var d = await res.json();
      if (d.ok && d.chat) {
        shareReadOnly = true;
        currentChatId = 'shared_' + m[1];
        chats[currentChatId] = { title: d.chat.title || '分享的對話', messages: d.chat.messages || [], readOnly: true };
        loadChatView();
        var inp = document.getElementById('prompt-input');
        if (inp) { inp.disabled = true; inp.placeholder = '分享的對話（唯讀）'; }
      }
    } catch(e) { reportError('loadShared', e, '無法載入分享的對話'); }
  }

  function initApp() {
    try {
      setLengthMode(currentLength);
      fillLangSelect();
      renderModelPicker();
      initProviderUI();
      initAgentsUI();
      initToolRulesUI();
      applyI18n();
      var syncBtn = document.getElementById('sync-now-btn');
      if (syncBtn) syncBtn.addEventListener('click', syncNow);
      fetch('/api/me', { credentials: 'same-origin' })
        .then(function(r) {
          if (r.status === 401) { location.href = '/login'; return null; }
          return r.json();
        })
        .then(function(d) {
          if (d && d.user) {
            currentUser = d.user;
            syncMeta.enabled = !!(d.config && d.config.storage);
            serverFilesEnabled = !!(d.config && d.config.files);
            serverMaxUploadMb = (d.config && d.config.max_upload_mb) || 25;
            updateUserUI();
            setArtifactDest(artifactDest, false);
            syncBootstrap();
          }
        }).catch(function() {});
      if (isWebSearch) {
        var wsb = document.getElementById('web-search-pill');
        if (wsb) wsb.classList.add('active');
      }
      loadSharedIfNeeded();
    } catch(initErr) { console.error('Init error:', initErr); }

    var newChatBtn = document.getElementById('new-chat-btn');
    if (newChatBtn) newChatBtn.addEventListener('click', startNewChat);
    var tempChatBtn = document.getElementById('temp-chat-btn');
    if (tempChatBtn) tempChatBtn.addEventListener('click', startTempChat);
    var cmdOpenBtn = document.getElementById('cmd-open-btn');
    if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCommandPalette);
    var cmdOverlay = document.getElementById('cmd-overlay');
    if (cmdOverlay) cmdOverlay.addEventListener('click', function(e) { if (e.target === cmdOverlay) closeCommandPalette(); });
    var cmdInput = document.getElementById('cmd-input');
    if (cmdInput) {
      cmdInput.addEventListener('input', function() { renderCommandPalette(this.value); });
      cmdInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') { e.preventDefault(); closeCommandPalette(); }
        if (e.key === 'Enter') {
          e.preventDefault();
          var first = document.querySelector('#cmd-list .cmd-item');
          if (first) first.click();
        }
      });
    }
    updateTempBadge();
    var historySearch = document.getElementById('history-search');
    if (historySearch) historySearch.addEventListener('input', function() { renderSidebar(this.value.trim()); });
    var sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
    if (sidebarToggleBtn) sidebarToggleBtn.addEventListener('click', function() { if (isDesktop()) setSidebarCollapsed(false); else toggleSidebar(true); });
    var sidebarCloseBtn = document.getElementById('sidebar-close-btn');
    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', function() { toggleSidebar(false); });
    var sidebarOverlay = document.getElementById('sidebar-overlay');
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', function() { toggleSidebar(false); });
    initSidebarLayout();
    document.addEventListener('click', function(e) {
      var n = e.target && e.target.closest ? e.target.closest('[data-open-settings]') : null;
      if (!n) return;
      e.preventDefault();
      var tab = n.getAttribute('data-open-settings') || 'pane-general';
      if (n.id === 'topbar-auth-btn' && !(currentUser && authToken)) {
        window.location.href = '/login';
        return;
      }
      openSettingsModal(tab);
    });
    var openProvidersBtn = document.getElementById('open-providers-btn');
    if (openProvidersBtn) openProvidersBtn.addEventListener('click', openProvidersModal);
    var openRewriteBtn = document.getElementById('open-rewrite-btn');
    if (openRewriteBtn) openRewriteBtn.addEventListener('click', function() { openModal('modal-rewrite'); });
    var quickProvidersPill = document.getElementById('quick-providers-pill');
    if (quickProvidersPill) quickProvidersPill.addEventListener('click', openProvidersModal);
    var openShareBtn = document.getElementById('open-share-btn');
    if (openShareBtn) openShareBtn.addEventListener('click', openShareModal);
    var sendBtn = document.getElementById('send-btn');
    if (sendBtn) sendBtn.addEventListener('click', function() {
      if (isGenerating) abortGeneration();
      else handleSend();
    });
    var exportBtn = document.getElementById('export-chat-btn');
    if (exportBtn) exportBtn.addEventListener('click', exportChat);
    var pickerBtn = document.getElementById('model-picker-btn');
    var picker = document.getElementById('model-picker');
    if (pickerBtn && picker) {
      pickerBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        var open = picker.classList.toggle('open');
        pickerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          // 開啟時把目前選中的模型捲到可見範圍
          var menuEl = document.getElementById('model-menu');
          var act = menuEl && menuEl.querySelector('.model-option.active');
          if (menuEl && act) {
            var top = act.offsetTop - menuEl.clientHeight / 2 + act.offsetHeight / 2;
            menuEl.scrollTop = Math.max(0, top);
          }
        }
      });
    }
    var promptInput = document.getElementById('prompt-input');
    if (promptInput) {
      promptInput.addEventListener('keydown', function(e) {
        var enterSends = localStorage.getItem('ta_enter_send') !== '0';
        if (e.key === 'Enter' && !e.shiftKey) {
          if (enterSends && !e.ctrlKey && !e.metaKey) { e.preventDefault(); handleSend(); }
          else if (!enterSends && (e.ctrlKey || e.metaKey)) { e.preventDefault(); handleSend(); }
        }
      });
      promptInput.addEventListener('input', function() { autoResize(this); });
    }
    var webSearchPill = document.getElementById('web-search-pill');
    if (webSearchPill) webSearchPill.addEventListener('click', toggleWebSearch);
    var imageGenPill = document.getElementById('image-gen-pill');
    if (imageGenPill) imageGenPill.addEventListener('click', toggleImageMode);
    initDockMenu();
    var attachFileBtn = document.getElementById('attach-file-btn');
    var fileUploader = document.getElementById('file-uploader');
    if (attachFileBtn && fileUploader) {
      attachFileBtn.addEventListener('click', function() { fileUploader.click(); });
      fileUploader.addEventListener('change', handleFileUpload);
    }
    var removeFileBtn = document.getElementById('remove-file-btn');
    if (removeFileBtn) removeFileBtn.addEventListener('click', removeAttachedFile);
    var micBtn = document.getElementById('mic-btn');
    if (micBtn) micBtn.addEventListener('click', toggleSpeech);
    var speakLastBtn = document.getElementById('speak-last-btn');
    if (speakLastBtn) speakLastBtn.addEventListener('click', speakLastReply);
    var ideaSend = document.getElementById('idea-send-btn');
    if (ideaSend) ideaSend.addEventListener('click', submitIdea);
    document.querySelectorAll('[data-idea-cat]').forEach(function(b) {
      b.addEventListener('click', function() {
        ideaCat = b.getAttribute('data-idea-cat') || 'feat';
        document.querySelectorAll('[data-idea-cat]').forEach(function(x) { x.classList.toggle('active', x === b); });
      });
    });
    var openIdeas = document.getElementById('open-ideas-btn');
    if (openIdeas) openIdeas.addEventListener('click', function() { openSettingsModal('pane-ideas'); });
    var adaptToggle = document.getElementById('set-adapt');
    if (adaptToggle) adaptToggle.addEventListener('change', function() {
      localStorage.setItem('ta_adapt', this.checked ? '1' : '0');
      postProfile({ enabled: this.checked });
    });
    var adaptAddBtn = document.getElementById('adapt-note-btn');
    if (adaptAddBtn) adaptAddBtn.addEventListener('click', function() {
      var inp = document.getElementById('adapt-note-input');
      var text = inp ? inp.value.trim() : '';
      if (text.length < 8) return;
      postProfile({ note: text }).then(function() { if (inp) inp.value = ''; });
    });
    var adaptForget = document.getElementById('adapt-forget-btn');
    if (adaptForget) adaptForget.addEventListener('click', function() {
      if (!confirm(t('adaptForget'))) return;
      postProfile({ forgetAll: true });
      saveLocalProfile(emptyLocalProfile());
      renderAdaptPane();
    });
    var adaptNotes = document.getElementById('adapt-notes');
    if (adaptNotes) adaptNotes.addEventListener('click', function(e) {
      var id = e.target && e.target.getAttribute('data-del-note');
      if (!id) return;
      postProfile({ deleteNoteId: id });
    });
    var autoReadLive = document.getElementById('set-auto-read');
    if (autoReadLive) autoReadLive.addEventListener('change', function() {
      localStorage.setItem('ta_auto_read', this.checked ? '1' : '0');
    });
    var capsule = document.querySelector('.capsule-box');
    if (capsule) {
      ;['dragenter', 'dragover'].forEach(function(ev) {
        capsule.addEventListener(ev, function(e) { e.preventDefault(); capsule.classList.add('drag-over'); });
      });
      ;['dragleave', 'drop'].forEach(function(ev) {
        capsule.addEventListener(ev, function(e) { e.preventDefault(); capsule.classList.remove('drag-over'); });
      });
      capsule.addEventListener('drop', function(e) {
        var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) attachDroppedFile(f);
      });
      capsule.addEventListener('paste', function(e) {
        var items = e.clipboardData && e.clipboardData.items;
        if (!items) return;
        for (var i = 0; i < items.length; i++) {
          if (items[i].type.indexOf('image') === 0) {
            var f = items[i].getAsFile();
            if (f) { e.preventDefault(); attachDroppedFile(f); }
            break;
          }
        }
      });
    }
    var saveSettingsBtn = document.getElementById('save-settings-btn');
    if (saveSettingsBtn) saveSettingsBtn.addEventListener('click', saveSettings);
    document.querySelectorAll('.settings-nav-btn[data-pane]').forEach(function(btn) {
      btn.addEventListener('click', function() { showSettingsPane(this.getAttribute('data-pane')); });
    });
    document.querySelectorAll('.choice-pill[data-pref], .theme-card[data-pref], .accent-dot[data-pref]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var pref = btn.getAttribute('data-pref');
        var val = btn.getAttribute('data-value');
        localStorage.setItem(pref, val);
        setChoice(pref, val);
        if (pref === 'ta_theme' || pref === 'ta_font' || pref === 'ta_accent') applyAppearance();
        if (pref === 'ta_len_mode') setLengthMode(val);
      });
    });
    var compactEl = document.getElementById('set-compact-sb');
    if (compactEl) compactEl.addEventListener('change', function() {
      localStorage.setItem('ta_compact_sb', this.checked ? '1' : '0');
      applyAppearance();
    });
    var motionEl = document.getElementById('set-reduce-motion');
    if (motionEl) motionEl.addEventListener('change', function() {
      localStorage.setItem('ta_reduce_motion', this.checked ? '1' : '0');
      applyAppearance();
    });
    function doLogout() {
      if (!confirm(t('logoutConfirm'))) return;
      logout();
    }
    var settingsLogout = document.getElementById('settings-logout-btn');
    if (settingsLogout) settingsLogout.addEventListener('click', doLogout);
    var navLogout = document.getElementById('nav-logout-btn');
    if (navLogout) navLogout.addEventListener('click', doLogout);
    var exportBtnAll = document.getElementById('btn-export-all');
    if (exportBtnAll) exportBtnAll.addEventListener('click', function() {
      var payload = { exportedAt: new Date().toISOString(), chats: chats, documents: documents, projects: projects };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'personal-ai-export.json';
      a.click();
      var st = document.getElementById('settings-status');
      if (st) { st.textContent = t('exportOk'); st.style.display = 'block'; }
    });
    var clearChatsBtn = document.getElementById('btn-clear-chats');
    if (clearChatsBtn) clearChatsBtn.addEventListener('click', function() {
      if (!confirm(t('clearChatsConfirm'))) return;
      chats = {};
      saveChats();
      startNewChat();
      var st = document.getElementById('settings-status');
      if (st) { st.textContent = t('clearChatsOk'); st.style.display = 'block'; }
    });
    var clearDocsBtn = document.getElementById('btn-clear-docs');
    if (clearDocsBtn) clearDocsBtn.addEventListener('click', clearAllKnowledge);
    var changePassBtn = document.getElementById('change-pass-btn');
    if (changePassBtn) changePassBtn.addEventListener('click', changePasswordFromSettings);
    var delAccBtn = document.getElementById('delete-account-btn');
    if (delAccBtn) delAccBtn.addEventListener('click', deleteAccountFromSettings);
    var testEmailBtn = document.getElementById('test-email-btn');
    if (testEmailBtn) testEmailBtn.addEventListener('click', async function() {
      if (!authToken) return;
      var st = document.getElementById('settings-status');
      try {
        if (testEmailBtn.getAttribute('data-ticket')) {
          var sent = await fetch('/api/mail/send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + authToken },
            body: JSON.stringify({ ticket: testEmailBtn.getAttribute('data-ticket') })
          });
          var sentData = await sent.json();
          if (!sent.ok) throw new Error(sentData.error || t('error'));
          testEmailBtn.removeAttribute('data-ticket');
          testEmailBtn.textContent = t('testEmail') || 'Enviar correo de prueba';
          if (st) { st.textContent = t('testEmailOk'); st.style.display = 'block'; }
          return;
        }
        var res = await fetch('/api/auth/test-email', { method: 'POST', headers: { 'Authorization': 'Bearer ' + authToken, 'Content-Type': 'application/json' }, body: '{}' });
        var data = await res.json();
        if (!res.ok) throw new Error(data.error || t('error'));
        if (data.needsClick && data.ticket) {
          testEmailBtn.setAttribute('data-ticket', data.ticket);
          testEmailBtn.textContent = 'Haz clic para enviar el correo';
          if (st) { st.textContent = 'Confirma que eres una persona y pulsa otra vez.'; st.style.display = 'block'; }
          return;
        }
        if (st) { st.textContent = t('testEmailOk'); st.style.display = 'block'; }
      } catch (err) { alert(err.message); }
    });
    var saveKnowledgeBtn = document.getElementById('save-knowledge-btn');
    if (saveKnowledgeBtn) saveKnowledgeBtn.addEventListener('click', saveKnowledge);
    var clearRagBtn = document.getElementById('clear-rag-btn');
    if (clearRagBtn) clearRagBtn.addEventListener('click', clearAllKnowledge);
    var importRagFile = document.getElementById('import-rag-file');
    if (importRagFile) importRagFile.addEventListener('change', handleImportKnowledge);
    var importDocsBtn = document.getElementById('import-docs-btn');
    if (importDocsBtn && importRagFile) importDocsBtn.addEventListener('click', function() { importRagFile.click(); });
    var addCustomConnBtn = document.getElementById('add-custom-conn-btn');
    if (addCustomConnBtn) addCustomConnBtn.addEventListener('click', addCustomConnector);
    (function bindPhase5() {
      var byId = function(id) { return document.getElementById(id); };
      if (byId('embed-save-btn')) byId('embed-save-btn').addEventListener('click', saveEmbeddingConfig);
      if (byId('embed-run-btn')) byId('embed-run-btn').addEventListener('click', function() { runEmbeddingBackfill(false); });
      if (byId('kw-save-btn')) byId('kw-save-btn').addEventListener('click', saveKeywordMode);
      if (byId('ws-save-btn')) byId('ws-save-btn').addEventListener('click', function() { saveWebSearch(false); });
      if (byId('ws-key-clear-btn')) byId('ws-key-clear-btn').addEventListener('click', function() { saveWebSearch(true); });
      if (byId('mcp-add-btn')) byId('mcp-add-btn').addEventListener('click', addMcpServer);
      if (byId('mcp-list')) { byId('mcp-list').addEventListener('click', mcpListClick); byId('mcp-list').addEventListener('change', mcpListChange); }
      if (byId('rekey-btn')) byId('rekey-btn').addEventListener('click', rekeyNow);
      if (byId('backup-download-btn')) byId('backup-download-btn').addEventListener('click', downloadServerBackup);
      if (byId('backup-restore-btn')) byId('backup-restore-btn').addEventListener('click', function() { byId('backup-restore-input').click(); });
      if (byId('backup-restore-input')) byId('backup-restore-input').addEventListener('change', function() { var f = this.files && this.files[0]; this.value = ''; restoreServerBackup(f); });
    })();
    (function bindSkillsMemory() {
      var byId = function(id) { return document.getElementById(id); };
      if (byId('skill-f-save')) byId('skill-f-save').addEventListener('click', saveSkillForm);
      if (byId('skill-f-cancel')) byId('skill-f-cancel').addEventListener('click', function() { fillSkillForm(null); smSetStatus('skills-status', ''); });
      if (byId('skill-f-trigger')) byId('skill-f-trigger').addEventListener('change', syncSkillKeywordField);
      if (byId('set-use-skills')) byId('set-use-skills').addEventListener('change', function() { setPref('ta_use_skills', this.checked); renderSkillPill(); });
      if (byId('set-use-memory')) byId('set-use-memory').addEventListener('change', function() { setPref('ta_use_memory', this.checked); renderMemoryPane(); });
      if (byId('set-mem-suggest')) byId('set-mem-suggest').addEventListener('change', function() { setPref('ta_mem_suggest', this.checked); });
      if (byId('mem-f-save')) byId('mem-f-save').addEventListener('click', saveMemoryForm);
      if (byId('skill-pill')) byId('skill-pill').addEventListener('change', function() {
        if (this.value) localStorage.setItem('ta_active_skill', this.value); else localStorage.removeItem('ta_active_skill');
        this.classList.toggle('active', !!this.value);
      });
      var sl = byId('skills-list');
      if (sl) {
        sl.addEventListener('click', function(e) {
          var ed = e.target.closest('[data-skill-edit]'); if (ed) { fillSkillForm(skillsCache.filter(function(x) { return x.id === ed.getAttribute('data-skill-edit'); })[0]); return; }
          var dl = e.target.closest('[data-skill-del]'); if (dl) { deleteSkill(dl.getAttribute('data-skill-del')); }
        });
        sl.addEventListener('change', function(e) {
          var tg = e.target.closest('[data-skill-toggle]'); if (tg) toggleSkill(tg.getAttribute('data-skill-toggle'), tg.checked);
        });
      }
      var ml = byId('memory-list');
      if (ml) ml.addEventListener('click', function(e) {
        var pn = e.target.closest('[data-mem-pin]'); if (pn) { pinMemory(pn.getAttribute('data-mem-pin')); return; }
        var ed = e.target.closest('[data-mem-edit]'); if (ed) { editMemory(ed.getAttribute('data-mem-edit')); return; }
        var dl = e.target.closest('[data-mem-del]'); if (dl) deleteMemory(dl.getAttribute('data-mem-del'));
      });
    })();
    var shareCopyBtn = document.getElementById('share-copy-btn');
    if (shareCopyBtn) shareCopyBtn.addEventListener('click', copyShareLink);
    document.getElementById('art-close-btn').addEventListener('click', closeArtifact);
    document.getElementById('art-copy-btn').addEventListener('click', function() {
      readArtifactDraft();
      if (!currentArtifact) return;
      var cb = this;
      var done = function() { cb.textContent = artT('copied'); setTimeout(function() { cb.textContent = artT('copy'); }, 1400); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(currentArtifact.content || '').then(done, function() {});
    });
    document.querySelectorAll('.art-view-btn').forEach(function(btn) {
      btn.addEventListener('click', function() { setArtView(btn.getAttribute('data-view')); });
    });
    document.getElementById('art-download-btn').addEventListener('click', downloadArtifact);
    document.getElementById('art-fs-btn').addEventListener('click', function() {
      var panel = document.getElementById('art-panel');
      setArtFullscreen(!(panel && panel.classList.contains('fs')));
    });
    document.getElementById('art-version').addEventListener('change', function() {
      if (!currentArtifact || !currentArtifact.versions) return;
      var v = currentArtifact.versions[Number(this.value)];
      if (!v) return;
      var ed = document.getElementById('art-editor');
      if (ed) ed.value = v.content;
      currentArtifact.content = v.content;
      refreshArtifactPreview();
    });
    document.getElementById('art-save-btn').addEventListener('click', function() {
      readArtifactDraft();
      if (!currentArtifact) return;
      artPushVersion(currentArtifact, currentArtifact.content || '');
      renderArtVersions();
      addDocument({ title: currentArtifact.title, content: currentArtifact.content, type: 'artifact', lang: currentArtifact.lang });
      renderSidebar();
    });
    fillArtFormatSelect();
    document.querySelectorAll('.art-dest-btn').forEach(function(btn) {
      btn.addEventListener('click', function() { setArtifactDest(btn.getAttribute('data-dest'), true); });
    });
    var artFormat = document.getElementById('art-format');
    if (artFormat) {
      artFormat.addEventListener('change', function() {
        readArtifactDraft();
        refreshArtifactPreview();
      });
    }
    var artTitle = document.getElementById('art-title');
    if (artTitle) {
      artTitle.addEventListener('input', function() {
        if (artTitle.value.length > 72) artTitle.value = artTitle.value.slice(0, 72);
        updateTitleCount();
        readArtifactDraft();
      });
    }
    var extrasToggle = document.getElementById('art-extras-toggle');
    var extrasBody = document.getElementById('art-extras-body');
    if (extrasToggle && extrasBody) {
      extrasToggle.addEventListener('click', function() {
        extrasBody.hidden = !extrasBody.hidden;
      });
    }
    ['art-sources', 'art-resources', 'art-widgets'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', function() { readArtifactDraft(); });
    });
    var artEditor = document.getElementById('art-editor');
    if (artEditor) {
      artEditor.addEventListener('input', scheduleArtifactPreview);
    }
    var artPublishBtn = document.getElementById('art-publish-btn');
    if (artPublishBtn) artPublishBtn.addEventListener('click', publishArtifact);
    var artUnpublishBtn = document.getElementById('art-unpublish-btn');
    if (artUnpublishBtn) artUnpublishBtn.addEventListener('click', unpublishArtifact);
    var artOpenBtn = document.getElementById('art-open-btn');
    if (artOpenBtn) artOpenBtn.addEventListener('click', function() {
      if (currentArtifact && currentArtifact.url) window.open(currentArtifact.url, '_blank', 'noopener');
    });
    syncArtifactActions();
    document.querySelectorAll('.length-opt-btn').forEach(function(btn) {
      btn.addEventListener('click', function() { var mode = this.getAttribute('data-len'); if (mode) setLengthMode(mode); });
    });
    document.addEventListener('click', function(e) {
      var modelOpt = e.target.closest('.model-option');
      if (modelOpt) { setModel(modelOpt.getAttribute('data-model')); return; }
      var pickerEl = document.getElementById('model-picker');
      if (pickerEl && !pickerEl.contains(e.target)) pickerEl.classList.remove('open');
      if (e.target && e.target.id === 'clear-project-filter') { switchProject(null); return; }
      if (e.target && e.target.id === 'toggle-archived') { showArchived = !showArchived; renderSidebar(); return; }
      var closeBtn = e.target.closest('[data-modal]');
      if (closeBtn && closeBtn.tagName === 'BUTTON') { var mId = closeBtn.getAttribute('data-modal'); if (mId) closeModal(mId); return; }
      if (e.target && e.target.id === 'logout-btn') { logout(); return; }
      var chipBtn = e.target.closest('.hero-chip');
      if (chipBtn) { var p = chipBtn.getAttribute('data-prompt'); if (p) sendQuick(p); return; }
      var imgEl = e.target.closest('.ai-image-img');
      if (imgEl) { var u = imgEl.getAttribute('data-img-url'); if (u) window.open(u, '_blank'); return; }
      var codeCopy = e.target.closest('.code-copy-btn');
      if (codeCopy) {
        navigator.clipboard.writeText(decodeURIComponent(codeCopy.getAttribute('data-code') || '')).then(function() {
          codeCopy.textContent = artT('copied');
          setTimeout(function() { codeCopy.textContent = artT('copy'); }, 1800);
        }).catch(function() {});
        return;
      }
      var delRag = e.target.closest('.del-rag-item-btn');
      if (delRag) { var id = delRag.getAttribute('data-del-doc'); if (id) deleteKnowledgeById(id); return; }
      var fileDl = e.target.closest('[data-file-dl]');
      if (fileDl) { downloadServerFile(fileDl.getAttribute('data-file-dl')); return; }
      var fileDel = e.target.closest('[data-file-del]');
      if (fileDel) { deleteServerFile(fileDel.getAttribute('data-file-del')); return; }
      var delConn = e.target.closest('.del-conn-btn');
      if (delConn) { var cIdx = parseInt(delConn.getAttribute('data-del-conn-idx'), 10); if (!isNaN(cIdx)) deleteConnector(cIdx); return; }
    });
    document.addEventListener('keydown', function(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === ',') { e.preventDefault(); openSettingsModal('pane-general'); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') { e.preventDefault(); openCommandPalette(); return; }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'n') { e.preventDefault(); startTempChat(); return; }
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); startNewChat(); }
      if (e.key === 'Escape') {
        var openM = document.querySelectorAll('.modal-backdrop.active');
        if (openM.length) { openM[openM.length - 1].classList.remove('active'); return; }
        closeCommandPalette();
        var artP = document.getElementById('art-panel');
        if (artP && artP.classList.contains('fs')) { setArtFullscreen(false); return; }
        closeArtifact();
        var p = document.getElementById('model-picker');
        if (p) p.classList.remove('open');
        if (isGenerating) abortGeneration();
      }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && document.activeElement && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        var pi = document.getElementById('prompt-input');
        if (pi) pi.focus();
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
