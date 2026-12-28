(function () {
  var SUPPORTED = ["ko", "en", "ja", "zh", "es"];
  var STORAGE_KEY = "toolsinbox-lang";
  var FEEDBACK_API_URL = "https://toolsinbox-feedback.typolang-workers.workers.dev";

  var REPOS = {
    typomm: {
      name: "Typomm",
      url: "https://github.com/imredcat/Typomm/issues/new"
    },
    snagmedia: {
      name: "SnagMedia",
      url: "https://github.com/imredcat/SnagMedia/issues/new"
    }
  };

  var T = {
    ko: {
      "nav.download": "다운로드",
      "nav.feedback": "의견 접수",
      "nav.allApps": "전체 앱",
      "nav.langLabel": "언어 선택",
      "hero.title": "꼭 필요한 도구만,<br />군더더기 없이.",
      "hero.lead": "문서 편집을 위한 초경량 마크다운 에디터 Typomm과 웹 미디어 탐색·캡쳐·편집을 하나로 담은 SnagMedia를 배포합니다.",
      "hero.ctaSnag": "SnagMedia 받기",
      "hero.ctaTypo": "Typomm 받기",
      "hero.typoMeta": "실시간 WYSIWYG 마크다운 에디터",
      "hero.snagMeta": "내장 브라우저 · 화면 캡쳐 · 오디오/이미지 편집기",
      "dir.title": "배포 중인 애플리케이션",
      "dir.lead": "macOS Apple Silicon 및 Windows 64-bit 설치 패키지를 제공합니다.",
      "dir.typoDesc": "로컬 마크다운 문서를 지연 없이 열고 실시간으로 편집하는 초경량 마크다운 에디터입니다.<br />WYSIWYG 미리보기와 소스 코드 편집을 한 창에서 빠르게 전환할 수 있습니다.",
      "dir.snagDesc": "내장 웹 브라우저, 자동 소리 감지 녹음, 전체·영역 화면 캡쳐, 오디오·비디오·이미지 다중 탭 편집<br />기능을 하나로 묶은 미디어 유틸리티입니다.",
      "dir.downloadPage": "다운로드 페이지",
      "dir.winPortTag": "Windows 64-bit (설치형, 포터블)",
      "notes.macTitle": "macOS 설치 참고",
      "notes.macBody": "각 앱 페이지에서 DMG 이미지를 직접 내려받거나, 터미널 <code>install.sh</code> 스크립트를 통해 <code>/Applications</code> 설치 및 Gatekeeper 격리 해제를 한 번에 진행할 수 있습니다.",
      "notes.winTitle": "Windows 설치 참고",
      "notes.winBody": "64-bit 설치 파일 실행 시 SmartScreen 보호 창이 표시되면 <strong>추가 정보 → 실행</strong>을 선택하면 설치가 정상적으로 진행됩니다.",
      "fb.title": "의견 및 버그 접수",
      "fb.lead": "앱 사용 중 발견한 버그나 개선 의견을 보내주시면 해당 앱의 GitHub 저장소 Issue에 등록됩니다.",
      "fb.appLabel": "대상 앱",
      "fb.typeLabel": "유형",
      "fb.typeBug": "버그 제보",
      "fb.typeEnhancement": "기능 제안",
      "fb.typeQuestion": "기타 의견",
      "fb.titleLabel": "제목",
      "fb.titlePlaceholder": "예: macOS에서 창 크기 조절 시 화면이 깜빡입니다",
      "fb.bodyLabel": "내용",
      "fb.bodyPlaceholder": "사용 중인 OS, 앱 버전, 재현 방법 또는 제안 내용을 자세히 적어주세요.",
      "fb.hint": "제출 시 로그인 없이 선택한 앱의 GitHub Issue에 바로 등록됩니다.",
      "fb.submit": "GitHub Issue로 접수하기",
      "fb.sending": "접수 중...",
      "fb.success": "접수가 완료되었습니다.",
      "fb.viewIssue": "등록된 Issue 보기",
      "fb.error": "접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
      "fb.captchaError": "봇 방지 확인을 완료한 뒤 다시 시도해 주세요.",
      "app.recommended": "권장",
      "app.portable": "무설치 실행",
      "app.winPortable": "Windows (포터블)",
      "app.macBtn": "macOS 다운로드 (.dmg)",
      "app.winExeBtn": "Windows 다운로드 (.exe)",
      "app.winMsiBtn": "Windows 다운로드 (.msi)",
      "app.winPortBtn": "포터블 다운로드 (.exe)",
      "app.oneClickTitle": "macOS 원클릭 자동 설치 / 업그레이드 (권장)",
      "app.oneClickTag": "Gatekeeper 손상 경고 방지",
      "app.copy": "복사",
      "app.copied": "복사됨!",
      "app.guideTitle": "설치 안내",
      "app.reportLink": "의견 / 버그 제보",
      "typo.subtitle": "초고속·초경량 실시간 마크다운 에디터",
      "typo.changelogTitle": "v0.2.49 주요 변경 사항",
      "snag.subtitle": "내장 웹 브라우저 · 화면 캡쳐 · 자동 소리 감지 녹음 · 오디오/이미지 편집기",
      "snag.featuresTitle": "v0.1.11 주요 기능"
    },
    en: {
      "nav.download": "Downloads",
      "nav.feedback": "Feedback",
      "nav.allApps": "All Apps",
      "nav.langLabel": "Language",
      "hero.title": "Only the tools you need,<br />nothing extra.",
      "hero.lead": "Lightweight Markdown editor Typomm for fast document editing, and SnagMedia for browsing, capturing, and editing media in one place.",
      "hero.ctaSnag": "Get SnagMedia",
      "hero.ctaTypo": "Get Typomm",
      "hero.typoMeta": "Real-time WYSIWYG Markdown Editor",
      "hero.snagMeta": "Built-in Browser · Screen Capture · Audio & Image Editor",
      "dir.title": "Applications",
      "dir.lead": "Installers available for macOS Apple Silicon and Windows 64-bit.",
      "dir.typoDesc": "An ultra-lightweight Markdown editor that opens local documents instantly and edits in real time.<br />Switch seamlessly between WYSIWYG preview and source code in one window.",
      "dir.snagDesc": "An all-in-one media utility combining a built-in browser, auto audio-sensing recording, full & region screen capture, and multi-tab editing<br />for audio, video, and images.",
      "dir.downloadPage": "Download Page",
      "dir.winPortTag": "Windows 64-bit (Installer, Portable)",
      "notes.macTitle": "macOS Installation Note",
      "notes.macBody": "Download the DMG image on each app page, or run the terminal <code>install.sh</code> script to install into <code>/Applications</code> and clear Gatekeeper quarantine at once.",
      "notes.winTitle": "Windows Installation Note",
      "notes.winBody": "If Windows SmartScreen appears when running the 64-bit installer, choose <strong>More info → Run anyway</strong> to continue.",
      "fb.title": "Feedback & Bug Reports",
      "fb.lead": "Report bugs or share suggestions. Your submission opens directly as a GitHub Issue in the selected app repository.",
      "fb.appLabel": "Application",
      "fb.typeLabel": "Type",
      "fb.typeBug": "Bug Report",
      "fb.typeEnhancement": "Feature Request",
      "fb.typeQuestion": "General Feedback",
      "fb.titleLabel": "Title",
      "fb.titlePlaceholder": "e.g. Window flickers when resizing on macOS",
      "fb.bodyLabel": "Details",
      "fb.bodyPlaceholder": "Please describe your OS, app version, steps to reproduce, or your suggestion.",
      "fb.hint": "Submissions are posted directly as a GitHub Issue without requiring a login.",
      "fb.submit": "Submit via GitHub Issue",
      "fb.sending": "Submitting...",
      "fb.success": "Your feedback has been submitted.",
      "fb.viewIssue": "View Issue",
      "fb.error": "Failed to submit feedback. Please try again later.",
      "fb.captchaError": "Please complete the bot verification check and try again.",
      "app.recommended": "Recommended",
      "app.portable": "Portable",
      "app.winPortable": "Windows (Portable)",
      "app.macBtn": "Download for macOS (.dmg)",
      "app.winExeBtn": "Download for Windows (.exe)",
      "app.winMsiBtn": "Download for Windows (.msi)",
      "app.winPortBtn": "Download Portable (.exe)",
      "app.oneClickTitle": "macOS One-Click Install / Upgrade (Recommended)",
      "app.oneClickTag": "Bypass Gatekeeper Warning",
      "app.copy": "Copy",
      "app.copied": "Copied!",
      "app.guideTitle": "Installation Guide",
      "app.reportLink": "Report Bug / Feedback",
      "typo.subtitle": "Fast, Ultra-lightweight Real-time Markdown Editor",
      "typo.changelogTitle": "What's New in v0.2.49",
      "snag.subtitle": "Built-in Browser · Screen Capture · Auto Audio Recording · Audio & Image Editor",
      "snag.featuresTitle": "Key Features in v0.1.11"
    },
    ja: {
      "nav.download": "ダウンロード",
      "nav.feedback": "ご意見・バグ報告",
      "nav.allApps": "アプリ一覧",
      "nav.langLabel": "言語選択",
      "hero.title": "必要な機能だけを、<br />シンプルに。",
      "hero.lead": "超軽量リアルタイムMarkdownエディタ「Typomm」と、Webメディアの閲覧・キャプチャ・編集をひとつにまとめた「SnagMedia」を配布しています。",
      "hero.ctaSnag": "SnagMedia を入手",
      "hero.ctaTypo": "Typomm を入手",
      "hero.typoMeta": "リアルタイム WYSIWYG Markdownエディタ",
      "hero.snagMeta": "内蔵ブラウザ · 画面キャプチャ · 音声/画像エディタ",
      "dir.title": "配布中のアプリケーション",
      "dir.lead": "macOS Apple Silicon および Windows 64-bit 向けパッケージを提供しています。",
      "dir.typoDesc": "ローカルのMarkdown文書を遅延なく開き、リアルタイムに編集できる超軽量エディタです。<br />WYSIWYGプレビューとソース編集を1つのウィンドウで素早く切り替えられます。",
      "dir.snagDesc": "内蔵Webブラウザ、自動音声検出録音、全体・範囲画面キャプチャ、音声・動画・画像のマルチタブ編集<br />機能をひとつにまとめたメディアユーティリティです。",
      "dir.downloadPage": "ダウンロードページ",
      "dir.winPortTag": "Windows 64-bit (インストーラー / ポータブル)",
      "notes.macTitle": "macOS インストール案内",
      "notes.macBody": "各アプリページからDMGを直接ダウンロードするか、ターミナルの <code>install.sh</code> スクリプトで <code>/Applications</code> への導入とGatekeeper隔離解除を一度に行えます。",
      "notes.winTitle": "Windows インストール案内",
      "notes.winBody": "64-bitインストーラー実行時にSmartScreen画面が表示された場合は、<strong>詳細情報 → 実行</strong>を選択してください。",
      "fb.title": "ご意見・バグ報告",
      "fb.lead": "バグ報告や改善要望をお送りいただくと、対象アプリのGitHubリポジトリのIssueとして登録できます。",
      "fb.appLabel": "対象アプリ",
      "fb.typeLabel": "種別",
      "fb.typeBug": "バグ報告",
      "fb.typeEnhancement": "機能リクエスト",
      "fb.typeQuestion": "その他のご意見",
      "fb.titleLabel": "タイトル",
      "fb.titlePlaceholder": "例: macOSでウィンドウサイズ変更時にちらつきます",
      "fb.bodyLabel": "詳細",
      "fb.bodyPlaceholder": "ご利用のOS、アプリバージョン、再現手順やご提案内容をご記入ください。",
      "fb.hint": "送信すると、ログイン不要で選択したアプリのGitHub Issueに直接登録されます。",
      "fb.submit": "GitHub Issue で報告する",
      "fb.sending": "送信中...",
      "fb.success": "受付が完了しました。",
      "fb.viewIssue": "登録されたIssueを見る",
      "fb.error": "送信中にエラーが発生しました。しばらくしてから再度お試しください。",
      "fb.captchaError": "ボット防止認証を完了してから再度お試しください。",
      "app.recommended": "推奨",
      "app.portable": "インストール不要",
      "app.winPortable": "Windows (ポータブル)",
      "app.macBtn": "macOS ダウンロード (.dmg)",
      "app.winExeBtn": "Windows ダウンロード (.exe)",
      "app.winMsiBtn": "Windows ダウンロード (.msi)",
      "app.winPortBtn": "ポータブル ダウンロード (.exe)",
      "app.oneClickTitle": "macOS ワンクリック自動インストール / 更新 (推奨)",
      "app.oneClickTag": "Gatekeeper 警告を回避",
      "app.copy": "コピー",
      "app.copied": "コピーしました!",
      "app.guideTitle": "インストール手順",
      "app.reportLink": "ご意見・バグ報告",
      "typo.subtitle": "超高速・超軽量リアルタイム Markdown エディタ",
      "typo.changelogTitle": "v0.2.49 主な変更点",
      "snag.subtitle": "内蔵ブラウザ · 画面キャプチャ · 自動音声録音 · 音声/画像エディタ",
      "snag.featuresTitle": "v0.1.11 主な機能"
    },
    zh: {
      "nav.download": "下载",
      "nav.feedback": "意见反馈",
      "nav.allApps": "全部应用",
      "nav.langLabel": "选择语言",
      "hero.title": "只保留核心工具，<br />简洁纯粹。",
      "hero.lead": "提供超轻量级实时 Markdown 编辑器 Typomm，以及集网页媒体浏览、屏幕截图与音视频图像编辑于一体的 SnagMedia。",
      "hero.ctaSnag": "获取 SnagMedia",
      "hero.ctaTypo": "获取 Typomm",
      "hero.typoMeta": "实时所见即所得 Markdown 编辑器",
      "hero.snagMeta": "内置浏览器 · 屏幕截图 · 音频/图像编辑器",
      "dir.title": "已发布的应用",
      "dir.lead": "提供 macOS Apple Silicon 与 Windows 64-bit 安装包。",
      "dir.typoDesc": "可零延迟打开本地 Markdown 文档并实时编辑的超轻量级编辑器。<br />可在同一窗口内快速切换所见即所得预览与源码编辑。",
      "dir.snagDesc": "将内置网页浏览器、自动声音检测录音、全屏/区域截图以及音视频与图像多标签页编辑<br />功能融为一体的媒体工具。",
      "dir.downloadPage": "下载页面",
      "dir.winPortTag": "Windows 64-bit (安装版 / 便携版)",
      "notes.macTitle": "macOS 安装说明",
      "notes.macBody": "可在各应用页面直接下载 DMG 镜像，或通过终端运行 <code>install.sh</code> 脚本一键完成 <code>/Applications</code> 安装及 Gatekeeper 隔离属性清除。",
      "notes.winTitle": "Windows 安装说明",
      "notes.winBody": "运行 64 位安装包时如出现 SmartScreen 提示，请选择<strong>更多信息 → 仍要运行</strong>即可继续安装。",
      "fb.title": "意见与 Bug 反馈",
      "fb.lead": "提交使用中发现的 Bug 或改进建议，内容将直接跳转至对应应用 GitHub 仓库的 Issue 页面保存。",
      "fb.appLabel": "目标应用",
      "fb.typeLabel": "类型",
      "fb.typeBug": "Bug 反馈",
      "fb.typeEnhancement": "功能建议",
      "fb.typeQuestion": "其他意见",
      "fb.titleLabel": "标题",
      "fb.titlePlaceholder": "例如：在 macOS 上调整窗口大小时画面闪烁",
      "fb.bodyLabel": "详细内容",
      "fb.bodyPlaceholder": "请填写操作系统、应用版本、复现步骤或具体建议。",
      "fb.hint": "提交后无需登录即可直接创建对应应用的 GitHub Issue。",
      "fb.submit": "提交至 GitHub Issue",
      "fb.sending": "提交中...",
      "fb.success": "提交成功。",
      "fb.viewIssue": "查看 Issue",
      "fb.error": "提交失败，请稍后重试。",
      "fb.captchaError": "请先完成人机验证后再试。",
      "app.recommended": "推荐",
      "app.portable": "免安装便携版",
      "app.winPortable": "Windows (便携版)",
      "app.macBtn": "macOS 下载 (.dmg)",
      "app.winExeBtn": "Windows 下载 (.exe)",
      "app.winMsiBtn": "Windows 下载 (.msi)",
      "app.winPortBtn": "便携版下载 (.exe)",
      "app.oneClickTitle": "macOS 一键自动安装 / 升级 (推荐)",
      "app.oneClickTag": "避免 Gatekeeper 损坏提示",
      "app.copy": "复制",
      "app.copied": "已复制!",
      "app.guideTitle": "安装指南",
      "app.reportLink": "意见 / Bug 反馈",
      "typo.subtitle": "超快、超轻量实时 Markdown 编辑器",
      "typo.changelogTitle": "v0.2.49 主要更新",
      "snag.subtitle": "内置浏览器 · 屏幕截图 · 自动声音录制 · 音频/图像编辑器",
      "snag.featuresTitle": "v0.1.11 主要功能"
    },
    es: {
      "nav.download": "Descargas",
      "nav.feedback": "Comentarios",
      "nav.allApps": "Todas las apps",
      "nav.langLabel": "Idioma",
      "hero.title": "Solo lo esencial,<br />sin rodeos.",
      "hero.lead": "Distribuimos Typomm, un editor Markdown ultraligero, y SnagMedia, una utilidad todo en uno para navegar, capturar y editar medios.",
      "hero.ctaSnag": "Obtener SnagMedia",
      "hero.ctaTypo": "Obtener Typomm",
      "hero.typoMeta": "Editor Markdown WYSIWYG en tiempo real",
      "hero.snagMeta": "Navegador integrado · Captura de pantalla · Editor de audio/imagen",
      "dir.title": "Aplicaciones disponibles",
      "dir.lead": "Instaladores disponibles para macOS Apple Silicon y Windows de 64 bits.",
      "dir.typoDesc": "Un editor Markdown ultraligero que abre documentos locales al instante y edita en tiempo real.<br />Alterna rápidamente entre vista WYSIWYG y código fuente en la misma ventana.",
      "dir.snagDesc": "Una utilidad multimedia con navegador integrado, grabación por detección de audio, captura de pantalla completa o por área y edición multipestaña<br />de audio, video e imágenes.",
      "dir.downloadPage": "Página de descarga",
      "dir.winPortTag": "Windows 64-bit (Instalador, Portátil)",
      "notes.macTitle": "Nota de instalación en macOS",
      "notes.macBody": "Descarga el archivo DMG desde cada página o ejecuta el script <code>install.sh</code> en la terminal para instalar en <code>/Applications</code> y quitar la cuarentena de Gatekeeper.",
      "notes.winTitle": "Nota de instalación en Windows",
      "notes.winBody": "Si aparece SmartScreen al abrir el instalador de 64 bits, selecciona <strong>Más información → Ejecutar de todas formas</strong>.",
      "fb.title": "Comentarios y reporte de errores",
      "fb.lead": "Envía errores o sugerencias. Tu reporte se abrirá directamente como un Issue en el repositorio de GitHub de la app elegida.",
      "fb.appLabel": "Aplicación",
      "fb.typeLabel": "Tipo",
      "fb.typeBug": "Reporte de error",
      "fb.typeEnhancement": "Sugerencia",
      "fb.typeQuestion": "Comentario general",
      "fb.titleLabel": "Título",
      "fb.titlePlaceholder": "Ej.: La ventana parpadea al redimensionar en macOS",
      "fb.bodyLabel": "Detalles",
      "fb.bodyPlaceholder": "Indica tu sistema operativo, versión de la app, pasos para reproducir o tu sugerencia.",
      "fb.hint": "Al enviar se creará el GitHub Issue en la app seleccionada sin iniciar sesión.",
      "fb.submit": "Enviar como GitHub Issue",
      "fb.sending": "Enviando...",
      "fb.success": "Tu comentario ha sido enviado.",
      "fb.viewIssue": "Ver Issue",
      "fb.error": "Error al enviar. Inténtalo de nuevo más tarde.",
      "fb.captchaError": "Completa la verificación antibots e inténtalo de nuevo.",
      "app.recommended": "Recomendado",
      "app.portable": "Portátil",
      "app.winPortable": "Windows (Portátil)",
      "app.macBtn": "Descargar para macOS (.dmg)",
      "app.winExeBtn": "Descargar para Windows (.exe)",
      "app.winMsiBtn": "Descargar para Windows (.msi)",
      "app.winPortBtn": "Descargar Portátil (.exe)",
      "app.oneClickTitle": "Instalación / actualización en 1 clic para macOS (Recomendado)",
      "app.oneClickTag": "Evita aviso de Gatekeeper",
      "app.copy": "Copiar",
      "app.copied": "¡Copiado!",
      "app.guideTitle": "Guía de instalación",
      "app.reportLink": "Reportar error / Opinión",
      "typo.subtitle": "Editor Markdown en tiempo real rápido y ultraligero",
      "typo.changelogTitle": "Novedades en v0.2.49",
      "snag.subtitle": "Navegador integrado · Captura · Grabación automática · Editor de audio/imagen",
      "snag.featuresTitle": "Funciones principales en v0.1.11"
    }
  };

  function detectLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var nav = (navigator.language || "ko").toLowerCase().slice(0, 2);
    return SUPPORTED.indexOf(nav) !== -1 ? nav : "ko";
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "ko";
    var dict = T[lang] || T.ko;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    var select = document.getElementById("lang-select");
    if (select && select.value !== lang) select.value = lang;
  }

  function initFeedback() {
    var form = document.getElementById("feedback-form");
    if (!form) return;

    var appSel = document.getElementById("fb-app");
    var typeSel = document.getElementById("fb-type");
    var titleInput = document.getElementById("fb-title");
    var bodyInput = document.getElementById("fb-body");
    var submitBtn = document.getElementById("fb-submit");
    var statusEl = document.getElementById("feedback-status");

    var params = new URLSearchParams(window.location.search);
    var presetApp = params.get("app");
    if (presetApp && REPOS[presetApp] && appSel) {
      appSel.value = presetApp;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var appKey = appSel ? appSel.value : "typomm";
      var repo = REPOS[appKey] || REPOS.typomm;
      var typeVal = typeSel ? typeSel.value : "bug";
      var typeText = typeSel && typeSel.options[typeSel.selectedIndex] ? typeSel.options[typeSel.selectedIndex].text : typeVal;
      var title = (titleInput ? titleInput.value : "").trim();
      var detail = (bodyInput ? bodyInput.value : "").trim();
      if (!title || !detail) return;

      var lang = document.documentElement.lang || "ko";
      var dict = T[lang] || T.ko;
      var ua = navigator.userAgent || "Unknown";
      var fullTitle = "[" + typeText + "] " + title;
      var bodyText =
        "### App\n" + repo.name + "\n\n" +
        "### Type\n" + typeText + "\n\n" +
        "### Description\n" + detail + "\n\n" +
        "### Environment\n- Language: " + lang + "\n- User-Agent: `" + ua + "`\n";

      if (FEEDBACK_API_URL) {
        var tokenInput = form.querySelector('input[name="cf-turnstile-response"]');
        var turnstileToken = tokenInput ? tokenInput.value : "";
        if (!turnstileToken) {
          if (statusEl) {
            statusEl.className = "feedback-status feedback-status--err is-visible";
            statusEl.textContent = dict["fb.captchaError"];
          }
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = dict["fb.sending"];
        }
        if (statusEl) {
          statusEl.className = "feedback-status";
          statusEl.textContent = "";
        }

        fetch(FEEDBACK_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            app: appKey,
            type: typeVal,
            title: fullTitle,
            body: bodyText,
            turnstileToken: turnstileToken
          })
        })
          .then(function (res) {
            if (!res.ok) throw new Error("HTTP " + res.status);
            return res.json();
          })
          .then(function (data) {
            form.reset();
            if (appSel) appSel.value = appKey;
            if (statusEl) {
              statusEl.className = "feedback-status feedback-status--ok is-visible";
              statusEl.textContent = dict["fb.success"] + " ";
              if (data && data.html_url) {
                var a = document.createElement("a");
                a.href = data.html_url;
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                a.textContent = dict["fb.viewIssue"] + (data.number ? " (#" + data.number + ")" : "");
                statusEl.appendChild(a);
              }
            }
          })
          .catch(function () {
            if (statusEl) {
              statusEl.className = "feedback-status feedback-status--err is-visible";
              statusEl.textContent = dict["fb.error"];
            }
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = dict["fb.submit"];
            }
            if (window.turnstile && typeof window.turnstile.reset === "function") {
              window.turnstile.reset("#turnstile-widget");
            }
          });
        return;
      }

      var issueUrl =
        repo.url +
        "?title=" + encodeURIComponent(fullTitle) +
        "&body=" + encodeURIComponent(bodyText) +
        "&labels=" + encodeURIComponent(typeVal);

      window.open(issueUrl, "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var currentLang = detectLang();
    applyLang(currentLang);

    var select = document.getElementById("lang-select");
    if (select) {
      select.addEventListener("change", function () {
        var next = select.value;
        applyLang(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (e) {}
      });
    }

    window.addEventListener("storage", function (e) {
      if (e.key === STORAGE_KEY && e.newValue && SUPPORTED.indexOf(e.newValue) !== -1) {
        applyLang(e.newValue);
      }
    });

    initFeedback();
  });
})();
