// pack_freedive.js - momenty pre video 052 One Breath Down (volny ponor na lane so sankami, hlbkomer, 214 m)
// fdsea   "" = paluba lode na otvorenom mori od snimku 0 (obloha, more, boja s lanom, zabradlie, paluba); bez dirty
//         "rock" = vlna rozhupe lod, sprej (bez dirty); "arrow" = velka sipka dole s visackou o.tag ("? M") (fdarrow)
// fdsea "rock" o.zoom = najazd celeho sveta na o.hold s (otvorenie)
// fddive  panel cez celu obrazovku: vodny stlpec, vodiaca lina, potapac hlavou dole na saniach, hlbkomer vpravo (fddive)
//         "in" = panel vyjde zdola (ponor); "to" = klesnutie na o.d m za o.dur; "plunge" = rychly pad na o.d (aj karta tipu sa otvori)
//         "surface" = vystrel hore na hladinu, potapac sa otoci; "buddy" = druhy potapac (istic) vedla
//         o.pre pri "arrow" = sipka a visacka ? M stoja uz od t (snimka 0), o.big = velkost visacky; "jolt" (fddive) = naraz panelu
// fdguess karta tipu: "" = ? M; "lock" = zamok; "small" = do rohu; "land" = 214 M buchne; "small2" = do rohu s 214; "show" = 214 M (koniec) (fdguess)
// fdpress "1".."3" = blok +1 ATM spadne na kopu (o.d = klesnutie na hlbku) (fdpress)
// fdbody  vlozka: "lungs", "squeeze", "squeeze2" (pluca), "heart", "slow", "bpm" (srdce), "blood", "shift", "glow" (krv) (fdbody)
// fdtag   "name" HERBERT NITSCH (fd_name), "medal" (fd_medal), "x22" (fd_x22), "guin" 253 M (GUINNESS) (fd_guin),
//         "warn" dekompresna choroba (fd_warn), "alone" NEVER DIVE ALONE (fd_alone)
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake;
  var INK = "#2b2320", RED = "#d9483b", PAPER = "#fbf5ea", BLUE = "#1f6fa8", TEAL = "#2bc4d8", ORG = "#f28a2e";
  var SUIT = "#2a2f3a", SUITD = "#1c2029", SKIN = "#7f5033", LITE = "#e8f4ff";
  var HOR = 760;                            // horizont vo svete
  var K = 12, YR = 900, LX = 270, DMAX = 330; // px na meter, hladina (= ukazovatel) v paneli, x vodiacej liny
  var DCX = 330, DCY = 1110;                // stred potapaca (otocenie okolo y DCY)
  function TOT() { return PF.VO.total || 30; }
  function left(t, t1) { return Math.max(0.3, (t1 || t + 3) - t); }
  function loopTo(sel, from, to, per) {
    if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: p, ease: "none", repeat: n - 1, immediateRender: false }), 0);
  }
  function yoyo(sel, from, to, per) {
    if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), 0);
  }
  function wave(y, a, s, x0, x1) { var d = "M" + x0 + " " + y; for (var x = x0; x < x1; x += 2 * s) d += " q" + s / 2 + " " + (-a) + " " + s + " 0 q" + s / 2 + " " + a + " " + s + " 0"; return d; }
  function flash(t, a) { tl.fromTo("#mo_flash", { opacity: a || 0.7 }, { opacity: 0, duration: 0.25, ease: "power1.out", immediateRender: false }, t); }
  function popIn(sel, t, r0, r1) { tl.fromTo(sel, { scale: 0.4, rotation: r0 || -8 }, { scale: 1, rotation: r1 === undefined ? -2 : r1, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t); }
  function ez(u, e) { return e === "in" ? u * u : e === "out" ? 1 - (1 - u) * (1 - u) : (u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)); }
  var GE = { "in": "power2.in", out: "power2.out", io: "power2.inOut" };
  function steps(sel, t, dur, a, b, e, suf) {  // pocitadlo: tl.set textu po snimkach (deterministicke)
    var n = Math.max(1, Math.round(dur * 30)), i;
    for (i = 1; i <= n; i++) { var u = i / n; tl.set(sel, { textContent: Math.round(a + (b - a) * ez(u, e)) + (suf || "") }, t + dur * u); }
  }
  var NOQC = ' data-layout-allow-overlap="1" data-layout-allow-caption-zone="1"';

  // ================= SVET: paluba lode na otvorenom mori (od snimku 0)
  function seaBuild() {
    if (st.fds) return st.fds;
    var Hh = C().hero, p = Hh.p, m = "", i;
    UI();
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_fdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc6ef"/><stop offset="1" stop-color="#dff3fb"/></linearGradient>' +
      '<linearGradient id="mo_fdSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8fcb"/><stop offset="0.45" stop-color="#1a6aa8"/><stop offset="1" stop-color="#0d3f73"/></linearGradient>' +
      '<linearGradient id="mo_fdDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9925a"/><stop offset="1" stop-color="#8a5a34"/></linearGradient>');
    m += '<rect x="-600" y="-700" width="2280" height="' + (HOR + 710) + '" fill="url(#mo_fdSky)"/>';
    m += '<circle cx="880" cy="500" r="130" fill="url(#gSun)" opacity="0.9"/><g filter="url(#cut)"><circle cx="880" cy="500" r="58" fill="#ffe07a"/></g>';
    m += '<g id="mo_fdCl" fill="#ffffff" opacity="0.95"><path d="M160 520 c-20 -40 30 -60 60 -40 c20 -40 90 -30 90 10 c40 0 50 40 20 50 h-160 c-30 0 -30 -20 -10 -20 z"/>' +
      '<path d="M600 640 c-16 -32 24 -48 48 -32 c16 -32 72 -24 72 8 c32 0 40 32 16 40 h-128 c-24 0 -24 -16 -8 -16 z"/></g>';
    m += '<rect x="-600" y="' + HOR + '" width="2280" height="2600" fill="url(#mo_fdSea)"/>';
    for (i = 0; i < 7; i++) { var y = HOR + 26 + i * i * 14 + i * 40, s = 28 + i * 12, a = 4 + i * 2.4;
      m += '<g opacity="' + (0.3 + i * 0.07).toFixed(2) + '"><g id="mo_fdW' + i + '"><path d="' + wave(y, a, s, -600, 1800) + '" fill="none" stroke="#e6f6ff" stroke-width="' + (3 + i * 1.4).toFixed(1) + '" stroke-linecap="round"/></g></g>'; }
    // boja s potapacskou vlajkou a oranzovym lanom do hlbky
    m += '<g id="mo_fdBy"><path d="M150 1110 C 150 1200 160 1280 150 1420" fill="none" stroke="' + ORG + '" stroke-width="6" opacity="0.8"/>' +
      '<g filter="url(#cut)"><path d="M150 1010 V900" stroke="#5b6670" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="153" y="900" width="92" height="62" fill="' + RED + '" stroke="#ffffff" stroke-width="4"/><path d="M153 900 L245 962" stroke="#ffffff" stroke-width="13"/>' +
      '<ellipse cx="150" cy="1060" rx="70" ry="44" fill="' + ORG + '" stroke="#ffffff" stroke-width="6"/><path d="M84 1052 Q150 1078 216 1052" fill="none" stroke="#ffffff" stroke-width="12"/></g></g>';
    // zabradlie lode za hrdinom + paluba
    m += '<g filter="url(#cut)"><path d="M-100 1300 H1180" stroke="#dfe6ec" stroke-width="16" stroke-linecap="round"/><path d="M-100 1372 H1180" stroke="#c9d3db" stroke-width="7"/>';
    for (i = 0; i < 9; i++) m += '<path d="M' + (-40 + i * 150) + ' 1300 V1436" stroke="#c9d3db" stroke-width="12" stroke-linecap="round"/>';
    m += '</g>';
    m += '<path d="M-600 1430 H1680 V2600 H-600 Z" fill="url(#mo_fdDeck)"/><path d="M-600 1432 H1680" stroke="#6e4527" stroke-width="10"/>';
    [1490, 1560, 1650, 1770, 1920].forEach(function (y, k) { m += '<path d="M-600 ' + y + ' H1680" stroke="#7a4d2c" stroke-width="' + (3 + k) + '" opacity="0.6"/>'; });
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_fdBack">' + m + '</g>');
    // popredie: sprej z vlny
    var f = '<g id="mo_fdSpl" opacity="0" fill="#ffffff" stroke="#bfe6f7" stroke-width="3">';
    var r = PF.rnd(52);
    for (i = 0; i < 14; i++) { var sx = i < 7 ? 40 + r() * 220 : 820 + r() * 220, sy = 1240 + r() * 120, rr = 10 + r() * 16;
      f += '<g id="mo_fdSp' + i + '"><circle cx="' + sx.toFixed(0) + '" cy="' + sy.toFixed(0) + '" r="' + rr.toFixed(0) + '"/></g>'; }
    f += '</g>';
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_fdFront">' + f + '</g>');
    loopTo("#mo_fdCl", { x: -40 }, { x: 40 }, 30);
    for (i = 0; i < 7; i++) loopTo("#mo_fdW" + i, { x: 0 }, { x: (i % 2 ? 2 : -2) * (28 + i * 12) }, 3.4 - i * 0.25);
    yoyo("#mo_fdBy", { y: -9, rotation: -4, svgOrigin: "150 1060" }, { y: 9, rotation: 4, svgOrigin: "150 1060" }, 2.6);
    Hh.shadow(false, 0);
    st.fds = {};
    return st.fds;
  }
  // velka sipka dole (UI)
  function arrowBuild() {
    if (st.fda) return;
    var u = UI(), b = "", r = PF.rnd(61), i;
    for (i = 0; i < 6; i++) b += '<circle id="mo_fdAb' + i + '" cx="' + (840 + r() * 120).toFixed(0) + '" cy="' + (1250 + r() * 60).toFixed(0) + '" r="' + (9 + r() * 10).toFixed(0) + '" fill="none" stroke="#ffffff" stroke-width="5" opacity="0"/>';
    u.insertAdjacentHTML("beforeend", '<div id="mo_fdAr" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0"><svg viewBox="0 0 1080 1920">' +
      '<g id="mo_fdArS"><path d="M900 430 V1250" stroke="#123a5c" stroke-width="40" stroke-linecap="round"/><path d="M900 430 V1250" stroke="#ffffff" stroke-width="22" stroke-dasharray="44 28"/></g>' +
      '<g id="mo_fdArH"><g id="mo_fdArHb"><path d="M836 1236 L964 1236 L900 1350 Z" fill="#ffffff" stroke="#123a5c" stroke-width="10" stroke-linejoin="round"/></g></g>' + b +
      '<g id="mo_fdArG" opacity="0"><g id="mo_fdArGi"><rect x="626" y="1214" width="240" height="112" rx="18" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="7"/>' +
      '<text id="mo_fdArT" x="746" y="1296" style="font-family:Pop;font-weight:600;font-size:76px;text-anchor:middle;fill:' + INK + '">? M</text></g></g></svg></div>');
    st.fda = 1;
  }

  M.fdsea = function (t, mode, t1, o) {
    o = o || {}; seaBuild(); var Hh = C().hero, a0 = C().arms0, i;
    if (mode === "rock") {
      PF.S("#mo_fdSpl", { opacity: 1 }, t);
      for (i = 0; i < 14; i++) tl.fromTo("#mo_fdSp" + i, { y: 80, scale: 0.3, opacity: 1, svgOrigin: (i < 7 ? 150 : 930) + " 1300" },
        { y: -120 - (i % 4) * 40, scale: 1, opacity: 0, duration: 0.9, ease: "power2.out", immediateRender: false }, t + (i % 5) * 0.04);
      if (o.zoom) {                          // najazd celeho sveta (o.zoom), po o.hold s spat
        tl.fromTo("#camRot", { scale: 1 }, { scale: +o.zoom, duration: 0.28, ease: "power3.out", immediateRender: false }, t);
        tl.fromTo("#camRot", { scale: +o.zoom }, { scale: 1, duration: 0.3, ease: "power2.inOut", immediateRender: false }, t + (o.hold || 0.9));
      } else PF.punch(t + 0.05, 1.04);
      shake(t + 0.05, 0.3, 8);
      tl.fromTo("#mo_fdBack", { rotation: 0, svgOrigin: "540 1440" }, { rotation: 1.6, svgOrigin: "540 1440", duration: 0.35, ease: "sine.inOut", yoyo: true, repeat: o.short ? 1 : 3, immediateRender: false }, t);
      Hh.arm("L", 58, t, 0.16); Hh.arm("R", -58, t, 0.16); Hh.arm("L", a0[0], t + 0.8, 0.3); Hh.arm("R", a0[1], t + 0.8, 0.3);
      return null;
    }
    if (mode === "arrow") {
      arrowBuild(); var L = left(t, t1);
      tl.set("#mo_fdArT", { textContent: o.tag || "? M" }, t);
      if (o.pre) {                           // snimka 0: sipka aj visacka ? M uz stoja (velke), nadpis buchne
        var sc = +o.big || 1.4;
        PF.S("#mo_fdAr", { opacity: 1 }, t); PF.S("#mo_fdArG", { opacity: 1 }, t);
        tl.set("#mo_fdArGi", { scale: sc, rotation: -3, svgOrigin: "746 1270" }, t);
        tl.fromTo("#mo_fdArGi", { scale: sc, rotation: -3, svgOrigin: "746 1270" }, { scale: sc * 1.12, rotation: 3, svgOrigin: "746 1270", duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, t + 0.1);
        tl.fromTo("#hookIn", { scale: 1.22 }, { scale: 1, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, t);
        PF.punch(t + 0.05, 1.04);
        tl.fromTo("#mo_fdArHb", { y: 0 }, { y: 24, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 7, immediateRender: false }, t + 0.1);
        R.dirty("fdarrow", function (tt, d) { PF.O("#mo_fdAr", 1, 0, tt, d ? 0.15 : 0.01); PF.S("#mo_fdArG", { opacity: 0 }, tt + 0.17); });
        return null;
      }
      PF.S("#mo_fdAr", { opacity: 1 }, t);
      tl.fromTo("#mo_fdArS", { scaleY: 0, svgOrigin: "900 430" }, { scaleY: 1, svgOrigin: "900 430", duration: 0.45, ease: "power2.in", immediateRender: false }, t);
      tl.fromTo("#mo_fdArH", { y: -820 }, { y: 0, duration: 0.45, ease: "power2.in", immediateRender: false }, t);
      PF.S("#mo_fdArG", { opacity: 1 }, t + 0.42);
      tl.fromTo("#mo_fdArGi", { scale: 0.3, rotation: -12, svgOrigin: "746 1270" }, { scale: 1, rotation: -3, svgOrigin: "746 1270", duration: 0.32, ease: "back.out(2.2)", immediateRender: false }, t + 0.42);
      PF.punch(t + 0.45, 1.03);
      for (i = 0; i < 6; i++) tl.fromTo("#mo_fdAb" + i, { y: 0, opacity: 1 }, { y: -260 - i * 30, opacity: 0, duration: 0.9, ease: "power1.out", immediateRender: false }, t + 0.45 + i * 0.07);
      var nb = Math.max(1, Math.floor((L - 0.85) / 0.36)) | 1;
      if (L > 1.3) tl.fromTo("#mo_fdArHb", { y: 0 }, { y: 16, duration: 0.36, ease: "sine.inOut", yoyo: true, repeat: nb, immediateRender: false }, t + 0.6);
      R.dirty("fdarrow", function (tt, d) {
        PF.O("#mo_fdAr", 1, 0, tt, d ? 0.15 : 0.01); PF.S("#mo_fdArG", { opacity: 0 }, tt + 0.17); });
      return null;
    }
    return null;                            // "" = postavit od snimku 0
  };

  // ================= PANEL: vodny stlpec, potapac na saniach
  function diver(cx, suit, suitD, skin, id) {
    var s = "", o = LITE;
    s += '<g id="' + id + 'Fn">' +
      '<path d="M' + (cx - 22) + ' 1004 L' + (cx - 44) + ' 892 Q' + (cx - 26) + ' 876 ' + (cx - 6) + ' 892 L' + (cx - 2) + ' 1004 Z" fill="' + TEAL + '" stroke="' + o + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M' + (cx + 22) + ' 1004 L' + (cx + 44) + ' 892 Q' + (cx + 26) + ' 876 ' + (cx + 6) + ' 892 L' + (cx + 2) + ' 1004 Z" fill="' + TEAL + '" stroke="' + o + '" stroke-width="4" stroke-linejoin="round"/></g>';
    s += '<rect x="' + (cx - 23) + '" y="995" width="21" height="142" rx="10" fill="' + suit + '" stroke="' + o + '" stroke-width="4"/>' +
      '<rect x="' + (cx + 2) + '" y="995" width="21" height="142" rx="10" fill="' + suitD + '" stroke="' + o + '" stroke-width="4"/>';
    s += '<rect x="' + (cx - 31) + '" y="1118" width="62" height="152" rx="26" fill="' + suit + '" stroke="' + o + '" stroke-width="5"/>' +
      '<rect x="' + (cx - 29) + '" y="1182" width="58" height="13" fill="' + TEAL + '"/>';
    s += '<circle cx="' + cx + '" cy="1300" r="33" fill="' + suit + '" stroke="' + o + '" stroke-width="5"/>' +
      '<ellipse cx="' + (cx + 13) + '" cy="1306" rx="14" ry="19" fill="' + skin + '"/>' +
      '<rect x="' + (cx + 6) + '" y="1290" width="32" height="23" rx="9" fill="#9fe3f0" stroke="' + INK + '" stroke-width="4"/>';
    s += '<path d="M' + (cx - 8) + ' 1252 Q' + (cx - 30) + ' 1320 ' + (LX + 16) + ' 1364" fill="none" stroke="' + o + '" stroke-width="27" stroke-linecap="round"/>' +
      '<path d="M' + (cx - 8) + ' 1252 Q' + (cx - 30) + ' 1320 ' + (LX + 16) + ' 1364" fill="none" stroke="' + suit + '" stroke-width="18" stroke-linecap="round"/>' +
      '<circle cx="' + (LX + 16) + '" cy="1364" r="11" fill="' + skin + '"/>';
    return s;
  }
  function diveBuild() {
    if (st.fdd) return st.fdd;
    var sv = PF.panel("mo_fdP", 4, true), m = "", z = "", i, r = PF.rnd(73);
    m += '<defs><linearGradient id="mo_fdWg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a8cc8"/><stop offset="1" stop-color="#0c3f72"/></linearGradient>' +
      '<linearGradient id="mo_fdAir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9edcf6"/><stop offset="1" stop-color="#e6f7fd"/></linearGradient>' +
      '<linearGradient id="mo_fdRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.32"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>';
    m += '<rect x="-20" y="-20" width="1120" height="1960" fill="url(#mo_fdWg)"/>';
    m += '<rect id="mo_fdDk" x="-20" y="-20" width="1120" height="1960" fill="#020d1c" opacity="0"/>';
    // posuvna skupina (hlbka d je na y = YR + d*K)
    z += '<rect x="-20" y="-600" width="1120" height="' + (YR + 600) + '" fill="url(#mo_fdAir)"/>';
    z += '<circle cx="880" cy="380" r="120" fill="url(#gSun)" opacity="0.9"/><circle cx="880" cy="380" r="52" fill="#ffe07a"/>';
    for (i = 0; i < 6; i++) { var rx = 60 + i * 180; z += '<path d="M' + rx + ' ' + YR + ' L' + (rx + 90) + ' ' + YR + ' L' + (rx + 30 - i * 14) + ' ' + (YR + 820) + ' L' + (rx - 60 - i * 14) + ' ' + (YR + 820) + ' Z" fill="url(#mo_fdRay)"/>'; }
    z += '<path d="' + wave(YR, 10, 40, -40, 1140) + ' V' + (YR + 30) + ' H-40 Z" fill="#7fcdee" opacity="0.7"/>';
    z += '<path d="' + wave(YR, 10, 40, -40, 1140) + '" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>';
    // trup lode (zospodu) a boja na hladine
    z += '<path d="M560 ' + (YR - 40) + ' H1010 Q1000 ' + (YR + 30) + ' 940 ' + (YR + 50) + ' H630 Q585 ' + (YR + 30) + ' 560 ' + (YR - 40) + ' Z" fill="#e9eef2" stroke="#33414d" stroke-width="7"/>' +
      '<path d="M570 ' + (YR - 4) + ' H1002" stroke="' + RED + '" stroke-width="12"/>';
    z += '<ellipse cx="' + LX + '" cy="' + (YR - 6) + '" rx="54" ry="30" fill="' + ORG + '" stroke="#ffffff" stroke-width="6"/>';
    // vodiaca lina so znackami po 5 m
    z += '<path d="M' + LX + ' ' + YR + ' V' + (YR + (DMAX + 40) * K) + '" stroke="' + ORG + '" stroke-width="7"/>';
    for (i = 5; i <= DMAX; i += 5) z += '<path d="M' + (LX - 10) + ' ' + (YR + i * K) + ' H' + (LX + 10) + '" stroke="#ffe2b8" stroke-width="5"/>';
    // hlbkomer (pravitko)
    z += '<rect x="905" y="' + YR + '" width="175" height="' + (DMAX * K + 60) + '" fill="' + PAPER + '" opacity="0.93"/>';
    for (i = 0; i <= DMAX; i += 5) { var ty = YR + i * K, big = i % 50 === 0, mid = i % 10 === 0;
      z += '<path d="M905 ' + ty + ' H' + (905 + (big ? 58 : mid ? 38 : 20)) + '" stroke="' + INK + '" stroke-width="' + (big ? 6 : mid ? 4 : 3) + '"/>';
      if (mid && i > 0) z += '<text x="1062" y="' + (ty + 13) + '"' + NOQC + ' style="font-family:Pop;font-weight:600;font-size:' + (big ? 40 : 34) + 'px;text-anchor:end;fill:' + (big ? RED : INK) + '">' + i + '</text>'; }
    // orientacne body (zjavia sa pri pade)
    z += '<g id="mo_fdFl" opacity="0">';
    [[100, "100 M"], [137, "137 M · FINS-ONLY RECORD"], [200, "200 M"]].forEach(function (q) {
      var y = YR + q[0] * K, w = 40 + q[1].length * 21;
      z += '<path d="M' + LX + ' ' + y + ' H905" stroke="#ffffff" stroke-width="5" stroke-dasharray="18 12" opacity="0.85"/>' +
        '<rect x="300" y="' + (y - 58) + '" width="' + w + '" height="50" rx="10" fill="' + PAPER + '" stroke="' + BLUE + '" stroke-width="4"/>' +
        '<text x="' + (300 + w / 2) + '" y="' + (y - 21) + '"' + NOQC + ' style="font-family:Pop;font-weight:600;font-size:32px;text-anchor:middle;fill:' + BLUE + '">' + q[1] + '</text>'; });
    z += '</g>';
    var y214 = YR + 214 * K;
    z += '<g id="mo_fdF214" opacity="0"><path d="M' + LX + ' ' + y214 + ' H905" stroke="' + RED + '" stroke-width="8"/>' +
      '<rect x="300" y="' + (y214 - 66) + '" width="160" height="56" rx="10" fill="' + RED + '"/>' +
      '<text x="380" y="' + (y214 - 25) + '"' + NOQC + ' style="font-family:Pop;font-weight:600;font-size:38px;text-anchor:middle;fill:#ffffff">214 M</text></g>';
    m += '<g id="mo_fdDz">' + z + '</g>';
    // rychlostne ciary
    m += '<g id="mo_fdSl" opacity="0"><g id="mo_fdSli" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.55">';
    for (i = 0; i < 16; i++) { var lx = 40 + r() * 840, ly = r() * 2300 - 200; m += '<path d="M' + lx.toFixed(0) + ' ' + ly.toFixed(0) + ' v' + (120 + r() * 160).toFixed(0) + '"/>'; }
    m += '</g></g>';
    // bubliny z masky (A = hlavou dole, B = hlavou hore)
    ["A", "B"].forEach(function (k) {
      m += '<g id="mo_fdBb' + k + '" opacity="' + (k === "A" ? 1 : 0) + '">';
      for (i = 0; i < 6; i++) m += '<g id="mo_fdBb' + k + i + '"><circle cx="' + (DCX + 30 + (i % 3) * 8) + '" cy="' + (k === "A" ? 1290 : 930) + '" r="' + (8 + (i % 3) * 5) + '" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.85"/></g>';
      m += '</g>'; });
    // sane na line + potapac
    m += '<g id="mo_fdDv"><g id="mo_fdDvB">' + diver(DCX, SUIT, SUITD, SKIN, "mo_fdD") +
      '<rect x="' + (LX - 15) + '" y="1352" width="30" height="96" rx="9" fill="#9aa7b2" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M' + (LX - 24) + ' 1360 H' + (LX + 32) + '" stroke="#5b6670" stroke-width="9" stroke-linecap="round"/></g></g>';
    // istic (druhy potapac, hlavou hore)
    m += '<g id="mo_fdBd" opacity="0"><g transform="translate(0 ' + (2 * DCY) + ') scale(1 -1)"><g id="mo_fdBdI">' + diver(470, "#1f8a8a", "#166a6a", "#e2b48c", "mo_fdBdD") + '</g></g>' +
      '<path id="mo_fdTe" d="M' + (DCX + 10) + ' 1130 Q 400 1190 455 1120" fill="none" stroke="#ffe066" stroke-width="6" stroke-dasharray="10 8"/></g>';
    // ukazovatel hlbky
    m += '<path d="M902 ' + YR + ' L878 ' + (YR - 20) + ' L878 ' + (YR + 20) + ' Z" fill="' + RED + '"/>' +
      '<rect x="644" y="' + (YR - 40) + '" width="230" height="80" rx="18" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<text id="mo_fdRd" x="759" y="' + (YR + 19) + '" style="font-family:Pop;font-weight:600;font-size:54px;text-anchor:middle;fill:' + INK + '">0 M</text>';
    // vir bublin pri ponore
    m += '<g id="mo_fdBu" opacity="0">';
    for (i = 0; i < 16; i++) m += '<g id="mo_fdBu' + i + '"><circle cx="' + (60 + r() * 960).toFixed(0) + '" cy="' + (1300 + r() * 600).toFixed(0) + '" r="' + (12 + r() * 26).toFixed(0) + '" fill="none" stroke="#ffffff" stroke-width="6"/></g>';
    m += '</g>';
    sv.innerHTML = m;
    PF.P("mo_fdDv", DCX, DCY, {});
    // slucky (panel je mimo obrazu, kym nie je zapnuty)
    yoyo("#mo_fdDvB", { x: -6, rotation: -1.5, svgOrigin: DCX + " 1200" }, { x: 6, rotation: 1.5, svgOrigin: DCX + " 1200" }, 2.2);
    yoyo("#mo_fdDFn", { skewX: -6, svgOrigin: DCX + " 1004" }, { skewX: 6, svgOrigin: DCX + " 1004" }, 0.9);
    yoyo("#mo_fdBdI", { y: -8 }, { y: 8 }, 2.0);
    if (PF.VO.total > 0) ["A", "B"].forEach(function (k) {
      for (i = 0; i < 6; i++) { var p = PF.loopPeriod(2.4), n = Math.max(1, Math.round(TOT() / p)), dy = k === "A" ? 760 : 300;
        tl.fromTo("#mo_fdBb" + k + i, { y: 0, x: 0, opacity: 1 }, { y: -dy, x: (i % 2 ? 26 : -20), opacity: 0, duration: p, ease: "none", repeat: n - 1, immediateRender: false }, i * p / 6); } });
    loopTo("#mo_fdSli", { y: 0 }, { y: -500 }, 0.3);
    st.fdd = { d: 0, flip: false, on: false };
    return st.fdd;
  }
  function dk(d) { return Math.min(0.84, d / 240 * 0.86); }
  function goTo(t, d, dur, e) {             // posun hlbky (scroll, tma, pocitadlo)
    var S = diveBuild(); e = e || "io";
    tl.fromTo("#mo_fdDz", { y: -S.d * K }, { y: -d * K, duration: dur, ease: GE[e], immediateRender: false }, t);
    tl.fromTo("#mo_fdDk", { opacity: dk(S.d) }, { opacity: dk(d), duration: dur, ease: GE[e], immediateRender: false }, t);
    steps("#mo_fdRd", t, dur, S.d, d, e, " M");
    S.d = d;
  }
  function bubbleBurst(t) {
    PF.S("#mo_fdBu", { opacity: 1 }, t);
    for (var i = 0; i < 16; i++) tl.fromTo("#mo_fdBu" + i, { y: 0, scale: 0.4, opacity: 1 }, { y: -900 - (i % 4) * 120, scale: 1.2, opacity: 0, duration: 0.9, ease: "power2.out", immediateRender: false }, t + (i % 6) * 0.04);
  }
  function joltP(t, sc) { tl.fromTo("#mo_fdP", { scale: 1 }, { scale: +sc || 1.1, duration: 0.09, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t); }
  M.fddive = function (t, mode, t1, o) {
    o = o || {}; var S = diveBuild(), L = left(t, t1);
    if (mode === "in") {
      PF.S("#mo_fdP", { opacity: 1 }, t);
      tl.fromTo("#mo_fdP", { y: 1920 }, { y: 0, duration: 0.42, ease: "power3.out", immediateRender: false }, t);
      bubbleBurst(t + 0.1);
      R.clean("fdarrow", t + 0.45, 0);
      S.on = true;
      R.dirty("fddive", function (tt, d) {
        PF.O("#mo_fdP", 1, 0, tt, d ? 0.18 : 0.01);
        var q = tt + (d ? 0.2 : 0.02);
        PF.S("#mo_fdDz", { y: 0 }, q); PF.S("#mo_fdDk", { opacity: 0 }, q); PF.S("#mo_fdRd", { textContent: "0 M" }, q);
        PF.S("#mo_fdFl", { opacity: 0 }, q); PF.S("#mo_fdF214", { opacity: 0 }, q); PF.S("#mo_fdBd", { opacity: 0 }, q);
        PF.S("#mo_fdBbA", { opacity: 1 }, q); PF.S("#mo_fdBbB", { opacity: 0 }, q); PF.S("#mo_fdSl", { opacity: 0 }, q);
        if (S.flip) PF.X("mo_fdDv", { sy: 1 }, q, 0);
        S.d = 0; S.flip = false; S.on = false; });
      return null;
    }
    if (mode === "to") {
      if (o.jolt) joltP(t, o.jolt);
      if (o.hideFlags) { PF.O("#mo_fdFl", 1, 0, t, 0.2); PF.O("#mo_fdF214", 1, 0, t, 0.2); }
      goTo(t, +o.d || 10, Math.min(o.dur || 0.5, L - 0.05), o.e || "io");
      return null;
    }
    if (mode === "plunge") {
      var dur = Math.max(0.6, Math.min(o.dur || 1.2, L - 0.3)), d = +o.d || 214;
      PF.O("#mo_fdFl", 0, 1, t, 0.12);
      PF.O("#mo_fdSl", 0, 1, t + 0.1, 0.15); PF.O("#mo_fdSl", 1, 0, t + dur - 0.05, 0.12);
      guessOpen(t, dur, S.d, d);
      goTo(t, d, dur, "in");
      PF.O("#mo_fdF214", 0, 1, t + dur - 0.05, 0.05);
      tl.fromTo("#mo_fdDvB", { y: 0 }, { y: 40, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + dur);
      return null;
    }
    if (mode === "surface") {
      var du = Math.max(0.4, Math.min(o.dur || 0.6, L - 0.2));
      PF.O("#mo_fdSl", 0, 1, t, 0.1); PF.O("#mo_fdSl", 1, 0, t + du - 0.05, 0.1);
      PF.X("mo_fdDv", { sy: -1 }, t, 0.36, "power2.inOut"); S.flip = true;
      PF.S("#mo_fdBbA", { opacity: 0 }, t + 0.18); PF.S("#mo_fdBbB", { opacity: 1 }, t + 0.18);
      goTo(t, 0, du, "out");
      bubbleBurst(t + du - 0.1);
      PF.punch(t + du, 1.03);
      return null;
    }
    if (mode === "jolt") { joltP(t, o.s); return null; }   // naraz celeho panelu (tlak, zamok)
    if (mode === "buddy") {
      PF.S("#mo_fdBd", { opacity: 1 }, t);
      tl.fromTo("#mo_fdBdI", { scale: 0.3, svgOrigin: "470 1120" }, { scale: 1, svgOrigin: "470 1120", duration: 0.36, ease: "back.out(1.8)", immediateRender: false }, t);
      tl.fromTo("#mo_fdTe", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, t + 0.3);
      PF.punch(t + 0.1, 1.02);
      return null;
    }
    return null;
  };

  // ================= KARTA TIPU (UI)
  function guessBuild() {
    if (st.fdg) return st.fdg;
    var u = UI();
    u.insertAdjacentHTML("beforeend", '<div class="mo" id="mo_fdG" style="top:420px"><div id="mo_fdGIn" class="mo-paper" style="position:relative;width:560px;padding:16px 20px 18px;border:7px solid ' + BLUE + '">' +
      '<div id="mo_fdGL" style="font-size:34px;line-height:1.15;letter-spacing:1px;color:' + BLUE + '">HOW DEEP ON ONE BREATH?</div>' +
      '<div style="font-size:168px;line-height:1;margin-top:8px;white-space:nowrap"><span id="mo_fdGN" style="display:inline-block">?</span><span style="color:' + RED + '"> M</span></div>' +
      '<div id="mo_fdGK" style="position:absolute;right:-38px;top:-46px;width:110px;height:130px;opacity:0"><svg viewBox="0 0 110 130" style="position:static;display:block;width:110px;height:130px;overflow:visible">' +
      '<g id="mo_fdGKs"><path d="M30 66 V42 a25 25 0 0 1 50 0 V66" fill="none" stroke="#5b6670" stroke-width="14" stroke-linecap="round"/></g>' +
      '<rect x="10" y="60" width="90" height="66" rx="12" fill="#f6c343" stroke="' + INK + '" stroke-width="6"/><circle cx="55" cy="88" r="10" fill="' + INK + '"/><rect x="51" y="90" width="8" height="22" fill="' + INK + '"/></svg></div>' +
      '</div></div>');
    st.fdg = { on: false };
    return st.fdg;
  }
  function guessDirty(G) {
    R.dirty("fdguess", function (tt, d) {
      PF.O("#mo_fdG", 1, 0, tt, d ? 0.18 : 0.01);
      var q = tt + (d ? 0.2 : 0.02);
      PF.S("#mo_fdGIn", { x: 0, y: 0, scale: 1, rotation: 0, borderColor: BLUE }, q);
      PF.S("#mo_fdGN", { textContent: "?", opacity: 1, scale: 1, rotation: 0 }, q);
      PF.S("#mo_fdGL", { textContent: "HOW DEEP ON ONE BREATH?", opacity: 1, fontSize: "34px" }, q);
      PF.S("#mo_fdGK", { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 }, q); PF.S("#mo_fdGKs", { y: 0, rotation: 0 }, q);
      G.on = false; });
  }
  function guessOpen(t, dur, a, b) {         // pri pade: zamok odskoci, karta sa vrati do stredu, cislo sa toci
    var G = guessBuild(); if (!G.on) return;
    tl.fromTo("#mo_fdGKs", { y: 0, rotation: 0 }, { y: -18, rotation: -25, duration: 0.15, ease: "power2.out", immediateRender: false }, t);
    tl.fromTo("#mo_fdGK", { x: 0, y: 0, rotation: 0 }, { x: 160, y: 260, rotation: 50, duration: 0.5, ease: "power2.in", immediateRender: false }, t + 0.12);
    PF.O("#mo_fdGK", 1, 0, t + 0.45, 0.15);
    tl.fromTo("#mo_fdGIn", { x: -365, y: -130, scale: 0.42 }, { x: 0, y: 0, scale: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, t + 0.1);
    tl.set("#mo_fdGL", { textContent: "ONE SINGLE BREATH" }, t + 0.1);
    PF.O("#mo_fdGL", 0, 1, t + 0.15, 0.2);
    steps("#mo_fdGN", t, dur, a, b, "in", "");
  }
  M.fdguess = function (t, mode, t1, o) {
    o = o || {}; var G = guessBuild(), L = left(t, t1);
    if (mode === "lock") {
      PF.S("#mo_fdGK", { opacity: 1 }, t - 0.1);
      tl.fromTo("#mo_fdGK", { y: -240, scale: 1.6, rotation: -20 }, { y: 0, scale: 1, rotation: 8, duration: 0.2, ease: "power3.in", immediateRender: false }, t - 0.1);
      tl.fromTo("#mo_fdGKs", { y: -16 }, { y: 0, duration: 0.08, ease: "power2.in", immediateRender: false }, t + 0.12);
      tl.fromTo("#mo_fdGIn", { rotation: 0 }, { rotation: -3, duration: 0.07, ease: "power1.out", yoyo: true, repeat: 3, immediateRender: false }, t + 0.1);
      PF.punch(t + 0.1, 1.04); shake(t + 0.1, 0.2, 8);
      return null;
    }
    if (mode === "small" || mode === "small2") {
      tl.fromTo("#mo_fdGIn", { x: 0, y: 0, scale: 1 }, { x: -365, y: -130, scale: 0.42, duration: 0.4, ease: "power2.inOut", immediateRender: false }, t);
      PF.O("#mo_fdGL", 1, 0, t, 0.15);
      return null;
    }
    if (mode === "land") {
      tl.set("#mo_fdGN", { textContent: "214" }, t);
      tl.fromTo("#mo_fdGN", { scale: 1.7, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
      tl.fromTo("#mo_fdGIn", { borderColor: BLUE }, { borderColor: RED, duration: 0.1, ease: "none", immediateRender: false }, t);
      flash(t, 0.6); PF.punch(t + 0.02, 1.06); shake(t + 0.02, 0.3, 11);
      return null;
    }
    if (mode === "show") {                  // koniec: rovno 214 M
      tl.set("#mo_fdGN", { textContent: "214" }, t); tl.set("#mo_fdGL", { textContent: "ONE SINGLE BREATH" }, t);
      PF.S("#mo_fdGIn", { borderColor: RED, x: 0, y: -60 }, t);
      PF.S("#mo_fdGL", { opacity: 1, fontSize: "42px" }, t);
      PF.S("#mo_fdG", { opacity: 1 }, t);
      tl.fromTo("#mo_fdGIn", { scale: 0.3, rotation: -10 }, { scale: 0.72, rotation: 0, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t);
      PF.punch(t + 0.2, 1.03);
      G.on = true; guessDirty(G);
      return null;
    }
    // "" = ? M
    PF.S("#mo_fdG", { opacity: 1 }, t);
    popIn("#mo_fdGIn", t, -10, 0);
    tl.fromTo("#mo_fdGN", { opacity: 1 }, { opacity: 0.2, duration: 0.15, ease: "none", yoyo: true, repeat: 5, immediateRender: false }, t + 0.3);
    tl.fromTo("#mo_fdGN", { rotation: 0 }, { rotation: 10, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 1.25);
    PF.punch(t + 0.1, 1.03);
    G.on = true; guessDirty(G);
    return null;
  };

  // ================= KOPA TLAKU (UI)
  function pressBuild() {
    if (st.fdp) return;
    var u = UI(), h = '<div id="mo_fdPs" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0">' +
      '<div id="mo_fdPh" style="position:absolute;left:420px;top:1004px;width:370px;text-align:center;font-family:Pop;font-weight:600;font-size:42px;letter-spacing:2px;color:#ffffff;text-shadow:0 4px 0 rgba(0,0,0,.45);opacity:0">PRESSURE</div>';
    [1284, 1178, 1072].forEach(function (top, i) {
      h += '<div id="mo_fdPb' + i + '" style="position:absolute;left:440px;top:' + top + 'px;width:330px;height:98px;opacity:0"><div id="mo_fdPbi' + i + '" style="width:330px;height:98px;box-sizing:border-box;border-radius:14px;background:#3b4652;border:6px solid ' + PAPER + ';box-shadow:0 8px 0 rgba(0,0,0,.35);color:#ffffff;font-family:Pop;font-weight:600;font-size:54px;line-height:86px;text-align:center">+1 ATM</div></div>'; });
    u.insertAdjacentHTML("beforeend", h + '</div>');
    st.fdp = 1;
  }
  M.fdpress = function (t, arg, t1, o) {
    o = o || {}; pressBuild(); diveBuild(); var i = Math.max(0, Math.min(2, (+arg || 1) - 1)), L = left(t, t1);
    if (o.d !== undefined) goTo(t, +o.d, Math.min(o.dur || 0.42, L - 0.05), "io");
    if (i === 0) { PF.S("#mo_fdPs", { opacity: 1 }, t); PF.O("#mo_fdPh", 0, 1, t, 0.15);
      R.dirty("fdpress", function (tt, d) { PF.O("#mo_fdPs", 1, 0, tt, d ? 0.18 : 0.01);
        var q = tt + (d ? 0.2 : 0.02); PF.S("#mo_fdPh", { opacity: 0 }, q); [0, 1, 2].forEach(function (k) { PF.S("#mo_fdPb" + k, { opacity: 0 }, q); }); }); }
    PF.S("#mo_fdPb" + i, { opacity: 1 }, t);
    tl.fromTo("#mo_fdPbi" + i, { y: -420, rotation: i % 2 ? 6 : -6 }, { y: 0, rotation: i % 2 ? 1.5 : -1.5, duration: 0.3, ease: "power3.in", immediateRender: false }, t - 0.12);
    tl.fromTo("#mo_fdPbi" + i, { scaleY: 0.8 }, { scaleY: 1, duration: 0.25, ease: "back.out(3)", immediateRender: false }, t + 0.18);
    PF.punch(t + 0.18, 1.035); shake(t + 0.18, 0.18, 7);
    if (o.jolt) joltP(t + 0.18, o.jolt);
    tl.fromTo("#mo_fdDvB", { y: 0 }, { y: 22, duration: 0.1, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + 0.18);
    return null;
  };

  // ================= VLOZKA TELA (UI): pluca, srdce, krv
  function bodyBuild() {
    if (st.fdb) return;
    var u = UI(), s = "", i, LB = "#9fe3f0";
    function lab(txt) { return '<text x="222" y="54" style="font-family:Pop;font-weight:600;font-size:36px;letter-spacing:3px;text-anchor:middle;fill:' + LB + '">' + txt + '</text>'; }
    // pluca
    s += '<g id="mo_fdBLu">' + lab("LUNGS") +
      '<path d="M120 86 H324 Q352 240 344 404 H100 Q92 240 120 86 Z" fill="#16395a" stroke="' + LB + '" stroke-width="5" opacity="0.9"/>' +
      '<g id="mo_fdBRb" fill="none" stroke="' + LB + '" stroke-width="7" stroke-linecap="round" opacity="0.75">';
    for (i = 0; i < 5; i++) s += '<path d="M' + (112 + i * 2) + ' ' + (150 + i * 46) + ' Q222 ' + (190 + i * 46) + ' ' + (332 - i * 2) + ' ' + (150 + i * 46) + '"/>';
    s += '</g><path d="M222 96 V160 M222 160 L176 196 M222 160 L268 196" fill="none" stroke="#ffd0d6" stroke-width="10" stroke-linecap="round"/>' +
      '<g id="mo_fdBL1"><path d="M176 170 C 120 170 104 260 112 330 C 116 372 150 384 190 368 C 206 360 210 330 208 290 L206 196 C 204 180 192 170 176 170 Z" fill="#f28b9b" stroke="#ffd0d6" stroke-width="6"/></g>' +
      '<g id="mo_fdBL2"><path d="M268 170 C 324 170 340 260 332 330 C 328 372 294 384 254 368 C 238 360 234 330 236 290 L238 196 C 240 180 252 170 268 170 Z" fill="#f28b9b" stroke="#ffd0d6" stroke-width="6"/></g>' +
      '<g id="mo_fdBAr" opacity="0" fill="' + RED + '" stroke="#ffffff" stroke-width="4">' +
      '<path d="M18 250 H58 V226 L98 270 L58 314 V290 H18 Z"/><path d="M426 250 H386 V226 L346 270 L386 314 V290 H426 Z"/></g></g>';
    // srdce + EKG
    function ecg(per, y) { var d = "M0 " + y, x; for (x = 0; x < 900; x += per) d += " H" + (x + per - 46) + " l8 -10 l6 10 l6 -76 l9 118 l7 -52 l6 10"; return d + " H900"; }
    s += '<g id="mo_fdBHt" opacity="0">' + lab("HEART") +
      '<g transform="translate(18 120) scale(1.25)"><g id="mo_fdBHp"><path d="M80 150 C 20 112 4 64 30 38 C 50 18 74 26 80 46 C 86 26 110 18 130 38 C 156 64 140 112 80 150 Z" fill="' + RED + '" stroke="#ffd0d6" stroke-width="6"/>' +
      '<path d="M44 58 Q50 44 64 42" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.7"/></g></g>' +
      '<defs><clipPath id="mo_fdBEc"><rect x="222" y="110" width="210" height="190"/></clipPath></defs>' +
      '<rect x="222" y="110" width="210" height="190" rx="10" fill="#0a1f33" stroke="' + LB + '" stroke-width="3"/>' +
      '<g clip-path="url(#mo_fdBEc)"><g transform="translate(222 0)"><g id="mo_fdBE1"><path d="' + ecg(70, 220) + '" fill="none" stroke="#5cf28a" stroke-width="6" stroke-linejoin="round"/></g>' +
      '<g id="mo_fdBE2" opacity="0"><path d="' + ecg(280, 220) + '" fill="none" stroke="#5cf28a" stroke-width="6" stroke-linejoin="round"/></g></g></g>' +
      '<g id="mo_fdBBp" opacity="0"><text x="222" y="354" style="font-family:Pop;font-weight:600;font-size:56px;text-anchor:middle;fill:#ff7a6b">20–30 BPM</text>' +
      '<text x="222" y="412" style="font-family:Pop;font-weight:600;font-size:30px;letter-spacing:2px;text-anchor:middle;fill:' + LB + '">IN SOME DIVERS</text></g></g>';
    // krv
    var limbs = [[172, 150, 96, 300], [272, 150, 348, 300], [198, 282, 172, 404], [246, 282, 272, 404]], dots = "",
      tg = [[196, 176], [222, 168], [248, 176], [190, 206], [222, 200], [254, 206], [196, 236], [248, 236], [210, 262], [234, 262], [222, 228], [222, 192]];
    var k = 0;
    limbs.forEach(function (lb) { [0.4, 0.68, 0.94].forEach(function (f) {
      var x = lb[0] + (lb[2] - lb[0]) * f, y = lb[1] + (lb[3] - lb[1]) * f;
      dots += '<circle id="mo_fdBD' + k + '" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="10" fill="#ff4d4d" stroke="#ffd0d6" stroke-width="3" data-tx="' + (tg[k][0] - x).toFixed(0) + '" data-ty="' + (tg[k][1] - y).toFixed(0) + '"/>'; k++; }); });
    s += '<g id="mo_fdBBl" opacity="0">' + lab("BLOOD SHIFT") +
      '<g fill="none" stroke="' + LB + '" stroke-width="16" stroke-linecap="round">' + limbs.map(function (lb) { return '<path d="M' + lb[0] + ' ' + lb[1] + ' L' + lb[2] + ' ' + lb[3] + '"/>'; }).join("") + '</g>' +
      '<circle cx="222" cy="112" r="30" fill="#16395a" stroke="' + LB + '" stroke-width="6"/>' +
      '<rect x="168" y="142" width="108" height="146" rx="34" fill="#16395a" stroke="' + LB + '" stroke-width="6"/>' +
      '<ellipse id="mo_fdBGl" cx="222" cy="210" rx="56" ry="64" fill="#ff4d4d" opacity="0"/>' + dots + '</g>';
    u.insertAdjacentHTML("beforeend", '<div id="mo_fdB" style="position:absolute;left:400px;top:960px;width:460px;height:440px;opacity:0"><div id="mo_fdBIn" style="position:relative;width:460px;height:440px;box-sizing:border-box;border-radius:24px;background:#0d2740;border:8px solid ' + PAPER + ';box-shadow:0 9px 0 rgba(0,0,0,.3);overflow:hidden">' +
      '<svg viewBox="0 0 444 424" style="position:static;display:block;width:444px;height:424px">' + s + '</svg></div></div>');
    st.fdb = 1;
  }
  M.fdbody = function (t, mode, t1, o) {
    o = o || {}; bodyBuild(); diveBuild(); var L = left(t, t1), i;
    if (o.d !== undefined) goTo(t, +o.d, Math.min(o.dur || 0.45, L - 0.05), "io");
    function swap(id) {
      if (st.fdbCur && st.fdbCur !== id) PF.O(st.fdbCur, 1, 0, t, 0.12);
      st.fdbCur = id;
      PF.O(id, 0, 1, t + 0.08, 0.14);
      tl.fromTo("#mo_fdBIn", { scaleX: 1 }, { scaleX: 0.05, duration: 0.12, ease: "power1.in", immediateRender: false }, t);
      tl.fromTo("#mo_fdBIn", { scaleX: 0.05 }, { scaleX: 1, duration: 0.16, ease: "back.out(2)", immediateRender: false }, t + 0.12);
    }
    if (mode === "lungs") {
      st.fdbCur = "#mo_fdBLu";
      PF.S("#mo_fdB", { opacity: 1 }, t); PF.S("#mo_fdBLu", { opacity: 1 }, t); PF.S("#mo_fdBHt", { opacity: 0 }, t); PF.S("#mo_fdBBl", { opacity: 0 }, t);
      popIn("#mo_fdBIn", t, -8, 0);
      tl.fromTo(["#mo_fdBL1", "#mo_fdBL2"], { scale: 0.85, svgOrigin: "222 280" }, { scale: 1, svgOrigin: "222 280", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t + 0.1);
      R.dirty("fdbody", function (tt, d) { PF.O("#mo_fdB", 1, 0, tt, d ? 0.18 : 0.01);
        var q = tt + (d ? 0.2 : 0.02);
        PF.S(["#mo_fdBL1", "#mo_fdBL2"], { scaleX: 1, scaleY: 1 }, q); PF.S("#mo_fdBRb", { scaleX: 1 }, q);
        PF.S("#mo_fdBAr", { opacity: 0 }, q); PF.S("#mo_fdBBp", { opacity: 0 }, q); PF.S("#mo_fdBE1", { opacity: 1, x: 0 }, q); PF.S("#mo_fdBE2", { opacity: 0, x: 0 }, q);
        PF.S("#mo_fdBGl", { opacity: 0 }, q); PF.S("#mo_fdBLu", { opacity: 1 }, q); PF.S("#mo_fdBHt", { opacity: 0 }, q); PF.S("#mo_fdBBl", { opacity: 0 }, q);
        for (var k = 0; k < 12; k++) PF.S("#mo_fdBD" + k, { x: 0, y: 0 }, q); });
      return null;
    }
    if (mode === "squeeze" || mode === "squeeze2") {
      var two = mode === "squeeze2", a = two ? [0.8, 0.7] : [1, 1], b = two ? [0.62, 0.5] : [0.8, 0.7];
      tl.fromTo("#mo_fdBL1", { scaleX: a[0], scaleY: a[1], svgOrigin: "176 270" }, { scaleX: b[0], scaleY: b[1], svgOrigin: "176 270", duration: 0.4, ease: "back.out(1.6)", immediateRender: false }, t);
      tl.fromTo("#mo_fdBL2", { scaleX: a[0], scaleY: a[1], svgOrigin: "268 270" }, { scaleX: b[0], scaleY: b[1], svgOrigin: "268 270", duration: 0.4, ease: "back.out(1.6)", immediateRender: false }, t);
      tl.fromTo("#mo_fdBRb", { scaleX: two ? 0.93 : 1, svgOrigin: "222 260" }, { scaleX: two ? 0.86 : 0.93, svgOrigin: "222 260", duration: 0.4, ease: "power2.out", immediateRender: false }, t);
      PF.S("#mo_fdBAr", { opacity: 1 }, t);
      tl.fromTo("#mo_fdBAr", { scale: 1.3, svgOrigin: "222 270" }, { scale: 1, svgOrigin: "222 270", duration: 0.25, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.2, 1.03);
      return null;
    }
    if (mode === "heart") {
      swap("#mo_fdBHt");
      tl.fromTo("#mo_fdBHp", { scale: 1, svgOrigin: "80 90" }, { scale: 1.16, svgOrigin: "80 90", duration: 0.125, ease: "power2.out", yoyo: true, repeat: 3, immediateRender: false }, t + 0.2);
      tl.fromTo("#mo_fdBE1", { x: 0 }, { x: -70, duration: 0.5, ease: "none", repeat: 1, immediateRender: false }, t);
      return null;
    }
    if (mode === "slow") {
      PF.O("#mo_fdBE1", 1, 0, t, 0.2); PF.O("#mo_fdBE2", 0, 1, t, 0.2);
      var p2 = 2.0, n2 = Math.max(1, Math.round(Math.min(L, 4.0) / p2));
      tl.fromTo("#mo_fdBE2", { x: 0 }, { x: -280, duration: p2, ease: "none", repeat: n2 - 1, immediateRender: false }, t);
      for (i = 0; i < n2; i++) tl.fromTo("#mo_fdBHp", { scale: 1, svgOrigin: "80 90" }, { scale: 1.18, svgOrigin: "80 90", duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + 0.6 + i * p2);
      return null;
    }
    if (mode === "bpm") {
      PF.S("#mo_fdBBp", { opacity: 1 }, t);
      tl.fromTo("#mo_fdBBp", { scale: 1.8, svgOrigin: "222 370" }, { scale: 1, svgOrigin: "222 370", duration: 0.16, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.16, 1.035); shake(t + 0.16, 0.18, 7);
      return null;
    }
    if (mode === "blood") {
      swap("#mo_fdBBl");
      for (i = 0; i < 12; i++) tl.fromTo("#mo_fdBD" + i, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, transformOrigin: "50% 50%", duration: 0.2, ease: "back.out(2)", immediateRender: false }, t + 0.15 + i * 0.02);
      return null;
    }
    if (mode === "shift") {
      for (i = 0; i < 12; i++) { var e = document.getElementById("mo_fdBD" + i);
        tl.fromTo("#mo_fdBD" + i, { x: 0, y: 0 }, { x: +e.getAttribute("data-tx"), y: +e.getAttribute("data-ty"), duration: 0.7, ease: "power2.inOut", immediateRender: false }, t + (i % 3) * 0.06); }
      return null;
    }
    if (mode === "glow") {
      tl.fromTo("#mo_fdBGl", { opacity: 0 }, { opacity: 0.75, duration: 0.18, ease: "power2.out", immediateRender: false }, t);
      tl.fromTo("#mo_fdBGl", { opacity: 0.75 }, { opacity: 0.35, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 0.2);
      PF.punch(t + 0.05, 1.03);
      return null;
    }
    return null;
  };

  // ================= STITKY (UI)
  function tagBuild() {
    if (st.fdt) return;
    var u = UI(), h = "";
    h += '<div class="mo" id="mo_fdN" style="top:708px"><div id="mo_fdNIn" class="mo-paper" style="padding:12px 34px 8px;font-size:50px;letter-spacing:1px;border-left:14px solid ' + BLUE + '">HERBERT NITSCH</div></div>';
    h += '<div class="mo" id="mo_fdX" style="top:986px"><div id="mo_fdXIn" class="mo-paper" style="padding:10px 26px 6px;font-size:38px;color:' + BLUE + '">ABOUT 22× THE PRESSURE</div></div>';
    h += '<div class="mo" id="mo_fdGu" style="top:986px"><div id="mo_fdGuIn" class="mo-paper" style="padding:10px 26px 6px;font-size:36px;color:#5b6670">253 M (GUINNESS)</div></div>';
    h += '<div id="mo_fdMd" style="position:absolute;left:420px;top:1080px;width:440px;opacity:0"><div id="mo_fdMdIn" style="position:relative;width:440px;text-align:center">' +
      '<svg viewBox="0 0 440 190" style="position:static;display:block;width:440px;height:190px;overflow:visible">' +
      '<path d="M176 0 L214 96 L244 84 L206 0 Z" fill="' + BLUE + '" stroke="#ffffff" stroke-width="4"/><path d="M264 0 L226 96 L196 84 L234 0 Z" fill="' + RED + '" stroke="#ffffff" stroke-width="4"/>' +
      '<circle cx="220" cy="124" r="64" fill="#f6c343" stroke="#c9932a" stroke-width="9"/><circle cx="220" cy="124" r="46" fill="none" stroke="#fff1b8" stroke-width="5"/>' +
      '<path d="M220 92 L229 114 L253 115 L234 130 L241 154 L220 140 L199 154 L206 130 L187 115 L211 114 Z" fill="#fff1b8" stroke="#c9932a" stroke-width="3"/></svg>' +
      '<div class="mo-paper" style="display:inline-block;margin-top:8px;padding:10px 24px 6px;font-size:38px;line-height:1.1">AIDA WORLD RECORD<br><span style="color:' + RED + ';font-size:46px">2007</span></div></div></div>';
    h += '<div id="mo_fdWn" style="position:absolute;left:400px;top:1060px;width:470px;opacity:0"><div id="mo_fdWnIn" style="position:relative;width:470px;text-align:center">' +
      '<svg viewBox="0 0 470 200" style="position:static;display:block;width:470px;height:200px;overflow:visible">' +
      '<path d="M235 14 L340 190 H130 Z" fill="' + RED + '" stroke="#ffffff" stroke-width="10" stroke-linejoin="round"/><rect x="225" y="70" width="20" height="70" rx="8" fill="#ffffff"/><circle cx="235" cy="164" r="12" fill="#ffffff"/>' +
      '<g fill="none" stroke="#ffffff" stroke-width="5">' + [[96, 150, 16], [70, 100, 11], [110, 60, 9], [374, 150, 16], [400, 96, 12], [356, 56, 9]].map(function (q, k) { return '<circle id="mo_fdWb' + k + '" cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '"/>'; }).join("") + '</g></svg>' +
      '<div style="display:inline-block;margin-top:10px;padding:12px 26px 8px;border-radius:14px;background:' + RED + ';color:#ffffff;font-family:Pop;font-weight:600;font-size:40px;line-height:1.1;box-shadow:0 8px 0 rgba(0,0,0,.3)">DECOMPRESSION<br>SICKNESS</div></div></div>';
    h += '<div id="mo_fdAl" style="position:absolute;left:520px;top:1010px;width:360px;opacity:0"><div id="mo_fdAlIn" class="mo-paper" style="width:360px;padding:16px 10px 10px;font-size:52px;line-height:1.1;border:7px solid ' + RED + '">NEVER<br><span style="color:' + RED + '">DIVE ALONE</span></div></div>';
    u.insertAdjacentHTML("beforeend", h);
    st.fdt = 1;
  }
  M.fdtag = function (t, mode, t1, o) {
    o = o || {}; tagBuild(); var L = left(t, t1), i;
    function on(id, key) { PF.S("#" + id, { opacity: 1 }, t); R.dirty(key, function (tt, d) { PF.O("#" + id, 1, 0, tt, d ? 0.15 : 0.01); }); }
    if (mode === "name") {
      on("mo_fdN", "fd_name");
      tl.fromTo("#mo_fdNIn", { x: -900, rotation: -4 }, { x: 0, rotation: -1.5, duration: 0.35, ease: "back.out(1.4)", immediateRender: false }, t);
      return null;
    }
    if (mode === "medal") {
      on("mo_fdMd", "fd_medal");
      tl.fromTo("#mo_fdMdIn", { scale: 2.2, rotation: -14 }, { scale: 1, rotation: -3, duration: 0.16, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.16, 1.04); shake(t + 0.16, 0.2, 9);
      tl.fromTo("#mo_fdMdIn", { rotation: -3 }, { rotation: 3, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t + 0.3);
      return null;
    }
    if (mode === "x22") {
      on("mo_fdX", "fd_x22");
      popIn("#mo_fdXIn", t, -8, -1);
      return null;
    }
    if (mode === "guin") {
      on("mo_fdGu", "fd_guin");
      popIn("#mo_fdGuIn", t, 6, 1);
      return null;
    }
    if (mode === "warn") {
      on("mo_fdWn", "fd_warn");
      tl.fromTo("#mo_fdWnIn", { scale: 0.3, rotation: 10 }, { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, t);
      var nb = Math.max(1, Math.round((Math.min(L, 2.0) - 0.2) / 0.7));
      for (i = 0; i < 6; i++) tl.fromTo("#mo_fdWb" + i, { y: 20, opacity: 1 }, { y: -60, opacity: 0, duration: 0.7, ease: "none", repeat: nb - 1, immediateRender: false }, t + 0.1 + i * 0.1);
      tl.fromTo("#mo_fdWnIn", { x: 0 }, { x: 8, duration: 0.05, ease: "none", yoyo: true, repeat: 5, immediateRender: false }, t + 0.3);
      PF.VIG(t + 0.05, 0.7); PF.punch(t + 0.05, 1.04);
      return null;
    }
    if (mode === "alone") {
      on("mo_fdAl", "fd_alone");
      tl.fromTo("#mo_fdAlIn", { scale: 2, rotation: 12 }, { scale: 1, rotation: 3, duration: 0.16, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.16, 1.04); shake(t + 0.16, 0.2, 8);
      return null;
    }
    return null;
  };
})();
