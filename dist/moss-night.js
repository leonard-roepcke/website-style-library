/*!
 * Moss & Night — website-style-library v1.0.1
 * Small, dependency-free behaviors for the components in moss-night.css.
 * Load once per page:  <script src=".../moss-night.js" defer></script>
 * Works with plain HTML and with frameworks (React, Svelte, Vue…): new elements are picked up automatically.
 * Public API: window.MN  (see docs/javascript.md)
 */
(function () {
  "use strict";
  if (window.MN && window.MN.version) return;

  var doc = document, root = doc.documentElement;
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(sel)); };
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var emit = function (el, name, detail) { el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail || {} })); };

  /* ------------------------------------------------------------------ icons */
  var I = {
    home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    chart: "M4 20V11M10 20V4M16 20v-6M2 20h20",
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3a6.5 6.5 0 0 1 3.5 5.7"/>',
    settings: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: "M12 5v14M5 12h14",
    minus: "M5 12h14",
    check: "M5 12.5l4.5 4.5L19 7.5",
    x: "M6 6l12 12M18 6 6 18",
    "chevron-right": "m9 6 6 6-6 6",
    "chevron-left": "m15 6-6 6 6 6",
    "chevron-down": "m6 9 6 6 6-6",
    "chevron-up": "m6 15 6-6 6 6",
    "arrow-right": "M5 12h14M13 6l6 6-6 6",
    "arrow-left": "M19 12H5M11 6l-6 6 6 6",
    "arrow-up-right": "M7 17 17 7M8 7h9v9",
    menu: "M4 7h16M4 12h16M4 17h16",
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z",
    bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
    upload: "M12 16V4M7 9l5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
    download: "M12 4v12M7 11l5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
    file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5",
    folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3",
    edit: "M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17zM14 7l3 3",
    more: '<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
    logout: "M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h10",
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
    star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z",
    heart: "M12 20s-7-4.4-9.3-8.8A5.2 5.2 0 0 1 12 5.6a5.2 5.2 0 0 1 9.3 5.6C19 15.6 12 20 12 20z",
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    filter: "M3 5h18l-7 8v6l-4 2v-8z",
    external: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: "M12 3 2 20h20zM12 10v4M12 17h.01",
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
    leaf: "M5 19C5 11 10 5 20 4c0 10-6 15-15 15zM5 19l8-8",
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    list: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    zap: "M13 2 4 14h7l-1 8 9-12h-7z",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    book: "M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13",
    inbox: "M3 13h5l1 3h6l1-3h5M5 5h14l2 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5z",
    sparkle: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
    laptop: '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    code: "m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16",
    layers: "m12 3 9 5-9 5-9-5zM3 13l9 5 9-5",
    dumbbell: "M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12",
    coffee: "M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M12 2v3",
    refresh: "M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"
  };
  function iconSVG(name, cls) {
    var d = I[name]; if (!d) return "";
    var inner = d.charAt(0) === "<" ? d : '<path d="' + d + '"/>';
    return '<svg class="mn-icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + inner + "</svg>";
  }
  function initIcon(el) {
    var name = el.getAttribute("data-mn-icon");
    if (el.getAttribute("data-mn-icon-done") === name) return;
    el.innerHTML = iconSVG(name);
    el.setAttribute("data-mn-icon-done", name);
    if (el.hasAttribute("aria-label")) el.setAttribute("role", "img"); else el.setAttribute("aria-hidden", "true");
  }

  /* ------------------------------------------------------------------ theme */
  var THEME_KEY = "mn-theme";
  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function storedTheme() { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } }
  function isDark() { var t = root.getAttribute("data-theme"); return t ? t === "dark" : !!(mq && mq.matches); }
  function syncToggles() { $$("[data-mn-theme-toggle]").forEach(function (t) { if ("checked" in t) t.checked = isDark(); t.setAttribute("aria-checked", isDark()); }); }
  function setTheme(mode) {
    if (mode === "dark" || mode === "light") root.setAttribute("data-theme", mode); else root.removeAttribute("data-theme");
    try { localStorage.setItem(THEME_KEY, mode || "auto"); } catch (e) {}
    syncToggles(); emit(root, "mn:theme", { theme: isDark() ? "dark" : "light", mode: mode || "auto" });
  }
  (function () { var s = storedTheme(); if (s === "dark" || s === "light") root.setAttribute("data-theme", s); })();
  if (mq && mq.addEventListener) mq.addEventListener("change", syncToggles);
  function initThemeToggle(t) {
    t.checked = isDark();
    t.addEventListener("change", function () { setTheme(t.checked ? "dark" : "light"); });
    if (t.tagName === "BUTTON") t.addEventListener("click", function () { setTheme(isDark() ? "light" : "dark"); });
  }

  /* ------------------------------------------------------------------ tabs */
  function initTabs(box) {
    var list = box.querySelector(".mn-tabs__list"); if (!list) return;
    var tabs = $$('[role="tab"]', list);
    var ind = list.querySelector(".mn-tabs__ind");
    if (!ind) { ind = doc.createElement("span"); ind.className = "mn-tabs__ind"; list.appendChild(ind); }
    function panelOf(t) { var id = t.getAttribute("aria-controls"); return id ? doc.getElementById(id) : null; }
    function move() { var t = list.querySelector('[aria-selected="true"]') || tabs[0]; if (!t) return; ind.style.width = t.offsetWidth + "px"; ind.style.transform = "translateX(" + t.offsetLeft + "px)"; }
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
        var p = panelOf(x); if (p) p.hidden = !on;
      });
      if (focus) t.focus(); move(); emit(box, "mn:tab", { tab: t, index: tabs.indexOf(t) });
    }
    tabs.forEach(function (t) {
      var p = panelOf(t); if (p) { p.setAttribute("role", "tabpanel"); p.tabIndex = 0; if (!p.classList.contains("mn-tabs__panel")) p.classList.add("mn-tabs__panel"); }
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var i = tabs.indexOf(t), n = null;
        if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") n = tabs[0]; else if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    select(list.querySelector('[aria-selected="true"]') || tabs[0]);
    if (window.ResizeObserver) { var ro = new ResizeObserver(move); ro.observe(list); }
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(move);
  }

  /* ------------------------------------------------------------------ dialogs */
  function resolve(target) { return typeof target === "string" ? doc.querySelector(target) : target; }
  function openDialog(target) {
    var d = resolve(target); if (!d) return;
    if (typeof d.showModal === "function") { if (!d.open) d.showModal(); } else d.setAttribute("open", "");
    root.classList.add("mn-no-scroll"); emit(d, "mn:open");
  }
  function closeDialog(target, value) {
    var d = resolve(target); if (!d) return;
    if (typeof d.close === "function") { if (d.open) d.close(value); } else d.removeAttribute("open");
  }
  function initDialog(d) {
    d.addEventListener("close", function () {
      if (!doc.querySelector("dialog.mn-modal[open], dialog.mn-drawer[open]")) root.classList.remove("mn-no-scroll");
      emit(d, "mn:close", { value: d.returnValue });
    });
    d.addEventListener("click", function (e) {
      if (e.target === d) closeDialog(d, "backdrop");
      if (d.classList.contains("mn-drawer") && e.target.closest("a[href]")) closeDialog(d);
    });
  }

  /* ------------------------------------------------------------------ menus */
  function closeMenus(except) {
    $$(".mn-menu.is-open").forEach(function (m) { if (m !== except) { m.classList.remove("is-open"); var b = trigger(m); if (b) b.setAttribute("aria-expanded", "false"); } });
  }
  function trigger(m) { return m.querySelector("[data-mn-menu-trigger]") || m.querySelector("button, [role=button]"); }
  function items(m) { return $$(".mn-menu__item:not([disabled])", m); }
  function initMenu(m) {
    var b = trigger(m); if (!b) return;
    b.setAttribute("aria-haspopup", "true"); b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !m.classList.contains("is-open"); closeMenus(m);
      m.classList.toggle("is-open", open); b.setAttribute("aria-expanded", open);
    });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); closeMenus(m); m.classList.add("is-open"); b.setAttribute("aria-expanded", "true"); var it = items(m); if (it[0]) it[0].focus(); }
    });
    m.addEventListener("keydown", function (e) {
      var it = items(m), i = it.indexOf(doc.activeElement);
      if (e.key === "Escape") { m.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); b.focus(); }
      else if (e.key === "ArrowDown" && i > -1) { e.preventDefault(); it[(i + 1) % it.length].focus(); }
      else if (e.key === "ArrowUp" && i > -1) { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
    });
    m.addEventListener("click", function (e) { if (e.target.closest(".mn-menu__item")) { m.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); } });
  }
  doc.addEventListener("click", function (e) { if (!e.target.closest(".mn-menu")) closeMenus(); });

  /* ------------------------------------------------------------------ toasts */
  function toastBox() {
    var box = doc.querySelector(".mn-toasts");
    if (!box) { box = doc.createElement("div"); box.className = "mn-toasts"; box.setAttribute("aria-live", "polite"); box.setAttribute("role", "status"); doc.body.appendChild(box); }
    var bar = doc.querySelector(".mn-bottombar"), off = 0;
    if (bar && getComputedStyle(bar).display !== "none") off = bar.offsetHeight + 12;
    box.style.setProperty("--mn-toast-offset", off + "px");
    return box;
  }
  function toast(msg, opts) {
    opts = opts || {};
    var t = doc.createElement("div");
    t.className = "mn-toast" + (opts.type ? " mn-toast--" + opts.type : "");
    var dot = doc.createElement("span"); dot.className = "mn-toast__dot";
    var m = doc.createElement("span"); m.className = "mn-toast__msg"; m.textContent = msg;
    t.appendChild(dot); t.appendChild(m);
    var timer, close = function () { clearTimeout(timer); if (!t.parentNode) return; t.classList.add("is-leaving"); setTimeout(function () { t.remove(); }, 200); };
    if (opts.action) {
      var a = doc.createElement("button"); a.type = "button"; a.className = "mn-toast__action"; a.textContent = opts.action;
      a.addEventListener("click", function () { if (opts.onAction) opts.onAction(); close(); }); t.appendChild(a);
    }
    var x = doc.createElement("button"); x.type = "button"; x.className = "mn-toast__close"; x.setAttribute("aria-label", "Dismiss"); x.textContent = "×";
    x.addEventListener("click", close); t.appendChild(x);
    toastBox().appendChild(t);
    var dur = opts.duration === 0 ? 0 : (opts.duration || (opts.action ? 6000 : 3500));
    if (dur) timer = setTimeout(close, dur);
    return { close: close, el: t };
  }

  /* ------------------------------------------------------------------ buttons */
  function busy(btn, on) { btn = resolve(btn); if (!btn) return; if (on === false) btn.removeAttribute("aria-busy"); else btn.setAttribute("aria-busy", "true"); }
  function success(btn, opts) {
    btn = resolve(btn); if (!btn || btn.classList.contains("is-success")) return;
    opts = opts || {};
    btn.removeAttribute("aria-busy");
    var html = btn.innerHTML, w = btn.offsetWidth, label = btn.getAttribute("aria-label");
    btn.style.width = w + "px"; void btn.offsetWidth;
    btn.classList.add("is-success");
    btn.style.width = btn.offsetHeight + "px";
    btn.innerHTML = iconSVG("check");
    btn.setAttribute("aria-label", opts.label || "Done");
    var reset = opts.reset === undefined ? 2200 : opts.reset;
    if (reset !== false) setTimeout(function () {
      btn.style.width = w + "px"; btn.classList.remove("is-success"); btn.innerHTML = html;
      if (label === null) btn.removeAttribute("aria-label"); else btn.setAttribute("aria-label", label);
      setTimeout(function () { btn.style.width = ""; }, 320);
    }, reset);
  }
  function initMorph(btn) {
    btn.addEventListener("click", function () {
      if (btn.form && btn.type === "submit" && !btn.form.checkValidity()) return;
      success(btn);
    });
  }
  function initHold(btn) {
    var timer = null, done = false;
    var ms = function () {
      var a = parseFloat(btn.getAttribute("data-mn-hold")); if (a > 0) return a;
      var v = getComputedStyle(btn).getPropertyValue("--mn-hold").trim();
      return v.indexOf("ms") > -1 ? parseFloat(v) : (parseFloat(v) || 1.2) * 1000;
    };
    var start = function () {
      if (timer || btn.disabled) return; done = false;
      var d = ms(); btn.style.setProperty("--mn-hold", d + "ms"); btn.classList.add("is-holding");
      timer = setTimeout(function () {
        timer = null; done = true; btn.classList.remove("is-holding");
        emit(btn, "mn:confirm");
        var txt = btn.getAttribute("data-mn-hold-done");
        if (txt) { var old = btn.innerHTML; btn.textContent = txt; setTimeout(function () { btn.innerHTML = old; }, 1800); }
      }, d);
    };
    var stop = function () { if (timer) { clearTimeout(timer); timer = null; } btn.classList.remove("is-holding"); };
    btn.addEventListener("pointerdown", function (e) { if (e.button === 0 || e.pointerType !== "mouse") start(); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { btn.addEventListener(ev, stop); });
    btn.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); } });
    btn.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") stop(); });
    btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    btn.addEventListener("click", function (e) { if (!done) e.preventDefault(); });
    if (!btn.hasAttribute("aria-describedby") && !btn.title) btn.title = "Press and hold";
  }

  /* ------------------------------------------------------------------ forms */
  function fieldOf(c) { return c.closest(".mn-field"); }
  function setError(c, msg) {
    var f = fieldOf(c), e = f && f.querySelector(".mn-error");
    if (msg) { c.setAttribute("aria-invalid", "true"); } else { c.removeAttribute("aria-invalid"); }
    if (f && !e && msg) { e = doc.createElement("p"); e.className = "mn-error"; e.style.margin = "0"; f.appendChild(e); }
    if (e) { e.textContent = msg || ""; if (!e.id) e.id = "mn-err-" + Math.random().toString(36).slice(2, 8); if (msg) c.setAttribute("aria-describedby", e.id); }
  }
  function validateControl(c) {
    if (!c.willValidate) return true;
    var ok = c.checkValidity();
    setError(c, ok ? "" : (c.getAttribute("data-mn-error") || c.validationMessage));
    return ok;
  }
  function validateWithin(scope) {
    var bad = null;
    $$("input, select, textarea", scope).forEach(function (c) { if (c.closest("[hidden]")) return; if (!validateControl(c) && !bad) bad = c; });
    if (bad) bad.focus();
    return !bad;
  }
  function initValidate(form) {
    form.setAttribute("novalidate", "");
    form.addEventListener("submit", function (e) {
      if (!validateWithin(form)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
      if (form.getAttribute("data-mn-validate") === "prevent") e.preventDefault();
      emit(form, "mn:valid", { data: new FormData(form) });
    });
    form.addEventListener("input", function (e) { if (e.target.getAttribute("aria-invalid") === "true") validateControl(e.target); });
    form.addEventListener("change", function (e) { if (e.target.getAttribute("aria-invalid") === "true") validateControl(e.target); });
  }

  function initOtp(box) {
    var ins = $$("input", box);
    ins.forEach(function (i, k) {
      i.setAttribute("inputmode", "numeric"); i.setAttribute("autocomplete", k === 0 ? "one-time-code" : "off"); i.maxLength = k === 0 ? ins.length : 1;
      if (!i.getAttribute("aria-label")) i.setAttribute("aria-label", "Digit " + (k + 1));
      i.addEventListener("input", function () {
        var v = i.value.replace(/\D/g, "");
        if (v.length > 1) { v.split("").slice(0, ins.length - k).forEach(function (ch, j) { ins[k + j].value = ch; }); var n = ins[Math.min(k + v.length, ins.length - 1)]; n.focus(); }
        else { i.value = v; if (v && ins[k + 1]) ins[k + 1].focus(); }
        box.classList.remove("is-error");
        var code = ins.map(function (x) { return x.value; }).join("");
        if (code.length === ins.length) emit(box, "mn:complete", { code: code });
      });
      i.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !i.value && ins[k - 1]) { ins[k - 1].focus(); ins[k - 1].value = ""; e.preventDefault(); }
        else if (e.key === "ArrowLeft" && ins[k - 1]) ins[k - 1].focus();
        else if (e.key === "ArrowRight" && ins[k + 1]) ins[k + 1].focus();
      });
      i.addEventListener("focus", function () { i.select(); });
    });
  }
  function otpError(box) {
    box = resolve(box); if (!box) return;
    box.classList.remove("is-error"); void box.offsetWidth; box.classList.add("is-error");
    var ins = $$("input", box); ins.forEach(function (i) { i.value = ""; }); if (ins[0]) ins[0].focus();
  }

  function initDrop(z) {
    var input = z.querySelector('input[type="file"]'); if (!input) return;
    var list = z.querySelector(".mn-dropzone__files");
    var show = function () {
      if (!list) { list = doc.createElement("ul"); list.className = "mn-dropzone__files"; z.appendChild(list); }
      list.innerHTML = "";
      Array.prototype.forEach.call(input.files, function (f) { var li = doc.createElement("li"); li.textContent = "✓ " + f.name; list.appendChild(li); });
      emit(z, "mn:files", { files: input.files });
    };
    input.addEventListener("change", show);
    z.addEventListener("dragover", function (e) { e.preventDefault(); z.classList.add("is-over"); });
    z.addEventListener("dragleave", function () { z.classList.remove("is-over"); });
    z.addEventListener("drop", function (e) {
      e.preventDefault(); z.classList.remove("is-over");
      try { input.files = e.dataTransfer.files; } catch (err) {}
      show();
    });
  }

  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  function initShortcut(input) {
    var key = (input.getAttribute("data-mn-shortcut") || "k").toLowerCase();
    var kbd = input.parentNode && input.parentNode.querySelector(".mn-kbd");
    if (kbd && !kbd.textContent.trim()) kbd.textContent = key === "/" ? "/" : (isMac ? "⌘" : "Ctrl ") + key.toUpperCase();
    doc.addEventListener("keydown", function (e) {
      var typing = /INPUT|TEXTAREA|SELECT/.test((doc.activeElement || {}).tagName || "");
      if ((key === "/" && e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === key)) { e.preventDefault(); input.focus(); input.select(); }
    });
    input.addEventListener("keydown", function (e) { if (e.key === "Escape") input.blur(); });
  }

  function initRange(r) {
    var out = r.getAttribute("data-mn-output") && doc.querySelector(r.getAttribute("data-mn-output"));
    var up = function () {
      var min = +r.min || 0, max = r.max === "" ? 100 : +r.max;
      r.style.setProperty("--mn-v", ((r.value - min) / (max - min)) * 100 + "%");
      if (out) out.textContent = r.value;
    };
    r.addEventListener("input", up); up();
  }

  function initBilling(box) {
    var apply = function () {
      var c = box.querySelector("input:checked"); if (!c) return;
      var yearly = c.value === "yearly";
      var scope = box.closest("[data-mn-billing-scope]") || doc;
      $$("[data-mn-monthly]", scope).forEach(function (el) { el.textContent = yearly ? el.getAttribute("data-mn-yearly") : el.getAttribute("data-mn-monthly"); });
      emit(box, "mn:billing", { period: c.value });
    };
    box.addEventListener("change", apply); apply();
  }

  /* ------------------------------------------------------------------ steps (wizard) */
  function initSteps(box) {
    var steps = $$("[data-mn-step]", box).filter(function (s) { return s.closest("[data-mn-steps]") === box; });
    if (!steps.length) return;
    var bar = box.querySelector(".mn-steps__bar"), label = box.querySelector(".mn-steps__label");
    if (bar && !bar.children.length) steps.forEach(function () { bar.appendChild(doc.createElement("i")); });
    var cur = 0;
    var nexts = $$("[data-mn-next]", box), prevs = $$("[data-mn-prev]", box);
    nexts.forEach(function (b) { if (!b.hasAttribute("data-mn-next-text")) b.setAttribute("data-mn-next-text", b.textContent.trim()); });
    function go(n, focus) {
      cur = Math.max(0, Math.min(steps.length - 1, n));
      steps.forEach(function (s, i) { s.hidden = i !== cur; });
      if (bar) Array.prototype.forEach.call(bar.children, function (i, k) { i.classList.toggle("is-done", k <= cur); });
      if (label) label.textContent = "Step " + (cur + 1) + " of " + steps.length + (steps[cur].getAttribute("data-mn-step") ? " · " + steps[cur].getAttribute("data-mn-step") : "");
      prevs.forEach(function (b) { b.style.visibility = cur === 0 ? "hidden" : ""; });
      var last = cur === steps.length - 1;
      nexts.forEach(function (b) { b.textContent = last ? (b.getAttribute("data-mn-finish-text") || b.getAttribute("data-mn-next-text")) : b.getAttribute("data-mn-next-text"); });
      if (focus) { var h = steps[cur].querySelector("h1,h2,h3,h4,input,select,textarea,button"); if (h) { if (/H\d/.test(h.tagName)) h.tabIndex = -1; h.focus({ preventScroll: true }); } }
      emit(box, "mn:step", { index: cur, name: steps[cur].getAttribute("data-mn-step") });
    }
    nexts.forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        if (!validateWithin(steps[cur])) return;
        if (cur === steps.length - 1) emit(box, "mn:finish", { button: b }); else go(cur + 1, true);
      });
    });
    prevs.forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); go(cur - 1, true); }); });
    box.mnSteps = { go: go, get index() { return cur; } };
    go(0);
  }

  /* ------------------------------------------------------------------ small things */
  function initMark(m) {
    if (reduced || !window.IntersectionObserver) return;
    m.classList.add("is-pending");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { setTimeout(function () { m.classList.remove("is-pending"); }, 250); io.disconnect(); } });
    }, { threshold: 0.9 });
    io.observe(m);
  }
  function initTable(t) {
    var heads = $$("thead th", t).map(function (th) { return th.textContent.trim(); });
    $$("tbody tr", t).forEach(function (tr) { $$("td", tr).forEach(function (td, i) { if (!td.hasAttribute("data-label") && heads[i]) td.setAttribute("data-label", heads[i]); }); });
  }
  function initSpark(el) {
    var v = (el.getAttribute("data-mn-spark") || "").split(",").map(Number).filter(function (n) { return !isNaN(n); });
    if (v.length < 2) return;
    var min = Math.min.apply(null, v), max = Math.max.apply(null, v), span = max - min || 1;
    var pts = v.map(function (n, i) { return (i / (v.length - 1) * 100).toFixed(2) + "," + (28 - ((n - min) / span) * 26).toFixed(2); });
    var svg = '<polyline points="' + pts.join(" ") + '"/>';
    var area = '<path d="M0,30 L' + pts.join(" L") + ' L100,30 Z"/>';
    var html = area + svg;
    if (el.tagName.toLowerCase() === "svg") { el.setAttribute("viewBox", "0 0 100 30"); el.setAttribute("preserveAspectRatio", "none"); el.innerHTML = html; el.classList.add("mn-spark"); }
    else el.innerHTML = '<svg class="mn-spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">' + html + "</svg>";
  }
  function copy(text) {
    var ok = function () { toast("Copied", { type: "success" }); };
    try { navigator.clipboard.writeText(text).then(ok, function () { toast("Couldn't copy — select the text instead", { type: "warning" }); }); }
    catch (e) { toast("Couldn't copy — select the text instead", { type: "warning" }); }
  }

  /* delegated: chips, open/close, copy */
  doc.addEventListener("click", function (e) {
    var x = e.target.closest(".mn-chip__remove");
    if (x) {
      var chip = x.closest(".mn-chip"); if (chip) {
        emit(chip, "mn:remove", { value: chip.getAttribute("data-value") || (chip.firstChild && chip.firstChild.textContent || "").trim() });
        chip.classList.add("is-removing"); setTimeout(function () { chip.remove(); }, 160);
      }
      return;
    }
    var o = e.target.closest("[data-mn-open]");
    if (o) { e.preventDefault(); openDialog(o.getAttribute("data-mn-open")); return; }
    var c = e.target.closest("[data-mn-close]");
    if (c) { var d = c.closest("dialog"); if (d) { e.preventDefault(); closeDialog(d, c.getAttribute("data-mn-close") || ""); } return; }
    var cp = e.target.closest("[data-mn-copy]");
    if (cp) { var src = cp.getAttribute("data-mn-copy"); var el = src.charAt(0) === "#" ? doc.querySelector(src) : null; copy(el ? el.textContent : src); }
  });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenus(); });

  /* ------------------------------------------------------------------ init */
  var REG = [
    ["[data-mn-icon]", initIcon, true],
    ["[data-mn-theme-toggle]", initThemeToggle],
    ["[data-mn-tabs]", initTabs],
    ["dialog.mn-modal, dialog.mn-drawer", initDialog],
    ["[data-mn-menu]", initMenu],
    ["[data-mn-morph]", initMorph],
    ["[data-mn-hold]", initHold],
    ["form[data-mn-validate]", initValidate],
    [".mn-otp", initOtp],
    [".mn-dropzone", initDrop],
    ["[data-mn-shortcut]", initShortcut],
    [".mn-range", initRange],
    ["[data-mn-billing]", initBilling],
    ["[data-mn-steps]", initSteps],
    [".mn-mark", initMark],
    [".mn-table", initTable],
    ["[data-mn-spark]", initSpark]
  ];
  var seen = REG.map(function () { return new WeakSet(); });
  function init(scope) {
    scope = scope || doc;
    REG.forEach(function (r, i) {
      var els = $$(r[0], scope.nodeType === 1 || scope.nodeType === 9 ? scope : doc);
      if (scope.nodeType === 1 && scope.matches(r[0])) els.unshift(scope);
      els.forEach(function (el) {
        if (r[2]) { r[1](el); return; } // re-runnable
        if (seen[i].has(el)) return; seen[i].add(el);
        try { r[1](el); } catch (err) { if (window.console) console.error("[moss-night]", r[0], err); }
      });
    });
  }
  function boot() {
    init(doc);
    if (window.MutationObserver) {
      var mo = new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          if (m.type === "attributes") { if (m.target.hasAttribute("data-mn-icon")) initIcon(m.target); return; }
          m.addedNodes.forEach(function (n) { if (n.nodeType === 1) init(n); });
        });
      });
      mo.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-mn-icon"] });
    }
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot); else boot();

  window.MN = {
    version: "1.0.1",
    init: init,
    toast: toast,
    success: success,
    busy: busy,
    open: openDialog,
    close: closeDialog,
    otpError: otpError,
    validate: validateWithin,
    setError: function (c, m) { setError(resolve(c), m); },
    copy: copy,
    icon: iconSVG,
    icons: Object.keys(I),
    theme: { get: function () { return isDark() ? "dark" : "light"; }, set: setTheme, toggle: function () { setTheme(isDark() ? "light" : "dark"); } }
  };
})();
