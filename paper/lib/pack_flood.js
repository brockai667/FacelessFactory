// pack_flood.js - momenty pre video 053 Flood On The Road (dazdiva cesta, auto s hrdinom, zaplavena cesta, hlbkomer,
// cislo ? IN -> 6 / 12 IN / 2 FT, prierez s kolesom a pravitkom, auto odplava, SUV a pickup, zrutena cesta, stlpec OVER HALF, pohlad zhora)
// fdroad  "" = dazdiva cesta z boku od snimku 0 (auto ide, cesta bezi, dazd, hlbkomer pri ceste); bez dirty
//         "surge" = hneda voda sa prirti sprava pred auto (dirty "fdsurge"); "flash" = blesk + vlna; "brake" = auto zastavi (cesta stoji), hrdina zlakne (dirty "face")
//         "shallow" = stitok SHALLOW? nad vodou (dirty "fdsh"); "slider" = jazdec na hlbkomeri behá hore-dole (dirty "fdgs"); "ticks" = ryhy hlbkomera zablikaju
//         "rock" = voda nadvihne auto; "splash" = vlna pri prednom kolese; "uturn" = sipka U-turn + auto cuva (dirty "fduturn"); "go" = cesta sa znova rozbehne (slucka)
//         o.zoom (kazdy rezim fdroad) = najazd celeho sveta na o.hold s, o.zdel = oneskorenie, o.zx/o.zy = stred najazdu
// fdwade  "" = zaplavena ulica, hrdina stoji vo vode po clenky, ciarka 6 IN (dirty "wade"); "fast" = prud zrychli; "knock" = prud podrazi nohy, hrdina spadne
// fdnum   "guess" = karta "? IN" (dirty "fdnum"; o.hideHook = schova nadpis, dirty "fdhook"); 6 / 12 = cislo buchne (12 = odhalenie); "pulse" = 12 IN pulzne; "2ft" = 2 FT
// fddepth "" = celoplosny prierez: zblizka koleso + pravitko, voda 3 in (dirty "fddp"); "rise" = voda do 12 in; "lift" = odzoom, auto sa nadvihne;
//         "drift" = auto plava doprava; "ruler" = skolske pravitko 1-12; "measure" = pravitko sa premeria; "two" = voda 2 FT, sedan odplava;
//         "suv" / "truck" = SUV a pickup plavu cez obraz; "pan" = pohlad pod hladinu; "xray" = voda priesvitna, dutina pod cestou; "collapse" = asfalt sa zruti
// fdbar   "" = karta FLOOD DROWNINGS so stlpcom (dirty "fdbar"); "half" = cerveny diel OVER HALF; "car" = auto vojde do cerveneho dielu; "wave" = vlnka v zvysku
// fdtop   "" = pohlad zhora: cesta, voda cez cestu, auto prichadza (dirty "fdtop"); "uturn" = auto sa otoci; "barrier" = zabrana; "path" = bodkovana cesta okolo; "x" = cervene X
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake, uid = H.uid;
  var INK = "#2b2320", RED = "#d9483b", CAR = "#2f8f8a", CARD = "#226b67", MUD = "#8c6a44", MUDD = "#6a4f33", FOAM = "#f1e6cf";
  var SKN = "#7f5033", HAIR = "#1b1210", COAT = "#e8b82e";
  var CP = { tx: 12, ty: 20, s: 0.7, r: 0 };            // hrdina v aute (snimok 0 = posledny)
  var GC = { tx: -120, ty: 100, s: 0.86, r: 0 };            // auto (aj s hrdinom) -> svet
  var ZC = { s: 3, tx: -2280, ty: -2320 }, ZW = { s: 1.35, tx: -372, ty: -494 }, ZW2 = { s: 1.15, tx: -208, ty: -246 }, ZU = { s: 2.2, tx: -1154, ty: -1790 };
  function TOT() { return PF.VO.total || 30; }
  function Hr() { return C().hero; }
  function left(t, t1, d) { return Math.max(0.2, Math.min(d, (t1 || t + d + 1) - t - 0.15)); }
  function loopTo(sel, from, to, per, a, b) {            // cyklus od a po b (inak cele video), konci presne na konci cyklu
    if (!(PF.VO.total > 0)) return;
    a = a || 0; b = b || TOT(); if (b - a < 0.05) return;
    var n = Math.max(1, Math.round((b - a) / per));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: (b - a) / n, ease: "none", repeat: n - 1, immediateRender: false }), a);
  }
  function yoyo(sel, from, to, per, a, b) {              // kmitanie, konci v pociatocnom stave
    if (!(PF.VO.total > 0)) return;
    a = a || 0; b = b || TOT(); if (b - a < 0.1) return;
    var n = Math.max(1, Math.round((b - a) / per));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: (b - a) / n / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), a);
  }
  function flash(t, a) { UI(); tl.fromTo("#mo_flash", { opacity: a || 0.6 }, { opacity: 0, duration: 0.28, ease: "power1.out", immediateRender: false }, t); }
  function wave(y, a, s, x0, x1) { var d = "M" + x0 + " " + y; for (var x = x0; x < x1; x += 2 * s) d += " q" + s / 2 + " " + (-a) + " " + s + " 0 q" + s / 2 + " " + a + " " + s + " 0"; return d; }
  function pop(sel, t, s0, org) { tl.fromTo(sel, { scale: s0 || 0.3, svgOrigin: org }, { scale: 1, svgOrigin: org, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, t); }
  function rain(id, x0, x1) {                            // dazd: 4 rozne riadky, perioda 480 px
    var s = "", r = PF.rnd(77), y, x, k;
    for (k = 0; k < 4; k++) for (x = x0; x < x1; x += 70) {
      var xx = x + Math.round(r() * 60), yy = k * 120 + Math.round(r() * 100);
      for (y = -960; y < 2400; y += 480) s += "M" + xx + " " + (yy + y) + " l-14 52 ";
    }
    return '<g id="' + id + '"><path d="' + s + '" stroke="#dfe9f2" stroke-width="4" stroke-linecap="round" opacity="0.55" fill="none"/></g>';
  }
  function splash(gid, x, y, t, k, col) {
    var id = uid("mo_floodSp"), g = document.getElementById(gid), dd = "", Q = [[-46, -60, 13], [0, -92, 16], [46, -64, 12], [-82, -28, 10], [82, -32, 10], [20, -120, 9]];
    k = k || 1;
    Q.forEach(function (q, i) { dd += '<circle id="' + id + 'd' + i + '" cx="' + x + '" cy="' + y + '" r="' + (q[2] * k).toFixed(1) + '" fill="' + (col || FOAM) + '"/>'; });
    g.insertAdjacentHTML("beforeend", '<g id="' + id + '" opacity="0"><ellipse id="' + id + 'r" cx="' + x + '" cy="' + (y + 6) + '" rx="40" ry="10" fill="none" stroke="' + (col || FOAM) + '" stroke-width="7"/>' + dd + '</g>');
    PF.O("#" + id, 0, 1, t, 0.03);
    Q.forEach(function (q, i) { tl.fromTo("#" + id + "d" + i, { x: 0, y: 0 }, { x: q[0] * k, y: q[1] * k, duration: 0.34, ease: "power2.out", immediateRender: false }, t); });
    tl.fromTo("#" + id + "r", { attr: { rx: 30, ry: 8 } }, { attr: { rx: 95 * k, ry: 20 * k }, duration: 0.4, ease: "power1.out", immediateRender: false }, t);
    PF.O("#" + id, 1, 0, t + 0.3, 0.18);
  }

  // ================= CESTA + AUTO S HRDINOM (od snimku 0)
  function carArt() {                                    // suradnice ako v pack_tornado (auto zboku, predok vpravo)
    var body = '<path d="M150 1180 Q150 1124 210 1120 L770 1120 L905 1150 Q1045 1168 1052 1235 L1052 1380 Q1052 1420 1012 1420 L190 1420 Q150 1420 150 1380 Z" fill="' + CAR + '" stroke="' + CARD + '" stroke-width="8"/>' +
      '<path d="M160 1300 H1042" stroke="' + CARD + '" stroke-width="6"/><rect x="560" y="1170" width="70" height="16" rx="8" fill="' + CARD + '"/>' +
      '<rect x="1018" y="1215" width="34" height="46" rx="10" fill="#ffd34d"/><rect x="150" y="1180" width="22" height="50" rx="8" fill="#e2475b"/>' +
      '<path d="M190 1380 H1040" stroke="#ffffff" stroke-width="5" opacity="0.18"/>';
    var frame = '<path d="M196 1124 L300 826 L720 818 L905 1124" fill="none" stroke="' + CAR + '" stroke-width="34" stroke-linejoin="round"/>' +
      '<path d="M196 1124 L300 826 L720 818 L905 1124" fill="none" stroke="' + CARD + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M215 1110 L310 842 L712 834 L880 1110 Z" fill="#cfe7f5" opacity="0.14"/>' +
      '<path d="M760 860 L860 1090" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.35"/>' +
      '<rect x="900" y="1092" width="46" height="34" rx="8" fill="' + CARD + '"/>' +
      '<ellipse cx="808" cy="1060" rx="16" ry="58" fill="none" stroke="' + INK + '" stroke-width="12" transform="rotate(-14 808 1060)"/>';
    var wheel = function (x, i) { return '<circle cx="' + x + '" cy="1420" r="70" fill="' + INK + '"/><circle cx="' + x + '" cy="1420" r="36" fill="#9aa2aa"/>' +
      '<g id="mo_floodWh' + i + '"><path d="M' + x + ' 1390 V1450 M' + (x - 30) + ' 1420 H' + (x + 30) + '" stroke="#5d646b" stroke-width="9" stroke-linecap="round"/></g>'; };
    var back = '<rect x="505" y="950" width="250" height="190" rx="40" fill="#30353d"/><rect x="575" y="850" width="110" height="100" rx="26" fill="#30353d"/>';
    return { back: back, front: body + frame + wheel(330, 0) + wheel(870, 1) };
  }
  function build() {
    if (st.fl) return st.fl;
    var h = Hr(), p = h.p, m = "", f = "", i, trees = "", posts = "", dash = "", tk = "", ws = "";
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_floodSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232b38"/><stop offset="0.55" stop-color="#46505f"/><stop offset="1" stop-color="#a87a58"/></linearGradient>' +
      '<linearGradient id="mo_floodMud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c7a4e"/><stop offset="1" stop-color="#5e4329"/></linearGradient>' +
      '<clipPath id="mo_floodWtC"><path d="M870 1372 H2800 V2100 H330 L870 1470 Z"/></clipPath>' +
      '<clipPath id="mo_floodWfC"><rect x="-300" y="1392" width="1700" height="700"/></clipPath>');
    // obloha, blesk, stromy, stlpiky, cesta
    m += '<rect x="-600" y="-700" width="2280" height="2100" fill="url(#mo_floodSky)"/>';
    m += '<path id="mo_floodBolt" d="M700 330 L650 520 L700 520 L620 760 L760 470 L705 470 L760 330 Z" fill="#fff6c8" opacity="0"/>';
    for (i = 0; i < 22; i++) { var tx = -360 + i * 120; trees += '<ellipse cx="' + tx + '" cy="1186" rx="' + (44 + (i % 3) * 14) + '" ry="' + (34 + (i % 2) * 12) + '" fill="#26332d"/>'; }
    m += '<g id="mo_floodTr">' + trees + '</g>';
    m += '<rect x="-600" y="1190" width="2280" height="215" fill="#3d5034"/>';
    for (i = 0; i < 20; i++) posts += '<rect x="' + (-300 + i * 150) + '" y="1300" width="14" height="80" fill="#6b5a48"/>';
    m += '<g id="mo_floodPo">' + posts + '</g><path d="M-600 1318 H1700 M-600 1350 H1700" stroke="#7d6a55" stroke-width="5"/>';
    m += '<rect x="-600" y="1395" width="2280" height="1300" fill="#3a3d44"/><rect x="-600" y="1395" width="2280" height="9" fill="#cfc9b5"/>';
    m += '<g opacity="0.22" fill="#cfd9e4"><ellipse cx="200" cy="1560" rx="160" ry="10"/><ellipse cx="760" cy="1620" rx="220" ry="12"/><ellipse cx="420" cy="1800" rx="260" ry="12"/></g>';
    for (i = 0; i < 14; i++) dash += '<rect x="' + (-400 + i * 240) + '" y="1700" width="130" height="16" fill="#e5dfc6"/>';
    m += '<g id="mo_floodDa">' + dash + '</g>';
    m += '<g id="mo_floodSk" opacity="0"><path d="M60 1488 H330 M420 1490 H640" stroke="#16181c" stroke-width="12" stroke-linecap="round"/></g>';
    var ca = carArt();
    var fl = document.getElementById(p + "float");
    fl.insertAdjacentHTML("beforebegin", '<g id="mo_floodWB" opacity="0"></g><g id="mo_floodRB">' + m + '</g>' +
      '<g id="mo_floodCar"><g id="mo_floodCarV"><g id="mo_floodCarB"><g transform="translate(-78 -100)">' + ca.back + '</g></g></g></g>');
    var cv = document.getElementById("mo_floodCarV");
    cv.appendChild(fl);
    cv.insertAdjacentHTML("beforeend", '<g id="mo_floodCarF"><g transform="translate(-78 -100)">' + ca.front + '</g></g>');
    // hlbkomer pri ceste, voda, dazd
    for (i = 0; i <= 26; i++) { var yy = 1480 - i * 22, big = i % 6 === 0; tk += 'M' + (big ? 892 : 900) + ' ' + yy + ' H' + (big ? 940 : 920) + ' '; }
    f += '<g id="mo_floodGp"><rect x="892" y="905" width="48" height="580" rx="6" fill="#f4efe6" stroke="' + INK + '" stroke-width="5"/>' +
      '<rect x="892" y="905" width="48" height="34" rx="6" fill="' + RED + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="' + tk + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<rect id="mo_floodGh" x="892" y="1440" width="48" height="44" fill="#ffd34d" opacity="0"/>' +
      '<g id="mo_floodGs" opacity="0"><g id="mo_floodGsI"><path d="M944 1400 L990 1376 L990 1424 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><path d="M888 1400 H944" stroke="' + RED + '" stroke-width="8"/></g></g></g>';
    for (i = 0; i < 16; i++) { var ry = 1290 + i * 60; for (var x = 230; x < 2800; x += 150) { var ox = x + (i % 2) * 75; ws += 'M' + ox + ' ' + ry + ' q22 10 44 4 '; } }
    var fo = '<circle cx="872" cy="1384" r="18"/><circle cx="866" cy="1430" r="14"/>';
    for (i = 0; i < 7; i++) fo += '<circle cx="' + (870 - 540 * i / 7).toFixed(0) + '" cy="' + (1470 + 630 * i / 7).toFixed(0) + '" r="' + (13 + (i % 3) * 3) + '"/>';
    f += '<g id="mo_floodWt"><g clip-path="url(#mo_floodWtC)"><path d="' + wave(1372, 9, 46, 870, 2800) + ' V2100 H330 L870 1470 Z" fill="url(#mo_floodMud)" opacity="0.96"/>' +
      '<g id="mo_floodWs"><path d="' + ws + '" stroke="' + FOAM + '" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.6"/></g></g>' +
      '<g id="mo_floodWtop"><path d="' + wave(1372, 9, 46, 870, 2800) + '" fill="none" stroke="' + FOAM + '" stroke-width="8" stroke-linecap="round"/></g>' +
      '<g id="mo_floodWfo" fill="' + FOAM + '">' + fo + '</g></g>';
    f += '<g id="mo_floodSh" opacity="0"><g id="mo_floodShI"><path d="M916 905 L916 870" stroke="' + INK + '" stroke-width="5"/>' +
      '<rect x="726" y="770" width="330" height="96" rx="18" fill="#fbf5ea" stroke="' + INK + '" stroke-width="6"/>' +
      '<text x="891" y="837" style="font-family:Pop;font-weight:600;font-size:52px;text-anchor:middle;fill:' + INK + '">SHALLOW?</text></g></g>';
    f += '<g id="mo_floodUt" opacity="0"><g id="mo_floodUtI"><g transform="translate(230 -20)"><path d="M640 840 V700 A110 110 0 0 0 420 700 V770" fill="none" stroke="' + INK + '" stroke-width="58" stroke-linecap="round"/>' +
      '<path d="M640 840 V700 A110 110 0 0 0 420 700 V770" fill="none" stroke="#ffffff" stroke-width="36" stroke-linecap="round"/>' +
      '<path d="M360 760 L420 860 L480 760 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="10" stroke-linejoin="round"/></g></g></g>';
    document.getElementById("mo_floodCar").insertAdjacentHTML("afterend", '<g id="mo_floodWF" opacity="0"></g><g id="mo_floodRF">' + f + '</g><g id="mo_floodFx"></g>' + rain("mo_floodRn", -300, 1400));
    // pohyb od snimku 0
    loopTo("#mo_floodRn", { y: 0 }, { y: 480 }, 0.42);
    loopTo("#mo_floodWs", { x: 0, y: 0 }, { x: 40, y: 60 }, 0.42);
    yoyo("#mo_floodWtop", { y: -4 }, { y: 5 }, 0.9);
    yoyo("#mo_floodWfo", { x: -4 }, { x: 6 }, 0.5);
    yoyo("#mo_floodCarV", { y: 0 }, { y: 3 }, 0.36);
    PF.P("mo_floodCar", 72, 1390, GC); PF.X("mo_floodCar", {}, 0, 0);
    PF.P("mo_floodWt", 0, 0, { tx: 760 }); PF.X("mo_floodWt", {}, 0, 0);
    PF.P("mo_floodGsI", 0, 0, {}); PF.P("mo_floodUtI", 760, 740, {});
    PF.X(p + "float", CP, 0, 0);
    PF.S("#" + p + "legs", { opacity: 0 }, 0);
    h.shadow(false, 0);
    st.fl = { tb: 0 };
    return st.fl;
  }
  function scroll(a, b) {                                 // cesta bezi (od a po b)
    loopTo("#mo_floodDa", { x: 0 }, { x: -240 }, 0.25, a, b);
    loopTo("#mo_floodPo", { x: 0 }, { x: -150 }, 0.3, a, b);
    loopTo("#mo_floodTr", { x: 0 }, { x: -120 }, 1.0, a, b);
    loopTo("#mo_floodWh0", { rotation: 0, svgOrigin: "330 1420" }, { rotation: 360, svgOrigin: "330 1420" }, 0.4, a, b);
    loopTo("#mo_floodWh1", { rotation: 0, svgOrigin: "870 1420" }, { rotation: 360, svgOrigin: "870 1420" }, 0.4, a, b);
  }
  M.fdroad = function (t, mode, t1, o) {
    o = o || {}; var S = build(), h = Hr(), p = h.p, a0 = C().arms0;
    if (o.zoom) {                                         // najazd celeho sveta (otvorenie): o.zoom, po o.hold s spat, o.zdel = oneskorenie
      var tz = t + (o.zdel || 0);
      if (o.zx) { tl.set("#camRot", { transformOrigin: o.zx + "px " + (o.zy || 960) + "px" }, tz); tl.set("#camRot", { transformOrigin: "540px 960px" }, tz + (o.hold || 0.9) + 0.32); }
      tl.fromTo("#camRot", { scale: 1 }, { scale: +o.zoom, duration: 0.28, ease: "power3.out", immediateRender: false }, tz);
      tl.fromTo("#camRot", { scale: +o.zoom }, { scale: 1, duration: 0.3, ease: "power2.inOut", immediateRender: false }, tz + (o.hold || 0.9));
    }
    if (mode === "surge") {
      PF.X("mo_floodWt", { tx: -110 }, t, o.dur || 0.75, "power2.out");
      splash("mo_floodFx", 790, 1380, t + 0.55, 1.5); shake(t + 0.55, 0.3, 8);
      R.dirty("fdsurge", function (tt, d) { PF.X("mo_floodWt", { tx: 760 }, tt, d ? 0.3 : 0); });
      return null;
    }
    if (mode === "flash") {
      tl.fromTo("#mo_floodBolt", { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t);
      PF.S("#mo_floodBolt", { opacity: 0 }, t + 0.36);
      flash(t, 0.55); shake(t, 0.3, 9); PF.punch(t, 1.04);
      splash("mo_floodFx", 820, 1390, t + 0.05, 1.7);
      return null;
    }
    if (mode === "brake") {                               // zastavi: cesta prestane bezat
      S.tb = t; scroll(0, t);
      PF.XY("mo_floodCar", { r: 1.8 }, t, 0.16, "sine.out", 1);
      PF.O("#mo_floodSk", 0, 1, t, 0.08); PF.O("#mo_floodSk", 1, 0, t + 0.9, 0.3);
      shake(t, 0.3, 10);
      R.setFace(t + 0.04, "shocked");
      h.arm("L", a0[0] - 30, t, 0.15, "power2.out"); h.arm("R", a0[1] + 30, t, 0.15, "power2.out");
      h.arm("L", a0[0], t + 0.9, 0.3); h.arm("R", a0[1], t + 0.9, 0.3);
      R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); });
      return null;
    }
    if (mode === "shallow") {
      PF.O("#mo_floodSh", 0, 1, t, 0.05); pop("#mo_floodShI", t, 0.3, "891 866");
      R.dirty("fdsh", function (tt, d) { PF.O("#mo_floodSh", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "slider") {                               // jazdec behá po hlbkomeri (? hlbka)
      var Ls = left(t, t1, 9);
      PF.O("#mo_floodGs", 0, 1, t, 0.08);
      tl.fromTo("#mo_floodGsI", { y: 0 }, { y: -440, duration: 0.55, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.floor(Ls / 0.55)) | 1, immediateRender: false }, t);
      R.dirty("fdgs", function (tt, d) { PF.O("#mo_floodGs", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "ticks") {
      PF.S("#mo_floodGh", { opacity: 0.85 }, t);
      tl.fromTo("#mo_floodGh", { attr: { y: 1440 } }, { attr: { y: 905 }, duration: 0.6, ease: "power1.inOut", immediateRender: false }, t);
      PF.O("#mo_floodGh", 0.85, 0, t + 0.6, 0.15);
      return null;
    }
    if (mode === "rock") {
      PF.XY("mo_floodCar", { ty: 82, r: -1.6 }, t, 0.22, "sine.inOut", 3);
      splash("mo_floodFx", 770, 1400, t, 1.2); shake(t, 0.25, 6);
      return null;
    }
    if (mode === "splash") {
      PF.XY("mo_floodWt", { tx: -50 }, t, 0.2, "sine.out", 1);
      splash("mo_floodFx", 770, 1390, t + 0.1, 1.6); splash("mo_floodFx", 900, 1420, t + 0.25, 1.3);
      tl.fromTo("#mo_floodBolt", { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", yoyo: true, repeat: 1, immediateRender: false }, t);
      PF.S("#mo_floodBolt", { opacity: 0 }, t + 0.2);
      flash(t, 0.4); shake(t + 0.1, 0.3, 8);
      return null;
    }
    if (mode === "uturn") {                                // sipka U-turn, auto cuva od vody
      PF.O("#mo_floodUt", 0, 1, t, 0.05);
      tl.fromTo("#mo_floodUtI", { scale: 0.2, rotation: -40, svgOrigin: "760 740" }, { scale: 1, rotation: 0, svgOrigin: "760 740", duration: 0.4, ease: "back.out(2.2)", immediateRender: false }, t);
      var du = left(t, t1, 0.8);
      PF.X("mo_floodCar", { tx: GC.tx - 170 }, t + 0.15, du, "power2.inOut");
      loopTo("#mo_floodWh0", { rotation: 0, svgOrigin: "330 1420" }, { rotation: -360, svgOrigin: "330 1420" }, 0.5, t + 0.15, t + 0.15 + du);
      loopTo("#mo_floodWh1", { rotation: 0, svgOrigin: "870 1420" }, { rotation: -360, svgOrigin: "870 1420" }, 0.5, t + 0.15, t + 0.15 + du);
      R.dirty("fduturn", function (tt, d) { PF.O("#mo_floodUt", 1, 0, tt, d ? 0.15 : 0.01); PF.X("mo_floodCar", { tx: GC.tx }, tt, d ? 0.3 : 0); });
      return null;
    }
    if (mode === "go") {                                   // voda odtecie, auto sa vrati, cesta sa rozbehne a dobehne presne do snimku 0
      var tr = Math.max(t, TOT() - 1.45), tg = Math.max(t, TOT() - 0.85);
      PF.O("#mo_floodUt", 1, 0, tr, 0.2);
      PF.X("mo_floodWt", { tx: 760 }, tr, 0.6, "power2.in");
      PF.X("mo_floodCar", { tx: GC.tx }, tr + 0.1, 0.6, "power2.inOut");
      scroll(tg, TOT());
      return null;
    }
    if (mode === "cam") { R.camTo(t, o.s || 1.0, o.x || 540, o.y || 990, o.dur || 0.4, "sine.inOut"); return null; }
    return null;                                           // "" = postavit (od snimku 0)
  };

  // ================= ZAPLAVENA ULICA (hrdina stoji, voda po clenky)
  function buildWade() {
    if (st.flw) return; st.flw = 1;
    var m = "", f = "", i, ws = "", win = "";
    m += '<rect x="-600" y="-700" width="2280" height="2200" fill="url(#mo_floodSky)"/>';
    [[-60, 760, 230], [190, 640, 200], [410, 820, 170], [600, 600, 230], [850, 720, 260]].forEach(function (b, j) {
      m += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + (1470 - b[1]) + '" fill="' + (j % 2 ? "#2c3440" : "#353e4b") + '"/>';
      for (var yy = b[1] + 40; yy < 1300; yy += 90) for (var xx = b[0] + 30; xx < b[0] + b[2] - 40; xx += 70) win += '<rect x="' + xx + '" y="' + yy + '" width="34" height="46" rx="4" fill="' + ((xx + yy) % 3 ? "#f2c25c" : "#4a5566") + '"/>';
    });
    m += '<g opacity="0.85">' + win + '</g>';
    m += '<rect x="-600" y="1300" width="2280" height="900" fill="#3a3d44"/><rect x="-600" y="1300" width="2280" height="10" fill="#9a958a"/>';
    m += '<path d="' + wave(1390, 6, 40, -600, 1700) + ' V1470 H-600 Z" fill="' + MUDD + '"/>';
    document.getElementById("mo_floodWB").insertAdjacentHTML("beforeend", m);
    for (i = 0; i < 12; i++) { var ry = 1400 + i * 50; for (var x = -400; x < 1500; x += 160) ws += 'M' + (x + (i % 2) * 80) + ' ' + ry + ' q24 -8 48 0 '; }
    f += '<g clip-path="url(#mo_floodWfC)"><path d="' + wave(1392, 7, 40, -600, 1700) + ' V2100 H-600 Z" fill="url(#mo_floodMud)" opacity="0.94"/>' +
      '<g id="mo_floodWfS"><path d="' + ws + '" stroke="' + FOAM + '" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.65"/></g></g>' +
      '<g id="mo_floodWfT"><path d="' + wave(1392, 7, 40, -600, 1700) + '" fill="none" stroke="' + FOAM + '" stroke-width="7"/></g>' +
      '<g id="mo_floodRip" fill="none" stroke="' + FOAM + '" stroke-width="6"><ellipse cx="494" cy="1400" rx="54" ry="12"/><ellipse cx="586" cy="1400" rx="54" ry="12"/></g>' +
      '<g id="mo_floodWfA" opacity="0" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><g id="mo_floodWfAI">' +
      '<path d="M60 1440 l30 22 l-30 22 M150 1440 l30 22 l-30 22 M820 1440 l30 22 l-30 22 M910 1440 l30 22 l-30 22"/></g></g>' +
      '<g id="mo_floodSix"><path d="M660 1392 H1010" stroke="#ffffff" stroke-width="6" stroke-dasharray="20 12"/>' +
      '<rect x="790" y="1284" width="210" height="88" rx="16" fill="#fbf5ea" stroke="' + INK + '" stroke-width="6"/>' +
      '<text x="895" y="1348" style="font-family:Pop;font-weight:600;font-size:56px;text-anchor:middle;fill:' + RED + '">6 IN</text></g>';
    document.getElementById("mo_floodWF").insertAdjacentHTML("beforeend", f);
    loopTo("#mo_floodWfS", { x: 0 }, { x: 160 }, 0.6);
    yoyo("#mo_floodWfT", { x: 0 }, { x: 20 }, 0.8);
    yoyo("#mo_floodRip", { scale: 0.9, svgOrigin: "540 1400" }, { scale: 1.12, svgOrigin: "540 1400" }, 0.7);
  }
  M.fdwade = function (t, mode, t1, o) {
    o = o || {}; build(); buildWade();
    var h = Hr(), p = h.p, a0 = C().arms0;
    if (mode === "fast") {
      PF.S("#mo_floodWfA", { opacity: 1 }, t);
      tl.fromTo("#mo_floodWfAI", { x: -40 }, { x: 60, duration: 0.5, ease: "none", repeat: 2, immediateRender: false }, t);
      PF.S("#mo_floodWfA", { opacity: 0 }, t + 1.5);
      shake(t, 0.2, 5);
      R.setFace(t, "worried");
      return null;
    }
    if (mode === "knock") {                                 // prud podrazi nohy: hrdina sa prevali dozadu (nohy doprava)
      PF.X(p + "float", { tx: 20, ty: 60, r: -20, s: 1 }, t, 0.18, "power2.in");
      PF.X(p + "float", { tx: 70, ty: 180, r: -60, s: 1 }, t + 0.18, 0.32, "power2.in");
      h.arm("L", 130, t, 0.25, "power2.out"); h.arm("R", -100, t, 0.25, "power2.out");
      R.setFace(t, "shocked");
      splash("mo_floodFx", 700, 1400, t + 0.1, 1.4); splash("mo_floodFx", 860, 1410, t + 0.45, 1.8);
      PF.punch(t + 0.5, 1.05); shake(t + 0.5, 0.35, 12);
      return null;
    }
    // "" = ulica sa zjavi, hrdina stoji vo vode
    PF.S("#mo_floodRB,#mo_floodRF,#mo_floodCarB,#mo_floodCarF", { opacity: 0 }, t);
    PF.S("#mo_floodWB,#mo_floodWF", { opacity: 1 }, t);
    PF.X("mo_floodCar", { tx: 0, ty: 0, s: 1 }, t, 0);
    PF.X(p + "float", { tx: 0, ty: 0, r: 0, s: 1 }, t, 0);
    PF.S("#" + p + "legs", { opacity: 1 }, t);
    flash(t, 0.35);
    tl.fromTo("#mo_floodSix", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, t + 0.25);
    h.run(t + 0.05, t + (o.walk || 1.2), 0.55, a0[0], a0[1], 0.12);
    R.dirty("wade", function (tt, d) {
      PF.S("#mo_floodWB,#mo_floodWF", { opacity: 0 }, tt); PF.S("#mo_floodRB,#mo_floodRF,#mo_floodCarB,#mo_floodCarF", { opacity: 1 }, tt);
      PF.X("mo_floodCar", GC, tt, 0); PF.X(p + "float", CP, tt, 0); PF.S("#" + p + "legs", { opacity: 0 }, tt);
      h.arm("L", a0[0], tt, 0.01); h.arm("R", a0[1], tt, 0.01); R.setFace(tt, C().face0, 0);
    });
    return "body";
  };

  // ================= KARTA S CISLOM (? IN -> 6 IN -> 12 IN -> 2 FT)
  var NUM = { guess: ["HOW MANY INCHES", "?", "IN", "CARRY YOUR CAR AWAY?"], "6": ["FAST WATER", "6", "IN", "CAN KNOCK OVER AN ADULT"],
    "12": ["RUSHING WATER", "12", "IN", "CAN CARRY AWAY MOST CARS"], "2ft": ["RUSHING WATER", "2", "FT", "CAN CARRY AWAY SUVS AND TRUCKS"] };
  function buildNum(o) {
    if (st.fln) return; st.fln = { on: false };
    UI().insertAdjacentHTML("beforeend", '<div class="mo" id="mo_floodNm" style="top:' + (o.y || 118) + 'px"><div class="mo-paper" id="mo_floodNmIn" style="padding:12px 40px 16px;width:800px;box-sizing:border-box;line-height:1">' +
      '<div id="mo_floodNmL" style="font-family:Hand;font-weight:700;font-size:42px;line-height:1.2;letter-spacing:.12em;color:' + RED + '">HOW MANY INCHES</div>' +
      '<div style="display:flex;align-items:center;justify-content:center;height:172px;margin:30px 0 26px">' +
      '<span id="mo_floodNmD" style="font-family:Pop;font-weight:600;font-size:150px;line-height:172px;height:172px;display:inline-block;color:' + INK + ';min-width:120px;text-align:center">?</span>' +
      '<span id="mo_floodNmU" style="font-family:Pop;font-weight:600;font-size:96px;line-height:1;display:inline-block;color:' + RED + ';margin-left:24px">IN</span></div>' +
      '<div id="mo_floodNmS" style="font-family:Hand;font-weight:700;font-size:40px;line-height:1.2;color:' + INK + '">CARRY YOUR CAR AWAY?</div></div></div>');
  }
  function numSet(k, t) { var q = NUM[k]; tl.set("#mo_floodNmL", { innerHTML: q[0] }, t); tl.set("#mo_floodNmD", { innerHTML: q[1] }, t); tl.set("#mo_floodNmU", { innerHTML: q[2] }, t); tl.set("#mo_floodNmS", { innerHTML: q[3] }, t); }
  function numOn(t) {
    if (st.fln.on) return; st.fln.on = true;
    PF.O("#mo_floodNm", 0, 1, t, 0.06);
    tl.fromTo("#mo_floodNmIn", { scale: 0.4, rotation: -6 }, { scale: 1, rotation: -1.5, duration: 0.3, ease: "back.out(2)", immediateRender: false }, t);
    R.dirty("fdnum", function (tt, d) { PF.O("#mo_floodNm", 1, 0, tt, d ? 0.15 : 0.01); numSet("guess", tt + 0.2); st.fln.on = false; });
  }
  M.fdnum = function (t, arg, t1, o) {
    o = o || {}; buildNum(o); var k = String(arg);
    if (k === "guess") {
      numOn(t); numSet("guess", t);
      if (o.hideHook) {                     // otvorenie: karta ? IN nahradi nadpis (nadpis pod nou by vytrcal)
        PF.O("#hookIn", 1, 0, t + 0.04, 0.06);
        R.dirty("fdhook", function (tt) { PF.S("#hookIn", { opacity: 1 }, tt); });
      }
      var Lg = left(t, t1, 6);
      tl.fromTo("#mo_floodNmD", { opacity: 1 }, { opacity: 0.2, duration: 0.18, ease: "none", yoyo: true, repeat: Math.max(1, Math.floor(Lg / 0.18)) | 1, immediateRender: false }, t + 0.2);
      PF.punch(t, 1.02);
      return null;
    }
    if (k === "pulse") {
      tl.fromTo("#mo_floodNmIn", { scale: 1, rotation: -1.5 }, { scale: 1.12, rotation: 1.5, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      tl.fromTo("#mo_floodNmD", { color: INK }, { color: RED, duration: 0.12, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t);
      PF.punch(t, 1.03);
      return null;
    }
    if (!NUM[k]) return null;
    var big = k === "12";
    numOn(t);
    tl.set("#mo_floodNmD", { opacity: 1 }, t);
    numSet(k, t);
    tl.fromTo("#mo_floodNmD", { scale: big ? 1.9 : 1.5 }, { scale: 1, duration: 0.32, ease: "back.out(3)", immediateRender: false }, t);
    tl.fromTo("#mo_floodNmU", { scale: 1.6, rotation: -10 }, { scale: 1, rotation: 0, duration: 0.25, ease: "power3.in", immediateRender: false }, t + 0.05);
    tl.fromTo("#mo_floodNmIn", { scale: 1, rotation: -1.5 }, { scale: big ? 1.18 : 1.08, rotation: 2, duration: 0.12, ease: "power3.out", immediateRender: false }, t);
    tl.fromTo("#mo_floodNmIn", { scale: big ? 1.18 : 1.08, rotation: 2 }, { scale: 1, rotation: -1.5, duration: 0.35, ease: "back.out(2.5)", immediateRender: false }, t + 0.14);
    if (big) { flash(t, 0.5); PF.punch(t, 1.07); shake(t, 0.4, 14); } else { PF.punch(t, 1.03); }
    return null;
  };

  // ================= PRIEREZ: koleso + pravitko, auto odplava, SUV, pickup, zrutena cesta (panel)
  function sedan() {
    var s = '<g id="mo_floodSedB">' +
      '<path d="M290 1180 Q290 1130 340 1125 L470 1120 L560 1040 Q580 1025 610 1025 L760 1025 Q790 1025 810 1045 L890 1120 L960 1130 Q1010 1140 1010 1180 L1010 1205 Q1010 1215 1000 1215 L300 1215 Q290 1215 290 1205 Z" fill="' + CAR + '" stroke="' + CARD + '" stroke-width="5"/>' +
      '<path d="M505 1116 L578 1048 L680 1048 L680 1116 Z" fill="#bfe0ee" stroke="' + CARD + '" stroke-width="4"/>' +
      '<path d="M696 1048 L762 1048 Q778 1048 790 1060 L848 1116 L696 1116 Z" fill="#bfe0ee" stroke="' + CARD + '" stroke-width="4"/>' +
      '<path d="M728 1116 Q728 1094 752 1092 Q776 1094 776 1116 Z" fill="' + COAT + '"/><circle cx="752" cy="1074" r="17" fill="' + SKN + '"/>' +
      '<path d="M735 1070 Q737 1054 752 1054 Q768 1054 770 1068 Q760 1060 750 1062 Q742 1064 735 1070 Z" fill="' + HAIR + '"/><circle cx="752" cy="1050" r="8" fill="' + HAIR + '"/>' +
      '<circle cx="746" cy="1076" r="2.5" fill="' + INK + '"/><circle cx="759" cy="1076" r="2.5" fill="' + INK + '"/><ellipse cx="753" cy="1084" rx="3" ry="3.5" fill="' + INK + '"/>' +
      '<rect x="990" y="1150" width="20" height="22" rx="5" fill="#ffd34d"/><rect x="290" y="1148" width="12" height="26" rx="4" fill="#e2475b"/>' +
      '<path d="M300 1170 H1000" stroke="' + CARD + '" stroke-width="4"/>' +
      [430, 880].map(function (x) { return '<circle cx="' + x + '" cy="1190" r="50" fill="' + INK + '"/><circle cx="' + x + '" cy="1190" r="22" fill="#9aa2aa"/><circle cx="' + x + '" cy="1190" r="6" fill="#5d646b"/>'; }).join("") +
      '</g>';
    return s;
  }
  function suv() {
    return '<g id="mo_floodSuvB"><path d="M20 1190 L20 1080 Q20 1060 40 1060 L120 1060 L190 990 L560 990 Q590 990 604 1010 L644 1062 L690 1070 Q720 1076 720 1100 L720 1190 Q720 1200 710 1200 L30 1200 Q20 1200 20 1190 Z" fill="#c9573a" stroke="#9a3f27" stroke-width="5"/>' +
      '<path d="M140 1060 L200 1004 L360 1004 L360 1060 Z M376 1004 L548 1004 Q566 1004 576 1016 L616 1060 L376 1060 Z" fill="#bfe0ee" stroke="#9a3f27" stroke-width="4"/>' +
      '<rect x="700" y="1090" width="20" height="24" rx="5" fill="#ffd34d"/><rect x="40" y="980" width="320" height="10" rx="5" fill="#5a3a2c"/>' +
      [140, 580].map(function (x) { return '<circle cx="' + x + '" cy="1190" r="54" fill="' + INK + '"/><circle cx="' + x + '" cy="1190" r="24" fill="#9aa2aa"/>'; }).join("") + '</g>';
  }
  function truck() {
    return '<g id="mo_floodTkB"><path d="M20 1190 L20 1090 L440 1090 L440 1060 L470 990 L640 990 Q664 990 676 1010 L716 1070 L790 1080 Q820 1086 820 1112 L820 1190 Q820 1200 810 1200 L30 1200 Q20 1200 20 1190 Z" fill="#4f67a6" stroke="#36497c" stroke-width="5"/>' +
      '<path d="M488 1004 L630 1004 Q646 1004 654 1016 L690 1068 L488 1068 Z" fill="#bfe0ee" stroke="#36497c" stroke-width="4"/>' +
      '<path d="M30 1090 V1070 H430 V1090" fill="none" stroke="#36497c" stroke-width="8"/>' +
      '<rect x="800" y="1100" width="20" height="24" rx="5" fill="#ffd34d"/>' +
      [160, 660].map(function (x) { return '<circle cx="' + x + '" cy="1190" r="56" fill="' + INK + '"/><circle cx="' + x + '" cy="1190" r="25" fill="#9aa2aa"/>'; }).join("") + '</g>';
  }
  function buildDp() {
    if (st.fld) return st.fld; st.fld = {};
    var sv = PF.panel("mo_floodDp", 4, true), m = "", z = "", i, tk = "", lb = "", soil = "", r = PF.rnd(53), ws = "", sr = "";
    m += '<defs><linearGradient id="mo_floodDsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3240"/><stop offset="0.7" stop-color="#4f5867"/><stop offset="1" stop-color="#9c7556"/></linearGradient>' +
      '<linearGradient id="mo_floodDmd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a07e52"/><stop offset="1" stop-color="#6e5134"/></linearGradient>' +
      '<clipPath id="mo_floodDcl"><rect x="-1600" y="0" width="4400" height="1240"/></clipPath>' +
      '<clipPath id="mo_floodPrC"><path d="M610 1236 H930 V1268 Q940 1380 880 1420 Q780 1460 700 1430 Q600 1380 610 1268 Z"/></clipPath>' +
      '<clipPath id="mo_floodSrC"><rect x="46" y="606" width="208" height="378" rx="12"/></clipPath></defs>';
    m += '<rect x="-20" y="-20" width="1120" height="1960" fill="url(#mo_floodDsk)"/>';
    // svet v priereze (zoom skupina)
    z += '<g id="mo_floodDwB"><g id="mo_floodDwBi"><path d="' + wave(1240, 3, 26, -1600, 2800) + ' V1420 H-1600 Z" fill="' + MUDD + '"/></g></g>';
    for (i = 0; i < 260; i++) soil += '<circle cx="' + (-1500 + r() * 4100).toFixed(0) + '" cy="' + (1285 + r() * 1300).toFixed(0) + '" r="' + (3 + r() * 7).toFixed(1) + '" fill="' + (i % 3 ? "#5a4434" : "#8a705a") + '"/>';
    z += '<rect x="-1600" y="1266" width="4400" height="1400" fill="#6e5642"/><g>' + soil + '</g>';
    z += '<g id="mo_floodCv" opacity="0"><path d="M610 1268 Q600 1380 700 1430 Q780 1460 880 1420 Q940 1380 930 1268 Z" fill="#1d1610"/>' +
      '<path d="M610 1268 Q600 1380 700 1430 Q780 1460 880 1420 Q940 1380 930 1268" fill="none" stroke="#a07e52" stroke-width="5" stroke-dasharray="14 10"/></g>';
    var ps = ""; for (i = 0; i < 9; i++) for (var py = 1120; py < 1520; py += 60) ps += 'M' + (636 + i * 34) + ' ' + (py + (i % 2) * 30) + ' v28 ';
    z += '<g id="mo_floodPr" opacity="0" clip-path="url(#mo_floodPrC)"><rect id="mo_floodPrR" x="752" y="1236" width="36" height="0" fill="url(#mo_floodDmd)"/>' +
      '<g id="mo_floodPrW"><g id="mo_floodPrS"><path d="' + ps + '" stroke="' + FOAM + '" stroke-width="4" stroke-linecap="round" opacity="0.6"/></g></g></g>';
    z += '<rect x="-1600" y="1240" width="2240" height="28" fill="#3a3d44"/><rect x="900" y="1240" width="1900" height="28" fill="#3a3d44"/>';
    z += '<rect x="-1600" y="1240" width="4400" height="4" fill="#cfc9b5"/>';
    z += '<g id="mo_floodCh"><g id="mo_floodCh0"><path d="M640 1240 H772 L764 1268 L700 1270 L644 1266 Z" fill="#3a3d44" stroke="#22252b" stroke-width="3"/><rect x="640" y="1240" width="132" height="4" fill="#cfc9b5"/></g>' +
      '<g id="mo_floodCh1"><path d="M772 1240 H900 L896 1268 L780 1262 L764 1268 Z" fill="#3a3d44" stroke="#22252b" stroke-width="3"/><rect x="772" y="1240" width="128" height="4" fill="#cfc9b5"/></g>' +
      '<path id="mo_floodCk" d="M772 1240 L764 1250 L776 1258 L766 1268 M706 1240 L716 1252 L706 1262 M846 1240 L838 1252 L850 1264" stroke="#111317" stroke-width="3.5" fill="none" opacity="0"/></g>';
    z += '<g id="mo_floodSed">' + sedan() + '</g>';
    z += '<g id="mo_floodSuv">' + suv() + '</g><g id="mo_floodTk">' + truck() + '</g>';
    for (i = 0; i <= 32; i++) { var yy = 1240 - i * 4, big = i % 6 === 0; tk += 'M1030 ' + yy + ' H' + (big ? 1056 : (i % 2 ? 1040 : 1046)) + ' '; }
    [6, 12, 18, 24].forEach(function (n) { lb += '<text id="mo_floodRl' + n + '" x="1074" y="' + (1240 - n * 4 + 4.5) + '" style="font-family:Pop;font-weight:600;font-size:13px;fill:' + INK + '">' + n + '</text>'; });
    z += '<g id="mo_floodRu"><rect x="1030" y="1106" width="40" height="140" rx="3" fill="#f6c343" stroke="' + INK + '" stroke-width="2.5"/><path d="' + tk + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<g id="mo_floodRuL"><rect x="1068" y="1100" width="40" height="146" rx="4" fill="#fbf5ea" opacity="0.9"/>' + lb + '<text x="1088" y="1112" style="font-family:Pop;font-weight:600;font-size:11px;text-anchor:middle;fill:' + RED + '">IN</text></g></g>';
    z += '<g id="mo_floodRm"><path d="M1004 1228 L1026 1240 L1004 1252 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/></g>';
    var deb = ""; for (var dx = -2200; dx < 2800; dx += 600) deb += '<rect x="' + dx + '" y="1231" width="74" height="13" rx="6" fill="#5b4330" transform="rotate(-6 ' + (dx + 37) + ' 1237)"/>' +
      '<ellipse cx="' + (dx + 260) + '" cy="1238" rx="20" ry="8" fill="#4f7a3a"/><ellipse cx="' + (dx + 420) + '" cy="1236" rx="14" ry="6" fill="#6f9c4a"/>';
    for (i = 0; i < 6; i++) { var ry = 1150 + i * 18; for (var x = -1600; x < 2800; x += 110) ws += 'M' + (x + (i % 2) * 55) + ' ' + ry + ' q14 -5 28 0 '; }
    z += '<g id="mo_floodDwF"><g clip-path="url(#mo_floodDcl)"><g id="mo_floodDwFi"><path d="' + wave(1240, 3, 26, -1600, 2800) + ' V1420 H-1600 Z" fill="url(#mo_floodDmd)" opacity="0.8"/>' +
      '<g id="mo_floodDwS"><path d="' + ws + '" stroke="' + FOAM + '" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.6" transform="translate(0 92)"/></g>' +
      '<path d="' + wave(1240, 3, 26, -1600, 2800) + '" fill="none" stroke="' + FOAM + '" stroke-width="3"/><g id="mo_floodDeb">' + deb + '</g></g></g></g>';
    z += '<g id="mo_floodXr" opacity="0"><rect x="596" y="1226" width="350" height="230" rx="14" fill="none" stroke="#ffd34d" stroke-width="5" stroke-dasharray="16 10"/></g>';
    z += '<g id="mo_floodDb" opacity="0" fill="#3a3d44"><rect id="mo_floodDb0" x="700" y="1262" width="16" height="10"/><rect id="mo_floodDb1" x="760" y="1264" width="12" height="9"/><rect id="mo_floodDb2" x="830" y="1262" width="14" height="10"/></g>';
    m += '<g id="mo_floodZ">' + z + '</g>';
    m += '<g id="mo_floodCl" fill="#5b6574" opacity="0.8"><ellipse cx="180" cy="520" rx="210" ry="60"/><ellipse cx="320" cy="480" rx="150" ry="70"/><ellipse cx="760" cy="600" rx="240" ry="64"/><ellipse cx="900" cy="560" rx="150" ry="70"/><ellipse cx="520" cy="740" rx="200" ry="44" opacity="0.6"/></g>';
    m += rain("mo_floodDrn", -200, 1300);
    // skolske pravitko (obrazovka)
    var tks = "", sy = function (n) { return 964 - 27 * n; };
    for (i = 0; i <= 24; i++) { var yy = 964 - 13.5 * i; tks += 'M72 ' + yy.toFixed(1) + ' h' + (i % 2 ? 14 : (i % 4 === 0 ? 40 : 26)) + ' '; }
    for (i = 2; i <= 12; i += 2) sr += '<text id="mo_floodSn' + i + '" x="206" y="' + (sy(i) + 13) + '" style="font-family:Pop;font-weight:600;font-size:36px;text-anchor:middle;fill:' + INK + '">' + i + '</text>';
    m += '<g id="mo_floodSr" opacity="0"><g id="mo_floodSrI"><rect x="40" y="600" width="220" height="390" rx="18" fill="#fbf5ea" stroke="' + INK + '" stroke-width="6"/>' +
      '<rect x="70" y="634" width="96" height="336" rx="8" fill="#f6c343" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="' + tks + '" stroke="' + INK + '" stroke-width="4"/>' + sr +
      '<g clip-path="url(#mo_floodSrC)"><g id="mo_floodSrW"><rect x="40" y="984" width="220" height="420" fill="#8c6a44" opacity="0.6"/>' +
      '<path d="' + wave(984, 6, 22, 30, 280) + '" fill="none" stroke="' + FOAM + '" stroke-width="5"/></g></g></g></g>';
    sv.insertAdjacentHTML("beforeend", m);
    PF.P("mo_floodZ", 0, 0, ZC); PF.X("mo_floodZ", {}, 0, 0);
    PF.P("mo_floodDwFi", 0, 0, {}); PF.P("mo_floodDwBi", 0, 0, {}); PF.P("mo_floodRm", 0, 0, {});
    PF.P("mo_floodSed", 650, 1190, {}); PF.P("mo_floodSuv", 370, 1100, { tx: -1250 }); PF.P("mo_floodTk", 420, 1100, { tx: -1400 });
    PF.X("mo_floodSuv", {}, 0, 0); PF.X("mo_floodTk", {}, 0, 0);
    PF.P("mo_floodCh0", 640, 1254, {}); PF.P("mo_floodCh1", 900, 1254, {});
    loopTo("#mo_floodDeb", { x: 0 }, { x: 600 }, 2.6); loopTo("#mo_floodPrS", { y: 0 }, { y: 60 }, 0.3);
    loopTo("#mo_floodDrn", { y: 0 }, { y: 480 }, 0.42);
    yoyo("#mo_floodCl", { x: -30 }, { x: 30 }, 6);
    loopTo("#mo_floodDwS", { x: 0 }, { x: 110 }, 0.5);
    return st.fld;
  }
  function lvl(t, inch, d, ease) {
    ["mo_floodDwFi", "mo_floodDwBi", "mo_floodRm"].forEach(function (id) { PF.X(id, { ty: -inch * 4 }, t, d || 0, ease || "power2.inOut"); });
  }
  function wipeIn(sel, t) {
    PF.S(sel, { opacity: 1, clipPath: "circle(0% at 50% 55%)" }, t - 0.15);
    tl.fromTo(sel, { clipPath: "circle(0% at 50% 55%)" }, { clipPath: "circle(80% at 50% 55%)", duration: 0.3, ease: "power2.in", immediateRender: false }, t - 0.15);
    PF.S(sel, { clipPath: "none" }, t + 0.17);
  }
  M.fddepth = function (t, mode, t1, o) {
    o = o || {}; buildDp(); var L;
    if (!mode) {
      PF.X("mo_floodZ", ZC, t - 0.2, 0); lvl(t - 0.2, 3, 0);
      wipeIn("#mo_floodDp", t);
      R.clean("wade", t + 0.22, 0);
      yoyo("#mo_floodSedB", { y: 0 }, { y: -2 }, 0.5, t, t + 1.0);
      R.dirty("fddp", function (tt, d) { PF.O("#mo_floodDp", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "rise") {
      L = left(t, t1, 0.75);
      lvl(t, 12, L, "power2.inOut");
      PF.XY("mo_floodRm", { s: 1.6 }, t + L, 0.12, "power2.out", 1);
      tl.set("#mo_floodRl12", { attr: { fill: RED } }, t + L * 0.8);
      tl.fromTo("#mo_floodRl12", { scale: 1, svgOrigin: "1080 1196" }, { scale: 1.5, svgOrigin: "1080 1196", duration: 0.15, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + L * 0.8);
      yoyo("#mo_floodSedB", { y: 0 }, { y: -3 }, 0.4, t, t + L);
      return null;
    }
    if (mode === "lift") {                                  // odzoom: velke auto v strede, voda ho nadvihne
      PF.X("mo_floodZ", ZW, t, 0.7, "power2.inOut");
      PF.O("#mo_floodRu,#mo_floodRm", 1, 0, t, 0.25);
      PF.X("mo_floodSed", { ty: -42, r: -4 }, t + 0.2, 0.5, "back.out(1.8)");
      splash("mo_floodZ", 960, 1192, t + 0.3, 0.9); splash("mo_floodZ", 380, 1192, t + 0.45, 0.8);
      yoyo("#mo_floodSedB", { y: 0, rotation: 0, svgOrigin: "650 1190" }, { y: -10, rotation: 2.5, svgOrigin: "650 1190" }, 0.9, t + 0.7, t + (o.bob || 3.9));
      return null;
    }
    if (mode === "drift") {
      L = left(t, t1, 3);
      PF.X("mo_floodSed", { tx: 70, ty: -44, r: 3 }, t, L, "sine.inOut");
      return null;
    }
    if (mode === "ruler") {                                 // zvisle pravitko (vyrez vlavo hore)
      PF.O("#mo_floodSr", 0, 1, t, 0.06);
      tl.fromTo("#mo_floodSrI", { scale: 0.3, rotation: -8, svgOrigin: "150 795" }, { scale: 1, rotation: 0, svgOrigin: "150 795", duration: 0.35, ease: "back.out(2)", immediateRender: false }, t);
      L = left(t, t1, 3);
      PF.X("mo_floodSed", { tx: 150, ty: -46, r: -2 }, t, L, "sine.inOut");
      return null;
    }
    if (mode === "measure") {                               // voda vo vyreze stupa po 12
      L = left(t, t1, 0.8);
      tl.fromTo("#mo_floodSrW", { y: 0 }, { y: -344, duration: L, ease: "power1.inOut", immediateRender: false }, t);
      for (var i = 2; i <= 12; i += 2) tl.fromTo("#mo_floodSn" + i, { scale: 1, svgOrigin: "206 " + (964 - 27 * i) }, { scale: 1.35, svgOrigin: "206 " + (964 - 27 * i), duration: 0.08, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + L * (20 + 27 * i) / 344 - 0.08);
      tl.set("#mo_floodSn12", { attr: { fill: RED } }, t + L);
      PF.punch(t + L, 1.03);
      return null;
    }
    if (mode === "two") {                                    // voda 2 stopy: sedan odplava, prichadza velke SUV
      lvl(t, 24, 0.8, "power2.inOut");
      PF.O("#mo_floodSr", 1, 0, t, 0.2);
      PF.X("mo_floodZ", ZW2, t, 0.6, "power2.inOut");
      PF.X("mo_floodSed", { tx: 1300, ty: -50, r: 9 }, t, 0.9, "power2.in");
      PF.X("mo_floodSuv", { tx: -900, ty: 0, r: 0 }, t, 0);
      PF.X("mo_floodSuv", { tx: 280, ty: 0, r: 0 }, t + 0.35, 0.85, "power2.out");
      shake(t + 0.3, 0.3, 8);
      return null;
    }
    if (mode === "suv") {                                    // SUV sa nadvihne
      PF.X("mo_floodSuv", { tx: 280, ty: -50, r: -4 }, t, 0.45, "back.out(1.8)");
      splash("mo_floodZ", 980, 1140, t + 0.1, 1.0); splash("mo_floodZ", 320, 1140, t + 0.2, 0.9);
      yoyo("#mo_floodSuvB", { y: 0, rotation: 0, svgOrigin: "370 1150" }, { y: -10, rotation: 2.5, svgOrigin: "370 1150" }, 0.8, t + 0.45, t + 2.05);
      return null;
    }
    if (mode === "truck") {                                  // prud ho tlaci do strany
      L = left(t, t1, 1.0);
      PF.X("mo_floodSuv", { tx: 370, ty: -56, r: 5 }, t, L, "sine.inOut");
      splash("mo_floodZ", 1000, 1140, t + 0.05, 1.1); shake(t, 0.25, 6);
      return null;
    }
    if (mode === "pan") {                                    // SUV odplava, pohlad na cestu pod vodou
      PF.X("mo_floodSuv", { tx: 1500, ty: -60, r: 10 }, t - 0.25, 0.4, "power2.in"); PF.O("#mo_floodSuv", 1, 0, t + 0.1, 0.05);
      PF.X("mo_floodZ", ZU, t, 0.7, "power2.inOut");
      PF.O("#mo_floodCl", 0.8, 0, t, 0.4);
      return null;
    }
    if (mode === "xray") {
      PF.O("#mo_floodCv", 0, 1, t + 0.1, 0.35);
      PF.O("#mo_floodXr", 0, 1, t, 0.1);
      tl.fromTo("#mo_floodXr", { opacity: 1 }, { opacity: 0.35, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 0.2);
      return null;
    }
    if (mode === "crack") {                                  // asfalt praskne, voda zacne tiect do diery
      PF.O("#mo_floodCk", 0, 1, t, 0.08);
      PF.XY("mo_floodCh0", { r: 3 }, t, 0.08, "sine.inOut", 3); PF.XY("mo_floodCh1", { r: -3 }, t, 0.08, "sine.inOut", 3);
      PF.S("#mo_floodPr", { opacity: 1 }, t + 0.05);
      PF.AT("#mo_floodPrR", { height: 0 }, { height: 140 }, t + 0.05, 0.3, "power1.in");
      shake(t, 0.25, 6);
      return null;
    }
    if (mode === "collapse") {
      PF.X("mo_floodCh0", { r: 42, ty: 110 }, t, 0.45, "power2.in");
      PF.X("mo_floodCh1", { r: -46, ty: 120 }, t + 0.05, 0.45, "power2.in");
      PF.O("#mo_floodCk", 1, 0, t, 0.1);
      PF.O("#mo_floodXr", 1, 0, t, 0.15);
      PF.S("#mo_floodPr", { opacity: 1 }, t);
      PF.AT("#mo_floodPrR", { x: 752, width: 36, height: 140 }, { x: 620, width: 300, height: 220 }, t + 0.1, 0.35, "power2.out");
      PF.S("#mo_floodDb", { opacity: 1 }, t + 0.1);
      [[0, -10, 150], [1, 6, 170], [2, 14, 130]].forEach(function (q) { tl.fromTo("#mo_floodDb" + q[0], { x: 0, y: 0 }, { x: q[1], y: q[2], duration: 0.5, ease: "power2.in", immediateRender: false }, t + 0.1); });
      PF.XY("mo_floodDwFi", { ty: -96 + 10 }, t + 0.3, 0.2, "sine.inOut", 1);
      PF.punch(t + 0.42, 1.06); shake(t + 0.42, 0.45, 14); flash(t + 0.42, 0.25);
      return null;
    }
    return null;
  };

  // ================= STLPEC: OVER HALF utopenych pri zaplavach (karta)
  function buildBar() {
    if (st.flb) return; st.flb = 1;
    var bws = ""; for (var i = 0; i < 12; i++) for (var x = -300; x < 1400; x += 150) bws += 'M' + (x + (i % 2) * 75) + ' ' + (1270 + i * 56) + ' q22 -9 44 0 ';
    UI().insertAdjacentHTML("beforeend", '<div id="mo_floodBc" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0">' +
      '<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;background:#161c27;opacity:0.72"></div>' +
      '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px">' +
      '<g id="mo_floodBw"><path d="' + wave(1230, 12, 54, -120, 1300) + ' V2000 H-120 Z" fill="url(#mo_floodMud)" opacity="0.92"/>' +
      '<g id="mo_floodBws"><path d="' + bws + '" stroke="' + FOAM + '" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.55"/></g>' +
      '<g id="mo_floodBwt"><path d="' + wave(1230, 12, 54, -120, 1300) + '" fill="none" stroke="' + FOAM + '" stroke-width="8"/></g></g>' +
      rain("mo_floodBrn", -300, 1400) + '</svg>' +
      '<div id="mo_floodBcIn" class="mo-paper" style="position:absolute;left:60px;top:520px;width:960px;box-sizing:border-box;padding:26px 40px 28px;line-height:1">' +
      '<div style="font-family:Hand;font-weight:700;font-size:46px;letter-spacing:.12em;color:' + RED + ';line-height:1.2">FLOOD DROWNINGS</div>' +
      '<svg viewBox="0 0 880 230" style="position:static;display:block;width:880px;height:230px;margin-top:14px">' +
      '<defs><clipPath id="mo_floodBcl"><rect x="0" y="30" width="880" height="170" rx="22"/></clipPath></defs>' +
      '<g clip-path="url(#mo_floodBcl)"><rect x="0" y="30" width="880" height="170" fill="#cfc8bb"/>' +
      '<rect id="mo_floodBf" x="0" y="30" width="0" height="170" fill="' + RED + '"/>' +
      '<g id="mo_floodBcar"><g transform="translate(0 0)"><path d="M70 150 Q70 128 92 126 L130 124 L160 96 Q168 90 180 90 L240 90 Q252 90 260 98 L292 124 L320 128 Q340 132 340 150 L340 162 Q340 168 334 168 L76 168 Q70 168 70 162 Z" fill="#fbf5ea" stroke="' + INK + '" stroke-width="6"/>' +
      '<path d="M170 122 L186 102 L216 102 L216 122 Z M228 102 L250 102 L270 122 L228 122 Z" fill="#9fd0e6"/>' +
      '<circle cx="130" cy="168" r="20" fill="' + INK + '"/><circle cx="282" cy="168" r="20" fill="' + INK + '"/>' +
      '<path d="M40 176 q20 -10 40 0 q20 10 40 0 q20 -10 40 0 q20 10 40 0 q20 -10 40 0 q20 10 40 0 q20 -10 40 0 q20 10 40 0" fill="none" stroke="#ffffff" stroke-width="6"/></g></g>' +
      '<g id="mo_floodBwv" transform="translate(690 115)"><g id="mo_floodBwvI"><path d="M-80 10 q20 -24 40 0 q20 24 40 0 q20 -24 40 0 q20 24 40 0" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M-80 40 q20 -24 40 0 q20 24 40 0 q20 -24 40 0 q20 24 40 0" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.7"/></g></g></g>' +
      '<rect x="0" y="30" width="880" height="170" rx="22" fill="none" stroke="' + INK + '" stroke-width="7"/>' +
      '<path d="M440 18 V212" stroke="' + INK + '" stroke-width="5" stroke-dasharray="12 9"/></svg>' +
      '<div id="mo_floodBt" style="font-family:Pop;font-weight:600;font-size:104px;line-height:1.1;color:' + RED + ';opacity:0;margin-top:10px;margin-bottom:26px">OVER HALF</div>' +
      '<div id="mo_floodBs" style="font-family:Hand;font-weight:700;font-size:44px;line-height:1.2;color:' + INK + ';opacity:0">HAPPEN DRIVING INTO FLOOD WATER</div>' +
      '</div></div>');
  }
  M.fdbar = function (t, mode, t1, o) {
    o = o || {}; buildBar();
    if (mode === "half") {
      PF.AT("#mo_floodBf", { width: 0 }, { width: 500 }, t, 0.45, "power2.out");
      PF.S("#mo_floodBt", { opacity: 1 }, t + 0.3);
      tl.fromTo("#mo_floodBt", { scale: 2.2 }, { scale: 1, duration: 0.3, ease: "power3.in", immediateRender: false }, t + 0.3);
      PF.punch(t + 0.6, 1.05); shake(t + 0.6, 0.3, 10);
      return null;
    }
    if (mode === "car") {
      PF.S("#mo_floodBcar", { opacity: 1 }, t);
      tl.fromTo("#mo_floodBcar", { x: -360 }, { x: 40, duration: 0.5, ease: "power2.out", immediateRender: false }, t);
      tl.fromTo("#mo_floodBcar", { y: 0 }, { y: -6, duration: 0.15, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 0.5);
      PF.O("#mo_floodBs", 0, 1, t + 0.2, 0.2);
      return null;
    }
    if (mode === "wave") {
      tl.fromTo("#mo_floodBwvI", { x: 0 }, { x: 22, duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, t);
      tl.fromTo("#mo_floodBw", { y: 0 }, { y: -60, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t);
      tl.fromTo("#mo_floodBf", { opacity: 1 }, { opacity: 0.75, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t);
      return null;
    }
    // "" = karta
    if (!st.flb2) { st.flb2 = 1; loopTo("#mo_floodBrn", { y: 0 }, { y: 480 }, 0.42); loopTo("#mo_floodBws", { x: 0 }, { x: 150 }, 0.5); yoyo("#mo_floodBwt", { x: 0 }, { x: 26 }, 0.9); }
    yoyo("#mo_floodBcIn", { y: 0 }, { y: -12 }, 1.3, t + 0.4, (t1 || t + 4) - 0.2);
    tl.fromTo("#mo_floodBw", { y: 140 }, { y: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, t);
    R.clean("fddp", t + 0.15, 0.15);
    PF.S("#mo_floodBcar", { opacity: 0 }, t);
    PF.O("#mo_floodBc", 0, 1, t, 0.15);
    tl.fromTo("#mo_floodBcIn", { scale: 0.5, rotation: -5 }, { scale: 1, rotation: -1, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t);
    R.dirty("fdbar", function (tt, d) {
      PF.O("#mo_floodBc", 1, 0, tt, d ? 0.15 : 0.01);
      PF.S("#mo_floodBt,#mo_floodBs", { opacity: 0 }, tt + 0.2); PF.S("#mo_floodBf", { attr: { width: 0 } }, tt + 0.2);
    });
    return null;
  };

  // ================= POHLAD ZHORA: otoc sa, zabrana, nejazdi okolo (panel)
  function bez(p0, p1, p2, p3, u) { var v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]; }
  function buildTop() {
    if (st.flt) return; st.flt = 1;
    var sv = PF.panel("mo_floodTp", 4, true), m = "", i, tf = "", ws = "", dots = "", r = PF.rnd(91), stp = "";
    m += '<rect x="-20" y="-20" width="1120" height="1960" fill="#557544"/>';
    for (i = 0; i < 90; i++) { var gx = (r() * 1080).toFixed(0), gy = (r() * 1920).toFixed(0); tf += 'M' + gx + ' ' + gy + ' l6 -16 l6 16 '; }
    m += '<path d="' + tf + '" stroke="#476637" stroke-width="5" fill="none"/>';
    m += '<rect x="340" y="-20" width="400" height="1960" fill="#3c3f46"/><rect x="350" y="-20" width="8" height="1960" fill="#e8e2c8"/><rect x="722" y="-20" width="8" height="1960" fill="#e8e2c8"/>';
    for (i = 0; i < 18; i++) m += '<rect x="535" y="' + (i * 120 - 20) + '" width="10" height="64" fill="#f2c94c"/>';
    for (i = 0; i < 9; i++) { var ry = 380 + i * 46; for (var x = -400; x < 1500; x += 150) ws += 'M' + (x + (i % 2) * 75) + ' ' + ry + ' q22 -10 44 0 '; }
    m += '<path d="' + wave(370, 14, 60, -200, 1300) + ' L1300 760 ' + wave(770, 14, 60, -200, 1300).replace(/^M-200 770/, "").replace(/^ /, "") + '" fill="none"/>';
    m += '<path d="M-200 370 ' + wave(370, 14, 60, -200, 1300).slice(("M-200 370").length) + ' V780 H-200 Z" fill="url(#mo_floodMud)"/>';
    m += '<g clip-path="url(#mo_floodTwc)"><g id="mo_floodTws"><path d="' + ws + '" stroke="' + FOAM + '" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.6"/></g></g>';
    m += '<g id="mo_floodTwt"><path d="' + wave(370, 14, 60, -200, 1300) + '" fill="none" stroke="' + FOAM + '" stroke-width="8"/><path d="' + wave(780, 10, 50, -200, 1300) + '" fill="none" stroke="' + FOAM + '" stroke-width="8"/></g>';
    // zabrana
    for (i = 0; i < 9; i++) stp += '<path d="M' + (330 + i * 50) + ' 870 l30 -40 h26 l-30 40 Z" fill="' + RED + '"/>';
    m += '<g id="mo_floodBr" opacity="0"><g id="mo_floodBrI"><rect x="310" y="826" width="460" height="48" rx="8" fill="#ffffff" stroke="' + INK + '" stroke-width="6"/>' +
      '<g clip-path="url(#mo_floodBrc)">' + stp + '</g><rect x="310" y="826" width="460" height="48" rx="8" fill="none" stroke="' + INK + '" stroke-width="6"/>' +
      '<rect x="318" y="874" width="22" height="34" fill="' + INK + '"/><rect x="740" y="874" width="22" height="34" fill="' + INK + '"/>' +
      '<circle cx="329" cy="826" r="14" fill="#ffb21e" stroke="' + INK + '" stroke-width="4"/><circle cx="751" cy="826" r="14" fill="#ffb21e" stroke="' + INK + '" stroke-width="4"/></g></g>';
    // bodkovana cesta okolo zabrany
    var P0 = [640, 1120], P1 = [660, 980], P2 = [880, 990], P3 = [870, 830], Q1 = [860, 700], Q2 = [700, 700], Q3 = [650, 560];
    for (i = 0; i < 16; i++) { var u = i / 16, q = i < 8 ? bez(P0, P1, P2, P3, u * 2) : bez(P3, Q1, Q2, Q3, (u - 0.5) * 2);
      dots += '<circle id="mo_floodPd' + i + '" cx="' + q[0].toFixed(0) + '" cy="' + q[1].toFixed(0) + '" r="11" fill="#ffffff" stroke="' + INK + '" stroke-width="4" opacity="0"/>'; }
    m += '<g id="mo_floodPth">' + dots + '<path id="mo_floodPa" d="M622 600 L650 548 L682 596 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4" opacity="0"/></g>';
    m += '<g id="mo_floodX" opacity="0"><g id="mo_floodXI"><path d="M800 760 L940 900 M940 760 L800 900" stroke="#ffffff" stroke-width="44" stroke-linecap="round"/><path d="M800 760 L940 900 M940 760 L800 900" stroke="' + RED + '" stroke-width="28" stroke-linecap="round"/></g></g>';
    // auto zhora (predok hore)
    m += '<g id="mo_floodTc"><g id="mo_floodTcI"><rect x="582" y="900" width="116" height="200" rx="34" fill="' + CAR + '" stroke="' + CARD + '" stroke-width="6"/>' +
      '<path d="M596 950 Q640 930 684 950 L678 985 Q640 975 602 985 Z" fill="#bfe0ee"/><rect x="600" y="990" width="80" height="62" rx="12" fill="' + CARD + '"/>' +
      '<path d="M602 1060 Q640 1068 678 1060 L684 1082 Q640 1092 596 1082 Z" fill="#bfe0ee"/>' +
      '<rect x="590" y="902" width="24" height="12" rx="5" fill="#ffd34d"/><rect x="666" y="902" width="24" height="12" rx="5" fill="#ffd34d"/></g></g>';
    sv.insertAdjacentHTML("afterbegin", '<defs><clipPath id="mo_floodTwc"><path d="M-200 370 ' + wave(370, 14, 60, -200, 1300).slice(("M-200 370").length) + ' V780 H-200 Z"/></clipPath>' +
      '<clipPath id="mo_floodBrc"><rect x="310" y="826" width="460" height="48" rx="8"/></clipPath></defs>');
    sv.insertAdjacentHTML("beforeend", m);
    PF.P("mo_floodTc", 540, 1000, { ty: 380 }); PF.X("mo_floodTc", {}, 0, 0);
    loopTo("#mo_floodTws", { x: 0 }, { x: 150 }, 0.55);
    yoyo("#mo_floodTwt", { x: 0 }, { x: 24 }, 1.0);
  }
  M.fdtop = function (t, mode, t1, o) {
    o = o || {}; buildTop(); var L;
    if (mode === "uturn") {
      L = left(t, t1, 1.5);
      PF.X("mo_floodTc", { ty: 0, r: -180 }, t, L * 0.55, "power1.inOut");
      PF.X("mo_floodTc", { ty: 380, r: -180 }, t + L * 0.55, L * 0.45, "power2.in");
      return null;
    }
    if (mode === "barrier") {
      PF.S("#mo_floodBr", { opacity: 1 }, t);
      tl.fromTo("#mo_floodBrI", { scaleY: 0.05, svgOrigin: "540 874" }, { scaleY: 1, svgOrigin: "540 874", duration: 0.3, ease: "back.out(2.6)", immediateRender: false }, t);
      shake(t + 0.25, 0.2, 6);
      return null;
    }
    if (mode === "path") {
      L = left(t, t1, 0.7);
      for (var i = 0; i < 16; i++) PF.S("#mo_floodPd" + i, { opacity: 1 }, t + L * i / 16);
      PF.S("#mo_floodPa", { opacity: 1 }, t + L);
      return null;
    }
    if (mode === "x") {
      PF.S("#mo_floodX", { opacity: 1 }, t);
      tl.fromTo("#mo_floodXI", { scale: 2.4, svgOrigin: "870 830" }, { scale: 1, svgOrigin: "870 830", duration: 0.25, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.25, 1.05); shake(t + 0.25, 0.3, 12);
      return null;
    }
    // "" = panel, auto prichadza k vode
    R.clean("fdbar", t, 0.15);
    PF.X("mo_floodTc", { ty: 380, r: 0 }, t - 0.2, 0);
    wipeIn("#mo_floodTp", t);
    PF.X("mo_floodTc", { ty: 40 }, t, left(t, t1, 0.7), "power2.out");
    R.dirty("fdtop", function (tt, d) { PF.O("#mo_floodTp", 1, 0, tt, d ? 0.15 : 0.01); });
    return null;
  };
})();
