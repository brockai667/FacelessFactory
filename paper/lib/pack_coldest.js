// pack_coldest.js - momenty pre video 064 The Coldest Body That Came Back
// zrav   ""      = zasnezena roklina od snimku 0 (obloha, hory a fjord, svahy so smrekmi, zamrznuty potok, sneh pada v slucke; bez dirty)
//        "cam"   = pohyb kamery (o: s, x, y, d); "jolt" = otras + punch; "gust" = naraz snehu (biely zablesk, letiace vlocky, sam zmizne)
// ztherm ""      = velky teplomer BODY TEMP vpravo od snimku 0: "?°F", trubica prikryta namrazou s otaznikmi, bezec "?" (bez dirty)
//        "pulse" / "frost" (zablesk namrazy) / "scan" (bezec hlada) / "band" (pas HYPOTHERMIA pod 95 °F, dirty "zband")
//        "answer" (namraza zmizne, cervena ciara spadne na 56.7 °F, dirty "zans") / "c" (≈ 13.7 °C) / "rise" (pomale zohrievanie)
// zface  = vyraz tvare bez pohybu kamery, o.look = [x, y] (dirty "face", "zlook")
// zmon   ""/"flat0" = karta HEART s EKG (bije / rovna ciara), "flat" = srdce sa zastavi, "team" = dvere, lekari pribehnu, "beat" = znova bije (dirty "zmon")
// zstream "" = karta NORWAY · 1999 (svah, potok), "pin", "ski", "fall" = lyziarka spadne do potoka, "under" = rez pod ladom (vzduchova kapsa),
//        "pull" = priatelia tahaju, "clock" = kruh 0 -> 80 MIN (dirty "zstream")
// zhosp  "" = karta HOSPITAL (lozko, pristroj srdce-pluca, monitor), "tubes" = hadicky z modrej do cervenej, "quote" = citat,
//        "beat" = monitor znova bije, "work" = postava v bielom plasti ide do nemocnice (dirty "zhosp")
// zcpr   "" = karta DON'T ASSUME (nehybny clovek v snehu, zachranca), "phone" = GET HELP, "cpr" = START CPR, tlaky (dirty "zcpr")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake, uid = H.uid;
  var INK = "#2b2320", RED = "#d9483b", PAPER = "#fbf5ea", GRN = "#3aa45c", BLUE = "#3f6fc9", ICE = "#bfe3f5", ICED = "#7fb5d8";
  var SKI = "#d23b34", SKID = "#a52a25", WHT = "#f4f4f2";
  function flash(t, a) { tl.fromTo("#mo_flash", { opacity: a || 0.6 }, { opacity: 0, duration: 0.25, ease: "power1.out", immediateRender: false }, t); }
  function faceBack() { R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function pulse(sel, t, s, d) { tl.fromTo(sel, { scale: 1 }, { scale: s || 1.15, duration: d || 0.13, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t); }

  // ================= ROKLINA (pozadie od snimku 0)
  function pine(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-9" y="-10" width="18" height="40" fill="#5b4334"/>' +
      '<path d="M0 -190 L60 -80 L34 -80 L82 0 L-82 0 L-34 -80 L-60 -80 Z" fill="#2f5d4e" stroke="#244a3e" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M0 -190 L26 -142 Q0 -128 -26 -142 Z M-34 -80 Q0 -66 34 -80 L44 -62 Q0 -46 -44 -62 Z" fill="#f4f9fd"/></g>';
  }
  function buildRav() {
    if (st.zr) return st.zr;
    var Hh = C().hero, p = Hh.p, m = "", i, T = PF.VO.total, rr = PF.rnd(6401);
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_zcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0dd"/><stop offset="1" stop-color="#dcebf7"/></linearGradient>' +
      '<linearGradient id="mo_zcSn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6fafd"/><stop offset="1" stop-color="#d6e5f1"/></linearGradient>' +
      '<linearGradient id="mo_zcFl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef5fb"/><stop offset="0.45" stop-color="#cfe0ee"/><stop offset="1" stop-color="#8fa9c4"/></linearGradient>');
    m += '<rect x="-500" y="-500" width="2080" height="2900" fill="url(#mo_zcSky)"/>';
    // vzdialene hory a fjord
    m += '<path d="M-500 760 L-260 520 L-120 640 L60 430 L250 640 L420 500 L600 690 L760 460 L930 620 L1110 420 L1300 600 L1580 470 V900 H-500 Z" fill="#9fb4cc" stroke="#869cb6" stroke-width="5"/>';
    m += '<path d="M60 430 L110 488 L82 500 L40 478 Z M760 460 L812 520 L780 528 L742 500 Z M1110 420 L1160 478 L1128 486 L1090 466 Z" fill="#f4f8fc"/>';
    m += '<rect x="-500" y="760" width="2080" height="70" fill="#5f86ad"/><path d="M-500 772 H1580" stroke="#c9dcee" stroke-width="5" stroke-dasharray="60 40" opacity="0.7"/>';
    // svahy rokliny
    m += '<path d="M-500 420 Q-120 500 120 840 Q260 1080 400 1330 L-500 1330 Z" fill="url(#mo_zcSn)" stroke="#b3c8dc" stroke-width="7"/>';
    m += '<path d="M1580 380 Q1180 470 960 820 Q820 1060 690 1330 L1580 1330 Z" fill="url(#mo_zcSn)" stroke="#b3c8dc" stroke-width="7"/>';
    m += '<g fill="none" stroke="#c2d5e6" stroke-width="5" stroke-linecap="round"><path d="M-80 640 q90 30 150 110"/><path d="M40 900 q70 40 110 120"/><path d="M1120 610 q-90 40 -140 120"/><path d="M980 920 q-60 50 -90 130"/></g>';
    m += pine(-60, 640, 0.9) + pine(70, 780, 0.75) + pine(-140, 900, 1.0) + pine(170, 1000, 0.62) + pine(1100, 600, 0.95) + pine(990, 760, 0.72) + pine(1190, 880, 1.05) + pine(900, 980, 0.6);
    // dno rokliny + zamrznuty potok
    m += '<rect x="-500" y="1300" width="2080" height="1100" fill="url(#mo_zcFl)"/>';
    m += '<ellipse cx="540" cy="1468" rx="190" ry="20" fill="#7f97b0" opacity="0.35"/>';
    m += '<path d="M-500 1352 Q 200 1318 540 1340 Q 900 1362 1580 1330 L1580 1408 Q 900 1440 540 1418 Q 200 1396 -500 1430 Z" fill="' + ICE + '" stroke="' + ICED + '" stroke-width="6"/>';
    m += '<g fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"><path d="M60 1370 l60 14 l40 -10"/><path d="M820 1372 l50 16 l60 -8"/><path d="M-200 1392 l80 -12"/><path d="M1180 1360 l70 10"/></g>';
    // padajuci sneh (slucka bez skoku: vzor s periodou 1000 px)
    var fl = "";
    for (i = 0; i < 34; i++) {
      var fx = -300 + rr() * 1680, fy = rr() * 1000, fr = 4 + rr() * 6;
      for (var k = -1; k < 2; k++) fl += '<circle cx="' + fx.toFixed(0) + '" cy="' + (fy + k * 1000 - 200).toFixed(0) + '" r="' + fr.toFixed(1) + '"/>';
    }
    m += '<g id="mo_zcSf" transform="translate(0 0)" fill="#ffffff" opacity="0.9">' + fl + '</g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_zcBg">' + m + '</g>');
    if (T > 0) {
      var P = PF.loopPeriod(6.5), n = Math.max(1, Math.round(T / P));
      tl.set("#mo_zcSf", { attr: { transform: "translate(0 0)" } }, 0);
      tl.fromTo("#mo_zcSf", { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(-60 1000)" }, duration: P, ease: "none", repeat: n - 1, immediateRender: false }, 0);
    }
    Hh.shadow(false, 0);
    // vrstva pre naraz snehu (obrazovka)
    var gs = "";
    for (i = 0; i < 16; i++) gs += '<line id="mo_zcGl' + i + '" x1="0" y1="0" x2="' + (120 + rr() * 160).toFixed(0) + '" y2="' + (16 + rr() * 20).toFixed(0) + '" stroke="#ffffff" stroke-width="' + (6 + rr() * 6).toFixed(0) + '" stroke-linecap="round" opacity="0"/>';
    UI().insertAdjacentHTML("beforeend", '<div id="mo_zcG" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;background:rgba(240,247,253,.75)"></div>' +
      '<svg id="mo_zcGs" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible">' + gs + '</svg>');
    st.zr = { rr: rr };
    return st.zr;
  }
  function gust(t, big) {
    var rr = PF.rnd(6402 + Math.round(t * 10)), i;
    tl.fromTo("#mo_zcG", { opacity: big ? 0.85 : 0.5 }, { opacity: 0, duration: 0.45, ease: "power1.out", immediateRender: false }, t);
    for (i = 0; i < 16; i++) {
      var sel = "#mo_zcGl" + i, y0 = 300 + rr() * 1150, tt = t + i * 0.018;
      PF.S(sel, { opacity: 0.95 }, tt);
      tl.fromTo(sel, { x: -320 - rr() * 200, y: y0 }, { x: 1180 + rr() * 200, y: y0 + 60 + rr() * 120, duration: 0.42 + rr() * 0.15, ease: "power1.in", immediateRender: false }, tt);
      PF.S(sel, { opacity: 0 }, tt + 0.6);
    }
    shake(t, 0.35, 12); PF.punch(t + 0.04, 1.03);
  }
  M.zrav = function (t, mode, t1, o) {
    o = o || {}; buildRav();
    if (!mode) return null;
    if (mode === "cam") { R.camTo(t, o.s || 1.2, o.x == null ? 540 : o.x, o.y == null ? 960 : o.y, o.d || 0.35, "power2.inOut"); return null; }
    if (mode === "jolt") { shake(t, 0.3, o.amp || 10); PF.punch(t + 0.03, 1.035); return null; }
    if (mode === "gust") { gust(t, o.big !== false); return null; }
    return null;
  };

  M.zface = function (t, name, t1, o) {
    o = o || {}; var Hh = C().hero;
    R.setFace(t, name || "worried"); faceBack();
    if (o.look) {
      Hh.look(o.look[0], o.look[1], t, 0.2);
      R.dirty("zlook", function (tt, d) { var l = C().look0; C().hero.look(l[0], l[1], tt, d ? 0.2 : 0.01); });
    }
    return null;
  };

  // ================= TEPLOMER (od snimku 0)
  function ty(T) { return 620 - (T - 50) * 10.5; }       // teplota (°F) -> y v SVG teplomera
  var V0 = '<span style="display:block;line-height:132px;font-size:124px">?°F</span>';
  var V1 = '<span style="display:block;line-height:132px;font-size:78px;color:' + RED + '">56.7°F</span>';
  function buildTherm() {
    if (st.zt) return st.zt;
    var tk = "", T, cov = "";
    for (T = 50; T <= 105; T += 5) tk += '<line x1="' + (T % 10 ? 116 : 100) + '" y1="' + ty(T).toFixed(1) + '" x2="138" y2="' + ty(T).toFixed(1) + '" stroke="' + INK + '" stroke-width="' + (T % 10 ? 4 : 7) + '" stroke-linecap="round"/>';
    [170, 340, 510].forEach(function (y) { cov += '<text x="168" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:66px;text-anchor:middle;fill:#3a6690">?</text>'; });
    var sv = '<svg viewBox="0 0 330 780" style="position:absolute;left:0;top:262px;width:330px;height:780px;overflow:visible">' +
      // pas hypotermie (skryty)
      '<g id="mo_zcTb" opacity="0"><rect x="208" y="' + ty(95).toFixed(1) + '" width="96" height="' + (640 - ty(95)).toFixed(1) + '" rx="14" fill="#cfe6f8" stroke="#5f9fd4" stroke-width="5"/>' +
      '<text transform="translate(268 ' + ((ty(95) + 640) / 2).toFixed(0) + ') rotate(-90)" style="font-family:Pop;font-weight:600;font-size:40px;text-anchor:middle;fill:#1f5f99">HYPOTHERMIA</text>' +
      '<line x1="196" y1="' + ty(95).toFixed(1) + '" x2="312" y2="' + ty(95).toFixed(1) + '" stroke="#1f5f99" stroke-width="7" stroke-linecap="round"/>' +
      '<g id="mo_zcTbL"><rect x="206" y="' + (ty(95) - 70).toFixed(1) + '" width="114" height="56" rx="12" fill="#1f5f99"/>' +
      '<text x="263" y="' + (ty(95) - 28).toFixed(1) + '" style="font-family:Pop;font-weight:600;font-size:40px;text-anchor:middle;fill:#ffffff">95°F</text></g></g>' +
      // trubica + banka
      '<rect x="136" y="16" width="64" height="660" rx="32" fill="#ffffff" stroke="' + INK + '" stroke-width="9"/>' +
      '<circle cx="168" cy="704" r="68" fill="#ffffff" stroke="' + INK + '" stroke-width="9"/>' +
      '<rect id="mo_zcTl" x="150" y="' + ty(103) + '" width="36" height="' + (704 - ty(103)) + '" fill="' + RED + '"/>' +
      '<circle cx="168" cy="704" r="52" fill="' + RED + '"/><circle cx="150" cy="686" r="12" fill="#ffffff" opacity="0.5"/>' + tk +
      // ciarka 56.7 (skryta)
      '<g id="mo_zcTa" opacity="0"><line x1="96" y1="' + ty(56.7).toFixed(1) + '" x2="240" y2="' + ty(56.7).toFixed(1) + '" stroke="' + RED + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 9"/></g>' +
      // namraza s otaznikmi
      '<g id="mo_zcTc"><rect x="140" y="20" width="56" height="600" rx="28" fill="#e6f1fa" stroke="#9cc3e0" stroke-width="5"/>' + cov +
      '<path d="M150 70 l14 18 l-6 22 M182 250 l-12 16 l8 20 M152 430 l16 14 l-4 22" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/></g>' +
      // sipky zohrievania (skryte)
      '<g id="mo_zcTw" opacity="0" fill="' + RED + '"><path d="M44 520 l22 -30 l22 30 Z"/><path d="M44 440 l22 -30 l22 30 Z" opacity="0.7"/><path d="M44 360 l22 -30 l22 30 Z" opacity="0.45"/></g>' +
      // bezec tipu "?"
      '<g id="mo_zcTm"><g id="mo_zcTmIn"><path d="M10 -32 H96 L130 0 L96 32 H10 Q0 32 0 22 V-22 Q0 -32 10 -32 Z" fill="#ff9f1c" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<text id="mo_zcTmT" x="52" y="17" style="font-family:Pop;font-weight:600;font-size:48px;text-anchor:middle;fill:' + INK + '">?</text>' +
      '<text id="mo_zcTmN" x="52" y="15" opacity="0" style="font-family:Pop;font-weight:600;font-size:40px;text-anchor:middle;fill:' + INK + '">95</text></g></g></svg>';
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_zcT" style="position:absolute;left:736px;top:398px;width:330px;height:1050px">' +
      '<div id="mo_zcTIn" style="position:absolute;left:0;top:0;width:330px;height:1050px;background:' + PAPER + ';border-radius:24px;box-shadow:0 12px 0 rgba(43,35,32,.35);transform-origin:50% 50%">' +
      '<div style="position:absolute;left:0;top:6px;width:330px;height:50px;font-family:Hand;font-weight:700;font-size:42px;letter-spacing:.1em;line-height:50px;text-align:center;color:' + RED + '">BODY TEMP</div>' +
      '<div id="mo_zcTv" style="position:absolute;left:0;top:76px;width:330px;height:132px;overflow:hidden;font-family:Pop;font-weight:600;font-size:124px;line-height:132px;text-align:center;color:' + INK + ';transform-origin:50% 50%">' + V0 + '</div>' +
      '<div id="mo_zcTs" style="position:absolute;left:0;top:212px;width:330px;height:46px;opacity:0;font-family:Hand;font-weight:700;font-size:44px;line-height:46px;text-align:center;color:#1f5f99">≈ 13.7°C</div>' +
      '<div id="mo_zcTr" style="position:absolute;left:0;top:212px;width:330px;height:46px;opacity:0;font-family:Hand;font-weight:700;font-size:40px;letter-spacing:.06em;line-height:46px;text-align:center;color:' + RED + '">REWARMING ▲</div>' +
      sv + '</div></div>');
    PF.P("mo_zcTm", 0, 0, { tx: 4, ty: 330 }); PF.P("mo_zcTmIn", 65, 0, {});
    st.zt = { ly: ty(103), my: 330, ans: false, band: false };
    return st.zt;
  }
  function lvl(t, y, dur, ease) { var S = st.zt; PF.AT("#mo_zcTl", { y: S.ly, height: 704 - S.ly }, { y: y, height: 704 - y }, t, dur, ease); S.ly = y; }
  function mk(t, y, dur, ease) { var S = st.zt; PF.X("mo_zcTm", { ty: y }, t, dur, ease || "power2.inOut"); S.my = y; }
  M.ztherm = function (t, mode, t1, o) {
    o = o || {}; var S = buildTherm(), T1 = t1 || t + 2;
    if (!mode) {                                     // od snimku 0: "?" pulzuje, bezec sa hyba
      pulse("#mo_zcTv", t + 0.15, 1.2); pulse("#mo_zcTv", t + 1.45, 1.15);
      PF.XY("mo_zcTm", { ty: 250 }, t + 0.1, 0.32, "sine.inOut", 1);
      PF.XY("mo_zcTm", { ty: 420 }, t + 0.9, 0.32, "sine.inOut", 1);
      return null;
    }
    if (mode === "pulse") {
      pulse("#mo_zcTv", t, o.s || 1.2);
      tl.fromTo("#mo_zcTIn", { rotation: 0 }, { rotation: 2, duration: 0.06, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t);
      PF.XY("mo_zcTmIn", { s: 1.25 }, t, 0.12, "power2.out", 1);
      shake(t, 0.25, 8); PF.punch(t + 0.03, 1.03);
      return null;
    }
    if (mode === "frost") {                          // zablesk namrazy po celej karte
      tl.fromTo("#mo_zcTIn", { boxShadow: "0 12px 0 rgba(43,35,32,.35), inset 0 0 0 0 rgba(127,181,216,0)" }, { boxShadow: "0 12px 0 rgba(43,35,32,.35), inset 0 0 90px 30px rgba(127,181,216,.95)", duration: 0.12, yoyo: true, repeat: 1, ease: "power1.out", immediateRender: false }, t);
      tl.fromTo("#mo_zcTIn", { scale: 1 }, { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
      flash(t, 0.35); shake(t, 0.25, 9);
      return null;
    }
    if (mode === "scan") {                           // bezec hlada: hore, dole, do stredu
      var d = Math.max(0.9, Math.min(1.6, T1 - t - 0.2)) / 3;
      mk(t, 90, d, "power2.out"); mk(t + d, 560, d * 1.2); mk(t + d * 2.2, 330, d * 0.8, "back.out(2)");
      PF.punch(t + d * 3, 1.02);
      return null;
    }
    if (mode === "band") {                           // napoveda: pas hypotermie pod 95 °F
      PF.O("#mo_zcTb", 0, 1, t, 0.12);
      tl.fromTo("#mo_zcTbL", { scale: 2, svgOrigin: "263 " + (ty(95) - 42) }, { scale: 1, duration: 0.22, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.22, 1.03); shake(t + 0.22, 0.2, 7);
      S.band = true;
      R.dirty("zband", function (tt, d) {
        var q = d ? 0.2 : 0.01;
        PF.O("#mo_zcTb", 1, 0, tt, q); S.band = false;
        if (st.zt.mk95) { PF.S("#mo_zcTmN", { opacity: 0 }, tt + q); PF.S("#mo_zcTmT", { opacity: 1 }, tt + q); st.zt.mk95 = false; }
        if (!st.zt.ans) { PF.X("mo_zcTm", { ty: 330 }, tt, q); st.zt.my = 330; }
      });
      return null;
    }
    if (mode === "mark95") {                         // bezec skoci na 95
      mk(t, ty(95), 0.3, "back.out(2)");
      PF.S("#mo_zcTmT", { opacity: 0 }, t + 0.15); PF.S("#mo_zcTmN", { opacity: 1 }, t + 0.15); S.mk95 = true;
      PF.XY("mo_zcTmIn", { s: 1.25 }, t + 0.3, 0.12, "power2.out", 1);
      return null;
    }
    if (mode === "answer") {                         // namraza zmizne, ciara spadne na 56.7 °F
      PF.O("#mo_zcTc", 1, 0, t, 0.18);
      PF.O("#mo_zcTm", 1, 0, t, 0.15);
      lvl(t + 0.05, ty(56.7), 0.9, "power3.in");
      tl.set("#mo_zcTv", { innerHTML: V1 }, t + 0.95);
      pulse("#mo_zcTv", t + 0.95, 1.3, 0.14);
      PF.O("#mo_zcTa", 0, 1, t + 0.95, 0.05);
      flash(t + 0.95, 0.4); shake(t + 0.95, 0.35, 12); PF.punch(t + 0.97, 1.04);
      S.ans = true;
      R.dirty("zans", function (tt, d) {
        var q = d ? 0.2 : 0.01;
        tl.set("#mo_zcTv", { innerHTML: V0 }, tt + q * 0.5);
        PF.O("#mo_zcTs", 1, 0, tt, q); PF.O("#mo_zcTr", 1, 0, tt, q); PF.O("#mo_zcTw", 1, 0, tt, q); PF.O("#mo_zcTa", 1, 0, tt, q);
        PF.S("#mo_zcTv", { opacity: 1 }, tt + q);
        lvl(tt, ty(103), q); PF.O("#mo_zcTc", 0, 1, tt, q); PF.O("#mo_zcTm", 0, 1, tt + q, q);
        PF.X("mo_zcTm", { ty: 330 }, tt, q); st.zt.my = 330; st.zt.ans = false;
        if (st.zt.mk95) { PF.S("#mo_zcTmN", { opacity: 0 }, tt); PF.S("#mo_zcTmT", { opacity: 1 }, tt); st.zt.mk95 = false; }
      });
      return null;
    }
    if (mode === "c") {                              // ≈ 13.7 °C
      PF.O("#mo_zcTs", 0, 1, t, 0.06);
      tl.fromTo("#mo_zcTs", { scale: 1.8 }, { scale: 1, duration: 0.2, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.2, 1.02);
      return null;
    }
    if (mode === "rise") {                           // velmi pomaly sa zohrieva
      var dr = Math.max(1.0, Math.min(o.dur || 3.2, T1 - t - 0.2));
      PF.O("#mo_zcTs", 1, 0, t, 0.12); PF.O("#mo_zcTr", 0, 1, t + 0.1, 0.12);
      PF.O("#mo_zcTw", 0, 1, t, 0.15);
      tl.fromTo("#mo_zcTw", { y: 0 }, { y: -26, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 2 * Math.max(1, Math.floor(dr / 0.8)) - 1, immediateRender: false }, t);
      lvl(t, ty(o.to || 80), dr, "sine.inOut");
      return null;
    }
    return null;
  };

  // ================= KARTY (HTML) - vystrizky
  function card(id, left, top, w, label, vw, vh, inner, extra) {
    var sw = w - 28, sh = Math.round(sw * vh / vw);
    UI().insertAdjacentHTML("beforeend",
      '<div id="' + id + '" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;opacity:0">' +
      '<div id="' + id + 'In" style="position:relative;background:' + PAPER + ';border-radius:22px;box-shadow:0 12px 0 rgba(43,35,32,.35);padding:10px 14px 14px;box-sizing:border-box;width:' + w + 'px;transform-origin:50% 50%">' +
      '<div id="' + id + 'L" style="font-family:Hand;font-weight:700;font-size:46px;letter-spacing:.12em;color:' + RED + ';height:54px;line-height:54px;text-align:center;margin-bottom:8px">' + label + '</div>' +
      '<svg viewBox="0 0 ' + vw + ' ' + vh + '" style="position:static;display:block;overflow:hidden;width:' + sw + 'px;height:' + sh + 'px;border-radius:14px">' + inner + '</svg>' + (extra || '') + '</div></div>');
  }
  function cardIn(id, t) {
    PF.O("#" + id, 0, 1, t, 0.08);
    tl.fromTo("#" + id + "In", { scale: 0.4, rotation: -7 }, { scale: 1, rotation: -1.5, duration: 0.36, ease: "back.out(2)", immediateRender: false }, t);
  }
  function ecg(id, w, col) {                         // EKG: opakujuci sa vzor s periodou 200
    var d = "M0 100", i;
    for (i = 0; i < Math.ceil(w / 200) + 2; i++) { var x = i * 200; d += " H" + (x + 50) + " q12 -18 24 0 H" + (x + 92) + " l10 -78 l12 134 l10 -56 H" + (x + 140) + " q16 -26 32 0 H" + (x + 200); }
    return '<path id="' + id + '" d="' + d + '" fill="none" stroke="' + col + '" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function heartIcon(id, x, y, s, col) {
    return '<g id="' + id + '"><path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 30 C -40 0 -40 -36 -16 -40 C -6 -42 0 -34 0 -26 C 0 -34 6 -42 16 -40 C 40 -36 40 0 0 30 Z" fill="' + col + '" stroke="' + INK + '" stroke-width="5"/></g>';
  }
  function person(x, y, coat, cap, s) {             // maly papierovy lekar / clovek
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><rect x="-24" y="-6" width="48" height="74" rx="18" fill="' + coat + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<rect x="-20" y="64" width="16" height="38" rx="7" fill="#34466a"/><rect x="4" y="64" width="16" height="38" rx="7" fill="#34466a"/>' +
      '<circle cx="0" cy="-30" r="24" fill="#e3ae82" stroke="#c68b5e" stroke-width="4"/>' +
      (cap ? '<path d="M-24 -36 Q0 -66 24 -36 Z" fill="' + cap + '" stroke="' + INK + '" stroke-width="4"/>' : '') + '</g>';
  }

  // ---------- zmon: srdcovy monitor (nad trupom hrdinu, tvar ostava videt)
  M.zmon = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2;
    if (!st.zm) {
      var inner = '<defs><clipPath id="mo_zcMc"><rect x="24" y="24" width="400" height="232" rx="18"/></clipPath></defs>' +
        '<rect x="0" y="0" width="640" height="280" fill="#efe6d6"/>' +
        '<rect x="16" y="16" width="416" height="248" rx="24" fill="#16202e" stroke="#3b4a66" stroke-width="8"/>' +
        '<g clip-path="url(#mo_zcMc)"><g stroke="#24344a" stroke-width="2"><path d="M24 80 H424 M24 140 H424 M24 200 H424 M104 24 V256 M204 24 V256 M304 24 V256"/></g>' +
        '<g id="mo_zcMb" transform="translate(24 40)"><g id="mo_zcMbIn">' + ecg("mo_zcMe", 800, "#4ee08a") + '</g></g>' +
        '<g id="mo_zcMf" opacity="0"><path d="M24 140 H424" stroke="' + RED + '" stroke-width="8" stroke-linecap="round"/></g></g>' +
        heartIcon("mo_zcMh", 380, 66, 0.62, RED) +
        // dvere nemocnice + lekari
        '<rect x="452" y="16" width="172" height="248" rx="10" fill="#d8cfbd" stroke="#a99f8f" stroke-width="6"/>' +
        '<g id="mo_zcMd2" opacity="0">' + person(500, 150, "#ffffff", "#5fb3a8", 0.95) + person(572, 160, "#ffffff", "#5fb3a8", 0.9) + '</g>' +
        '<g id="mo_zcMdr"><rect x="460" y="24" width="156" height="232" rx="6" fill="#7fb0d0" stroke="#4f7f9f" stroke-width="5"/>' +
        '<rect x="480" y="44" width="116" height="80" rx="6" fill="#d8ecf7"/><path d="M538 60 v48 M514 84 h48" stroke="' + RED + '" stroke-width="12" stroke-linecap="round"/>' +
        '<circle cx="598" cy="150" r="8" fill="#2b3f52"/></g>';
      card("mo_zcM", 50, 1006, 668, "HEART", 640, 280, inner);
      PF.P("mo_zcMbIn", 0, 0, {}); PF.P("mo_zcMh", 380, 66, {}); PF.P("mo_zcMdr", 460, 140, {}); PF.P("mo_zcMd2", 540, 150, {});
      st.zm = { x: 0 };
    }
    function run(t0, te) {                           // EKG bezi dolava (1 vzor = 0,8 s)
      var n = Math.max(1, Math.round((te - t0) / 0.8));
      PF.X("mo_zcMbIn", { tx: st.zm.x - 200 * n }, t0, n * 0.8, "none"); st.zm.x -= 200 * n;
      for (var k = 0; k < n; k++) PF.XY("mo_zcMh", { s: 1.18 }, t0 + k * 0.8 + 0.3, 0.1, "power2.out", 1);
    }
    function reg() {
      R.dirty("zmon", function (tt, d) {
        var q = d ? 0.15 : 0.01;
        PF.O("#mo_zcM", 1, 0, tt, q);
        PF.S("#mo_zcMf", { opacity: 0 }, tt + q); PF.S("#mo_zcMb", { opacity: 1 }, tt + q);
        PF.S("#mo_zcMh path", { attr: { fill: RED } }, tt + q);
        PF.X("mo_zcMdr", { sx: 1 }, tt + q, 0); PF.S("#mo_zcMd2", { opacity: 0 }, tt + q); PF.X("mo_zcMd2", { tx: 0 }, tt + q, 0);
        PF.X("mo_zcMbIn", { tx: 0 }, tt + q, 0); st.zm.x = 0;
      });
    }
    if (!mode || mode === "flat0") {
      cardIn("mo_zcM", t); reg();
      if (mode === "flat0") { PF.S("#mo_zcMb", { opacity: 0 }, t); PF.S("#mo_zcMf", { opacity: 1 }, t); PF.S("#mo_zcMh path", { attr: { fill: "#9aa0a6" } }, t); }
      else run(t, Math.min(T1, o.until || T1));
      return null;
    }
    if (mode === "flat") {                           // srdce sa zastavi
      PF.O("#mo_zcMb", 1, 0, t, 0.06); PF.O("#mo_zcMf", 0, 1, t, 0.06);
      PF.S("#mo_zcMh path", { attr: { fill: "#9aa0a6" } }, t);
      tl.fromTo("#mo_zcMIn", { rotation: -1.5 }, { rotation: 1, duration: 0.05, ease: "none", yoyo: true, repeat: 5, immediateRender: false }, t);
      PF.punch(t + 0.05, 1.03); shake(t, 0.25, 8);
      return null;
    }
    if (mode === "team") {                           // dvere sa otvoria, lekari pribehnu
      PF.X("mo_zcMdr", { sx: 0.12 }, t, 0.2, "power2.in");
      PF.O("#mo_zcMd2", 0, 1, t + 0.08, 0.06);
      PF.X("mo_zcMd2", { tx: -46 }, t + 0.1, 0.3, "back.out(2)");
      PF.XY("mo_zcMd2", { ty: -10 }, t + 0.45, 0.1, "sine.inOut", 3);
      PF.punch(t + 0.2, 1.025);
      return null;
    }
    if (mode === "beat") {                           // srdce znova bije
      PF.O("#mo_zcMf", 1, 0, t, 0.06); PF.O("#mo_zcMb", 0, 1, t, 0.06);
      PF.S("#mo_zcMh path", { attr: { fill: RED } }, t);
      run(t, T1 - 0.1); flash(t, 0.3);
      return null;
    }
    return null;
  };

  // ---------- zstream: Norway 1999, svah, potok, pod ladom
  function skier(id) {
    return '<g id="' + id + '"><g id="' + id + 'In">' +
      '<path d="M-58 40 L62 40" stroke="#2b3f52" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M-30 -30 L-48 36 M30 -30 L44 36" stroke="#5b6b7a" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="-16" y="0" width="12" height="38" rx="6" fill="#2b3f52"/><rect x="4" y="0" width="12" height="38" rx="6" fill="#2b3f52"/>' +
      '<rect x="-24" y="-46" width="48" height="56" rx="18" fill="' + SKI + '" stroke="' + SKID + '" stroke-width="5"/>' +
      '<circle cx="0" cy="-66" r="22" fill="#e3ae82" stroke="#c68b5e" stroke-width="4"/>' +
      '<path d="M-24 -70 Q-22 -96 0 -96 Q22 -96 24 -70 Z" fill="' + WHT + '" stroke="#9aa6b2" stroke-width="4"/></g></g>';
  }
  M.zstream = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2, i;
    if (!st.zs) {
      var drops = "";
      for (i = 0; i < 6; i++) drops += '<circle id="mo_zcSd' + i + '" cx="0" cy="0" r="' + (8 + (i % 3) * 3) + '" fill="#8fd0f0" stroke="#4f9ccf" stroke-width="3" opacity="0"/>';
      var under = "";
      for (i = 0; i < 5; i++) under += '<circle id="mo_zcSu' + i + '" cx="' + (330 + i * 18) + '" cy="' + (470 - i * 30) + '" r="' + (6 + i % 2 * 3) + '" fill="none" stroke="#bfe3f5" stroke-width="3" opacity="0.8"/>';
      var inner = '<defs><linearGradient id="mo_zcSw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7fb0"/><stop offset="1" stop-color="#1b3a5c"/></linearGradient></defs>' +
        // pohlad A: svah nad fjordom
        '<g id="mo_zcSA"><rect x="0" y="0" width="660" height="560" fill="#bcd8ef"/>' +
        '<path d="M300 150 L420 40 L520 130 L600 70 L660 110 V200 H300 Z" fill="#9fb4cc"/><path d="M420 40 L450 70 L430 78 L404 60 Z M600 70 L626 92 L606 98 L586 84 Z" fill="#f4f8fc"/>' +
        '<rect x="300" y="190" width="360" height="40" fill="#5f86ad"/>' +
        '<path d="M0 110 Q240 150 420 330 Q520 430 660 470 V560 H0 Z" fill="#f6fafd" stroke="#b3c8dc" stroke-width="6"/>' +
        pine(60, 260, 0.45) + pine(150, 330, 0.38) + pine(40, 420, 0.5) + pine(250, 470, 0.4) +
        '<path d="M330 560 Q470 480 660 500 V560 Z" fill="' + ICE + '" stroke="' + ICED + '" stroke-width="5"/>' +
        '<g id="mo_zcSk" opacity="0"><path d="M520 500 l-24 14 l10 18 M520 500 l26 10 l20 -8 M520 500 l4 30" fill="none" stroke="#2b3f52" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="530" cy="512" rx="44" ry="14" fill="#1b3a5c"/></g>' + drops +
        skier("mo_zcSs") +
        '<g id="mo_zcSp" opacity="0"><g id="mo_zcSpIn"><path d="M530 470 C 500 430 500 400 530 392 C 560 400 560 430 530 470 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="5"/><circle cx="530" cy="414" r="11" fill="#ffffff"/></g></g></g>' +
        // pohlad B: rez pod ladom
        '<g id="mo_zcSB" opacity="0"><rect x="0" y="0" width="660" height="560" fill="url(#mo_zcSw)"/>' +
        '<rect x="0" y="0" width="660" height="120" fill="#bcd8ef"/><rect x="0" y="96" width="660" height="40" fill="#f6fafd"/>' +
        '<path d="M0 132 H660 V196 Q520 186 470 210 Q420 236 360 206 Q300 180 0 196 Z" fill="#cfeaf8" stroke="' + ICED + '" stroke-width="6"/>' +
        '<path d="M120 132 L150 170 L130 196 M560 132 L540 166 L566 194" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>' +
        // diera a lyze trciace z diery
        '<ellipse cx="240" cy="134" rx="60" ry="12" fill="#1b3a5c"/><path d="M232 134 L262 40 M248 134 L290 46" stroke="#2b3f52" stroke-width="9" stroke-linecap="round"/>' +
        '<g id="mo_zcSf1">' + person(330, 30, "#3f8f6b", "#f6c343", 0.7) + '</g><g id="mo_zcSf2">' + person(140, 34, "#6a3d8f", "#e98a2b", 0.7) + '</g>' +
        // vzduchova kapsa a postava (pokojne, bez detailu tvare)
        '<ellipse cx="420" cy="214" rx="74" ry="30" fill="#e7f6fd" stroke="#ffffff" stroke-width="4" opacity="0.95"/>' +
        '<g transform="translate(420 236)"><circle cx="0" cy="0" r="22" fill="#e3ae82" stroke="#c68b5e" stroke-width="4"/><path d="M-24 -4 Q-22 -30 0 -30 Q22 -30 24 -4 Z" fill="' + WHT + '"/>' +
        '<rect x="-26" y="20" width="52" height="70" rx="20" fill="' + SKI + '" stroke="' + SKID + '" stroke-width="5"/>' +
        '<rect x="-20" y="86" width="16" height="60" rx="8" fill="#2b3f52"/><rect x="4" y="86" width="16" height="60" rx="8" fill="#2b3f52"/></g>' +
        '<g id="mo_zcSuB">' + under + '</g>' +
        // hodiny 80 MIN
        '<g id="mo_zcSc" opacity="0"><circle cx="560" cy="440" r="88" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="8"/>' +
        '<circle cx="560" cy="440" r="68" fill="none" stroke="#e4d8c4" stroke-width="18"/>' +
        '<circle id="mo_zcSr" cx="560" cy="440" r="68" fill="none" stroke="' + RED + '" stroke-width="18" stroke-dasharray="427.3" stroke-dashoffset="427.3" transform="rotate(-90 560 440)"/></g>' +
        '</g>';
      var extra = '<div id="mo_zcSn" style="position:absolute;left:' + (14 + 472) + 'px;top:' + (72 + 380) + 'px;width:150px;height:56px;opacity:0;font-family:Pop;font-weight:600;font-size:50px;line-height:56px;text-align:center;color:' + INK + '">0</div>' +
        '<div id="mo_zcSm" style="position:absolute;left:' + (14 + 472) + 'px;top:' + (72 + 458) + 'px;width:150px;height:34px;opacity:0;font-family:Hand;font-weight:700;font-size:32px;line-height:34px;text-align:center;color:' + RED + '">MIN</div>';
      card("mo_zcS", 30, 870, 688, "NORWAY · 1999", 660, 560, inner, extra);
      PF.P("mo_zcSs", 0, 0, { tx: 80, ty: 150, r: 14 }); PF.P("mo_zcSsIn", 0, 0, {}); PF.P("mo_zcSpIn", 530, 470, {});
      PF.P("mo_zcSf1", 330, 120, {}); PF.P("mo_zcSf2", 140, 120, {});
      st.zs = { v: "A" };
    }
    if (!mode) {
      cardIn("mo_zcS", t);
      PF.XY("mo_zcSsIn", { ty: -6 }, t + 0.3, 0.12, "sine.inOut", 3);
      R.dirty("zstream", function (tt, d) {
        var q = d ? 0.15 : 0.01, te = tt + q;
        PF.O("#mo_zcS", 1, 0, tt, q);
        PF.S("#mo_zcSA", { opacity: 1 }, te); PF.S("#mo_zcSB", { opacity: 0 }, te); PF.S("#mo_zcSc", { opacity: 0 }, te);
        PF.S("#mo_zcSn", { opacity: 0, innerHTML: "0" }, te); PF.S("#mo_zcSm", { opacity: 0 }, te);
        PF.S("#mo_zcSr", { attr: { "stroke-dashoffset": 427.3 } }, te);
        PF.S("#mo_zcSs", { opacity: 1 }, te); PF.X("mo_zcSs", { tx: 80, ty: 150, r: 14 }, te, 0);
        PF.S("#mo_zcSk", { opacity: 0 }, te); PF.S("#mo_zcSp", { opacity: 0 }, te);
        PF.S("#mo_zcSL", { innerHTML: "NORWAY · 1999" }, te);
      });
      return null;
    }
    if (mode === "pin") {                            // spendlik na mape
      PF.O("#mo_zcSp", 0, 1, t, 0.04);
      PF.X("mo_zcSpIn", { ty: -120 }, t, 0); PF.X("mo_zcSpIn", { ty: 0 }, t + 0.01, 0.3, "bounce.out");
      pulse("#mo_zcSL", t + 0.05, 1.15);
      return null;
    }
    if (mode === "ski") {                            // lyziarka ide dole svahom
      var ds = Math.max(0.6, Math.min(1.1, T1 - t - 0.6));
      PF.X("mo_zcSs", { tx: 250, ty: 250, r: 26 }, t, ds * 0.5, "sine.in");
      PF.X("mo_zcSs", { tx: 430, ty: 410, r: 30 }, t + ds * 0.5, ds * 0.5, "none");
      PF.XY("mo_zcSsIn", { ty: -5 }, t + 0.1, 0.1, "sine.inOut", 3);
      return null;
    }
    if (mode === "fall") {                           // prepadne sa do potoka
      PF.X("mo_zcSs", { tx: 520, ty: 492, r: 60 }, t, 0.18, "power2.in");
      PF.O("#mo_zcSk", 0, 1, t + 0.16, 0.04);
      PF.X("mo_zcSs", { ty: 600, r: 120 }, t + 0.18, 0.2, "power2.in");
      PF.O("#mo_zcSs", 1, 0, t + 0.3, 0.08);
      for (i = 0; i < 6; i++) {
        var a = (-150 + i * 24) * Math.PI / 180;
        PF.S("#mo_zcSd" + i, { opacity: 1 }, t + 0.2);
        tl.fromTo("#mo_zcSd" + i, { x: 530, y: 505 }, { x: 530 + Math.cos(a) * 110, y: 505 + Math.sin(a) * 110 + 30, duration: 0.45, ease: "power2.out", immediateRender: false }, t + 0.2);
        PF.O("#mo_zcSd" + i, 1, 0, t + 0.5, 0.15);
      }
      tl.fromTo("#mo_zcSIn", { rotation: -1.5 }, { rotation: 1, duration: 0.05, ease: "none", yoyo: true, repeat: 5, immediateRender: false }, t + 0.2);
      shake(t + 0.2, 0.3, 10); PF.punch(t + 0.22, 1.04);
      return null;
    }
    if (mode === "under") {                          // rez pod ladom: vzduchova kapsa
      PF.O("#mo_zcSA", 1, 0, t, 0.2); PF.O("#mo_zcSB", 0, 1, t, 0.2);
      tl.set("#mo_zcSL", { innerHTML: "UNDER THE ICE" }, t + 0.1);
      pulse("#mo_zcSL", t + 0.1, 1.12);
      tl.fromTo("#mo_zcSuB", { y: 0 }, { y: -40, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 2 * Math.max(1, Math.floor((T1 - t - 0.3) / 1.2)) - 1, immediateRender: false }, t + 0.2);
      PF.punch(t + 0.1, 1.025);
      return null;
    }
    if (mode === "pull") {                           // priatelia tahaju za lyze
      PF.XY("mo_zcSf1", { r: 14 }, t, 0.16, "sine.inOut", 5);
      PF.XY("mo_zcSf2", { r: -14 }, t + 0.08, 0.16, "sine.inOut", 5);
      return null;
    }
    if (mode === "clock") {                          // kruh 0 -> 80 MIN
      var dc = Math.max(0.6, Math.min(o.dur || 1.0, T1 - t - 0.3)), fps = 30, k, n = Math.round(dc * fps);
      PF.O("#mo_zcSc", 0, 1, t, 0.06); PF.O("#mo_zcSn", 0, 1, t, 0.06); PF.O("#mo_zcSm", 0, 1, t, 0.06);
      PF.AT("#mo_zcSr", { "stroke-dashoffset": 427.3 }, { "stroke-dashoffset": 427.3 * (1 - 80 / 90) }, t, dc, "power2.out");
      for (k = 1; k <= n; k++) { var u = k / n, e = 1 - (1 - u) * (1 - u); tl.set("#mo_zcSn", { innerHTML: String(Math.round(80 * e)) }, t + k / fps); }
      pulse("#mo_zcSn", t + dc, 1.3); PF.punch(t + dc, 1.03); shake(t + dc, 0.2, 6);
      return null;
    }
    return null;
  };

  // ---------- zhosp: nemocnica, pristroj srdce-pluca, citat, navrat do prace
  M.zhosp = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2;
    if (!st.zh) {
      var inner = '<rect x="0" y="0" width="660" height="560" fill="#dff0ec"/><rect x="0" y="430" width="660" height="130" fill="#b8d3cc"/>' +
        '<g id="mo_zcHA">' +
        '<path d="M150 0 L170 60 H250 L270 0 Z" fill="#cfd8dc"/><ellipse cx="210" cy="64" rx="70" ry="16" fill="#fff6c9" stroke="#b9ad97" stroke-width="4"/>' +
        // lozko a pacientka (pokojne, prikryta)
        '<rect x="40" y="350" width="380" height="40" rx="10" fill="#9aa6b2" stroke="#6f7c88" stroke-width="5"/><rect x="60" y="390" width="14" height="80" fill="#6f7c88"/><rect x="386" y="390" width="14" height="80" fill="#6f7c88"/>' +
        '<ellipse cx="96" cy="330" rx="50" ry="22" fill="#ffffff" stroke="#c9d2da" stroke-width="4"/>' +
        '<circle cx="104" cy="306" r="30" fill="#e3ae82" stroke="#c68b5e" stroke-width="4"/><path d="M96 296 q8 6 16 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M140 290 Q150 270 260 276 Q400 280 410 300 L410 352 H140 Z" fill="#7fb0d0" stroke="#4f7f9f" stroke-width="5"/>' +
        // pristroj srdce-pluca
        '<rect x="460" y="250" width="170" height="200" rx="16" fill="#e9eef1" stroke="#7d8a96" stroke-width="6"/>' +
        '<g id="mo_zcHw1"><circle cx="510" cy="320" r="32" fill="#ffffff" stroke="#7d8a96" stroke-width="5"/><path d="M510 290 V350 M480 320 H540" stroke="#7d8a96" stroke-width="6"/></g>' +
        '<g id="mo_zcHw2"><circle cx="584" cy="320" r="32" fill="#ffffff" stroke="#7d8a96" stroke-width="5"/><path d="M584 290 V350 M554 320 H614" stroke="#7d8a96" stroke-width="6"/></g>' +
        '<rect x="482" y="378" width="126" height="46" rx="8" fill="#27313d"/><circle cx="510" cy="401" r="9" fill="' + GRN + '"/><rect x="530" y="394" width="60" height="14" rx="7" fill="#596775"/>' +
        '<path id="mo_zcHt1" d="M480 340 C 420 360 400 300 330 300" fill="none" stroke="' + BLUE + '" stroke-width="12" stroke-linecap="round"/>' +
        '<path id="mo_zcHt2" d="M500 350 C 430 400 380 330 290 318" fill="none" stroke="' + BLUE + '" stroke-width="12" stroke-linecap="round"/>' +
        // monitor na stojane
        '<rect x="536" y="200" width="12" height="52" fill="#7d8a96"/>' +
        '<rect x="452" y="70" width="190" height="134" rx="14" fill="#16202e" stroke="#3b4a66" stroke-width="7"/>' +
        '<defs><clipPath id="mo_zcHc"><rect x="462" y="80" width="170" height="114" rx="8"/></clipPath></defs>' +
        '<g clip-path="url(#mo_zcHc)"><g id="mo_zcHf"><path d="M462 140 H632" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"/></g>' +
        '<g id="mo_zcHb" opacity="0"><g transform="translate(462 98) scale(0.5)"><g id="mo_zcHbIn">' + ecg("mo_zcHe", 800, "#4ee08a") + '</g></g></g></g>' +
        heartIcon("mo_zcHh", 612, 102, 0.36, "#9aa0a6") + '</g>' +
        // pohlad B: nemocnica zvonku, postava v bielom plasti
        '<g id="mo_zcHB" opacity="0"><rect x="0" y="0" width="660" height="560" fill="#cfe4f3"/>' +
        '<rect x="0" y="440" width="660" height="120" fill="#e9edf0"/><rect x="0" y="436" width="660" height="10" fill="#b9c3cc"/>' +
        '<rect x="120" y="70" width="460" height="370" fill="#f3ead9" stroke="#b9ad97" stroke-width="6"/>' +
        '<rect x="250" y="30" width="200" height="64" rx="12" fill="' + RED + '"/><path d="M350 42 v40 M330 62 h40" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/>' +
        '<g fill="#a9cbe3" stroke="#7d9bb3" stroke-width="4"><rect x="150" y="120" width="80" height="70"/><rect x="470" y="120" width="80" height="70"/><rect x="150" y="230" width="80" height="70"/><rect x="470" y="230" width="80" height="70"/></g>' +
        '<rect x="290" y="300" width="120" height="140" fill="#7fb0d0" stroke="#4f7f9f" stroke-width="5"/><path d="M350 300 V440" stroke="#4f7f9f" stroke-width="4"/>' +
        '<g id="mo_zcHp"><g transform="translate(0 0)">' + person(0, 352, "#ffffff", null, 1.05) + '<path d="M-26 -60 Q-24 -86 0 -86 Q24 -86 26 -60 Z" transform="translate(0 352)" fill="#4a3226"/></g></g>' +
        '</g>';
      var extra = '<div id="mo_zcHq" style="position:absolute;left:14px;top:' + (72 + 452) + 'px;width:' + (688 - 28) + 'px;height:96px;opacity:0;box-sizing:border-box;background:#ffe9a8;border:5px solid ' + INK + ';border-radius:14px;font-family:Pop;font-weight:600;font-size:40px;line-height:43px;padding:4px 10px;text-align:center;color:' + INK + '">“…UNTIL SHE IS<br>WARM AND DEAD.”</div>';
      card("mo_zcH", 30, 870, 688, "HOSPITAL", 660, 560, inner, extra);
      PF.P("mo_zcHw1", 510, 320, {}); PF.P("mo_zcHw2", 584, 320, {}); PF.P("mo_zcHbIn", 0, 0, {}); PF.P("mo_zcHh", 612, 102, {});
      PF.P("mo_zcHp", 0, 0, { tx: -60 });
      st.zh = { x: 0 };
    }
    if (!mode) {
      cardIn("mo_zcH", t);
      R.dirty("zhosp", function (tt, d) {
        var q = d ? 0.15 : 0.01, te = tt + q;
        PF.O("#mo_zcH", 1, 0, tt, q);
        PF.S("#mo_zcHq", { opacity: 0 }, te); PF.S("#mo_zcHA", { opacity: 1 }, te); PF.S("#mo_zcHB", { opacity: 0 }, te);
        PF.S("#mo_zcHt1", { attr: { stroke: BLUE } }, te); PF.S("#mo_zcHt2", { attr: { stroke: BLUE } }, te);
        PF.S("#mo_zcHf", { opacity: 1 }, te); PF.S("#mo_zcHb", { opacity: 0 }, te); PF.S("#mo_zcHh path", { attr: { fill: "#9aa0a6" } }, te);
        PF.X("mo_zcHbIn", { tx: 0 }, te, 0); st.zh.x = 0; PF.X("mo_zcHp", { tx: -60 }, te, 0);
        PF.X("mo_zcHw1", { r: 0 }, te, 0); PF.X("mo_zcHw2", { r: 0 }, te, 0);
        PF.S("#mo_zcHL", { innerHTML: "HOSPITAL" }, te);
      });
      return null;
    }
    if (mode === "tubes") {                          // krv sa zohrieva: hadicky z modrej do cervenej, cerpadla sa tocia
      var dt = Math.max(0.8, Math.min(o.dur || 2.4, T1 - t - 0.2));
      tl.fromTo("#mo_zcHt1", { attr: { stroke: BLUE } }, { attr: { stroke: RED }, duration: dt, ease: "sine.inOut", immediateRender: false }, t);
      tl.fromTo("#mo_zcHt2", { attr: { stroke: BLUE } }, { attr: { stroke: RED }, duration: dt, ease: "sine.inOut", immediateRender: false }, t + 0.2);
      PF.X("mo_zcHw1", { r: 360 * Math.round(dt * 1.2) }, t, dt, "none"); PF.X("mo_zcHw2", { r: -360 * Math.round(dt * 1.2) }, t, dt, "none");
      PF.punch(t + 0.05, 1.02);
      return null;
    }
    if (mode === "quote") {
      PF.O("#mo_zcHq", 0, 1, t, 0.06);
      tl.fromTo("#mo_zcHq", { scale: 1.6, rotation: -4 }, { scale: 1, rotation: -1, duration: 0.24, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.24, 1.035); shake(t + 0.24, 0.25, 8);
      return null;
    }
    if (mode === "beat") {                           // srdce znova bije
      var n = Math.max(1, Math.round((T1 - t - 0.1) / 0.8));
      PF.O("#mo_zcHf", 1, 0, t, 0.05); PF.O("#mo_zcHb", 0, 1, t, 0.05);
      PF.S("#mo_zcHh path", { attr: { fill: RED } }, t);
      PF.X("mo_zcHbIn", { tx: st.zh.x - 200 * n }, t, n * 0.8, "none"); st.zh.x -= 200 * n;
      for (var k = 0; k < n; k++) PF.XY("mo_zcHh", { s: 1.3 }, t + k * 0.8 + 0.3, 0.1, "power2.out", 1);
      flash(t, 0.3); PF.punch(t + 0.05, 1.03);
      return null;
    }
    if (mode === "work") {                           // neskor: v bielom plasti ide do prace
      var dw = Math.max(0.8, Math.min(1.6, T1 - t - 0.2));
      PF.O("#mo_zcHq", 1, 0, t, 0.12);
      PF.O("#mo_zcHA", 1, 0, t, 0.2); PF.O("#mo_zcHB", 0, 1, t, 0.2);
      tl.set("#mo_zcHL", { innerHTML: "BACK AT WORK" }, t + 0.1); pulse("#mo_zcHL", t + 0.1, 1.12);
      PF.X("mo_zcHp", { tx: 350 }, t + 0.1, dw, "sine.inOut");
      PF.XY("mo_zcHp", { ty: -8 }, t + 0.1, dw / 8, "sine.inOut", 7);
      return null;
    }
    return null;
  };

  // ---------- zcpr: nehybny clovek v zime -> pomoc a CPR
  M.zcpr = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2;
    if (!st.zp) {
      var inner = '<rect x="0" y="0" width="660" height="560" fill="#cfe2f1"/>' +
        '<path d="M0 330 Q200 300 420 320 Q560 330 660 310 V560 H0 Z" fill="#f6fafd" stroke="#b3c8dc" stroke-width="6"/>' +
        pine(80, 300, 0.5) + pine(590, 290, 0.45) +
        // lezaci clovek (genericky, modrasty)
        '<g><ellipse cx="300" cy="452" rx="220" ry="22" fill="#d6e5f1"/>' +
        '<circle cx="120" cy="420" r="34" fill="#d9b59a" stroke="#b48f74" stroke-width="4"/><path d="M104 412 q8 6 16 0 M126 412 q8 6 16 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="150" y="392" width="170" height="64" rx="26" fill="#5b7fa6" stroke="#3f5f82" stroke-width="5"/>' +
        '<rect x="316" y="404" width="170" height="22" rx="11" fill="#34466a"/><rect x="316" y="428" width="170" height="22" rx="11" fill="#34466a"/></g>' +
        // zachranca kleci
        '<g><rect x="270" y="300" width="70" height="40" rx="14" fill="#34466a"/>' +
        '<rect x="330" y="230" width="80" height="110" rx="28" fill="#e98a2b" stroke="#b86a1f" stroke-width="5"/>' +
        '<circle cx="372" cy="196" r="36" fill="#7f5033" stroke="#653d24" stroke-width="4"/><path d="M336 190 Q338 152 372 152 Q406 152 408 190 Z" fill="#2f5d4e"/>' +
        '<g id="mo_zcPa"><path d="M350 250 L268 372 M372 250 L282 376" stroke="#e98a2b" stroke-width="22" stroke-linecap="round"/><circle cx="272" cy="380" r="18" fill="#7f5033"/></g></g>' +
        // telefon GET HELP (skryty)
        '<g id="mo_zcPh" opacity="0"><g id="mo_zcPhIn"><rect x="500" y="40" width="96" height="160" rx="18" fill="' + INK + '"/><rect x="510" y="58" width="76" height="110" rx="6" fill="#8fd0f0"/>' +
        '<path d="M528 104 q20 -26 40 0 q-20 26 -40 0" fill="' + GRN + '"/>' +
        '<path d="M612 70 q22 50 0 100 M630 54 q34 66 0 132" fill="none" stroke="' + GRN + '" stroke-width="7" stroke-linecap="round"/></g></g>' +
        '<g id="mo_zcPg" opacity="0"><rect x="430" y="214" width="214" height="62" rx="14" fill="' + GRN + '"/><text x="537" y="259" style="font-family:Pop;font-weight:600;font-size:42px;text-anchor:middle;fill:#ffffff">GET HELP</text></g>' +
        // START CPR (skryte)
        '<g id="mo_zcPc" opacity="0"><g id="mo_zcPcIn"><rect x="30" y="40" width="300" height="76" rx="16" fill="' + RED + '"/><text x="180" y="94" style="font-family:Pop;font-weight:600;font-size:50px;text-anchor:middle;fill:#ffffff">START CPR</text></g></g>' +
        heartIcon("mo_zcPhr", 236, 380, 0.5, RED);
      card("mo_zcP", 30, 870, 688, "DON'T ASSUME", 660, 560, inner);
      PF.P("mo_zcPa", 350, 250, {}); PF.P("mo_zcPhIn", 548, 120, {}); PF.P("mo_zcPcIn", 180, 78, {}); PF.P("mo_zcPhr", 236, 380, { s: 0 });
      st.zp = true;
    }
    if (!mode) {
      cardIn("mo_zcP", t);
      R.dirty("zcpr", function (tt, d) {
        var q = d ? 0.15 : 0.01, te = tt + q;
        PF.O("#mo_zcP", 1, 0, tt, q);
        PF.S("#mo_zcPh", { opacity: 0 }, te); PF.S("#mo_zcPg", { opacity: 0 }, te); PF.S("#mo_zcPc", { opacity: 0 }, te);
        PF.X("mo_zcPhr", { s: 0 }, te, 0);
      });
      return null;
    }
    if (mode === "phone") {
      PF.O("#mo_zcPh", 0, 1, t, 0.05); PF.O("#mo_zcPg", 0, 1, t + 0.12, 0.06);
      PF.X("mo_zcPhIn", { s: 0.3 }, t, 0); PF.X("mo_zcPhIn", { s: 1 }, t + 0.01, 0.25, "back.out(2.5)");
      PF.XY("mo_zcPhIn", { r: 8 }, t + 0.27, 0.07, "none", 7);
      PF.punch(t + 0.2, 1.025);
      return null;
    }
    if (mode === "cpr") {                            // tlaky na hrudnik
      var dc = Math.max(0.6, T1 - t - 0.25), n = Math.max(1, Math.floor((dc - 0.15) / 0.36));
      PF.O("#mo_zcPc", 0, 1, t, 0.05);
      PF.X("mo_zcPcIn", { s: 1.35 }, t, 0); PF.X("mo_zcPcIn", { s: 1 }, t + 0.01, 0.2, "power3.in");
      PF.X("mo_zcPhr", { s: 1 }, t + 0.1, 0.2, "back.out(2)");
      PF.XY("mo_zcPa", { ty: 16 }, t + 0.15, 0.18, "power1.inOut", 2 * n - 1);
      PF.XY("mo_zcPhr", { s: 1.25 }, t + 0.32, 0.18, "power1.inOut", 2 * n - 1);
      PF.punch(t + 0.2, 1.03); shake(t + 0.2, 0.2, 6);
      return null;
    }
    return null;
  };
})();
