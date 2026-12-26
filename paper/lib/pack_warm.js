// pack_warm.js - momenty pre video 062 Warming Someone Freezing
// wmscene ""     = (len hook_do "@0.0") autobusova zastavka za sumraku, snezenie, hrdina v mokrom kabate sa objima a je modry; pomocnicka skryta; bez dirty
//         "room" = kruhovy prechod do teplej izby, hrdina pusti ruky, menej modry (dirty "wmroom")
//         "rain" = spat na ulici: dazd namiesto snehu, tmavsia obloha (dirty "wmrain")
//         "wet"  = kvapky z hrdinu, kabat stmavne, trasenie, modrejsi (dirty "wmwet")
// wmopen ""      = (len hook_do "@0.0") karta WARM WHAT FIRST? s HANDS? FEET? CHEST? od snimku 0 + naraz nadpisu; na konci haku vyleti hore; bez dirty
//        "q"     = otazniky okolo hlavy, hlava sa kyva (zmateny)
//        "pulse" = tri moznosti pulznu po rade
//        "back"  = karta sa vrati na miesto snimku 0 (koniec videa)
//        "ans"   = CHEST zozelenie + fajka, HANDS/FEET preskrtnute (dirty "wmans")
// wmface name    = vyraz bez pohybu kamery (dirty "face")
// wmslots ""/"1".."4"/"all" = 4 kolieska krokov hore (dirty "wmslots")
// wmbath ""/"but"/"x" = karta HOT BATH? s parou; "x" = X + DON'T LIST (dirty "wmbath")
// wmsigns "shiver"/"hands"/"words"/"sleepy"/"hypo"/"emerg" = priznaky pri hrdinovi, potom HYPOTHERMIA + EMERGENCY (dirty "wmsigns")
// wmhelp ""/"call"/"hug"/"mug" = pomocnicka prijde, telefonuje, objime, poda hrnek (dirty "wmhelp")
// wmcoat ""/"wet" = mokry kabat odletí na zem, kaluz (dirty "wmcoat")
// wmcore ""/"chest"/"neck"/"head" = stred tela zahreje, popisky (pri "head" aj GROIN na slove groin) (dirty "wmcore")
// wmwrap ""/"skin"/"dry" = deka, objatie SKIN TO SKIN, druha deka cez oboch UNDER DRY LAYERS (dirty "wmwrap", stitky "wmchip")
// wmdrink "awake"/"mug"/"no" = otvorene oci AWAKE, teply hrnek, karta NO ALCOHOL (dirty "wmdrink")
// wmheat ""/"x1"/"x2"/"x3" = karta HOT WATER / HEATING PAD / HEAT LAMP, X po jednom (dirty "wmheat")
// wmtherm "" = karta 40°F IF WET (dirty "wmtherm")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake, uid = H.uid;
  var INK = "#2b2320", RED = "#d9483b", PAPER = "#fbf5ea", GRN = "#3aa45c", NAVY = "#26324f", ORG = "#f08a2b", BLUE = "#3f7fbf";
  var COAT = "#6d7787", COATD = "#4f5866", SKIN = "#e3ae82", SKIND = "#c68b5e";
  var SC = 0.72, HTX = 300, HOFF = 760;                       // mierka postav, pomocnicka: miesto v izbe / mimo obrazu
  var ARMS = [-36, 36], REL = [14, -14];                      // objima sa (zima) / ruky dole (v izbe)
  function TOT() { return PF.VO.total || 45; }
  function wp(x, y) { return [540 + (x - 540) * SC, 1100 + (y - 60 - 1100) * SC]; }   // horna cast hrdinu (izbove suradnice) -> svet
  function faceBack() { R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function setTint(v, t, d) { var a = st.wm.tint; if (a === v) return; C().hero.tint("#8fb8f0", a, v, t, d || 0.01); st.wm.tint = v; }
  function arms(a, t, d, e) { var p = C().hero.p; PF.X(p + "armL", { r: a[0] }, t, d || 0, e); PF.X(p + "armR", { r: a[1] }, t, d || 0, e); }
  function pop(sel, t, s0) { tl.fromTo(sel, { scale: s0 || 0.4, rotation: -7 }, { scale: 1, rotation: -1.5, duration: 0.34, ease: "back.out(2)", immediateRender: false }, t); }
  function txt(x, y, s, col, str, extra) { return '<text x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + s + 'px;text-anchor:middle;fill:' + col + '"' + (extra || "") + '>' + str + '</text>'; }
  function xMark(id, x0, y0, x1, y1, w) {
    return '<g id="' + id + '" opacity="0"><g id="' + id + 'In"><path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + ' M' + x1 + ' ' + y0 + ' L' + x0 + ' ' + y1 + '" stroke="' + PAPER + '" stroke-width="' + (w + 16) + '" stroke-linecap="round"/>' +
      '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + ' M' + x1 + ' ' + y0 + ' L' + x0 + ' ' + y1 + '" stroke="' + RED + '" stroke-width="' + w + '" stroke-linecap="round"/></g></g>';
  }
  function xIn(id, t, cx, cy) {                          // X buchne (v SVG karty)
    PF.O("#" + id, 0, 1, t, 0.02);
    tl.fromTo("#" + id + "In", { scale: 2.2, rotation: -14, svgOrigin: cx + " " + cy }, { scale: 1, rotation: 0, svgOrigin: cx + " " + cy, duration: 0.16, ease: "power3.in", immediateRender: false }, t);
  }

  // ================= SCENA
  function street(rr) {
    var m = '<rect x="-700" y="-800" width="2480" height="2200" fill="url(#mo_wmSky)"/>', i, j;
    [[-260, 280, 610], [40, 200, 730], [230, 230, 560], [450, 170, 690], [610, 250, 520], [850, 210, 650], [1050, 300, 590]].forEach(function (b) {
      m += '<rect x="' + b[0] + '" y="' + b[2] + '" width="' + b[1] + '" height="' + (1310 - b[2]) + '" fill="#2a2d5a"/>';
      for (j = 0; j < 12; j++) for (i = 0; i < 4; i++) {
        var wx = b[0] + 22 + i * (b[1] - 44) / 4, wy = b[2] + 30 + j * 56; if (wy > 1240) continue;
        m += '<rect x="' + wx.toFixed(0) + '" y="' + wy + '" width="24" height="32" rx="3" fill="' + (rr() < 0.42 ? "#ffd98a" : "#3b3f72") + '"/>';
      }
    });
    // lampa vpravo
    m += '<circle cx="900" cy="470" r="250" fill="url(#mo_wmLampG)"/>' +
      '<polygon points="872,470 928,470 1080,1340 720,1340" fill="#ffe6a8" opacity="0.12"/>' +
      '<rect x="980" y="440" width="14" height="900" fill="#262a45"/><path d="M987 450 Q 987 420 950 420 L 900 420" fill="none" stroke="#262a45" stroke-width="12"/>' +
      '<path d="M872 420 L 928 420 L 940 462 L 860 462 Z" fill="#262a45"/><rect x="872" y="458" width="56" height="12" rx="5" fill="#fff4cc"/>';
    // znacka BUS
    m += '<rect x="46" y="640" width="14" height="700" fill="#3b3f55"/><circle cx="53" cy="640" r="54" fill="#2f7fc0" stroke="#ffffff" stroke-width="6"/>' + txt(53, 653, 34, "#ffffff", "BUS");
    // pristresok
    m += '<rect x="164" y="604" width="752" height="590" fill="#cfe6f0" opacity="0.2"/><rect x="164" y="604" width="752" height="590" fill="none" stroke="#e8f4f9" stroke-width="5" opacity="0.5"/>' +
      '<rect x="196" y="650" width="190" height="290" rx="8" fill="#f2b544" opacity="0.85"/><circle cx="291" cy="740" r="54" fill="#e06a3b" opacity="0.9"/><rect x="226" y="830" width="130" height="22" rx="8" fill="#ffffff" opacity="0.7"/><rect x="226" y="870" width="90" height="18" rx="8" fill="#ffffff" opacity="0.6"/>' +
      '<rect x="140" y="590" width="24" height="750" fill="#274a55"/><rect x="916" y="590" width="24" height="750" fill="#274a55"/>' +
      '<rect x="110" y="560" width="860" height="40" rx="12" fill="#34606c" stroke="#23434c" stroke-width="4"/>' +
      '<path d="M108 564 Q 160 530 260 540 Q 360 526 480 538 Q 600 524 720 538 Q 840 526 972 558 L 972 568 L 108 568 Z" fill="#f4f8fd"/>';
    // lavica
    m += '<rect x="230" y="1080" width="620" height="22" rx="8" fill="#8b5a3c"/><rect x="270" y="1190" width="18" height="150" fill="#3b3f55"/><rect x="792" y="1190" width="18" height="150" fill="#3b3f55"/>' +
      '<rect x="230" y="1165" width="620" height="28" rx="8" fill="#8b5a3c"/><path d="M236 1166 Q 300 1150 380 1160 Q 470 1148 560 1160 Q 680 1150 844 1164 Z" fill="#f4f8fd"/>';
    // zem
    m += '<rect x="-700" y="1300" width="2480" height="1000" fill="url(#mo_wmGnd)"/>' +
      '<path d="M-700 1310 C -300 1280 0 1300 160 1290 C 300 1282 420 1302 560 1294 C 760 1282 900 1300 1100 1290 C 1400 1280 1600 1300 1780 1296 V1330 H-700 Z" fill="#f4f8fd"/>' +
      '<path d="M-60 1340 Q 40 1270 160 1330 Z M920 1336 Q 1010 1262 1130 1332 Z" fill="#f4f8fd" stroke="#c4d2e8" stroke-width="4"/>' +
      '<rect x="-700" y="1468" width="2480" height="16" fill="#8d9ab0"/><rect x="-700" y="1484" width="2480" height="900" fill="#3c4058"/>';
    m += '<rect id="mo_wmDk" x="-700" y="-800" width="2480" height="2300" fill="#141a38" opacity="0"/>';
    return m;
  }
  function room() {
    var m = '<rect x="-700" y="-800" width="2480" height="2100" fill="#e7c49a"/><g fill="#dcb586" opacity="0.55">', x;
    for (x = -700; x < 1780; x += 80) m += '<rect x="' + x + '" y="-800" width="34" height="2100"/>';
    m += '</g>';
    m += '<rect x="100" y="420" width="300" height="380" rx="10" fill="' + PAPER + '"/><rect x="118" y="438" width="264" height="344" fill="#22386a"/>' +
      '<g fill="#ffffff" opacity="0.85"><circle cx="150" cy="480" r="5"/><circle cx="210" cy="560" r="4"/><circle cx="320" cy="500" r="6"/><circle cx="170" cy="690" r="5"/><circle cx="300" cy="650" r="4"/><circle cx="350" cy="740" r="5"/><circle cx="230" cy="740" r="4"/></g>' +
      '<rect x="246" y="438" width="8" height="344" fill="' + PAPER + '"/><rect x="118" y="606" width="264" height="8" fill="' + PAPER + '"/>' +
      '<path d="M66 400 Q 120 600 80 830 L 130 830 Q 150 600 140 400 Z" fill="#b8433a"/><path d="M434 400 Q 380 600 420 830 L 370 830 Q 350 600 360 400 Z" fill="#b8433a"/>' +
      '<rect x="56" y="388" width="388" height="16" rx="8" fill="#7a4a2e"/>';
    m += '<circle cx="931" cy="620" r="340" fill="url(#mo_wmWarmG)"/>' +
      '<rect x="925" y="650" width="12" height="690" fill="#5a3d2b"/><ellipse cx="931" cy="1340" rx="60" ry="14" fill="#5a3d2b"/>' +
      '<path d="M880 560 L 982 560 L 1012 650 L 850 650 Z" fill="#f7d77f" stroke="#d9a93f" stroke-width="4"/>';
    m += '<rect x="-700" y="1290" width="2480" height="22" fill="#9b6a43"/><rect x="-700" y="1312" width="2480" height="1000" fill="#b9824f"/>' +
      '<g stroke="#a06d3f" stroke-width="4"><path d="M-700 1380 H1780 M-700 1450 H1780"/><path d="M100 1312 V1380 M520 1380 V1450 M840 1312 V1380 M300 1450 V1520"/></g>' +
      '<ellipse cx="540" cy="1372" rx="440" ry="62" fill="#c0563f"/><ellipse cx="540" cy="1372" rx="370" ry="44" fill="none" stroke="#e6a35b" stroke-width="6"/>' +
      '<rect x="-700" y="-800" width="2480" height="2300" fill="#ffb066" opacity="0.08"/>';
    return m;
  }
  function coat() {
    return '<g id="mo_wmCoat"><g filter="url(#cut)"><path d="M440 896 C 396 956 366 1070 372 1180 C 378 1268 448 1304 540 1304 C 632 1304 702 1268 708 1180 C 714 1070 684 956 640 896 Z" fill="' + COAT + '" stroke="' + COATD + '" stroke-width="6"/></g>' +
      '<path d="M498 898 L540 984 L582 898 Z" fill="#8c3a4b"/>' +
      '<path d="M462 898 L540 1000 L506 898 Z M618 898 L540 1000 L574 898 Z" fill="#59626f" stroke="' + COATD + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M540 1000 V1296" stroke="' + COATD + '" stroke-width="5"/><g fill="#3c4350"><circle cx="562" cy="1050" r="9"/><circle cx="562" cy="1130" r="9"/><circle cx="562" cy="1210" r="9"/></g>' +
      '<path d="M404 1160 h44 M632 1160 h44" stroke="' + COATD + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path id="mo_wmCoatW" d="M440 896 C 396 956 366 1070 372 1180 C 378 1268 448 1304 540 1304 C 632 1304 702 1268 708 1180 C 714 1070 684 956 640 896 Z" fill="#1f2a44" opacity="0"/>' +
      '<ellipse cx="456" cy="912" rx="44" ry="15" fill="#f4f8fd"/><ellipse cx="624" cy="912" rx="44" ry="15" fill="#f4f8fd"/></g>';
  }
  function build() {
    if (st.wm) return st.wm;
    var Hh = C().hero, p = Hh.p, rr = PF.rnd(6201), i, T = PF.VO.total;
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_wmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2350"/><stop offset="0.5" stop-color="#3b3f7a"/><stop offset="0.8" stop-color="#8a6a9a"/><stop offset="1" stop-color="#d99a86"/></linearGradient>' +
      '<linearGradient id="mo_wmGnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d6ea"/><stop offset="1" stop-color="#eef3fa"/></linearGradient>' +
      '<radialGradient id="mo_wmLampG"><stop offset="0" stop-color="#ffe2a0" stop-opacity="0.7"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="mo_wmWarmG"><stop offset="0" stop-color="#fff0c4" stop-opacity="0.85"/><stop offset="1" stop-color="#fff0c4" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="mo_wmCoreG"><stop offset="0" stop-color="#ff9a3c" stop-opacity="0.75"/><stop offset="0.7" stop-color="#ff9a3c" stop-opacity="0.35"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="mo_wmRmC"><circle id="mo_wmRmCc" cx="540" cy="1000" r="0"/></clipPath>');
    // sneh (za hrdinom), tri useky = slucka bez skoku
    var sn = "", fl = [];
    for (i = 0; i < 56; i++) {
      var fx0 = -100 + rr() * 1300, dr = -90 + rr() * 120, f0 = rr();
      fl.push([fx0, dr, f0, PF.loopPeriod(2.6 + rr() * 1.6)]);
      sn += '<circle id="mo_wmSn' + i + '" cx="0" cy="0" r="' + (3 + rr() * 5).toFixed(1) + '" opacity="' + (0.6 + rr() * 0.4).toFixed(2) + '"/>';
    }
    var rain = "", rb = [], k;
    for (i = 0; i < 16; i++) rb.push([rr() * 1300 - 100, rr() * 400]);
    for (k = -2; k < 5; k++) rb.forEach(function (q) { var y = q[1] + k * 400; rain += '<path d="M' + q[0].toFixed(0) + ' ' + y.toFixed(0) + ' l-16 70" />'; });
    var stH = '<g id="mo_wmSt">' + street(rr) + '<g id="mo_wmFl" fill="#ffffff">' + sn + '</g>' +
      '<g id="mo_wmRn" opacity="0"><g id="mo_wmRnIn" stroke="#cfe2ff" stroke-width="5" stroke-linecap="round" opacity="0.75">' + rain + '</g></g></g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", stH + '<g clip-path="url(#mo_wmRmC)"><g id="mo_wmRm">' + room() + '</g></g>');
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_wmFr"></g><g id="mo_wmFx"></g>');
    // kabat na hrdinovi (od snimku 0)
    document.getElementById(p + "head").insertAdjacentHTML("beforebegin", coat());
    ["L", "R"].forEach(function (s) {
      var a = document.getElementById(p + "arm" + s), hc = a.querySelector("circle"), x = s === "L" ? 402 : 626;
      hc.insertAdjacentHTML("beforebegin", '<g id="mo_wmSl' + s + '"><rect x="' + (x - 5) + '" y="940" width="62" height="214" rx="30" fill="' + COAT + '" stroke="' + COATD + '" stroke-width="6"/>' +
        '<rect x="' + (x - 6) + '" y="1104" width="64" height="34" rx="14" fill="' + COATD + '"/></g>');
    });
    // pomocnicka (skryta)
    var B = PF.charBiped({ id: "mo_wmh", look: "clothed", outfit: "hoodie", hairStyle: "long", skin: "#7f5033", skinDark: "#653d24", hair: "#1a120d",
      suit: "#2f6fb0", suitDark: "#24568a", patch: "#f6c343", lashes: true, armL: 18, armR: -18 });
    document.getElementById("mo_wmh_armL").insertAdjacentHTML("beforeend", '<g id="mo_wmPh" opacity="0"><rect x="404" y="1114" width="48" height="84" rx="10" fill="#1f2430" stroke="#ffffff" stroke-width="4"/><rect x="411" y="1124" width="34" height="56" rx="4" fill="#7fd0ff"/></g>');
    PF.add("M", '<g id="mo_wmFr2"></g>');
    PF.S("#mo_wmh_float", { opacity: 0 }, 0); PF.X("mo_wmh_float", { tx: HOFF, s: SC }, 0, 0);
    B.eyes("eyesN", 0); B.mouth("mSmile", 0); B.look(-10, 0, 0, 0);
    // vlocky padaju
    fl.forEach(function (q, j) {
      var sel = "#mo_wmSn" + j, P = q[3], n = Math.max(0, Math.round(T / P) - 1), pos = function (y) { return "translate(" + (q[0] + q[1] * (y + 60) / 1460).toFixed(1) + " " + y.toFixed(1) + ")"; },
        y0 = -60 + q[2] * 1460, a = P * (1 - q[2]);
      tl.set(sel, { attr: { transform: pos(y0) } }, 0);
      if (!(T > 0)) return;
      tl.fromTo(sel, { attr: { transform: pos(y0) } }, { attr: { transform: pos(1400) }, duration: Math.max(0.01, a), ease: "none", immediateRender: false }, 0);
      if (n > 0) tl.fromTo(sel, { attr: { transform: pos(-60) } }, { attr: { transform: pos(1400) }, duration: P, ease: "none", repeat: n - 1, immediateRender: false }, a);
      tl.fromTo(sel, { attr: { transform: pos(-60) } }, { attr: { transform: pos(y0) }, duration: Math.max(0.01, P * q[2]), ease: "none", immediateRender: false }, a + n * P);
    });
    // hrdina: mensi, objima sa, modry
    PF.X(p + "float", { s: SC }, 0, 0);
    arms(ARMS, 0, 0);
    PF.S("#" + p + "tint", { attr: { fill: "#8fb8f0" }, opacity: 0.5 }, 0);
    st.wm = { tint: 0.5, B: B };
    return st.wm;
  }

  M.wmscene = function (t, mode, t1, o) {
    o = o || {}; var S = build(), Hh = C().hero, p = Hh.p, T1 = t1 || t + 2, i;
    if (!mode) return null;
    if (mode === "cam") { R.camTo(t, o.s || 1.2, o.x == null ? 540 : o.x, o.y == null ? 960 : o.y, o.d || 0.3, "power2.inOut"); return null; }
    if (mode === "gust") {                                // naraz vetra so snehom cez celu obrazovku
      var gid = uid("mo_wmGu");
      UI().insertAdjacentHTML("beforeend", '<div id="' + gid + '" style="position:absolute;left:-900px;top:0;width:900px;height:1500px;opacity:0;' +
        'background:linear-gradient(90deg,rgba(240,246,255,0) 0%,rgba(240,246,255,.85) 45%,rgba(240,246,255,.85) 60%,rgba(240,246,255,0) 100%)"></div>');
      PF.S("#" + gid, { opacity: 1 }, t);
      tl.fromTo("#" + gid, { x: 0 }, { x: 2900, duration: 0.6, ease: "power1.in", immediateRender: false }, t);
      PF.S("#" + gid, { opacity: 0 }, t + 0.61);
      PF.XY(p + "up", { tx: 8 }, t + 0.2, 0.04, "none", 9);
      shake(t + 0.25, 0.25, 6);
      return null;
    }
    if (mode === "room") {                                // kruhovy prechod do teplej izby
      PF.AT("#mo_wmRmCc", { r: 0 }, { r: 1900 }, t, 0.55, "power2.in");
      arms(REL, t + 0.2, 0.4, "power2.out");
      setTint(0.28, t + 0.2, 0.6);
      PF.punch(t + 0.5, 1.02);
      R.dirty("wmroom", function (tt, d) { var q = d ? 0.35 : 0.01; PF.AT("#mo_wmRmCc", { r: 1900 }, { r: 0 }, tt, q, "power2.in"); arms(ARMS, tt, q); setTint(0.5, tt, q); });
      return null;
    }
    if (mode === "rain") {                                // dazd namiesto snehu
      PF.O("#mo_wmFl", 1, 0.12, t, 0.4); PF.O("#mo_wmRn", 0, 1, t, 0.3); PF.O("#mo_wmDk", 0, 0.35, t, 0.5);
      var n = Math.max(1, Math.round((TOT() - t) / 0.3));
      tl.fromTo("#mo_wmRnIn", { y: 0 }, { y: 400, duration: 0.3, ease: "none", repeat: n, immediateRender: false }, t);
      R.dirty("wmrain", function (tt, d) { var q = d ? 0.3 : 0.01; PF.O("#mo_wmRn", 1, 0, tt, q); PF.O("#mo_wmFl", 0.12, 1, tt, q); PF.O("#mo_wmDk", 0.35, 0, tt, q); });
      return null;
    }
    if (mode === "wet") {                                 // premocil: kvapky, tmavy kabat, trasenie
      var g = document.getElementById("mo_wmFx"), id = uid("mo_wmDp"), rr = PF.rnd(6301 + Math.round(t * 10));
      for (i = 0; i < 9; i++) {
        var sid = id + "d" + i, x = 440 + rr() * 200, y = 880 + rr() * 120, tt = t + i * 0.06;
        PF.el("path", { id: sid, d: "M0 -14 C 8 0 10 8 0 13 C -10 8 -8 0 0 -14 Z", fill: "#7fc4f0", stroke: "#ffffff", "stroke-width": 3, opacity: 0 }, g);
        PF.S("#" + sid, { opacity: 1 }, tt);
        tl.fromTo("#" + sid, { x: x, y: y }, { x: x + (rr() - 0.5) * 30, y: 1340, duration: 0.5, ease: "power2.in", immediateRender: false }, tt);
        PF.S("#" + sid, { opacity: 0 }, tt + 0.5);
      }
      PF.O("#mo_wmCoatW", 0, 0.38, t, 0.3);
      setTint(0.68, t, 0.3);
      PF.XY(p + "up", { tx: 6 }, t, 0.03, "none", 15);
      R.setFace(t, "worried");
      R.dirty("wmwet", function (tt, d) { var q = d ? 0.25 : 0.01; PF.O("#mo_wmCoatW", 0.38, 0, tt, q); setTint(0.5, tt, q); });
      return null;
    }
    return null;
  };

  M.wmface = function (t, name, t1, o) { R.setFace(t, name || "worried"); faceBack(); return null; };

  // ================= OTVORENIE: stavka od snimku 0
  M.wmopen = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero, p = Hh.p, i;
    build();
    if (!st.wmo) {
      var ch = ["HANDS?", "FEET?", "CHEST?"], h = "";
      ch.forEach(function (c, k) {
        h += '<div id="mo_wmOc' + k + '" style="position:relative;width:272px;height:100px;border-radius:18px;background:' + BLUE + ';box-shadow:0 6px 0 rgba(20,26,44,.35);transform-origin:50% 50%">' +
          '<div id="mo_wmOg' + k + '" style="position:absolute;left:0;top:0;right:0;bottom:0;border-radius:18px;background:' + GRN + ';opacity:0"></div>' +
          '<div id="mo_wmOd' + k + '" style="position:absolute;left:0;top:0;right:0;bottom:0;border-radius:18px;background:#6f7580;opacity:0"></div>' +
          '<div style="position:relative;font-family:Pop;font-weight:600;font-size:58px;line-height:104px;color:#ffffff;text-align:center">' + c + '</div>' +
          '<div id="mo_wmOs' + k + '" style="position:absolute;left:14px;right:14px;top:46px;height:10px;border-radius:5px;background:' + RED + ';transform:rotate(-8deg);opacity:0"></div>' +
          '<svg viewBox="0 0 100 100" style="position:absolute;left:226px;top:-34px;width:72px;height:72px;overflow:visible"><g id="mo_wmOt' + k + '" opacity="0">' +
          '<circle cx="50" cy="50" r="46" fill="' + PAPER + '"/><path d="M26 52 L44 70 L76 32" fill="none" stroke="' + GRN + '" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g></svg></div>';
      });
      u.insertAdjacentHTML("beforeend", '<div id="mo_wmO" style="position:absolute;left:50px;top:' + (o.y || 384) + 'px;width:980px;opacity:0">' +
        '<div id="mo_wmOIn" style="background:' + PAPER + ';border-radius:22px;box-shadow:0 10px 0 rgba(43,35,32,.35);padding:14px 20px 24px;box-sizing:border-box;width:980px;transform-origin:50% 50%;text-align:center">' +
        '<div style="font-family:Pop;font-weight:600;font-size:78px;line-height:1.08;color:' + INK + '">WARM WHAT <span style="color:' + RED + '">FIRST?</span></div>' +
        '<div style="display:flex;justify-content:center;gap:26px;margin-top:14px">' + h + '</div></div></div>');
      st.wmo = { y: o.y || 384 };
    }
    if (!mode) {                                          // snimok 0: karta je na obraze, nadpis buchne
      var T1 = t1 || 3.3;
      PF.S("#mo_wmO", { opacity: 1 }, 0);
      tl.fromTo("#hookIn", { scale: 1.22 }, { scale: 1, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, 0);
      tl.fromTo("#mo_wmOIn", { scale: 1.06 }, { scale: 1, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, 0.02);
      PF.punch(0.05, 1.03);
      Hh.puff(0.3); PF.X(p + "puff", { s: 1, ty: 0 }, 1.1, 0); if (T1 > 2.6) Hh.puff(1.9);
      // koniec haku: karta vyleti hore
      tl.fromTo("#mo_wmO", { x: 0, y: 0, scale: 1 }, { x: 0, y: -520, scale: 1.15, duration: 0.3, ease: "power2.in", immediateRender: false }, T1 - 0.34);
      PF.O("#mo_wmO", 1, 0, T1 - 0.14, 0.12);
      return null;
    }
    if (mode === "q") {                                   // zmateny: otazniky, hlava sa kyva
      var g = document.getElementById("mo_wmFx"), id = uid("mo_wmQ");
      [[352, 760, -12, 96], [736, 740, 12, 110]].forEach(function (q, k) {
        var e = PF.el("text", { id: id + k, x: q[0], y: q[1], style: "font-family:Pop;font-weight:600;font-size:" + q[3] + "px;text-anchor:middle;fill:" + RED, opacity: 0 }, g);
        e.textContent = "?";
        PF.S("#" + id + k, { opacity: 1 }, t + k * 0.14);
        tl.fromTo("#" + id + k, { scale: 0.2, rotation: q[2] * 2, svgOrigin: q[0] + " " + (q[1] - 30) }, { scale: 1, rotation: q[2], svgOrigin: q[0] + " " + (q[1] - 30), duration: 0.3, ease: "back.out(2.6)", immediateRender: false }, t + k * 0.14);
        PF.O("#" + id + k, 1, 0, Math.min(t + 0.95, (t1 || t + 2) - 0.15), 0.15);
      });
      PF.XY(p + "head", { r: 7 }, t, 0.16, "sine.inOut", 3);
      Hh.look(8, -6, t, 0.15); Hh.look(0, 0, t + 0.7, 0.2);
      return null;
    }
    if (mode === "pulse") {                               // tri moznosti pulznu po rade
      for (i = 0; i < 3; i++) tl.fromTo("#mo_wmOc" + i, { scale: 1 }, { scale: 1.16, duration: 0.09, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + i * 0.12);
      Hh.look(0, -12, t, 0.12);
      return null;
    }
    if (mode === "back") {                                // koniec: karta spat na miesto snimku 0
      tl.set("#mo_wmO", { x: 0, y: 0, scale: 1 }, t);
      PF.O("#mo_wmO", 0, 1, t, 0.1);
      tl.fromTo("#mo_wmOIn", { scale: 0.5 }, { scale: 1, duration: 0.34, ease: "back.out(2)", immediateRender: false }, t);
      return null;
    }
    if (mode === "ans") {                                 // odpoved: stred tela
      PF.O("#mo_wmOg2", 0, 1, t, 0.12);
      tl.fromTo("#mo_wmOc2", { scale: 1 }, { scale: 1.2, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      PF.O("#mo_wmOt2", 0, 1, t + 0.1, 0.05);
      tl.fromTo("#mo_wmOt2", { scale: 2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, t + 0.1);
      PF.O("#mo_wmOd0,#mo_wmOd1", 0, 1, t + 0.05, 0.2);
      PF.O("#mo_wmOs0,#mo_wmOs1", 0, 1, t + 0.05, 0.08);
      PF.punch(t + 0.1, 1.025);
      R.dirty("wmans", function (tt, d) { var q = d ? 0.15 : 0.01; PF.O("#mo_wmOg2,#mo_wmOt2,#mo_wmOs0,#mo_wmOs1,#mo_wmOd0,#mo_wmOd1", 1, 0, tt, q); });
      return null;
    }
    return null;
  };

  // ================= 4 kolieska krokov hore
  var SLX = [360, 480, 600, 720];
  M.wmslots = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), i;
    if (!st.wms) {
      var h = "";
      for (i = 0; i < 4; i++) {
        h += '<div id="mo_wmS' + i + '" style="position:absolute;left:' + (SLX[i] - 48) + 'px;top:' + (o.y || 282) + 'px;width:96px;height:96px;opacity:0">' +
          '<div id="mo_wmS' + i + 'In" style="position:relative;width:96px;height:96px;border-radius:48px;background:' + NAVY + ';border:6px solid ' + PAPER + ';box-sizing:border-box;box-shadow:0 6px 0 rgba(20,26,44,.45);transform-origin:50% 50%">' +
          '<div id="mo_wmS' + i + 'G" style="position:absolute;left:0;top:0;right:0;bottom:0;border-radius:48px;background:' + GRN + ';opacity:0"></div>' +
          '<div style="position:absolute;left:0;top:0;right:0;bottom:0;font-family:Pop;font-weight:600;font-size:52px;line-height:88px;text-align:center;color:#ffffff">' + (i + 1) + '</div>' +
          '<svg viewBox="0 0 100 100" style="position:absolute;left:44px;top:-24px;width:56px;height:56px;overflow:visible"><g id="mo_wmS' + i + 'K" opacity="0">' +
          '<circle cx="50" cy="50" r="46" fill="' + PAPER + '"/><path d="M26 52 L44 70 L76 32" fill="none" stroke="' + GRN + '" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g></svg>' +
          '</div></div>';
      }
      u.insertAdjacentHTML("beforeend", h);
      st.wms = { on: false, done: [0, 0, 0, 0] };
    }
    var S = st.wms;
    if (!mode) {
      if (S.on) return null;
      for (i = 0; i < 4; i++) {
        PF.O("#mo_wmS" + i, 0, 1, t + i * 0.12, 0.06);
        tl.fromTo("#mo_wmS" + i + "In", { y: -60, scale: 0.4 }, { y: 0, scale: 1, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t + i * 0.12);
      }
      S.on = true;
      R.dirty("wmslots", function (tt, d) {
        var q = d ? 0.15 : 0.01;
        for (var j = 0; j < 4; j++) { PF.O("#mo_wmS" + j, 1, 0, tt, q); if (S.done[j]) { PF.S("#mo_wmS" + j + "G", { opacity: 0 }, tt + q + 0.01); PF.S("#mo_wmS" + j + "K", { opacity: 0 }, tt + q + 0.01); } }
        S.on = false; S.done = [0, 0, 0, 0];
      });
      return null;
    }
    if (!S.on) return null;
    if (mode === "all") {
      for (i = 0; i < 4; i++) tl.fromTo("#mo_wmS" + i + "In", { scale: 1 }, { scale: 1.25, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + i * 0.12);
      return null;
    }
    i = (+mode || 1) - 1;
    if (S.done[i]) return null;
    PF.O("#mo_wmS" + i + "G", 0, 1, t, 0.12);
    tl.fromTo("#mo_wmS" + i + "In", { scale: 1 }, { scale: 1.3, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
    PF.O("#mo_wmS" + i + "K", 0, 1, t + 0.12, 0.05);
    tl.fromTo("#mo_wmS" + i + "K", { scale: 2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, t + 0.12);
    S.done[i] = 1;
    return null;
  };

  // ================= karty (HTML) hore
  var CTOP = 372;
  function card(id, w, label, vw, vh, inner) {
    var left = Math.round((1080 - w) / 2), sw = w - 28, sh = Math.round(sw * vh / vw);
    UI().insertAdjacentHTML("beforeend",
      '<div id="' + id + '" style="position:absolute;left:' + left + 'px;top:' + CTOP + 'px;width:' + w + 'px;opacity:0">' +
      '<div id="' + id + 'In" style="background:' + PAPER + ';border-radius:18px;box-shadow:0 10px 0 rgba(43,35,32,.35);padding:8px 14px 14px;box-sizing:border-box;width:' + w + 'px;transform-origin:50% 50%">' +
      '<div style="font-family:Hand;font-weight:700;font-size:40px;letter-spacing:.12em;color:' + RED + ';line-height:1.15;text-align:center;margin-bottom:4px">' + label + '</div>' +
      '<svg viewBox="0 0 ' + vw + ' ' + vh + '" style="position:static;display:block;overflow:hidden;width:' + sw + 'px;height:' + sh + 'px;border-radius:12px">' + inner + '</svg></div></div>');
  }
  function cardIn(id, t) { PF.O("#" + id, 0, 1, t, 0.08); pop("#" + id + "In", t); }
  function cardOff(key, id) { R.dirty(key, function (tt, d) { PF.O("#" + id, 1, 0, tt, d ? 0.15 : 0.01); }); }

  M.wmbath = function (t, mode, t1, o) {
    o = o || {}; var Hh = C().hero, T1 = t1 || t + 2;
    if (!st.wmb) {
      var inner = '<rect x="0" y="0" width="860" height="200" fill="#dcecf5"/><g stroke="#c4dbe9" stroke-width="3"><path d="M0 50 H860 M0 100 H860 M0 150 H860 M120 0 V200 M300 0 V200 M480 0 V200 M660 0 V200"/></g>' +
        // teplomer
        '<rect x="70" y="30" width="34" height="120" rx="17" fill="#ffffff" stroke="#9fb3c8" stroke-width="5"/><rect id="mo_wmBt" x="80" y="100" width="14" height="50" rx="7" fill="' + RED + '"/><circle cx="87" cy="160" r="26" fill="' + RED + '" stroke="#ffffff" stroke-width="5"/>' +
        // vana
        '<path d="M236 84 q-10 -40 30 -40 h18" fill="none" stroke="#8a97a8" stroke-width="12" stroke-linecap="round"/>' +
        '<path d="M200 90 H660 Q 672 90 668 104 L 640 168 Q 632 184 612 184 H248 Q 228 184 220 168 L192 104 Q 188 90 200 90 Z" fill="#ffffff" stroke="#9fb3c8" stroke-width="6"/>' +
        '<path d="M206 100 H654 L 648 116 H212 Z" fill="#6fb6e8"/><circle cx="252" cy="194" r="9" fill="#9fb3c8"/><circle cx="608" cy="194" r="9" fill="#9fb3c8"/>' +
        '<g id="mo_wmBs" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity="0"><g id="mo_wmBsIn">' +
        '<path d="M340 90 q-16 -20 0 -40 q16 -20 0 -40"/><path d="M430 90 q-16 -20 0 -40 q16 -20 0 -40"/><path d="M520 90 q-16 -20 0 -40 q16 -20 0 -40"/></g></g>' +
        xMark("mo_wmBx", 250, 30, 610, 190, 26) +
        '<g id="mo_wmBd" opacity="0"><g id="mo_wmBdIn"><rect x="600" y="14" width="246" height="74" rx="14" fill="' + RED + '" transform="rotate(-5 723 51)"/>' + txt(723, 66, 42, "#ffffff", "DON'T LIST", ' transform="rotate(-5 723 51)"') + '</g></g>';
      card("mo_wmB", 880, "HOT BATH?", 860, 200, inner);
      st.wmb = true;
    }
    if (!mode) {
      cardIn("mo_wmB", t);
      PF.O("#mo_wmBs", 0, 0.9, t + 0.3, 0.2);
      var n = Math.max(1, Math.floor((T1 - t - 0.3) / 0.6));
      tl.fromTo("#mo_wmBsIn", { y: 0 }, { y: -12, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t + 0.3);
      PF.AT("#mo_wmBt", { y: 100, height: 50 }, { y: 40, height: 110 }, t + 0.5, 0.5, "power2.out");
      Hh.look(0, -12, t, 0.15);
      cardOff("wmbath", "mo_wmB");
      return null;
    }
    if (mode === "but") {                                // ale...
      tl.fromTo("#mo_wmBIn", { rotation: -1.5 }, { rotation: 2.5, duration: 0.07, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t);
      R.setFace(t, "worried"); faceBack(); Hh.look(-8, -10, t, 0.12);
      return null;
    }
    if (mode === "x") {
      xIn("mo_wmBx", t, 430, 110);
      PF.O("#mo_wmBd", 0, 1, t + 0.12, 0.03);
      tl.fromTo("#mo_wmBdIn", { scale: 2, svgOrigin: "723 51" }, { scale: 1, svgOrigin: "723 51", duration: 0.15, ease: "power3.in", immediateRender: false }, t + 0.12);
      PF.O("#mo_wmBs", 0.9, 0.2, t + 0.1, 0.2);
      shake(t + 0.16, 0.25, 9); PF.punch(t + 0.16, 1.04);
      R.setFace(t, "shocked"); faceBack(); Hh.look(0, -12, t, 0.1);
      return null;
    }
    return null;
  };

  // ================= priznaky (stitky pri hrdinovi, svet)
  function tag(id, x, y, w, lines, col, size) {
    var s = size || 44, h = 26 + lines.length * (s + 10), m = '<g id="' + id + '" opacity="0"><g id="' + id + 'In"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + PAPER + '" stroke="' + col + '" stroke-width="6"/>';
    lines.forEach(function (L, k) { m += txt(x + w / 2, y + 14 + s * 0.86 + k * (s + 10), s, INK, L); });
    return m + '</g></g>';
  }
  function tagIn(id, t, cx, cy) {
    PF.O("#" + id, 0, 1, t, 0.06);
    tl.fromTo("#" + id + "In", { scale: 0.3, rotation: -10, svgOrigin: cx + " " + cy }, { scale: 1, rotation: 0, svgOrigin: cx + " " + cy, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, t);
  }
  M.wmsigns = function (t, mode, t1, o) {
    o = o || {}; var Hh = C().hero, p = Hh.p, T1 = t1 || t + 2, i, u = UI();
    if (!st.wmg) {
      var fr = tag("mo_wmG0", 50, 690, 300, ["SHIVERING"], "#5aa0d8") + tag("mo_wmG1", 724, 742, 300, ["FUMBLING", "HANDS"], "#5aa0d8") +
        tag("mo_wmG2", 50, 930, 300, ["SLURRED", "WORDS"], "#5aa0d8") + tag("mo_wmG3", 724, 1010, 300, ["SLEEPY"], "#5aa0d8") +
        '<g id="mo_wmKy" opacity="0"><g id="mo_wmKyIn"><circle cx="0" cy="0" r="16" fill="none" stroke="#c9ced6" stroke-width="6"/>' +
        '<path d="M10 10 L 40 40 M28 28 l10 -6 M36 36 l10 -6" stroke="#e8b84a" stroke-width="8" stroke-linecap="round"/><path d="M-6 14 L -20 50 M-20 50 l12 4" stroke="#c9ced6" stroke-width="7" stroke-linecap="round"/></g></g>' +
        '<g id="mo_wmBb" opacity="0"><g id="mo_wmBbIn"><path d="M640 600 H930 Q 950 600 950 620 V680 Q 950 700 930 700 H700 L 640 742 L 664 700 H640 Q 620 700 620 680 V620 Q 620 600 640 600 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="5"/>' +
        '<g id="mo_wmBbT">' + txt(785, 668, 46, INK, "whhr... uh?") + '</g></g></g>' +
        '<g id="mo_wmZ" opacity="0">' + txt(650, 770, 46, "#5aa0d8", "z") + txt(694, 712, 58, "#5aa0d8", "z") + txt(742, 644, 70, "#5aa0d8", "Z") + '</g>';
      document.getElementById("mo_wmFx").insertAdjacentHTML("beforeend", fr);
      u.insertAdjacentHTML("beforeend",
        '<div id="mo_wmHy" style="position:absolute;left:0;right:0;top:' + CTOP + 'px;display:flex;justify-content:center;opacity:0"><div id="mo_wmHyIn" style="background:' + PAPER + ';border:8px solid ' + RED + ';border-radius:20px;box-shadow:0 10px 0 rgba(43,35,32,.35);padding:4px 40px 0;font-family:Pop;font-weight:600;font-size:96px;line-height:1.15;color:' + RED + ';transform-origin:50% 50%">HYPOTHERMIA</div></div>' +
        '<div id="mo_wmEm" style="position:absolute;left:0;right:0;top:' + (CTOP + 156) + 'px;display:flex;justify-content:center;opacity:0"><div id="mo_wmEmIn" style="background:' + RED + ';border-radius:16px;box-shadow:0 8px 0 rgba(43,35,32,.35);padding:2px 34px 0;font-family:Pop;font-weight:600;font-size:68px;line-height:1.2;color:#ffffff;transform-origin:50% 50%">EMERGENCY</div></div>');
      PF.P("mo_wmKyIn", 0, 0, {});
      st.wmg = { on: {} };
    }
    var S = st.wmg;
    function reg() {
      R.dirty("wmsigns", function (tt, d) {
        var q = d ? 0.2 : 0.01;
        PF.O(S.merged ? "#mo_wmHy,#mo_wmEm" : "#mo_wmG0,#mo_wmG1,#mo_wmG2,#mo_wmG3,#mo_wmKy,#mo_wmHy,#mo_wmEm", 1, 0, tt, q);
        if (S.lids) { C().hero.lids(0, tt, q); S.lids = false; }
        if (S.merged) { for (var j = 0; j < 4; j++) PF.S("#mo_wmG" + j + "In", { x: 0, y: 0, scale: 1 }, tt + q + 0.01); S.merged = false; }
      });
    }
    if (mode === "shiver") {
      tagIn("mo_wmG0", t, 200, 725);
      PF.XY(p + "up", { tx: 7 }, t, 0.03, "none", 29);
      PF.XY(p + "head", { r: 2.5 }, t, 0.045, "none", 19);
      reg(); return null;
    }
    if (mode === "hands") {                               // ruky sa trasu, klúče vypadnu
      tagIn("mo_wmG1", t, 874, 802);
      R.camTo(t, 1.3, 590, 1090, 0.3, "power2.inOut"); R.camTo(t + 0.62, 1.42, 600, 1120, 0.25, "power2.inOut");
      Hh.arm("R", 4, t, 0.18, "power2.out");
      PF.XY(p + "armR", { r: 12 }, t + 0.18, 0.05, "none", 7);
      Hh.arm("R", ARMS[1], t + 0.62, 0.25, "power2.inOut");
      var h0 = wp(652, 1160);
      PF.O("#mo_wmKy", 0, 1, t + 0.25, 0.04);
      PF.X("mo_wmKyIn", { tx: h0[0] + 10, ty: h0[1] + 10, r: 0 }, t + 0.24, 0);
      PF.X("mo_wmKyIn", { tx: h0[0] + 40, ty: 1330, r: 200 }, t + 0.26, 0.42, "power2.in");
      PF.X("mo_wmKyIn", { ty: 1300, r: 240 }, t + 0.68, 0.1, "power2.out"); PF.X("mo_wmKyIn", { ty: 1336, r: 260 }, t + 0.78, 0.12, "power2.in");
      reg(); return null;
    }
    if (mode === "words") {                               // zmatena rec
      R.camTo(t, 1.06, 528, 980, 0.3, "power2.inOut");
      tagIn("mo_wmG2", t, 200, 990);
      PF.O("#mo_wmBb", 0, 1, t + 0.1, 0.08);
      tl.fromTo("#mo_wmBbIn", { scale: 0.3, svgOrigin: "650 740" }, { scale: 1, svgOrigin: "650 740", duration: 0.28, ease: "back.out(2)", immediateRender: false }, t + 0.1);
      tl.fromTo("#mo_wmBbT", { skewX: 0, svgOrigin: "785 650" }, { skewX: -14, svgOrigin: "785 650", duration: 0.16, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 0.3);
      PF.O("#mo_wmBb", 1, 0, Math.min(t + 0.85, T1 - 0.2), 0.12);
      Hh.mouth("mWob", t); PF.XY(p + "head", { r: -5 }, t + 0.1, 0.18, "sine.inOut", 3);
      reg(); return null;
    }
    if (mode === "sleepy") {
      tagIn("mo_wmG3", t, 874, 1045);
      Hh.lids(0.7, t, 0.3); S.lids = true;
      PF.O("#mo_wmZ", 0, 1, t + 0.1, 0.15);
      tl.fromTo("#mo_wmZ", { y: 10 }, { y: -20, duration: 0.8, ease: "sine.out", immediateRender: false }, t + 0.1);
      PF.O("#mo_wmZ", 1, 0, Math.min(t + 0.85, T1 - 0.2), 0.15);
      PF.X(p + "head", { r: -6 }, t, 0.4, "sine.inOut"); PF.X(p + "head", { r: 0 }, t + 0.8, 0.3, "sine.inOut");
      reg(); return null;
    }
    if (mode === "hypo") {                                // stitky sa zlietnu -> HYPOTHERMIA
      [[340, 120], [-334, 90], [340, -120], [-334, -200]].forEach(function (d, j) {
        tl.fromTo("#mo_wmG" + j + "In", { x: 0, y: 0, scale: 1 }, { x: d[0] * 0.5, y: d[1] * 0.4 - 160, scale: 0.6, duration: 0.25, ease: "power2.in", immediateRender: false }, t);
      });
      PF.O("#mo_wmG0,#mo_wmG1,#mo_wmG2,#mo_wmG3,#mo_wmKy", 1, 0, t + 0.15, 0.12);
      S.merged = true;
      PF.O("#mo_wmHy", 0, 1, t + 0.2, 0.05);
      tl.fromTo("#mo_wmHyIn", { scale: 2.2, rotation: -8 }, { scale: 1, rotation: -2, duration: 0.15, ease: "power3.in", immediateRender: false }, t + 0.2);
      shake(t + 0.35, 0.25, 9); PF.punch(t + 0.35, 1.04);
      R.setFace(t + 0.2, "shocked"); faceBack();
      Hh.lids(0, t + 0.2, 0.12); S.lids = false;
      reg(); return null;
    }
    if (mode === "emerg") {                               // pohotovost: blikajuci pas
      PF.O("#mo_wmEm", 0, 1, t, 0.04);
      tl.fromTo("#mo_wmEmIn", { scale: 0.4 }, { scale: 1, duration: 0.22, ease: "back.out(2.4)", immediateRender: false }, t);
      var n = Math.max(1, Math.floor((T1 - t - 0.4) / 0.36));
      tl.fromTo("#mo_wmEmIn", { opacity: 1 }, { opacity: 0.45, duration: 0.18, ease: "none", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t + 0.25);
      for (i = 0; i < 3; i++) PF.VIG(t + 0.05 + i * 0.36, 0.45);
      reg(); return null;
    }
    return null;
  };

  // ================= pomocnicka
  M.wmhelp = function (t, mode, t1, o) {
    o = o || {}; var S = build(), B = S.B, T1 = t1 || t + 2;
    function reg() {
      R.dirty("wmhelp", function (tt, d) {
        var q = d ? 0.2 : 0.01;
        PF.O("#mo_wmh_float", 1, 0, tt, q); PF.S("#mo_wmPh", { opacity: 0 }, tt);
        PF.X("mo_wmh_float", { tx: HOFF }, tt + q + 0.01, 0); B.arm("L", 18, tt + q + 0.01, 0.01); B.arm("R", -18, tt + q + 0.01, 0.01);
        B.mouth("mSmile", tt); S.helpOn = false;
      });
    }
    if (!mode) {                                          // prijde sprava
      PF.S("#mo_wmh_float", { opacity: 1 }, t);
      PF.X("mo_wmh_float", { tx: HTX }, t, 0.6, "power2.out");
      PF.XY("mo_wmh_legL", { r: 14 }, t, 0.1, "sine.inOut", 5); PF.XY("mo_wmh_legR", { r: -14 }, t, 0.1, "sine.inOut", 5);
      S.helpOn = true; reg(); return null;
    }
    if (mode === "call") {                                // telefon k uchu, zvoni
      B.arm("L", 150, t, 0.3, "back.out(1.6)");
      PF.O("#mo_wmPh", 0, 1, t + 0.15, 0.06);
      var g = document.getElementById("mo_wmFx"), id = uid("mo_wmRg"), te = Math.min(t + 1.6, T1 - 0.25);
      for (var k = 0; k < 3; k++) {
        var sid = id + k;
        PF.el("path", { id: sid, d: "M" + (650 - 26 - k * 22) + " " + (770 - k * 12) + " a" + (36 + k * 22) + " " + (36 + k * 22) + " 0 0 1 " + (72 + k * 44) + " 0", fill: "none", stroke: GRN, "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, g);
        tl.fromTo("#" + sid, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", yoyo: true, repeat: 2 * Math.max(1, Math.floor((te - t - 0.3) / 0.6)) - 1, immediateRender: false }, t + 0.3 + k * 0.1);
      }
      B.mouth("mBig", t + 0.3); B.mouth("mSmile", te);
      B.arm("L", 18, te, 0.3, "power2.inOut"); PF.O("#mo_wmPh", 1, 0, te + 0.15, 0.06);
      return null;
    }
    if (mode === "hug") {                                 // priblizi sa a objime
      PF.X("mo_wmh_float", { tx: HTX - 70 }, t, 0.35, "power2.out");
      B.arm("L", 58, t + 0.1, 0.35, "power2.out");
      return null;
    }
    if (mode === "reach") {                               // natiahne ruku k hrdinovi a spat
      B.arm("L", 62, t, 0.22, "power2.out"); B.arm("L", 18, Math.min(t + 0.7, T1 - 0.3), 0.3, "power2.inOut");
      return null;
    }
    return null;
  };

  // ================= mokry kabat dole
  M.wmcoat = function (t, mode, t1, o) {
    o = o || {}; var S = build(), T1 = t1 || t + 2;
    if (!st.wmc) {
      document.getElementById("mo_wmFr").insertAdjacentHTML("beforeend",
        '<g id="mo_wmHp" opacity="0"><ellipse id="mo_wmPd" cx="210" cy="1350" rx="120" ry="20" fill="#7fb6dc" opacity="0.7"/>' +
        '<path d="M110 1346 Q 120 1290 170 1286 Q 200 1262 246 1280 Q 300 1282 310 1346 Z" fill="' + COAT + '" stroke="' + COATD + '" stroke-width="6" stroke-linejoin="round"/>' +
        '<path d="M150 1320 q40 -20 90 -6 M200 1296 q30 10 60 2" fill="none" stroke="' + COATD + '" stroke-width="5" stroke-linecap="round"/><path d="M110 1346 Q 120 1290 170 1286 Q 200 1262 246 1280 Q 300 1282 310 1346 Z" fill="#1f2a44" opacity="0.3"/></g>' +
        '<g id="mo_wmWt" opacity="0">' + tag("mo_wmWtT", 120, 1150, 180, ["WET"], "#3f8fd0", 46).replace(' opacity="0"', "") + '</g>');
      document.getElementById("mo_wmFx").insertAdjacentHTML("beforeend",
        '<g id="mo_wmFc" opacity="0"><g id="mo_wmFcIn"><path d="M470 900 C 440 940 420 1010 424 1090 C 428 1150 480 1176 540 1176 C 600 1176 652 1150 656 1090 C 660 1010 640 940 610 900 Z" fill="' + COAT + '" stroke="' + COATD + '" stroke-width="6"/>' +
        '<path d="M470 900 L 400 1060 M610 900 L 680 1060" stroke="' + COAT + '" stroke-width="40" stroke-linecap="round"/></g></g>');
      PF.P("mo_wmFcIn", 540, 1040, {}); PF.P("mo_wmPd", 210, 1350, { sx: 0.5, sy: 0.5 });
      st.wmc = true;
    }
    if (!mode) {                                          // kabat letí na zem
      if (S.helpOn) M.wmhelp(t - 0.1, "reach", T1, {});
      PF.O("#mo_wmCoat,#mo_wmSlL,#mo_wmSlR", 1, 0, t + 0.05, 0.1);
      PF.S("#mo_wmFc", { opacity: 1 }, t + 0.05);
      PF.X("mo_wmFcIn", { tx: -330, ty: 250, r: -70, s: 0.6 }, t + 0.05, 0.42, "power2.in");
      PF.S("#mo_wmFc", { opacity: 0 }, t + 0.47); PF.X("mo_wmFcIn", { tx: 0, ty: 0, r: 0, s: 1 }, t + 0.48, 0);
      PF.S("#mo_wmHp", { opacity: 1 }, t + 0.47);
      shake(t + 0.47, 0.18, 5);
      R.dirty("wmcoat", function (tt, d) {
        var q = d ? 0.2 : 0.01;
        PF.O("#mo_wmCoat,#mo_wmSlL,#mo_wmSlR", 0, 1, tt, q); PF.O("#mo_wmHp", 1, 0, tt, q); PF.S("#mo_wmWt", { opacity: 0 }, tt);
        PF.X("mo_wmPd", { sx: 0.5, sy: 0.5 }, tt + q + 0.01, 0);
      });
      return null;
    }
    if (mode === "wet") {                                 // kaluz rastie, WET
      PF.X("mo_wmPd", { sx: 1.25, sy: 1.2 }, t, 0.4, "power2.out");
      PF.O("#mo_wmWt", 0, 1, t, 0.05); PF.O("#mo_wmWt", 1, 0, t + 1.4, 0.2);
      tl.fromTo("#mo_wmWtTIn", { scale: 0.3, svgOrigin: "210 1185" }, { scale: 1, svgOrigin: "210 1185", duration: 0.28, ease: "back.out(2.4)", immediateRender: false }, t);
      var g = document.getElementById("mo_wmFx"), id = uid("mo_wmSp"), i;
      for (i = 0; i < 5; i++) {
        var sid = id + i, x = 160 + i * 25;
        PF.el("path", { id: sid, d: "M0 -12 C 7 0 9 7 0 11 C -9 7 -7 0 0 -12 Z", fill: "#7fc4f0", stroke: "#ffffff", "stroke-width": 3, opacity: 0 }, g);
        PF.S("#" + sid, { opacity: 1 }, t + i * 0.05);
        tl.fromTo("#" + sid, { x: x, y: 1320 }, { x: x + (i - 2) * 30, y: 1250, duration: 0.25, ease: "power2.out", immediateRender: false }, t + i * 0.05);
        tl.fromTo("#" + sid, { x: x + (i - 2) * 30, y: 1250 }, { x: x + (i - 2) * 50, y: 1330, duration: 0.25, ease: "power2.in", immediateRender: false }, t + i * 0.05 + 0.25);
        PF.S("#" + sid, { opacity: 0 }, t + i * 0.05 + 0.5);
      }
      return null;
    }
    return null;
  };

  // ================= stred tela
  function lab(id, y, word, px, py) {
    return '<g id="' + id + '" opacity="0"><path d="M330 ' + y + ' L ' + px + ' ' + py + '" stroke="' + ORG + '" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="' + px + '" cy="' + py + '" r="14" fill="' + ORG + '" stroke="#ffffff" stroke-width="4"/>' +
      '<g id="' + id + 'In"><rect x="70" y="' + (y - 31) + '" width="260" height="62" rx="14" fill="' + PAPER + '" stroke="' + ORG + '" stroke-width="5"/>' + txt(200, y + 15, 42, INK, word) + '</g></g>';
  }
  var CORE = { head: [838, "HEAD", 446, 838], neck: [958, "NECK", 515, 976], chest: [1075, "CHEST", 500, 1075], groin: [1222, "GROIN", 522, 1222] };
  M.wmcore = function (t, mode, t1, o) {
    o = o || {}; var Hh = C().hero, T1 = t1 || t + 2;
    if (!st.wmr) {
      var m = '<g id="mo_wmCg" opacity="0"><g id="mo_wmCgIn"><ellipse cx="540" cy="1065" rx="150" ry="170" fill="url(#mo_wmCoreG)"/></g></g>' +
        '<circle id="mo_wmHal" cx="540" cy="840" r="128" fill="none" stroke="#ffa04d" stroke-width="12" stroke-dasharray="24 14" opacity="0"/>';
      Object.keys(CORE).forEach(function (k) { var c = CORE[k]; m += lab("mo_wmL" + k, c[0], c[1], c[2], c[3]); });
      document.getElementById("mo_wmFr").insertAdjacentHTML("beforeend", m);
      PF.P("mo_wmCgIn", 540, 1065, {});
      st.wmr = { on: [] };
    }
    var S = st.wmr;
    function show(k, tt) {
      var c = CORE[k];
      PF.O("#mo_wmL" + k, 0, 1, tt, 0.06);
      tl.fromTo("#mo_wmL" + k + "In", { scale: 0.3, svgOrigin: "200 " + c[0] }, { scale: 1, svgOrigin: "200 " + c[0], duration: 0.28, ease: "back.out(2.2)", immediateRender: false }, tt);
      S.on.push(k);
    }
    function reg() {
      R.dirty("wmcore", function (tt, d) {
        var q = d ? 0.2 : 0.01, sel = ["#mo_wmCg", "#mo_wmHal"].concat(S.on.map(function (k) { return "#mo_wmL" + k; })).join(",");
        PF.O(sel, 1, 0, tt, q); S.on = [];
      });
    }
    if (!mode) {                                          // stred tela sa zahreje
      PF.O("#mo_wmCg", 0, 1, t, 0.4);
      var n = Math.max(1, Math.floor((T1 - t - 0.5) / 0.8));
      PF.XY("mo_wmCgIn", { s: 1.1 }, t + 0.4, 0.4, "sine.inOut", 2 * n - 1);
      setTint(0, t, 0.8);
      R.setFace(t + 0.2, "smile"); faceBack();
      reg(); return null;
    }
    if (mode === "head") {
      show("head", t); PF.O("#mo_wmHal", 0, 1, t, 0.15);
      var tg = PF.VO.total > 0 ? PF.at("b6", "groin", 0) : t + 0.3;
      if (tg > t + 0.1) show("groin", tg);
      reg(); return null;
    }
    if (CORE[mode]) { show(mode, t); reg(); return null; }
    return null;
  };

  // ================= deky
  function chip(id, top, text) {
    UI().insertAdjacentHTML("beforeend", '<div id="' + id + '" style="position:absolute;left:0;right:0;top:' + top + 'px;display:flex;justify-content:center;opacity:0">' +
      '<div id="' + id + 'In" style="background:#ffe27a;border-radius:16px;box-shadow:0 8px 0 rgba(43,35,32,.3);padding:4px 34px 0;font-family:Pop;font-weight:600;font-size:70px;line-height:1.2;color:' + INK + ';transform-origin:50% 50%">' + text + '</div></div>');
  }
  M.wmwrap = function (t, mode, t1, o) {
    o = o || {}; var S = build(), Hh = C().hero, T1 = t1 || t + 2;
    if (!st.wmw) {
      var stripes = '<g stroke="#f6c06a" stroke-width="10" opacity="0.8"><path d="M396 1000 H684 M392 1100 H690 M390 1200 H692"/></g><g stroke="#b0482a" stroke-width="8" opacity="0.6"><path d="M470 900 V1250 M610 900 V1250"/></g>';
      document.getElementById("mo_wmFr").insertAdjacentHTML("beforeend",
        '<g id="mo_wmK1" opacity="0"><g id="mo_wmK1In"><path id="mo_wmK1P" d="M420 924 Q 540 872 660 924 L 700 1246 Q 540 1282 380 1246 Z" fill="#e08a3c" stroke="#b0662a" stroke-width="7" stroke-linejoin="round"/>' +
        '<clipPath id="mo_wmK1C"><path d="M420 924 Q 540 872 660 924 L 700 1246 Q 540 1282 380 1246 Z"/></clipPath><g clip-path="url(#mo_wmK1C)">' + stripes + '</g>' +
        '<path d="M470 912 Q 540 960 610 912" fill="none" stroke="#b0662a" stroke-width="7" stroke-linecap="round"/></g></g>');
      document.getElementById("mo_wmFr2").insertAdjacentHTML("beforeend",
        '<g id="mo_wmK2" opacity="0"><g id="mo_wmK2In"><path d="M404 950 Q 560 880 720 930 Q 860 880 960 950 L 1000 1262 Q 700 1300 372 1262 Z" fill="#4f7fae" stroke="#355c85" stroke-width="7" stroke-linejoin="round"/>' +
        '<path d="M392 1220 Q 700 1258 990 1220" fill="none" stroke="#a9c7e6" stroke-width="6" stroke-dasharray="18 12"/><path d="M420 990 Q 560 930 720 970 Q 860 930 950 990" fill="none" stroke="#a9c7e6" stroke-width="6" stroke-dasharray="18 12"/></g></g>');
      PF.P("mo_wmK1In", 540, 1080, {}); PF.P("mo_wmK2In", 690, 1100, {});
      chip("mo_wmC1", CTOP + 30, "SKIN TO SKIN"); chip("mo_wmC2", CTOP + 140, "UNDER DRY LAYERS");
      st.wmw = { k1: false, k2: false };
    }
    var W = st.wmw;
    function reg() {
      R.dirty("wmwrap", function (tt, d) {
        var q = d ? 0.2 : 0.01; PF.O("#mo_wmK1,#mo_wmK2", 1, 0, tt, q);
        if (W.k1) PF.X("mo_wmK1In", { ty: 0 }, tt + q + 0.01, 0); W.k1 = W.k2 = false;
      });
    }
    function regC() { R.dirty("wmchip", function (tt, d) { PF.O("#mo_wmC1,#mo_wmC2", 1, 0, tt, d ? 0.15 : 0.01); }); }
    if (!mode) {                                          // deka spadne na plecia
      PF.S("#mo_wmK1", { opacity: 1 }, t);
      PF.X("mo_wmK1In", { ty: -720 }, t, 0); PF.X("mo_wmK1In", { ty: 0 }, t + 0.01, 0.38, "power2.in");
      tl.fromTo("#mo_wmK1In", { scaleY: 1 }, { scaleY: 0.92, svgOrigin: "540 1250", duration: 0.08, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + 0.39);
      shake(t + 0.4, 0.18, 5); PF.punch(t + 0.4, 1.02);
      W.k1 = true; reg(); return null;
    }
    if (mode === "skin") {
      M.wmhelp(t, "hug", T1, {});
      PF.O("#mo_wmC1", 0, 1, t + 0.1, 0.06); pop("#mo_wmC1In", t + 0.1);
      R.setFace(t + 0.2, "smile"); faceBack();
      regC(); return null;
    }
    if (mode === "dry") {                                 // druha suha deka cez oboch
      PF.S("#mo_wmK2", { opacity: 1 }, t);
      PF.X("mo_wmK2In", { ty: -760 }, t, 0); PF.X("mo_wmK2In", { ty: 0 }, t + 0.01, 0.38, "power2.in");
      shake(t + 0.4, 0.18, 5); PF.punch(t + 0.4, 1.02);
      PF.O("#mo_wmC2", 0, 1, t + 0.2, 0.06); pop("#mo_wmC2In", t + 0.2);
      W.k2 = true; reg(); regC(); return null;
    }
    return null;
  };

  // ================= teply napoj
  M.wmdrink = function (t, mode, t1, o) {
    o = o || {}; var S = build(), Hh = C().hero, p = Hh.p, T1 = t1 || t + 2;
    if (!st.wmd) {
      document.getElementById("mo_wmFr").insertAdjacentHTML("beforeend", '<g id="mo_wmAw">' + tag("mo_wmAwT", 60, 770, 280, ["AWAKE"], GRN, 46) +
        '<g id="mo_wmAwK" opacity="0"><circle cx="330" cy="772" r="30" fill="' + GRN + '" stroke="#ffffff" stroke-width="5"/><path d="M316 772 l10 10 l18 -20" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g></g>');
      document.getElementById("mo_wmFr2").insertAdjacentHTML("beforeend",
        '<g id="mo_wmMg" opacity="0"><g id="mo_wmMgIn"><path d="M582 1000 q46 0 46 36 q0 36 -46 36" fill="none" stroke="#c9483b" stroke-width="12"/>' +
        '<rect x="494" y="984" width="92" height="104" rx="16" fill="#d9483b" stroke="#a8322a" stroke-width="5"/><rect x="500" y="990" width="80" height="14" rx="7" fill="#7a3b22"/>' +
        '<circle cx="490" cy="1050" r="24" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="5"/><circle cx="592" cy="1060" r="24" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="5"/>' +
        '<g id="mo_wmMs" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.9"><path d="M520 970 q-12 -18 0 -36 q12 -18 0 -36"/><path d="M560 970 q-12 -18 0 -36 q12 -18 0 -36"/></g></g></g>');
      var inner = '<rect x="0" y="0" width="560" height="200" fill="#f3e9da"/>' +
        '<g transform="translate(150 12)"><rect x="-22" y="0" width="44" height="40" rx="8" fill="#3d6b3a"/><path d="M-22 40 Q -48 70 -48 100 V176 Q -48 184 -40 184 H40 Q 48 184 48 176 V100 Q 48 70 22 40 Z" fill="#4e8a49" stroke="#2f5a2c" stroke-width="5"/><rect x="-34" y="104" width="68" height="44" rx="6" fill="#f3e2b0"/></g>' +
        '<g transform="translate(390 20)"><path d="M-50 0 H50 Q 50 70 0 86 Q -50 70 -50 0 Z" fill="#f6e3e8" stroke="#9b6b76" stroke-width="5"/><path d="M-44 30 H44 Q 40 66 0 80 Q -40 66 -44 30 Z" fill="#9b2a3e"/><path d="M0 86 V160 M-40 170 H40" stroke="#9b6b76" stroke-width="8" stroke-linecap="round"/></g>' +
        xMark("mo_wmNx", 60, 20, 500, 190, 28);
      card("mo_wmN", 620, "NO ALCOHOL", 560, 200, inner);
      st.wmd = { aw: false };
    }
    function reg() { R.dirty("wmdrink", function (tt, d) { var q = d ? 0.15 : 0.01; PF.O("#mo_wmAwT,#mo_wmAwK,#mo_wmMg,#mo_wmN", 1, 0, tt, q); }); }
    if (mode === "awake") {                               // oci otvorene, odpoveda
      Hh.lids(0, t, 0.1); R.setFace(t, "smile"); faceBack(); Hh.look(10, 0, t, 0.15);
      tagIn("mo_wmAwT", t, 200, 805);
      PF.O("#mo_wmAwK", 0, 1, t + 0.3, 0.05);
      tl.fromTo("#mo_wmAwK", { scale: 2, svgOrigin: "330 772" }, { scale: 1, svgOrigin: "330 772", duration: 0.2, ease: "back.out(2)", immediateRender: false }, t + 0.3);
      reg(); return null;
    }
    if (mode === "mug") {                                 // teply hrnek v rukach
      if (S.helpOn) M.wmhelp(t - 0.1, "reach", T1, {});
      PF.O("#mo_wmMg", 0, 1, t, 0.08);
      tl.fromTo("#mo_wmMgIn", { scale: 0.3, svgOrigin: "540 1040" }, { scale: 1, svgOrigin: "540 1040", duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, t);
      var n = Math.max(1, Math.floor((T1 - t - 0.3) / 0.6));
      tl.fromTo("#mo_wmMs", { y: 0 }, { y: -12, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t + 0.3);
      Hh.look(0, 8, t + 0.1, 0.15);
      reg(); return null;
    }
    if (mode === "no") {
      cardIn("mo_wmN", t);
      xIn("mo_wmNx", t + 0.25, 280, 105);
      shake(t + 0.41, 0.2, 7); PF.punch(t + 0.41, 1.03);
      Hh.look(0, -12, t, 0.12);
      reg(); return null;
    }
    return null;
  };

  // ================= ziadne priame teplo
  M.wmheat = function (t, mode, t1, o) {
    o = o || {}; var Hh = C().hero;
    if (!st.wmh) {
      var pan = function (x, label, icon, k) {
        return '<g transform="translate(' + x + ' 0)"><rect x="0" y="6" width="270" height="214" rx="16" fill="#fff3e6" stroke="#e7c9a6" stroke-width="4"/>' + icon +
          txt(135, 206, 35, INK, label) + '</g>' + xMark("mo_wmHx" + k, x + 40, 24, x + 230, 168, 22);
      };
      var tap = '<path d="M80 50 H150 Q 172 50 172 72 V84 H150 V76 H100 V90 H80 Z" fill="#9aa6b5" stroke="#6c7889" stroke-width="4"/><rect x="104" y="30" width="22" height="22" rx="4" fill="' + RED + '"/>' +
        '<path d="M160 92 Q 166 120 158 150" fill="none" stroke="#5aaee8" stroke-width="16" stroke-linecap="round"/><g fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"><path d="M196 110 q-8 -12 0 -24 q8 -12 0 -24"/><path d="M220 120 q-8 -12 0 -24 q8 -12 0 -24"/></g>';
      var pad = '<rect x="50" y="56" width="170" height="100" rx="20" fill="#f0a35a" stroke="#c46f2a" stroke-width="5"/><path d="M70 106 l16 -16 l16 16 l16 -16 l16 16 l16 -16 l16 16 l16 -16 l16 16" fill="none" stroke="#fff2d8" stroke-width="6" stroke-linejoin="round"/>' +
        '<path d="M220 100 q30 0 30 30" fill="none" stroke="#4b5260" stroke-width="7"/><rect x="236" y="128" width="28" height="22" rx="4" fill="#4b5260"/>';
      var lamp = '<path d="M90 40 L 180 40 L 205 110 L 65 110 Z" fill="#c9483b" stroke="#8c2d24" stroke-width="5"/><circle cx="135" cy="116" r="22" fill="#ffd34d"/>' +
        '<g stroke="#ff9a3a" stroke-width="7" stroke-linecap="round"><path d="M135 146 V170 M95 136 L 80 156 M175 136 L 190 156"/></g><path d="M135 40 V20" stroke="#4b5260" stroke-width="8"/>';
      var inner = '<rect x="0" y="0" width="860" height="226" fill="' + PAPER + '"/>' + pan(10, "HOT WATER", tap, 0) + pan(295, "HEATING PAD", pad, 1) + pan(580, "HEAT LAMP", lamp, 2);
      card("mo_wmX", 900, "SKIP THESE ON SKIN", 860, 226, inner);
      st.wmh = true;
    }
    if (!mode) { cardIn("mo_wmX", t); Hh.look(0, -12, t, 0.12); cardOff("wmheat", "mo_wmX"); return null; }
    var k = { x1: 0, x2: 1, x3: 2 }[mode];
    if (k === undefined) return null;
    xIn("mo_wmHx" + k, t, 145 + k * 285, 96);
    shake(t + 0.16, 0.18, 6); PF.punch(t + 0.16, 1.025);
    return null;
  };

  // ================= 40 °F, ked je mokry
  M.wmtherm = function (t, mode, t1, o) {
    o = o || {}; var Hh = C().hero;
    if (!st.wmt) {
      var inner = '<rect x="0" y="0" width="860" height="220" fill="#e4edf6"/>' +
        '<rect x="70" y="22" width="40" height="140" rx="20" fill="#ffffff" stroke="#9fb3c8" stroke-width="5"/><rect id="mo_wmTq" x="81" y="120" width="18" height="42" rx="9" fill="#3f8fd0"/><circle cx="90" cy="176" r="30" fill="#3f8fd0" stroke="#ffffff" stroke-width="5"/>' +
        '<path d="M190 150 V70 M164 96 L 190 64 L 216 96" fill="none" stroke="' + GRN + '" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>' +
        txt(400, 158, 128, INK, "40°F") +
        '<path d="M616 40 C 642 80 656 104 656 124 C 656 146 638 160 616 160 C 594 160 576 146 576 124 C 576 104 590 80 616 40 Z" fill="#5aaee8" stroke="#ffffff" stroke-width="6"/>' +
        txt(760, 122, 54, "#2f6fb0", "IF WET");
      card("mo_wmT", 880, "STILL RISKY ABOVE", 860, 220, inner);
      st.wmt = true;
    }
    cardIn("mo_wmT", t);
    PF.AT("#mo_wmTq", { y: 120, height: 42 }, { y: 70, height: 92 }, t + 0.3, 0.5, "power2.out");
    Hh.look(0, -12, t, 0.12);
    cardOff("wmtherm", "mo_wmT");
    return null;
  };
})();
