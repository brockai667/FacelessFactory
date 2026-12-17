// pack_jelly.js - momenty pre video 044 Stung By A Jellyfish (more po lytka, velka medúza, ziahadlove bunky, horuca voda)
// jsea   "" = more od snimku 0 (obloha, more, hrdina po lytka vo vode, velka medúza vpravo pulzuje); bez dirty
//        "pulse" = meduza sa zhupne k hrdinovi; "sting" = chapadlo svihne po pravej nohe: zablesk, pluzgiere + kusy chapadiel na nohe (jwelt)
//        "away" = meduza odplava doprava (jaway); "tropic" = tropy: palmy, teple nebo, tyrkysove more (jtrop)
//        "box" = stvorhranna meduza priplava zprava so stitkom (jbox); "warn" = cerveny ramec pulzuje, sok (jwarn, face)
//        "heal" = para zo lytka, pluzgiere zmiznu
// jlab   velky vyrez (lupa) na kozu: "" = koza + chapadlo; "cells" = ziahadla; "loaded" = ziaria + LOADED;
//        "lab" = misa v laboratoriu; "pee" = zlta kvapka; "fire" = lava polovica vystreli; "fresh" = kohutik, modra kvapka;
//        "same" = prava polovica vystreli; "off" = prec (jlab)
// jpain  karta PAIN: ICE vs HOT WATER; "drop" = horuca voda klesne nizko (jpain)
// jcare  "pour" = pohar morskej vody na lytko; "lift" = rukavica odlepi chapadla; "tub" = vedro horucej vody s parou (jtub);
//        "therm" = teplomer vo vedre so stitkom 113°F (jtub); "toilet" = zachod, karta PEE spadne dnu (jtoil)
// jcard  karta vlavo dole: "tap" FRESH WATER + X, "hand" BARE FINGERS + X, "clock" 20 MIN, "phone" CALL FOR HELP (jc_<typ>)
// jface  vyraz tvare bez pohybu kamery (face)
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake, uid = H.uid;
  var INK = "#2b2320", RED = "#d9483b", GREEN = "#3fa35b", PAPER = "#fbf5ea", SKIN = "#7f5033";
  var HOR = 560, FW = 1418;                 // horizont, hladina pred postavou
  var JX = 870, JY = 1000;                  // stred zvona meduzy
  function TOT() { return PF.VO.total || 30; }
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
  function faceSet(t, name) { R.setFace(t, name); R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function palm(x, y, k, flip) {
    var f = flip ? -1 : 1, s = "";
    s += '<path d="M' + x + ' ' + y + ' C ' + (x + f * 20 * k) + ' ' + (y - 220 * k) + ' ' + (x - f * 10 * k) + ' ' + (y - 420 * k) + ' ' + (x + f * 50 * k) + ' ' + (y - 600 * k) + '" fill="none" stroke="#8a5a3c" stroke-width="' + (34 * k) + '" stroke-linecap="round"/>';
    var cx = x + f * 50 * k, cy = y - 600 * k;
    [[-230, 40], [-170, -60], [-40, -120], [120, -80], [210, 30], [90, 120]].forEach(function (q) {
      s += '<path d="M' + cx + ' ' + cy + ' Q' + (cx + f * q[0] * 0.5 * k) + ' ' + (cy + (q[1] * 0.4 - 70) * k) + ' ' + (cx + f * q[0] * k) + ' ' + (cy + q[1] * k) + '" fill="none" stroke="#2f8f4e" stroke-width="' + (40 * k) + '" stroke-linecap="round"/>'; });
    s += '<circle cx="' + (cx - 14 * k) + '" cy="' + (cy + 18 * k) + '" r="' + (18 * k) + '" fill="#6b4a2a"/><circle cx="' + (cx + 16 * k) + '" cy="' + (cy + 22 * k) + '" r="' + (18 * k) + '" fill="#6b4a2a"/>';
    return s;
  }

  // ================= MORE + MEDUZA (od snimku 0)
  function jelly() {
    var m = "", i;
    // chapadla (tenke, dlhe)
    m += '<g id="mo_jellyyT"><g fill="none" stroke-linecap="round">';
    for (i = 0; i < 9; i++) { var x = JX - 130 + i * 32, L = 300 + (i % 3) * 60;
      m += '<path d="M' + x + ' ' + (JY + 40) + ' C ' + (x - 20) + ' ' + (JY + 40 + L * 0.35) + ' ' + (x + 24) + ' ' + (JY + 40 + L * 0.7) + ' ' + (x - 6) + ' ' + (JY + 40 + L) + '" stroke="#f3b6e6" stroke-width="7" opacity="0.85"/>'; }
    m += '</g></g>';
    // ustne ramena (vlnite stuhy)
    m += '<g id="mo_jellyyO">';
    [[-46, 360], [0, 400], [46, 340]].forEach(function (q) { var x = JX + q[0];
      m += '<path d="M' + (x - 16) + ' ' + (JY + 30) + ' C ' + (x - 50) + ' ' + (JY + 130) + ' ' + (x + 30) + ' ' + (JY + 220) + ' ' + (x - 20) + ' ' + (JY + q[1]) + ' L ' + (x + 10) + ' ' + (JY + q[1] - 10) + ' C ' + (x + 50) + ' ' + (JY + 220) + ' ' + (x - 20) + ' ' + (JY + 130) + ' ' + (x + 16) + ' ' + (JY + 30) + ' Z" fill="#e58fd4" stroke="#c766b4" stroke-width="5" opacity="0.92"/>'; });
    m += '</g>';
    // zvon
    var B = "M" + (JX - 160) + " " + (JY + 40) + " C " + (JX - 160) + " " + (JY - 150) + " " + (JX + 160) + " " + (JY - 150) + " " + (JX + 160) + " " + (JY + 40);
    for (i = 0; i < 8; i++) { var x1 = JX + 160 - i * 40; B += " Q " + (x1 - 20) + " " + (JY + 68) + " " + (x1 - 40) + " " + (JY + 40); }
    B += " Z";
    m += '<g id="mo_jellyyS"><path d="' + B + '" fill="url(#mo_jellyyBellG)" stroke="#ffffff" stroke-width="8" stroke-linejoin="round"/>' +
      [-60, -20, 20, 60].map(function (dx) { return '<path d="M' + (JX + dx - 18) + ' ' + (JY - 10) + ' a18 18 0 1 1 36 0" fill="none" stroke="#b24fa0" stroke-width="10" stroke-linecap="round" opacity="0.8"/>'; }).join("") +
      '<path d="M' + (JX - 100) + ' ' + (JY - 60) + ' Q ' + (JX - 70) + ' ' + (JY - 105) + ' ' + (JX - 10) + ' ' + (JY - 112) + '" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.6"/></g>';
    return '<g id="mo_jellyyJ"><g id="mo_jellyyJb"><g id="mo_jellyyJl">' + m + '</g></g></g>';
  }
  function boxJelly() {
    var x = 850, y = 930, m = "", i;
    m += '<g fill="none" stroke="#bfe6f3" stroke-width="5" stroke-linecap="round" opacity="0.9">';
    [[-100, 0], [-40, 12], [40, 12], [100, 0]].forEach(function (c, k) {
      for (i = 0; i < 4; i++) { var bx = x + c[0] + (i - 1.5) * 9, L = 330 + i * 30;
        m += '<path d="M' + bx + ' ' + (y + 110 + c[1]) + ' C ' + (bx - 20) + ' ' + (y + 110 + L * 0.4) + ' ' + (bx + 22) + ' ' + (y + 110 + L * 0.7) + ' ' + (bx - 4) + ' ' + (y + 110 + L) + '"/>'; } });
    m += '</g>';
    m += '<path d="M' + (x - 120) + ' ' + (y + 112) + ' L' + (x - 108) + ' ' + (y - 70) + ' Q' + (x - 104) + ' ' + (y - 110) + ' ' + (x - 60) + ' ' + (y - 112) + ' L' + (x + 60) + ' ' + (y - 112) + ' Q' + (x + 104) + ' ' + (y - 110) + ' ' + (x + 108) + ' ' + (y - 70) + ' L' + (x + 120) + ' ' + (y + 112) + ' Z" fill="#86cfe8" fill-opacity="0.88" stroke="#ffffff" stroke-width="8" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 40) + ' ' + (y - 108) + ' L' + (x - 44) + ' ' + (y + 108) + ' M' + (x + 40) + ' ' + (y - 108) + ' L' + (x + 44) + ' ' + (y + 108) + '" stroke="#e8f8fd" stroke-width="6" opacity="0.8"/>' +
      '<path d="M' + (x - 80) + ' ' + (y - 70) + ' Q' + (x - 70) + ' ' + (y - 96) + ' ' + (x - 30) + ' ' + (y - 98) + '" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.7"/>';
    // stitok
    m += '<g transform="translate(' + (x - 60) + ' ' + (y + 270) + ') rotate(-4)"><rect x="-190" y="-44" width="380" height="80" rx="14" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="7"/>' +
      '<text x="0" y="16" style="font-family:Pop;font-weight:600;font-size:46px;text-anchor:middle;fill:' + RED + '">BOX JELLYFISH</text></g>';
    return '<g id="mo_jellyyX" opacity="0"><g id="mo_jellyyXb">' + m + '</g></g>';
  }
  function build() {
    if (st.jy) return st.jy;
    var Hh = C().hero, p = Hh.p, m = "", i;
    UI();
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_jellyySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f5"/><stop offset="1" stop-color="#e4f6fc"/></linearGradient>' +
      '<linearGradient id="mo_jellyySea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb3df"/><stop offset="0.5" stop-color="#2a8cc4"/><stop offset="1" stop-color="#1c6aa3"/></linearGradient>' +
      '<linearGradient id="mo_jellyyWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb470"/><stop offset="1" stop-color="#ffe6a8"/></linearGradient>' +
      '<radialGradient id="mo_jellyyBellG" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stop-color="#ffd3f2"/><stop offset="0.6" stop-color="#ef9bdc"/><stop offset="1" stop-color="#d873c4"/></radialGradient>');
    m += '<rect x="-600" y="-700" width="2280" height="' + (HOR + 710) + '" fill="url(#mo_jellyySky)"/>';
    m += '<g id="mo_jellyyWarmS" opacity="0"><rect x="-600" y="-700" width="2280" height="' + (HOR + 710) + '" fill="url(#mo_jellyyWarm)"/></g>';
    m += '<circle cx="190" cy="250" r="140" fill="url(#gSun)" opacity="0.9"/><g filter="url(#cut)"><circle cx="190" cy="250" r="66" fill="#ffe07a"/></g>';
    m += '<g id="mo_jellyyCl" fill="#ffffff" opacity="0.95"><path d="M560 210 c-20 -40 30 -60 60 -40 c20 -40 90 -30 90 10 c40 0 50 40 20 50 h-160 c-30 0 -30 -20 -10 -20 z"/>' +
      '<path d="M900 380 c-16 -32 24 -48 48 -32 c16 -32 72 -24 72 8 c32 0 40 32 16 40 h-128 c-24 0 -24 -16 -8 -16 z"/></g>';
    // vzdialeny mys s majakom vpravo
    m += '<g filter="url(#cut)"><path d="M700 ' + (HOR + 4) + ' C 760 ' + (HOR - 50) + ' 860 ' + (HOR - 70) + ' 960 ' + (HOR - 60) + ' C 1040 ' + (HOR - 55) + ' 1120 ' + (HOR - 30) + ' 1200 ' + (HOR + 4) + ' Z" fill="#8bb07a" stroke="#ffffff" stroke-width="5"/>' +
      '<rect x="930" y="' + (HOR - 150) + '" width="34" height="96" fill="#ffffff" stroke="#d9483b" stroke-width="4"/><rect x="930" y="' + (HOR - 120) + '" width="34" height="22" fill="#d9483b"/><path d="M924 ' + (HOR - 150) + ' L947 ' + (HOR - 178) + ' L970 ' + (HOR - 150) + ' Z" fill="#d9483b"/></g>';
    m += '<rect x="-600" y="' + HOR + '" width="2280" height="2600" fill="url(#mo_jellyySea)"/>';
    m += '<g id="mo_jellyyTq" opacity="0"><rect x="-600" y="' + HOR + '" width="2280" height="2600" fill="#2fd6c6" opacity="0.45"/></g>';
    for (i = 0; i < 6; i++) { var y = HOR + 30 + i * i * 26 + i * 44, s = 30 + i * 14, a = 5 + i * 3;
      m += '<g opacity="' + (0.35 + i * 0.08).toFixed(2) + '"><g id="mo_jellyyW' + i + '"><path d="' + wave(y, a, s, -600, 1800) + '" fill="none" stroke="#e6f6ff" stroke-width="' + (3 + i * 1.6).toFixed(1) + '" stroke-linecap="round"/></g></g>'; }
    // tropy: ostrovcek na horizonte + palmy po bokoch (vstavaju zdola)
    m += '<g id="mo_jellyyTr" opacity="0"><g filter="url(#cut)"><path d="M120 ' + (HOR + 4) + ' Q 260 ' + (HOR - 40) + ' 400 ' + (HOR + 4) + ' Z" fill="#f2d59c" stroke="#ffffff" stroke-width="5"/>' + palm(250, HOR - 10, 0.25) + palm(300, HOR - 6, 0.2, true) + '</g></g>';
    m += '<g id="mo_jellyyPL"><g filter="url(#cut)">' + palm(10, 1560, 1.15) + '</g></g><g id="mo_jellyyPR"><g filter="url(#cut)">' + palm(1080, 1560, 1.05, true) + '</g></g>';
    m += jelly() + boxJelly();
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_jellyyBack">' + m + '</g>');
    // popredie: svih chapadla, iskra, voda pred nohami, vedro
    var f = '<path id="mo_jellyyLash" d="M800 1045 C 800 1180 790 1300 806 1420" fill="none" stroke="#f3a8e0" stroke-width="16" stroke-linecap="round" opacity="0"/>' +
      '<g id="mo_jellyyZap" opacity="0"><g id="mo_jellyyZapIn"><path d="M595 1290 L612 1340 L665 1322 L628 1362 L672 1398 L618 1392 L606 1444 L588 1396 L536 1410 L570 1370 L530 1334 L582 1342 Z" fill="#ffe066" stroke="' + RED + '" stroke-width="7" stroke-linejoin="round"/></g></g>' +
      '<g id="mo_jellyyFw"><g id="mo_jellyyFws"><path d="' + wave(FW, 12, 56, -600, 1800) + ' V 2600 H -600 Z" fill="#3a9ad8" fill-opacity="0.62"/>' +
      '<path d="' + wave(FW, 12, 56, -600, 1800) + '" fill="none" stroke="#e8f7ff" stroke-width="9" stroke-linecap="round"/></g></g>' +
      '<g id="mo_jellyyTub" opacity="0"><g filter="url(#cut)"><path d="M352 1372 Q 546 1416 740 1372 L 714 1502 L 378 1502 Z" fill="#9aa8b3" stroke="#6f7c86" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M366 1440 Q 546 1474 726 1440" fill="none" stroke="#6f7c86" stroke-width="8"/>' +
      '<path d="M352 1372 Q 546 1416 740 1372" fill="none" stroke="#d6dde2" stroke-width="16" stroke-linecap="round"/></g>' +
      '<g fill="none" stroke="#ffffff" stroke-width="6">' + [494, 586].map(function (x, k) { return '<g id="mo_jellyyRp' + k + '" opacity="0"><ellipse cx="' + x + '" cy="1384" rx="44" ry="10"/></g>'; }).join("") + '</g>' +
      '<g fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round">' + [420, 546, 672].map(function (x, k) { return '<g id="mo_jellyySt' + k + '" opacity="0"><path d="M' + x + ' 1350 q-24 -44 0 -88 q24 -44 0 -88"/></g>'; }).join("") + '</g></g>' +
      '<g id="mo_jellyyFx"></g>';
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_jellyyFront">' + f + '</g>');
    // zadna cast vane (za nohami): hladina horucej vody + teplomer
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_jellyyTubB" opacity="0"><g filter="url(#cut)">' +
      '<ellipse cx="546" cy="1372" rx="194" ry="38" fill="#c3ccd2" stroke="#6f7c86" stroke-width="7"/>' +
      '<ellipse cx="546" cy="1376" rx="176" ry="30" fill="#f49b6c"/><path d="M420 1368 q30 -10 60 0 q30 10 60 0 M600 1380 q30 -10 60 0" fill="none" stroke="#ffd2b5" stroke-width="6" stroke-linecap="round"/></g></g><g id="mo_jellyyFxB"></g>');
    // na pravej nohe (v skupine nohy): pluzgiere a kusy chapadiel
    document.getElementById(p + "legR").insertAdjacentHTML("beforeend",
      '<g id="mo_jellyyWelt" opacity="0" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M552 1338 l12 10 l12 -10 l12 10 l12 -10 l12 10 M548 1366 l12 10 l12 -10 l12 10 l12 -10 l12 10 M552 1394 l12 9 l12 -9 l12 9 l12 -9 l12 9" stroke="#ffd9d0" stroke-width="13"/>' +
      '<path d="M552 1338 l12 10 l12 -10 l12 10 l12 -10 l12 10 M548 1366 l12 10 l12 -10 l12 10 l12 -10 l12 10 M552 1394 l12 9 l12 -9 l12 9 l12 -9 l12 9" stroke="#e0303f" stroke-width="7"/></g>' +
      '<g id="mo_jellyyStr" opacity="0"><g id="mo_jellyyStrM" fill="none" stroke-linecap="round">' +
      '<path d="M540 1344 C 570 1360 600 1330 640 1352 C 660 1364 668 1392 660 1418" stroke="#f6c7ee" stroke-width="11" opacity="0.92"/>' +
      '<path d="M546 1384 C 576 1396 604 1372 636 1390" stroke="#f6c7ee" stroke-width="9" opacity="0.92"/></g></g>');
    loopTo("#mo_jellyyCl", { x: -40 }, { x: 40 }, 30);
    for (i = 0; i < 6; i++) loopTo("#mo_jellyyW" + i, { x: 0 }, { x: (i % 2 ? 2 : -2) * (30 + i * 14) }, 3.2 - i * 0.25);
    loopTo("#mo_jellyyFws", { x: 0 }, { x: -112 }, 1.7);
    yoyo("#mo_jellyyFw", { y: -6 }, { y: 6 }, 2.4);
    yoyo("#mo_jellyyJb", { y: -14 }, { y: 14 }, 3.0);
    yoyo("#mo_jellyyS", { scaleY: 1, scaleX: 1, svgOrigin: JX + " " + (JY + 40) }, { scaleY: 0.86, scaleX: 1.07, svgOrigin: JX + " " + (JY + 40) }, 1.5);
    yoyo("#mo_jellyyT", { skewX: -4, svgOrigin: JX + " " + (JY + 40) }, { skewX: 5, svgOrigin: JX + " " + (JY + 40) }, 2.2);
    yoyo("#mo_jellyyO", { skewX: 3, svgOrigin: JX + " " + (JY + 40) }, { skewX: -4, svgOrigin: JX + " " + (JY + 40) }, 1.9);
    yoyo("#mo_jellyyXb", { y: -12 }, { y: 12 }, 2.6);
    PF.P("mo_jellyyJ", JX, JY, {});
    PF.P("mo_jellyyX", 850, 930, { tx: 640 });
    PF.P("mo_jellyyPL", 10, 1560, { ty: 900 });
    PF.P("mo_jellyyPR", 1080, 1560, { ty: 900 });
    PF.P("mo_jellyyTub", 546, 1480, { ty: 300 });
    PF.P("mo_jellyyTubB", 546, 1480, { ty: 300 });
    Hh.shadow(false, 0);
    st.jy = { welt: false, str: false };
    return st.jy;
  }

  M.jsea = function (t, mode, t1, o) {
    o = o || {}; var S = build(), Hh = C().hero, p = Hh.p, a0 = C().arms0, end = (t1 || t + 3);
    if (mode === "pulse") {
      tl.fromTo("#mo_jellyyJl", { x: 0, y: 0 }, { x: -60, y: -30, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      PF.punch(t + 0.1, 1.03);
      return null;
    }
    if (mode === "sting") {
      tl.fromTo("#mo_jellyyLash", { opacity: 1, attr: { d: "M800 1045 C 800 1180 790 1300 806 1420" } }, { opacity: 1, attr: { d: "M800 1045 C 760 1240 690 1390 596 1358" }, duration: 0.14, ease: "power3.in", immediateRender: false }, t - 0.12);
      tl.fromTo("#mo_jellyyLash", { attr: { d: "M800 1045 C 760 1240 690 1390 596 1358" } }, { attr: { d: "M800 1045 C 800 1180 790 1300 806 1420" }, duration: 0.4, ease: "power2.inOut", immediateRender: false }, t + 0.2);
      PF.O("#mo_jellyyLash", 1, 0, t + 0.5, 0.12);
      PF.O("#mo_jellyyZap", 0, 1, t + 0.02, 0.03);
      tl.fromTo("#mo_jellyyZapIn", { scale: 0.3, svgOrigin: "600 1365" }, { scale: 1.35, duration: 0.3, ease: "power2.out", immediateRender: false }, t + 0.02);
      PF.O("#mo_jellyyZap", 1, 0, t + 0.3, 0.15);
      flash(t + 0.02, 0.75); PF.VIG(t + 0.04, 0.8); PF.punch(t + 0.04, 1.05); shake(t + 0.04, 0.4, 13);
      PF.O("#mo_jellyyWelt", 0, 1, t + 0.06, 0.1); PF.O("#mo_jellyyStr", 0, 1, t + 0.06, 0.06);
      S.welt = true; S.str = true;
      PF.XY(p + "float", { ty: -55 }, t + 0.03, 0.16, "power2.out", 1);
      PF.XY(p + "legR", { r: -22 }, t + 0.03, 0.18, "sine.inOut", 1);
      Hh.arm("L", 75, t + 0.03, 0.12); Hh.arm("R", -75, t + 0.03, 0.12);
      Hh.arm("L", a0[0], t + 0.75, 0.3); Hh.arm("R", a0[1], t + 0.75, 0.3);
      faceSet(t + 0.04, "pain");
      R.dirty("jwelt", function (tt, d) {
        if (S.welt) PF.O("#mo_jellyyWelt", 1, 0, tt, d ? 0.4 : 0.01);
        if (S.str) PF.O("#mo_jellyyStr", 1, 0, tt, d ? 0.2 : 0.01);
        PF.S("#mo_jellyyStrM", { x: 0, y: 0 }, tt + (d ? 0.45 : 0.02)); S.welt = false; S.str = false; });
      return null;
    }
    if (mode === "away") {
      PF.X("mo_jellyyJ", { tx: 560, ty: -40 }, t, Math.min(1.1, end - t - 0.15), "power2.in");
      R.dirty("jaway", function (tt, d) { PF.X("mo_jellyyJ", { tx: 0, ty: 0 }, tt, d ? 0.45 : 0, "power2.out"); });
      return null;
    }
    if (mode === "tropic") {
      PF.O("#mo_jellyyWarmS", 0, 1, t, 0.5); PF.O("#mo_jellyyTq", 0, 1, t, 0.5); PF.O("#mo_jellyyTr", 0, 1, t + 0.1, 0.3);
      PF.X("mo_jellyyPL", { ty: 0 }, t, 0.5, "back.out(1.3)"); PF.X("mo_jellyyPR", { ty: 0 }, t + 0.12, 0.5, "back.out(1.3)");
      R.dirty("jtrop", function (tt, d) { var q = d ? 0.3 : 0.01;
        PF.O("#mo_jellyyWarmS", 1, 0, tt, q); PF.O("#mo_jellyyTq", 1, 0, tt, q); PF.O("#mo_jellyyTr", 1, 0, tt, q);
        PF.X("mo_jellyyPL", { ty: 900 }, tt, d ? 0.35 : 0, "power2.in"); PF.X("mo_jellyyPR", { ty: 900 }, tt, d ? 0.35 : 0, "power2.in"); });
      return null;
    }
    if (mode === "box") {
      PF.O("#mo_jellyyX", 0, 1, t, 0.15);
      PF.X("mo_jellyyX", { tx: 0 }, t, 0.9, "power2.out");
      R.dirty("jbox", function (tt, d) { PF.O("#mo_jellyyX", 1, 0, tt, d ? 0.25 : 0.01); PF.X("mo_jellyyX", { tx: 640 }, tt + (d ? 0.27 : 0.02), 0); });
      return null;
    }
    if (mode === "warn") {
      var u = UI();
      if (!document.getElementById("mo_jellyyRf")) u.insertAdjacentHTML("beforeend", '<div id="mo_jellyyRf" style="position:absolute;left:0;top:0;width:1080px;height:1920px;box-sizing:border-box;border:34px solid ' + RED + ';opacity:0"></div>');
      tl.fromTo("#mo_jellyyRf", { opacity: 1 }, { opacity: 0.35, duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t);
      PF.VIG(t, 0.8); PF.punch(t, 1.04); shake(t, 0.3, 9); PF.punch(t + 0.45, 1.03);
      faceSet(t, "shocked");
      R.dirty("jwarn", function (tt, d) { PF.O("#mo_jellyyRf", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "heal") {
      var g = document.getElementById("mo_jellyyFx"), id = uid("mo_jellyyHl"), h = "";
      [560, 590, 620].forEach(function (x, k) { h += '<g id="' + id + 's' + k + '" opacity="0"><path d="M' + x + ' 1400 q-18 -34 0 -68 q18 -34 0 -68" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/></g>'; });
      h += '<g id="' + id + 'k" opacity="0" fill="#fff6a8" stroke="#f2b632" stroke-width="4">' + [[520, 1300], [660, 1330], [640, 1240]].map(function (q) { return '<path d="M' + q[0] + ' ' + (q[1] - 22) + ' L' + (q[0] + 6) + ' ' + (q[1] - 6) + ' L' + (q[0] + 22) + ' ' + q[1] + ' L' + (q[0] + 6) + ' ' + (q[1] + 6) + ' L' + q[0] + ' ' + (q[1] + 22) + ' L' + (q[0] - 6) + ' ' + (q[1] + 6) + ' L' + (q[0] - 22) + ' ' + q[1] + ' L' + (q[0] - 6) + ' ' + (q[1] - 6) + ' Z"/>'; }).join("") + '</g>';
      g.insertAdjacentHTML("beforeend", '<g id="' + id + '">' + h + '</g>');
      var hd = Math.max(0.5, Math.min(1.0, end - t - 0.2));
      [0, 1, 2].forEach(function (k) { tl.fromTo("#" + id + "s" + k, { opacity: 0.95, y: 0 }, { opacity: 0, y: -90, duration: hd, ease: "power1.out", immediateRender: false }, t + k * 0.1); });
      PF.O("#" + id + "k", 0, 1, t + 0.1, 0.08); PF.O("#" + id + "k", 1, 0, t + 0.1 + hd * 0.7, 0.2);
      R.clean("jwelt", t + 0.1, 0.4);
      return null;
    }
    return null;                            // "" = postavit od snimku 0
  };

  M.jface = function (t, name, t1, o) { faceSet(t, name || "worried"); return null; };

  // ================= LUPA: koza -> laboratorna misa, ziahadlove bunky
  var P0 = [30, 450], P1 = [300, 540], P2 = [560, 150], P3 = [870, 230];
  function bz(u) { var v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
    var x = a * P0[0] + b * P1[0] + c * P2[0] + d * P3[0], y = a * P0[1] + b * P1[1] + c * P2[1] + d * P3[1];
    var dx = 3 * v * v * (P1[0] - P0[0]) + 6 * v * u * (P2[0] - P1[0]) + 3 * u * u * (P3[0] - P2[0]);
    var dy = 3 * v * v * (P1[1] - P0[1]) + 6 * v * u * (P2[1] - P1[1]) + 3 * u * u * (P3[1] - P2[1]);
    var L = Math.sqrt(dx * dx + dy * dy); return { x: x, y: y, nx: -dy / L, ny: dx / L }; }
  var NC = 10;
  function labBuild() {
    if (st.jl) return st.jl;
    var u = UI(), s = "", i, caps = "", rs = PF.rnd(44), pores = "";
    for (i = 0; i < 60; i++) pores += '<circle cx="' + (rs() * 900).toFixed(0) + '" cy="' + (rs() * 620).toFixed(0) + '" r="' + (2 + rs() * 4).toFixed(1) + '" fill="#6e442b" opacity="0.55"/>';
    for (i = 0; i < 26; i++) { var hx = rs() * 900, hy = rs() * 620; pores += '<path d="M' + hx.toFixed(0) + ' ' + hy.toFixed(0) + ' q8 -14 4 -30" fill="none" stroke="#3b2416" stroke-width="3" stroke-linecap="round" opacity="0.7"/>'; }
    for (i = 0; i < 5; i++) pores += '<path d="M-20 ' + (60 + i * 130) + ' q450 ' + (i % 2 ? 30 : -30) + ' 940 0" fill="none" stroke="#8a5a3c" stroke-width="5" opacity="0.5"/>';
    for (i = 0; i < NC; i++) {
      var q = bz(0.07 + i * 0.095), sg = i % 2 ? 1 : -1, dx = q.nx * sg, dy = q.ny * sg, x = q.x + dx * 26, y = q.y + dy * 26;
      var ang = Math.atan2(dx, -dy) * 180 / Math.PI;
      caps += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')"><g id="mo_jellylC' + i + '" opacity="0">' +
        '<circle id="mo_jellylG' + i + '" cx="0" cy="0" r="56" fill="#ffe066" opacity="0"/>' +
        '<path id="mo_jellylF' + i + '" d="M0 -40 L7 -80 L-7 -118 L7 -156 L0 -200 M-16 -178 L0 -200 L16 -178" fill="none" stroke="' + RED + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<ellipse cx="0" cy="0" rx="25" ry="40" fill="#fbfdff" stroke="#4f8fb5" stroke-width="5"/>' +
        '<path id="mo_jellylK' + i + '" d="M0 28 L-13 20 L13 12 L-13 4 L13 -4 L-13 -12 L13 -20 L0 -28" fill="none" stroke="#4f8fb5" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M0 -40 L5 -60" stroke="#4f8fb5" stroke-width="4" stroke-linecap="round"/></g></g>';
    }
    s += '<defs><clipPath id="mo_jellylClip"><rect x="0" y="0" width="900" height="620" rx="22"/></clipPath>' +
      '<clipPath id="mo_jellylDc"><ellipse cx="450" cy="340" rx="400" ry="250"/></clipPath></defs><g clip-path="url(#mo_jellylClip)">';
    s += '<g id="mo_jellylSk"><rect x="0" y="0" width="900" height="620" fill="#a46d4b"/><ellipse cx="300" cy="160" rx="380" ry="140" fill="#b47c58" opacity="0.6"/>' + pores +
      [[170, 230, -20], [470, 525, 15], [770, 380, -35]].map(function (b, k) { return '<g transform="translate(' + b[0] + ' ' + b[1] + ') rotate(' + b[2] + ')"><g id="mo_jellylB' + k + '" opacity="0">' +
        '<path d="M-60 0 C -30 -30 0 30 30 0 C 45 -15 60 -10 70 5" fill="none" stroke="#f1c4ee" stroke-width="22" stroke-linecap="round" opacity="0.9"/>' +
        '<path d="M-60 0 C -30 -30 0 30 30 0 C 45 -15 60 -10 70 5" fill="none" stroke="#dc8ad6" stroke-width="7" stroke-linecap="round"/></g></g>'; }).join("") +
      '<path d="M30 450 C 300 540 560 150 870 230" fill="none" stroke="#c0444a" stroke-width="110" stroke-linecap="round" opacity="0.35"/></g>';
    s += '<g id="mo_jellylDs" opacity="0"><rect x="0" y="0" width="900" height="620" fill="#dfe7ec"/>' +
      '<ellipse cx="450" cy="352" rx="420" ry="262" fill="#b9c8d1"/><ellipse cx="450" cy="340" rx="410" ry="258" fill="#f4fbff" stroke="#8fb0c2" stroke-width="12"/>' +
      '<g clip-path="url(#mo_jellylDc)"><circle id="mo_jellylTy" cx="240" cy="420" r="10" fill="#f2d03b" opacity="0"/><circle id="mo_jellylTb" cx="640" cy="300" r="10" fill="#5fb6e0" opacity="0"/></g>' +
      '<ellipse cx="450" cy="340" rx="380" ry="232" fill="none" stroke="#ffffff" stroke-width="8" opacity="0.8"/></g>';
    s += '<g id="mo_jellylSg"><path id="mo_jellylStr" d="M30 450 C 300 540 560 150 870 230" fill="none" stroke="#f1c4ee" stroke-width="44" stroke-linecap="round" opacity="0.85"/>' +
      '<path id="mo_jellylStr2" d="M30 450 C 300 540 560 150 870 230" fill="none" stroke="#dc8ad6" stroke-width="12" stroke-linecap="round" opacity="0.9"/></g>';
    s += caps;
    // pipeta (zlta) a kohutik
    s += '<g id="mo_jellylDr" opacity="0"><g id="mo_jellylDrM"><rect x="222" y="-40" width="36" height="120" rx="8" fill="#e9eef2" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M222 80 L240 120 L258 80 Z" fill="#e9eef2" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><rect x="228" y="20" width="24" height="60" fill="#f2d03b"/></g>' +
      '<g id="mo_jellylDy"><path d="M240 126 q-16 22 0 34 q16 -12 0 -34 z" fill="#f2c21b" stroke="#b48a00" stroke-width="3"/></g></g>';
    s += '<g id="mo_jellylTp" opacity="0"><g id="mo_jellylTpM"><path d="M560 -10 H690 Q720 -10 720 20 V60 H680 V36 H560 Z" fill="#c4ccd3" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<rect x="604" y="-40" width="40" height="34" rx="6" fill="#4f8fd9" stroke="' + INK + '" stroke-width="5"/></g>' +
      '<g id="mo_jellylTd"><path d="M700 70 q-16 22 0 34 q16 -12 0 -34 z" fill="#5fb6e0" stroke="#2f7fae" stroke-width="3"/></g></g>';
    // stitky
    s += '<g id="mo_jellylLs" opacity="0"><rect x="24" y="22" width="270" height="70" rx="12" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<text x="159" y="70" style="font-family:Pop;font-weight:600;font-size:40px;text-anchor:middle;fill:' + INK + '">STINGERS</text>' +
      '<path d="M200 96 Q 220 220 150 300" fill="none" stroke="' + PAPER + '" stroke-width="9" stroke-dasharray="18 12" stroke-linecap="round"/></g>';
    s += '<g id="mo_jellylLd" opacity="0"><g id="mo_jellylLdIn"><rect x="600" y="470" width="270" height="92" rx="12" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="8"/>' +
      '<text x="735" y="534" style="font-family:Pop;font-weight:600;font-size:54px;text-anchor:middle;fill:' + RED + '">LOADED</text></g></g>';
    s += '<g id="mo_jellylLb" opacity="0"><rect x="330" y="540" width="240" height="64" rx="12" fill="' + INK + '"/>' +
      '<text x="450" y="584" style="font-family:Pop;font-weight:600;font-size:38px;text-anchor:middle;fill:#ffffff">LAB TEST</text></g>';
    s += '</g>';
    u.insertAdjacentHTML("beforeend", '<div id="mo_jellylPt" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0">' +
      '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px">' +
      '<path d="M470 1046 L556 1318 M710 1046 L650 1318" stroke="' + INK + '" stroke-width="14" stroke-linecap="round" opacity="0.5"/>' +
      '<path d="M470 1046 L556 1318 M710 1046 L650 1318" stroke="' + PAPER + '" stroke-width="7" stroke-dasharray="16 10" stroke-linecap="round"/>' +
      '<circle cx="602" cy="1370" r="64" fill="none" stroke="' + INK + '" stroke-width="14" opacity="0.5"/><circle cx="602" cy="1370" r="64" fill="none" stroke="' + PAPER + '" stroke-width="8"/></svg></div>' +
      '<div class="mo" id="mo_jellyl" style="top:390px"><div class="mo-paper" id="mo_jellylIn" style="padding:12px;width:900px">' +
      '<svg viewBox="0 0 900 620" style="position:static;display:block;width:900px;height:620px">' + s + '</svg></div></div>');
    for (i = 0; i < NC; i++) PF.S("#mo_jellylF" + i, { opacity: 0 }, 0);
    st.jl = { on: false };
    return st.jl;
  }
  function fire(t, a, b) {
    for (var i = a; i <= b; i++) { var ti = t + (i - a) * 0.05;
      tl.fromTo("#mo_jellylG" + i, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "power1.out", immediateRender: false }, ti);
      PF.O("#mo_jellylK" + i, 1, 0, ti, 0.05);
      PF.S("#mo_jellylF" + i, { opacity: 1 }, ti); PF.draw("mo_jellylF" + i, ti, 0.16, "power3.out");
      tl.fromTo("#mo_jellylC" + i, { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.25, duration: 0.08, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, ti);
    }
    tl.fromTo("#mo_jellylIn", { x: -10 }, { x: 10, duration: 0.05, ease: "none", yoyo: true, repeat: 5, immediateRender: false }, t + 0.05);
    PF.S("#mo_jellylIn", { x: 0 }, t + 0.36);
    PF.punch(t + 0.08, 1.035);
  }
  function drop(t, grp, mv, dr, tint, x, y, y0) {
    PF.O(grp, 0, 1, t, 0.08);
    tl.fromTo(mv, { y: -170 }, { y: 0, duration: 0.2, ease: "power2.out", immediateRender: false }, t);
    tl.fromTo(dr, { y: 0, opacity: 1 }, { y: y - y0, opacity: 1, duration: 0.24, ease: "power2.in", immediateRender: false }, t + 0.18);
    PF.S(dr, { opacity: 0 }, t + 0.43);
    PF.S(tint, { opacity: 0.5 }, t + 0.42);
    tl.fromTo(tint, { attr: { r: 10 } }, { attr: { r: 330 }, duration: 0.5, ease: "power2.out", immediateRender: false }, t + 0.42);
  }
  M.jlab = function (t, mode, t1, o) {
    o = o || {}; var S = labBuild(), end = (t1 || t + 3), i;
    if (!mode) {
      PF.O("#mo_jellyl", 0, 1, t, 0.06); PF.O("#mo_jellylPt", 0, 1, t, 0.12);
      tl.fromTo("#mo_jellylIn", { scale: 0.2, rotation: -6, transformOrigin: "55% 100%" }, { scale: 1, rotation: -1, duration: 0.36, ease: "back.out(1.6)", immediateRender: false }, t);
      PF.draw("mo_jellylStr", t + 0.15, 0.4); PF.draw("mo_jellylStr2", t + 0.15, 0.4);
      [0, 1, 2].forEach(function (k) { var tk = t + 0.55 + k * 0.4;
        PF.O("#mo_jellylB" + k, 0, 1, tk, 0.04);
        tl.fromTo("#mo_jellylB" + k, { scale: 1.8, y: -60, transformOrigin: "50% 50%" }, { scale: 1, y: 0, duration: 0.22, ease: "power3.in", immediateRender: false }, tk);
        tl.fromTo("#mo_jellylB" + k, { scaleY: 0.7 }, { scaleY: 1, duration: 0.2, ease: "back.out(3)", immediateRender: false }, tk + 0.22);
        tl.fromTo("#mo_jellylB" + k, { rotation: -6 }, { rotation: 6, duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, tk + 0.42);
        PF.S("#mo_jellylB" + k, { rotation: 0 }, tk + 1.43); });
      tl.fromTo("#mo_jellylSg", { y: 0, scaleY: 1, svgOrigin: "450 340" }, { y: -10, scaleY: 1.08, duration: 0.24, ease: "sine.inOut", yoyo: true, repeat: 7, immediateRender: false }, t + 0.55);
      S.on = true;
      R.dirty("jlab", function (tt, d) { if (S.on) { PF.O("#mo_jellyl", 1, 0, tt, d ? 0.2 : 0.01); PF.O("#mo_jellylPt", 1, 0, tt, d ? 0.15 : 0.01); } S.on = false; });
      return null;
    }
    if (mode === "cells") {
      for (i = 0; i < NC; i++) { var ti = t + i * 0.05;
        PF.O("#mo_jellylC" + i, 0, 1, ti, 0.04);
        tl.fromTo("#mo_jellylC" + i, { scale: 0.2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.25, ease: "back.out(2.6)", immediateRender: false }, ti); }
      PF.O("#mo_jellylLs", 0, 1, t + 0.2, 0.08);
      return null;
    }
    if (mode === "loaded") {
      for (i = 0; i < NC; i++) tl.fromTo("#mo_jellylG" + i, { opacity: 0 }, { opacity: 0.8, duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + (i % 3) * 0.05);
      for (i = 0; i < NC; i++) tl.fromTo("#mo_jellylK" + i, { x: -2 }, { x: 2, duration: 0.05, ease: "none", yoyo: true, repeat: 9, immediateRender: false }, t);
      PF.O("#mo_jellylLd", 0, 1, t + 0.15, 0.04);
      tl.fromTo("#mo_jellylLdIn", { scale: 2.4, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.15, ease: "power3.in", immediateRender: false }, t + 0.15);
      PF.punch(t + 0.3, 1.03);
      return null;
    }
    if (mode === "lab") {
      PF.O("#mo_jellylSk", 1, 0, t, 0.25); PF.O("#mo_jellylDs", 0, 1, t, 0.25);
      PF.O("#mo_jellylLs,#mo_jellylLd", 1, 0, t, 0.15); PF.O("#mo_jellylPt", 1, 0, t, 0.2);
      PF.O("#mo_jellylLb", 0, 1, t + 0.1, 0.1);
      tl.fromTo("#mo_jellylIn", { scale: 1.06 }, { scale: 1, duration: 0.3, ease: "power2.out", immediateRender: false }, t);
      return null;
    }
    if (mode === "pee") { drop(t, "#mo_jellylDr", "#mo_jellylDrM", "#mo_jellylDy", "#mo_jellylTy", 240, 420, 140); return null; }
    if (mode === "fire") { fire(t, 0, 4); PF.O("#mo_jellylDr", 1, 0, t + 0.4, 0.2); return null; }
    if (mode === "fresh") { drop(t, "#mo_jellylTp", "#mo_jellylTpM", "#mo_jellylTd", "#mo_jellylTb", 700, 300, 84); return null; }
    if (mode === "same") { fire(t, 5, 9); PF.O("#mo_jellylTp", 1, 0, t + 0.45, 0.2); return null; }
    if (mode === "off") { R.clean("jlab", t, 0.2); return null; }
    return null;
  };

  // ================= ZABER NA LYTKO: "" = lytko s pluzgiermi a chapadlami, "wash" = morska voda ho oplachuje, "peel" = rukavica odlepi chapadla, "off"
  M.jshin = function (t, mode, t1, o) {
    o = o || {}; var S = build(), u = UI(), end = (t1 || t + 3), i;
    if (!st.js) {
      var zz = function (y) { return 'M300 ' + y + ' l25 20 l25 -20 l25 20 l25 -20 l25 20 l25 -20 l25 20 l25 -20 l25 20 l25 -20'; };
      var sv = '<defs><clipPath id="mo_jellysClip"><rect x="0" y="0" width="860" height="560" rx="22"/></clipPath></defs><g clip-path="url(#mo_jellysClip)">' +
        '<rect x="0" y="0" width="860" height="560" fill="#4fb3df"/>' + [120, 260, 400, 520].map(function (y) { return '<path d="' + wave(y, 8, 40, -40, 900) + '" fill="none" stroke="#e6f6ff" stroke-width="5" opacity="0.6"/>'; }).join("") +
        '<path d="M300 80 C 286 190 262 300 300 430 C 312 480 322 530 326 600 L 516 600 C 520 530 530 480 548 430 C 590 300 574 190 562 80 Z" fill="' + SKIN + '" stroke="#5a3520" stroke-width="7"/>' +
        '<path d="M540 120 C 556 220 566 320 532 430 C 522 480 514 530 512 600" fill="none" stroke="#653d24" stroke-width="26" opacity="0.8"/>' +
        '<path d="M322 120 C 308 220 296 320 324 420" fill="none" stroke="#a46d4b" stroke-width="18" stroke-linecap="round" opacity="0.8"/>' +
        '<rect x="262" y="-20" width="336" height="118" rx="22" fill="#2d3e63" stroke="#1f2b47" stroke-width="7"/>';
      for (i = 0; i < 9; i++) sv += '<path d="M' + (350 + (i * 61) % 160) + ' ' + (140 + (i * 47) % 380) + ' q5 -8 1 -16" fill="none" stroke="#3b2416" stroke-width="3" stroke-linecap="round" opacity="0.6"/>';
      var wl = zz(220) + ' ' + zz(300) + ' ' + zz(380);
      sv += '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' + wl + '" stroke="#ffd9d0" stroke-width="26"/><path d="' + wl + '" stroke="#e0303f" stroke-width="13"/></g>' +
        '<g id="mo_jellysT"><g id="mo_jellysT1"><path d="M250 250 C 330 300 410 190 500 250 C 560 290 580 360 600 420" fill="none" stroke="#f1c4ee" stroke-width="30" stroke-linecap="round" opacity="0.92"/>' +
        '<path d="M250 250 C 330 300 410 190 500 250 C 560 290 580 360 600 420" fill="none" stroke="#dc8ad6" stroke-width="9" stroke-linecap="round"/></g>' +
        '<g id="mo_jellysT2"><path d="M270 360 C 350 400 430 320 520 360 C 560 378 590 380 610 372" fill="none" stroke="#f1c4ee" stroke-width="24" stroke-linecap="round" opacity="0.92"/>' +
        '<path d="M270 360 C 350 400 430 320 520 360 C 560 378 590 380 610 372" fill="none" stroke="#dc8ad6" stroke-width="7" stroke-linecap="round"/></g></g>' +
        '<g id="mo_jellysCup" opacity="0"><g id="mo_jellysCupR"><path d="M600 50 L740 50 L724 200 L616 200 Z" fill="#f2b632" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/><ellipse cx="670" cy="50" rx="70" ry="16" fill="#5fc0ea" stroke="' + INK + '" stroke-width="6"/></g></g>' +
        '<g id="mo_jellysW" opacity="0"><g id="mo_jellysWm"><path d="M240 -300 Q 430 -340 620 -300 L 620 0 Q 430 40 240 0 Z" fill="#9fe0fa" fill-opacity="0.78"/>' +
        '<path d="M290 -260 q20 120 0 240 M380 -280 q-20 130 0 260 M480 -280 q20 130 0 260 M570 -260 q-20 120 0 240" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round" opacity="0.95"/></g></g>' +
        '<g id="mo_jellysDr" opacity="0" fill="#e8f7ff">' + [[270, 470], [600, 440], [250, 520], [620, 510], [430, 545]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="12"/>'; }).join("") + '</g>' +
        '<g id="mo_jellysG" opacity="0"><g id="mo_jellysGm"><g filter="url(#cut)">' +
        '<g id="mo_jellysGi"><path d="M760 372 L 618 418" stroke="#c9961f" stroke-width="50" stroke-linecap="round"/><path d="M760 372 L 618 418" stroke="#f6c343" stroke-width="36" stroke-linecap="round"/></g>' +
        '<g id="mo_jellysGt"><path d="M760 470 L 628 444" stroke="#c9961f" stroke-width="50" stroke-linecap="round"/><path d="M760 470 L 628 444" stroke="#f6c343" stroke-width="36" stroke-linecap="round"/></g>' +
        '<rect x="720" y="330" width="190" height="180" rx="70" fill="#f6c343" stroke="#c9961f" stroke-width="8"/>' +
        '<path d="M760 380 q20 -6 40 0 M760 460 q20 6 40 0" fill="none" stroke="#c9961f" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="860" y="310" width="80" height="210" rx="18" fill="#3fa3c9" stroke="#2c7d9c" stroke-width="7"/></g></g></g>' +
        '</g>';
      u.insertAdjacentHTML("beforeend", '<div id="mo_jellysPt" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0">' +
        '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px">' +
        '<path d="M480 990 L556 1318 M700 990 L650 1318" stroke="' + INK + '" stroke-width="14" stroke-linecap="round" opacity="0.5"/>' +
        '<path d="M480 990 L556 1318 M700 990 L650 1318" stroke="' + PAPER + '" stroke-width="7" stroke-dasharray="16 10" stroke-linecap="round"/>' +
        '<circle cx="602" cy="1370" r="64" fill="none" stroke="' + INK + '" stroke-width="14" opacity="0.5"/><circle cx="602" cy="1370" r="64" fill="none" stroke="' + PAPER + '" stroke-width="8"/></svg></div>' +
        '<div class="mo" id="mo_jellys" style="top:' + (o.y || 400) + 'px"><div class="mo-paper" id="mo_jellysIn" style="padding:12px;width:860px">' +
        '<svg viewBox="0 0 860 560" style="position:static;display:block;width:860px;height:560px">' + sv + '</svg></div></div>');
      st.js = { on: false };
    }
    if (!mode) {
      R.clean("jpain", t - 0.1, 0.15);
      PF.O("#mo_jellys", 0, 1, t, 0.06); PF.O("#mo_jellysPt", 0, 1, t, 0.12);
      tl.fromTo("#mo_jellysIn", { scale: 0.2, rotation: -6, transformOrigin: "55% 100%" }, { scale: 1, rotation: -1, duration: 0.36, ease: "back.out(1.6)", immediateRender: false }, t);
      tl.fromTo("#mo_jellysT1", { skewX: -5, svgOrigin: "420 300" }, { skewX: 5, duration: 0.35, ease: "sine.inOut", yoyo: true, repeat: 15, immediateRender: false }, t + 0.3);
      tl.fromTo("#mo_jellysT2", { skewX: 4, svgOrigin: "440 360" }, { skewX: -4, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 17, immediateRender: false }, t + 0.3);
      st.js.on = true;
      R.dirty("jshin", function (tt, d) { if (st.js.on) { PF.O("#mo_jellys", 1, 0, tt, d ? 0.2 : 0.01); PF.O("#mo_jellysPt", 1, 0, tt, d ? 0.15 : 0.01); } st.js.on = false; });
      return null;
    }
    if (mode === "wash") {
      var wd = Math.max(1.0, Math.min(1.8, end - t - 0.2)), wn = Math.max(1, Math.floor(wd / 0.6));
      PF.O("#mo_jellysCup", 0, 1, t - 0.1, 0.08);
      tl.fromTo("#mo_jellysCupR", { y: -220, rotation: 0, svgOrigin: "670 120" }, { y: 0, rotation: -60, duration: 0.3, ease: "power2.out", immediateRender: false }, t - 0.1);
      PF.S("#mo_jellysW", { opacity: 1 }, t + 0.15);
      tl.fromTo("#mo_jellysWm", { y: 0 }, { y: 900, duration: 0.6, ease: "power1.in", repeat: wn - 1, immediateRender: false }, t + 0.15);
      PF.S("#mo_jellysW", { opacity: 0 }, t + 0.16 + 0.6 * wn);
      tl.fromTo("#mo_jellysDr", { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.4, ease: "power2.out", repeat: Math.max(0, Math.floor(wd / 0.4) - 1), immediateRender: false }, t + 0.5);
      PF.O("#mo_jellysCup", 1, 0, t + wd, 0.15);
      PF.punch(t + 0.2, 1.03);
      return null;
    }
    if (mode === "peel") {
      var pd = Math.max(1.1, Math.min(1.5, end - t - 0.2));
      PF.O("#mo_jellysG", 0, 1, t - 0.1, 0.05);
      tl.fromTo("#mo_jellysGm", { x: 360 }, { x: 0, duration: 0.3, ease: "power2.out", immediateRender: false }, t - 0.1);
      tl.fromTo("#mo_jellysGi", { rotation: -14, svgOrigin: "730 380" }, { rotation: 4, duration: 0.12, ease: "power2.in", immediateRender: false }, t + 0.25);
      tl.fromTo("#mo_jellysGt", { rotation: 12, svgOrigin: "735 450" }, { rotation: -4, duration: 0.12, ease: "power2.in", immediateRender: false }, t + 0.25);
      tl.fromTo("#mo_jellysGm", { x: 0, y: 0 }, { x: 420, y: -520, duration: pd - 0.45, ease: "power2.in", immediateRender: false }, t + 0.45);
      tl.fromTo("#mo_jellysT", { x: 0, y: 0, rotation: 0, svgOrigin: "600 420" }, { x: 420, y: -520, rotation: -25, duration: pd - 0.45, ease: "power2.in", immediateRender: false }, t + 0.45);
      PF.S("#mo_jellysG,#mo_jellysT", { opacity: 0 }, t + pd + 0.02);
      if (S.str) { PF.O("#mo_jellyyStr", 1, 0, t + 0.5, 0.3); S.str = false; }
      faceSet(t + 0.6, "smile"); PF.punch(t + 0.3, 1.03);
      return null;
    }
    if (mode === "off") { R.clean("jshin", t, 0.2); return null; }
    return null;
  };

  // ================= KARTA BOLESTI: ICE vs HOT WATER
  M.jpain = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), W = 360;
    if (!st.jp) {
      var bar = function (id, y) { return '<rect x="430" y="' + (y - 34) + '" width="' + (W + 12) + '" height="68" rx="34" fill="#efe6d6" stroke="' + INK + '" stroke-width="6"/>' +
        '<rect id="' + id + '" x="436" y="' + (y - 28) + '" width="' + W + '" height="56" rx="28" fill="' + RED + '"/>'; };
      u.insertAdjacentHTML("beforeend", '<div class="mo" id="mo_jellyp" style="top:' + (o.y || 990) + 'px"><div class="mo-paper" id="mo_jellypIn" style="padding:14px 24px 16px;width:840px">' +
        '<div style="font-family:Hand;font-weight:700;font-size:42px;letter-spacing:4px;line-height:1.2;color:' + RED + ';margin-bottom:6px">PAIN</div>' +
        '<svg viewBox="0 0 820 300" style="position:static;display:block;width:820px;height:300px;margin:0 auto">' +
        // ice cube
        '<g transform="translate(60 80)"><rect x="-38" y="-38" width="76" height="76" rx="12" fill="#cdeefa" stroke="#5fa9cc" stroke-width="6" transform="rotate(-10)"/><path d="M-18 -16 L4 -24" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/></g>' +
        '<text x="130" y="98" style="font-family:Pop;font-weight:600;font-size:52px;fill:' + INK + '">ICE</text>' + bar("mo_jellypI", 80) +
        // horuca voda (miska s parou)
        '<g transform="translate(60 225)"><path d="M-44 -6 H44 Q40 40 0 42 Q-40 40 -44 -6 Z" fill="#f39a6b" stroke="#c96a3e" stroke-width="6"/>' +
        '<path d="M-16 -18 q-10 -16 0 -32 M8 -18 q-10 -16 0 -32" fill="none" stroke="#c9c2b6" stroke-width="7" stroke-linecap="round"/></g>' +
        '<text x="130" y="243" style="font-family:Pop;font-weight:600;font-size:46px;fill:' + INK + '">HOT WATER</text>' + bar("mo_jellypH", 225) +
        '<g id="mo_jellypOk" opacity="0"><circle cx="780" cy="160" r="0" fill="none"/></g></svg></div></div>');
      st.jp = { on: false };
    }
    if (mode === "drop") {
      var d = Math.max(0.6, Math.min(1.0, (t1 || t + 2) - t - 0.3));
      tl.fromTo("#mo_jellypI", { attr: { width: W } }, { attr: { width: W * 0.78 }, duration: d, ease: "power2.out", immediateRender: false }, t);
      tl.fromTo("#mo_jellypH", { attr: { width: W }, fill: RED }, { attr: { width: W * 0.2 }, fill: GREEN, duration: d, ease: "power2.inOut", immediateRender: false }, t);
      tl.fromTo("#mo_jellypIn", { scale: 1 }, { scale: 1.05, duration: 0.15, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + d);
      return null;
    }
    PF.S("#mo_jellypI,#mo_jellypH", { attr: { width: W }, fill: RED }, t - 0.01);
    PF.O("#mo_jellyp", 0, 1, t, 0.06); popIn("#mo_jellypIn", t, -6, -1);
    st.jp.on = true; faceSet(t, "smile");
    R.dirty("jpain", function (tt, d) { if (st.jp.on) PF.O("#mo_jellyp", 1, 0, tt, d ? 0.2 : 0.01); st.jp.on = false; });
    return null;
  };

  // ================= STAROSTLIVOST: pohar, rukavica, vedro, teplomer, zachod
  M.jcare = function (t, mode, t1, o) {
    o = o || {}; var S = build(), Hh = C().hero, p = Hh.p, a0 = C().arms0, end = (t1 || t + 3), g = document.getElementById("mo_jellyyFx"), id, d;
    if (mode === "pour") {
      id = uid("mo_jellyyCp"); d = Math.max(0.9, Math.min(1.8, end - t - 0.3));
      Hh.arm("R", -52, t - 0.2, 0.22, "power2.out");
      var hp = H.handPt("R", 652, 1160), hx = hp[0], hy = hp[1];
      g.insertAdjacentHTML("beforeend", '<g id="' + id + '" opacity="0"><path id="' + id + 'w" d="M' + (hx - 30) + ' ' + (hy - 30) + ' C ' + (hx - 80) + ' ' + (hy + 20) + ' 640 ' + (hy + 120) + ' 600 1350" fill="none" stroke="#5fc0ea" stroke-width="22" stroke-linecap="round" opacity="0.9"/>' +
        '<g id="' + id + 'c"><path d="M' + (hx - 34) + ' ' + (hy - 70) + ' L' + (hx + 34) + ' ' + (hy - 70) + ' L' + (hx + 26) + ' ' + (hy + 6) + ' L' + (hx - 26) + ' ' + (hy + 6) + ' Z" fill="#f2b632" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
        '<ellipse cx="' + hx + '" cy="' + (hy - 70) + '" rx="34" ry="9" fill="#5fc0ea" stroke="' + INK + '" stroke-width="5"/></g>' +
        [[-40, -20], [0, -46], [40, -18]].map(function (q, k) { return '<circle id="' + id + 'd' + k + '" cx="600" cy="1352" r="' + (10 + k * 2) + '" fill="#e8f7ff"/>'; }).join("") + '</g>');
      PF.O("#" + id, 0, 1, t - 0.1, 0.1);
      tl.fromTo("#" + id + "c", { rotation: 0, svgOrigin: hx + " " + (hy - 20) }, { rotation: -70, duration: 0.25, ease: "power2.out", immediateRender: false }, t);
      PF.S("#" + id + "w", { opacity: 0 }, t - 0.1); PF.S("#" + id + "w", { opacity: 0.9 }, t + 0.18); PF.draw(id + "w", t + 0.18, 0.25, "power1.in");
      for (var k = 0; k < 3; k++) { var q = [[-40, -20], [0, -46], [40, -18]][k];
        tl.fromTo("#" + id + "d" + k, { x: 0, y: 0, opacity: 1 }, { x: q[0], y: q[1], opacity: 0, duration: 0.3, ease: "power2.out", repeat: Math.max(0, Math.floor((d - 0.5) / 0.3) - 1), immediateRender: false }, t + 0.42); }
      PF.O("#" + id, 1, 0, t + d, 0.2);
      Hh.arm("R", a0[1], t + d + 0.05, 0.3);
      return null;
    }
    if (mode === "burst") {
      var u2 = UI(), bid = uid("mo_jellyyBu"), bh = "";
      for (var b = 0; b < 8; b++) { var bx = 250 + (b % 4) * 190 + (b > 3 ? 90 : 0), by = 1420 - (b > 3 ? 120 : 0);
        bh += '<g id="' + bid + 'p' + b + '" opacity="0"><g transform="translate(' + bx + ' ' + by + ')"><path d="M-70 20 c-30 -10 -30 -50 0 -55 c5 -40 60 -50 80 -20 c30 -25 80 0 65 35 c30 10 20 45 -10 45 h-120 z" fill="#ffffff" stroke="#d7e3ea" stroke-width="6"/></g></g>'; }
      u2.insertAdjacentHTML("beforeend", '<div id="' + bid + '" style="position:absolute;left:0;top:0;width:1080px;height:1920px"><svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px">' + bh + '</svg></div>');
      for (b = 0; b < 8; b++) tl.fromTo("#" + bid + "p" + b, { opacity: 0.95, y: 0, scale: 0.5, transformOrigin: "50% 50%" }, { opacity: 0, y: -520 - (b % 3) * 90, scale: 1.5, duration: 1.1, ease: "power1.out", immediateRender: false }, t + (b % 4) * 0.05);
      tl.fromTo("#mo_chIn", { scale: 0.6, y: -66 }, { scale: 1.08, y: 40, duration: 0.3, ease: "back.out(1.8)", immediateRender: false }, t);
      tl.fromTo("#mo_chIn", { scale: 1.08, y: 40 }, { scale: 0.6, y: -66, duration: 0.35, ease: "power2.inOut", immediateRender: false }, t + 1.05);
      PF.punch(t + 0.05, 1.05); shake(t + 0.05, 0.25, 8);
      return null;
    }
    if (mode === "lift") {
      id = uid("mo_jellyyGv"); d = Math.max(1.0, Math.min(1.5, end - t - 0.2));
      // velka zlta gumena rukavica zprava: dva prsty stipnu chapadlo
      g.insertAdjacentHTML("beforeend", '<g transform="translate(620 1350) rotate(-18)"><g id="' + id + '" opacity="0"><g filter="url(#cut)">' +
        '<rect x="150" y="-62" width="200" height="124" rx="26" fill="#3fa3c9" stroke="#2c7d9c" stroke-width="7"/>' +
        '<path d="M160 -70 Q 40 -86 10 -44 L-2 -38 Q -16 -30 -4 -18 L 34 -14 L 160 -6 Z" fill="#f6c343" stroke="#c9961f" stroke-width="7" stroke-linejoin="round"/>' +
        '<path d="M160 70 Q 40 92 12 46 L 0 40 Q -14 30 -2 18 L 36 14 L 160 6 Z" fill="#f6c343" stroke="#c9961f" stroke-width="7" stroke-linejoin="round"/>' +
        '<path d="M150 -80 Q 200 -90 210 -40 L 210 50 Q 200 96 150 86 Z" fill="#f6c343" stroke="#c9961f" stroke-width="7"/>' +
        '<path d="M120 -96 Q 150 -128 176 -96 L 166 -70 Z" fill="#f6c343" stroke="#c9961f" stroke-width="7" stroke-linejoin="round"/></g></g></g>');
      PF.O("#" + id, 0, 1, t - 0.05, 0.05);
      tl.fromTo("#" + id, { x: 520 }, { x: 0, duration: 0.35, ease: "power2.out", immediateRender: false }, t - 0.05);
      tl.fromTo("#" + id, { x: 0, y: 0 }, { x: 360, y: -380, duration: d - 0.5, ease: "power2.in", immediateRender: false }, t + 0.45);
      // chapadla na nohe idu s rukavicou (noha je zvisla -> rovnaky posun v suradniciach sveta, rotacia -18)
      var ux = 360 * Math.cos(-18 * Math.PI / 180) - (-380) * Math.sin(-18 * Math.PI / 180), uy = 360 * Math.sin(-18 * Math.PI / 180) + (-380) * Math.cos(-18 * Math.PI / 180);
      tl.fromTo("#mo_jellyyStrM", { x: 0, y: 0 }, { x: ux, y: uy, duration: d - 0.5, ease: "power2.in", immediateRender: false }, t + 0.45);
      if (S.str) { PF.O("#mo_jellyyStr", 1, 0, t + d - 0.2, 0.15); S.str = false; }
      PF.O("#" + id, 1, 0, t + d - 0.15, 0.12);
      faceSet(t + 0.5, "smile");
      return null;
    }
    if (mode === "tub") {
      PF.S("#mo_jellyyTub,#mo_jellyyTubB", { opacity: 1 }, t);
      PF.X("mo_jellyyTub", { ty: 0 }, t, 0.35, "back.out(1.4)"); PF.X("mo_jellyyTubB", { ty: 0 }, t, 0.35, "back.out(1.4)");
      [0, 1].forEach(function (k) { tl.fromTo("#mo_jellyyRp" + k, { opacity: 0.9, scale: 0.5, svgOrigin: (k ? 586 : 494) + " 1384" }, { opacity: 0, scale: 1.6, duration: 0.9, ease: "power1.out", repeat: Math.max(0, Math.floor((end - t - 0.6) / 0.9) - 1), immediateRender: false }, t + 0.35 + k * 0.4); });
      PF.punch(t + 0.3, 1.03);
      shake(t + 0.3, 0.2, 6);
      var se = Math.max(t + 1, end - 0.1), per = 1.1, n = Math.max(1, Math.floor((se - t - 0.3) / per));
      [0, 1, 2].forEach(function (k) {
        tl.fromTo("#mo_jellyySt" + k, { opacity: 0, y: 20 }, { opacity: 0.9, y: -20, duration: per / 2, ease: "sine.out", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t + 0.3 + k * 0.3); });
      faceSet(t + 0.3, "happy");
      R.dirty("jtub", function (tt, dd) {
        PF.O("#mo_jellyyTub,#mo_jellyyTubB", 1, 0, tt, dd ? 0.2 : 0.01); PF.X("mo_jellyyTub", { ty: 300 }, tt + (dd ? 0.22 : 0.02), 0); PF.X("mo_jellyyTubB", { ty: 300 }, tt + (dd ? 0.22 : 0.02), 0);
        PF.S("#mo_jellyyRp0,#mo_jellyyRp1", { opacity: 0 }, tt + (dd ? 0.22 : 0.02));
        PF.S("#mo_jellyySt0,#mo_jellyySt1,#mo_jellyySt2", { opacity: 0 }, tt + (dd ? 0.22 : 0.02));
        if (st.jth) { PF.O("#" + st.jth, 1, 0, tt, dd ? 0.2 : 0.01); st.jth = null; } });
      return null;
    }
    if (mode === "therm") {
      id = uid("mo_jellyyTh"); st.jth = id;
      document.getElementById("mo_jellyyFxB").insertAdjacentHTML("beforeend", '<g id="' + id + '" opacity="0"><g id="' + id + 'm"><g transform="translate(668 1392) rotate(20)">' +
        '<rect x="-20" y="-430" width="40" height="440" rx="20" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>' +
        [-100, -160, -220, -280, -340].map(function (y) { return '<path d="M20 ' + y + ' h-14" stroke="' + INK + '" stroke-width="5"/>'; }).join("") +
        '<path id="' + id + 'f" d="M0 0 V-300" fill="none" stroke="' + RED + '" stroke-width="18" stroke-linecap="round"/>' +
        '<circle cx="0" cy="12" r="34" fill="' + RED + '" stroke="' + INK + '" stroke-width="7"/>' +
        '<path d="M-36 -300 H-24 M24 -300 H36" stroke="' + RED + '" stroke-width="8" stroke-linecap="round"/></g></g>' +
        '<g id="' + id + 'g" opacity="0"><g id="' + id + 'gi"><path d="M800 972 L830 900" stroke="' + INK + '" stroke-width="5"/>' +
        '<rect x="740" y="736" width="250" height="164" rx="16" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="7"/>' +
        '<text x="865" y="790" style="font-family:Hand;font-weight:700;font-size:36px;letter-spacing:3px;text-anchor:middle;fill:' + INK + '">ABOUT</text>' +
        '<text x="865" y="872" style="font-family:Pop;font-weight:600;font-size:70px;text-anchor:middle;fill:' + RED + '">113°F</text></g></g></g>');
      PF.O("#" + id, 0, 1, t, 0.08);
      tl.fromTo("#" + id + "m", { y: 160 }, { y: 0, duration: 0.3, ease: "back.out(1.6)", immediateRender: false }, t);
      PF.draw(id + "f", t + 0.15, 0.6, "power2.out");
      PF.O("#" + id + "g", 0, 1, t + 0.6, 0.05);
      tl.fromTo("#" + id + "gi", { scale: 0.3, svgOrigin: "865 820" }, { scale: 1, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, t + 0.6);
      PF.punch(t + 0.75, 1.03);
      return null;
    }
    if (mode === "toilet") {
      var u = UI(); id = uid("mo_jellyyWc"); d = Math.max(1.2, Math.min(1.9, end - t - 0.4));
      u.insertAdjacentHTML("beforeend", '<div class="mo mo-left" id="' + id + '" style="top:' + (o.y || 980) + 'px"><div class="mo-paper" id="' + id + 'In" style="padding:12px 16px;width:420px">' +
        '<svg viewBox="0 0 400 380" style="position:static;display:block;width:400px;height:380px;margin:0 auto">' +
        '<rect x="250" y="40" width="110" height="170" rx="16" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/><rect x="300" y="64" width="40" height="14" rx="7" fill="#c9ccd2"/>' +
        '<path d="M40 210 H330 Q330 300 230 320 L250 366 H120 L140 320 Q40 300 40 210 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/>' +
        '<ellipse cx="180" cy="210" rx="146" ry="30" fill="#e8eef2" stroke="' + INK + '" stroke-width="7"/><ellipse cx="180" cy="212" rx="110" ry="18" fill="#7cc3df"/>' +
        '<g id="' + id + 'sw" opacity="0"><path d="M180 212 m-80 0 a80 14 0 1 1 160 0 a60 10 0 1 1 -120 0 a40 7 0 1 1 80 0" fill="none" stroke="#ffffff" stroke-width="6"/></g>' +
        '<g id="' + id + 'c"><rect x="120" y="40" width="130" height="70" rx="12" fill="' + PAPER + '" stroke="#c96a12" stroke-width="6"/>' +
        '<text x="185" y="90" style="font-family:Pop;font-weight:600;font-size:42px;text-anchor:middle;fill:#c96a12">PEE</text></g></svg></div></div>');
      PF.O("#" + id, 0, 1, t, 0.06); popIn("#" + id + "In", t, -8, -2);
      tl.fromTo("#" + id + "c", { y: -40, rotation: 0, svgOrigin: "185 75" }, { y: 140, rotation: 25, duration: 0.4, ease: "power2.in", immediateRender: false }, t + 0.3);
      tl.fromTo("#" + id + "c", { scale: 1, opacity: 1, svgOrigin: "185 215" }, { scale: 0.1, opacity: 0, duration: 0.35, ease: "power2.in", immediateRender: false }, t + 0.7);
      PF.O("#" + id + "sw", 0, 1, t + 0.65, 0.1);
      tl.fromTo("#" + id + "sw", { rotation: 0, svgOrigin: "180 212" }, { rotation: -540, duration: 0.8, ease: "power1.inOut", immediateRender: false }, t + 0.65);
      PF.O("#" + id, 1, 0, t + d, 0.15);
      return null;
    }
    return null;
  };

  // ================= KARTY vlavo dole (s X alebo udajom)
  var CARD = {
    tap: { lbl: "FRESH WATER", x: true, svg: '<path d="M80 70 H230 Q280 70 280 120 V170 H220 V130 H80 Z" fill="#c4ccd3" stroke="' + INK + '" stroke-width="8" stroke-linejoin="round"/>' +
      '<rect x="130" y="30" width="56" height="44" rx="8" fill="#4f8fd9" stroke="' + INK + '" stroke-width="7"/><rect x="30" y="80" width="56" height="40" rx="8" fill="#9aa8b3" stroke="' + INK + '" stroke-width="7"/>' +
      '<path d="M250 190 q-26 36 0 56 q26 -20 0 -56 z M250 262 q-16 22 0 34 q16 -12 0 -34 z" fill="#5fb6e0" stroke="#2f7fae" stroke-width="4"/>' },
    hand: { lbl: "BARE FINGERS", x: true, svg: '<g filter="url(#cut)"><path d="M120 290 L110 170 Q108 150 128 150 Q146 150 148 170 L152 220 L150 80 Q150 58 172 58 Q194 58 194 80 L196 200 L200 60 Q200 38 222 38 Q244 38 244 60 L242 200 L250 84 Q252 62 274 64 Q294 66 292 88 L284 230 Q280 300 232 314 L150 314 Q126 310 120 290 Z" fill="' + SKIN + '" stroke="#653d24" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M110 176 L70 140 Q56 128 66 112 Q80 100 96 112 L148 176" fill="' + SKIN + '" stroke="#653d24" stroke-width="7" stroke-linejoin="round"/></g>' },
    clock: { lbl: "", x: false, svg: '<circle cx="200" cy="130" r="112" fill="#ffffff" stroke="' + INK + '" stroke-width="9"/>' +
      '<circle id="mo_jellycClA" cx="200" cy="130" r="80" fill="none" stroke="#f39a6b" stroke-width="40" opacity="0.8" transform="rotate(-90 200 130)"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (k) { var a = k * 30 * Math.PI / 180; return '<path d="M' + (200 + 96 * Math.sin(a)).toFixed(1) + ' ' + (130 - 96 * Math.cos(a)).toFixed(1) + ' L' + (200 + 108 * Math.sin(a)).toFixed(1) + ' ' + (130 - 108 * Math.cos(a)).toFixed(1) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>'; }).join("") +
      '<g id="mo_jellycClH"><path d="M200 130 V48" stroke="' + RED + '" stroke-width="10" stroke-linecap="round"/></g><circle cx="200" cy="130" r="12" fill="' + INK + '"/>' +
      '<text x="200" y="320" style="font-family:Pop;font-weight:600;font-size:76px;text-anchor:middle;fill:' + RED + '">20 MIN</text>' },
    phone: { lbl: "CALL FOR HELP", x: false, svg: '<rect x="140" y="20" width="120" height="250" rx="22" fill="#3a3f48" stroke="' + INK + '" stroke-width="7"/><rect x="152" y="46" width="96" height="190" rx="8" fill="#ffffff"/>' +
      '<rect x="188" y="92" width="24" height="84" rx="4" fill="' + RED + '"/><rect x="158" y="122" width="84" height="24" rx="4" fill="' + RED + '"/>' +
      '<g id="mo_jellycPhW" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round"><path d="M290 100 q22 45 0 90 M320 74 q40 71 0 142"/><path d="M110 100 q-22 45 0 90 M80 74 q-40 71 0 142"/></g>' }
  };
  M.jcard = function (t, type, t1, o) {
    o = o || {}; var u = UI(), c = CARD[type], id = "mo_jellyc_" + type, end = (t1 || t + 3);
    if (!c) return null;
    if (!document.getElementById(id)) {
      u.insertAdjacentHTML("beforeend", '<div class="mo mo-' + (o.side || "left") + '" id="' + id + '" style="top:' + (o.y || 1000) + 'px"><div class="mo-paper" id="' + id + 'In" style="padding:14px 18px 12px;width:420px">' +
        '<svg viewBox="0 0 400 340" style="position:static;display:block;width:400px;height:' + (c.lbl ? 300 : 340) + 'px;margin:0 auto" preserveAspectRatio="xMidYMid meet">' + c.svg +
        (c.x ? '<g id="' + id + 'X" opacity="0"><path d="M60 40 L340 300 M340 40 L60 300" stroke="' + PAPER + '" stroke-width="54" stroke-linecap="round"/><path d="M60 40 L340 300 M340 40 L60 300" stroke="' + RED + '" stroke-width="32" stroke-linecap="round"/></g>' : '') +
        '</svg>' + (c.lbl ? '<div style="font-family:Pop;font-weight:600;font-size:44px;line-height:1.2;color:' + INK + ';margin-top:6px">' + c.lbl + '</div>' : '') + '</div></div>');
    }
    PF.O("#" + id, 0, 1, t, 0.06); popIn("#" + id + "In", t, -8, -2);
    if (c.x) {
      PF.O("#" + id + "X", 0, 1, t + 0.32, 0.04);
      tl.fromTo("#" + id + "X", { scale: 2.4, svgOrigin: "200 170" }, { scale: 1, duration: 0.15, ease: "power3.in", immediateRender: false }, t + 0.32);
      PF.punch(t + 0.47, 1.03); shake(t + 0.47, 0.2, 7);
    }
    if (type === "clock") {
      var d = Math.max(1.2, end - t - 0.3), n = Math.max(1, Math.round(d / 0.8));
      tl.fromTo("#mo_jellycClH", { rotation: 0, svgOrigin: "200 130" }, { rotation: 360, duration: d / n, ease: "none", repeat: n - 1, immediateRender: false }, t + 0.2);
      var L = 2 * Math.PI * 80;
      tl.fromTo("#mo_jellycClA", { attr: { "stroke-dasharray": "0 " + L.toFixed(1) } }, { attr: { "stroke-dasharray": L.toFixed(1) + " 0" }, duration: d, ease: "none", immediateRender: false }, t + 0.2);
    }
    if (type === "phone") {
      tl.fromTo("#mo_jellycPhW", { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", yoyo: true, repeat: Math.max(1, Math.floor((end - t - 0.4) / 0.2)) | 1, immediateRender: false }, t + 0.2);
      tl.fromTo("#" + id + "In", { x: -6 }, { x: 6, duration: 0.06, ease: "none", yoyo: true, repeat: 7, immediateRender: false }, t + 0.35);
      PF.S("#" + id + "In", { x: 0 }, t + 0.84);
    }
    R.dirty("jc_" + type, function (tt, dd) { PF.O("#" + id, 1, 0, tt, dd ? 0.15 : 0.01); });
    return null;
  };
})();
