/* Accessibility menu - the same one as omerdotan.com (its oymer.js). */
(function () {
  function setupAccessibility() {
    var S = {};
    try { S = JSON.parse(localStorage.getItem("tripsA11y") || "{}"); } catch (e) { S = {}; }
    var css = document.createElement("style");
    css.textContent =
      "html.a11y-contrast{filter:contrast(1.35)}" +
      "html.a11y-gray{filter:grayscale(1)}" +
      "html.a11y-contrast.a11y-gray{filter:contrast(1.35) grayscale(1)}" +
      "html.a11y-links a{text-decoration:underline !important;background:#fff3cd !important;color:#7a4d00 !important}" +
      "html.a11y-nomotion *{animation:none !important;transition:none !important}" +
      ".oymer-a11y-btn{position:fixed;bottom:24px;left:24px;z-index:99998;width:56px;height:56px;border-radius:50%;background:#7c3aed;color:#fff;border:none;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer;display:flex;align-items:center;justify-content:center}" +
      ".oymer-a11y-panel{position:fixed;bottom:90px;left:24px;z-index:99999;width:260px;background:#fff;color:#1e293b;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.25);padding:14px;display:none;direction:rtl;text-align:right;font-family:inherit}" +
      ".oymer-a11y-panel h4{margin:0 0 10px;font-size:16px;color:#7c3aed;font-weight:700}" +
      ".oymer-a11y-panel button.opt{display:flex;width:100%;align-items:center;gap:8px;justify-content:flex-start;margin:5px 0;padding:10px 12px;border:1px solid #e2e8f0;border-radius:9px;background:#f8fafc;cursor:pointer;font-size:14px;color:#1e293b}" +
      ".oymer-a11y-panel button.opt.on{background:#ede9fe;border-color:#c4b5fd;color:#6d28d9;font-weight:700}" +
      ".oymer-a11y-row{display:flex;gap:6px}.oymer-a11y-row button{flex:1}";
    document.head.appendChild(css);

    function apply() {
      var h = document.documentElement;
      h.classList.toggle("a11y-contrast", !!S.contrast);
      h.classList.toggle("a11y-gray", !!S.gray);
      h.classList.toggle("a11y-links", !!S.links);
      h.classList.toggle("a11y-nomotion", !!S.nomotion);
      h.style.fontSize = (100 + (S.font || 0) * 12) + "%";
      try { localStorage.setItem("tripsA11y", JSON.stringify(S)); } catch (e) {}
      refresh();
    }

    var btn = document.createElement("button");
    btn.className = "oymer-a11y-btn"; btn.setAttribute("aria-label", "תפריט נגישות");
    btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="1"></circle><path d="m18 19 1-7-6 1"></path><path d="m5 8 3-3 5.5 3-2.36 3.5"></path><path d="M4.24 14.5a5 5 0 0 0 6.88 6"></path><path d="M13.76 17.5a5 5 0 0 0-6.88-6"></path></svg>';

    var panel = document.createElement("div");
    panel.className = "oymer-a11y-panel";
    panel.innerHTML =
      '<h4>נגישות</h4>' +
      '<div class="oymer-a11y-row"><button class="opt" data-a="font-">א־ טקסט קטן</button><button class="opt" data-a="font+">א+ טקסט גדול</button></div>' +
      '<button class="opt" data-a="contrast">ניגודיות גבוהה</button>' +
      '<button class="opt" data-a="gray">גווני אפור</button>' +
      '<button class="opt" data-a="links">הדגשת קישורים</button>' +
      '<button class="opt" data-a="nomotion">עצירת אנימציות</button>' +
      '<button class="opt" data-a="reset" style="justify-content:center;background:#fee2e2;border-color:#fecaca;color:#b91c1c">איפוס</button>';

    function refresh() {
      panel.querySelectorAll("button.opt").forEach(function (b) {
        var a = b.getAttribute("data-a");
        if (["contrast", "gray", "links", "nomotion"].indexOf(a) > -1) b.classList.toggle("on", !!S[a]);
      });
    }

    panel.addEventListener("click", function (e) {
      var b = e.target.closest("button.opt"); if (!b) return;
      var a = b.getAttribute("data-a");
      if (a === "font+") S.font = Math.min((S.font || 0) + 1, 4);
      else if (a === "font-") S.font = Math.max((S.font || 0) - 1, -1);
      else if (a === "reset") S = {};
      else S[a] = !S[a];
      apply();
    });

    btn.addEventListener("click", function () {
      panel.style.display = panel.style.display === "block" ? "none" : "block";
    });
    document.addEventListener("click", function (e) {
      if (!panel.contains(e.target) && e.target !== btn && !btn.contains(e.target)) panel.style.display = "none";
    });

    document.body.appendChild(btn);
    document.body.appendChild(panel);
    apply();
  }
  if (document.body) setupAccessibility();
  else document.addEventListener("DOMContentLoaded", setupAccessibility);
})();
