/* 列表页分类与关键词即时筛选（纯渐进增强，所有链接均静态存在于 HTML 中） */
(function () {
  var pills = document.querySelectorAll("[data-filter-cat]");
  var searchInput = document.getElementById("hub-filter-input");
  var cards = document.querySelectorAll("[data-cat]");
  var countEl = document.getElementById("hub-filter-count");
  if (!cards.length) return;

  var activeCat = "all";

  function applyFilter() {
    var q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    var visible = 0;

    cards.forEach(function (card) {
      var cat = card.getAttribute("data-cat") || "";
      var text = card.textContent.toLowerCase();
      var matchCat = activeCat === "all" || cat === activeCat;
      var matchText = !q || text.indexOf(q) !== -1;
      var show = matchCat && matchText;
      card.classList.toggle("is-hidden", !show);
      if (show) visible++;
    });

    if (countEl) {
      countEl.textContent = "当前显示 " + visible + " / " + cards.length + " 篇";
    }
  }

  pills.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCat = btn.getAttribute("data-filter-cat") || "all";
      pills.forEach(function (p) {
        p.setAttribute("aria-pressed", String(p === btn));
      });
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }

  applyFilter();
})();
