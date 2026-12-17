(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("fog-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["ge", "#gear"], ["fl", "#fluids"], ["ru", "#rules"], ["sc", "#scenes"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the haze: one fixture over a dark stage; the beam only shows when there is something in the air */
  var hz = $("hzc");
  if (hz) {
    var g = hz.getContext("2d"), W = hz.width, H = hz.height, rng = $("hz-r"), out = $("hz-o");
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var level = 0, shown = 0, aim = 0.18, target = 0.18, t0 = performance.now(), last = 0;
    /* a soft cloud texture, drawn once, scrolled for drift */
    var tex = document.createElement("canvas"); tex.width = 256; tex.height = 192;
    var tg = tex.getContext("2d"), seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    tg.fillStyle = "#000"; tg.fillRect(0, 0, 256, 192);
    for (var k = 0; k < 180; k++) {
      var x = rnd() * 256, y = rnd() * 192, r = 14 + rnd() * 46, a = .05 + rnd() * .09;
      for (var ox = -256; ox <= 256; ox += 256) for (var oy = -192; oy <= 192; oy += 192) {
        var gr = tg.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        gr.addColorStop(0, "rgba(255,255,255," + a + ")"); gr.addColorStop(1, "rgba(255,255,255,0)");
        tg.fillStyle = gr; tg.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
      }
    }
    function fog(x, y, w, h, off, alpha) {
      g.globalAlpha = alpha;
      var sx = ((off % 256) + 256) % 256;
      for (var ix = -1; ix < Math.ceil(w / 512) + 1; ix++) g.drawImage(tex, x + ix * 512 - sx * 2, y, 512, h);
      g.globalAlpha = 1;
    }
    function frame(now) {
      var dt = Math.min(64, now - (last || now)); last = now;
      shown += (level - shown) * Math.min(1, dt / 220);
      aim += (target - aim) * Math.min(1, dt / 260);
      var T = still ? 0 : (now - t0) / 1000, hzv = shown / 100;
      g.globalCompositeOperation = "source-over";
      g.fillStyle = "#050608"; g.fillRect(0, 0, W, H);
      /* truss and fixture */
      var fx = W * .5, fy = 34, ang = aim, floorY = H - 48, len = (floorY - fy) / Math.cos(ang);
      var ex = fx + Math.sin(ang) * len, spread = .16;
      var lx = fx + Math.sin(ang - spread) * len, rx = fx + Math.sin(ang + spread) * len;
      g.fillStyle = "#14171d"; g.fillRect(0, 18, W, 8);
      /* floor */
      var fl = g.createLinearGradient(0, floorY, 0, H); fl.addColorStop(0, "#14161b"); fl.addColorStop(1, "#08090c");
      g.fillStyle = fl; g.fillRect(0, floorY, W, H - floorY);
      /* the pool of light on the floor always shows */
      var pw = Math.abs(rx - lx) * .62 + 30;
      var pool = g.createRadialGradient(ex, floorY + 6, 0, ex, floorY + 6, pw);
      pool.addColorStop(0, "rgba(255,214,150,.85)"); pool.addColorStop(.55, "rgba(255,190,110,.25)"); pool.addColorStop(1, "rgba(255,190,110,0)");
      g.save(); g.translate(0, floorY + 6); g.scale(1, .22); g.translate(0, -(floorY + 6)); g.fillStyle = pool; g.fillRect(ex - pw, floorY + 6 - pw, pw * 2, pw * 2); g.restore();
      /* room haze: faint everywhere */
      if (hzv > 0) { g.globalCompositeOperation = "screen"; fog(0, 0, W, floorY, T * 9, hzv * .1); }
      /* the beam: only what the haze catches */
      if (hzv > 0) {
        g.save(); g.beginPath(); g.moveTo(fx - 6, fy); g.lineTo(fx + 6, fy); g.lineTo(rx, floorY + 4); g.lineTo(lx, floorY + 4); g.closePath(); g.clip();
        var bg = g.createLinearGradient(fx, fy, ex, floorY);
        bg.addColorStop(0, "rgba(255,226,180," + (.34 * hzv) + ")"); bg.addColorStop(1, "rgba(255,190,110," + (.2 * hzv) + ")");
        g.globalCompositeOperation = "screen"; g.fillStyle = bg; g.fillRect(0, 0, W, H);
        fog(0, 0, W, floorY + 4, T * 14, Math.min(1, hzv * 1.6)); fog(0, 0, W, floorY + 4, -T * 6 + 90, Math.min(1, hzv * .9));
        g.restore();
      }
      g.globalCompositeOperation = "source-over";
      /* the fixture itself */
      g.save(); g.translate(fx, fy); g.rotate(-ang);
      g.fillStyle = "#2a2e36"; g.fillRect(-13, -14, 26, 22); g.fillStyle = "#ffe2b4"; g.fillRect(-9, 6, 18, 4); g.restore();
      g.fillStyle = "#3a3f49"; g.fillRect(fx - 3, 18, 6, 12);
      if (!still || Math.abs(level - shown) > .5 || Math.abs(target - aim) > .002) requestAnimationFrame(frame);
      else running = false;
    }
    var running = false;
    function kick() { if (!running) { running = true; last = 0; requestAnimationFrame(frame); } }
    rng.addEventListener("input", function () { level = +rng.value; out.textContent = rng.value + "%"; kick(); });
    function point(e) { var b = hz.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width) * W; target = Math.max(-.62, Math.min(.62, Math.atan2(x - W * .5, H - 82))); kick(); }
    hz.addEventListener("pointermove", point); hz.addEventListener("pointerdown", point);
    kick();
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
