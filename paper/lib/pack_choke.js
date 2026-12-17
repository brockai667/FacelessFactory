// pack_choke.js - momenty pre video 054 Choking Alone (vianocna vecera, dusenie sa osamote, brusne stlacenie o operadlo stolicky)
// chkroom "" = jedalen od snimku 0 (tapeta, okno so snehom, svetielka, sviatocny stol s morkou a sviecami, stolicka vpravo); bez dirty
//         "gag" = ruky na hrdlo, tvar pain, chvenie (chkgag, face); "phone" = velka karta telefonu 911 vlavo (chkph)
//         "doc" = karta SEE A DOCTOR AFTER vpravo, tvar smile (chkdoc, face); "edot" = svietiaci bod na bruchu hrdinu, sam zmizne
// chkspot celoplosny predny pohlad na trup (chkspot): "" = trup + rebra + pupok + pas FIND IT WITH ME; "hand" = otvorena dlan;
//         "fist" = dlan sa zovrie do päste; "rest" = past na bod nad pupkom; "ribs" = oblúk rebier zablika; "nopush" = NO PUSH peciatka;
//         "wrap" = druha ruka obali past + ziara
// chkcut celoplosny bocny rez (chkcut): "" = postava v reze s dychacou trubicou a kusom jedla, stolicka; "bend" = predkloni sa cez operadlo;
//         "thrust" = sipka IN + UP a narazy do konca vety; "repeat" = 2 narazy + REPEAT; "out" = jedlo vyleti z ust, narovna sa
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake;
  var INK = "#2b2320", RED = "#d9483b", GREEN = "#3fa35b", PAPER = "#fbf5ea", GOLD = "#f2c230";
  var SKN = "#f1c9a5", SKND = "#dca87f", SWT = "#c8323a", SWTD = "#9e2229";
  function flash(t, a) { tl.fromTo("#mo_flash", { opacity: a || 0.6 }, { opacity: 0, duration: 0.25, ease: "power1.out", immediateRender: false }, t); }
  function popIn(sel, t, r0, r1) { tl.fromTo(sel, { scale: 0.4, rotation: r0 || -8 }, { scale: 1, rotation: r1 === undefined ? -2 : r1, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t); }
  function popSvg(sel, t, org, s0) { tl.fromTo(sel, { scale: s0 || 0.3, svgOrigin: org }, { scale: 1, svgOrigin: org, duration: 0.3, ease: "back.out(2)", immediateRender: false }, t); }
  function slam(sel, t, org) { tl.fromTo(sel, { scale: 2.4, svgOrigin: org }, { scale: 1, svgOrigin: org, duration: 0.16, ease: "power3.in", immediateRender: false }, t); }
  function pulse(sel, t, n, per, org, s) {
    if (n < 1) return;
    tl.fromTo(sel, { scale: 1, svgOrigin: org }, { scale: s || 1.12, svgOrigin: org, duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t);
  }
  function faceSet(t, name) { R.setFace(t, name); R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function txt(x, y, s, fill, str, extra) { return '<text x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + s + 'px;text-anchor:middle;fill:' + fill + (extra || "") + '">' + str + '</text>'; }
  function full(id, inner, bg) {
    UI().insertAdjacentHTML("beforeend", '<div id="' + id + '" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;overflow:hidden">' +
      '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px">' + inner + '</svg></div>');
  }
  // nekonecny cyklus, ktory konci v zaciatocnom stave (perioda deli dlzku videa)
  function loop(sel, from, to, per0, yoyo) {
    if (!(PF.VO.total > 0)) return;
    var per = PF.loopPeriod(per0), n = Math.max(1, Math.round(PF.VO.total / per));
    var v = Object.assign({ duration: yoyo ? per / 2 : per, ease: yoyo ? "sine.inOut" : "none", repeat: yoyo ? 2 * n - 1 : n - 1, yoyo: !!yoyo, immediateRender: false }, to);
    tl.fromTo(sel, from, v, 0);
  }
  function lights(y0, n, x0, dx, sag, cls) {
    var s = '<path d="M' + x0 + ' ' + y0;
    for (var i = 0; i < n - 1; i++) s += ' Q ' + (x0 + dx * i + dx / 2) + ' ' + (y0 + sag) + ' ' + (x0 + dx * (i + 1)) + ' ' + y0;
    s += '" fill="none" stroke="#2d3a2a" stroke-width="5"/>';
    var cols = ["#ffd84a", "#ff6a5a", "#6fd3ff", "#8dff7a"];
    for (i = 0; i < n; i++) {
      var x = x0 + dx * i + dx / 2, y = y0 + sag * 0.5 + 12;
      if (i === n - 1) break;
      s += '<g class="' + cls + (i % 2) + '"><circle cx="' + x + '" cy="' + y + '" r="26" fill="' + cols[i % 4] + '" opacity="0.35"/><ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="15" fill="' + cols[i % 4] + '"/></g>';
    }
    return s;
  }

  // ================= JEDALEN (svet, od snimku 0)
  function roomBuild() {
    if (st.chk) return st.chk;
    var Hh = C().hero, p = Hh.p, m = "", i, rnd = PF.rnd(54);
    UI();
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    // tapeta + lista
    m += '<rect x="-600" y="-800" width="2280" height="2200" fill="#7a2a2e"/>';
    for (i = 0; i < 24; i++) m += '<rect x="' + (-600 + i * 100) + '" y="-800" width="44" height="2200" fill="#6c2428"/>';
    m += '<rect x="-600" y="1180" width="2280" height="30" fill="#5a1d20"/>';
    // okno vlavo hore so snehom
    m += '<g filter="url(#cut)"><rect x="40" y="330" width="380" height="470" rx="14" fill="#f3ead8"/></g>';
    m += '<clipPath id="mo_chkWc"><rect x="62" y="352" width="336" height="426"/></clipPath>';
    m += '<g clip-path="url(#mo_chkWc)"><rect x="62" y="352" width="336" height="426" fill="#1f2d52"/>' +
      '<circle cx="320" cy="420" r="34" fill="#f6efc9"/><path d="M62 700 Q 160 650 250 690 Q 330 720 398 680 V778 H62 Z" fill="#eef3fb"/>' +
      '<path d="M150 700 l40 -90 l40 90 z M300 705 l30 -70 l30 70 z" fill="#2f5a3c"/>' +
      '<g id="mo_chkSn">';
    for (var c = 0; c < 2; c++) for (i = 0; i < 22; i++) m += '<circle cx="' + (70 + rnd() * 320).toFixed(0) + '" cy="' + (352 - c * 430 + rnd() * 430).toFixed(0) + '" r="' + (4 + rnd() * 5).toFixed(1) + '" fill="#ffffff"/>';
    m += '</g></g>';
    m += '<path d="M230 352 V778 M62 565 H398" stroke="#f3ead8" stroke-width="14"/>';
    m += '<path d="M40 330 L 420 330" stroke="#4a3322" stroke-width="14" stroke-linecap="round"/>';
    // venec vpravo hore
    m += '<g filter="url(#cut)"><circle cx="880" cy="470" r="105" fill="none" stroke="#2f6b3c" stroke-width="54"/></g>';
    for (i = 0; i < 9; i++) { var a = i / 9 * Math.PI * 2; m += '<circle cx="' + (880 + Math.cos(a) * 105).toFixed(0) + '" cy="' + (470 + Math.sin(a) * 105).toFixed(0) + '" r="12" fill="' + RED + '"/>'; }
    m += '<path d="M850 575 l30 30 l30 -30 l-30 -10 z" fill="' + RED + '"/>';
    // svetielka hore
    m += lights(250, 9, -80, 155, 60, "mo_chkL");
    // sviatocny stol vlavo za hrdinom
    m += '<g filter="url(#cut)"><rect x="-200" y="1030" width="560" height="40" rx="10" fill="#f6f1e6"/><path d="M-200 1066 H360 L 340 1190 H-180 Z" fill="#ece3cf"/>' +
      '<path d="M-200 1066 H360" stroke="' + RED + '" stroke-width="14"/></g>';
    m += '<rect x="-150" y="1190" width="24" height="270" fill="#5a3a24"/><rect x="300" y="1190" width="24" height="270" fill="#5a3a24"/>';
    // morka na tanieri, sviecky
    m += '<ellipse cx="120" cy="1030" rx="150" ry="26" fill="#ffffff" stroke="#d8cdb8" stroke-width="5"/>' +
      '<path d="M40 1025 Q 40 935 125 930 Q 210 935 205 1025 Z" fill="#c4772f" stroke="#8f5320" stroke-width="5"/>' +
      '<path d="M190 985 q40 -10 52 -40 q8 -16 -6 -18" fill="none" stroke="#c4772f" stroke-width="22" stroke-linecap="round"/><circle cx="236" cy="926" r="13" fill="#fff7e6"/>' +
      '<path d="M80 960 q30 -12 60 -4" fill="none" stroke="#e8a45c" stroke-width="8" stroke-linecap="round"/>';
    [-110, 290].forEach(function (x) {
      m += '<rect x="' + (x - 10) + '" y="930" width="20" height="98" fill="#fff6e0" stroke="#e2d3b0" stroke-width="3"/>' +
        '<g class="mo_chkFl"><ellipse cx="' + x + '" cy="915" rx="11" ry="20" fill="#ffb636"/><ellipse cx="' + x + '" cy="920" rx="5" ry="10" fill="#fff3b0"/></g>';
    });
    // podlaha (dole tmava, pas titulkov)
    m += '<rect x="-600" y="1400" width="2280" height="900" fill="#6b4a33"/>';
    for (i = 0; i < 6; i++) m += '<path d="M-600 ' + (1430 + i * 60) + ' H1680" stroke="#5a3d2a" stroke-width="5"/>';
    m += '<rect x="-600" y="1480" width="2280" height="800" fill="#3e2a1e"/>';
    var front = '<g id="mo_chkChair" filter="url(#cut)"><rect x="830" y="980" width="34" height="470" rx="10" fill="#8a5a36"/><rect x="980" y="980" width="34" height="470" rx="10" fill="#8a5a36"/>' +
      '<rect x="820" y="990" width="204" height="40" rx="12" fill="#a36a40"/><rect x="836" y="1080" width="172" height="26" rx="10" fill="#a36a40"/>' +
      '<rect x="790" y="1240" width="260" height="40" rx="10" fill="#a36a40"/><rect x="800" y="1280" width="26" height="180" fill="#7a4e2e"/><rect x="1014" y="1280" width="26" height="180" fill="#7a4e2e"/>' +
      '<rect x="836" y="1120" width="172" height="26" rx="10" fill="' + SWT + '" opacity="0.9"/></g>' +
      '<g id="mo_chkChG" opacity="0"><rect x="814" y="984" width="216" height="52" rx="16" fill="none" stroke="' + GOLD + '" stroke-width="10"/></g>' +
      '<g id="mo_chkDot" opacity="0"><circle cx="540" cy="1050" r="46" fill="none" stroke="' + GOLD + '" stroke-width="9" stroke-dasharray="14 10"/><circle cx="540" cy="1050" r="16" fill="' + GOLD + '"/></g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_chkBack">' + m + '</g>');
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_chkFront">' + front + '</g>');
    Hh.shadow(false, 0);
    // pohyb od snimku 0: sneh, svetielka, plamene (vsetko konci v zaciatocnom stave)
    loop("#mo_chkSn", { y: 0 }, { y: 430 }, 4.0, false);
    loop(".mo_chkL0", { opacity: 1 }, { opacity: 0.35 }, 1.4, true);
    loop(".mo_chkL1", { opacity: 0.35 }, { opacity: 1 }, 1.4, true);
    loop(".mo_chkFl", { scaleY: 1, transformOrigin: "50% 100%" }, { scaleY: 1.18, transformOrigin: "50% 100%" }, 0.5, true);
    st.chk = {};
    return st.chk;
  }

  M.chkroom = function (t, mode, t1, o) {
    o = o || {}; var S = roomBuild(), Hh = C().hero, p = Hh.p, a0 = C().arms0, end = (t1 || t + 3), i;
    if (!mode) return null;
    if (mode === "gag") {
      Hh.arm("L", -105, t, 0.18, "power2.out"); Hh.arm("R", 105, t, 0.18, "power2.out");
      faceSet(t + 0.05, "pain");
      shake(t + 0.1, 0.35, 9); PF.punch(t + 0.1, 1.04); PF.VIG(t + 0.1, 0.6); flash(t + 0.08, 0.3);
      var n = Math.max(1, Math.floor((end - t - 0.4) / 0.24));
      PF.XY(p + "float", { r: 2.2 }, t + 0.25, 0.12, "sine.inOut", 2 * n - 1);
      R.dirty("chkgag", function (tt, d) { Hh.arm("L", a0[0], tt, d ? 0.3 : 0); Hh.arm("R", a0[1], tt, d ? 0.3 : 0); });
      return "body";
    }
    if (mode === "phone") {
      if (!document.getElementById("mo_chkP")) {
        var ph = '<g id="mo_chkPw" fill="none" stroke="' + GREEN + '" stroke-width="10" stroke-linecap="round" opacity="0"><path d="M72 200 q-30 50 0 100"/><path d="M42 172 q-46 78 0 156"/><path d="M328 200 q30 50 0 100"/><path d="M358 172 q46 78 0 156"/></g>' +
          '<rect x="95" y="20" width="210" height="470" rx="34" fill="#23262d"/><rect x="110" y="70" width="180" height="340" rx="12" fill="#e6f4ff"/><rect x="170" y="38" width="60" height="10" rx="5" fill="#555"/>' +
          '<g id="mo_chkPd0" opacity="0">' + txt(150, 220, 92, INK, "9") + '</g><g id="mo_chkPd1" opacity="0">' + txt(200, 220, 92, INK, "1") + '</g><g id="mo_chkPd2" opacity="0">' + txt(250, 220, 92, INK, "1") + '</g>' +
          '<g id="mo_chkPc" opacity="0">' + txt(200, 285, 34, "#2f7d45", "CALLING") + '</g>' +
          '<g id="mo_chkPb"><circle cx="200" cy="350" r="40" fill="' + GREEN + '"/><path d="M182 338 q4 -12 12 -8 l6 10 q-4 6 -2 10 q6 10 14 12 q4 -2 10 -4 l8 8 q2 8 -8 12 q-26 4 -42 -40 z" fill="#ffffff"/></g>';
        UI().insertAdjacentHTML("beforeend", '<div class="mo mo-left" id="mo_chkP" style="top:430px"><div class="mo-paper" id="mo_chkPIn" style="padding:10px">' +
          '<svg viewBox="0 0 400 510" style="position:static;display:block;width:360px;height:459px">' + ph + '</svg></div></div>');
      }
      PF.O("#mo_chkP", 0, 1, t, 0.06); popIn("#mo_chkPIn", t, -10, -3);
      for (i = 0; i < 3; i++) { PF.O("#mo_chkPd" + i, 0, 1, t + 0.15 + i * 0.17, 0.02); popSvg("#mo_chkPd" + i, t + 0.15 + i * 0.17, (150 + i * 50) + " 190", 1.8); }
      PF.O("#mo_chkPc", 0, 1, t + 0.7, 0.1); PF.O("#mo_chkPw", 0, 1, t + 0.7, 0.1);
      var nr = Math.max(1, Math.floor((end - t - 0.9) / 0.5));
      pulse("#mo_chkPb", t + 0.7, nr, 0.5, "200 350", 1.18);
      pulse("#mo_chkPw", t + 0.7, nr, 0.5, "200 255", 1.08);
      R.dirty("chkph", function (tt, d) { PF.O("#mo_chkP", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "doc") {
      if (!document.getElementById("mo_chkD")) {
        var dc = '<rect x="20" y="20" width="300" height="200" rx="26" fill="#ffffff" stroke="' + INK + '" stroke-width="6"/>' +
          '<rect x="140" y="50" width="60" height="140" rx="8" fill="' + RED + '"/><rect x="100" y="90" width="140" height="60" rx="8" fill="' + RED + '"/>';
        UI().insertAdjacentHTML("beforeend", '<div class="mo mo-right" id="mo_chkD" style="top:430px"><div class="mo-paper" id="mo_chkDIn" style="padding:12px 16px 10px">' +
          '<svg viewBox="0 0 340 240" style="position:static;display:block;width:300px;height:212px">' + dc + '</svg>' +
          '<span class="mo-lbl" style="display:block;font-size:40px;line-height:1.25">SEE A DOCTOR<br>AFTER</span></div></div>');
      }
      PF.O("#mo_chkD", 0, 1, t, 0.06); popIn("#mo_chkDIn", t, 10, 3);
      tl.fromTo("#mo_chkDIn", { y: 0 }, { y: -14, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, 2 * Math.floor((end - t - 0.6) / 1.0) - 1), immediateRender: false }, t + 0.4);
      faceSet(t + 0.1, "smile"); Hh.puff(t + 0.2);
      R.dirty("chkdoc", function (tt, d) { PF.O("#mo_chkD", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "edot") {
      var hold = Math.max(0.6, Math.min(1.6, end - t - 0.9));
      PF.O("#mo_chkDot", 0, 1, t, 0.1); popSvg("#mo_chkDot", t, "540 1050", 0.2);
      pulse("#mo_chkDot", t + 0.3, Math.max(1, Math.floor(hold / 0.5)), 0.5, "540 1050", 1.2);
      PF.O("#mo_chkDot", 1, 0, t + 0.3 + hold, 0.2);
      return null;
    }
    return null;
  };

  // ================= PREDNY POHLAD NA TRUP (celoplosne)
  var TX = 540, TY = 1000;        // ciel: nad pupkom, pod rebrami
  function fistSvg(id, col, dk) {
    return '<g id="' + id + '"><rect x="-95" y="-70" width="190" height="150" rx="56" fill="' + col + '" stroke="' + dk + '" stroke-width="7"/>' +
      '<path d="M-48 -66 V 10 M0 -70 V 12 M48 -66 V 10" stroke="' + dk + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M-92 20 Q -40 60 40 30" fill="none" stroke="' + dk + '" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="-30" y="70" width="80" height="140" rx="26" fill="' + SWT + '" stroke="' + SWTD + '" stroke-width="6"/></g>';
  }
  function spotBuild() {
    if (st.chks) return st.chks;
    var s = '<rect width="1080" height="1920" fill="#f4e6cf"/>';
    for (var i = 0; i < 14; i++) s += '<circle cx="' + (40 + i * 80) + '" cy="' + (i % 2 ? 1890 : 1870) + '" r="0" fill="none"/>';
    s += lights(150, 8, -60, 170, 50, "mo_chkSL");
    // trup (svetrik vystrihnuty, koza)
    s += '<g id="mo_chkTo"><path d="M250 1500 L 230 640 Q 240 470 400 440 L 470 430 Q 540 470 610 430 L 680 440 Q 840 470 850 640 L 830 1500 Z" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="8"/>' +
      '<path d="M470 430 Q 540 500 610 430" fill="none" stroke="' + SKND + '" stroke-width="8"/>' +
      '<g id="mo_chkRib" fill="none" stroke="#b98a6a" stroke-width="10" stroke-linecap="round"><path d="M330 640 Q 540 560 750 640"/><path d="M320 740 Q 540 660 760 740"/><path d="M330 840 Q 450 830 540 900 Q 630 830 750 840"/></g>' +
      '<path id="mo_chkRibH" d="M330 840 Q 450 830 540 900 Q 630 830 750 840" fill="none" stroke="' + RED + '" stroke-width="14" stroke-linecap="round" opacity="0"/>' +
      '<g id="mo_chkNv"><ellipse cx="540" cy="1150" rx="16" ry="22" fill="#c88f69"/></g>' +
      '<g id="mo_chkTg" opacity="0"><circle cx="' + TX + '" cy="' + TY + '" r="80" fill="none" stroke="' + RED + '" stroke-width="10" stroke-dasharray="22 14"/><circle cx="' + TX + '" cy="' + TY + '" r="22" fill="' + RED + '"/></g>' +
      '<g id="mo_chkLb" opacity="0">' + txt(800, 905, 40, INK, "RIBS") + txt(330, 1165, 40, INK, "BELLY") + txt(330, 1210, 40, INK, "BUTTON") +
      '<path d="M425 1165 H515" stroke="' + INK + '" stroke-width="5"/></g>' +
      '</g>';
    // ruky
    s += '<g id="mo_chkHo" opacity="0"><g id="mo_chkHoi"><g transform="translate(760 1330)"><rect x="-80" y="-60" width="160" height="150" rx="50" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="7"/>' +
      '<rect x="-78" y="-190" width="34" height="150" rx="17" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="6"/><rect x="-36" y="-215" width="34" height="175" rx="17" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="6"/>' +
      '<rect x="6" y="-205" width="34" height="165" rx="17" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="6"/><rect x="46" y="-175" width="32" height="135" rx="16" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="6"/>' +
      '<rect x="-150" y="-40" width="90" height="34" rx="17" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="6"/>' +
      '<rect x="-40" y="88" width="80" height="160" rx="26" fill="' + SWT + '" stroke="' + SWTD + '" stroke-width="6"/></g></g></g>';
    s += '<g id="mo_chkF" opacity="0"><g id="mo_chkFi"><g transform="translate(760 1330)">' + fistSvg("mo_chkFs", SKN, SKND) + '</g></g></g>';
    s += '<g id="mo_chkW" opacity="0"><g id="mo_chkWi"><g transform="translate(' + TX + ' ' + (TY + 30) + ')"><path d="M-150 -20 Q -150 -95 -60 -95 H 70 Q 120 -95 120 -40 V 40 Q 120 95 60 95 H -60 Q -150 95 -150 20 Z" fill="#e9b892" stroke="' + SKND + '" stroke-width="7"/>' +
      '<path d="M-110 -50 H 60 M-110 0 H 70 M-110 48 H 60" stroke="' + SKND + '" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="-330" y="-40" width="190" height="80" rx="30" fill="' + SWT + '" stroke="' + SWTD + '" stroke-width="6"/></g></g></g>';
    s += '<g id="mo_chkWg" opacity="0"><circle cx="' + TX + '" cy="' + (TY + 20) + '" r="200" fill="none" stroke="' + GOLD + '" stroke-width="14"/></g>';
    // stitok hore + NO PUSH
    s += '<g id="mo_chkTag" opacity="0"><g id="mo_chkTagi"><rect x="190" y="290" width="700" height="110" rx="20" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="6"/>' + txt(540, 368, 60, INK, "FIND IT WITH ME") + '</g></g>';
    s += '<g id="mo_chkNo" opacity="0"><g id="mo_chkNoi"><rect x="680" y="1110" width="340" height="120" rx="18" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="9" transform="rotate(-6 850 1170)"/>' +
      '<g transform="rotate(-6 850 1170)">' + txt(850, 1192, 64, RED, "NO PUSH") + '</g></g></g>';
    full("mo_chkS", s);
    PF.P("mo_chkHoi", 760, 1330, {}); PF.P("mo_chkFi", 760, 1330, {}); PF.P("mo_chkWi", TX, TY + 30, {});
    st.chks = { f: false };
    return st.chks;
  }
  function breathe(t, end) {
    var n = Math.floor((end - t) / 1.6);
    if (n >= 1) tl.fromTo("#mo_chkTo", { scale: 1, svgOrigin: "540 1500" }, { scale: 1.025, svgOrigin: "540 1500", duration: 0.8, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t);
  }
  function bob(id, t, end, dy) {     // jemne vznasanie (stav sa vrati)
    var n = Math.floor((end - t) / 0.9);
    if (n >= 1) PF.XY(id, { ty: dy || -12 }, t, 0.45, "sine.inOut", 2 * n - 1);
  }
  M.chkspot = function (t, mode, t1, o) {
    o = o || {}; var S = spotBuild(), end = (t1 || t + 3);
    if (!mode) {
      R.clean("chkph", t + 0.4, 0); R.clean("chkgag", t + 0.4, 0); R.clean("face", t + 0.4, 0);
      PF.S("#mo_chkS", { opacity: 1 }, t);
      tl.fromTo("#mo_chkS", { x: 1080 }, { x: 0, duration: 0.36, ease: "power3.out", immediateRender: false }, t);
      PF.O("#mo_chkTag", 0, 1, t + 0.3, 0.05); popSvg("#mo_chkTagi", t + 0.3, "540 345", 0.4);
      PF.O("#mo_chkLb", 0, 1, t + 0.5, 0.2);
      breathe(t + 0.4, end);
      R.dirty("chkspot", function (tt, d) { PF.O("#mo_chkS", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "hand") {
      PF.O("#mo_chkHo", 0, 1, t, 0.05);
      tl.fromTo("#mo_chkHo", { y: 500 }, { y: 0, duration: 0.35, ease: "back.out(1.4)", immediateRender: false }, t);
      return null;
    }
    if (mode === "fist") {
      PF.X("mo_chkHoi", { s: 0.8 }, t, 0.1, "power2.in");
      PF.O("#mo_chkHo", 1, 0, t + 0.1, 0.02); PF.O("#mo_chkF", 0, 1, t + 0.1, 0.02);
      PF.X("mo_chkFi", { s: 1.25 }, t + 0.1, 0); PF.X("mo_chkFi", { s: 1 }, t + 0.12, 0.25, "back.out(2)");
      shake(t + 0.12, 0.2, 5);
      S.f = true;
      return null;
    }
    if (mode === "rest") {
      PF.X("mo_chkFi", { tx: TX - 760, ty: TY - 1330 + 20, r: -6 }, t, 0.5, "power2.inOut");
      PF.O("#mo_chkTg", 0, 1, t + 0.35, 0.05); popSvg("#mo_chkTg", t + 0.35, TX + " " + TY, 2.2);
      pulse("#mo_chkNv", t, 2, 0.4, "540 1150", 1.5);
      bob("mo_chkFi", t + 0.6, end, -10);
      return null;
    }
    if (mode === "ribs") {
      PF.O("#mo_chkRibH", 0, 1, t, 0.05); PF.O("#mo_chkRibH", 1, 0.35, t + 0.25, 0.1); PF.O("#mo_chkRibH", 0.35, 1, t + 0.4, 0.05); PF.O("#mo_chkRibH", 1, 0, t + 0.9, 0.3);
      return null;
    }
    if (mode === "nopush") {
      PF.O("#mo_chkNo", 0, 1, t, 0.04); slam("#mo_chkNoi", t, "850 1170");
      PF.punch(t + 0.16, 1.03); shake(t + 0.16, 0.2, 6);
      bob("mo_chkFi", t + 0.2, end, -16);
      return null;
    }
    if (mode === "wrap") {
      PF.O("#mo_chkNo", 1, 0, t, 0.12); PF.O("#mo_chkLb", 1, 0, t, 0.15);
      PF.O("#mo_chkW", 0, 1, t, 0.04);
      tl.fromTo("#mo_chkW", { x: -700 }, { x: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, t);
      PF.O("#mo_chkF", 1, 0, t + 0.33, 0.05);
      PF.O("#mo_chkWg", 0, 1, t + 0.35, 0.08);
      pulse("#mo_chkWg", t + 0.4, Math.max(1, Math.floor((end - t - 0.5) / 0.6)), 0.6, TX + " " + (TY + 20), 1.12);
      bob("mo_chkWi", t + 0.4, end, -10);
      return null;
    }
    return null;
  };

  // ================= BOCNY REZ: predklon cez operadlo (celoplosne)
  var PIV = "420 1250";
  var FOOD = [[0, 0], [10, -40], [22, -80], [36, -120]];
  function cutBuild() {
    if (st.chkc) return st.chkc;
    var s = '<rect width="1080" height="1920" fill="#7a2a2e"/>';
    for (var i = 0; i < 12; i++) s += '<rect x="' + (i * 100) + '" y="0" width="44" height="1920" fill="#6c2428"/>';
    s += lights(130, 8, -60, 170, 50, "mo_chkCL");
    s += '<rect x="0" y="1460" width="1080" height="460" fill="#3e2a1e"/><rect x="0" y="1440" width="1080" height="30" fill="#6b4a33"/>';
    // stolicka (operadlo vpravo od postavy)
    s += '<g filter="url(#cut)"><rect x="610" y="1140" width="36" height="320" rx="10" fill="#8a5a36"/><rect x="590" y="1130" width="90" height="40" rx="14" fill="#a36a40"/>' +
      '<rect x="640" y="1290" width="330" height="40" rx="12" fill="#a36a40"/><rect x="940" y="1330" width="30" height="130" fill="#7a4e2e"/><rect x="650" y="1330" width="30" height="130" fill="#7a4e2e"/></g>';
    s += '<g id="mo_chkCg" opacity="0"><rect x="578" y="1118" width="114" height="64" rx="20" fill="none" stroke="' + GOLD + '" stroke-width="10"/></g>';
    // nohy
    s += '<rect x="370" y="1240" width="64" height="220" rx="22" fill="#2f3442"/><rect x="410" y="1240" width="64" height="220" rx="22" fill="#262a36"/>' +
      '<ellipse cx="460" cy="1462" rx="62" ry="18" fill="#1d1f26"/>';
    // trup + hlava v reze (otaca sa okolo bokov)
    s += '<g id="mo_chkT">';
    s += '<path d="M330 1260 L 320 880 Q 330 810 420 800 Q 510 810 520 880 L 540 1100 Q 545 1200 510 1260 Z" fill="' + SWT + '" stroke="' + SWTD + '" stroke-width="7"/>';
    s += '<path d="M360 1240 L 352 900 Q 360 850 420 845 Q 480 850 490 900 L 506 1100 Q 508 1190 480 1240 Z" fill="#f7d3bd" opacity="0.92"/>';  // rez
    s += '<rect x="395" y="740" width="60" height="90" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="6"/>';
    s += '<circle cx="430" cy="660" r="115" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="7"/>' +
      '<path d="M320 650 Q 320 530 440 535 Q 540 545 545 610 Q 470 590 420 620 Q 380 640 360 700 Z" fill="#b5532a"/>' +
      '<path d="M540 650 q 22 14 6 30" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="6"/>' +
      '<circle cx="495" cy="640" r="11" fill="' + INK + '"/>' +
      '<g id="mo_chkMo"><ellipse cx="520" cy="712" rx="22" ry="12" fill="#7a2a2a"/></g>';
    // dychacia trubica + zaludok
    s += '<path d="M505 712 Q 440 720 430 790 L 425 1000" fill="none" stroke="#e58a8a" stroke-width="40" stroke-linecap="round"/>' +
      '<path d="M505 712 Q 440 720 430 790 L 425 1000" fill="none" stroke="#f6b9b0" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M425 1000 Q 400 1040 380 1040 M425 1000 Q 450 1040 470 1040" fill="none" stroke="#e58a8a" stroke-width="22" stroke-linecap="round"/>';
    s += '<ellipse cx="455" cy="1120" rx="50" ry="36" fill="#e9a07a" opacity="0.8"/>';
    // ruka + past na hornom bruchu
    s += '<path d="M420 860 Q 440 990 520 1060" fill="none" stroke="' + SWT + '" stroke-width="56" stroke-linecap="round"/>' +
      '<path d="M420 860 Q 440 990 520 1060" fill="none" stroke="' + SWTD + '" stroke-width="6" stroke-linecap="round" opacity="0.4"/>' +
      '<circle cx="545" cy="1075" r="44" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="6"/>';
    // kus jedla v hrdle
    s += '<g id="mo_chkFd"><g id="mo_chkFdi"><circle cx="430" cy="880" r="40" fill="' + RED + '" opacity="0.35"/><ellipse cx="430" cy="880" rx="24" ry="20" fill="#a0622b" stroke="#6e3f16" stroke-width="5"/></g></g>';
    // sipka dnu a hore
    s += '<g id="mo_chkAr" opacity="0"><path id="mo_chkArP" d="M640 1170 Q 520 1150 470 1040" fill="none" stroke="' + GOLD + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M440 1070 L 465 1010 L 510 1060 Z" fill="' + GOLD + '"/></g>';
    s += '</g>';
    // stitky (obrazovka)
    s += '<g id="mo_chkCt" opacity="0"><g id="mo_chkCti"><rect x="170" y="300" width="740" height="110" rx="20" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="6"/>' + txt(540, 378, 58, INK, "BEND OVER A CHAIR") + '</g></g>';
    s += '<g id="mo_chkCu" opacity="0"><g id="mo_chkCui"><rect x="200" y="440" width="680" height="110" rx="20" fill="' + GOLD + '" stroke="' + INK + '" stroke-width="6"/>' + txt(540, 518, 62, INK, "IN + UP, FAST") + '</g></g>';
    s += '<g id="mo_chkCr" opacity="0"><g id="mo_chkCri"><circle cx="220" cy="760" r="120" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="6"/>' +
      '<path d="M140 740 A 82 82 0 1 1 170 830" fill="none" stroke="' + GREEN + '" stroke-width="16" stroke-linecap="round"/><path d="M130 700 L 130 760 L 180 745 Z" fill="' + GREEN + '"/>' +
      txt(220, 775, 34, INK, "REPEAT") + '</g></g>';
    s += '<g id="mo_chkOk" opacity="0">' + '<g fill="none" stroke="#9fd4ff" stroke-width="10" stroke-linecap="round"><path d="M600 640 q40 -10 70 10"/><path d="M610 690 q50 0 80 25"/></g>' + '</g>';
    full("mo_chkC", s);
    st.chkc = { k: 0 };
    return st.chkc;
  }
  function foodTo(S, k, t, d) {
    k = Math.min(k, FOOD.length - 1); S.k = k;
    tl.to("#mo_chkFd", { x: FOOD[k][0], y: FOOD[k][1], duration: d || 0.12, ease: "power2.out" }, t);
  }
  function thrust(S, tb) {
    tl.fromTo("#mo_chkT", { rotation: 35, svgOrigin: PIV }, { rotation: 41, svgOrigin: PIV, duration: 0.11, ease: "power2.in", yoyo: true, repeat: 1, immediateRender: false }, tb);
    tl.fromTo("#mo_chkAr", { opacity: 0.5 }, { opacity: 1, duration: 0.11, yoyo: true, repeat: 1, immediateRender: false }, tb);
    shake(tb + 0.11, 0.15, 5);
    foodTo(S, S.k + 1, tb + 0.1, 0.12);
  }
  M.chkcut = function (t, mode, t1, o) {
    o = o || {}; var S = cutBuild(), end = (t1 || t + 3), k;
    if (!mode) {
      R.clean("chkspot", t + 0.4, 0);
      PF.S("#mo_chkC", { opacity: 1 }, t);
      tl.fromTo("#mo_chkC", { x: -1080 }, { x: 0, duration: 0.36, ease: "power3.out", immediateRender: false }, t);
      PF.S("#mo_chkT", { rotation: 0, svgOrigin: PIV }, t);
      tl.fromTo("#mo_chkFdi", { x: -4 }, { x: 4, duration: 0.08, ease: "sine.inOut", yoyo: true, repeat: 9, immediateRender: false }, t + 0.3);
      R.dirty("chkcut", function (tt, d) { PF.O("#mo_chkC", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "bend") {
      tl.fromTo("#mo_chkT", { rotation: 0, svgOrigin: PIV }, { rotation: 35, svgOrigin: PIV, duration: 0.45, ease: "power2.inOut", immediateRender: false }, t);
      PF.O("#mo_chkCt", 0, 1, t, 0.05); popSvg("#mo_chkCti", t, "540 355", 0.4);
      PF.O("#mo_chkCg", 0, 1, t + 0.35, 0.08); PF.O("#mo_chkCg", 1, 0, t + 1.1, 0.2);
      return null;
    }
    if (mode === "thrust") {
      PF.O("#mo_chkAr", 0, 1, t, 0.05); PF.draw("mo_chkArP", t, 0.3);
      PF.O("#mo_chkCu", 0, 1, t + 0.1, 0.05); slam("#mo_chkCui", t + 0.1, "540 495");
      for (var tb = t + 0.35; tb < end - 0.3 && S.k < FOOD.length - 2; tb += 0.5) thrust(S, tb);
      return null;
    }
    if (mode === "repeat") {
      PF.O("#mo_chkCr", 0, 1, t, 0.05); popSvg("#mo_chkCri", t, "220 760", 0.3);
      tl.fromTo("#mo_chkCri", { rotation: 0, svgOrigin: "220 760" }, { rotation: 360, svgOrigin: "220 760", duration: 1.2, ease: "power1.inOut", immediateRender: false }, t + 0.3);
      thrust(S, t + 0.1); S.k = Math.min(S.k, FOOD.length - 2); thrust(S, t + 0.55);
      return null;
    }
    if (mode === "out") {
      thrust(S, t);
      tl.fromTo("#mo_chkT", { rotation: 35, svgOrigin: PIV }, { rotation: 8, svgOrigin: PIV, duration: 0.4, ease: "power2.out", immediateRender: false }, t + 0.3);
      tl.to("#mo_chkFd", { x: 330, y: -260, duration: 0.45, ease: "power2.out" }, t + 0.15);
      PF.O("#mo_chkFd", 1, 0, t + 0.55, 0.15);
      PF.O("#mo_chkAr", 1, 0, t + 0.2, 0.1); PF.O("#mo_chkCu", 1, 0, t + 0.2, 0.1);
      PF.O("#mo_chkOk", 0, 1, t + 0.5, 0.1);
      tl.fromTo("#mo_chkOk", { x: 0 }, { x: 30, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t + 0.5);
      flash(t + 0.15, 0.35); PF.punch(t + 0.15, 1.04);
      return null;
    }
    return null;
  };
})();
