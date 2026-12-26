// pack_heart.js - momenty pre video 056 Your Heart Never Stops (vsetky id zacinaju mo_h)
// hbus    mestsky autobus od snimku 0: okna s ubiehajucim mestom, drzadla sa hojdaju, sedadlo za hrdinom, operadlo pred nim (bez dirty)
// hchest  srdce na hrudi hrdinu tlce (0,8 s) do konca zaberu (dirty "hchest")
// htoday  karta vpravo "BEATS TODAY": "" = cisla sa krutia (?), "count" = napocita do 100,000 za o.dur s (dirty "htoday")
// hwrist  celoplosny zaber zapastia na sedadle autobusu (dirty "hwrist"): "" = otvori sa, ruka sa otoci dlanou hore;
//         "fingers" = dva prsty pristanu + stitok "2 FINGERS"; "glow" = pulz pod prstami tepe; "thumb" = palec s cervenym X;
//         "press" = prsty pritlacia, srdiecko tlce;
//         "off" = zaber sa zatvori, casovac do rohu, kamera "side" (hrdina vlavo, karty vpravo; zamok kamery do konca)
// htimer  15 s kruhovy casovac (nad vsetkym): "" = vyskoci 15; "go" = odpocet 15 s naozaj (pokracuje cez dalsie vety); "small" = do rohu
// hmath   karta pocitania: "tally" = carky s kazdym uderom; "q" = "?"; "x4" = "x 4"; "bpm" = "= YOUR BPM" (dirty "hmath")
// hgauge  karta BPM s ruckou: "" = rucka sa rozkmita; "band" = zelene pasmo 60-100; "rest" = AT REST + hrdina sa uvolni (dirty "hgauge", "hface")
// hday    hodiny sa pretocia cez den + pocitadlo do 100,000 (dirty "hday")
// hjug    minutove stopky + dzban sa naplni krvou po 1.5 GAL, krv tecie zo srdca (dirty "hjug")
// hglobe  celoplosny vesmir: cievka sa odvinie zo srdca "60,000 MILES"; "wrap" = Zem, cievka ju obtoci viac ako 2x (dirty "hglobe")
// hlife   karta zivota: dieta -> starec + pocitadlo do 2.6 BILLION (dirty "hlife")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake;
  var INK = "#2b2320", RED = "#d9483b", GRN = "#2f9e5a", BEAT = 0.8;
  var SKIN = "#e3ae82", SKD = "#c68b5e", SLV = "#6a4fb0", SLD = "#4f3a8a";
  var SIDE = [1.0, 760, 990];                                   // kamera "side": svet (x,y) -> obrazovka (540 + x - 760, 960 + y - 990)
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
  function beats(sel, ox, oy, amt, t0, t1) {                     // tlkot: rychle nafuknutie a pomaly navrat, kazdych BEAT s
    var n = Math.max(1, Math.floor((t1 - t0) / BEAT));
    tl.fromTo(sel, { scale: 1, svgOrigin: ox + " " + oy }, { scale: amt, svgOrigin: ox + " " + oy, duration: 0.12, ease: "power2.out", repeat: n - 1, repeatDelay: BEAT - 0.12, immediateRender: false }, t0);
    tl.fromTo(sel, { scale: amt, svgOrigin: ox + " " + oy }, { scale: 1, svgOrigin: ox + " " + oy, duration: 0.3, ease: "power1.in", repeat: n - 1, repeatDelay: BEAT - 0.3, immediateRender: false }, t0 + 0.12);
  }
  function hero() { return C().hero; }
  function txt(x, y, s, size, col, extra) {
    return '<text x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + size + 'px;text-anchor:middle;fill:' + col + ';' + (extra || "") + '">' + s + '</text>';
  }
  function heart(cx, cy, s, fill, stroke) {                      // srdce so stredom (cx, cy), sirka ~ 120*s
    return '<path transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')" d="M0 -22 C-8 -52 -60 -56 -60 -14 C-60 18 -24 38 0 58 C24 38 60 18 60 -14 C60 -56 8 -52 0 -22 Z" fill="' + (fill || RED) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (6 / s).toFixed(1) + '"' : '') + '/>' +
      '<ellipse transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')" cx="-30" cy="-22" rx="11" ry="16" fill="#fff" opacity="0.45"/>';
  }
  function card(id, x, y, w, h, z, inner) {
    return '<div id="' + id + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;opacity:0;z-index:' + z + '">' +
      '<div class="mo-paper" id="' + id + 'In" style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;box-sizing:border-box">' + inner + '</div></div>';
  }
  function popIn(id, t, rot) {
    PF.S("#" + id, { opacity: 1 }, t);
    tl.fromTo("#" + id + "In", { scale: 0.4, rotation: rot || 6 }, { scale: 1, rotation: (rot || 6) > 0 ? 1.5 : -1.5, duration: 0.35, ease: "back.out(2)", immediateRender: false }, t);
  }
  function guardDirty(key, sel, tEnd) {                         // undo, ktore nic nerobi, ked sa karta medzitym skryla sama
    R.dirty(key, function (tt, d) { if (tEnd === undefined || tt < tEnd) PF.O(sel, 1, 0, tt, d ? 0.2 : 0.01); });
  }
  function city(seed, W, h0, n) {                               // pas domov sirky W (opakuje sa)
    var rnd = PF.rnd(seed), s = "", x = 0, cols = ["#7d8fb3", "#9aa7c4", "#c98f6b", "#b57b8f", "#8fb3a8"], w, hh, c, k;
    while (x < W - 40) {
      w = 70 + Math.floor(rnd() * 90); hh = 120 + Math.floor(rnd() * h0); c = cols[Math.floor(rnd() * cols.length)];
      w = Math.min(w, W - x);
      s += '<rect x="' + x + '" y="' + (-hh) + '" width="' + (w - 6) + '" height="' + hh + '" fill="' + c + '"/>';
      for (k = 0; k < Math.floor(hh / 46); k++) s += '<rect x="' + (x + 14) + '" y="' + (-hh + 18 + k * 46) + '" width="' + (w - 34) + '" height="16" fill="#f6e7b0" opacity="0.55"/>';
      x += w;
    }
    return s;
  }

  // ================= AUTOBUS (od snimku 0)
  function buildBus() {
    if (st.hbus) return;
    st.hbus = 1;
    var Hh = hero(), p = Hh.p, m = "", f = "", i, W = 1200, clip = "", strip = city(5, W, 230, 0), grips = "";
    for (i = 0; i < 7; i++) clip += '<rect x="' + (-660 + i * 400) + '" y="440" width="350" height="400" rx="26"/>';
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<clipPath id="mo_hbWinC">' + clip + '</clipPath>' +
      '<linearGradient id="mo_hbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ea"/><stop offset="1" stop-color="#d8f0f4"/></linearGradient>' +
      '<pattern id="mo_hbFab" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#2f5fa8"/><circle cx="11" cy="11" r="5" fill="#e8b82e" opacity="0.7"/><circle cx="33" cy="33" r="5" fill="#d9483b" opacity="0.6"/></pattern>');
    m += '<rect x="-700" y="-800" width="2600" height="3600" fill="#eadfc6"/>';
    m += '<rect x="-700" y="-800" width="2600" height="1110" fill="#d6c49c"/><rect x="-700" y="236" width="2600" height="26" fill="#fff4d2"/>';
    m += '<rect x="-700" y="400" width="2600" height="480" fill="#44505f"/>';
    m += '<g clip-path="url(#mo_hbWinC)"><rect x="-700" y="430" width="2600" height="420" fill="url(#mo_hbSky)"/><circle cx="1180" cy="520" r="44" fill="#fff6d0"/>' +
      '<g id="mo_hbCity"><g transform="translate(-700 852)">' + strip + '<g transform="translate(' + W + ' 0)">' + strip + '</g><g transform="translate(' + (2 * W) + ' 0)">' + strip + '</g><g transform="translate(' + (3 * W) + ' 0)">' + strip + '</g></g></g>' +
      '<rect x="-700" y="800" width="2600" height="52" fill="#6b6f78"/></g>';
    for (i = 0; i < 7; i++) m += '<rect x="' + (-660 + i * 400) + '" y="440" width="350" height="400" rx="26" fill="none" stroke="#2c3440" stroke-width="10"/>';
    m += '<rect x="-700" y="880" width="2600" height="20" fill="#c9bb98"/>';
    m += '<rect x="-700" y="300" width="2600" height="18" rx="9" fill="#b9bec6" stroke="#8a9099" stroke-width="4"/>';
    for (i = 0; i < 6; i++) {
      var gx = -170 + i * 300;
      grips += '<g id="mo_hbG' + i + '"><path d="M' + gx + ' 318 V390" stroke="#3a3f4a" stroke-width="12"/><ellipse cx="' + gx + '" cy="420" rx="30" ry="36" fill="none" stroke="#e8b82e" stroke-width="12"/></g>';
    }
    m += grips;
    m += '<rect x="880" y="300" width="22" height="1200" fill="#e8b82e" stroke="#b8891c" stroke-width="4"/>';
    m += '<rect x="-700" y="1300" width="2600" height="1400" fill="#555b66"/><rect x="-700" y="1300" width="2600" height="14" fill="#6c7380"/>';
    // sedadla (zadne operadla): hrdina + prazdne vedla
    function back(x0, w) { return '<rect x="' + x0 + '" y="880" width="' + w + '" height="430" rx="60" fill="url(#mo_hbFab)" stroke="#1f3f73" stroke-width="10"/><rect x="' + (x0 + 30) + '" y="860" width="' + (w - 60) + '" height="40" rx="20" fill="#24508f"/>'; }
    m += back(-330, 300) + back(340, 400) + back(960, 380);
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_hbBus">' + m + '</g>');
    // popredie: operadla prednych sedadiel (zakryju nohy -> hrdina sedi)
    function front(x0, w) {
      return '<rect x="' + x0 + '" y="1258" width="' + w + '" height="520" rx="54" fill="url(#mo_hbFab)" stroke="#1f3f73" stroke-width="10"/>' +
        '<rect x="' + (x0 + w / 2 - 110) + '" y="1226" width="220" height="30" rx="15" fill="#b9bec6" stroke="#8a9099" stroke-width="5"/>';
    }
    f += front(-420, 420) + front(300, 480) + front(930, 440);
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_hbFront">' + f + '</g>');
    loopTo("#mo_hbCity", { x: 0 }, { x: -W }, 5);
    for (i = 0; i < 6; i++) yoyo("#mo_hbG" + i, { rotation: -7, svgOrigin: (-170 + i * 300) + " 318" }, { rotation: 7, svgOrigin: (-170 + i * 300) + " 318" }, 2.4 + (i % 2) * 0.6);
    Hh.shadow(false, 0);
  }
  M.hbus = function (t, mode, t1, o) { buildBus(); return null; };

  // ================= SRDCE NA HRUDI
  M.hchest = function (t, mode, t1, o) {
    o = o || {}; buildBus(); var Hh = hero(), p = Hh.p;
    if (!st.hch) {
      st.hch = 1;
      document.getElementById(p + "up").insertAdjacentHTML("beforeend",
        '<g id="mo_hcH" opacity="0"><circle id="mo_hcR" cx="585" cy="1030" r="60" fill="none" stroke="#ff8a7a" stroke-width="10" opacity="0"/>' +
        '<g id="mo_hcB">' + heart(585, 1030, 0.95, RED, INK) + '</g></g>');
    }
    var e = o.keep ? TOT() : Math.max(t + 0.9, (o.until ? t + o.until : t1) - 0.15);
    PF.S("#mo_hcH", { opacity: 1 }, t);
    tl.fromTo("#mo_hcB", { scale: 0.2, svgOrigin: "585 1030" }, { scale: 1, svgOrigin: "585 1030", duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
    beats("#mo_hcB", 585, 1030, 1.22, t + 0.32, e);
    var n = Math.max(1, Math.floor((e - t - 0.32) / BEAT));
    tl.fromTo("#mo_hcR", { attr: { r: 60 }, opacity: 0.9 }, { attr: { r: 130 }, opacity: 0, duration: BEAT - 0.05, ease: "power1.out", repeat: n - 1, repeatDelay: 0.05, immediateRender: false }, t + 0.32);
    if (o.keep) R.dirty("hchest", function () {});               // koniec: srdce ostane do posledneho snimku (= snimok 0)
    else R.dirty("hchest", function (tt, d) { PF.O("#mo_hcH", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= POCITADLO DNA (hak + koniec)
  function buildToday() {                                       // velka karta "BEATS TODAY" dole pri hrdinovi (nad titulkami)
    if (st.htd) return;
    st.htd = 1;
    UI().insertAdjacentHTML("beforeend", card("mo_hT", 170, 1228, 740, 252, 0,
      '<span class="mo-lbl" style="position:absolute;left:0;right:0;top:16px;font-size:42px;line-height:1">BEATS TODAY</span>' +
      '<div id="mo_hTd" style="position:absolute;left:0;right:0;top:92px;font-size:130px;line-height:1;color:' + RED + ';white-space:nowrap">??,???</div>' +
      '<svg viewBox="0 0 80 80" style="position:absolute;left:-26px;top:-44px;width:120px;height:120px;overflow:visible"><g id="mo_hTh">' + heart(40, 40, 0.7, RED, INK) + '</g></svg>'));
  }
  function heartOn(t0, e) {                                     // srdce na hrudi viditelne hned (bez nabehu), tlce od t0 po e
    var Hh = hero(), p = Hh.p;
    if (!st.hch) {
      st.hch = 1;
      document.getElementById(p + "up").insertAdjacentHTML("beforeend",
        '<g id="mo_hcH" opacity="0"><circle id="mo_hcR" cx="585" cy="1030" r="60" fill="none" stroke="#ff8a7a" stroke-width="10" opacity="0"/>' +
        '<g id="mo_hcB">' + heart(585, 1030, 0.95, RED, INK) + '</g></g>');
    }
    PF.S("#mo_hcH", { opacity: 1 }, t0);
    beats("#mo_hcB", 585, 1030, 1.22, t0, e);
    var n = Math.max(1, Math.floor((e - t0) / BEAT));
    tl.fromTo("#mo_hcR", { attr: { r: 60 }, opacity: 0.9 }, { attr: { r: 130 }, opacity: 0, duration: BEAT - 0.05, ease: "power1.out", repeat: n - 1, repeatDelay: 0.05, immediateRender: false }, t0);
  }
  // hopen "" = (hook_do "@0.0") karta BEATS TODAY "??,???" + srdce na hrudi od snimku 0, nadpis buchne, cisla sa krutia;
  //            "pulse" = karta aj srdce pulznu, hrdina sa pozrie na kartu
  M.hopen = function (t, mode, t1, o) {
    o = o || {}; buildBus(); buildToday(); var Hh = hero();
    if (mode === "pulse") {
      tl.fromTo("#mo_hTIn", { scale: 1 }, { scale: 1.1, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      tl.fromTo("#mo_hTh", { scale: 1, svgOrigin: "40 40" }, { scale: 1.45, svgOrigin: "40 40", duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      Hh.look(0, 12, t, 0.15); Hh.look(0, 0, t + 0.45, 0.2);
      PF.punch(t + 0.05, 1.025);
      return null;
    }
    var T1 = t1 || 2, i, rnd = PF.rnd(17), e = T1 - 0.12;
    PF.S("#mo_hT", { opacity: 1 }, 0);
    tl.fromTo("#mo_hTIn", { scale: 1.25, rotation: -4 }, { scale: 1, rotation: -1.5, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, 0);
    PF.S("#mo_hTd", { textContent: "??,???" }, 0);
    for (i = 0; 0.3 + i * 0.08 < e; i++) PF.S("#mo_hTd", { textContent: (10000 + Math.floor(rnd() * 89999)).toLocaleString("en-US") }, 0.3 + i * 0.08);
    PF.S("#mo_hTd", { textContent: "??,???" }, e);
    tl.fromTo("#hookIn", { scale: 1.22 }, { scale: 1, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, 0);
    PF.punch(0.05, 1.03);
    heartOn(0, T1);
    guardDirty("htoday", "#mo_hT");
    R.dirty("hchest", function (tt, d) { PF.O("#mo_hcH", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };
  // htoday "count" (koniec) = karta sa vrati a napocita do 100,000 za o.dur s; tesne pred koncom videa zas "??,???" (slucka, bez undo)
  M.htoday = function (t, mode, t1, o) {
    o = o || {}; buildBus(); buildToday();
    popIn("mo_hT", t, -6);
    var i, k, v, d = o.dur || 1.3, TT = TOT();
    for (i = 0; i <= Math.round(d * 30); i++) {
      k = i / Math.round(d * 30); v = Math.round(100000 * (1 - Math.pow(1 - k, 3)) / 10) * 10;
      PF.S("#mo_hTd", { textContent: v.toLocaleString("en-US") }, t + i / 30);
    }
    tl.fromTo("#mo_hTd", { scale: 1.35 }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, t + d);
    PF.punch(t + d, 1.03);
    if (TT > t + d + 0.5) {
      PF.S("#mo_hTd", { textContent: "??,???" }, TT - 0.3);
      tl.set("#mo_hTIn", { scale: 1, rotation: -1.5 }, TT - 0.3);
    }
    R.dirty("htoday", function () {});
    return null;
  };

  // ================= ZAPASTIE (celoplosny zaber)
  var PX = 580, PY = 1088;                                       // pulz na zapasti (strana palca)
  function armSvg(up) {
    var sk = up ? SKIN : "#d49e72", sd = SKD, s = "";
    s += '<rect x="-80" y="905" width="300" height="250" rx="34" fill="' + SLV + '" stroke="' + SLD + '" stroke-width="8"/><rect x="186" y="900" width="36" height="260" rx="12" fill="' + SLD + '"/>';
    s += '<path d="M220 925 L620 952 L620 1118 L220 1140 Z" fill="' + sk + '" stroke="' + sd + '" stroke-width="6"/>';
    s += '<rect x="680" y="1110" width="150" height="56" rx="28" transform="rotate(36 680 1138)" fill="' + sk + '" stroke="' + sd + '" stroke-width="6"/>';
    var fy = [918, 972, 1026, 1080], fl = [990, 1032, 1022, 978];
    for (var i = 0; i < 4; i++) s += '<rect x="800" y="' + fy[i] + '" width="' + (fl[i] - 800) + '" height="50" rx="25" fill="' + sk + '" stroke="' + sd + '" stroke-width="6"/>' +
      (up ? '' : '<rect x="' + (fl[i] - 38) + '" y="' + (fy[i] + 10) + '" width="26" height="30" rx="8" fill="#f3d2b6"/>');
    s += '<rect x="596" y="912" width="270" height="246" rx="74" fill="' + sk + '" stroke="' + sd + '" stroke-width="6"/>';
    if (up) s += '<path d="M660 990 Q740 1010 820 980 M650 1060 Q730 1080 800 1110 M720 940 Q700 1030 735 1130" fill="none" stroke="' + sd + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M606 985 Q600 1035 606 1085 M584 990 Q578 1035 584 1080" fill="none" stroke="' + sd + '" stroke-width="5" opacity="0.6"/>';
    else s += '<path d="M790 930 q14 -8 0 -16 M790 984 q14 -8 0 -16 M790 1038 q14 -8 0 -16 M790 1092 q14 -8 0 -16" fill="none" stroke="' + sd + '" stroke-width="6"/>';
    return s;
  }
  function handSvg() {                                             // druha ruka: hroty prstov v (0,0), predlaktie smerom +x
    return '<rect x="300" y="-86" width="900" height="172" rx="40" fill="' + SLV + '" stroke="' + SLD + '" stroke-width="8"/><rect x="300" y="-90" width="40" height="180" rx="12" fill="' + SLD + '"/>' +
      '<rect x="150" y="-66" width="190" height="142" rx="56" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="6"/>' +
      '<ellipse cx="250" cy="-78" rx="70" ry="26" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="6"/>' +
      '<circle cx="190" cy="78" r="24" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="6"/><circle cx="232" cy="84" r="22" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="6"/>' +
      '<rect x="0" y="-44" width="190" height="42" rx="21" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="6"/>' +
      '<rect x="-12" y="4" width="202" height="42" rx="21" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="6"/>' +
      '<rect x="8" y="-36" width="30" height="26" rx="8" fill="#f3d2b6"/><rect x="-4" y="12" width="30" height="26" rx="8" fill="#f3d2b6"/>';
  }
  function buildWrist() {
    if (st.hw) return;
    st.hw = 1;
    var rnd = PF.rnd(31), dots = "", i, strip = city(9, 1080, 150, 0);
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_hw" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;z-index:1">' +
      '<svg id="mo_hwS" viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">' +
      '<defs><pattern id="mo_hwFab" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#2f5fa8"/><circle cx="15" cy="15" r="7" fill="#e8b82e" opacity="0.7"/><circle cx="45" cy="45" r="7" fill="#d9483b" opacity="0.6"/></pattern>' +
      '<radialGradient id="mo_hwGG"><stop offset="0" stop-color="#ff6b5a" stop-opacity="0.95"/><stop offset="1" stop-color="#ff6b5a" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="mo_hwWC"><rect x="40" y="60" width="1000" height="230" rx="28"/></clipPath></defs>' +
      '<rect width="1080" height="1920" fill="url(#mo_hwFab)"/>' +
      '<rect width="1080" height="330" fill="#44505f"/><g clip-path="url(#mo_hwWC)"><rect x="40" y="60" width="1000" height="230" fill="#9fd6ec"/>' +
      '<g id="mo_hwCity"><g transform="translate(0 292)">' + strip + '<g transform="translate(1080 0)">' + strip + '</g></g></g></g>' +
      '<rect x="40" y="60" width="1000" height="230" rx="28" fill="none" stroke="#2c3440" stroke-width="12"/>' +
      '<rect y="318" width="1080" height="26" fill="#b9bec6"/>' +
      '<g id="mo_hwArm"><g id="mo_hwDown">' + armSvg(false) + '</g><g id="mo_hwUp" opacity="0">' + armSvg(true) + '</g></g>' +
      '<circle id="mo_hwG" cx="' + PX + '" cy="' + PY + '" r="120" fill="url(#mo_hwGG)" opacity="0"/>' +
      '<g id="mo_hwHand"><g transform="translate(' + (PX + 12) + ' ' + (PY - 6) + ') rotate(55)">' + handSvg() + '</g></g>' +
      '<circle id="mo_hwR0" cx="' + PX + '" cy="' + PY + '" r="40" fill="none" stroke="#ff7a68" stroke-width="12" opacity="0"/>' +
      '<circle id="mo_hwR1" cx="' + PX + '" cy="' + PY + '" r="40" fill="none" stroke="#ffd34d" stroke-width="8" opacity="0"/>' +
      '<g id="mo_hwHt" opacity="0"><g id="mo_hwHtB">' + heart(560, 862, 0.95, RED, "#fbf5ea") + '</g></g>' +
      // stitok 2 FINGERS
      '<g id="mo_hwTag" opacity="0"><path d="M790 600 Q760 800 690 1000" fill="none" stroke="#fbf5ea" stroke-width="8" stroke-dasharray="18 14"/>' +
      '<rect x="600" y="452" width="400" height="150" rx="20" fill="#fbf5ea" stroke="' + INK + '" stroke-width="6"/>' + txt(800, 555, "2 FINGERS", 74, INK) + '</g>' +
      // palec s X
      '<g id="mo_hwTh" opacity="0"><circle cx="290" cy="610" r="185" fill="#fbf5ea" stroke="' + INK + '" stroke-width="6"/>' +
      '<rect x="210" y="600" width="170" height="140" rx="46" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="7"/>' +
      '<rect x="222" y="470" width="66" height="170" rx="33" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="7"/><rect x="232" y="482" width="44" height="40" rx="12" fill="#f3d2b6"/>' +
      '<path d="M300 650 H372 M300 690 H372" stroke="' + SKD + '" stroke-width="6" stroke-linecap="round"/>' +
      '<g id="mo_hwX"><path d="M170 490 L410 730 M410 490 L170 730" stroke="' + RED + '" stroke-width="34" stroke-linecap="round"/></g>' +
      '<rect x="100" y="820" width="380" height="96" rx="18" fill="' + RED + '"/>' + txt(290, 890, "NOT THUMB", 60, "#fbf5ea") + '</g>' +
      // druhy hak: "YOUR NUMBER?" s otaznikmi
      '<g id="mo_hwNum" opacity="0"><g id="mo_hwNumB"><circle cx="290" cy="640" r="200" fill="#fbf5ea" stroke="' + RED + '" stroke-width="12" stroke-dasharray="30 16"/>' +
      txt(290, 580, "YOUR", 58, INK) + txt(290, 655, "NUMBER", 58, INK) + '<g id="mo_hwNumQ">' + txt(290, 800, "??", 130, RED) + '</g></g></g>' +
      '</svg></div>');
  }
  M.hwrist = function (t, mode, t1, o) {
    o = o || {}; buildBus(); buildWrist();
    if (mode === "fingers") {
      PF.S("#mo_hwHand", { opacity: 1 }, t);
      tl.fromTo("#mo_hwHand", { x: 520, y: 760 }, { x: 0, y: 0, duration: 0.42, ease: "power3.out", immediateRender: false }, t);
      PF.S("#mo_hwTag", { opacity: 1 }, t + 0.3);
      tl.fromTo("#mo_hwTag", { scale: 0.3, svgOrigin: "800 527" }, { scale: 1, svgOrigin: "800 527", duration: 0.32, ease: "back.out(2.2)", immediateRender: false }, t + 0.3);
      PF.punch(t + 0.4, 1.02);
      return null;
    }
    if (mode === "glow") {
      var e = st.hwEnd || t + 8;
      st.hwT0 = t;
      PF.O("#mo_hwG", 0, 0.75, t, 0.2);
      var n = Math.max(1, Math.floor((e - t) / BEAT));
      PF.S("#mo_hwR0", { opacity: 1 }, t); PF.S("#mo_hwR1", { opacity: 1 }, t);
      tl.fromTo("#mo_hwR0", { attr: { r: 40, "stroke-width": 14 }, opacity: 1 }, { attr: { r: 150, "stroke-width": 2 }, opacity: 0, duration: BEAT - 0.05, ease: "power1.out", repeat: n - 1, repeatDelay: 0.05, immediateRender: false }, t);
      tl.fromTo("#mo_hwR1", { attr: { r: 30 }, opacity: 1 }, { attr: { r: 105 }, opacity: 0, duration: BEAT - 0.25, ease: "power1.out", repeat: n - 1, repeatDelay: 0.25, immediateRender: false }, t + 0.06);
      yoyo("#mo_hwG", { opacity: 0.85 }, { opacity: 0.35 }, BEAT, t + 0.2, t + 0.2 + n * BEAT);
      return null;
    }
    if (mode === "thumb") {
      tl.to("#mo_hwS", { scale: 1, transformOrigin: "720px " + PY + "px", duration: 0.12, ease: "power3.out" }, t);
      PF.S("#mo_hwTh", { opacity: 1 }, t);
      tl.fromTo("#mo_hwTh", { x: -420, rotation: -20, svgOrigin: "290 610" }, { x: 0, rotation: 0, svgOrigin: "290 610", duration: 0.35, ease: "power3.out", immediateRender: false }, t);
      tl.fromTo("#mo_hwX", { scale: 2.4, opacity: 0, svgOrigin: "290 610" }, { scale: 1, opacity: 1, svgOrigin: "290 610", duration: 0.22, ease: "power3.in", immediateRender: false }, t + 0.3);
      PF.punch(t + 0.52, 1.035); shake(t + 0.52, 0.25, 8);
      var off = Math.min((t1 || t + 3) - 0.1, t + (o.hold || 2.6));
      PF.O("#mo_hwTh", 1, 0, off - 0.25, 0.25);
      PF.O("#mo_hwTag", 1, 0, off - 0.25, 0.25);
      return null;
    }
    if (mode === "zoom" || (mode === "tag" && o.zoom)) {          // strih: zaber zapastia skoci blizsie / spat (o.z alebo o.zoom), stred = pulz
      tl.to("#mo_hwS", { scale: o.z || o.zoom || 1, transformOrigin: "720px " + PY + "px", duration: 0.12, ease: "power3.out" }, t);
      if (mode === "zoom") return null;
    }
    if (mode === "tag") {                                         // velky papierovy stitok vlavo dole (o.text), zmizne po o.hold s alebo pred koncom vety
      var tid = H.uid("mo_hwK"), te = Math.min((t1 || t + 2) - 0.1, t + (o.hold || 9));
      document.getElementById("mo_hw").insertAdjacentHTML("beforeend",
        '<div id="' + tid + '" style="position:absolute;left:' + (o.x || 90) + 'px;top:' + (o.y || 1290) + 'px;opacity:0">' +
        '<div class="mo-paper" id="' + tid + 'In" style="padding:18px 40px;font-size:' + (o.size || 80) + 'px;line-height:1;white-space:nowrap;color:' + INK + '">' + (o.text || "") + '</div></div>');
      PF.S("#" + tid, { opacity: 1 }, t);
      tl.fromTo("#" + tid + "In", { scale: 0.3, rotation: -12 }, { scale: 1, rotation: -3, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
      PF.O("#" + tid, 1, 0, te - 0.1, 0.1);
      if (o.glow !== undefined) M.hwrist(t + o.glow, "glow", t1, {});   // pulz pod prstami spolu so stitkom
      return null;
    }
    if (mode === "num") {                                         // "What's your number?": kruh s ?? vyskoci, ?? pulzuje, zmizne pred casovacom
      var en = (t1 || t + 2) - 0.12;
      tl.to("#mo_hwS", { scale: o.z || 1, transformOrigin: "720px " + PY + "px", duration: 0.12, ease: "power3.out" }, t);
      PF.S("#mo_hwNum", { opacity: 1 }, t);
      tl.fromTo("#mo_hwNumB", { scale: 0.2, rotation: -25, svgOrigin: "290 640" }, { scale: 1, rotation: -4, svgOrigin: "290 640", duration: 0.34, ease: "back.out(2.2)", immediateRender: false }, t);
      var nq = Math.max(1, Math.floor((en - t - 0.4) / 0.4));
      tl.fromTo("#mo_hwNumQ", { scale: 1, svgOrigin: "290 750" }, { scale: 1.2, svgOrigin: "290 750", duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 2 * nq - 1, immediateRender: false }, t + 0.4);
      PF.punch(t + 0.2, 1.03);
      PF.O("#mo_hwNum", 1, 0, en, 0.12);
      return null;
    }
    if (mode === "press") {
      tl.to("#mo_hwHand", { x: -6, y: 10, duration: 0.18, ease: "power2.out" }, t);
      var e2 = st.hwEnd || t + 6, t0 = st.hwT0 || t, k = Math.ceil((t + 0.3 - t0) / BEAT), tb = t0 + k * BEAT;
      PF.S("#mo_hwHt", { opacity: 1 }, tb - 0.25);
      tl.fromTo("#mo_hwHtB", { scale: 0.2, svgOrigin: "560 862" }, { scale: 1, svgOrigin: "560 862", duration: 0.25, ease: "back.out(2.4)", immediateRender: false }, tb - 0.25);
      beats("#mo_hwHtB", 560, 862, 1.3, tb, e2);
      return null;
    }
    if (mode === "off") {
      tl.fromTo("#mo_hw", { clipPath: "circle(2300px at " + PX + "px " + PY + "px)" }, { clipPath: "circle(0px at " + PX + "px " + PY + "px)", duration: 0.36, ease: "power2.out", immediateRender: false }, t);
      PF.S("#mo_hw", { opacity: 0, clipPath: "none" }, t + 0.38);
      PF.S("#mo_hwS", { scale: 1 }, t + 0.38);
      R.dirty("hwrist", function () {});
      R.clean("hmath", t, 0.15);
      M.htimer(t, "small", t1, {});
      R.camSet("body", t); PF.CAM(SIDE[0], SIDE[1], SIDE[2], t, 0);   // zamok kamery: hrdina vlavo, karty vpravo (pod zatvaranim zaberu)
      return null;
    }
    // otvorenie + otocenie zapastia dlanou hore
    st.hwEnd = o.end ? t + o.end : (t1 || t + 10);
    PF.S("#mo_hw", { opacity: 1 }, t);
    tl.fromTo("#mo_hw", { clipPath: "circle(0px at " + PX + "px " + PY + "px)" }, { clipPath: "circle(2300px at " + PX + "px " + PY + "px)", duration: 0.38, ease: "power1.in", immediateRender: false }, t);
    PF.S("#mo_hw", { clipPath: "none" }, t + 0.4);
    PF.S("#mo_hwHand", { opacity: 0 }, t);
    tl.fromTo("#mo_hwCity", { x: 0 }, { x: -1080, duration: Math.max(2, st.hwEnd - t), ease: "none", immediateRender: false }, t);
    var tf = t + (o.turn || 0.4);
    tl.fromTo("#mo_hwArm", { scaleY: 1, svgOrigin: "500 1030" }, { scaleY: 0.06, svgOrigin: "500 1030", duration: 0.17, ease: "power2.in", immediateRender: false }, tf);
    PF.S("#mo_hwDown", { opacity: 0 }, tf + 0.17); PF.S("#mo_hwUp", { opacity: 1 }, tf + 0.17);
    tl.fromTo("#mo_hwArm", { scaleY: 0.06, svgOrigin: "500 1030" }, { scaleY: 1, svgOrigin: "500 1030", duration: 0.25, ease: "back.out(1.8)", immediateRender: false }, tf + 0.17);
    tl.fromTo("#mo_hwArm", { scale: 1, svgOrigin: "500 1030" }, { scale: 1.06, svgOrigin: "500 1030", duration: Math.max(2, st.hwEnd - tf - 0.5), ease: "sine.inOut", immediateRender: false }, tf + 0.45);
    R.dirty("hwrist", function (tt, d) { PF.O("#mo_hw", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= CASOVAC 15 s
  var RC = 2 * Math.PI * 150;
  function buildTimer() {
    if (st.ht) return;
    st.ht = 1;
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_ht" style="position:absolute;left:90px;top:400px;width:400px;height:400px;opacity:0;z-index:6">' +
      '<div id="mo_htIn" style="position:absolute;left:0;top:0;width:400px;height:400px;border-radius:50%;background:var(--paper);box-shadow:0 9px 0 rgba(90,42,26,.25);font-family:Pop;font-weight:600;color:' + INK + ';text-align:center">' +
      '<svg viewBox="0 0 400 400" width="400" height="400" style="position:absolute;left:0;top:0;width:400px;height:400px">' +
      '<circle cx="200" cy="200" r="150" fill="none" stroke="#e7dcc8" stroke-width="34"/>' +
      '<circle id="mo_htP" cx="200" cy="200" r="150" fill="none" stroke="' + RED + '" stroke-width="34" stroke-linecap="butt" stroke-dasharray="' + RC.toFixed(1) + '" stroke-dashoffset="0" transform="rotate(-90 200 200)"/></svg>' +
      '<div id="mo_htD" style="position:absolute;left:0;right:0;top:86px;font-size:128px;line-height:1">15</div>' +
      '<div id="mo_htS" style="position:absolute;left:0;right:0;top:132px;font-size:92px;line-height:1;color:' + GRN + ';opacity:0">STOP</div>' +
      '<div id="mo_htL" style="position:absolute;left:0;right:0;top:268px;line-height:1;font-family:Hand;font-weight:700;font-size:34px;letter-spacing:.08em">SECONDS</div>' +
      '</div></div>');
  }
  M.htimer = function (t, mode, t1, o) {
    o = o || {}; buildBus(); buildTimer();
    if (mode === "go") {
      var tE = t + 15;
      PF.S("#mo_htL", { textContent: "COUNT NOW", color: RED }, t);
      tl.fromTo("#mo_htIn", { scale: 1.12 }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, t);
      tl.fromTo("#mo_htP", { attr: { "stroke-dashoffset": 0 } }, { attr: { "stroke-dashoffset": RC }, duration: 15, ease: "none", immediateRender: false }, t);
      for (var i = 1; i <= 15; i++) PF.S("#mo_htD", { textContent: String(15 - i) }, t + i);
      PF.S("#mo_htD", { opacity: 0 }, tE + 0.02); PF.S("#mo_htS", { opacity: 1 }, tE + 0.02);
      PF.S("#mo_htL", { textContent: "TIME!", color: GRN }, tE + 0.02);
      tl.fromTo("#mo_htIn", { scale: 1.25 }, { scale: 1, duration: 0.35, ease: "back.out(2.4)", immediateRender: false }, tE);
      PF.O("#mo_ht", 1, 0, tE + 1.3, 0.25);
      st.htEnd = tE + 1.3;
      guardDirty("htimer", "#mo_ht", st.htEnd);
      return null;
    }
    if (mode === "small") {
      tl.to("#mo_ht", { x: -60, y: -280, scale: 0.62, transformOrigin: "0px 0px", duration: 0.45, ease: "power2.inOut" }, t);
      PF.S("#mo_htL", { textContent: "COUNTING" }, t + 0.2);
      return null;
    }
    PF.S("#mo_ht", { opacity: 1 }, t);
    tl.fromTo("#mo_htIn", { scale: 0.3, rotation: -10 }, { scale: 1, rotation: 0, duration: 0.38, ease: "back.out(2)", immediateRender: false }, t);
    guardDirty("htimer", "#mo_ht", st.htEnd);
    return null;
  };

  // ================= POCITANIE (carky -> ? x 4 = BPM)
  function buildMath() {
    if (st.hm) return;
    st.hm = 1;
    var marks = "";
    for (var i = 0; i < 6; i++) marks += '<path id="mo_hmM' + i + '" d="M' + (40 + i * 50) + ' 20 V150" stroke="' + INK + '" stroke-width="16" stroke-linecap="round" opacity="0"/>';
    UI().insertAdjacentHTML("beforeend", card("mo_hm", 560, 430, 460, 350, 2,
      '<span class="mo-lbl" style="position:absolute;left:0;right:0;top:22px">YOUR COUNT</span>' +
      '<svg viewBox="0 0 330 170" style="position:absolute;left:65px;top:110px;width:330px;height:170px">' + marks + '</svg>' +
      '<div id="mo_hmQ" style="position:absolute;left:0;right:0;top:84px;font-size:150px;line-height:1;white-space:nowrap;opacity:0">' +
      '<span id="mo_hmQq" style="display:inline-block">?</span><span id="mo_hmX" style="display:inline-block;color:' + RED + ';font-size:120px;opacity:0">&nbsp;× 4</span></div>' +
      '<div id="mo_hmB" style="position:absolute;left:0;right:0;top:258px;font-size:62px;line-height:1;color:' + GRN + ';white-space:nowrap;opacity:0">= YOUR BPM</div>'));
  }
  M.hmath = function (t, mode, t1, o) {
    o = o || {}; buildWrist(); buildMath();
    if (mode === "q") {
      for (var j = 0; j < 6; j++) PF.O("#mo_hmM" + j, 1, 0, t, 0.12);
      PF.S("#mo_hmQ", { opacity: 1 }, t);
      tl.fromTo("#mo_hmQq", { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power3.in", immediateRender: false }, t);
      return null;
    }
    if (mode === "x4") {
      PF.S("#mo_hmX", { opacity: 1 }, t);
      tl.fromTo("#mo_hmX", { scale: 2.4 }, { scale: 1, duration: 0.24, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.24, 1.035);
      return null;
    }
    if (mode === "bpm") {
      PF.S("#mo_hmB", { opacity: 1 }, t);
      tl.fromTo("#mo_hmB", { scale: 0.3 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
      return null;
    }
    // carky s kazdym udrom (zladene s pulzom na zapasti)
    popIn("mo_hm", t, 6);
    var t0 = st.hwT0 || t, e = (o.until ? t + o.until : (t1 || t + 3)), k = Math.ceil((t + 0.05 - t0) / BEAT), tb, n = 0;
    for (tb = t0 + k * BEAT; tb < e && n < 6; tb += BEAT, n++) {
      PF.S("#mo_hmM" + n, { opacity: 1 }, tb);
      tl.fromTo("#mo_hmM" + n, { scaleY: 0.2, svgOrigin: (40 + n * 50) + " 150" }, { scaleY: 1, svgOrigin: (40 + n * 50) + " 150", duration: 0.15, ease: "back.out(2)", immediateRender: false }, tb);
    }
    guardDirty("hmath", "#mo_hm");
    return null;
  };

  // ================= KARTA BPM (ruckovy merac)
  function ang(v) { return Math.PI - (v - 30) / 120 * Math.PI; }   // 30..150 bpm -> 180..0 stupnov
  function arc(r, v0, v1) {
    var a0 = ang(v0), a1 = ang(v1);
    return 'M' + (220 + r * Math.cos(a0)).toFixed(1) + ' ' + (260 - r * Math.sin(a0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + (220 + r * Math.cos(a1)).toFixed(1) + ' ' + (260 - r * Math.sin(a1)).toFixed(1);
  }
  function nr(v) { return 90 - (v - 30) / 120 * 180; }             // uhol rucky (0 = hore)
  function buildGauge() {
    if (st.hg) return;
    st.hg = 1;
    var ticks = "", i, a;
    for (i = 30; i <= 150; i += 10) { a = ang(i); ticks += '<path d="M' + (220 + 148 * Math.cos(a)).toFixed(1) + ' ' + (260 - 148 * Math.sin(a)).toFixed(1) + ' L' + (220 + 168 * Math.cos(a)).toFixed(1) + ' ' + (260 - 168 * Math.sin(a)).toFixed(1) + '" stroke="' + INK + '" stroke-width="5"/>'; }
    var p60 = ang(60), p100 = ang(100);
    UI().insertAdjacentHTML("beforeend", card("mo_hg", 560, 440, 470, 470, 2,
      '<span class="mo-lbl" style="position:absolute;left:0;right:0;top:20px;font-size:32px">BEATS PER MINUTE</span>' +
      '<svg viewBox="0 0 440 330" style="position:absolute;left:15px;top:96px;width:440px;height:330px;overflow:visible">' +
      '<path d="' + arc(185, 30, 150) + '" fill="none" stroke="#e7dcc8" stroke-width="40"/>' +
      '<path id="mo_hgBand" d="' + arc(185, 60, 100) + '" fill="none" stroke="' + GRN + '" stroke-width="40" opacity="0"/>' + ticks +
      '<g id="mo_hgL" opacity="0">' + txt((220 + 238 * Math.cos(p60)).toFixed(0), (260 - 238 * Math.sin(p60) + 18).toFixed(0), "60", 50, GRN) +
      txt((220 + 238 * Math.cos(p100)).toFixed(0), (260 - 238 * Math.sin(p100) + 10).toFixed(0), "100", 50, GRN) + '</g>' +
      '<g id="mo_hgN"><path d="M212 262 L220 110 L228 262 Z" fill="' + RED + '"/><circle cx="220" cy="260" r="22" fill="' + INK + '"/></g>' +
      '</svg>' +
      '<div id="mo_hgR" style="position:absolute;left:0;right:0;top:390px;font-size:56px;line-height:1;color:' + GRN + ';white-space:nowrap;opacity:0">AT REST</div>'));
  }
  M.hgauge = function (t, mode, t1, o) {
    o = o || {}; buildBus(); buildGauge(); var Hh = hero();
    if (mode === "band") {
      PF.S("#mo_hgBand", { opacity: 1 }, t);
      PF.draw("mo_hgBand", t, 0.45, "power2.out");
      PF.S("#mo_hgL", { opacity: 1 }, t + 0.3);
      tl.fromTo("#mo_hgL", { scale: 0.3, svgOrigin: "220 200" }, { scale: 1, svgOrigin: "220 200", duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, t + 0.3);
      tl.to("#mo_hgN", { rotation: nr(74), svgOrigin: "220 260", duration: 0.5, ease: "back.out(1.6)" }, t + 0.5);
      return null;
    }
    if (mode === "rest") {
      PF.S("#mo_hgR", { opacity: 1 }, t);
      tl.fromTo("#mo_hgR", { scale: 0.3 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
      R.setFace(t, "happy", 0.2); Hh.lids(0, t, 0.1);
      R.dirty("hface", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); });
      return null;
    }
    popIn("mo_hg", t, 5);
    PF.S("#mo_hgN", { rotation: nr(30), svgOrigin: "220 260" }, t);
    tl.to("#mo_hgN", { rotation: nr(128), svgOrigin: "220 260", duration: 0.5, ease: "power2.out" }, t + 0.25);
    tl.to("#mo_hgN", { rotation: nr(50), svgOrigin: "220 260", duration: 0.45, ease: "power2.inOut" }, t + 0.8);
    tl.to("#mo_hgN", { rotation: nr(95), svgOrigin: "220 260", duration: 0.4, ease: "power2.inOut" }, t + 1.3);
    guardDirty("hgauge", "#mo_hg");
    return null;
  };

  // ================= DEN: hodiny + pocitadlo
  function buildDay() {
    if (st.hd) return;
    st.hd = 1;
    var ticks = "", i, a;
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; ticks += '<path d="M' + (200 + 128 * Math.sin(a)).toFixed(1) + ' ' + (200 - 128 * Math.cos(a)).toFixed(1) + ' L' + (200 + 150 * Math.sin(a)).toFixed(1) + ' ' + (200 - 150 * Math.cos(a)).toFixed(1) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 5 : 10) + '"/>'; }
    UI().insertAdjacentHTML("beforeend", card("mo_hd", 585, 430, 420, 470, 2,
      '<span class="mo-lbl" style="position:absolute;left:0;right:0;top:20px">ONE DAY</span>' +
      '<svg viewBox="0 0 400 400" style="position:absolute;left:30px;top:72px;width:360px;height:360px">' +
      '<circle cx="200" cy="200" r="175" fill="#fff" stroke="' + INK + '" stroke-width="12"/>' + ticks +
      '<g id="mo_hdSun"><circle cx="200" cy="120" r="26" fill="#f6c343"/></g><g id="mo_hdMoon" opacity="0"><path d="M214 96 a30 30 0 1 0 8 50 a24 24 0 1 1 -8 -50 Z" fill="#7d8fb3"/></g>' +
      '<g id="mo_hdH"><path d="M192 204 L200 100 L208 204 Z" fill="' + INK + '"/></g>' +
      '<g id="mo_hdM"><path d="M195 204 L200 58 L205 204 Z" fill="' + RED + '"/></g><circle cx="200" cy="200" r="14" fill="' + INK + '"/></svg>') +
      card("mo_hdc", 560, 940, 470, 250, 2,
      '<span class="mo-lbl" style="position:absolute;left:0;right:0;top:20px">BEATS A DAY</span>' +
      '<div id="mo_hdN" style="position:absolute;left:0;right:0;top:86px;font-size:112px;line-height:1.05;color:' + RED + ';white-space:nowrap">0</div>'));
  }
  M.hday = function (t, mode, t1, o) {
    o = o || {}; buildBus(); buildDay();
    var d = o.dur || 2.2, i, k, v, N = Math.round(d * 30);
    popIn("mo_hd", t, 5);
    popIn("mo_hdc", t + 0.25, -5);
    tl.fromTo("#mo_hdH", { rotation: 0, svgOrigin: "200 200" }, { rotation: 720, svgOrigin: "200 200", duration: d, ease: "power1.inOut", immediateRender: false }, t + 0.1);
    tl.fromTo("#mo_hdM", { rotation: 0, svgOrigin: "200 200" }, { rotation: 360 * 12, svgOrigin: "200 200", duration: d, ease: "power1.inOut", immediateRender: false }, t + 0.1);
    for (i = 0; i < 4; i++) { PF.S("#mo_hdSun", { opacity: i % 2 ? 1 : 0 }, t + 0.1 + d * (i + 0.5) / 4); PF.S("#mo_hdMoon", { opacity: i % 2 ? 0 : 1 }, t + 0.1 + d * (i + 0.5) / 4); }
    for (i = 0; i <= N; i++) {
      k = i / N; v = Math.round(100000 * (1 - Math.pow(1 - k, 2.4)) / 10) * 10;
      PF.S("#mo_hdN", { textContent: v.toLocaleString("en-US") }, t + 0.25 + (d - 0.25) * k);
    }
    tl.fromTo("#mo_hdN", { scale: 1.3 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + d);
    PF.punch(t + d, 1.035);
    R.dirty("hday", function (tt, dd) { PF.O("#mo_hd", 1, 0, tt, dd ? 0.2 : 0.01); PF.O("#mo_hdc", 1, 0, tt, dd ? 0.2 : 0.01); });
    return null;
  };

  // ================= DZBAN KRVI
  function buildJug() {
    if (st.hj) return;
    st.hj = 1;
    var jug = "M70 120 L70 92 L210 92 L210 120 Q250 150 250 210 L250 410 Q250 440 220 440 L60 440 Q30 440 30 410 L30 210 Q30 150 70 120 Z";
    UI().insertAdjacentHTML("beforeend",
      card("mo_hjm", 560, 430, 470, 170, 2,
        '<svg viewBox="0 0 120 120" style="position:absolute;left:24px;top:20px;width:130px;height:130px"><circle cx="60" cy="60" r="50" fill="#fff" stroke="' + INK + '" stroke-width="8"/>' +
        '<g id="mo_hjH"><path d="M57 62 L60 20 L63 62 Z" fill="' + RED + '"/></g><circle cx="60" cy="60" r="7" fill="' + INK + '"/></svg>' +
        '<div style="position:absolute;left:150px;right:10px;top:34px;font-size:84px;line-height:1.1;white-space:nowrap">1 MIN</div>') +
      card("mo_hj", 560, 640, 470, 640, 2,
        '<span class="mo-lbl" style="position:absolute;left:0;right:0;top:20px">BLOOD PUMPED</span>' +
        '<svg viewBox="0 0 300 460" style="position:absolute;left:70px;top:70px;width:300px;height:460px;overflow:visible">' +
        '<defs><clipPath id="mo_hjC"><path d="' + jug + '"/></clipPath></defs>' +
        '<path d="' + jug + '" fill="#eef6fa"/>' +
        '<g clip-path="url(#mo_hjC)"><rect id="mo_hjW" x="0" y="440" width="300" height="0" fill="#c8202e"/><rect id="mo_hjWs" x="0" y="440" width="300" height="10" fill="#ef4a4a"/></g>' +
        '<path d="M250 190 Q300 190 300 250 L300 330 Q300 370 252 370" fill="none" stroke="' + INK + '" stroke-width="14"/>' +
        '<path d="' + jug + '" fill="none" stroke="' + INK + '" stroke-width="12"/>' +
        '<path id="mo_hjMk" d="M30 160 H250" stroke="' + INK + '" stroke-width="7" stroke-dasharray="16 10"/></svg>' +
        '<div id="mo_hjT" style="position:absolute;left:0;right:0;top:540px;font-size:84px;line-height:1;color:' + RED + ';white-space:nowrap;opacity:0">1.5 GAL</div>') +
      '<svg id="mo_hjF" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;z-index:3">' +
      '<path id="mo_hjFp" d="M430 930 Q560 640 770 800" fill="none" stroke="#d9283a" stroke-width="20" stroke-linecap="round" stroke-dasharray="26 20"/></svg>');
  }
  M.hjug = function (t, mode, t1, o) {
    o = o || {}; buildBus(); buildJug();
    var fill = o.fill || 1.2, mk = o.mark || 1.4;
    popIn("mo_hjm", t, 5);
    tl.fromTo("#mo_hjH", { rotation: 0, svgOrigin: "60 60" }, { rotation: 360, svgOrigin: "60 60", duration: Math.max(1, fill + 0.4), ease: "none", immediateRender: false }, t);
    popIn("mo_hj", t + 0.15, -4);
    PF.S("#mo_hjF", { opacity: 1 }, t + 0.35);
    var ef = Math.max(t + 2, (t1 || t + 3) - 0.1);
    tl.fromTo("#mo_hjFp", { attr: { "stroke-dashoffset": 0 } }, { attr: { "stroke-dashoffset": -460 }, duration: ef - t - 0.35, ease: "none", immediateRender: false }, t + 0.35);
    tl.fromTo("#mo_hjW", { attr: { y: 440, height: 0 } }, { attr: { y: 160, height: 280 }, duration: fill, ease: "power1.inOut", immediateRender: false }, t + 0.4);
    tl.fromTo("#mo_hjWs", { attr: { y: 440 } }, { attr: { y: 156 }, duration: fill, ease: "power1.inOut", immediateRender: false }, t + 0.4);
    PF.S("#mo_hjT", { opacity: 1 }, t + mk);
    tl.fromTo("#mo_hjT", { scale: 2.2 }, { scale: 1, duration: 0.24, ease: "power3.in", immediateRender: false }, t + mk);
    PF.punch(t + mk + 0.24, 1.035);
    R.dirty("hjug", function (tt, d) { var q = d ? 0.2 : 0.01; PF.O("#mo_hjm", 1, 0, tt, q); PF.O("#mo_hj", 1, 0, tt, q); PF.O("#mo_hjF", 1, 0, tt, q); });
    return null;
  };

  // ================= CIEVY OKOLO ZEME (celoplosny vesmir)
  function buildGlobe() {
    if (st.hgl) return;
    st.hgl = 1;
    var rnd = PF.rnd(44), stars = "", i;
    for (i = 0; i < 70; i++) stars += '<circle cx="' + (rnd() * 1080).toFixed(0) + '" cy="' + (rnd() * 1920).toFixed(0) + '" r="' + (1.5 + rnd() * 3).toFixed(1) + '" fill="#fff" opacity="' + (0.4 + rnd() * 0.6).toFixed(2) + '"/>';
    var ves = "M270 1140 C420 1040 300 900 470 850 S700 960 780 800 S640 700 830 680 S1000 820 1040 700";
    var orb = function (id, rx, ry, rot) { return '<ellipse id="' + id + '" cx="540" cy="930" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + rot + ' 540 930)" fill="none" stroke="#ff4a4a" stroke-width="14" stroke-linecap="round" opacity="0"/>'; };
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_hgl" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;z-index:1">' +
      '<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">' +
      '<rect width="1080" height="1920" fill="#14213d"/>' + stars +
      '<g id="mo_hglA"><path id="mo_hglV" d="' + ves + '" fill="none" stroke="#ff4a4a" stroke-width="18" stroke-linecap="round"/>' +
      '<g id="mo_hglH">' + heart(270, 1150, 1.9, RED, "#fbf5ea") + '</g></g>' +
      '<g id="mo_hglE" opacity="0"><g id="mo_hglEb">' +
      '<circle cx="540" cy="930" r="240" fill="#2f7fd0"/>' +
      '<path d="M420 760 q60 -40 110 0 q30 40 -20 70 q-50 10 -40 60 q-60 20 -70 -40 q-10 -50 20 -90 Z M600 880 q70 -20 100 40 q20 70 -40 110 q-50 30 -60 -40 q-40 -60 0 -110 Z M380 990 q40 0 50 40 q-20 40 -60 20 Z" fill="#4caf6a"/>' +
      '<circle cx="540" cy="930" r="240" fill="none" stroke="#bfe3ff" stroke-width="8"/>' +
      orb("mo_hglO0", 360, 118, -18) + orb("mo_hglO1", 330, 104, 14) + orb("mo_hglO2", 300, 96, 42) + '</g></g>' +
      '</svg>' +
      '<div id="mo_hglT" style="position:absolute;left:0;right:0;top:400px;text-align:center;font-family:Pop;font-weight:600;font-size:112px;line-height:1;color:#fbf5ea;white-space:nowrap;opacity:0">60,000 MILES</div>' +
      '<div id="mo_hglS" style="position:absolute;left:0;right:0;top:540px;text-align:center;font-family:Hand;font-weight:700;font-size:44px;letter-spacing:.1em;color:#ffb0a8;white-space:nowrap;opacity:0">OF BLOOD VESSELS</div>' +
      '<div id="mo_hglW" style="position:absolute;left:0;right:0;top:1250px;text-align:center;font-family:Pop;font-weight:600;font-size:76px;line-height:1.12;color:#fbf5ea;white-space:nowrap;opacity:0">MORE THAN TWICE<br>AROUND EARTH</div>' +
      '</div>');
  }
  M.hglobe = function (t, mode, t1, o) {
    o = o || {}; buildGlobe();
    var e = (t1 || t + 3) - 0.1, i;
    if (mode === "wrap") {
      tl.to("#mo_hglA", { scale: 0.32, x: -20, y: 420, svgOrigin: "270 1150", opacity: 0, duration: 0.4, ease: "power2.in" }, t);
      PF.O("#mo_hglS", 1, 0, t, 0.2);
      PF.S("#mo_hglE", { opacity: 1 }, t + 0.1);
      tl.fromTo("#mo_hglEb", { scale: 0.2, svgOrigin: "540 930" }, { scale: 1, svgOrigin: "540 930", duration: 0.4, ease: "back.out(1.6)", immediateRender: false }, t + 0.1);
      tl.fromTo("#mo_hglEb", { rotation: 0, svgOrigin: "540 930" }, { rotation: 6, svgOrigin: "540 930", duration: Math.max(1, e - t - 0.5), ease: "sine.inOut", immediateRender: false }, t + 0.5);
      var tw = t + (o.wrap === undefined ? 0.35 : o.wrap), ids = ["mo_hglO0", "mo_hglO1", "mo_hglO2"], fr = [1, 1, 0.42];
      for (i = 0; i < 3; i++) {
        var L = 2 * Math.PI * Math.sqrt((Math.pow([360, 330, 300][i], 2) + Math.pow([118, 104, 96][i], 2)) / 2);
        PF.S("#" + ids[i], { opacity: 1, attr: { "stroke-dasharray": L.toFixed(0) + " " + L.toFixed(0) } }, tw + i * 0.3);
        tl.fromTo("#" + ids[i], { attr: { "stroke-dashoffset": L } }, { attr: { "stroke-dashoffset": L * (1 - fr[i]) }, duration: 0.3 * fr[i] + 0.05, ease: "none", immediateRender: false }, tw + i * 0.3);
      }
      PF.S("#mo_hglW", { opacity: 1 }, tw + 0.3);
      tl.fromTo("#mo_hglW", { scale: 0.3 }, { scale: 1, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, tw + 0.3);
      PF.punch(tw + 0.6, 1.03);
      return null;
    }
    PF.S("#mo_hgl", { opacity: 1 }, t);
    tl.fromTo("#mo_hgl", { clipPath: "circle(0px at 270px 1150px)" }, { clipPath: "circle(2300px at 270px 1150px)", duration: 0.38, ease: "power1.in", immediateRender: false }, t);
    PF.S("#mo_hgl", { clipPath: "none" }, t + 0.4);
    beats("#mo_hglH", 270, 1150, 1.15, t + 0.1, e);
    var tv = t + (o.line || 0.5);
    PF.draw("mo_hglV", tv, 1.2, "power1.inOut");
    PF.S("#mo_hglT", { opacity: 1 }, tv + (o.label || 0.8));
    tl.fromTo("#mo_hglT", { scale: 2.2 }, { scale: 1, duration: 0.24, ease: "power3.in", immediateRender: false }, tv + (o.label || 0.8));
    PF.punch(tv + (o.label || 0.8) + 0.24, 1.035);
    PF.S("#mo_hglS", { opacity: 1 }, tv + (o.label || 0.8) + 0.35);
    R.dirty("hglobe", function (tt, d) { PF.O("#mo_hgl", 1, 0, tt, d ? 0.25 : 0.01); });
    return null;
  };

  // ================= ZIVOT: dieta -> starec + 2.6 BILLION
  function person(x, s, col, cane) {
    var g = '<g transform="translate(' + x + ' 230) scale(' + s + ')">' +
      '<rect x="-14" y="-40" width="11" height="40" rx="5" fill="' + INK + '"/><rect x="3" y="-40" width="11" height="40" rx="5" fill="' + INK + '"/>' +
      '<rect x="-24" y="-102" width="48" height="66" rx="18" fill="' + col + '"/><circle cx="0" cy="-128" r="24" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="4"/>';
    if (cane) g += '<path d="M30 -70 V0" stroke="#6b4226" stroke-width="7"/><path d="M30 -70 q-12 0 -12 12" fill="none" stroke="#6b4226" stroke-width="7"/><path d="M-22 -148 q22 -18 44 0" fill="none" stroke="#d8d8d8" stroke-width="10"/>';
    return g + '</g>';
  }
  function buildLife() {
    if (st.hl) return;
    st.hl = 1;
    var xs = [60, 165, 280, 395], ss = [0.6, 0.9, 1.25, 1.15], cs = ["#f6c343", "#3f9fd9", SLV, "#8a8f99"], f = "";
    for (var i = 0; i < 4; i++) f += '<g id="mo_hlP' + i + '" opacity="0">' + person(xs[i], ss[i], cs[i], i === 3) + '</g>';
    UI().insertAdjacentHTML("beforeend",
      card("mo_hl", 560, 430, 470, 380, 2,
        '<span class="mo-lbl" style="position:absolute;left:0;right:0;top:20px">ONE LIFETIME</span>' +
        '<svg viewBox="0 0 450 280" style="position:absolute;left:10px;top:80px;width:450px;height:280px;overflow:visible">' +
        '<path d="M20 236 H420" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/><path d="M406 222 L428 236 L406 250" fill="none" stroke="' + INK + '" stroke-width="8"/>' +
        '<circle id="mo_hlDot" cx="30" cy="236" r="14" fill="' + RED + '"/>' + f + '</svg>') +
      card("mo_hlc", 560, 860, 470, 330, 2,
        '<span class="mo-lbl" style="position:absolute;left:0;right:0;top:18px;line-height:1">MORE THAN</span>' +
        '<div id="mo_hlN" style="position:absolute;left:0;right:0;top:84px;font-size:124px;line-height:1;color:' + RED + ';white-space:nowrap">0.0</div>' +
        '<div style="position:absolute;left:0;right:0;top:244px;font-size:58px;line-height:1;white-space:nowrap">BILLION BEATS</div>'));
  }
  M.hlife = function (t, mode, t1, o) {
    o = o || {}; buildBus(); buildLife();
    var d = o.dur || 2.3, i, N = Math.round(d * 20);
    popIn("mo_hl", t, 5);
    for (i = 0; i < 4; i++) {
      var tp = t + 0.25 + i * 0.32;
      PF.S("#mo_hlP" + i, { opacity: 1 }, tp);
      tl.fromTo("#mo_hlP" + i, { scale: 0.2, svgOrigin: [60, 165, 280, 395][i] + " 230" }, { scale: 1, svgOrigin: [60, 165, 280, 395][i] + " 230", duration: 0.25, ease: "back.out(2.4)", immediateRender: false }, tp);
    }
    tl.fromTo("#mo_hlDot", { attr: { cx: 30 } }, { attr: { cx: 400 }, duration: d, ease: "none", immediateRender: false }, t + 0.2);
    popIn("mo_hlc", t + 0.3, -5);
    for (i = 0; i <= N; i++) PF.S("#mo_hlN", { textContent: (2.6 * (1 - Math.pow(1 - i / N, 2))).toFixed(1) }, t + 0.3 + (d - 0.3) * i / N);
    tl.fromTo("#mo_hlN", { scale: 1.35 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + d);
    PF.punch(t + d, 1.035);
    R.dirty("hlife", function (tt, dd) { PF.O("#mo_hl", 1, 0, tt, dd ? 0.2 : 0.01); PF.O("#mo_hlc", 1, 0, tt, dd ? 0.2 : 0.01); });
    return null;
  };
})();
