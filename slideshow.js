/* Runs the picture slideshows of the copied WordPress pages (their own script is not copied). */
(function () {
  function start(box) {
    var list; try { list = JSON.parse(box.getAttribute("data-gallery")); } catch (e) { return; }
    if (!list || !list.length) return;
    var note = box.parentNode.querySelector(".jetpack-slideshow-noscript"); if (note) note.style.display = "none";
    // WordPress's own slideshow CSS gives the box a 20px border and an uneven padding (30px top, ~150px bottom):
    // that pushed the picture off-centre. The box is ours now: no padding, no border, the picture centred in it.
    box.style.cssText += ";position:relative!important;overflow:hidden;background:#222!important;box-sizing:border-box!important;" +
      "width:100%!important;height:auto!important;aspect-ratio:4/3;padding:0!important;border:0!important;margin:0 0 10px!important;border-radius:6px";
    var imgs = list.map(function (it, i) {
      var im = document.createElement("img");
      im.src = it.src; im.alt = it.alt || it.title || ""; im.loading = i ? "lazy" : "eager";
      im.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;margin:0;padding:0;border:0;opacity:" + (i ? 0 : 1) + ";transition:opacity .8s";
      box.appendChild(im); return im;
    });
    var cur = 0, timer = null, playing = box.getAttribute("data-autostart") !== "0";
    function show(n) { imgs[cur].style.opacity = 0; cur = (n + imgs.length) % imgs.length; imgs[cur].style.opacity = 1; }
    function play() { stop(); timer = setInterval(function () { show(cur + 1); }, 3500); playing = true; pp.textContent = "\u275A\u275A"; pp.setAttribute("aria-label", "\u05e2\u05e6\u05d9\u05e8\u05d4"); }
    function stop() { if (timer) clearInterval(timer); timer = null; playing = false; pp.textContent = "\u25B6"; pp.setAttribute("aria-label", "\u05d4\u05e4\u05e2\u05dc\u05d4"); }
    var bar = document.createElement("div");
    bar.style.cssText = "position:absolute;left:0;right:0;bottom:8px;display:flex;gap:8px;justify-content:center;direction:ltr;z-index:2";
    function btn(txt, label, fn) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.setAttribute("aria-label", label);
      b.style.cssText = "width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:14px;cursor:pointer;line-height:1";
      b.addEventListener("click", fn); bar.appendChild(b); return b;
    }
    btn("\u25C0", "\u05d4\u05e7\u05d5\u05d3\u05dd", function () { stop(); show(cur - 1); });
    var pp = btn("", "", function () { if (playing) stop(); else play(); });
    btn("\u25B6\uFE0E", "\u05d4\u05d1\u05d0", function () { stop(); show(cur + 1); });
    box.appendChild(bar);
    if (playing && !document.documentElement.classList.contains("a11y-nomotion")) play(); else stop();
  }
  function all() { Array.prototype.forEach.call(document.querySelectorAll(".jetpack-slideshow[data-gallery]"), start); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", all); else all();
})();
