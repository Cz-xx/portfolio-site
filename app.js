// Bilingual toggle / 中英双语切换 (no dependencies)
(function () {
  var lang = localStorage.getItem("portfolio-lang") || "zh";
  var btn = document.getElementById("langBtn");
  function apply(next) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-zh]").forEach(function (el) {
      el.textContent = el.getAttribute(lang === "zh" ? "data-zh" : "data-en");
    });
    btn.textContent = lang === "zh" ? "EN" : "中文";
    localStorage.setItem("portfolio-lang", lang);
  }
  btn.addEventListener("click", function () { apply(lang === "zh" ? "en" : "zh"); });
  apply(lang);
})();
