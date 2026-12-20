/* =========================================================
   Stitch Canton — 页面行为（一般不需要修改这个文件）
   负责：语言切换 → 读取 content.js → 生成画廊 → 控制档案弹窗
   ========================================================= */

(function () {
  var I18N = window.I18N || {};
  var SITE = window.SITE || {};
  var WORKS = window.WORKS || [];
  var LANGS = ["en", "zh", "ja"];
  var HTML_LANG = { en: "en", zh: "zh-CN", ja: "ja" };
  var STORAGE_KEY = "stitchcanton-lang";
  var currentLang = "en";
  var currentIndex = 0;

  var gallery = document.getElementById("gallery");
  var modal = document.getElementById("modal");

  function $(id) { return document.getElementById(id); }

  function t(key) {
    var dict = I18N[currentLang] || I18N.en || {};
    return dict[key] != null ? dict[key] : key;
  }

  // 防止内容里的特殊符号破坏页面
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return "en";
  }

  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function applyStaticText() {
    document.documentElement.lang = HTML_LANG[currentLang] || "en";
    document.title = t("docTitle");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("docDesc"));

    // 带 data-i18n 的普通文字
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    // 需要翻译的无障碍标签
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    // 图片替代文字
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    // 语言按钮高亮
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === currentLang);
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === currentLang ? "true" : "false");
    });

    // 文件中较长的段落
    $("hero-intro").textContent = t("heroIntro");
    $("about-text").textContent = t("aboutText");
    $("footer-note").textContent = t("footerNote");
    $("author").textContent = SITE.author || "Leah / 棱长总和";
    $("year").textContent = new Date().getFullYear();
  }

  function workText(work) {
    return (work.i18n && (work.i18n[currentLang] || work.i18n.en)) || {};
  }

  function buildGallery() {
    if (!gallery) return;
    gallery.innerHTML = "";

    if (!WORKS.length) {
      gallery.innerHTML = '<p class="muted">' + esc(t("emptyGallery")) + "</p>";
      return;
    }

    WORKS.forEach(function (work, index) {
      var text = workText(work);
      var card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.setAttribute("aria-label", t("viewAria") + " " + (work.id || index + 1) + "：" + (text.title || ""));

      var ratioClass = work.ratio === "4:3" ? "ratio-4-3" : "ratio-3-4";
      var tags = Array.isArray(text.tags) ? text.tags.join(" / ") : (text.tags || "—");

      card.innerHTML =
        '<div class="thumb ' + ratioClass + '">' +
          '<img src="' + esc(work.image) + '" alt="' + esc(text.title) + '" loading="lazy">' +
          '<span class="thumb-stamp">NO.' + esc(work.id) + '</span>' +
        '</div>' +
        '<div class="card-meta">' +
          '<div class="card-row"><span class="card-index">NO.' + esc(work.id) + '</span>' +
          '<span class="card-date">' + esc(work.date) + '</span></div>' +
          '<h3 class="card-title">' + esc(text.title) + '</h3>' +
          '<p class="card-location">' + esc(text.location) + '</p>' +
          '<p class="card-excerpt">' + esc(text.excerpt) + '</p>' +
          '<span class="card-cta">' + esc(t("viewDossier")) + ' ↗</span>' +
        '</div>';

      card.addEventListener("click", function () { openModal(index); });
      gallery.appendChild(card);
    });
  }

  function fillModal(work) {
    var text = workText(work);
    $("modal-img").src = work.image || "";
    $("modal-img").alt = text.title || "";
    $("modal-index").textContent = t("archiveLabel") + " " + (work.id || "000");
    $("modal-title").textContent = text.title || "";
    $("modal-date").textContent = work.date || "—";
    $("modal-location").textContent = text.location || "—";
    $("modal-ratio").textContent = work.ratio || "3:4";
    $("modal-ratio-text").textContent = work.ratio || "—";
    $("modal-tags").textContent = Array.isArray(text.tags) ? text.tags.join(" / ") : (text.tags || "—");
    $("modal-thought").textContent = text.thought || "";
  }

  function openModal(index) {
    if (!WORKS.length) return;
    currentIndex = (index + WORKS.length) % WORKS.length;
    fillModal(WORKS[currentIndex]);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function step(direction) {
    openModal(currentIndex + direction);
  }

  function setLanguage(lang) {
    if (LANGS.indexOf(lang) === -1) return;
    currentLang = lang;
    saveLang(lang);
    applyStaticText();
    buildGallery();
    if (modal.classList.contains("is-open") && WORKS[currentIndex]) {
      fillModal(WORKS[currentIndex]);
    }
  }

  // 语言按钮
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  // 关闭弹窗：关闭按钮 / 点背景 / Esc；左右方向键切换
  modal.addEventListener("click", function (event) {
    if (event.target.hasAttribute("data-close")) closeModal();
  });
  $("prev-btn").addEventListener("click", function () { step(-1); });
  $("next-btn").addEventListener("click", function () { step(1); });
  document.addEventListener("keydown", function (event) {
    if (!modal.classList.contains("is-open")) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  // 初始化：默认英文，读取上次的选择
  currentLang = getSavedLang();
  applyStaticText();
  buildGallery();
})();
