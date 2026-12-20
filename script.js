/* =========================================================
   Stitch Canton — 页面行为（一般不需要修改这个文件）
   负责：语言切换 → 读取 content.js → 生成画廊 → 档案弹窗
   ========================================================= */

(function () {
  var I18N = window.I18N || {};
  var SITE = window.SITE || {};
  var WORKS = window.WORKS || [];
  var LANGS = ["en", "zh", "ja"];
  var HTML_LANG = { en: "en", zh: "zh-CN", ja: "ja" };
  var STORAGE_KEY = "stitchcanton-lang";

  // ⭐ 首页默认展示的档案编号（其余档案点按钮后展开）
  var FEATURED_IDS = [
    "01", "02", "03", "08", "09", "12", "13", "14", "18", "21",
    "22", "23", "26", "27", "29", "30", "33", "34", "36", "37",
    "38", "39", "41", "46", "47", "52", "55", "59", "65", "66",
    "70", "74", "76", "83"
  ];

  var currentLang = "en";
  var currentIndex = 0;      // 当前弹窗在「可见列表」中的位置
  var expanded = false;      // 是否已展开其他档案

  var gallery = document.getElementById("gallery");
  var modal = document.getElementById("modal");
  var expandBtn = document.getElementById("expand-btn");

  function $(id) { return document.getElementById(id); }

  function t(key) {
    var dict = I18N[currentLang] || I18N.en || {};
    return dict[key] != null ? dict[key] : key;
  }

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

  // 当前显示的档案列表
  function visibleWorks() {
    if (expanded) return WORKS;
    return WORKS.filter(function (w) { return FEATURED_IDS.indexOf(w.id) !== -1; });
  }

  function applyStaticText() {
    document.documentElement.lang = HTML_LANG[currentLang] || "en";
    document.title = t("docTitle");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("docDesc"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === currentLang);
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === currentLang ? "true" : "false");
    });

    $("hero-intro").textContent = t("heroIntro");
    $("about-text").textContent = t("aboutText");
    $("footer-note").textContent = t("footerNote");
    $("author").textContent = SITE.author || "Leah / 棱长总和";
    $("year").textContent = new Date().getFullYear();

    updateExpandBtn();
  }

  function updateExpandBtn() {
    if (!expandBtn) return;
    expandBtn.textContent = t(expanded ? "collapseArchives" : "expandArchives");
    expandBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
  }

  function workText(work) {
    return (work.i18n && (work.i18n[currentLang] || work.i18n.en)) || {};
  }

  function buildGallery() {
    if (!gallery) return;
    gallery.innerHTML = "";
    var list = visibleWorks();

    if (!list.length) {
      gallery.innerHTML = '<p class="muted">' + esc(t("emptyGallery")) + "</p>";
      return;
    }

    list.forEach(function (work, index) {
      var text = workText(work);
      var card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.setAttribute("aria-label", t("viewAria") + " " + (work.id || index + 1) + "：" + (text.title || ""));

      var ratioClass = work.ratio === "4:3" ? "ratio-4-3" : "ratio-3-4";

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
    $("modal-time").textContent = work.time || "—";
    $("modal-location").textContent = text.location || "—";
  }

  function openModal(index) {
    var list = visibleWorks();
    if (!list.length) return;
    currentIndex = (index + list.length) % list.length;
    fillModal(list[currentIndex]);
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
    var list = visibleWorks();
    if (modal.classList.contains("is-open") && list[currentIndex]) {
      fillModal(list[currentIndex]);
    }
  }

  // 语言按钮
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  // 展开 / 收起其他档案
  if (expandBtn) {
    expandBtn.addEventListener("click", function () {
      expanded = !expanded;
      if (modal.classList.contains("is-open")) closeModal();
      updateExpandBtn();
      buildGallery();
    });
  }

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
