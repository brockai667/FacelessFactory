// pack_xmasfire.js - momenty pre video 055 Christmas Tree Fire (vsetky id zacinaju mo_xf)
// xfroom  "" = vianocna obyvacka od snimku 0 (velky stromcek so svetielkami, darceky, okno so snezenim, girlanda); bez dirty
//         "spark" = iskra zo svetielok pri kmeni + maly plamen (dirty "xffire"); "burst" = cely stromcek v plamenoch, plamene sa hybu
//         "ceil" = horuci dym sa vali pod stropom a klesa (dirty "xfsmoke"); "blaze" = zablesk, plamene po celom strope, oranzova miestnost
// xfhero  "look" = pozrie na stromcek, vystraseny; "shock" = poskok + sok; "run" = utecie doprava z obrazu (dirty "xfpose", "xfface")
// xfheat  karta vpravo: teplomer vo vyske oci stupa na 600°F (dirty "xfheat")
// xfdoor  celoplosny panel: chodba, za dverami ohen, dvere sa zabuchnu, svetlo pod dverami zhasne (dirty "xfdoor"); hrdina sa pod panelom vrati do stredu
// xfout   svet vonku: zasnezeny dvor, dom s oranzovym oknom, snezi; "call" = karta s telefonom 9-1-1 a vlnami (dirty "xfout", "xfcall")
// xfwater konvica poleje stojan stromceka, kvapky, iskry (dirty "xfwater")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake;
  var INK = "#2b2320", RED = "#d9483b";
  function TOT() { return PF.VO.total || 30; }
  function loopTo(sel, from, to, per) {
    if (!(PF.VO.total > 0)) return;
    var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: p, ease: "none", repeat: n - 1, immediateRender: false }), 0);
  }
  function yoyo(sel, from, to, per, t0, t1) {
    if (!(PF.VO.total > 0)) return;
    var a = t0 || 0, b = t1 || TOT(), p = t1 ? per : PF.loopPeriod(per), n = Math.max(1, Math.round((b - a) / p));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), a);
  }
  function flash(t, a) { tl.fromTo("#mo_flash", { opacity: a || 0.7 }, { opacity: 0, duration: 0.3, ease: "power1.out", immediateRender: false }, t); }
  function hero() { return C().hero; }
  function txt(x, y, s, size, col, extra) {
    return '<text x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + size + 'px;text-anchor:middle;fill:' + col + ';' + (extra || "") + '">' + s + '</text>';
  }
  function flame(cx, base, w, h, c1, c2) {
    var l = cx - w / 2, r = cx + w / 2, top = base - h;
    return '<path d="M' + l + ' ' + base + ' Q' + (l - w * 0.1) + ' ' + (base - h * 0.55) + ' ' + cx + ' ' + top + ' Q' + (r + w * 0.12) + ' ' + (base - h * 0.5) + ' ' + r + ' ' + base + ' Z" fill="' + c1 + '"/>' +
      '<path d="M' + (cx - w * 0.28) + ' ' + base + ' Q' + (cx - w * 0.3) + ' ' + (base - h * 0.4) + ' ' + cx + ' ' + (base - h * 0.62) + ' Q' + (cx + w * 0.32) + ' ' + (base - h * 0.38) + ' ' + (cx + w * 0.28) + ' ' + base + ' Z" fill="' + c2 + '"/>';
  }
  function snowFlakes(seed, x0, w, y0, h, n, rmax) {
    var rnd = PF.rnd(seed), s = "", i, x, y, r;
    for (i = 0; i < n; i++) {
      x = x0 + rnd() * w; y = y0 + rnd() * h; r = 3 + rnd() * rmax;
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#ffffff" opacity="0.9"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + (y - h).toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#ffffff" opacity="0.9"/>';
    }
    return s;
  }

  // ================= OBYVACKA (od snimku 0)
  var TX = 215;                                            // os stromceka
  function buildRoom() {
    if (st.xfr) return;
    var Hh = hero(), p = Hh.p, m = "", f = "", i, k, lights = ["", "", ""], cols = ["#ffd34d", "#ff5a4a", "#6ad1ff", "#7cf08a"];
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_xfWallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2b48"/><stop offset="1" stop-color="#4b3550"/></linearGradient>' +
      '<clipPath id="mo_xfWinC"><rect x="738" y="452" width="254" height="356"/></clipPath>' +
      '<clipPath id="mo_xfOutC"><rect x="-600" y="-700" width="2280" height="2900"/></clipPath>');
    m += '<rect x="-600" y="-700" width="2280" height="2900" fill="url(#mo_xfWallG)"/>';
    m += '<rect x="-600" y="1120" width="2280" height="330" fill="#3b2a3e"/><rect x="-600" y="1112" width="2280" height="14" fill="#5c4560"/>';
    m += '<rect x="-600" y="1446" width="2280" height="1300" fill="#2a1d22"/>';
    // okno vpravo hore so snezenim
    m += '<rect x="718" y="432" width="294" height="396" rx="12" fill="#6b5a73"/><rect x="738" y="452" width="254" height="356" fill="#1b2a55"/>' +
      '<g clip-path="url(#mo_xfWinC)"><circle cx="930" cy="520" r="34" fill="#efe9c8"/><path d="M738 760 Q820 720 900 752 T992 740 V808 H738 Z" fill="#eef3fb"/>' +
      '<g id="mo_xfWs">' + snowFlakes(7, 740, 250, 452, 360, 16, 4) + '</g></g>' +
      '<path d="M865 452 V808 M738 630 H992" stroke="#6b5a73" stroke-width="10"/><rect x="706" y="822" width="318" height="20" rx="6" fill="#7d6a86"/>';
    // girlanda so svetielkami pod stropom
    m += '<path d="M-40 400 Q170 470 380 400 T800 400 T1120 400" fill="none" stroke="#2f7d4a" stroke-width="22" stroke-linecap="round"/>';
    for (i = 0; i < 12; i++) { k = i % 3; lights[k] += '<circle cx="' + (-20 + i * 95) + '" cy="' + (418 + 22 * Math.sin(i * 1.3)) + '" r="11" fill="' + cols[i % 4] + '"/>'; }
    // stromcek: kmen, stojan, tri poschodia
    m += '<g id="mo_xfTree"><rect x="' + (TX - 26) + '" y="1300" width="52" height="110" fill="#6b4226"/>' +
      '<path d="M' + (TX - 92) + ' 1380 L' + (TX + 92) + ' 1380 L' + (TX + 74) + ' 1458 L' + (TX - 74) + ' 1458 Z" fill="#b8322c"/><rect x="' + (TX - 98) + '" y="1372" width="196" height="18" rx="6" fill="#d9483b"/>' +
      '<path d="M' + (TX - 230) + ' 1320 L' + TX + ' 900 L' + (TX + 230) + ' 1320 Z" fill="#1f6b3a"/>' +
      '<path d="M' + (TX - 190) + ' 1060 L' + TX + ' 680 L' + (TX + 190) + ' 1060 Z" fill="#26824a"/>' +
      '<path d="M' + (TX - 145) + ' 830 L' + TX + ' 470 L' + (TX + 145) + ' 830 Z" fill="#2e9655"/>' +
      '<path d="M' + TX + ' 400 l22 46 l50 6 l-37 34 l10 50 l-45 -25 l-45 25 l10 -50 l-37 -34 l50 -6 Z" fill="#ffd34d" stroke="#e0a823" stroke-width="5"/>';
    var orn = [[150, 1240, RED], [300, 1200, "#3f7fd9"], [210, 1150, "#ffd34d"], [110, 980, "#ffd34d"], [290, 1000, RED], [170, 760, "#3f7fd9"], [265, 780, "#ffd34d"], [215, 620, RED], [60, 1270, "#ffd34d"], [370, 1280, RED]];
    for (i = 0; i < orn.length; i++) m += '<circle cx="' + orn[i][0] + '" cy="' + orn[i][1] + '" r="22" fill="' + orn[i][2] + '"/><circle cx="' + (orn[i][0] - 7) + '" cy="' + (orn[i][1] - 7) + '" r="6" fill="#fff" opacity="0.6"/>';
    // svetielka na stromceku (retaz)
    var chain = [[[100, 1180], [330, 1130]], [[60, 1290], [380, 1250]], [[120, 960], [300, 920]], [[150, 760], [275, 730]]];
    for (i = 0; i < chain.length; i++) {
      var a = chain[i][0], b = chain[i][1];
      m += '<path d="M' + a[0] + ' ' + a[1] + ' Q' + ((a[0] + b[0]) / 2) + ' ' + (Math.max(a[1], b[1]) + 40) + ' ' + b[0] + ' ' + b[1] + '" fill="none" stroke="#1a3a24" stroke-width="5"/>';
      for (k = 0; k < 5; k++) {
        var u = k / 4, x = (1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * ((a[0] + b[0]) / 2) + u * u * b[0], y = (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * (Math.max(a[1], b[1]) + 40) + u * u * b[1];
        lights[(i + k) % 3] += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="12" fill="' + cols[(i + k) % 4] + '"/>';
      }
    }
    m += '<g id="mo_xfL0">' + lights[0] + '</g><g id="mo_xfL1">' + lights[1] + '</g><g id="mo_xfL2">' + lights[2] + '</g>';
    m += '<rect id="mo_xfChar" x="-20" y="390" width="470" height="960" fill="#140c0a" opacity="0"/></g>';
    // darceky
    function gift(x, y, w, h, c, rb) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c + '"/><rect x="' + (x + w / 2 - 9) + '" y="' + y + '" width="18" height="' + h + '" fill="' + rb + '"/>' +
        '<rect x="' + x + '" y="' + (y + h / 2 - 9) + '" width="' + w + '" height="18" fill="' + rb + '"/><path d="M' + (x + w / 2) + ' ' + y + ' q-34 -36 -40 -4 q20 10 40 4 q34 -36 40 -4 q-20 10 -40 4" fill="' + rb + '"/>';
    }
    m += gift(-10, 1330, 150, 128, "#3f7fd9", "#ffd34d") + gift(300, 1370, 120, 88, "#e8b82e", RED) + gift(800, 1350, 170, 108, "#2e9655", "#fbf5ea") + gift(930, 1400, 110, 58, RED, "#ffd34d");
    // ohen (za hrdinom)
    var fb = "", fs = "";
    var FL = [[TX - 150, 1340, 170, 420], [TX + 140, 1340, 170, 400], [TX, 1300, 260, 640], [TX - 90, 1050, 170, 430], [TX + 95, 1040, 170, 420], [TX, 860, 200, 520]];
    for (i = 0; i < FL.length; i++) fb += '<g id="mo_xfF' + i + '">' + flame(FL[i][0], FL[i][1], FL[i][2], FL[i][3], i % 2 ? "#ff7a1a" : "#ff5a1a", "#ffd34d") + '</g>';
    fs = '<g id="mo_xfS0">' + flame(TX - 40, 1300, 70, 150, "#ff6a1a", "#ffe066") + '</g><g id="mo_xfS1">' + flame(TX + 10, 1300, 60, 120, "#ff8a1a", "#ffe066") + '</g>';
    m += '<g id="mo_xfFire" opacity="0">' + fb + '</g><g id="mo_xfSmall" opacity="0">' + fs + '</g>';
    m += '<g id="mo_xfSpk" opacity="0">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (j) {
      var an = j * Math.PI / 4; return '<path d="M' + (TX - 20 + 28 * Math.cos(an)).toFixed(0) + ' ' + (1290 + 28 * Math.sin(an)).toFixed(0) + ' L' + (TX - 20 + 80 * Math.cos(an)).toFixed(0) + ' ' + (1290 + 80 * Math.sin(an)).toFixed(0) + '" stroke="#ffe066" stroke-width="10" stroke-linecap="round"/>'; }).join("") + '</g>';
    // vonku (svet, skryte)
    var out = '<g id="mo_xfOut" opacity="0"><rect x="-600" y="-700" width="2280" height="2900" fill="#16224a"/>' +
      '<circle cx="880" cy="470" r="60" fill="#efe9c8"/>' +
      '<path d="M-40 1060 L330 780 L700 1060 Z" fill="#5a3b3b"/><rect x="0" y="1050" width="660" height="420" fill="#7a4f45"/>' +
      '<rect x="70" y="1130" width="200" height="170" fill="#ff8a2a"/><rect id="mo_xfOutW" x="70" y="1130" width="200" height="170" fill="#ffd34d" opacity="0.5"/><path d="M170 1130 V1300 M70 1215 H270" stroke="#5a3b3b" stroke-width="10"/>' +
      '<rect x="400" y="1180" width="140" height="290" fill="#4a2f2a"/>' +
      '<g id="mo_xfOutSm"><ellipse cx="170" cy="1060" rx="80" ry="50" fill="#555b6b" opacity="0.8"/><ellipse cx="220" cy="960" rx="100" ry="60" fill="#4a5060" opacity="0.7"/></g>' +
      '<path d="M-600 1440 Q200 1400 1680 1440 V2200 H-600 Z" fill="#eef3fb"/>' +
      '<path d="M720 1440 l60 -260 l60 260 Z M960 1440 l45 -200 l45 200 Z" fill="#1f5a36"/>' +
      '<g clip-path="url(#mo_xfOutC)"><g id="mo_xfOs">' + snowFlakes(11, -40, 1160, 0, 1500, 60, 6) + '</g></g></g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_xfRoom">' + m + '</g>' + out);
    // popredie: zar, dym pod stropom, plamene na strope
    var sm = "";
    for (i = 0; i < 14; i++) sm += '<ellipse cx="' + (-600 + i * 180) + '" cy="' + (560 + (i % 2) * 30) + '" rx="150" ry="70" fill="#3a3436"/>';
    f += '<rect id="mo_xfGl" x="-600" y="-700" width="2280" height="2900" fill="#ff6a1a" opacity="0"/>';
    f += '<g id="mo_xfSm" opacity="0"><g id="mo_xfSmY"><rect x="-600" y="-700" width="2280" height="1260" fill="#2e292c"/>' + sm + '</g></g>';
    var cf = "";
    for (i = 0; i < 7; i++) cf += '<g id="mo_xfC' + i + '">' + flame(-20 + i * 180, 560, 220, 300, "#ff6a1a", "#ffd34d") + '</g>';
    f += '<g id="mo_xfCeil" opacity="0">' + cf + '</g>';
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_xfFront">' + f + '</g>');
    // nekonecne slucky (od snimku 0, cele periody)
    yoyo("#mo_xfL0", { opacity: 1 }, { opacity: 0.25 }, 1.2);
    yoyo("#mo_xfL1", { opacity: 0.25 }, { opacity: 1 }, 1.2);
    yoyo("#mo_xfL2", { opacity: 1 }, { opacity: 0.4 }, 0.8);
    loopTo("#mo_xfWs", { y: 0 }, { y: 360 }, 6);
    loopTo("#mo_xfOs", { y: 0 }, { y: 1500 }, 10);
    Hh.shadow(false, 0);
    st.xfr = 1;
  }
  function flick(t, t1) {
    var e = t1 || TOT();
    for (var i = 0; i < 6; i++) {
      var b = [1340, 1340, 1300, 1050, 1040, 860][i], x = [TX - 150, TX + 140, TX, TX - 90, TX + 95, TX][i];
      yoyo("#mo_xfF" + i, { scaleY: 0.86, scaleX: 1.04, svgOrigin: x + " " + b }, { scaleY: 1.14, scaleX: 0.94, svgOrigin: x + " " + b }, 0.36 + 0.07 * i, t, e);
    }
  }
  function fireReg() {
    R.dirty("xffire", function (tt, d) {
      var q = d ? 0.35 : 0.01;
      PF.O("#mo_xfFire", 1, 0, tt, q); PF.O("#mo_xfSmall", 1, 0, tt, q); PF.O("#mo_xfChar", 0.55, 0, tt, q); PF.O("#mo_xfGl", 0.2, 0, tt, q); PF.O("#mo_xfCeil", 1, 0, tt, q);
    });
  }

  M.xfroom = function (t, mode, t1, o) {
    o = o || {}; buildRoom();
    if (mode === "spark") {
      PF.S("#mo_xfSpk", { opacity: 1 }, t);
      tl.fromTo("#mo_xfSpk", { scale: 0.3, svgOrigin: (TX - 20) + " 1290" }, { scale: 1.6, duration: 0.3, ease: "power2.out", immediateRender: false }, t);
      PF.O("#mo_xfSpk", 1, 0, t + 0.25, 0.15);
      PF.O("#mo_xfSmall", 0, 1, t + 0.15, 0.15);
      tl.fromTo("#mo_xfSmall", { scale: 0.2, svgOrigin: TX + " 1300" }, { scale: 1.5, duration: Math.max(0.6, Math.min(2.4, (t1 || t + 2) - t - 0.2)), ease: "power1.in", immediateRender: false }, t + 0.15);
      yoyo("#mo_xfS0", { scaleY: 0.8, svgOrigin: (TX - 40) + " 1300" }, { scaleY: 1.2, svgOrigin: (TX - 40) + " 1300" }, 0.3, t, TOT());
      yoyo("#mo_xfS1", { scaleY: 1.2, svgOrigin: (TX + 10) + " 1300" }, { scaleY: 0.8, svgOrigin: (TX + 10) + " 1300" }, 0.26, t, TOT());
      fireReg();
      return null;
    }
    if (mode === "burst") {
      flash(t, 0.55); PF.punch(t, 1.04); shake(t, 0.4, 12);
      PF.S("#mo_xfFire", { opacity: 1 }, t);
      tl.fromTo("#mo_xfFire", { scale: 0.15, svgOrigin: TX + " 1340" }, { scale: 1, duration: 0.55, ease: "back.out(1.6)", immediateRender: false }, t);
      PF.O("#mo_xfChar", 0, 0.55, t + 0.2, 1.2);
      PF.O("#mo_xfGl", 0, 0.2, t, 0.4);
      flick(t, TOT());
      fireReg();
      return null;
    }
    if (mode === "ceil") {
      PF.S("#mo_xfSm", { opacity: 1 }, t);
      tl.fromTo("#mo_xfSmY", { y: -760 }, { y: -330, duration: 0.9, ease: "power1.out", immediateRender: false }, t);
      tl.fromTo("#mo_xfSmY", { x: 0 }, { x: -180, duration: Math.max(1, (t1 || t + 3) - t), ease: "none", immediateRender: false }, t);
      tl.to("#mo_xfSmY", { y: -150, duration: 1.0, ease: "power1.inOut" }, t + 1.0);
      R.dirty("xfsmoke", function (tt, d) { PF.O("#mo_xfSm", 1, 0, tt, d ? 0.35 : 0.01); });
      return null;
    }
    if (mode === "blaze") {
      flash(t, 0.85); PF.punch(t, 1.05); shake(t, 0.6, 18);
      PF.S("#mo_xfCeil", { opacity: 1 }, t);
      tl.fromTo("#mo_xfCeil", { scaleY: 0.1, svgOrigin: "540 560" }, { scaleY: 1, duration: 0.4, ease: "power2.out", immediateRender: false }, t);
      for (var i = 0; i < 7; i++) yoyo("#mo_xfC" + i, { scaleY: 0.85, svgOrigin: (-20 + i * 180) + " 560" }, { scaleY: 1.18, svgOrigin: (-20 + i * 180) + " 560" }, 0.3 + 0.05 * (i % 3), t + 0.4, TOT());
      tl.to("#mo_xfGl", { opacity: 0.38, duration: 0.3 }, t);
      fireReg();
      return null;
    }
    return null;
  };

  // ================= HRDINA
  M.xfhero = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); var Hh = hero(), p = Hh.p, f0 = C().face0, a0 = C().arms0;
    R.dirty("xfface", function (tt, d) { R.setFace(tt, f0, d ? 0.2 : 0); Hh.look(0, 0, tt, d ? 0.2 : 0); });
    if (mode === "look") { Hh.look(-12, 2, t, 0.2); R.setFace(t + 0.1, o.face || "worried", 0.15); return null; }
    if (mode === "shock") {
      R.setFace(t, "shocked", 0.1); PF.XY(p + "float", { ty: -40 }, t, 0.16, "power2.out", 1);
      Hh.arm("L", 60, t, 0.2); Hh.arm("R", -60, t, 0.2); Hh.arm("L", a0[0], t + 0.6, 0.3); Hh.arm("R", a0[1], t + 0.6, 0.3);
      return null;
    }
    if (mode === "run") {
      R.setFace(t, "worried", 0.1); Hh.look(12, 0, t, 0.15);
      var d = Math.max(0.6, Math.min(1.0, (t1 || t + 1) - t - 0.1));
      Hh.run(t, t + d, 0.3, 20, -20, 0.5);
      PF.X(p + "float", { tx: 760 }, t + 0.1, d, "power1.in");
      R.dirty("xfpose", function (tt, dd) { PF.X(p + "float", { tx: 0, ty: 0, r: 0 }, tt, dd ? 0.3 : 0); });
      return null;
    }
    return null;
  };

  // ================= KARTA TEPLOTY
  M.xfheat = function (t, mode, t1, o) {
    o = o || {}; buildRoom();
    if (!st.xfh) {
      st.xfh = 1;
      UI().insertAdjacentHTML("beforeend",
        '<div class="mo mo-right" id="mo_xfH" style="top:470px"><div class="mo-paper" id="mo_xfHIn" style="padding:14px 18px 12px;width:330px">' +
        '<span class="mo-lbl" style="font-size:40px">EYE LEVEL</span>' +
        '<svg viewBox="0 0 400 470" width="300" height="352" style="position:static;display:block;width:300px;height:352px;margin:6px auto 0">' +
        '<rect x="150" y="20" width="100" height="330" rx="50" fill="#efe6d4" stroke="' + INK + '" stroke-width="8"/>' +
        '<circle cx="200" cy="380" r="70" fill="' + RED + '" stroke="' + INK + '" stroke-width="8"/>' +
        '<rect id="mo_xfHM" x="175" y="60" width="50" height="320" fill="' + RED + '"/>' +
        '<path d="M262 90 H300 M262 160 H290 M262 230 H300 M262 300 H290" stroke="' + INK + '" stroke-width="6"/>' +
        '</svg><div id="mo_xfHT" style="font-family:Pop;font-weight:600;font-size:92px;color:' + RED + ';line-height:1;margin-top:4px">600°F</div></div></div>');
    }
    PF.S("#mo_xfH", { opacity: 1 }, t);
    tl.fromTo("#mo_xfHIn", { scale: 0.4, rotation: 8 }, { scale: 1, rotation: 2, duration: 0.35, ease: "back.out(2)", immediateRender: false }, t);
    tl.fromTo("#mo_xfHM", { attr: { y: 340, height: 40 } }, { attr: { y: 60, height: 320 }, duration: 1.1, ease: "power2.in", immediateRender: false }, t + 0.2);
    tl.fromTo("#mo_xfHT", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 1.2);
    PF.punch(t + 1.25, 1.03);
    R.dirty("xfheat", function (tt, d) { PF.O("#mo_xfH", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= DVERE (celoplosny panel)
  M.xfdoor = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); var Hh = hero(), p = Hh.p;
    if (!st.xfd) {
      st.xfd = 1;
      var fl = "";
      for (var i = 0; i < 5; i++) fl += '<g id="mo_xfDf' + i + '">' + flame(300 + i * 120, 1460, 200, 520 + (i % 2) * 160, "#ff6a1a", "#ffd34d") + '</g>';
      UI().insertAdjacentHTML("beforeend",
        '<div id="mo_xfD" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0">' +
        '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">' +
        '<rect width="1080" height="1920" fill="#46384f"/><rect y="1460" width="1080" height="460" fill="#2a1d22"/>' +
        '<rect x="200" y="380" width="680" height="1100" fill="#2a1d22"/>' +
        '<rect x="230" y="410" width="620" height="1050" fill="#ff7a1a"/><g id="mo_xfDfl">' + fl + '</g>' +
        '<rect id="mo_xfDgap" x="230" y="1446" width="620" height="16" fill="#ffb02a" opacity="0"/>' +
        '<g id="mo_xfDl"><rect x="230" y="410" width="620" height="1040" fill="#8a5a3a" stroke="#5e3a24" stroke-width="10"/>' +
        '<rect x="290" y="470" width="500" height="380" fill="none" stroke="#6b4428" stroke-width="12"/><rect x="290" y="910" width="500" height="460" fill="none" stroke="#6b4428" stroke-width="12"/>' +
        '<circle cx="790" cy="900" r="26" fill="#e0b04a"/>' +
        '<path d="M470 560 q-40 30 0 60 q40 30 0 60 M540 540 l0 160 M610 560 q40 30 0 60 q-40 30 0 60" stroke="#2f7d4a" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="540" cy="700" r="18" fill="' + RED + '"/></g>' +
        '</svg></div>');
    }
    PF.S("#mo_xfD", { opacity: 1 }, t);
    tl.fromTo("#mo_xfD", { clipPath: "circle(0px at 900px 960px)" }, { clipPath: "circle(2300px at 900px 960px)", duration: 0.35, ease: "power1.in", immediateRender: false }, t);
    PF.S("#mo_xfD", { clipPath: "none" }, t + 0.37);
    for (var j = 0; j < 5; j++) yoyo("#mo_xfDf" + j, { scaleY: 0.85, svgOrigin: (300 + j * 120) + " 1460" }, { scaleY: 1.15, svgOrigin: (300 + j * 120) + " 1460" }, 0.3 + 0.06 * j, t, (t1 || t + 3));
    var tc = o.close !== undefined ? t + o.close : t + 0.5;
    tl.fromTo("#mo_xfDl", { scaleX: 0.08, svgOrigin: "230 930" }, { scaleX: 1, duration: 0.42, ease: "power3.in", immediateRender: false }, tc - 0.42);
    PF.S("#mo_xfDgap", { opacity: 1 }, tc);
    tl.to("#mo_xfDgap", { opacity: 0, duration: 0.8, ease: "power1.in" }, tc + 0.4);
    PF.punch(tc, 1.05); shake(tc, 0.35, 16);
    // hrdina sa pod panelom vrati do stredu (kamera na zaciatku dalsej vety)
    PF.X(p + "float", { tx: 0, ty: 0, r: 0 }, t + 0.45, 0);
    R.setFace(t + 0.45, C().face0, 0);
    R.dirty("xfdoor", function (tt, d) { PF.O("#mo_xfD", 1, 0, tt, d ? 0.25 : 0.01); });
    return null;
  };

  // ================= VONKU + TELEFON
  M.xfout = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); var Hh = hero();
    if (mode === "call") {
      if (!st.xfc) {
        st.xfc = 1;
        UI().insertAdjacentHTML("beforeend",
          '<div class="mo mo-right" id="mo_xfP" style="top:430px"><div class="mo-paper" id="mo_xfPIn" style="padding:12px 16px;width:270px">' +
          '<svg viewBox="0 0 330 520" width="250" height="394" style="position:static;display:block;width:250px;height:394px;margin:4px auto 0">' +
          '<g id="mo_xfPw"><path d="M40 120 A150 150 0 0 0 40 400" fill="none" stroke="#3fbf6a" stroke-width="12" stroke-linecap="round"/><path d="M290 120 A150 150 0 0 1 290 400" fill="none" stroke="#3fbf6a" stroke-width="12" stroke-linecap="round"/></g>' +
          '<rect x="80" y="30" width="170" height="460" rx="30" fill="' + INK + '"/><rect x="96" y="70" width="138" height="360" rx="8" fill="#e9f7ee"/>' +
          txt(165, 230, "9-1-1", 46, INK) + '<circle cx="165" cy="340" r="40" fill="#3fbf6a"/>' +
          '<path d="M146 330 q8 -18 18 -6 l6 8 q4 6 -4 10 q8 14 18 18 q4 -8 10 -4 l8 6 q12 10 -6 18 q-40 -6 -50 -50 Z" fill="#fff"/>' +
          '</svg></div></div>');
      }
      PF.S("#mo_xfP", { opacity: 1 }, t);
      tl.fromTo("#mo_xfPIn", { scale: 0.4, rotation: -8 }, { scale: 1, rotation: -2, duration: 0.35, ease: "back.out(2)", immediateRender: false }, t);
      yoyo("#mo_xfPw", { scale: 0.85, opacity: 0.3, svgOrigin: "165 260" }, { scale: 1.08, opacity: 1, svgOrigin: "165 260" }, 0.5, t + 0.2, (t1 || t + 2.5));
      Hh.arm("R", -100, t, 0.3);
      R.dirty("xfcall", function (tt, d) { PF.O("#mo_xfP", 1, 0, tt, d ? 0.2 : 0.01); Hh.arm("R", C().arms0[1], tt, d ? 0.3 : 0.01); });
      return null;
    }
    PF.S("#mo_xfOut", { opacity: 1 }, t);
    R.clean("xfsmoke", t, 0); R.clean("xffire", t, 0);
    yoyo("#mo_xfOutW", { opacity: 0.2 }, { opacity: 0.8 }, 0.4, t, (t1 || t + 3) + 1);
    tl.fromTo("#mo_xfOutSm", { y: 0, opacity: 0.6 }, { y: -160, opacity: 1, duration: 3, ease: "none", immediateRender: false }, t);
    Hh.shadow(true, t, 0.01);
    R.setFace(t, "worried", 0);
    R.dirty("xfout", function (tt, d) { PF.O("#mo_xfOut", 1, 0, tt, d ? 0.3 : 0.01); Hh.shadow(false, tt, 0.01); });
    return null;
  };

  // ================= POLIEVANIE
  M.xfwater = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); var Hh = hero(), p = Hh.p;
    if (!st.xfw) {
      st.xfw = 1;
      var dr = "";
      for (var i = 0; i < 6; i++) dr += '<ellipse id="mo_xfWd' + i + '" cx="' + (TX + 90) + '" cy="1200" rx="9" ry="16" fill="#6ad1ff" opacity="0"/>';
      document.getElementById(p + "float").insertAdjacentHTML("beforebegin",
        '<g id="mo_xfW" opacity="0"><g id="mo_xfWc"><path d="M330 1090 h150 v120 h-150 Z" fill="#3f9fd9" stroke="' + INK + '" stroke-width="7"/>' +
        '<path d="M330 1120 L250 1060 L242 1072 L322 1150" fill="#3f9fd9" stroke="' + INK + '" stroke-width="7"/>' +
        '<path d="M380 1090 q25 -70 50 0" fill="none" stroke="' + INK + '" stroke-width="9"/></g>' + dr + '</g>');
    }
    PF.S("#mo_xfW", { opacity: 1 }, t);
    tl.fromTo("#mo_xfWc", { x: 200, rotation: 0, scale: 1.5, svgOrigin: "405 1150" }, { x: 0, rotation: 0, scale: 1.5, duration: 0.3, ease: "power2.out", immediateRender: false }, t);
    tl.to("#mo_xfWc", { rotation: -28, svgOrigin: "405 1150", duration: 0.3, ease: "power2.inOut" }, t + 0.3);
    for (var k = 0; k < 6; k++) {
      var td = t + 0.55 + k * 0.12;
      PF.S("#mo_xfWd" + k, { opacity: 1 }, td);
      tl.fromTo("#mo_xfWd" + k, { attr: { cx: 175, cy: 1090 } }, { attr: { cx: 205 - k * 4, cy: 1380 }, duration: 0.4, ease: "power1.in", immediateRender: false }, td);
      PF.S("#mo_xfWd" + k, { opacity: 0 }, td + 0.4);
    }
    R.setFace(t + 0.4, "happy", 0.15);
    R.dirty("xfwater", function (tt, d) { PF.O("#mo_xfW", 1, 0, tt, d ? 0.25 : 0.01); });
    return null;
  };
})();
