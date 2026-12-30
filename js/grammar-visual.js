/* German Daily – گرامر گرافیکی یکدست + انیمیشن + آزمون تصویری */
(function () {
  "use strict";
  if (!window.GD) return;
  var GD = window.GD;
  var VIS = {};
  var DONE_KEY = "gd_gram_done_v1", SEEN_KEY = "gd_gram_seen_v1", SCORE_KEY = "gd_gram_score_v1";

  /* ---------- استایل یکدست + انیمیشن ---------- */
  var css = [
    /* GPU-friendly keyframes: only transform + opacity */
    "@keyframes gvFadeUp{from{opacity:0;transform:translate3d(0,10px,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "@keyframes gvPop{0%{opacity:0;transform:scale(.94)}100%{opacity:1;transform:scale(1)}}",
    "@keyframes gvPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}",
    "@keyframes gvShake{0%,100%{transform:translate3d(0,0,0)}30%{transform:translate3d(-3px,0,0)}70%{transform:translate3d(3px,0,0)}}",
    "@keyframes gvCheck{0%{transform:scale(0)}100%{transform:scale(1)}}",

    /* Entrance – short, limited stagger */
    ".gv-anim{animation:gvFadeUp .28s ease-out both;will-change:transform,opacity}",
    ".gv-anim-d1{animation-delay:.04s}.gv-anim-d2{animation-delay:.08s}.gv-anim-d3{animation-delay:.12s}",
    ".gv-anim-d4{animation-delay:.16s}.gv-anim-d5{animation-delay:.2s}.gv-anim-d6{animation-delay:.24s}",

    /* Reduce motion: instant, no continuous loops */
    "@media (prefers-reduced-motion:reduce){.gv-anim,.gv-anim-d1,.gv-anim-d2,.gv-anim-d3,.gv-anim-d4,.gv-anim-d5,.gv-anim-d6,.gv-qcard,.gv-qopt.ok,.gv-qopt.bad,.gv-qopt.ok .badge,.gv-qexp,.gv-qresult,.gv-tl .now .dot,.gv-hero .em{animation:none!important;transition:none!important;opacity:1!important;transform:none!important}}",

    /* Hero – no infinite float (saves battery) */
    ".gv-hero{border-radius:20px;padding:20px 16px;margin-bottom:16px;color:#fff;position:relative;overflow:hidden;box-shadow:0 10px 28px rgba(0,0,0,.28)}",
    ".gv-hero::after{content:'';position:absolute;top:-28%;right:-12%;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.12);pointer-events:none}",
    ".gv-hero::before{content:'';position:absolute;bottom:-40%;left:-10%;width:100px;height:100px;border-radius:50%;background:rgba(255,255,255,.08);pointer-events:none}",
    ".gv-hero .em{font-size:2.5rem;line-height:1;filter:drop-shadow(0 2px 6px rgba(0,0,0,.25))}",
    ".gv-hero h2{font-size:1.18rem;margin:10px 0 4px;position:relative;z-index:1}",
    ".gv-hero .sub{direction:ltr;text-align:left;opacity:.9;font-size:.82rem;position:relative;z-index:1}",
    ".gv-hero .chips{display:flex;gap:6px;margin-top:12px;flex-wrap:wrap;position:relative;z-index:1}",
    ".gv-hero .chip{background:rgba(255,255,255,.22);border-radius:999px;padding:5px 12px;font-size:.72rem;font-weight:700;backdrop-filter:blur(6px)}",
    ".gv-lv-A1{background:linear-gradient(135deg,#22c55e,#15803d)}.gv-lv-A2{background:linear-gradient(135deg,#38bdf8,#1d4ed8)}",
    ".gv-lv-B1{background:linear-gradient(135deg,#a78bfa,#6d28d9)}.gv-lv-B2{background:linear-gradient(135deg,#fb923c,#c2410c)}",

    /* Sections & cards – transition only cheap props */
    ".gv-sec{margin:18px 0 12px;font-weight:800;color:var(--accent);display:flex;align-items:center;gap:8px;font-size:.95rem}",
    ".gv-sec .gv-sec-ico{width:28px;height:28px;border-radius:8px;background:rgba(56,189,248,.15);display:flex;align-items:center;justify-content:center;font-size:.95rem}",
    ".gv-card{background:#0f172a;border:1px solid #334155;border-radius:16px;padding:14px;margin-bottom:12px;box-shadow:0 4px 14px rgba(0,0,0,.16)}",
    ".gv-title{font-weight:800;margin-bottom:12px;font-size:.95rem;display:flex;align-items:center;gap:8px}",
    ".gv-title .dot{width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,#38bdf8,#6366f1);flex:0 0 8px}",

    /* Tables */
    ".gv-tbl{width:100%;border-collapse:separate;border-spacing:0;font-size:.84rem;direction:ltr;text-align:center;overflow:hidden;border-radius:12px;border:1px solid #334155}",
    ".gv-tbl th{background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;padding:10px 6px;font-weight:700}",
    ".gv-tbl td{padding:9px 6px;border-top:1px solid #243247}",
    ".gv-tbl tr:nth-child(even) td{background:rgba(148,163,184,.07)}",
    ".gv-tbl td.first{font-weight:800;background:rgba(56,189,248,.12);color:#7dd3fc}",
    ".gv-tbl td.hl{background:rgba(250,204,21,.14);color:#fde68a;font-weight:700}",
    ".gv-tbl .end{color:#f87171;font-weight:800}",
    ".gv-note{font-size:.78rem;color:var(--muted);margin-top:10px;line-height:1.55}",

    /* Articles */
    ".a-m{color:#60a5fa;font-weight:700}.a-f{color:#f472b6;font-weight:700}.a-n{color:#4ade80;font-weight:700}",
    ".gw{direction:ltr;unicode-bidi:isolate;color:#7dd3fc;font-weight:600}",

    /* Genus */
    ".gv-genus{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px}",
    ".gv-genus>div{border-radius:16px;padding:14px 8px;text-align:center;border:2px solid;background:#0f172a;box-shadow:0 4px 12px rgba(0,0,0,.2);transition:transform .12s ease-out}",
    ".gv-genus>div:active{transform:scale(.97)}",
    ".gv-genus .art{font-size:1.75rem;font-weight:900;direction:ltr;margin-bottom:2px}",
    ".gv-genus .lab{font-size:.76rem;opacity:.95;margin-bottom:8px;font-weight:700}",
    ".gv-genus .ex{direction:ltr;font-size:.8rem;margin:3px 0}",
    ".gv-genus .tp{font-size:.68rem;color:var(--muted);margin-top:8px;direction:ltr}",
    ".gv-g-der{border-color:#3b82f6;background:linear-gradient(180deg,rgba(59,130,246,.14),#0f172a)}.gv-g-der .art{color:#60a5fa}",
    ".gv-g-die{border-color:#ec4899;background:linear-gradient(180deg,rgba(236,72,153,.14),#0f172a)}.gv-g-die .art{color:#f472b6}",
    ".gv-g-das{border-color:#22c55e;background:linear-gradient(180deg,rgba(34,197,94,.14),#0f172a)}.gv-g-das .art{color:#4ade80}",

    /* Sentence chips */
    ".gv-sent{display:flex;flex-wrap:wrap;gap:8px;direction:ltr;align-items:flex-start;justify-content:center}",
    ".gv-w{border-radius:12px;padding:9px 12px 7px;text-align:center;border:2px solid;font-weight:700;font-size:.92rem;min-width:52px;box-shadow:0 3px 10px rgba(0,0,0,.18);transition:transform .12s ease-out}",
    ".gv-w:active{transform:scale(.97)}",
    ".gv-w small{display:block;font-size:.64rem;font-weight:600;opacity:.9;direction:rtl;margin-top:3px}",
    ".r-S{background:rgba(59,130,246,.22);border-color:#3b82f6;color:#93c5fd}",
    ".r-V,.r-V2{background:rgba(239,68,68,.22);border-color:#ef4444;color:#fca5a5}",
    ".r-V2{border-style:dashed}",
    ".r-O{background:rgba(34,197,94,.22);border-color:#22c55e;color:#86efac}",
    ".r-T{background:rgba(250,204,21,.2);border-color:#eab308;color:#fde047}",
    ".r-P{background:rgba(168,85,247,.22);border-color:#a855f7;color:#d8b4fe}",
    ".r-M{background:rgba(20,184,166,.22);border-color:#14b8a6;color:#5eead4}",
    ".r-K{background:rgba(236,72,153,.22);border-color:#ec4899;color:#f9a8d4}",
    ".r-W{background:rgba(249,115,22,.25);border-color:#f97316;color:#fdba74}",
    ".r-C{background:rgba(100,116,139,.3);border-color:#64748b;color:#cbd5e1}",
    ".r-X{background:transparent;border-color:transparent;color:#94a3b8;box-shadow:none}",

    /* Formula */
    ".gv-formula{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;direction:ltr;font-weight:800}",
    ".gv-formula .p{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;border-radius:12px;padding:10px 14px;font-size:.88rem;box-shadow:0 4px 14px rgba(99,102,241,.35)}",
    ".gv-formula .op{font-size:1.4rem;color:#fbbf24;font-weight:900}",

    /* Chips */
    ".gv-chips{display:flex;flex-wrap:wrap;gap:8px;direction:ltr}",
    ".gv-chip{border-radius:999px;padding:7px 14px;font-size:.84rem;font-weight:700;border:1.5px solid;box-shadow:0 2px 8px rgba(0,0,0,.12);transition:transform .12s ease-out}",
    ".gv-chip:active{transform:scale(.97)}",
    ".c-blue{background:rgba(59,130,246,.18);border-color:#3b82f6;color:#bfdbfe}",
    ".c-green{background:rgba(34,197,94,.18);border-color:#22c55e;color:#bbf7d0}",
    ".c-purple{background:rgba(168,85,247,.18);border-color:#a855f7;color:#e9d5ff}",
    ".c-orange{background:rgba(249,115,22,.18);border-color:#f97316;color:#fed7aa}",
    ".c-red{background:rgba(239,68,68,.18);border-color:#ef4444;color:#fecaca}",
    ".c-teal{background:rgba(20,184,166,.18);border-color:#14b8a6;color:#99f6e4}",

    /* Compare */
    ".gv-cmp{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}",
    ".gv-cmp .L,.gv-cmp .R{border-radius:16px;padding:14px;border:2px solid;background:#0f172a}",
    ".gv-cmp .L{border-color:#3b82f6;background:linear-gradient(180deg,rgba(59,130,246,.12),#0f172a)}",
    ".gv-cmp .R{border-color:#22c55e;background:linear-gradient(180deg,rgba(34,197,94,.12),#0f172a)}",
    ".gv-cmp h4{margin:0 0 6px;font-size:.9rem;font-weight:800}",
    ".gv-cmp .s{font-size:.75rem;color:var(--muted);margin-bottom:8px}",
    ".gv-cmp .e{direction:ltr;font-size:.82rem;margin:4px 0;font-weight:600;color:#7dd3fc}",

    /* Map */
    ".gv-map{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}",
    ".gv-map>div{background:#1e293b;border-radius:12px;padding:10px 6px;border:1px solid #334155;transition:transform .12s ease-out}",
    ".gv-map>div:active{transform:scale(.97)}",
    ".gv-map .p{font-weight:900;color:#fbbf24;font-size:.9rem}.gv-map .em{font-size:1.5rem;margin-bottom:2px}.gv-map .x{font-size:.72rem;color:#cbd5e1;direction:ltr}",
    ".gv-map .box{background:linear-gradient(135deg,#3b82f6,#6366f1);display:flex;align-items:center;justify-content:center;font-size:2.2rem;border:none;grid-column:2;grid-row:2}",
    ".gv-map .wide{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:12px;padding:12px;background:linear-gradient(90deg,#1e293b,#334155);border-radius:12px}",

    /* Timeline – pulse via scale only (not box-shadow) */
    ".gv-tl{display:flex;justify-content:space-between;position:relative;padding:8px 0 4px;gap:4px}",
    ".gv-tl:before{content:'';position:absolute;top:28px;left:8%;right:8%;height:4px;background:linear-gradient(90deg,#6366f1,#22c55e,#f59e0b);border-radius:4px;z-index:0}",
    ".gv-tl>div{flex:1;text-align:center;position:relative;z-index:1}",
    ".gv-tl .dot{width:34px;height:34px;border-radius:50%;background:#1e293b;border:3px solid #6366f1;display:flex;align-items:center;justify-content:center;margin:0 auto 6px;font-size:.95rem;box-shadow:0 0 0 4px rgba(99,102,241,.2)}",
    ".gv-tl .now .dot{border-color:#22c55e;box-shadow:0 0 0 4px rgba(34,197,94,.25);background:#14532d;animation:gvPulse 1.8s ease-in-out infinite}",
    ".gv-tl .l{font-weight:800;font-size:.78rem}.gv-tl .s{font-size:.72rem;color:#7dd3fc;direction:ltr}",

    /* Tip / Warn */
    ".gv-tip,.gv-warn{border-radius:16px;padding:14px;margin-bottom:12px;font-size:.86rem;line-height:1.65;display:flex;gap:12px;align-items:flex-start}",
    ".gv-tip{background:linear-gradient(135deg,rgba(56,189,248,.12),rgba(14,165,233,.08));border:1px solid rgba(56,189,248,.35)}",
    ".gv-warn{background:linear-gradient(135deg,rgba(251,146,60,.12),rgba(234,88,12,.08));border:1px solid rgba(251,146,60,.4)}",
    ".gv-tip span,.gv-warn span{font-size:1.3rem;flex:0 0 auto}",

    /* Steps */
    ".gv-step{display:flex;gap:12px;align-items:flex-start;background:#0f172a;border:1px solid #334155;border-radius:14px;padding:12px;margin-bottom:8px}",
    ".gv-step .n{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#38bdf8,#6366f1);color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;flex:0 0 30px;font-size:.85rem;box-shadow:0 2px 10px rgba(99,102,241,.4)}",

    /* Examples */
    ".gv-ex{display:flex;gap:10px;align-items:center;background:#0f172a;border:1px solid #334155;border-radius:14px;padding:12px;margin-bottom:8px}",
    ".gv-ex .t{flex:1}.gv-ex .de{direction:ltr;text-align:left;font-weight:700;color:#7dd3fc;font-size:.92rem}",
    ".gv-ex .fa{color:var(--muted);font-size:.84rem;margin-top:2px}",
    ".gv-say{border:0;background:rgba(56,189,248,.2);color:#7dd3fc;border-radius:50%;width:38px;height:38px;cursor:pointer;font-size:1.05rem;flex:0 0 38px;transition:transform .12s ease-out,background .15s}",
    ".gv-say:active{transform:scale(.9);background:rgba(56,189,248,.35)}",

    /* Level list */
    ".gv-score-banner{margin:12px 0;border-radius:16px;padding:16px;text-align:center;font-weight:800;background:linear-gradient(135deg,#22c55e,#15803d);color:#fff;box-shadow:0 6px 18px rgba(34,197,94,.35)}",
    ".gv-lvl{margin:18px 0 10px;display:flex;align-items:center;gap:10px}",
    ".gv-lvl .b{border-radius:10px;padding:5px 14px;color:#fff;font-weight:900;font-size:.9rem;box-shadow:0 2px 8px rgba(0,0,0,.2)}",
    ".gv-bar{flex:1;height:10px;background:#334155;border-radius:10px;overflow:hidden}.gv-bar i{display:block;height:100%;background:linear-gradient(90deg,#38bdf8,#22c55e);border-radius:10px;transition:width .35s ease-out}",
    ".gv-item{background:var(--card);border:1px solid #334155;border-radius:16px;padding:12px 14px;cursor:pointer;display:flex;gap:12px;align-items:center;margin-bottom:9px;transition:transform .12s ease-out,background .12s}",
    ".gv-item:active{background:#273549;transform:scale(.985)}",
    ".gv-item .ico{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;flex:0 0 48px;box-shadow:0 3px 10px rgba(0,0,0,.2)}",
    ".gv-item .tt{flex:1}.gv-item .ti{font-weight:700;font-size:.95rem}.gv-item .su{font-size:.74rem;color:var(--muted);direction:ltr;text-align:right;margin-top:2px}",
    ".gv-item .st{font-size:1.15rem}",
    ".gv-item .sc{font-size:.7rem;font-weight:800;padding:3px 8px;border-radius:999px;background:rgba(34,197,94,.15);color:#86efac}",

    /* Cases */
    ".gv-cases{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:12px}",
    ".gv-case{border-radius:16px;padding:14px 10px;text-align:center;border:2px solid;position:relative;overflow:hidden;min-height:110px;transition:transform .12s ease-out}",
    ".gv-case:active{transform:scale(.97)}",
    ".gv-case::before{content:'';position:absolute;top:-20px;right:-20px;width:70px;height:70px;border-radius:50%;opacity:.15;pointer-events:none}",
    ".gv-case .cn{font-size:1.05rem;font-weight:900;direction:ltr;margin-bottom:2px}",
    ".gv-case .cq{font-size:.72rem;opacity:.9;margin-bottom:6px;font-weight:600}",
    ".gv-case .ce{direction:ltr;font-size:.82rem;font-weight:700;margin:3px 0}",
    ".gv-case .cf{font-size:.7rem;color:var(--muted);margin-top:6px;line-height:1.3}",
    ".gv-c-nom{border-color:#3b82f6;background:linear-gradient(160deg,rgba(59,130,246,.2),#0f172a)}.gv-c-nom::before{background:#3b82f6}.gv-c-nom .cn{color:#93c5fd}",
    ".gv-c-akk{border-color:#ef4444;background:linear-gradient(160deg,rgba(239,68,68,.2),#0f172a)}.gv-c-akk::before{background:#ef4444}.gv-c-akk .cn{color:#fca5a5}",
    ".gv-c-dat{border-color:#22c55e;background:linear-gradient(160deg,rgba(34,197,94,.2),#0f172a)}.gv-c-dat::before{background:#22c55e}.gv-c-dat .cn{color:#86efac}",
    ".gv-c-gen{border-color:#eab308;background:linear-gradient(160deg,rgba(234,179,8,.2),#0f172a)}.gv-c-gen::before{background:#eab308}.gv-c-gen .cn{color:#fde047}",

    /* Flow */
    ".gv-flow{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;direction:ltr;margin:8px 0}",
    ".gv-flow .fb{background:linear-gradient(135deg,#1e293b,#334155);border:2px solid #475569;border-radius:12px;padding:10px 14px;font-weight:800;font-size:.88rem;text-align:center;min-width:70px;box-shadow:0 3px 10px rgba(0,0,0,.2);transition:transform .12s ease-out}",
    ".gv-flow .fb:active{transform:scale(.97)}",
    ".gv-flow .fb small{display:block;font-size:.62rem;font-weight:600;opacity:.85;margin-top:3px;direction:rtl}",
    ".gv-flow .fa{color:#fbbf24;font-size:1.3rem;font-weight:900;padding:0 2px}",
    ".gv-flow .fb.hi{border-color:#6366f1;background:linear-gradient(135deg,#312e81,#4c1d95);color:#c4b5fd}",
    ".gv-flow .fb.verb{border-color:#ef4444;background:linear-gradient(135deg,#7f1d1d,#991b1b);color:#fca5a5}",

    /* Boxes */
    ".gv-boxes{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}",
    ".gv-box{border-radius:16px;padding:14px;border:2px solid;background:#0f172a;transition:transform .12s ease-out}",
    ".gv-box:active{transform:scale(.97)}",
    ".gv-box .bt{font-weight:800;font-size:.88rem;margin-bottom:6px;display:flex;align-items:center;gap:6px}",
    ".gv-box .bd{font-size:.8rem;line-height:1.5;color:#cbd5e1}",
    ".gv-box.b-blue{border-color:#3b82f6;background:linear-gradient(180deg,rgba(59,130,246,.12),#0f172a)}",
    ".gv-box.b-green{border-color:#22c55e;background:linear-gradient(180deg,rgba(34,197,94,.12),#0f172a)}",
    ".gv-box.b-purple{border-color:#a855f7;background:linear-gradient(180deg,rgba(168,85,247,.12),#0f172a)}",
    ".gv-box.b-orange{border-color:#f97316;background:linear-gradient(180deg,rgba(249,115,22,.12),#0f172a)}",
    ".gv-box.b-red{border-color:#ef4444;background:linear-gradient(180deg,rgba(239,68,68,.12),#0f172a)}",
    ".gv-box.b-teal{border-color:#14b8a6;background:linear-gradient(180deg,rgba(20,184,166,.12),#0f172a)}",

    /* Vpos */
    ".gv-vpos{display:flex;gap:4px;direction:ltr;justify-content:center;flex-wrap:wrap;margin:10px 0}",
    ".gv-slot{flex:1;min-width:56px;max-width:90px;text-align:center;border-radius:12px;padding:10px 6px;border:2px dashed #475569;background:#1e293b}",
    ".gv-slot .sn{font-size:.65rem;font-weight:700;color:#94a3b8;margin-bottom:4px}",
    ".gv-slot .sv{font-weight:800;font-size:.85rem;direction:ltr}",
    ".gv-slot.filled{border-style:solid;border-color:#6366f1;background:linear-gradient(180deg,rgba(99,102,241,.2),#1e293b)}",
    ".gv-slot.verb{border-color:#ef4444;background:linear-gradient(180deg,rgba(239,68,68,.25),#1e293b)}.gv-slot.verb .sv{color:#fca5a5}",
    ".gv-slot.sub{border-color:#3b82f6}.gv-slot.obj{border-color:#22c55e}",

    /* Tree */
    ".gv-tree{text-align:center;margin:10px 0}",
    ".gv-tree .root{display:inline-block;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;border-radius:12px;padding:10px 18px;font-weight:800;margin-bottom:8px;box-shadow:0 4px 14px rgba(99,102,241,.35)}",
    ".gv-tree .branch{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}",
    ".gv-tree .leaf{background:#1e293b;border:2px solid #475569;border-radius:12px;padding:10px 12px;min-width:90px;font-size:.82rem}",
    ".gv-tree .leaf .lt{font-weight:800;margin-bottom:4px}",
    ".gv-tree .arrow-down{font-size:1.2rem;color:#fbbf24;margin:4px 0}",

    /* ===== Conjugation grid (صرف فعل) — گرافیکی‌تر ===== */
    ".gv-conjug{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;direction:ltr}",
    ".gv-conjug.cols3{grid-template-columns:repeat(3,1fr)}",
    ".gv-conjug.cols6{grid-template-columns:repeat(3,1fr)}",
    "@media(min-width:420px){.gv-conjug.cols6{grid-template-columns:repeat(6,1fr)}.gv-conjug:not(.cols3):not(.cols6){grid-template-columns:repeat(3,1fr)}}",
    ".gv-cj{position:relative;border-radius:16px;padding:12px 10px 14px;text-align:center;border:2px solid #334155;background:linear-gradient(165deg,#1e293b 0%,#0f172a 100%);box-shadow:0 4px 14px rgba(0,0,0,.22),inset 0 1px 0 rgba(255,255,255,.04);transition:transform .12s ease-out,border-color .15s,box-shadow .15s;overflow:hidden}",
    ".gv-cj::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#475569,#64748b);opacity:.9}",
    ".gv-cj:active{transform:scale(.97)}",
    ".gv-cj .avatar{width:36px;height:36px;border-radius:50%;margin:0 auto 8px;display:flex;align-items:center;justify-content:center;font-size:1.15rem;background:rgba(51,65,85,.8);border:2px solid #475569;box-shadow:0 2px 8px rgba(0,0,0,.25)}",
    ".gv-cj .person{font-size:.7rem;font-weight:800;letter-spacing:.02em;color:#94a3b8;margin-bottom:8px;text-transform:none}",
    ".gv-cj .person-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font-size:.68rem;font-weight:800;background:rgba(51,65,85,.6);border:1px solid #475569;color:#cbd5e1;margin-bottom:8px}",
    ".gv-cj .form{font-size:1.12rem;font-weight:800;direction:ltr;line-height:1.35;min-height:1.4em;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:3px}",
    ".gv-cj .form .stem{color:#7dd3fc;background:rgba(56,189,248,.12);padding:2px 6px;border-radius:6px;border:1px solid rgba(56,189,248,.25)}",
    ".gv-cj .form .end{color:#fb7185;background:rgba(251,113,133,.12);padding:2px 6px;border-radius:6px;border:1px solid rgba(251,113,133,.3);font-weight:900}",
    ".gv-cj .form .full{color:#f1f5f9}",
    ".gv-cj .hint{font-size:.62rem;color:#64748b;margin-top:6px;direction:rtl}",
    ".gv-cj.hi{border-color:#818cf8;background:linear-gradient(165deg,rgba(99,102,241,.28) 0%,#0f172a 70%);box-shadow:0 4px 18px rgba(99,102,241,.25),inset 0 1px 0 rgba(255,255,255,.06)}",
    ".gv-cj.hi::before{background:linear-gradient(90deg,#6366f1,#a78bfa)}",
    ".gv-cj.hi .avatar{border-color:#818cf8;background:rgba(99,102,241,.25)}",
    ".gv-cj.irr{border-color:#fbbf24;background:linear-gradient(165deg,rgba(251,191,36,.16) 0%,#0f172a 70%)}",
    ".gv-cj.irr::before{background:linear-gradient(90deg,#f59e0b,#fbbf24)}",
    ".gv-cj.irr .avatar{border-color:#fbbf24;background:rgba(251,191,36,.15)}",
    ".gv-cj.aux{border-color:#34d399;background:linear-gradient(165deg,rgba(52,211,153,.16) 0%,#0f172a 70%)}",
    ".gv-cj.aux::before{background:linear-gradient(90deg,#10b981,#34d399)}",
    ".gv-cj.aux .avatar{border-color:#34d399;background:rgba(52,211,153,.15)}",
    ".gv-cj.p-ich .avatar{border-color:#60a5fa}.gv-cj.p-du .avatar{border-color:#c084fc}.gv-cj.p-er .avatar{border-color:#4ade80}",
    ".gv-cj.p-wir .avatar{border-color:#f472b6}.gv-cj.p-ihr .avatar{border-color:#fb923c}.gv-cj.p-sie .avatar{border-color:#2dd4bf}",
    ".gv-conjug-legend{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;justify-content:center;font-size:.72rem}",
    ".gv-conjug-legend span{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;border:1px solid #334155;background:#1e293b;font-weight:700;color:#94a3b8}",
    ".gv-conjug-legend .dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}",
    ".gv-conjug-legend .lg-stem .dot{background:#38bdf8}.gv-conjug-legend .lg-end .dot{background:#fb7185}",
    ".gv-conjug-legend .lg-hi .dot{background:#818cf8}.gv-conjug-legend .lg-irr .dot{background:#fbbf24}.gv-conjug-legend .lg-aux .dot{background:#34d399}",
    ".gv-conjug-sgpl{display:flex;gap:6px;margin-bottom:10px;justify-content:center}",
    ".gv-conjug-sgpl span{font-size:.7rem;font-weight:800;padding:4px 12px;border-radius:999px;background:#1e293b;border:1px solid #334155;color:#94a3b8}",

    /* Visual quiz – shorter feedback animations */
    ".gv-quiz-wrap{margin-top:4px}",
    ".gv-qprog{display:flex;align-items:center;gap:10px;margin-bottom:14px}",
    ".gv-qprog .bar{flex:1;height:8px;background:#1e293b;border-radius:8px;overflow:hidden;border:1px solid #334155}",
    ".gv-qprog .bar i{display:block;height:100%;background:linear-gradient(90deg,#38bdf8,#22c55e);border-radius:8px;transition:width .3s ease-out}",
    ".gv-qprog .lbl{font-size:.75rem;font-weight:700;color:var(--muted);min-width:48px;text-align:left;direction:ltr}",
    ".gv-qcard{background:#0f172a;border:2px solid #334155;border-radius:18px;padding:16px;margin-bottom:14px;box-shadow:0 6px 18px rgba(0,0,0,.2)}",
    ".gv-qcard .qnum{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:900;font-size:.8rem;margin-bottom:10px}",
    ".gv-qcard .qtxt{direction:ltr;text-align:left;font-weight:800;font-size:1.05rem;margin-bottom:14px;line-height:1.5;color:#e2e8f0}",
    ".gv-qopts{display:flex;flex-direction:column;gap:8px}",
    ".gv-qopt{display:flex;align-items:center;gap:12px;direction:ltr;text-align:left;background:#1e293b;color:var(--text);border:2px solid #334155;border-radius:14px;padding:12px 14px;font-size:.95rem;cursor:pointer;font-weight:600;transition:transform .12s ease-out,border-color .12s,background .12s}",
    ".gv-qopt:active{transform:scale(.98)}",
    ".gv-qopt .badge{width:32px;height:32px;border-radius:10px;background:#334155;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.85rem;flex:0 0 32px;color:#94a3b8}",
    ".gv-qopt .otxt{flex:1}",
    ".gv-qopt.ok{border-color:#22c55e;background:rgba(34,197,94,.15);animation:gvPop .25s ease-out}",
    ".gv-qopt.ok .badge{background:#22c55e;color:#fff;animation:gvCheck .22s ease-out}",
    ".gv-qopt.bad{border-color:#ef4444;background:rgba(239,68,68,.12);animation:gvShake .28s ease-out}",
    ".gv-qopt.bad .badge{background:#ef4444;color:#fff}",
    ".gv-qopt.dim{opacity:.55}",
    ".gv-qopt:disabled{cursor:default}",
    ".gv-qexp{margin-top:12px;padding:12px;border-radius:12px;background:rgba(56,189,248,.1);border:1px solid rgba(56,189,248,.25);font-size:.84rem;color:#cbd5e1;line-height:1.55;display:none}",
    ".gv-qexp.show{display:block;animation:gvFadeUp .22s ease-out}",
    ".gv-qexp .ico{margin-left:6px}",
    ".gv-qresult{text-align:center;padding:24px 16px;border-radius:20px;background:linear-gradient(160deg,#0f172a,#1e293b);border:2px solid #334155;margin:12px 0;animation:gvPop .32s ease-out}",
    ".gv-qresult .big{font-size:3rem;margin-bottom:8px}",
    ".gv-qresult .pct{font-size:2rem;font-weight:900;background:linear-gradient(135deg,#38bdf8,#22c55e);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}",
    ".gv-qresult .msg{font-weight:700;margin:10px 0 6px;font-size:1.05rem}",
    ".gv-qresult .sub{font-size:.85rem;color:var(--muted)}",
    ".gv-qresult .stars{font-size:1.6rem;letter-spacing:4px;margin:8px 0}",
    ".gv-qretry{margin-top:14px;width:100%;border:0;border-radius:14px;padding:12px;font-weight:800;font-size:.95rem;cursor:pointer;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;box-shadow:0 4px 14px rgba(99,102,241,.35);transition:transform .12s ease-out}",
    ".gv-qretry:active{transform:scale(.98)}",

    ".gv-legend{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;justify-content:center}",
    ".gv-legend span{font-size:.68rem;padding:3px 8px;border-radius:999px;border:1px solid;font-weight:700}",

    "@media(max-width:380px){.gv-genus{grid-template-columns:1fr}.gv-cmp{grid-template-columns:1fr}.gv-cases{grid-template-columns:1fr}.gv-boxes{grid-template-columns:1fr}.gv-map{grid-template-columns:1fr 1fr}}"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  /* drop will-change after entrance to free GPU layers */
  document.addEventListener("animationend", function (e) {
    if (e.target && e.target.classList && e.target.classList.contains("gv-anim")) {
      e.target.style.willChange = "auto";
    }
  }, true);

  /* ---------- ابزارها ---------- */
  function esc(s) { return GD.esc ? GD.esc(String(s == null ? "" : s)) : String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function colorArt(s) {
    return s.replace(/\b(der|den|dem|des)\b/g, '<span class="a-m">$1</span>').replace(/\b(die)\b/g, '<span class="a-f">$1</span>').replace(/\b(das)\b/g, '<span class="a-n">$1</span>');
  }
  var LATIN = /[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9\/\-\.'’ ,:;?!+=→()]*[A-Za-zÄÖÜäöüß0-9?!)\.]|[A-Za-zÄÖÜäöüß]/g;
  function mixed(s) {
    var out = "", last = 0, str = String(s || ""), m;
    LATIN.lastIndex = 0;
    while ((m = LATIN.exec(str))) {
      out += esc(str.slice(last, m.index));
      out += '<span class="gw" dir="ltr">' + colorArt(esc(m[0])) + '</span>';
      last = m.index + m[0].length;
    }
    return out + esc(str.slice(last));
  }
  function de(s) { return colorArt(esc(s)); }
  function load(key) { try { return JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { return {}; } }
  function save(key, o) { try { localStorage.setItem(key, JSON.stringify(o)); } catch (e) {} }
  function titleBlock(t) { return t ? '<div class="gv-title"><span class="dot"></span>' + mixed(t) + "</div>" : ""; }

  var ICONS = [
    [/Personalpronomen|Possessiv/i, "👤", "#3b82f6"], [/Präsens|Verben:/i, "⏺️", "#22c55e"], [/Artikel|Genus/i, "🏷️", "#ec4899"], [/Plural/i, "👥", "#a855f7"],
    [/Negation/i, "🚫", "#ef4444"], [/Satzstellung|Wortstellung|Fragen/i, "🧱", "#f59e0b"], [/Akkusativ/i, "🎯", "#ef4444"], [/Dativ/i, "🎁", "#3b82f6"], [/Genitiv/i, "👑", "#eab308"],
    [/Modalverb/i, "💪", "#6366f1"], [/Trennbar/i, "🧩", "#a855f7"], [/Alphabet/i, "🔤", "#14b8a6"], [/Zahlen/i, "🔢", "#0ea5e9"], [/Uhrzeit/i, "🕒", "#f59e0b"], [/Datum|Wochentage/i, "📅", "#22c55e"],
    [/es gibt|man/i, "💬", "#64748b"], [/Alltag|Telefon|Termine/i, "📞", "#06b6d4"], [/Wechsel|wo\?|Präposition/i, "📍", "#f97316"], [/Perfekt|Plusquam/i, "⏪", "#8b5cf6"], [/Präteritum/i, "⏮️", "#8b5cf6"],
    [/Futur/i, "⏭️", "#22c55e"], [/Nebens|Konjunktion|Konnektor/i, "🔗", "#f97316"], [/Reflexiv/i, "🪞", "#a855f7"], [/Komparativ/i, "📈", "#22c55e"], [/Adjektiv/i, "🎨", "#ec4899"],
    [/Imperativ/i, "📢", "#ef4444"], [/Arzt|Apotheke/i, "🩺", "#ef4444"], [/Einkauf|Restaurant/i, "🛒", "#f59e0b"], [/Passiv/i, "🔄", "#6366f1"], [/Konjunktiv/i, "💭", "#a855f7"],
    [/Relativ/i, "🧲", "#14b8a6"], [/Infinitiv|zu/i, "➡️", "#0ea5e9"], [/Meinung/i, "🗣️", "#f59e0b"], [/Partizip/i, "🧪", "#6366f1"], [/Nominal/i, "📚", "#64748b"], [/lassen/i, "🤲", "#22c55e"]
  ];
  function icon(g) { for (var i = 0; i < ICONS.length; i++) if (ICONS[i][0].test(g.title)) return { e: ICONS[i][1], c: ICONS[i][2] }; return { e: "📘", c: "#3b82f6" }; }

  var BADGES = ["A", "B", "C", "D", "E", "F"];

  /* ---------- بلوک‌های رندر (یکدست) ---------- */
  var R = {
    table: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title) + '<table class="gv-tbl"><thead><tr>';
      b.head.forEach(function (x) { h += "<th>" + de(x) + "</th>"; });
      h += "</tr></thead><tbody>";
      b.rows.forEach(function (r) {
        h += "<tr>";
        r.forEach(function (c, i) {
          var cls = i === 0 && b.head.length > 2 ? "first" : (b.hl && b.hl.indexOf(i) >= 0 ? "hl" : "");
          var txt = String(c), cell;
          if (txt.indexOf("|") > 0 && i > 0) { var p = txt.split("|"); cell = esc(p[0]) + '<span class="end">' + esc(p[1]) + "</span>"; }
          else cell = de(txt);
          h += '<td class="' + cls + '">' + cell + "</td>";
        });
        h += "</tr>";
      });
      h += "</tbody></table>" + (b.note ? '<div class="gv-note">' + mixed(b.note) + "</div>" : "") + "</div>";
      return h;
    },
    genus: function (b) {
      var h = '<div class="gv-genus gv-anim">';
      b.items.forEach(function (it, i) {
        h += '<div class="gv-g-' + it.art + ' gv-anim-d' + (i + 1) + '"><div class="art">' + it.art + '</div><div class="lab">' + esc(it.label) + "</div>";
        it.ex.forEach(function (x) { h += '<div class="ex">' + de(x) + "</div>"; });
        h += '<div class="tp">' + esc(it.tip || "") + "</div></div>";
      });
      return h + "</div>";
    },
    sentence: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title) + '<div class="gv-sent">';
      b.parts.forEach(function (p) { h += '<div class="gv-w r-' + p.r + '">' + esc(p.x) + (p.l ? "<small>" + esc(p.l) + "</small>" : "") + "</div>"; });
      h += "</div>" + (b.fa ? '<div class="gv-note">' + esc(b.fa) + "</div>" : "") + "</div>";
      return h;
    },
    formula: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title) + '<div class="gv-formula">';
      b.parts.forEach(function (p) { h += (p === "+" || p === "…" || p === "→" || p === "=") ? '<span class="op">' + esc(p) + "</span>" : '<span class="p">' + esc(p) + "</span>"; });
      return h + "</div></div>";
    },
    chips: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title) + '<div class="gv-chips">';
      b.items.forEach(function (x) { h += '<span class="gv-chip c-' + (b.color || "blue") + '">' + de(x) + "</span>"; });
      return h + "</div></div>";
    },
    compare: function (b) {
      function side(s, c) {
        var h = '<div class="' + c + '"><h4>' + esc(s.title) + '</h4><div class="s">' + mixed(s.sub || "") + "</div>";
        (s.ex || []).forEach(function (x) { h += '<div class="e">' + de(x) + "</div>"; });
        return h + "</div>";
      }
      return '<div class="gv-cmp gv-anim">' + side(b.left, "L") + side(b.right, "R") + "</div>";
    },
    map: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock("🗺️ نقشه‌ی ۹ حرف اضافه‌ی دوحالته") + '<div class="gv-map">';
      b.items.forEach(function (it) {
        if (it.p === "BOX") h += '<div class="box">' + it.e + "</div>";
        else h += '<div><div class="em">' + it.e + '</div><div class="p">' + esc(it.p) + '</div><div class="x">' + de(it.ex) + "</div></div>";
      });
      if (b.wide) h += '<div class="wide"><div class="em">' + b.wide.e + '</div><div class="p">' + esc(b.wide.p) + '</div><div class="x">' + de(b.wide.ex) + "</div></div>";
      return h + "</div></div>";
    },
    timeline: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock("⏳ خط زمان") + '<div class="gv-tl">';
      b.pts.forEach(function (p) { h += '<div class="' + (p.now ? "now" : "") + '"><div class="dot">' + (p.e || "") + '</div><div class="l">' + esc(p.l) + '</div><div class="s">' + esc(p.s) + "</div></div>"; });
      return h + "</div></div>";
    },
    tip: function (b) { return '<div class="gv-tip gv-anim"><span>💡</span><div>' + mixed(b.txt) + "</div></div>"; },
    warn: function (b) { return '<div class="gv-warn gv-anim"><span>⚠️</span><div>' + mixed(b.txt) + "</div></div>"; },
    cases: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title) + '<div class="gv-cases">';
      (b.items || []).forEach(function (it, i) {
        h += '<div class="gv-case gv-c-' + (it.id || "nom") + ' gv-anim-d' + (i + 1) + '"><div class="cn">' + esc(it.name) + '</div><div class="cq">' + esc(it.q || "") + '</div>';
        (it.ex || []).forEach(function (e) { h += '<div class="ce">' + de(e) + "</div>"; });
        if (it.fa) h += '<div class="cf">' + esc(it.fa) + "</div>";
        h += "</div>";
      });
      return h + "</div></div>";
    },
    flow: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title) + '<div class="gv-flow">';
      (b.steps || []).forEach(function (s, i) {
        if (i) h += '<span class="fa">→</span>';
        var cls = "fb" + (s.hi ? " hi" : "") + (s.verb ? " verb" : "");
        h += '<div class="' + cls + '">' + esc(s.t) + (s.s ? "<small>" + esc(s.s) + "</small>" : "") + "</div>";
      });
      return h + "</div>" + (b.note ? '<div class="gv-note">' + mixed(b.note) + "</div>" : "") + "</div>";
    },
    boxes: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title) + '<div class="gv-boxes">';
      (b.items || []).forEach(function (it, i) {
        h += '<div class="gv-box b-' + (it.color || "blue") + ' gv-anim-d' + ((i % 4) + 1) + '"><div class="bt">' + (it.icon || "") + " " + esc(it.title) + '</div><div class="bd">' + mixed(it.txt || "") + "</div></div>";
      });
      return h + "</div></div>";
    },
    vpos: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title) + '<div class="gv-vpos">';
      (b.slots || []).forEach(function (s) {
        var cls = "gv-slot" + (s.v ? " filled" : "") + (s.role === "V" ? " verb" : "") + (s.role === "S" ? " sub" : "") + (s.role === "O" ? " obj" : "");
        h += '<div class="' + cls + '"><div class="sn">' + esc(s.n || "") + '</div><div class="sv">' + (s.v ? de(s.v) : "—") + "</div></div>";
      });
      return h + "</div>" + (b.note ? '<div class="gv-note">' + mixed(b.note) + "</div>" : "") + "</div>";
    },
    tree: function (b) {
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title) + '<div class="gv-tree">';
      h += '<div class="root">' + esc(b.root || "") + '</div><div class="arrow-down">▼</div><div class="branch">';
      (b.leaves || []).forEach(function (l) {
        h += '<div class="leaf"><div class="lt">' + esc(l.t) + '</div>' + (l.s ? '<div style="font-size:.75rem;color:#94a3b8">' + esc(l.s) + "</div>" : "") + "</div>";
      });
      return h + "</div></div></div>";
    },
    conjug: function (b) {
      var n = (b.forms || []).length;
      var cols = b.cols === 3 ? " cols3" : (n === 6 ? " cols6" : (n === 3 ? " cols3" : ""));
      var h = '<div class="gv-card gv-anim">' + titleBlock(b.title);
      if (n === 6) h += '<div class="gv-conjug-sgpl"><span>مفرد</span><span>جمع</span></div>';
      h += '<div class="gv-conjug' + cols + '">';
      var ICO = { ich: "🙋", du: "🧑", "er/sie/es": "👤", er: "👤", wir: "👨‍👩‍👧", ihr: "👥", "sie/Sie": "🤝", sie: "🤝", Sie: "🤝" };
      function pClass(p) {
        var s = String(p || "").toLowerCase();
        if (s.indexOf("ich") === 0) return "p-ich";
        if (s.indexOf("du") === 0) return "p-du";
        if (s.indexOf("er") === 0 || s.indexOf("sie/es") >= 0) return "p-er";
        if (s.indexOf("wir") === 0) return "p-wir";
        if (s.indexOf("ihr") === 0) return "p-ihr";
        if (s.indexOf("sie") === 0) return "p-sie";
        return "";
      }
      (b.forms || []).forEach(function (f, i) {
        var p = f.p || f.person || "";
        var cls = "gv-cj " + pClass(p) + (f.hi ? " hi" : "") + (f.irr ? " irr" : "") + (f.aux ? " aux" : "");
        var ico = f.ico || ICO[p] || ICO[String(p).split(" ")[0]] || "🔤";
        var formHtml;
        if (f.stem != null && f.end != null) {
          formHtml = '<span class="stem">' + esc(f.stem) + '</span><span class="end">' + esc(f.end) + '</span>';
        } else {
          formHtml = '<span class="full">' + de(f.form || f.v || "") + '</span>';
        }
        h += '<div class="' + cls + ' gv-anim-d' + (Math.min(i, 5) + 1) + '">';
        h += '<div class="avatar">' + ico + '</div>';
        h += '<div><span class="person-pill">' + esc(p) + '</span></div>';
        h += '<div class="form">' + formHtml + '</div>';
        if (f.hint) h += '<div class="hint">' + esc(f.hint) + '</div>';
        h += '</div>';
      });
      h += '</div>';
      if (b.legend !== false) {
        var hasStem = (b.forms || []).some(function (f) { return f.stem != null; });
        var hasIrr = (b.forms || []).some(function (f) { return f.irr; });
        var hasAux = (b.forms || []).some(function (f) { return f.aux; });
        var hasHi = (b.forms || []).some(function (f) { return f.hi; });
        h += '<div class="gv-conjug-legend">';
        if (hasStem) h += '<span class="lg-stem"><span class="dot"></span>ریشه</span><span class="lg-end"><span class="dot"></span>پایانه</span>';
        if (hasHi) h += '<span class="lg-hi"><span class="dot"></span>مهم</span>';
        if (hasIrr) h += '<span class="lg-irr"><span class="dot"></span>نامنظم</span>';
        if (hasAux) h += '<span class="lg-aux"><span class="dot"></span>کمکی</span>';
        h += '</div>';
      }
      if (b.note) h += '<div class="gv-note">' + mixed(b.note) + '</div>';
      return h + '</div>';
    },
  };

  function visualsFor(id) {
    var arr = VIS[id]; if (!arr) return "";
    var h = "";
    arr.forEach(function (b) { try { if (R[b.t]) h += R[b.t](b); } catch (e) {} });
    return h;
  }

  /* ---------- آزمون تصویری ---------- */
  function stars(pct) {
    if (pct >= 100) return "⭐⭐⭐";
    if (pct >= 70) return "⭐⭐";
    if (pct >= 40) return "⭐";
    return "· · ·";
  }
  function resultMsg(pct) {
    if (pct >= 100) return "عالی! همه را درست زدی 🎉";
    if (pct >= 70) return "خوب بود! کمی مرور کن";
    if (pct >= 40) return "ادامه بده، داری بهتر می‌شی";
    return "دوباره تمرین کن — موفق می‌شی";
  }
  function buildQuiz(g) {
    if (!g.quiz || !g.quiz.length) return "";
    var total = g.quiz.length;
    var h = '<div class="gv-sec"><span class="gv-sec-ico">🧠</span> آزمون تصویری</div>';
    h += '<div class="gv-quiz-wrap" id="gv-quiz" data-id="' + esc(g.id) + '" data-total="' + total + '" data-correct="0" data-answered="0">';
    h += '<div class="gv-qprog"><div class="bar"><i style="width:0%"></i></div><span class="lbl">0/' + total + '</span></div>';
    g.quiz.forEach(function (q, qi) {
      h += '<div class="gquiz gv-qcard" data-qi="' + qi + '" data-ans="' + q.answer + '">';
      h += '<div class="qnum">' + (qi + 1) + '</div>';
      h += '<div class="qtxt">' + de(q.q) + '</div>';
      h += '<div class="gv-qopts">';
      q.options.forEach(function (o, oi) {
        h += '<button type="button" class="gv-qopt" data-opt="' + (oi + 1) + '"><span class="badge">' + BADGES[oi] + '</span><span class="otxt">' + esc(o) + "</span></button>";
      });
      h += '</div>';
      h += '<div class="gv-qexp">' + (q.explain ? '<span class="ico">💡</span> ' + esc(q.explain) : "") + "</div>";
      h += "</div>";
    });
    h += '<div id="gv-qresult" style="display:none"></div>';
    h += "</div>";
    return h;
  }
  function updateQuizProgress(box) {
    var total = parseInt(box.getAttribute("data-total"), 10) || 1;
    var answered = parseInt(box.getAttribute("data-answered"), 10) || 0;
    var correct = parseInt(box.getAttribute("data-correct"), 10) || 0;
    var bar = box.querySelector(".gv-qprog .bar i");
    var lbl = box.querySelector(".gv-qprog .lbl");
    if (bar) bar.style.width = Math.round(100 * answered / total) + "%";
    if (lbl) lbl.textContent = answered + "/" + total;
    if (answered >= total) {
      var pct = Math.round(100 * correct / total);
      var res = box.querySelector("#gv-qresult");
      if (res) {
        res.style.display = "block";
        res.innerHTML = '<div class="gv-qresult"><div class="big">' + (pct >= 70 ? "🎉" : pct >= 40 ? "💪" : "📚") + '</div>' +
          '<div class="pct">' + pct + '%</div><div class="stars">' + stars(pct) + '</div>' +
          '<div class="msg">' + resultMsg(pct) + '</div>' +
          '<div class="sub">' + correct + ' از ' + total + ' درست</div>' +
          '<button type="button" class="gv-qretry" data-retry="' + esc(box.getAttribute("data-id")) + '">🔄 تلاش دوباره</button></div>';
      }
      var scores = load(SCORE_KEY);
      scores[box.getAttribute("data-id")] = pct;
      save(SCORE_KEY, scores);
      var done = load(DONE_KEY);
      done[box.getAttribute("data-id")] = 1;
      save(DONE_KEY, done);
      if (GD.renderGrammar) try { GD.renderGrammar(); } catch (x) {}
    }
  }

  /* ---------- نمایش درس ---------- */
  GD.showGrammar = function (id) {
    var g = GD.state.grammar.find(function (x) { return x.id === id; });
    if (!g) return;
    var ic = icon(g), list = GD.state.grammar.filter(function (x) { return x.level === g.level; });
    var idx = list.indexOf(g) + 1;
    var seen = load(SEEN_KEY); seen[id] = 1; save(SEEN_KEY, seen);
    var done = load(DONE_KEY);
    var scores = load(SCORE_KEY);
    var h = '<div class="gv-hero gv-lv-' + esc(g.level) + ' gv-anim"><div class="em">' + ic.e + '</div><h2>' + esc(g.title_fa || g.title) + '</h2><div class="sub">' + esc(g.title) +
      '</div><div class="chips"><span class="chip">سطح ' + esc(g.level) + '</span><span class="chip">درس ' + idx + " از " + list.length + "</span>" +
      (done[id] ? '<span class="chip">✅ تمام‌شده</span>' : "") +
      (scores[id] != null ? '<span class="chip">🏆 ' + scores[id] + '%</span>' : "") +
      "</div></div>";
    h += visualsFor(id);
    if (g.explain && g.explain.length) {
      h += '<div class="gv-sec"><span class="gv-sec-ico">📖</span> توضیح</div>';
      g.explain.forEach(function (p, i) { h += '<div class="gv-step gv-anim gv-anim-d' + Math.min(i + 1, 6) + '"><span class="n">' + (i + 1) + '</span><div>' + mixed(p) + "</div></div>"; });
    }
    if (g.examples && g.examples.length) {
      h += '<div class="gv-sec"><span class="gv-sec-ico">💬</span> مثال‌ها</div>';
      g.examples.forEach(function (ex, i) {
        h += '<div class="gv-ex gv-anim gv-anim-d' + Math.min(i + 1, 6) + '"><div class="t"><div class="de">' + de(ex.de || "") + '</div><div class="fa">' + esc(ex.fa || "") + '</div></div><button type="button" class="gv-say" data-say="' + esc(ex.de || "") + '" aria-label="تلفظ">🔊</button></div>';
      });
    }
    h += buildQuiz(g);
    h += '<button class="btn ai" style="width:100%;margin-top:14px" data-expand-gram="' + esc(g.id) + '">✨ تقویت این درس با هوش مصنوعی</button>';
    GD.openModal(g.title_fa || g.title, h);
  };

  /* ---------- فهرست درس‌ها ---------- */
  GD.renderGrammar = function () {
    var S = GD.state, box = GD.$("grammar-list"), seen = load(SEEN_KEY), done = load(DONE_KEY), scores = load(SCORE_KEY), html = "";
    var colors = { A1: "#22c55e", A2: "#38bdf8", B1: "#a78bfa", B2: "#fb923c" };
    ["A1", "A2", "B1", "B2"].forEach(function (lv) {
      var items = S.grammar.filter(function (g) { return g.level === lv; });
      if (!items.length) return;
      var d = items.filter(function (g) { return done[g.id]; }).length;
      html += '<div class="gv-lvl"><span class="b" style="background:' + colors[lv] + '">' + lv + '</span><div class="gv-bar"><i style="width:' + Math.round(100 * d / items.length) + '%"></i></div><span style="font-size:.75rem;color:var(--muted)">' + d + "/" + items.length + "</span></div>";
      items.forEach(function (g) {
        var ic = icon(g);
        var st = done[g.id] ? "✅" : (seen[g.id] ? "👁" : "");
        var sc = scores[g.id] != null ? '<span class="sc">' + scores[g.id] + '%</span>' : "";
        html += '<div class="gv-item" data-gram="' + esc(g.id) + '"><div class="ico" style="background:' + ic.c + '22;color:' + ic.c + '">' + ic.e + '</div><div class="tt"><div class="ti">' + esc(g.title_fa || g.title) + '</div><div class="su">' + esc(g.title) + '</div></div>' + sc + '<span class="st">' + st + "</span></div>";
      });
    });
    if (box) box.innerHTML = html || "<p style='color:var(--muted);text-align:center;padding:20px'>درسی یافت نشد</p>";
  };

  /* ---------- رویدادها ---------- */
  document.addEventListener("click", function (e) {
    var say = e.target.closest("[data-say]");
    if (say && window.speechSynthesis) {
      var u = new SpeechSynthesisUtterance(say.getAttribute("data-say"));
      u.lang = "de-DE"; u.rate = 0.9;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
      return;
    }
    var retry = e.target.closest("[data-retry]");
    if (retry) {
      var rid = retry.getAttribute("data-retry");
      if (rid && GD.showGrammar) GD.showGrammar(rid);
      return;
    }
    var opt = e.target.closest(".gv-qopt");
    if (opt && !opt.disabled) {
      var quiz = opt.closest(".gquiz");
      if (!quiz || quiz.getAttribute("data-done")) return;
      var ans = parseInt(quiz.getAttribute("data-ans"), 10);
      var chosen = parseInt(opt.getAttribute("data-opt"), 10);
      var opts = quiz.querySelectorAll(".gv-qopt");
      opts.forEach(function (b) { b.disabled = true; });
      quiz.setAttribute("data-done", "1");
      var box = document.getElementById("gv-quiz");
      var correct = false;
      if (chosen === ans) {
        opt.classList.add("ok");
        correct = true;
      } else {
        opt.classList.add("bad");
        opts.forEach(function (b) {
          if (parseInt(b.getAttribute("data-opt"), 10) === ans) b.classList.add("ok");
          else if (b !== opt) b.classList.add("dim");
        });
      }
      var exp = quiz.querySelector(".gv-qexp");
      if (exp) exp.classList.add("show");
      if (box) {
        box.setAttribute("data-answered", String((parseInt(box.getAttribute("data-answered"), 10) || 0) + 1));
        if (correct) box.setAttribute("data-correct", String((parseInt(box.getAttribute("data-correct"), 10) || 0) + 1));
        updateQuizProgress(box);
      }
      return;
    }
  });

  /* ---------- بارگذاری ---------- */
  fetch("./grammar-visual.json").then(function (r) { return r.json(); }).then(function (j) {
    VIS = j || {};
    if (GD.renderGrammar && document.getElementById("grammar-list")) try { GD.renderGrammar(); } catch (e) {}
  }).catch(function () { VIS = {}; });
})();
