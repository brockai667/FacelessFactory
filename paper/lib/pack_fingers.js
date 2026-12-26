// pack_fingers.js - momenty pre video 065 Why Your Fingers Freeze First (vsetky id zacinaju mo_fi)
// fikitchen kuchyna s namrznutym oknom od snimku 0 (bez dirty); "snow" = za oknom zacne snezit, hrdina vydychne (dirty "fisnow")
// fiopen    "" (hook "@0.0") = velka karta s rukou dole: modre namrznute brusky, vlocka, "?" (nadpis buchne)
//           "frost" = celoplosna inovat blikne, brusky zablikaju; "q" = "?" poskoci, vlocky vyletia; "back" = karta sa vrati (koniec)
//           "shield" = stit "CORE" na hrudi hrdinu (sam zmizne)
// finail    celoplosny zaber na palec (dirty "finail"): "" = otvori sa z karty; "press" = prst jemne tlaci necht, GENTLY;
//           "thumb"/"push" = strihy blizsie; "white" = necht biely + WHITE; "lift" = prst pusti; "watch" = najazd, ruzova sa vracia od korena;
//           "doc" = podlozka DOCTORS' TEST; "exact" = strih; "test" = fajka; "pink" = PINK AGAIN?; "cut" = rez bruskom;
//           "flow" = krv tecie od korena po spicku; "tip" = loziko nechtu ruzove + fajka; "off" = zaber sa zatvori
// fimap     celoplosna mapa tela (dirty "fimap"): "" = otvori sa (o.snow = sneh v pozadi); "arrows" = sipky k rukam a nohm;
//           "far" = FARTHEST FROM HEART; "beat" = srdce buchne; "narrow" = cievy v rukach a nohach sa zuzia; "purpose" = ON PURPOSE;
//           "stream" = krv tecie spat do trupu; "core" = trup zhreje; "shield" = stit nad srdcom; "warm" = KEPT WARM;
//           "zoom" = najazd na ruku; "less" = malo krvi do ruky; "cool" = brusky a potom ruky zmodraju; "shiver" = triasenie;
//           "heat" = iskry tepla; "off" = mapa sa zatvori a vynuluje
// fitouch   hrdina si prilozi brusky k licu (dirty "fitouch"): "" = ruka k licu; "temp" = karta s dvoma teplomermi; "q" = COLDER? (dirty "fiface")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake;
  var INK = "#2b2320", RED = "#d9483b", GRN = "#2f9e5a", YEL = "#ffd34d", PAPER = "#fbf5ea";
  var SK = "#7f5033", SKD = "#56341f", SKL = "#9a6646";
  var NP = "#d99c95", NW = "#f7f1ec", NE = "#efe2d8";
  var TEAL = "#2a9d8f", TEALD = "#1d7469";
  var ICE = "#a6dbf5", ICED = "#3f8fcc", BODY = "#f3b27c", NAVY = "#1d2742";
  function TOT() { return PF.VO.total || 30; }
  function hero() { return C().hero; }
  function txt(x, y, s, size, col, extra, fam) {
    return '<text x="' + x + '" y="' + y + '" style="font-family:' + (fam || "Pop") + ';font-weight:' + (fam ? 700 : 600) + ';font-size:' + size + 'px;text-anchor:middle;fill:' + col + ';' + (extra || "") + '">' + s + '</text>';
  }
  function star(x, y, s, fill, stroke) {
    var q = s * 0.26;
    return '<path d="M' + x + ' ' + (y - s) + ' L' + (x + q) + ' ' + (y - q) + ' L' + (x + s) + ' ' + y + ' L' + (x + q) + ' ' + (y + q) + ' L' + x + ' ' + (y + s) +
      ' L' + (x - q) + ' ' + (y + q) + ' L' + (x - s) + ' ' + y + ' L' + (x - q) + ' ' + (y - q) + ' Z" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"' : '') + '/>';
  }
  function flake(cx, cy, r, col, sw) {                         // snehova vlocka so 6 ramenami
    var s = "", i;
    for (i = 0; i < 6; i++) {
      var a = i * Math.PI / 3, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), mx = cx + r * 0.6 * Math.cos(a), my = cy + r * 0.6 * Math.sin(a);
      var b1 = a + 0.6, b2 = a - 0.6;
      s += 'M' + cx + ' ' + cy + ' L' + x.toFixed(1) + ' ' + y.toFixed(1) +
        ' M' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' L' + (mx + r * 0.3 * Math.cos(b1)).toFixed(1) + ' ' + (my + r * 0.3 * Math.sin(b1)).toFixed(1) +
        ' M' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' L' + (mx + r * 0.3 * Math.cos(b2)).toFixed(1) + ' ' + (my + r * 0.3 * Math.sin(b2)).toFixed(1) + ' ';
    }
    return '<path d="' + s + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
  }
  function knit(pre) {                                          // pletenina: V ocka (rukav) a rebrovanie (manzeta)
    return '<pattern id="' + pre + 'K" width="40" height="36" patternUnits="userSpaceOnUse"><rect width="40" height="36" fill="' + TEAL + '"/>' +
      '<path d="M3 3 L10 16 L17 3 M23 3 L30 16 L37 3 M3 21 L10 34 L17 21 M23 21 L30 34 L37 21" fill="none" stroke="' + TEALD + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></pattern>' +
      '<pattern id="' + pre + 'R" width="30" height="40" patternUnits="userSpaceOnUse"><rect width="30" height="40" fill="' + TEAL + '"/><rect x="19" width="11" height="40" fill="' + TEALD + '"/></pattern>' +
      '<pattern id="' + pre + 'H" width="40" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="30" fill="' + TEAL + '"/><rect y="19" width="40" height="11" fill="' + TEALD + '"/></pattern>';
  }
  function popIn(id, t, rot) {
    PF.S("#" + id, { opacity: 1 }, t);
    tl.fromTo("#" + id + "In", { scale: 0.4, rotation: rot || 6 }, { scale: 1, rotation: (rot || 6) > 0 ? 1.5 : -1.5, duration: 0.35, ease: "back.out(2)", immediateRender: false }, t);
  }
  // papierovy stitok v celoplosnom zabere (sam zmizne v te)
  function tag(parent, t, text, y, te, col, size) {
    var id = H.uid("mo_fiG");
    document.getElementById(parent).insertAdjacentHTML("beforeend",
      '<div id="' + id + '" style="position:absolute;left:0;right:0;top:' + y + 'px;display:flex;justify-content:center;opacity:0;z-index:3">' +
      '<div class="mo-paper" id="' + id + 'In" style="padding:18px 44px;font-size:' + (size || 84) + 'px;line-height:1;white-space:nowrap;color:' + (col || INK) + '">' + text + '</div></div>');
    PF.S("#" + id, { opacity: 1 }, t);
    tl.fromTo("#" + id + "In", { scale: 0.3, rotation: -12 }, { scale: 1, rotation: -3, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
    PF.O("#" + id, 1, 0, Math.max(t + 0.4, te - 0.1), 0.1);
    return id;
  }
  function TE(t, t1, o, def) { return Math.min((t1 || t + 2) - 0.08, t + ((o && o.hold) || def || 9)); }

  // ================= KUCHYNA (od snimku 0, bez undo)
  function buildKitchen() {
    if (st.fik) return;
    st.fik = 1;
    var Hh = hero(), p = Hh.p, m = "", i, rnd = PF.rnd(65), fl = "";
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_fiSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb9dc"/><stop offset="1" stop-color="#dcebf5"/></linearGradient>' +
      '<pattern id="mo_fiTile" width="72" height="72" patternUnits="userSpaceOnUse"><rect width="72" height="72" fill="#cfe0da"/><rect x="4" y="4" width="64" height="64" rx="8" fill="#e6f0ec"/></pattern>' +
      '<clipPath id="mo_fiWinC"><rect x="78" y="318" width="374" height="424" rx="8"/></clipPath>' +
      '<radialGradient id="mo_fiFrG"><stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/><stop offset="0.55" stop-color="#eef8fd" stop-opacity="0.75"/><stop offset="1" stop-color="#eef8fd" stop-opacity="0"/></radialGradient>');
    m += '<rect x="-800" y="-800" width="2800" height="3600" fill="#f2dcb8"/>';
    for (i = 0; i < 16; i++) m += '<rect x="' + (-800 + i * 180) + '" y="-800" width="90" height="1690" fill="#efd3a8" opacity="0.55"/>';
    m += '<rect x="-800" y="886" width="2800" height="240" fill="url(#mo_fiTile)"/>';
    for (i = 0; i < 30; i++) {
      var fx = 86 + Math.floor(rnd() * 360), fy = 318 + Math.floor(rnd() * 424), fr = 4 + Math.floor(rnd() * 5);
      fl += '<circle cx="' + fx + '" cy="' + fy + '" r="' + fr + '" fill="#ffffff"/><circle cx="' + fx + '" cy="' + (fy - 424) + '" r="' + fr + '" fill="#ffffff"/>';
    }
    m += '<rect x="58" y="298" width="414" height="464" rx="18" fill="#8a5d40"/>' +
      '<g clip-path="url(#mo_fiWinC)"><rect x="78" y="318" width="374" height="424" fill="url(#mo_fiSky)"/>' +
      '<path d="M78 650 Q190 590 290 640 Q380 600 452 626 V742 H78 Z" fill="#ffffff"/>' +
      '<path d="M150 650 L190 540 L230 650 Z M160 600 L190 500 L220 600 Z" fill="#2f6b4f"/><path d="M190 500 L172 560 Q190 548 208 560 Z" fill="#ffffff"/>' +
      '<path d="M350 640 L382 556 L414 640 Z M358 600 L382 520 L406 600 Z" fill="#2f6b4f"/><path d="M382 520 L368 568 Q382 558 396 568 Z" fill="#ffffff"/>' +
      '<g id="mo_fiSnow" opacity="0"><g id="mo_fiSnowIn">' + fl + '</g></g>' +
      '<circle cx="78" cy="318" r="150" fill="url(#mo_fiFrG)"/><circle cx="452" cy="318" r="120" fill="url(#mo_fiFrG)"/>' +
      '<circle cx="78" cy="742" r="170" fill="url(#mo_fiFrG)"/><circle cx="452" cy="742" r="150" fill="url(#mo_fiFrG)"/>' +
      '<path d="M84 470 q36 -20 52 -66 q10 -30 44 -36 M86 420 q30 -6 40 -40 M120 330 q14 40 54 50 M380 330 q-6 40 -46 56 M446 640 q-40 -6 -60 -46 M94 640 q40 -10 56 -52 q8 -24 34 -30" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.9"/>' +
      '</g>' +
      '<path d="M265 318 V742 M78 530 H452" stroke="#8a5d40" stroke-width="14"/>' +
      '<rect x="40" y="752" width="450" height="30" rx="8" fill="#a8714a"/>' +
      '<path d="M392 752 L384 700 L444 700 L436 752 Z" fill="#c8623f"/><path d="M414 700 q-30 -50 -8 -78 M414 700 q6 -60 30 -70 M414 700 q30 -30 50 -30" fill="none" stroke="#3f8f5a" stroke-width="12" stroke-linecap="round"/>';
    m += '<rect x="610" y="250" width="560" height="350" rx="12" fill="#c8623f" stroke="#9c4528" stroke-width="10"/>' +
      '<rect x="640" y="280" width="200" height="290" rx="10" fill="#d4734d"/><rect x="870" y="280" width="200" height="290" rx="10" fill="#d4734d"/>' +
      '<rect x="812" y="400" width="12" height="70" rx="6" fill="#f2c94c"/><rect x="886" y="400" width="12" height="70" rx="6" fill="#f2c94c"/>';
    m += '<rect x="-800" y="1124" width="2800" height="40" fill="#a8714a"/><rect x="-800" y="1160" width="2800" height="8" fill="#8a5d40"/>' +
      '<rect x="-800" y="1168" width="2800" height="310" fill="#c8623f"/>';
    for (i = 0; i < 6; i++) m += '<rect x="' + (-60 + i * 250) + '" y="1196" width="220" height="250" rx="10" fill="#d4734d"/><rect x="' + (-60 + i * 250 + 96) + '" y="1214" width="28" height="10" rx="5" fill="#f2c94c"/>';
    m += '<rect x="-800" y="1474" width="2800" height="1400" fill="#4a3226"/>';
    m += '<rect x="150" y="1046" width="90" height="80" rx="14" fill="#f4efe2" stroke="#d9d0bd" stroke-width="6"/><path d="M238 1066 q34 0 34 26 q0 26 -34 26" fill="none" stroke="#d9d0bd" stroke-width="10"/>' +
      '<path d="M182 1076 c-8 -10 -22 0 -12 14 l12 12 l12 -12 c10 -14 -4 -24 -12 -14 Z" fill="' + RED + '"/>' +
      '<path d="M830 1124 Q820 1010 900 1000 Q980 1010 970 1124 Z" fill="#f6c343" stroke="#c99a1e" stroke-width="8"/><path d="M968 1050 q44 -10 54 -50" fill="none" stroke="#c99a1e" stroke-width="12" stroke-linecap="round"/>' +
      '<rect x="870" y="980" width="60" height="22" rx="10" fill="#3a3f4a"/>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_fiKit">' + m + '</g>');
  }
  M.fikitchen = function (t, mode, t1, o) {
    o = o || {}; buildKitchen();
    if (mode === "snow") {
      var TT = TOT(), per = 2.2, n = Math.max(1, Math.ceil((TT - t) / per));
      PF.O("#mo_fiSnow", 0, 1, t, 0.25);
      tl.fromTo("#mo_fiSnowIn", { y: 0 }, { y: 424, duration: per, ease: "none", repeat: n - 1, immediateRender: false }, t);
      PF.punch(t + 0.05, 1.02);
      R.dirty("fisnow", function (tt, d) { PF.O("#mo_fiSnow", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    return null;
  };

  // ================= KARTA S RUKOU (hak, snimok 0 = posledny snimok)
  var OCX = 540, OCY = 1316;
  function buildOpen() {
    if (st.fio) return;
    st.fio = 1;
    var F = [[430, 84, 760, 52], [440, 142, 805, 52], [440, 200, 790, 50], [430, 256, 722, 42]], fing = "", nails = "", tips = "";
    F.forEach(function (f) {
      var x = f[0], y = f[1], x2 = f[2], h = f[3];
      fing += '<rect x="' + x + '" y="' + y + '" width="' + (x2 - x) + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + SK + '" stroke="' + SKD + '" stroke-width="6"/>' +
        '<path d="M' + (x + 160) + ' ' + (y + 12) + ' q9 ' + (h / 2 - 12) + ' 0 ' + (h - 24) + ' M' + (x + 182) + ' ' + (y + 14) + ' q9 ' + (h / 2 - 14) + ' 0 ' + (h - 28) + '" stroke="' + SKD + '" stroke-width="4" fill="none" opacity="0.7"/>';
      nails += '<rect x="' + (x2 - 66) + '" y="' + (y + 9) + '" width="52" height="' + (h - 18) + '" rx="' + ((h - 18) / 2) + '" fill="#c9a09a" stroke="' + SKD + '" stroke-width="3"/>';
      tips += '<rect x="' + (x2 - 175) + '" y="' + (y + 3) + '" width="172" height="' + (h - 6) + '" rx="' + (h / 2 - 3) + '" fill="url(#mo_fiTipG)"/>';
    });
    var thumb = '<g transform="rotate(-7 300 92)"><rect x="300" y="40" width="240" height="56" rx="28" fill="' + SK + '" stroke="' + SKD + '" stroke-width="6"/>' +
      '<rect x="472" y="50" width="54" height="36" rx="18" fill="#c9a09a" stroke="' + SKD + '" stroke-width="3"/>' +
      '<rect x="365" y="43" width="172" height="50" rx="25" fill="url(#mo_fiTipG)"/></g>';
    var sp = star(800, 66, 24, "#ffffff", ICED) + star(850, 176, 20, "#ffffff", ICED) + star(832, 240, 22, "#ffffff", ICED) + star(760, 306, 16, "#ffffff", ICED) + star(566, 22, 18, "#ffffff", ICED);
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_fiFr" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0">' +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">' +
      '<defs><radialGradient id="mo_fiFrG2"><stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/><stop offset="0.5" stop-color="#dff2fc" stop-opacity="0.8"/><stop offset="1" stop-color="#bfe3f7" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="0" cy="0" r="520" fill="url(#mo_fiFrG2)"/><circle cx="1080" cy="0" r="520" fill="url(#mo_fiFrG2)"/>' +
      '<circle cx="0" cy="1500" r="560" fill="url(#mo_fiFrG2)"/><circle cx="1080" cy="1500" r="560" fill="url(#mo_fiFrG2)"/>' +
      '<circle cx="0" cy="760" r="360" fill="url(#mo_fiFrG2)"/><circle cx="1080" cy="760" r="360" fill="url(#mo_fiFrG2)"/>' +
      '<path d="M20 300 q80 -40 110 -140 q20 -60 90 -80 M40 520 q90 -10 130 -120 M1060 300 q-80 -40 -110 -140 q-20 -60 -90 -80 M1040 520 q-90 -10 -130 -120 M30 1200 q100 0 150 -110 M1050 1200 q-100 0 -150 -110" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.9"/>' +
      flake(150, 200, 60, "#ffffff", 9) + flake(930, 230, 70, "#ffffff", 9) + flake(120, 1180, 56, "#ffffff", 8) + flake(960, 1150, 64, "#ffffff", 9) +
      '</svg></div>' +
      '<div id="mo_fiO" style="position:absolute;left:110px;top:1146px;width:860px;height:340px;opacity:0">' +
      '<div id="mo_fiOIn" style="position:absolute;left:0;top:0;width:860px;height:340px;border-radius:40px;background:' + PAPER + ';box-shadow:0 10px 0 rgba(90,42,26,.3)">' +
      '<svg viewBox="0 0 860 340" width="860" height="340" style="position:absolute;left:0;top:0;width:860px;height:340px;overflow:visible">' +
      '<defs>' + knit("mo_fiO") +
      '<linearGradient id="mo_fiTipG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + ICE + '" stop-opacity="0"/><stop offset="0.5" stop-color="' + ICE + '" stop-opacity="0.8"/><stop offset="1" stop-color="#eef9ff" stop-opacity="0.97"/></linearGradient></defs>' +
      '<rect x="16" y="64" width="196" height="236" rx="30" fill="url(#mo_fiOH)" stroke="' + TEALD + '" stroke-width="6"/>' +
      '<path d="M190 96 Q176 80 210 80 L450 80 Q492 86 492 140 L492 230 Q492 290 450 292 L210 292 Q176 292 190 270 Z" fill="' + SK + '" stroke="' + SKD + '" stroke-width="6"/>' +
      '<path d="M250 130 q60 -10 120 0 M250 200 q60 10 120 0" fill="none" stroke="' + SKL + '" stroke-width="6" stroke-linecap="round" opacity="0.6"/>' +
      fing + thumb + nails + '<g id="mo_fiOTips">' + tips + '</g>' +
      '<g id="mo_fiOSp">' + sp + '</g>' +
      '<g id="mo_fiOFk"><circle cx="70" cy="18" r="66" fill="' + ICED + '" stroke="' + PAPER + '" stroke-width="8"/>' + flake(70, 18, 44, "#ffffff", 8) + '</g>' +
      '</svg></div>' +
      '<div id="mo_fiOQ" style="position:absolute;left:700px;top:-104px;width:170px;height:170px;border-radius:50%;background:' + RED + ';border:8px solid ' + PAPER + ';box-sizing:border-box;' +
      'font-family:Pop;font-weight:600;font-size:118px;line-height:150px;text-align:center;color:' + PAPER + '">?</div>' +
      '</div>');
  }
  function frostFlash(t) {
    tl.fromTo("#mo_fiFr", { opacity: 0 }, { opacity: 0.95, duration: 0.08, ease: "power2.out", immediateRender: false }, t);
    tl.fromTo("#mo_fiFr", { opacity: 0.95 }, { opacity: 0, duration: 0.45, ease: "power1.in", immediateRender: false }, t + 0.32);
  }
  M.fiopen = function (t, mode, t1, o) {
    o = o || {}; buildKitchen(); buildOpen(); var Hh = hero(), TT = TOT();
    if (mode === "frost") {
      frostFlash(t);
      tl.fromTo("#mo_fiOTips", { opacity: 1 }, { opacity: 0.35, duration: 0.09, yoyo: true, repeat: 3, immediateRender: false }, t);
      tl.fromTo("#mo_fiOIn", { rotation: -1.5 }, { rotation: 1.5, duration: 0.05, yoyo: true, repeat: 5, immediateRender: false }, t + 0.05);
      tl.fromTo("#mo_fiOSp", { scale: 1, svgOrigin: "800 190" }, { scale: 1.35, svgOrigin: "800 190", duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, t);
      PF.punch(t + 0.05, 1.035);
      return null;
    }
    if (mode === "q") {
      tl.fromTo("#mo_fiOQ", { scale: 1, rotation: 0 }, { scale: 1.45, rotation: 14, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      tl.fromTo("#mo_fiOIn", { scale: 1 }, { scale: 1.08, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      var D = [[-420, -620], [-150, -760], [180, -720], [430, -560], [-470, -260], [470, -230]], i;
      for (i = 0; i < D.length; i++) {
        var id = H.uid("mo_fiB");
        UI().insertAdjacentHTML("beforeend", '<div id="' + id + '" style="position:absolute;left:470px;top:1230px;width:140px;height:140px;opacity:0">' +
          '<svg viewBox="0 0 140 140" width="140" height="140" style="position:absolute;left:0;top:0;width:140px;height:140px;overflow:visible">' +
          '<circle cx="70" cy="70" r="62" fill="' + ICED + '" stroke="#ffffff" stroke-width="6"/>' + flake(70, 70, 42, "#ffffff", 8) + '</svg></div>');
        PF.S("#" + id, { opacity: 1 }, t);
        tl.fromTo("#" + id, { x: 0, y: 0, scale: 0.3, rotation: 0 }, { x: D[i][0], y: D[i][1], scale: 1, rotation: 120, duration: 0.55, ease: "power2.out", immediateRender: false }, t);
        PF.O("#" + id, 1, 0, t + 0.5, 0.2);
      }
      Hh.look(0, 12, t, 0.15); Hh.look(0, 0, t + 0.65, 0.2);
      PF.punch(t + 0.05, 1.04);
      return null;
    }
    if (mode === "back") {
      popIn("mo_fiO", t, -6);
      PF.S("#mo_fiOTips", { opacity: 1 }, t);
      tl.fromTo("#mo_fiOQ", { scale: 0.2 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 0.15);
      frostFlash(t + 0.05);
      Hh.look(0, 12, t + 0.1, 0.15); Hh.look(0, 0, t + 0.9, 0.2);
      R.dirty("fiopen", function () {});
      return null;
    }
    if (mode === "shield") {
      var sid = H.uid("mo_fiSh"), e = Math.min((t1 || t + 2) - 0.1, t + 1.3);
      UI().insertAdjacentHTML("beforeend", '<div id="' + sid + '" style="position:absolute;left:413px;top:860px;width:280px;height:300px;opacity:0">' +
        '<svg viewBox="0 0 280 300" width="280" height="300" style="position:absolute;left:0;top:0;width:280px;height:300px;overflow:visible">' +
        '<circle id="' + sid + 'R" cx="140" cy="140" r="120" fill="none" stroke="' + YEL + '" stroke-width="12"/>' +
        '<path d="M140 18 L250 58 Q252 196 140 272 Q28 196 30 58 Z" fill="' + YEL + '" stroke="' + INK + '" stroke-width="9" stroke-linejoin="round"/>' +
        '<path d="M140 168 C 96 134 108 96 128 98 C 136 99 139 106 140 112 C 141 106 144 99 152 98 C 172 96 184 134 140 168 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="5"/>' +
        txt(140, 228, "CORE", 44, INK) + '</svg></div>');
      PF.S("#" + sid, { opacity: 1 }, t);
      tl.fromTo("#" + sid, { scale: 0.2, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
      tl.fromTo("#" + sid + "R", { scale: 0.8, opacity: 1, svgOrigin: "140 140" }, { scale: 1.8, opacity: 0, svgOrigin: "140 140", duration: 0.6, ease: "power2.out", immediateRender: false }, t + 0.2);
      PF.O("#" + sid, 1, 0, e, 0.15);
      PF.punch(t + 0.1, 1.035);
      return null;
    }
    PF.S("#mo_fiO", { opacity: 1 }, 0);
    tl.fromTo("#mo_fiOIn", { scale: 1.2, rotation: -5 }, { scale: 1, rotation: -1.5, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, 0);
    tl.fromTo("#hookIn", { scale: 1.25 }, { scale: 1, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, 0);
    tl.fromTo("#mo_fiOQ", { scale: 1.5, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, 0.12);
    PF.punch(0.05, 1.03);
    if (TT > 3) {
      tl.fromTo("#mo_fiOFk", { rotation: 0, svgOrigin: "70 18" }, { rotation: 60 * Math.max(1, Math.round(TT / 4)), svgOrigin: "70 18", duration: TT, ease: "none", immediateRender: false }, 0);
      var pr = PF.loopPeriod(1.2), nn = Math.max(1, Math.round(TT / pr));
      tl.fromTo("#mo_fiOSp", { opacity: 1 }, { opacity: 0.45, duration: pr / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * nn - 1, immediateRender: false }, 0);
    }
    R.dirty("fiopen", function () {});
    return null;
  };

  // ================= CELOPLOSNY PALEC
  var NV = { wide: { s: 1, x: 0, y: 0 }, mid: { s: 1.2, x: 0, y: 40 }, thumb: { s: 1.4, x: 0, y: 70 }, near: { s: 1.75, x: 0, y: 110 }, tight: { s: 2.05, x: 0, y: 150 } }, NORG = "540 730";
  function nview(t, name, dur) {
    var a = st.fiZ || NV.wide, b = NV[name];
    tl.fromTo("#mo_fiZ", { scale: a.s, x: a.x, y: a.y, svgOrigin: NORG }, { scale: b.s, x: b.x, y: b.y, svgOrigin: NORG, duration: dur == null ? 0.14 : dur, ease: "power3.out", immediateRender: false }, t);
    st.fiZ = b;
  }
  var NAILD = "M432 880 L432 690 Q432 575 540 575 Q648 575 648 690 L648 880 Q540 905 432 880 Z";
  function buildNail() {
    if (st.fin) return;
    st.fin = 1;
    var bg = '<rect x="-600" y="-600" width="2280" height="3120" fill="#e8d2ae"/>' +
      '<circle cx="180" cy="260" r="260" fill="#eef5f7" opacity="0.8"/><circle cx="180" cy="260" r="150" fill="#ffffff" opacity="0.7"/>' +
      '<circle cx="900" cy="420" r="150" fill="#f3e2c4"/><circle cx="980" cy="1100" r="200" fill="#e0c39a" opacity="0.7"/><circle cx="90" cy="1000" r="170" fill="#f0dcbb"/>' +
      '<circle cx="840" cy="260" r="60" fill="#f6c343" opacity="0.5"/><circle cx="260" cy="1300" r="90" fill="#d4734d" opacity="0.35"/>';
    var curls = '';
    [[640, 1130], [640, 1238], [640, 1346], [630, 1454]].forEach(function (c, i) {
      curls += '<rect x="' + c[0] + '" y="' + c[1] + '" width="' + (240 - i * 12) + '" height="104" rx="52" fill="' + SK + '" stroke="' + SKD + '" stroke-width="9"/>' +
        '<path d="M' + (c[0] + 170 - i * 12) + ' ' + (c[1] + 18) + ' q18 34 0 68" fill="none" stroke="' + SKD + '" stroke-width="6" opacity="0.6"/>';
    });
    var hand =
      '<rect x="120" y="1640" width="840" height="700" fill="url(#mo_fiNK)"/>' +
      '<rect x="150" y="1520" width="780" height="170" rx="40" fill="url(#mo_fiNR)" stroke="' + TEALD + '" stroke-width="8"/>' +
      '<path d="M250 1580 Q210 1240 340 1110 L700 1110 Q860 1150 870 1400 Q870 1560 800 1590 Z" fill="' + SK + '" stroke="' + SKD + '" stroke-width="10"/>' +
      curls +
      '<path d="M388 1250 L388 700 Q388 516 540 516 Q692 516 692 700 L692 1190 Q692 1260 610 1276 Z" fill="' + SK + '" stroke="' + SKD + '" stroke-width="10" stroke-linejoin="round"/>' +
      '<path d="M410 1010 q130 34 260 0 M420 1040 q120 26 240 0" fill="none" stroke="' + SKD + '" stroke-width="6" opacity="0.55"/>' +
      '<path d="M412 700 Q414 600 470 556" fill="none" stroke="' + SKL + '" stroke-width="12" stroke-linecap="round" opacity="0.7"/>' +
      '<path id="mo_fiNB" d="' + NAILD + '" fill="' + NP + '"/>' +
      '<path d="M470 880 Q470 826 540 826 Q610 826 610 880 Q540 893 470 880 Z" fill="#e8bfb8"/>' +
      '<g clip-path="url(#mo_fiNWc)"><path id="mo_fiNW" d="' + NAILD + '" fill="' + NW + '" opacity="0"/></g>' +
      '<path d="M432 690 Q432 575 540 575 Q648 575 648 690 Q540 642 432 690 Z" fill="' + NE + '"/>' +
      '<path d="' + NAILD + '" fill="none" stroke="' + SKD + '" stroke-width="7"/>' +
      '<path d="M432 880 Q540 916 648 880" fill="none" stroke="' + SKD + '" stroke-width="9" stroke-linecap="round"/>' +
      '<ellipse cx="600" cy="720" rx="20" ry="70" fill="#ffffff" opacity="0.35"/>';
    var finger =
      '<g transform="translate(618 640) rotate(36)"><g id="mo_fiFm">' +
      '<rect x="-150" y="-1700" width="300" height="760" fill="url(#mo_fiNK)"/>' +
      '<rect x="-175" y="-1010" width="350" height="140" rx="30" fill="url(#mo_fiNR)" stroke="' + TEALD + '" stroke-width="8"/>' +
      '<rect x="-160" y="-900" width="320" height="380" rx="120" fill="' + SK + '" stroke="' + SKD + '" stroke-width="10"/>' +
      '<rect x="-66" y="-640" width="132" height="672" rx="66" fill="' + SK + '" stroke="' + SKD + '" stroke-width="10"/>' +
      '<path d="M-50 -330 q50 16 100 0 M-50 -300 q50 14 100 0" fill="none" stroke="' + SKD + '" stroke-width="6" opacity="0.6"/>' +
      '<path d="M-44 -170 L-44 -30 Q-44 6 0 10 Q44 6 44 -30 L44 -170 Q0 -186 -44 -170 Z" fill="#c9938c" stroke="' + SKD + '" stroke-width="5"/>' +
      '</g></g>';
    var ring = '<g id="mo_fiRing" opacity="0"><ellipse cx="540" cy="735" rx="168" ry="205" fill="none" stroke="' + RED + '" stroke-width="9" stroke-dasharray="22 14"/></g>';
    var loops = "", loopsR = "", i;
    for (i = 0; i < 4; i++) {
      var lx = 450 + i * 100, dl = "M" + lx + " 1000 C" + lx + " 820 " + lx + " 720 " + (lx + 22) + " 668 C" + (lx + 44) + " 720 " + (lx + 44) + " 820 " + (lx + 44) + " 1000";
      loops += '<path d="' + dl + '" fill="none" stroke="#b99088" stroke-width="13" stroke-linecap="round"/>';
      loopsR += '<path id="mo_fiXL' + i + '" d="' + dl + '" fill="none" stroke="' + RED + '" stroke-width="13" stroke-linecap="round" opacity="0"/>';
    }
    var dots = "";
    for (i = 0; i < 5; i++) dots += '<circle id="mo_fiXD' + i + '" cx="80" cy="1000" r="11" fill="#ffb3a8" stroke="#ffffff" stroke-width="3" opacity="0"/>';
    var cut =
      '<defs><clipPath id="mo_fiXc"><circle id="mo_fiXcc" cx="540" cy="860" r="0"/></clipPath></defs>' +
      '<g id="mo_fiX" opacity="0" clip-path="url(#mo_fiXc)">' +
      '<circle cx="540" cy="860" r="492" fill="' + PAPER + '"/><circle cx="540" cy="860" r="470" fill="#f4e4d3" stroke="' + INK + '" stroke-width="6"/>' +
      '<g clip-path="url(#mo_fiXc2)">' +
      '<path d="M40 598 L640 598 Q968 598 988 860 Q968 1122 640 1122 L40 1122 Z" fill="' + SK + '"/>' +
      '<path d="M40 640 L630 640 Q922 640 940 860 Q922 1080 630 1080 L40 1080 Z" fill="#e3a493"/>' +
      '<path d="M40 790 L560 790 Q664 800 672 872 Q664 958 560 960 L40 960 Z" fill="#f3e8d2" stroke="#d6c3a2" stroke-width="6"/>' +
      '<path id="mo_fiXbed" d="M400 604 L800 604 Q868 610 904 654 L886 686 Q848 642 792 640 L400 640 Z" fill="#efdcd6"/>' +
      '<path d="M400 572 L800 572 Q884 578 926 642 L902 654 Q862 606 800 604 L400 604 Z" fill="#f6efe9" stroke="#cbbab0" stroke-width="5"/>' +
      '<path d="M40 1000 L600 1000 Q760 1000 846 900" fill="none" stroke="#b99088" stroke-width="16" stroke-linecap="round"/>' + loops +
      '<path id="mo_fiXA" d="M40 1000 L600 1000 Q760 1000 846 900" fill="none" stroke="' + RED + '" stroke-width="16" stroke-linecap="round" opacity="0"/>' + loopsR + dots +
      txt(610, 548, "NAIL", 40, INK, "letter-spacing:3px", "Hand") + txt(300, 890, "BONE", 36, "#a08a6a", "letter-spacing:3px", "Hand") +
      '</g>' +
      '<g id="mo_fiXok" opacity="0"><circle cx="830" cy="500" r="56" fill="' + GRN + '" stroke="#ffffff" stroke-width="8"/><path d="M802 500 L822 522 L860 478" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '</g>';
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_fiN" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;overflow:hidden">' +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">' +
      '<defs>' + knit("mo_fiN") + '<clipPath id="mo_fiNWc"><rect id="mo_fiNWr" x="420" y="560" width="240" height="360"/></clipPath>' +
      '<clipPath id="mo_fiXc2"><circle cx="540" cy="860" r="467"/></clipPath></defs>' +
      '<g id="mo_fiZ">' + bg + hand + finger + ring + '</g>' + cut +
      '</svg></div>');
    document.getElementById("mo_fiN").insertAdjacentHTML("beforeend",
      '<div id="mo_fiDoc" style="position:absolute;left:600px;top:1060px;width:440px;height:420px;opacity:0;z-index:2">' +
      '<div id="mo_fiDocIn" style="position:absolute;left:0;top:0;width:440px;height:420px">' +
      '<svg viewBox="0 0 440 420" width="440" height="420" style="position:absolute;left:0;top:0;width:440px;height:420px;overflow:visible">' +
      '<rect x="10" y="20" width="420" height="396" rx="26" fill="#a8714a" stroke="' + INK + '" stroke-width="7"/>' +
      '<rect x="36" y="56" width="368" height="340" rx="10" fill="' + PAPER + '"/>' +
      '<rect x="150" y="0" width="140" height="60" rx="16" fill="#b9c3cc" stroke="' + INK + '" stroke-width="6"/>' +
      txt(220, 126, "DOCTORS&#8217; TEST", 40, RED, "letter-spacing:2px", "Hand") +
      '<path d="M80 176 h40 M80 236 h40 M80 296 h40" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M140 176 h220 M140 236 h190 M140 296 h210" stroke="#cbbfae" stroke-width="12" stroke-linecap="round"/>' +
      '<rect x="66" y="330" width="300" height="12" rx="6" fill="#cbbfae"/>' +
      '<g id="mo_fiDocOk" opacity="0"><circle cx="330" cy="300" r="62" fill="' + GRN + '" stroke="#ffffff" stroke-width="8"/><path d="M300 300 L322 324 L364 276" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '</svg></div></div>');
  }
  M.finail = function (t, mode, t1, o) {
    o = o || {}; buildKitchen(); buildOpen(); buildNail();
    if (mode === "press") {
      nview(t, "mid", 0.06);
      tl.fromTo("#mo_fiFm", { y: -900 }, { y: 0, duration: 0.32, ease: "power3.out", immediateRender: false }, t);
      tl.fromTo("#mo_fiFm", { y: 0 }, { y: 12, duration: 0.3, ease: "power2.inOut", immediateRender: false }, t + 0.42);
      tl.fromTo("#mo_fiNW", { opacity: 0 }, { opacity: 1, duration: 1.3, ease: "power1.in", immediateRender: false }, t + 0.4);
      tag("mo_fiN", t + 0.1, "GENTLY", 1170, TE(t, t1, o, 1.6), TEALD, 80);
      PF.punch(t + 0.32, 1.02);
      return null;
    }
    if (mode === "thumb") {
      nview(t, "thumb", 0.06); PF.punch(t + 0.05, 1.02);
      PF.S("#mo_fiRing", { opacity: 1 }, t);
      tl.fromTo("#mo_fiRing", { scale: 0.3, rotation: -60, svgOrigin: "540 735" }, { scale: 1, rotation: 0, svgOrigin: "540 735", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t);
      return null;
    }
    if (mode === "push") { nview(t, "near", 0.16); PF.punch(t + 0.05, 1.02); return null; }
    if (mode === "white") {
      tl.to("#mo_fiNW", { opacity: 1, duration: 0.08 }, t);
      nview(t, "near", 0.06);
      tl.fromTo("#mo_fiRing", { scale: 1, svgOrigin: "540 735" }, { scale: 1.12, svgOrigin: "540 735", duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, t);
      tag("mo_fiN", t, "WHITE", 250, TE(t, t1, o, 9), INK, 96);
      PF.punch(t + 0.05, 1.03);
      return null;
    }
    if (mode === "lift") {
      tl.fromTo("#mo_fiFm", { y: 12 }, { y: -900, duration: 0.3, ease: "power2.in", immediateRender: false }, t);
      PF.O("#mo_fiRing", 1, 0, t, 0.1);
      nview(t + 0.05, "thumb", 0.06);
      PF.punch(t + 0.1, 1.025);
      return null;
    }
    if (mode === "watch") {
      nview(t, "tight", 0.3);
      tl.fromTo("#mo_fiNWr", { attr: { height: 360 } }, { attr: { height: 0 }, duration: 0.9, ease: "power1.inOut", immediateRender: false }, t + 0.25);
      PF.punch(t + 0.25, 1.02);
      return null;
    }
    if (mode === "doc") {
      nview(t, "wide", 0.06);
      PF.S("#mo_fiDoc", { opacity: 1 }, t);
      tl.fromTo("#mo_fiDocIn", { x: 460, rotation: 18 }, { x: 0, rotation: 4, duration: 0.32, ease: "back.out(1.6)", immediateRender: false }, t);
      PF.punch(t + 0.3, 1.03); shake(t + 0.3, 0.2, 6);
      return null;
    }
    if (mode === "exact") {
      nview(t, "wide", 0.16);
      tl.fromTo("#mo_fiDocIn", { scale: 1 }, { scale: 1.1, duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, t);
      PF.punch(t + 0.05, 1.025);
      return null;
    }
    if (mode === "test") {
      PF.S("#mo_fiDocOk", { opacity: 1 }, t);
      nview(t, "thumb", 0.06);
      tl.fromTo("#mo_fiDocOk", { scale: 2.4, svgOrigin: "330 300" }, { scale: 1, svgOrigin: "330 300", duration: 0.22, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.22, 1.035); shake(t + 0.22, 0.2, 7);
      return null;
    }
    if (mode === "pink") {
      PF.O("#mo_fiDoc", 1, 0, t, 0.12);
      nview(t, "near", 0.06);
      tl.fromTo("#mo_fiNB", { fill: NP }, { fill: "#ef8f8a", duration: 0.15, yoyo: true, repeat: 3, immediateRender: false }, t + 0.1);
      tag("mo_fiN", t + 0.05, "PINK AGAIN?", 240, TE(t, t1, o, 0.85), "#c2405a", 92);
      PF.punch(t + 0.05, 1.03);
      return null;
    }
    if (mode === "cut") {
      PF.S("#mo_fiX", { opacity: 1 }, t);
      tl.fromTo("#mo_fiXcc", { attr: { r: 0 } }, { attr: { r: 500 }, duration: 0.35, ease: "power2.out", immediateRender: false }, t);
      PF.punch(t + 0.3, 1.025);
      return null;
    }
    if (mode === "flow") {
      var i;
      PF.S("#mo_fiXA", { opacity: 1 }, t);
      PF.draw("mo_fiXA", t, 0.55, "power1.inOut");
      for (i = 0; i < 4; i++) { PF.S("#mo_fiXL" + i, { opacity: 1 }, t + 0.25 + i * 0.12); PF.draw("mo_fiXL" + i, t + 0.25 + i * 0.12, 0.35, "power1.out"); }
      for (i = 0; i < 5; i++) {
        PF.S("#mo_fiXD" + i, { opacity: 1 }, t + i * 0.18);
        tl.fromTo("#mo_fiXD" + i, { attr: { cx: 60 } }, { attr: { cx: 600 }, duration: 0.7, ease: "none", immediateRender: false }, t + i * 0.18);
        PF.S("#mo_fiXD" + i, { opacity: 0 }, t + i * 0.18 + 0.7);
      }
      tag("mo_fiN", t + 0.15, "BLOOD FLOWS BACK", 1290, TE(t, t1, o, 9), RED, 70);
      return null;
    }
    if (mode === "tip") {
      PF.F("#mo_fiXbed", "#efdcd6", "#e8837c", t, 0.3);
      PF.S("#mo_fiXok", { opacity: 1 }, t + 0.2);
      tl.fromTo("#mo_fiXok", { scale: 0.2, svgOrigin: "830 500" }, { scale: 1, svgOrigin: "830 500", duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 0.2);
      PF.punch(t + 0.25, 1.03);
      return null;
    }
    if (mode === "off") {
      tl.fromTo("#mo_fiN", { clipPath: "circle(1300px at 540px 860px)" }, { clipPath: "circle(0px at 540px 860px)", duration: 0.34, ease: "power2.in", immediateRender: false }, t);
      PF.S("#mo_fiN", { opacity: 0, clipPath: "none" }, t + 0.36);
      R.dirty("finail", function () {});
      return null;
    }
    PF.S("#mo_fiN", { opacity: 1 }, t);
    tl.fromTo("#mo_fiN", { clipPath: "circle(0px at " + OCX + "px " + OCY + "px)" }, { clipPath: "circle(2300px at " + OCX + "px " + OCY + "px)", duration: 0.36, ease: "power1.in", immediateRender: false }, t);
    PF.S("#mo_fiN", { clipPath: "none" }, t + 0.38);
    PF.S("#mo_fiO", { opacity: 0 }, t + 0.38);
    PF.S("#mo_fiFm", { y: -900 }, t);
    nview(t, "wide", 0);
    PF.punch(t + 0.3, 1.02);
    R.dirty("finail", function (tt, d) { PF.O("#mo_fiN", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= MAPA TELA (celoplosne)
  var MV = { wide: { s: 1, x: 0, y: 0 }, hand: { s: 1.7, x: -503, y: -90 } }, MORG = "540 960";
  function mtr(v) { return "translate(" + v.x + " " + v.y + ") translate(540 960) scale(" + v.s + ") translate(-540 -960)"; }
  function mview(t, name, dur) {                                  // atribut transform (bez CSS transformov GSAP)
    var a = st.fiMZ || MV.wide, b = MV[name];
    tl.fromTo("#mo_fiMZ", { attr: { transform: mtr(a) } }, { attr: { transform: mtr(b) }, duration: dur == null ? 0.2 : dur, ease: "power3.out", immediateRender: false }, t);
    st.fiMZ = b;
  }
  var HANDS = [[244, 978], [836, 978]], FEET = [[436, 1400], [644, 1400]];
  var DIST = ["M280 880 L250 950", "M800 880 L830 950", "M452 1262 L440 1352", "M628 1262 L640 1352"];
  function mhand(cx, cy, k) {
    var f = "", i;
    for (i = 0; i < 4; i++) f += '<rect x="' + (cx - 44 + i * 23) + '" y="' + (cy + 22) + '" width="20" height="' + (i === 0 || i === 3 ? 54 : 66) + '" rx="10" stroke="' + INK + '" stroke-width="5"/>';
    var tx = k ? cx + 46 : cx - 46;
    return '<g id="mo_fiMP' + k + '" fill="' + BODY + '"><ellipse cx="' + cx + '" cy="' + cy + '" rx="50" ry="46" stroke="' + INK + '" stroke-width="7"/>' +
      '<rect x="' + (tx - 12) + '" y="' + (cy - 30) + '" width="24" height="56" rx="12" transform="rotate(' + (k ? -30 : 30) + ' ' + tx + ' ' + cy + ')" stroke="' + INK + '" stroke-width="5"/></g>' +
      '<g id="mo_fiMT' + k + '" fill="' + BODY + '">' + f + '</g>';
  }
  function mfoot(cx, cy, k) {
    var toes = "", i;
    for (i = 0; i < 4; i++) toes += '<circle cx="' + (cx + (k ? 30 + i * 4 - 60 + i * 22 : -(30 + i * 4) + 60 - i * 22)) + '" cy="' + (cy - 30 + i * 2) + '" r="' + (13 - i) + '" stroke="' + INK + '" stroke-width="4"/>';
    return '<g id="mo_fiMF' + k + '" fill="' + BODY + '"><ellipse cx="' + cx + '" cy="' + cy + '" rx="72" ry="38" stroke="' + INK + '" stroke-width="7"/></g>' +
      '<g id="mo_fiMX' + k + '" fill="' + BODY + '">' + toes + '</g>';
  }
  function buildMap() {
    if (st.fim) return;
    st.fim = 1;
    var grid = "", i, rnd = PF.rnd(165), sn = "";
    for (i = 0; i < 13; i++) grid += '<path d="M' + (i * 90) + ' 0 V1920" stroke="#28355a" stroke-width="3"/>';
    for (i = 0; i < 22; i++) grid += '<path d="M0 ' + (i * 90) + ' H1080" stroke="#28355a" stroke-width="3"/>';
    for (i = 0; i < 26; i++) {
      var sx = Math.floor(rnd() * 1080), sy = Math.floor(rnd() * 1920), sr = 5 + Math.floor(rnd() * 6);
      sn += '<circle cx="' + sx + '" cy="' + sy + '" r="' + sr + '" fill="#ffffff" opacity="0.55"/><circle cx="' + sx + '" cy="' + (sy - 1920) + '" r="' + sr + '" fill="#ffffff" opacity="0.55"/>';
    }
    var limb = function (d) { return '<path d="' + d + '" stroke="' + INK + '" stroke-width="100" stroke-linecap="round" fill="none"/><path d="' + d + '" stroke="' + BODY + '" stroke-width="84" stroke-linecap="round" fill="none"/>'; };
    var LIMBS = ["M412 582 L258 920", "M668 582 L822 920", "M490 900 L442 1350", "M590 900 L638 1350"];
    var body =
      LIMBS.map(limb).join("") +
      '<path d="M398 566 Q398 518 452 512 L628 512 Q682 518 682 566 L662 930 Q642 966 540 966 Q438 966 418 930 Z" fill="' + BODY + '" stroke="' + INK + '" stroke-width="9"/>' +
      '<rect x="504" y="462" width="72" height="66" fill="' + BODY + '" stroke="' + INK + '" stroke-width="8"/>' +
      '<circle cx="540" cy="404" r="94" fill="' + BODY + '" stroke="' + INK + '" stroke-width="9"/>' +
      mhand(HANDS[0][0], HANDS[0][1], 0) + mhand(HANDS[1][0], HANDS[1][1], 1) + mfoot(FEET[0][0], FEET[0][1], 0) + mfoot(FEET[1][0], FEET[1][1], 1) +
      '<ellipse id="mo_fiMG" cx="540" cy="730" rx="150" ry="215" fill="url(#mo_fiMGg)" opacity="0"/>';
    var ves =
      '<path d="M566 640 Q640 560 668 596 L800 880" fill="none" stroke="' + RED + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M556 640 Q450 556 412 596 L280 880" fill="none" stroke="' + RED + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M566 690 L566 880 Q566 914 594 930 L628 1262" fill="none" stroke="' + RED + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M552 690 L552 880 Q552 914 486 930 L452 1262" fill="none" stroke="' + RED + '" stroke-width="12" stroke-linecap="round"/>' +
      DIST.map(function (d, k) { return '<path id="mo_fiMd' + k + '" d="' + d + '" fill="none" stroke="' + RED + '" stroke-width="12" stroke-linecap="round"/>'; }).join("");
    var heart = '<g id="mo_fiMH"><path d="M562 700 C 492 652 510 592 540 594 C 552 595 559 605 562 614 C 565 605 572 595 584 594 C 614 592 632 652 562 700 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="6"/></g>' +
      '<circle id="mo_fiMHr" cx="562" cy="648" r="60" fill="none" stroke="#ff8a7a" stroke-width="10" opacity="0"/>';
    var AR = ["M498 548 Q300 600 186 950", "M626 548 Q820 600 896 950", "M500 990 Q400 1180 360 1400", "M580 990 Q680 1180 720 1400"], arr = "";
    AR.forEach(function (d, k) { arr += '<path id="mo_fiMA' + k + '" d="' + d + '" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/>'; });
    var rings = "";
    HANDS.concat(FEET).forEach(function (c) { rings += '<circle cx="' + c[0] + '" cy="' + (c[1] + 8) + '" r="96" fill="none" stroke="' + YEL + '" stroke-width="9" stroke-dasharray="20 13"/>'; });
    var CL = [[265, 915, -24], [815, 915, 24], [446, 1307, -8], [634, 1307, 8]], clamps = "";
    CL.forEach(function (c) {
      clamps += '<g transform="translate(' + c[0] + ' ' + c[1] + ') rotate(' + c[2] + ')"><path d="M-62 -16 L-24 0 L-62 16 M62 -16 L24 0 L62 16" fill="none" stroke="' + YEL + '" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>';
    });
    var mdots = "";
    for (i = 0; i < 12; i++) mdots += '<circle id="mo_fiMD' + i + '" cx="0" cy="0" r="14" fill="#ff6b5b" stroke="#ffffff" stroke-width="4" opacity="0"/>';
    var vib = '<path d="M150 700 l-24 24 l24 24 l-24 24 M930 700 l24 24 l-24 24 l24 24 M330 1150 l-24 24 l24 24 l-24 24 M750 1150 l24 24 l-24 24 l24 24 M400 300 l-20 -20 M680 300 l20 -20" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
    var SP = [[300, 760], [780, 760], [470, 1140], [610, 1140], [440, 640], [640, 780], [360, 860], [720, 860]], spk = "";
    SP.forEach(function (c, k) { spk += '<g id="mo_fiMs' + k + '" opacity="0">' + star(c[0], c[1], 30, YEL, "#e0702f") + '</g>'; });
    var frs = "";
    [[200, 1060], [244, 1070], [290, 1062], [790, 1062], [836, 1070], [880, 1060]].forEach(function (c) { frs += star(c[0], c[1], 16, "#ffffff", ICED); });
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_fiM" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;overflow:hidden;background:' + NAVY + '">' +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">' +
      '<defs><radialGradient id="mo_fiMGg"><stop offset="0" stop-color="#ffd34d" stop-opacity="1"/><stop offset="0.55" stop-color="#ff8a3d" stop-opacity="0.85"/><stop offset="1" stop-color="#ff6a2d" stop-opacity="0"/></radialGradient></defs>' +
      grid + '<g id="mo_fiMS" opacity="0"><g id="mo_fiMSIn">' + sn + '</g></g>' +
      '<g id="mo_fiMZ" transform="translate(0 0) translate(540 960) scale(1) translate(-540 -960)"><g id="mo_fiMB">' + body + ves + heart +
      '<g id="mo_fiMAg" opacity="0">' + arr + '</g><g id="mo_fiMR" opacity="0">' + rings + '</g><g id="mo_fiMC" opacity="0">' + clamps + '</g>' +
      '<path id="mo_fiMSh" d="M562 556 L652 590 Q654 708 562 772 Q470 708 472 590 Z" fill="' + YEL + '" fill-opacity="0.35" stroke="' + YEL + '" stroke-width="11" stroke-linejoin="round" opacity="0"/>' +
      mdots + '<g id="mo_fiMFr" opacity="0">' + frs + '</g>' +
      '</g><g id="mo_fiMV" opacity="0">' + vib + '</g><g id="mo_fiMSp">' + spk + '</g></g>' +
      '</svg></div>');
  }
  function mreset(tt) {
    ["#mo_fiMAg", "#mo_fiMR", "#mo_fiMC", "#mo_fiMSh", "#mo_fiMG", "#mo_fiMV", "#mo_fiMFr", "#mo_fiMS", "#mo_fiMHr"].forEach(function (s) { PF.S(s, { opacity: 0 }, tt); });
    var i;
    for (i = 0; i < 12; i++) PF.S("#mo_fiMD" + i, { opacity: 0 }, tt);
    for (i = 0; i < 8; i++) PF.S("#mo_fiMs" + i, { opacity: 0 }, tt);
    for (i = 0; i < 4; i++) PF.S("#mo_fiMd" + i, { attr: { "stroke-width": 12 } }, tt);
    PF.S("#mo_fiMT0, #mo_fiMT1, #mo_fiMP0, #mo_fiMP1, #mo_fiMF0, #mo_fiMF1, #mo_fiMX0, #mo_fiMX1", { fill: BODY }, tt);
    PF.S("#mo_fiMB", { x: 0 }, tt);
    if (st.fiMZ && st.fiMZ !== MV.wide) mview(tt, "wide", 0);
  }
  function hbeat(t, n, per, s) {
    tl.fromTo("#mo_fiMH", { scale: 1, svgOrigin: "562 648" }, { scale: s || 1.18, svgOrigin: "562 648", duration: per / 2, ease: "power2.out", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t);
  }
  function mdot(i, t, a, b, dur) {
    PF.S("#mo_fiMD" + i, { opacity: 1, attr: { cx: a[0], cy: a[1] } }, t);
    tl.fromTo("#mo_fiMD" + i, { attr: { cx: a[0], cy: a[1] } }, { attr: { cx: b[0], cy: b[1] }, duration: dur, ease: "power1.inOut", immediateRender: false }, t);
  }
  M.fimap = function (t, mode, t1, o) {
    o = o || {}; buildMap();
    var e = (t1 || t + 2) - 0.1, i;
    if (mode === "arrows") {
      PF.S("#mo_fiMAg", { opacity: 1 }, t);
      for (i = 0; i < 4; i++) PF.draw("mo_fiMA" + i, t + i * 0.08, 0.35, "power2.out");
      PF.S("#mo_fiMR", { opacity: 1 }, t + 0.35);
      tl.fromTo("#mo_fiMR", { scale: 0.85, svgOrigin: "540 1180" }, { scale: 1, svgOrigin: "540 1180", duration: 0.25, ease: "back.out(2)", immediateRender: false }, t + 0.35);
      tag("mo_fiM", t + 0.05, "HANDS + FEET", 140, TE(t, t1, o, 1.15), INK, 84);
      PF.punch(t + 0.35, 1.02);
      return null;
    }
    if (mode === "far") {
      tag("mo_fiM", t, "FARTHEST FROM HEART", 140, TE(t, t1, o, 9), RED, 72);
      tl.fromTo("#mo_fiMR", { scale: 1, svgOrigin: "540 1180" }, { scale: 1.08, svgOrigin: "540 1180", duration: 0.15, yoyo: true, repeat: 3, immediateRender: false }, t);
      PF.punch(t + 0.05, 1.03);
      return null;
    }
    if (mode === "beat") {
      hbeat(t, 2, 0.36, 1.5);
      PF.S("#mo_fiMHr", { opacity: 1 }, t);
      tl.fromTo("#mo_fiMHr", { attr: { r: 50 }, opacity: 1 }, { attr: { r: 170 }, opacity: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, t);
      PF.punch(t + 0.05, 1.04); shake(t + 0.05, 0.2, 6);
      return null;
    }
    if (mode === "narrow") {
      for (i = 0; i < 4; i++) tl.fromTo("#mo_fiMd" + i, { attr: { "stroke-width": 12 } }, { attr: { "stroke-width": 4 }, duration: 0.35, ease: "power2.inOut", immediateRender: false }, t + 0.1);
      PF.S("#mo_fiMC", { opacity: 1 }, t);
      tl.fromTo("#mo_fiMC", { scale: 1.25, svgOrigin: "540 1100" }, { scale: 1, svgOrigin: "540 1100", duration: 0.3, ease: "power3.out", immediateRender: false }, t);
      tag("mo_fiM", t + 0.05, "NARROW", 140, TE(t, t1, o, 0.45), ICED, 96);
      PF.punch(t + 0.1, 1.03); shake(t + 0.1, 0.2, 6);
      return null;
    }
    if (mode === "purpose") {
      tag("mo_fiM", t, "ON PURPOSE", 140, TE(t, t1, o, 9), GRN, 90);
      tl.fromTo("#mo_fiMC", { opacity: 1 }, { opacity: 0.3, duration: 0.12, yoyo: true, repeat: 3, immediateRender: false }, t);
      PF.punch(t + 0.05, 1.025);
      return null;
    }
    if (mode === "stream") {
      var SRC = [[250, 950], [830, 950], [440, 1352], [640, 1352]], DST = [[500, 680], [600, 700], [520, 790], [580, 800], [540, 860], [500, 740], [610, 760], [560, 720], [520, 860], [590, 860], [470, 800], [630, 820]];
      for (i = 0; i < 12; i++) mdot(i, t + i * 0.07, SRC[i % 4], DST[i], 0.7);
      return null;
    }
    if (mode === "core") {
      PF.S("#mo_fiMG", { opacity: 0 }, t);
      tl.fromTo("#mo_fiMG", { opacity: 0, scale: 0.6, svgOrigin: "540 730" }, { opacity: 0.9, scale: 1, svgOrigin: "540 730", duration: 0.4, ease: "power2.out", immediateRender: false }, t);
      tag("mo_fiM", t + 0.05, "CORE", 140, TE(t, t1, o, 1.0), "#e0702f", 96);
      PF.punch(t + 0.1, 1.025);
      return null;
    }
    if (mode === "shield") {
      PF.S("#mo_fiMSh", { opacity: 1 }, t);
      tl.fromTo("#mo_fiMSh", { scale: 0.3, svgOrigin: "562 660" }, { scale: 1, svgOrigin: "562 660", duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, t);
      hbeat(t + 0.3, 2, 0.4, 1.2);
      tag("mo_fiM", t + 0.05, "HEART + ORGANS", 140, TE(t, t1, o, 1.0), INK, 80);
      PF.punch(t + 0.3, 1.03);
      return null;
    }
    if (mode === "warm") {
      tl.fromTo("#mo_fiMG", { scale: 1, svgOrigin: "540 730" }, { scale: 1.15, svgOrigin: "540 730", duration: 0.18, yoyo: true, repeat: 1, immediateRender: false }, t);
      tag("mo_fiM", t, "KEPT WARM", 140, TE(t, t1, o, 9), "#e0702f", 96);
      PF.punch(t + 0.05, 1.03);
      return null;
    }
    if (mode === "zoom") { mview(t, "hand", 0.3); PF.punch(t + 0.3, 1.02); return null; }
    if (mode === "less") {
      mdot(0, t, [668, 600], [800, 880], 0.6); mdot(1, t + 0.25, [668, 600], [790, 860], 0.6);
      PF.O("#mo_fiMD0", 1, 0, t + 0.6, 0.15); PF.O("#mo_fiMD1", 1, 0, t + 0.85, 0.15);
      tag("mo_fiM", t, "LESS WARM BLOOD", 150, TE(t, t1, o, 1.1), RED, 74);
      PF.punch(t + 0.05, 1.02);
      return null;
    }
    if (mode === "cool") {
      PF.F("#mo_fiMT0, #mo_fiMT1, #mo_fiMX0, #mo_fiMX1", BODY, ICE, t, 0.25);
      PF.F("#mo_fiMP0, #mo_fiMP1, #mo_fiMF0, #mo_fiMF1", BODY, "#cfe9f8", t + 0.4, 0.35);
      PF.S("#mo_fiMFr", { opacity: 1 }, t + 0.05);
      tl.fromTo("#mo_fiMFr", { scale: 0.4, svgOrigin: "540 1066" }, { scale: 1, svgOrigin: "540 1066", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t + 0.05);
      mview(t + 0.45, "wide", 0.3);
      tag("mo_fiM", t + 0.05, "COOL FIRST", 150, TE(t, t1, o, 9), ICED, 96);
      PF.punch(t + 0.1, 1.03);
      return null;
    }
    if (mode === "shiver") {
      if (st.fiMZ && st.fiMZ !== MV.wide) mview(t, "wide", 0.2);
      var n = Math.max(3, Math.floor((e - t) / 0.1));
      tl.fromTo("#mo_fiMB", { x: -7 }, { x: 7, duration: 0.05, ease: "none", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t);
      PF.S("#mo_fiMB", { x: 0 }, t + n * 0.1 + 0.01);
      PF.S("#mo_fiMV", { opacity: 1 }, t);
      tl.fromTo("#mo_fiMV", { opacity: 1 }, { opacity: 0.35, duration: 0.12, yoyo: true, repeat: 2 * Math.max(1, Math.floor((e - t) / 0.24)) - 1, immediateRender: false }, t);
      tag("mo_fiM", t + 0.05, "SHIVERING", 140, TE(t, t1, o, 1.4), INK, 92);
      PF.punch(t + 0.05, 1.025);
      return null;
    }
    if (mode === "heat") {
      for (i = 0; i < 8; i++) {
        PF.S("#mo_fiMs" + i, { opacity: 1 }, t + i * 0.05);
        tl.fromTo("#mo_fiMs" + i, { scale: 0.1, svgOrigin: "540 960" }, { scale: 1, svgOrigin: "540 960", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t + i * 0.05);
      }
      PF.S("#mo_fiMG", { opacity: 0.9 }, t);
      tl.fromTo("#mo_fiMG", { scale: 1, svgOrigin: "540 730" }, { scale: 1.2, svgOrigin: "540 730", duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, t);
      tag("mo_fiM", t + 0.1, "MAKES HEAT", 140, TE(t, t1, o, 9), "#e0702f", 96);
      PF.punch(t + 0.1, 1.03);
      return null;
    }
    if (mode === "off") {
      tl.fromTo("#mo_fiM", { clipPath: "circle(1300px at 540px 900px)" }, { clipPath: "circle(0px at 540px 900px)", duration: 0.34, ease: "power2.in", immediateRender: false }, t);
      PF.S("#mo_fiM", { opacity: 0, clipPath: "none" }, t + 0.36);
      mreset(t + 0.4);
      R.dirty("fimap", function () {});
      return null;
    }
    PF.S("#mo_fiM", { opacity: 1 }, t);
    tl.fromTo("#mo_fiM", { clipPath: "circle(0px at 540px 900px)" }, { clipPath: "circle(2300px at 540px 900px)", duration: 0.36, ease: "power1.in", immediateRender: false }, t);
    PF.S("#mo_fiM", { clipPath: "none" }, t + 0.38);
    if (o.snow) {
      PF.S("#mo_fiMS", { opacity: 1 }, t);
      tl.fromTo("#mo_fiMSIn", { y: 0 }, { y: 1920, duration: 19.2, ease: "none", immediateRender: false }, t);
    }
    hbeat(t + 0.4, Math.max(1, Math.floor((e - t - 0.4) / 0.6)), 0.6, 1.14);
    PF.punch(t + 0.3, 1.02);
    R.dirty("fimap", function (tt, d) { PF.O("#mo_fiM", 1, 0, tt, d ? 0.2 : 0.01); mreset(tt + (d ? 0.25 : 0.02)); });
    return null;
  };

  // ================= BRUSKY NA LICE (hrdina)
  function buildTemp() {
    if (st.fit) return;
    st.fit = 1;
    function th(x, id, col) {
      return '<rect x="' + (x - 26) + '" y="50" width="52" height="230" rx="26" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>' +
        '<circle cx="' + x + '" cy="290" r="44" fill="' + col + '" stroke="' + INK + '" stroke-width="7"/>' +
        '<rect id="' + id + '" x="' + (x - 14) + '" y="250" width="28" height="40" rx="12" fill="' + col + '"/>' +
        '<path d="M' + (x + 30) + ' 90 h18 M' + (x + 30) + ' 140 h18 M' + (x + 30) + ' 190 h18 M' + (x + 30) + ' 240 h18" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    }
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_fiT" style="position:absolute;left:110px;top:110px;width:860px;height:420px;opacity:0">' +
      '<div class="mo-paper" id="mo_fiTIn" style="position:absolute;left:0;top:0;width:860px;height:420px">' +
      '<svg viewBox="0 0 860 420" width="860" height="420" style="position:absolute;left:0;top:0;width:860px;height:420px;overflow:visible">' +
      th(130, "mo_fiTa", ICED) + th(730, "mo_fiTb", "#ef7d3a") +
      txt(130, 386, "FINGERTIPS", 32, ICED, "letter-spacing:2px", "Hand") + txt(730, 386, "CHEEK", 32, "#d0602a", "letter-spacing:2px", "Hand") +
      '<g id="mo_fiTq" opacity="0">' + txt(430, 236, "COLDER?", 92, ICED) + '</g>' +
      '<g id="mo_fiTf" opacity="0">' + flake(430, 110, 50, ICED, 9) + '</g>' +
      '</svg></div></div>');
  }
  M.fitouch = function (t, mode, t1, o) {
    o = o || {}; buildKitchen(); buildTemp(); var Hh = hero(), p = Hh.p, c = C();
    if (mode === "temp") {
      popIn("mo_fiT", t, -5);
      tl.fromTo("#mo_fiTa", { attr: { y: 250, height: 40 } }, { attr: { y: 222, height: 68 }, duration: 0.6, ease: "power2.out", immediateRender: false }, t + 0.2);
      tl.fromTo("#mo_fiTb", { attr: { y: 250, height: 40 } }, { attr: { y: 96, height: 194 }, duration: 0.6, ease: "power2.out", immediateRender: false }, t + 0.2);
      PF.punch(t + 0.1, 1.02);
      return null;
    }
    if (mode === "q") {
      PF.S("#mo_fiTq", { opacity: 1 }, t);
      tl.fromTo("#mo_fiTq", { scale: 2.2, svgOrigin: "430 210" }, { scale: 1, svgOrigin: "430 210", duration: 0.22, ease: "power3.in", immediateRender: false }, t);
      PF.S("#mo_fiTf", { opacity: 1 }, t + 0.15);
      tl.fromTo("#mo_fiTf", { scale: 0.2, rotation: -60, svgOrigin: "430 110" }, { scale: 1, rotation: 0, svgOrigin: "430 110", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t + 0.15);
      R.setFace(t + 0.1, "shocked", 0.1);
      R.dirty("fiface", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); });
      PF.punch(t + 0.22, 1.035); shake(t + 0.22, 0.2, 6);
      return null;
    }
    PF.X(p + "armR", { r: -150, sy: 0.62 }, t, 0.45, "power2.inOut");
    PF.X(p + "head", { r: 7 }, t + 0.15, 0.35, "power2.inOut");
    Hh.look(10, 0, t + 0.3, 0.2);
    R.camTo(t, 1.3, 610, 850, 0.45, "power2.inOut");
    R.dirty("fitouch", function (tt, d) {
      var dd = d ? 0.3 : 0.01;
      PF.X(p + "armR", { r: c.arms0[1], sy: 1 }, tt, dd);
      PF.X(p + "head", { r: 0 }, tt, dd);
      Hh.look(0, 0, tt, d ? 0.2 : 0.01);
      PF.O("#mo_fiT", 1, 0, tt, d ? 0.15 : 0.01);
      R.camTo(tt, 1.06, 528, 980, dd, "power2.inOut");
    });
    return null;
  };
})();
