/* German Daily – به‌روزرسانی خودکار برنامه + جستجوی صوتی (میکروفن) */
(function () {
  "use strict";

  /* ---------- استایل‌ها ---------- */
  var css = [
    ".gd-banner{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);z-index:9999;background:#1e293b;color:#fff;border:1px solid #3b82f6;border-radius:14px;padding:12px 14px;box-shadow:0 8px 28px rgba(0,0,0,.45);display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:.9rem;direction:rtl}",
    ".gd-banner b{flex:1 1 180px}",
    ".gd-banner button{border:0;border-radius:999px;padding:8px 14px;font-weight:700;cursor:pointer;font-size:.85rem}",
    ".gd-banner .go{background:#3b82f6;color:#fff}",
    ".gd-banner .later{background:rgba(255,255,255,.12);color:#fff}",
    ".gd-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 22px);z-index:9999;background:#0f172a;color:#fff;border:1px solid #475569;border-radius:12px;padding:10px 16px;font-size:.88rem;max-width:92vw;text-align:center;direction:rtl;box-shadow:0 6px 20px rgba(0,0,0,.45)}",
    ".voice-wrap{position:relative}",
    ".voice-wrap>input{padding-left:96px!important}",
    ".voice-wrap.no-lang>input{padding-left:52px!important}",
    ".voice-btn,.voice-lang{position:absolute;top:50%;transform:translateY(-50%);border:0;cursor:pointer;color:#fff}",
    ".voice-btn{left:8px;width:34px;height:34px;border-radius:50%;background:rgba(59,130,246,.9);font-size:1rem;line-height:34px;padding:0}",
    ".voice-btn.listening{background:#ef4444;animation:gdpulse 1s infinite}",
    ".voice-lang{left:48px;height:28px;min-width:38px;border-radius:999px;background:rgba(255,255,255,.14);font-size:.72rem;font-weight:700;padding:0 8px}",
    "@keyframes gdpulse{0%{box-shadow:0 0 0 0 rgba(239,68,68,.6)}100%{box-shadow:0 0 0 12px rgba(239,68,68,0)}}"
  ].join("\n");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function toast(msg, ms) {
    var old = document.querySelector(".gd-toast");
    if (old) old.remove();
    var t = document.createElement("div");
    t.className = "gd-toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, ms || 3500);
  }

  /* ---------- به‌روزرسانی خودکار ---------- */
  var bannerShown = false;
  function showUpdateBanner() {
    if (bannerShown) return;
    bannerShown = true;
    var el = document.createElement("div");
    el.className = "gd-banner";
    el.setAttribute("role", "status");
    el.innerHTML = '<b>🔄 نسخه‌ی جدید برنامه آماده است</b>' +
      '<button class="go">به‌روزرسانی</button><button class="later">بعداً</button>';
    document.body.appendChild(el);
    var secs = 8, timer = null;
    var label = el.querySelector("b");
    function reload() { location.reload(); }
    function tick() {
      var a = document.activeElement;
      var typing = a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA");
      if (typing) { label.textContent = "🔄 نسخه‌ی جدید آماده است؛ بعد از پایان تایپ به‌روزرسانی کنید"; return; }
      secs--;
      label.textContent = "🔄 نسخه‌ی جدید آماده است؛ به‌روزرسانی خودکار تا " + secs + " ثانیه";
      if (secs <= 0) { clearInterval(timer); reload(); }
    }
    label.textContent = "🔄 نسخه‌ی جدید آماده است؛ به‌روزرسانی خودکار تا " + secs + " ثانیه";
    timer = setInterval(tick, 1000);
    el.querySelector(".go").onclick = function () { clearInterval(timer); reload(); };
    el.querySelector(".later").onclick = function () { clearInterval(timer); el.remove(); bannerShown = false; };
  }

  if ("serviceWorker" in navigator) {
    var hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadController) { hadController = true; return; }  // اولین نصب، پیام لازم نیست
      showUpdateBanner();
    });
    navigator.serviceWorker.ready.then(function (reg) {
      function check() { try { reg.update().catch(function () {}); } catch (e) {} }
      setInterval(check, 30 * 60 * 1000);
      document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
      window.addEventListener("online", check);
      check();
    });
  }

  /* ---------- جستجوی صوتی ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;

  var LANGS = { DE: "de-DE", FA: "fa-IR" };
  var curLang = "DE";
  try { curLang = localStorage.getItem("gd_voice_lang") === "FA" ? "FA" : "DE"; } catch (e) {}
  var active = null;

  function errMsg(code) {
    if (code === "not-allowed" || code === "service-not-allowed") return "دسترسی به میکروفن مجاز نیست؛ در تنظیمات مرورگر یا گوشی اجازه بدهید.";
    if (code === "network") return "تشخیص صدا به اینترنت نیاز دارد (در برخی شبکه‌ها فیلتر است).";
    if (code === "no-speech") return "صدایی شنیده نشد، دوباره امتحان کنید.";
    if (code === "language-not-supported") return "این زبان روی دستگاه شما پشتیبانی نمی‌شود.";
    if (code === "audio-capture") return "میکروفن پیدا نشد.";
    return "تشخیص صدا انجام نشد.";
  }

  function stopActive() {
    if (active) { try { active.rec.stop(); } catch (e) {} }
  }

  function startVoice(input, btn, lang) {
    if (active && active.btn === btn) { stopActive(); return; }
    stopActive();
    var rec = new SR();
    rec.lang = lang;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    var got = false;
    rec.onstart = function () { btn.classList.add("listening"); };
    rec.onresult = function (e) {
      var t = "";
      for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
      t = t.replace(/[.,،؟?!؛;]+$/g, "").trim();
      if (!t) return;
      got = true;
      input.value = t;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
    rec.onerror = function (e) { if (e.error !== "aborted") toast(errMsg(e.error)); };
    rec.onend = function () {
      btn.classList.remove("listening");
      if (active && active.btn === btn) active = null;
      if (got) input.focus();
    };
    active = { rec: rec, btn: btn };
    try { rec.start(); } catch (e) { active = null; btn.classList.remove("listening"); }
  }

  function attach(id, opts) {
    var input = document.getElementById(id);
    if (!input || input.dataset.voice) return;
    input.dataset.voice = "1";
    var wrap = document.createElement("div");
    wrap.className = "voice-wrap" + (opts.lang ? "" : " no-lang");
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "voice-btn";
    btn.title = "جستجوی صوتی";
    btn.setAttribute("aria-label", "جستجوی صوتی");
    btn.textContent = "🎤";
    wrap.appendChild(btn);

    var chip = null;
    if (opts.lang) {
      chip = document.createElement("button");
      chip.type = "button";
      chip.className = "voice-lang";
      chip.title = "زبان صدا: آلمانی / فارسی";
      chip.textContent = curLang;
      wrap.appendChild(chip);
      chip.onclick = function () {
        curLang = curLang === "DE" ? "FA" : "DE";
        try { localStorage.setItem("gd_voice_lang", curLang); } catch (e) {}
        document.querySelectorAll(".voice-lang").forEach(function (c) { c.textContent = curLang; });
        toast(curLang === "DE" ? "زبان صدا: آلمانی" : "زبان صدا: فارسی", 1800);
      };
    }
    btn.onclick = function () {
      startVoice(input, btn, opts.lang ? LANGS[curLang] : "de-DE");
    };
  }

  function init() {
    attach("search-input", { lang: true });
    attach("verb-search", { lang: true });
    attach("ai-word-input", { lang: false });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
