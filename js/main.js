/* 全局交互脚本：移动端折叠导航、首页分组切换与站内即时搜索（纯原生 JS，兼容 file:// 与 HTTPS） */
(function () {
  var rootPrefix = document.body.getAttribute("data-root") || ".";

  function resolvePath(relPath) {
    if (rootPrefix === ".") return relPath;
    return rootPrefix.replace(/\/+$/, "") + "/" + relPath.replace(/^\/+/, "");
  }

  // 1. Mobile Navigation Drawer
  var menuBtn = document.getElementById("mobile-menu-btn");
  var mainNav = document.getElementById("main-nav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("is-open", !expanded);
    });
  }

  // 2. Homepage Brand Tier Tabs (if present)
  var homeTabs = document.querySelectorAll("[data-tier-tab]");
  var homeRows = document.querySelectorAll("[data-tier-item]");
  if (homeTabs.length && homeRows.length) {
    homeTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var tier = tab.getAttribute("data-tier-tab");
        homeTabs.forEach(function (t) {
          t.setAttribute("aria-pressed", String(t === tab));
        });
        homeRows.forEach(function (row) {
          var tags = (row.getAttribute("data-tier-item") || "").split(",");
          row.classList.toggle("is-hidden", tier !== "all" && tags.indexOf(tier) === -1);
        });
      });
    });
  }

  // 3. Global Search Modal
  var searchBtn = document.getElementById("open-search-btn");
  var mobileSearchBtn = document.getElementById("mobile-search-trigger");
  var modal = document.getElementById("search-modal");
  var closeBtn = document.getElementById("close-search-btn");
  var input = document.getElementById("site-search-input");
  var resultsBox = document.getElementById("site-search-results");

  function renderSearchResults(query) {
    if (!resultsBox || !window.SITE_SEARCH_INDEX) return;
    var q = (query || "").trim().toLowerCase();
    var items = window.SITE_SEARCH_INDEX;
    var filtered = q
      ? items.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.desc.toLowerCase().indexOf(q) !== -1 ||
            item.type.toLowerCase().indexOf(q) !== -1
          );
        })
      : items.slice(0, 10);

    if (filtered.length === 0) {
      resultsBox.innerHTML =
        '<div class="empty-state">未找到与“' +
        q.replace(/[<>&"]/g, "") +
        '”匹配的页面或品牌资料，请尝试搜索：微风网络、飞猫云、隐形人、IEPL、性价比、Clash。</div>';
      return;
    }

    resultsBox.innerHTML = filtered
      .slice(0, 14)
      .map(function (item) {
        return (
          '<a class="search-item" href="' +
          resolvePath(item.path) +
          '">' +
          '<span class="search-item-title">[' +
          item.type +
          "] " +
          item.title +
          "</span>" +
          '<span class="search-item-desc">' +
          item.desc +
          "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  function openModal() {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    renderSearchResults(input ? input.value : "");
    if (input) setTimeout(function () { input.focus(); }, 30);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (searchBtn && modal) {
    searchBtn.addEventListener("click", openModal);
  }
  if (mobileSearchBtn && modal) {
    mobileSearchBtn.addEventListener("click", openModal);
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }
  if (input) {
    input.addEventListener("input", function () {
      renderSearchResults(input.value);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (modal && modal.classList.contains("is-open")) closeModal();
      closeContactModal();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openModal();
    }
  });

  // 4. Global Contact Modal & One-Click Copy
  var contactBtn = document.getElementById("open-contact-btn");
  var contactModal = document.getElementById("contact-modal");
  var closeContactBtn = document.getElementById("close-contact-btn");

  function openContactModal() {
    if (!contactModal) return;
    if (modal && modal.classList.contains("is-open")) closeModal();
    contactModal.classList.add("is-open");
    contactModal.setAttribute("aria-hidden", "false");
  }

  function closeContactModal() {
    if (!contactModal) return;
    contactModal.classList.remove("is-open");
    contactModal.setAttribute("aria-hidden", "true");
  }

  if (contactBtn && contactModal) {
    contactBtn.addEventListener("click", openContactModal);
  }
  if (closeContactBtn) {
    closeContactBtn.addEventListener("click", closeContactModal);
  }
  if (contactModal) {
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) closeContactModal();
    });
  }

  document.querySelectorAll("[data-copy-text]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy-text") || "";
      if (!text) return;
      var origLabel = btn.getAttribute("data-orig-label") || btn.textContent;
      btn.setAttribute("data-orig-label", origLabel);

      function markCopied() {
        btn.textContent = "已复制 ✓";
        setTimeout(function () {
          btn.textContent = origLabel;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function () {
          fallbackCopy(text, markCopied);
        });
      } else {
        fallbackCopy(text, markCopied);
      }
    });
  });

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } catch (err) {
      // Ignore if clipboard blocked
    }
    document.body.removeChild(ta);
  }
})();
