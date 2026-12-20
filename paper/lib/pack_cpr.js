// pack_cpr.js - momenty pre video 051 Someone Just Collapsed (nastupiste, cudzinec skolabuje, CPR len rukami, takt na stole)
// cprst  "" = nastupiste od snimku 0 (stena s dlazdicami, tabula CENTRAL, hodiny, kolajisko, okraj nastupista, cudzinec stoji vpravo)
//        + vlak hned presvisti zozadu; bez dirty
//        "sway" = cudzinec sa zapotaca, ruka na hrud; "fall" = spadne na zem pred hrdinu (cprman, face, look)
//        "move" = hrdina ustupi dolava (cprmv); "phone" = velka karta telefonu, vytaca 911 (cprph)
//        "point" = karta zmizne, zboku prijde okoloidúca, hrdina na nu ukaze, ona vola 911 (cprby)
//        "ephone" = karta CALL vlavo, "emetro" = karta PUSH s metronomom vpravo, "ering" = pulz na hrudi lezaceho (cpre)
// cprtab stol z pohladu divaka (celoplosne, cprtab): "" = stol + pas PRACTISE ON A TABLE; "hands" = ruky dopadnu;
//        "tap" = jedno tuknutie; "metro" = metronom + tukanie v takte; "count" = jedno stlacenie na kazde slovo One..eight (vo vete o.key, b3)
//        "tempo" = takt asi 110/min do konca vety; "dial" = tachometer; "lo" = rucicka k pasmu; "hi" = rucicka v zelenom pasme + 100–120 / MIN; "min" = pasmo zaziari
// cprch  bocny pohlad, CPR na hrudi (celoplosne, cprch): "" = scena; "tag" = REAL EMERGENCY ONLY (cprtag); "press"/"push" = stlacanie hrudnika v takte
//        do konca vety (o.clean = kluce na upratanie); "chip" = stitok 100–120 / MIN; "target" = terc + CENTER OF CHEST (cprtgt)
//        "inset" = vyrez s pravitkom (cprin); "deep" = 2 IN; "back" = sipka hore BACK UP; "lips" / "x" / "lipsoff" = pery s krizikom (cprlip)
//        "glow" = ruky ziaria + HANDS-ONLY CPR
// cprst  o.open (pri "" na @0.0) = nadpis buchne, cudzinec drzi ruku na hrudi, cerveny kruh pulzuje (do 1,1 s), tabula CENTRAL zmizne (cprsign)
//        "cam" = kamera na bod (o.s, o.x, o.y, o.dur); "hands" = hrdina zdvihne ruky + najazd (cprhd), o.back = slovo navratu kamery; "back" = kamera spat na celok
//        "move" o.wide = kamera spat na celok
// cprtab "jolt" = naraz celej plochy stola (zoom); "tap" o.jolt = aj naraz; "" nabieha so zoomom
// cprsv  karta CHANCE OF SURVIVAL (cprsv): "" = karta + srdce + stlpec WAITING; "now" = START RIGHT AWAY; "x2"; "x3"; "glow"
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake, uid = H.uid;
  var INK = "#2b2320", RED = "#d9483b", GREEN = "#3fa35b", PAPER = "#fbf5ea";
  var HOOD = "#2f9e6a", HOODD = "#237a51", SKN = "#f1c9a5", SKND = "#dca87f", HAIR = "#3a2a1e";
  var MSK = "#e3ae82", MSKD = "#c68b5e", COAT = "#77727f", COATD = "#5a5662", PANTS = "#2f3442", GREY = "#9a9a9a";
  var BP = 60 / 110;                         // takt stlacania (asi 110 za minutu)
  var SX = 860, SY = 1455;                   // nohy cudzinca (pivot padu)
  function TOT() { return PF.VO.total || 30; }
  function flash(t, a) { tl.fromTo("#mo_flash", { opacity: a || 0.7 }, { opacity: 0, duration: 0.25, ease: "power1.out", immediateRender: false }, t); }
  function popIn(sel, t, r0, r1) { tl.fromTo(sel, { scale: 0.4, rotation: r0 || -8 }, { scale: 1, rotation: r1 === undefined ? -2 : r1, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t); }
  function popSvg(sel, t, org, s0) { tl.fromTo(sel, { scale: s0 || 0.3, svgOrigin: org }, { scale: 1, svgOrigin: org, duration: 0.3, ease: "back.out(2)", immediateRender: false }, t); }
  function slam(sel, t, org) { tl.fromTo(sel, { scale: 2.3, svgOrigin: org }, { scale: 1, svgOrigin: org, duration: 0.16, ease: "power3.in", immediateRender: false }, t); }
  function faceSet(t, name) { R.setFace(t, name); R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function beats(t0, tEnd) { var a = [], k; for (k = 0; t0 + k * BP <= tEnd; k++) a.push(+(t0 + k * BP).toFixed(3)); return a; }
  function pulse(sel, t, n, per, org, s) {    // yoyo pulz, konci v povodnom stave
    tl.fromTo(sel, { scale: 1, svgOrigin: org }, { scale: s || 1.12, svgOrigin: org, duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t);
  }
  function txt(x, y, s, fill, str, extra) { return '<text x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + s + 'px;text-anchor:middle;fill:' + fill + (extra || "") + '">' + str + '</text>'; }
  function full(id, inner) {
    UI().insertAdjacentHTML("beforeend", '<div id="' + id + '" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;overflow:hidden">' +
      '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px">' + inner + '</svg></div>');
  }
  function tiles(id) {
    return '<pattern id="' + id + '" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#ece4d2"/>' +
      '<path d="M0 1.5 H120 M0 31.5 H120 M1.5 0 V31 M61.5 31 V60" stroke="#d3c8b0" stroke-width="3"/></pattern>';
  }

  // ================= NASTUPISTE (svet, od snimku 0)
  function stranger() {
    var s = '<ellipse id="mo_cprsSh" cx="' + SX + '" cy="' + (SY + 8) + '" rx="120" ry="16" fill="#000" opacity="0.18"/>';
    s += '<g id="mo_cprsM"><g id="mo_cprsMs">';
    s += '<rect x="795" y="1180" width="50" height="262" rx="14" fill="' + PANTS + '"/><rect x="875" y="1180" width="50" height="262" rx="14" fill="' + PANTS + '"/>' +
      '<ellipse cx="812" cy="1448" rx="40" ry="16" fill="#1d1f26"/><ellipse cx="908" cy="1448" rx="40" ry="16" fill="#1d1f26"/>';
    s += '<rect x="728" y="905" width="44" height="236" rx="20" fill="' + COAT + '" stroke="' + COATD + '" stroke-width="4"/><circle cx="750" cy="1150" r="24" fill="' + MSK + '" stroke="' + MSKD + '" stroke-width="4"/>';
    s += '<path d="M758 900 Q 860 858 962 900 L 978 1212 L 742 1212 Z" fill="' + COAT + '" stroke="' + COATD + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M828 888 L 860 966 L 892 888 Z" fill="#ffffff"/><path d="M853 904 L 867 904 L 873 1012 L 860 1032 L 847 1012 Z" fill="#c0392b"/>' +
      '<path d="M860 966 L 860 1205" stroke="' + COATD + '" stroke-width="4"/><circle cx="878" cy="1080" r="7" fill="' + COATD + '"/><circle cx="878" cy="1150" r="7" fill="' + COATD + '"/>';
    s += '<g id="mo_cprsAR"><rect x="948" y="905" width="44" height="236" rx="20" fill="' + COAT + '" stroke="' + COATD + '" stroke-width="4"/><circle cx="970" cy="1150" r="24" fill="' + MSK + '" stroke="' + MSKD + '" stroke-width="4"/></g>';
    s += '<rect x="838" y="842" width="44" height="60" fill="' + MSKD + '"/>';
    s += '<circle cx="762" cy="782" r="19" fill="' + MSK + '" stroke="' + MSKD + '" stroke-width="4"/><circle cx="958" cy="782" r="19" fill="' + MSK + '" stroke="' + MSKD + '" stroke-width="4"/>' +
      '<circle cx="860" cy="770" r="100" fill="' + MSK + '" stroke="' + MSKD + '" stroke-width="5"/>' +
      '<path d="M763 772 Q 766 684 860 670 Q 954 684 957 772 L 944 752 Q 910 708 860 708 Q 810 708 776 752 Z" fill="' + GREY + '"/>' +
      '<path d="M806 748 L 840 742 M880 742 L 914 748" stroke="#7d7d7d" stroke-width="7" stroke-linecap="round"/>' +
      '<g id="mo_cprsEo"><circle cx="825" cy="776" r="10" fill="' + INK + '"/><circle cx="895" cy="776" r="10" fill="' + INK + '"/></g>' +
      '<g id="mo_cprsEc" opacity="0" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"><path d="M811 778 q14 10 28 0"/><path d="M881 778 q14 10 28 0"/></g>' +
      '<path d="M860 784 q-10 18 4 24" fill="none" stroke="' + MSKD + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M824 820 Q 860 802 896 820 Q 860 836 824 820 Z" fill="#8d8d8d"/>' +
      '<path d="M842 846 Q 860 852 878 846" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<g id="mo_cprsR" opacity="0"><g id="mo_cprsRi"><circle cx="880" cy="1010" r="70" fill="none" stroke="' + RED + '" stroke-width="10"/><circle cx="880" cy="1010" r="14" fill="' + RED + '"/></g></g>';
    s += '</g></g>';
    return s;
  }
  function bystander() {
    var x = 930, s = '<g id="mo_cprB" opacity="0"><g id="mo_cprBb">';
    s += '<rect x="880" y="1110" width="36" height="168" rx="12" fill="#3b3f52"/><rect x="944" y="1110" width="36" height="168" rx="12" fill="#3b3f52"/>' +
      '<ellipse cx="896" cy="1282" rx="30" ry="12" fill="#5a2f22"/><ellipse cx="964" cy="1282" rx="30" ry="12" fill="#5a2f22"/>';
    s += '<rect x="1024" y="762" width="38" height="236" rx="18" fill="#f2b632" stroke="#c98f12" stroke-width="4"/><circle cx="1043" cy="1008" r="22" fill="#b97a4d"/>';
    s += '<path d="M838 756 Q ' + x + ' 720 1022 756 L 1042 1122 L 818 1122 Z" fill="#f2b632" stroke="#c98f12" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M' + x + ' 740 L ' + x + ' 1120" stroke="#c98f12" stroke-width="4"/><circle cx="912" cy="860" r="7" fill="#c98f12"/><circle cx="912" cy="960" r="7" fill="#c98f12"/>';
    s += '<g id="mo_cprBa"><rect x="802" y="762" width="38" height="236" rx="18" fill="#f2b632" stroke="#c98f12" stroke-width="4"/><circle cx="821" cy="1008" r="22" fill="#b97a4d"/>' +
      '<rect x="798" y="968" width="44" height="76" rx="9" fill="#23262d"/><rect x="804" y="976" width="32" height="56" rx="4" fill="#9fd4ff"/></g>';
    s += '<rect x="912" y="706" width="36" height="50" fill="#9a603a"/><circle cx="' + x + '" cy="650" r="95" fill="#b97a4d" stroke="#9a603a" stroke-width="5"/>' +
      '<circle cx="' + x + '" cy="548" r="42" fill="#2a1a12"/><path d="M836 652 Q 840 556 ' + x + ' 552 Q 1020 556 1024 652 Q 990 600 ' + x + ' 598 Q 870 600 836 652 Z" fill="#2a1a12"/>' +
      '<circle cx="898" cy="660" r="9" fill="' + INK + '"/><circle cx="962" cy="660" r="9" fill="' + INK + '"/>' +
      '<path d="M908 702 Q ' + x + ' 716 952 702" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<g id="mo_cprBq" opacity="0"><g id="mo_cprBqi"><path d="M560 380 h300 a30 30 0 0 1 30 30 v110 a30 30 0 0 1 -30 30 h-150 l-40 60 l0 -60 h-110 a30 30 0 0 1 -30 -30 v-110 a30 30 0 0 1 30 -30 z" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="6"/>' +
      txt(710, 500, 92, RED, "911") + '<g id="mo_cprBw" fill="none" stroke="' + GREEN + '" stroke-width="9" stroke-linecap="round"><path d="M520 430 q-26 40 0 80"/><path d="M900 430 q26 40 0 80"/></g></g></g>';
    s += '</g></g>';
    return s;
  }
  function train() {
    var s = '<g id="mo_cprTr"><g id="mo_cprTrI">', c, w;
    for (c = 0; c < 3; c++) { var x0 = 1250 + c * 1040;
      s += '<rect x="' + x0 + '" y="572" width="1000" height="490" rx="44" fill="#eef1f4" stroke="#9aa3ad" stroke-width="7"/>' +
        '<rect x="' + (x0 + 10) + '" y="582" width="980" height="44" rx="22" fill="#c9d0d8"/><rect x="' + x0 + '" y="930" width="1000" height="34" fill="' + RED + '"/>';
      for (w = 0; w < 5; w++) s += '<rect x="' + (x0 + 60 + w * 190) + '" y="660" width="140" height="160" rx="18" fill="#2b3a55"/><rect x="' + (x0 + 72 + w * 190) + '" y="672" width="40" height="70" rx="8" fill="#5b7299" opacity="0.7"/>';
    }
    for (w = 0; w < 6; w++) s += '<path d="M' + (1300 + w * 520) + ' ' + (700 + (w % 3) * 90) + ' h360" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.7"/>';
    return s + '</g></g>';
  }
  function build() {
    if (st.cpr) return st.cpr;
    var Hh = C().hero, p = Hh.p, m = "", i;
    UI();
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend", tiles("mo_cprTile"));
    m += '<rect x="-600" y="-800" width="2280" height="1700" fill="url(#mo_cprTile)"/>';
    m += '<rect x="-600" y="-800" width="2280" height="1090" fill="#3c4250"/>';
    for (i = 0; i < 4; i++) m += '<rect x="' + (-60 + i * 320) + '" y="262" width="200" height="22" rx="10" fill="#fff6d0"/>';
    m += '<rect x="-600" y="350" width="2280" height="34" fill="#2a6fb0"/>';
    m += '<g id="mo_cprSign" filter="url(#cut)"><rect x="290" y="425" width="500" height="104" rx="12" fill="#1f3f73" stroke="#ffffff" stroke-width="6"/>' +
      txt(540, 497, 64, "#ffffff", "CENTRAL", ";letter-spacing:6px") + '</g>';
    m += '<path d="M965 384 V420" stroke="#555" stroke-width="8"/><g filter="url(#cut)"><circle cx="965" cy="480" r="60" fill="#ffffff" stroke="#333" stroke-width="9"/></g>' +
      '<path d="M965 480 L965 440 M965 480 L992 492" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
    m += '<rect x="-600" y="880" width="2280" height="24" fill="#b9ae98"/><rect x="-600" y="900" width="2280" height="170" fill="#2c2f36"/>' +
      '<rect x="-600" y="996" width="2280" height="12" fill="#8a8f99"/><rect x="-600" y="1036" width="2280" height="10" fill="#8a8f99"/>';
    m += train();
    m += '<rect x="-600" y="1062" width="2280" height="1600" fill="#c4beb2"/><rect x="-600" y="1062" width="2280" height="40" fill="#f2c230"/>';
    for (i = 0; i < 40; i++) m += '<circle cx="' + (-580 + i * 60) + '" cy="1082" r="6" fill="#d9a514"/>';
    [-200, 100, 400, 700, 1000, 1300].forEach(function (x0) { m += '<path d="M' + x0 + ' 1102 L ' + (x0 + (x0 - 540) * 1.6) + ' 2600" stroke="#ada698" stroke-width="5"/>'; });
    [1190, 1330, 1520].forEach(function (y) { m += '<path d="M-600 ' + y + ' H1680" stroke="#ada698" stroke-width="5"/>'; });
    m += '<g filter="url(#cut)"><rect x="-60" y="-800" width="120" height="1880" fill="#d7cdb6" stroke="#b9ae98" stroke-width="6"/>' +
      '<rect x="-40" y="1160" width="290" height="34" rx="10" fill="#a0683a"/><rect x="-40" y="1120" width="290" height="26" rx="10" fill="#b77a46"/>' +
      '<rect x="0" y="1194" width="20" height="90" fill="#555"/><rect x="200" y="1194" width="20" height="90" fill="#555"/></g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_cprBack">' + m + '</g>' + bystander());
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_cprFront">' + stranger() + '<g id="mo_cprFx"></g></g>');
    PF.P("mo_cprsM", SX, SY, {});
    PF.P("mo_cprsAR", 970, 905, {});
    PF.P("mo_cprB", 930, 1290, { s: 0.78, tx: 560 });
    PF.P("mo_cprBa", 821, 765, {});
    Hh.shadow(false, 0);
    st.cpr = { man: false };
    return st.cpr;
  }
  function look(t, x, y) {
    var Hh = C().hero; Hh.look(x, y, t, 0.2);
    R.dirty("look", function (tt, d) { Hh.look(0, 0, tt, d ? 0.2 : 0); });
  }
  function sideCard(id, side, label, svg) {
    UI().insertAdjacentHTML("beforeend", '<div class="mo mo-' + side + '" id="' + id + '" style="top:470px"><div class="mo-paper" id="' + id + 'In" style="padding:12px 16px 10px">' +
      '<svg viewBox="0 0 220 250" style="position:static;display:block;width:220px;height:250px">' + svg + '</svg>' +
      '<span class="mo-lbl" style="display:block;font-size:44px">' + label + '</span></div></div>');
  }

  M.cprst = function (t, mode, t1, o) {
    o = o || {}; var S = build(), Hh = C().hero, p = Hh.p, a0 = C().arms0, end = (t1 || t + 3), i;
    if (!mode) {
      tl.fromTo("#mo_cprTrI", { x: 900 }, { x: -4800, duration: 1.8, ease: "none", immediateRender: false }, t);
      shake(t + 0.15, 1.1, 4);
      if (o.open) {                          // snimka 0: cudzincovi je zle (ruka na hrudi, pulzujuci kruh) + naraz nadpisu
        tl.fromTo("#hookIn", { scale: 1.22 }, { scale: 1, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, t);
        PF.punch(t + 0.05, 1.04);
        PF.X("mo_cprsAR", { r: 34 }, t, 0);
        PF.S("#mo_cprsR", { opacity: 1 }, t);
        pulse("#mo_cprsRi", t, 2, BP, "880 1010", 1.25);
        PF.O("#mo_cprsR", 1, 0, t + 1.05, 0.08);
        R.camTo(t + 0.25, 1.18, 700, 1000, 0.6, "power2.out");      // pomaly najazd na cudzinca
        PF.O("#mo_cprSign", 1, 0, t + 0.15, 0.15);                  // tabula CENTRAL by pri najazdoch lezala pod nadpisom a krokmi
        R.dirty("cprsign", function (tt, d) { PF.O("#mo_cprSign", 0, 1, tt + (d ? 0.25 : 0), 0.01); });
      }
      return null;
    }
    if (mode === "cam") { R.camTo(t, +o.s || 1.2, o.x || 540, o.y || 960, o.dur || 0.3, o.e || "power3.out"); return null; }
    if (mode === "back") { R.camTo(t, 1.0, 540, 960, o.dur || 0.3, "power2.inOut"); return null; }
    if (mode === "hands") {
      Hh.arm("L", 62, t, 0.18, "back.out(1.6)"); Hh.arm("R", -62, t, 0.18, "back.out(1.6)");
      R.clean("step", t, 0.2);
      R.camTo(t, +o.s || 1.35, o.x || 420, o.y || 900, 0.25, "power3.out");
      if (o.back) R.camTo(PF.at(o.key || "b2", o.back, 0), 1.0, 540, 960, 0.3, "power2.inOut");
      R.dirty("cprhd", function (tt, d) { Hh.arm("L", a0[0], tt, d ? 0.25 : 0); Hh.arm("R", a0[1], tt, d ? 0.25 : 0); });
      return null;
    }
    if (mode === "sway") {
      tl.fromTo("#mo_cprsMs", { rotation: 0, svgOrigin: SX + " " + SY }, { rotation: 5, svgOrigin: SX + " " + SY, duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t);
      tl.fromTo("#mo_cprsMs", { rotation: 0, svgOrigin: SX + " " + SY }, { rotation: -3, svgOrigin: SX + " " + SY, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t + 0.44);
      PF.X("mo_cprsAR", { r: 34 }, t + 0.05, 0.25, "power2.out");
      PF.O("#mo_cprsEo", 1, 0, t + 0.1, 0.05); PF.O("#mo_cprsEc", 0, 1, t + 0.1, 0.05);
      return null;
    }
    if (mode === "fall") {
      var tg = t + 0.4;
      PF.X("mo_cprsM", { r: -26 }, t, 0.22, "power2.in");
      PF.X("mo_cprsM", { r: -90, ty: -112 }, t + 0.22, 0.18, "power2.in");
      PF.XY("mo_cprsM", { r: -85, ty: -122 }, tg, 0.08, "power2.out", 1);
      PF.O("#mo_cprsSh", 0.18, 0, t + 0.1, 0.2);
      PF.O("#mo_cprsEo", 1, 0, t + 0.05, 0.03); PF.O("#mo_cprsEc", 0, 1, t + 0.05, 0.03);
      shake(tg, 0.4, 15); PF.punch(tg, 1.045); PF.VIG(tg + 0.02, 0.6); flash(tg, 0.35);
      var g = document.getElementById("mo_cprFx"), id = uid("mo_cprDu"), h = "";
      [240, 400, 560, 720, 860].forEach(function (x, k) { h += '<circle id="' + id + k + '" cx="' + x + '" cy="' + (1430 - (k % 2) * 30) + '" r="34" fill="#e6e0d4" opacity="0"/>'; });
      g.insertAdjacentHTML("beforeend", h);
      [0, 1, 2, 3, 4].forEach(function (k) { tl.fromTo("#" + id + k, { opacity: 0.9, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 0, scale: 1.8, duration: 0.6, ease: "power1.out", immediateRender: false }, tg + k * 0.03); });
      PF.XY(p + "float", { ty: -38 }, tg, 0.14, "power2.out", 1);
      Hh.arm("L", 62, tg, 0.12); Hh.arm("R", -62, tg, 0.12);
      Hh.arm("L", a0[0], tg + 0.75, 0.35); Hh.arm("R", a0[1], tg + 0.75, 0.35);
      faceSet(t + 0.3, "shocked");
      look(tg + 0.2, 6, 12);
      S.man = true;
      R.dirty("cprman", function (tt, d) {
        var q = d ? Math.min(0.6, d) : 0;
        PF.X("mo_cprsM", { r: 0, ty: 0 }, tt, q, "power2.inOut"); PF.X("mo_cprsAR", { r: 0 }, tt, q);
        PF.O("#mo_cprsEc", 1, 0, tt, q ? 0.1 : 0); PF.O("#mo_cprsEo", 0, 1, tt, q ? 0.1 : 0);
        PF.O("#mo_cprsSh", 0, 0.18, tt + q * 0.5, q ? q * 0.5 : 0); S.man = false; });
      return null;
    }
    if (mode === "move") {
      Hh.move(-130, 0, 0, t, 0.4, "power2.inOut");
      if (o.wide) R.camTo(t, 1.0, 540, 960, 0.3, "power2.inOut");
      R.clean("face", t, 0.2);
      R.dirty("cprmv", function (tt, d) { Hh.move(0, 0, 0, tt, d ? 0.3 : 0); });
      return null;
    }
    if (mode === "phone") {
      if (!document.getElementById("mo_cprP")) {
        var ph = '<g id="mo_cprPw" fill="none" stroke="' + GREEN + '" stroke-width="10" stroke-linecap="round" opacity="0"><path d="M72 200 q-30 50 0 100"/><path d="M42 172 q-46 78 0 156"/><path d="M328 200 q30 50 0 100"/><path d="M358 172 q46 78 0 156"/></g>' +
          '<rect x="95" y="20" width="210" height="470" rx="34" fill="#23262d"/><rect x="110" y="70" width="180" height="340" rx="12" fill="#e6f4ff"/><rect x="170" y="38" width="60" height="10" rx="5" fill="#555"/>' +
          '<g id="mo_cprPd0" opacity="0">' + txt(150, 220, 92, INK, "9") + '</g><g id="mo_cprPd1" opacity="0">' + txt(200, 220, 92, INK, "1") + '</g><g id="mo_cprPd2" opacity="0">' + txt(250, 220, 92, INK, "1") + '</g>' +
          '<g id="mo_cprPc" opacity="0">' + txt(200, 280, 32, "#2f7d45", "CALLING") + '</g>' +
          '<g id="mo_cprPb"><circle cx="200" cy="350" r="40" fill="' + GREEN + '"/><path d="M182 338 q4 -12 12 -8 l6 10 q-4 6 -2 10 q6 10 14 12 q4 -2 10 -4 l8 8 q2 8 -8 12 q-26 4 -42 -40 z" fill="#ffffff"/></g>';
        UI().insertAdjacentHTML("beforeend", '<div class="mo mo-right" id="mo_cprP" style="top:420px"><div class="mo-paper" id="mo_cprPIn" style="padding:10px">' +
          '<svg viewBox="0 0 400 510" style="position:static;display:block;width:400px;height:510px">' + ph + '</svg></div></div>');
      }
      var hold = Math.min(2.0, Math.max(0.8, end - t));
      PF.O("#mo_cprP", 0, 1, t, 0.06); popIn("#mo_cprPIn", t, 10, 3);
      for (i = 0; i < 3; i++) { PF.O("#mo_cprPd" + i, 0, 1, t + 0.12 + i * 0.15, 0.02); popSvg("#mo_cprPd" + i, t + 0.12 + i * 0.15, (150 + i * 50) + " 190", 1.8); }
      PF.O("#mo_cprPc", 0, 1, t + 0.6, 0.1);
      var nr = Math.max(1, Math.floor((hold - 0.6) / 0.5));
      pulse("#mo_cprPb", t + 0.6, nr, 0.5, "200 350", 1.18);
      tl.fromTo("#mo_cprPw", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 2 * nr - 1, immediateRender: false }, t + 0.6);
      R.dirty("cprph", function (tt, d) { PF.O("#mo_cprP", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "point") {
      R.clean("cprph", t, 0.2);
      PF.O("#mo_cprB", 0, 1, t, 0.1);
      PF.X("mo_cprB", { tx: 0 }, t, 0.5, "power2.out");
      tl.fromTo("#mo_cprBb", { y: 0 }, { y: -16, duration: 0.125, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t);
      Hh.arm("R", -84, t + 0.1, 0.3, "back.out(1.5)");
      look(t + 0.1, 12, 0);
      PF.X("mo_cprBa", { r: 145 }, t + 0.55, 0.3, "power2.out");
      PF.O("#mo_cprBq", 0, 1, t + 0.85, 0.06); popSvg("#mo_cprBqi", t + 0.85, "720 520", 0.3);
      var nb = Math.max(1, Math.floor(Math.min(1.6, end - t - 0.95) / 0.5));
      tl.fromTo("#mo_cprBw", { opacity: 0.2 }, { opacity: 1, duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 2 * nb - 1, immediateRender: false }, t + 0.95);
      R.dirty("cprby", function (tt, d) {
        PF.O("#mo_cprB", 1, 0, tt, d ? 0.2 : 0.01); PF.O("#mo_cprBq", 1, 0, tt, d ? 0.15 : 0.01);
        PF.X("mo_cprB", { tx: 560 }, tt + (d ? 0.22 : 0.02), 0); PF.X("mo_cprBa", { r: 0 }, tt + (d ? 0.22 : 0.02), 0);
        Hh.arm("R", a0[1], tt, d ? 0.25 : 0); });
      return null;
    }
    if (mode === "ephone") {
      if (!document.getElementById("mo_cprE1")) sideCard("mo_cprE1", "left", "CALL",
        '<rect x="62" y="10" width="96" height="190" rx="18" fill="#23262d"/><rect x="70" y="34" width="80" height="136" rx="6" fill="#e6f4ff"/>' + txt(110, 112, 38, INK, "911") +
        '<g fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round"><path d="M40 80 q-18 30 0 60"/><path d="M180 80 q18 30 0 60"/></g>');
      PF.O("#mo_cprE1", 0, 1, t, 0.06); popIn("#mo_cprE1In", t, -10, -3);
      R.dirty("cpre1", function (tt, d) { PF.O("#mo_cprE1", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "emetro") {
      if (!document.getElementById("mo_cprE2")) sideCard("mo_cprE2", "right", "PUSH",
        '<path d="M50 230 L170 230 L136 20 L84 20 Z" fill="#8a5a33" stroke="#5a3720" stroke-width="6" stroke-linejoin="round"/><path d="M76 200 L144 200 L126 50 L94 50 Z" fill="#f3e3c4"/>' +
        '<g id="mo_cprE2a"><path d="M110 200 L110 46" stroke="#4a4a4a" stroke-width="7" stroke-linecap="round"/><rect x="98" y="88" width="24" height="22" rx="4" fill="' + RED + '"/></g><circle cx="110" cy="200" r="9" fill="#333"/>');
      PF.O("#mo_cprE2", 0, 1, t, 0.06); popIn("#mo_cprE2In", t, 10, 3);
      var ne = Math.max(1, Math.floor(Math.min(1.8, end - t - 0.2) / BP));
      tl.fromTo("#mo_cprE2a", { rotation: -22, svgOrigin: "110 200" }, { rotation: 22, svgOrigin: "110 200", duration: BP, ease: "sine.inOut", yoyo: true, repeat: ne - 1, immediateRender: false }, t + 0.1);
      R.dirty("cpre2", function (tt, d) { PF.O("#mo_cprE2", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "ering") {
      PF.O("#mo_cprsR", 0, 1, t, 0.08);
      var nn = Math.max(1, Math.floor(Math.min(1.6, end - t - 0.2) / BP));
      pulse("#mo_cprsRi", t, nn, BP, "880 1010", 0.8);
      R.dirty("cpre3", function (tt, d) { PF.O("#mo_cprsR", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    return null;
  };

  // ================= STOL (pohlad divaka, celoplosne)
  function tabBuild() {
    if (st.cprT) return st.cprT;
    var s = "", i;
    s += '<rect x="0" y="0" width="1080" height="760" fill="#f2d7ae"/>';
    s += '<rect x="700" y="70" width="300" height="430" rx="10" fill="#ffffff" stroke="#c99a62" stroke-width="12"/><rect x="716" y="86" width="268" height="398" fill="#bfe4f7"/>' +
      '<path d="M850 86 V484 M716 285 H984" stroke="#ffffff" stroke-width="10"/><g id="mo_cprTcl"><path d="M740 200 c-14 -28 20 -42 42 -28 c14 -28 64 -20 64 6 c28 0 34 28 12 34 h-110 c-20 0 -20 -12 -8 -12 z" fill="#ffffff"/></g>';
    s += '<g id="mo_cprTt"><rect x="-20" y="720" width="1120" height="1220" fill="#b8793f"/><rect x="-20" y="720" width="1120" height="36" fill="#8a5527"/>';
    for (i = 0; i < 9; i++) { var y = 820 + i * 125; s += '<path d="M-20 ' + y + ' C 300 ' + (y - 22) + ' 700 ' + (y + 26) + ' 1100 ' + (y - 6) + '" fill="none" stroke="#9a5f2c" stroke-width="5" opacity="0.55"/>'; }
    s += '<ellipse cx="250" cy="1330" rx="34" ry="12" fill="none" stroke="#9a5f2c" stroke-width="5" opacity="0.6"/><ellipse cx="780" cy="900" rx="28" ry="10" fill="none" stroke="#9a5f2c" stroke-width="5" opacity="0.6"/></g>';
    s += '<g fill="none" stroke="#fff3d6" stroke-width="7">';
    for (i = 0; i < 8; i++) s += '<ellipse id="mo_cprTr' + i + '" cx="470" cy="1205" rx="190" ry="50" opacity="0"/>';
    s += '</g>';
    var fing = "";
    [384, 430, 476, 522].forEach(function (x) { fing += '<rect x="' + x + '" y="930" width="42" height="130" rx="21" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="4"/>'; });
    var fing2 = "";
    [407, 453, 499].forEach(function (x) { fing2 += '<rect x="' + x + '" y="968" width="40" height="110" rx="20" fill="#f6d4b4" stroke="' + SKND + '" stroke-width="4"/>'; });
    s += '<g id="mo_cprTh" opacity="0"><g id="mo_cprThd"><ellipse id="mo_cprTsh" cx="470" cy="1225" rx="200" ry="46" fill="#4a2a10" opacity="0.25"/><g id="mo_cprThi">' +
      '<path d="M250 1980 L 440 1250 M690 1980 L 500 1250" stroke="' + HOOD + '" stroke-width="140" stroke-linecap="round"/>' +
      '<path d="M428 1300 L 444 1236 M512 1300 L 496 1236" stroke="' + HOODD + '" stroke-width="150" stroke-linecap="butt"/>' +
      fing + '<rect x="368" y="1000" width="204" height="236" rx="95" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="5"/>' + fing2 +
      '<rect x="380" y="1050" width="180" height="188" rx="82" fill="#f6d4b4" stroke="' + SKND + '" stroke-width="5"/>' +
      '<rect x="318" y="1080" width="110" height="46" rx="23" fill="#f6d4b4" stroke="' + SKND + '" stroke-width="5" transform="rotate(-28 373 1103)"/>' +
      '<path d="M420 1110 q10 -8 20 0 M470 1104 q10 -8 20 0 M516 1110 q10 -8 20 0" fill="none" stroke="' + SKND + '" stroke-width="4" stroke-linecap="round"/></g></g></g>';
    s += '<g id="mo_cprTm" opacity="0"><g id="mo_cprTmi"><rect x="780" y="1262" width="240" height="34" rx="10" fill="#5a3720"/>' +
      '<path d="M800 1270 L 1000 1270 L 950 770 L 850 770 Z" fill="#8a5a33" stroke="#5a3720" stroke-width="8" stroke-linejoin="round"/>' +
      '<path d="M835 1180 L 965 1180 L 935 830 L 865 830 Z" fill="#f3e3c4"/>';
    for (i = 0; i < 7; i++) s += '<path d="M' + (872 + i * 9.3) + ' 850 l0 22" stroke="#8a5a33" stroke-width="4"/>';
    s += '<g id="mo_cprTa"><path d="M900 1190 L 900 812" stroke="#4a4a4a" stroke-width="11" stroke-linecap="round"/><rect x="876" y="892" width="48" height="42" rx="7" fill="' + RED + '"/></g>' +
      '<circle cx="900" cy="1190" r="15" fill="#333"/>' +
      '<g id="mo_cprTk" opacity="0" stroke="#ffe066" stroke-width="9" stroke-linecap="round"><path d="M900 730 v-40 M860 744 l-26 -26 M940 744 l26 -26"/></g></g></g>';
    s += '<g id="mo_cprTc" opacity="0"><g id="mo_cprTci"><circle cx="540" cy="520" r="120" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="12"/>';
    for (i = 0; i < 8; i++) s += '<g id="mo_cprTd' + i + '" opacity="0">' + txt(540, 582, 170, INK, String(i + 1)) + '</g>';
    s += '</g></g>';
    s += '<g id="mo_cprTD" opacity="0"><g id="mo_cprTDi"><rect x="190" y="400" width="600" height="490" rx="24" fill="#000" opacity="0.18"/>' +
      '<rect x="180" y="390" width="600" height="490" rx="24" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M260 700 A 220 220 0 0 1 700 700" fill="none" stroke="#d8d0c0" stroke-width="46"/>' +
      '<path id="mo_cprTDb" d="M423.1 487.5 A 220 220 0 0 1 590 509.5" fill="none" stroke="' + GREEN + '" stroke-width="46"/>' +
      '<g id="mo_cprTDg" opacity="0"><path d="M423.1 487.5 A 220 220 0 0 1 590 509.5" fill="none" stroke="#a9f0b8" stroke-width="18" stroke-linecap="round"/></g>';
    for (i = 0; i <= 8; i++) { var a = Math.PI * (1 + i / 8), x1 = 480 + 252 * Math.cos(a), y1 = 700 + 252 * Math.sin(a), x2 = 480 + 270 * Math.cos(a), y2 = 700 + 270 * Math.sin(a);
      s += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>'; }
    s += '<g id="mo_cprTn"><path d="M480 700 L 292 700" stroke="' + RED + '" stroke-width="13" stroke-linecap="round"/></g><circle cx="480" cy="700" r="24" fill="' + INK + '"/>' +
      '<g id="mo_cprTL" opacity="0"><g id="mo_cprTLi">' + txt(480, 830, 66, "#2f7d45", "100–120 / MIN") + '</g></g></g></g>';
    s += '<g id="mo_cprTs" opacity="0"><rect x="40" y="1392" width="1000" height="88" rx="18" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="6"/>' +
      txt(540, 1451, 41, RED, "PRACTISE ON A TABLE, NEVER ON A PERSON") + '</g>';
    full("mo_cprT", s);
    st.cprT = { ma: 0, mt: 0, rp: 0 };
    return st.cprT;
  }
  function swingTo(S, tArr, ang) {            // rucicka metronomu dorazi do uhla ang presne v case tArr + iskra
    var dur = Math.max(0.12, tArr - S.mt), t0 = tArr - dur;
    tl.fromTo("#mo_cprTa", { rotation: S.ma, svgOrigin: "900 1190" }, { rotation: ang, svgOrigin: "900 1190", duration: dur, ease: "sine.inOut", immediateRender: false }, t0);
    tl.fromTo("#mo_cprTk", { opacity: 1 }, { opacity: 0, duration: 0.18, ease: "power1.out", immediateRender: false }, tArr);
    S.ma = ang; S.mt = tArr;
  }
  function press(S, tb, big) {                // ruky stlacia stol presne v case tb
    var k = 0.08;
    tl.fromTo("#mo_cprThi", { y: 0, scale: 1, svgOrigin: "470 1120" }, { y: 18, scale: 0.94, svgOrigin: "470 1120", duration: k, ease: "power2.in", immediateRender: false }, tb - k);
    tl.fromTo("#mo_cprThi", { y: 18, scale: 0.94, svgOrigin: "470 1120" }, { y: 0, scale: 1, svgOrigin: "470 1120", duration: 0.2, ease: "power2.out", immediateRender: false }, tb);
    tl.fromTo("#mo_cprTsh", { scale: 1, svgOrigin: "470 1225" }, { scale: 0.85, svgOrigin: "470 1225", duration: 0.1, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, tb - k);
    var r = "#mo_cprTr" + (S.rp++ % 8);
    tl.fromTo(r, { opacity: 0.95, scale: 0.4, svgOrigin: "470 1205" }, { opacity: 0, scale: big ? 1.7 : 1.4, svgOrigin: "470 1205", duration: 0.5, ease: "power1.out", immediateRender: false }, tb);
    tl.fromTo("#mo_cprTt", { y: 4 }, { y: 0, duration: 0.14, ease: "power2.out", immediateRender: false }, tb);
  }
  M.cprtab = function (t, mode, t1, o) {
    o = o || {}; var S = tabBuild(), end = (t1 || t + 3), i, b;
    if (!mode) {
      ["cprmv", "cprby", "cprph", "step", "look"].forEach(function (k) { R.clean(k, t + 0.36, 0); });
      PF.S("#mo_cprT", { opacity: 1 }, t);
      tl.fromTo("#mo_cprT", { x: 1080 }, { x: 0, duration: 0.36, ease: "power3.out", immediateRender: false }, t);
      tl.fromTo("#mo_cprT", { scale: 1.25 }, { scale: 1, duration: 0.7, ease: "power2.out", immediateRender: false }, t);
      PF.O("#mo_cprSign", 1, 0, t + 0.37, 0.01);
      R.dirty("cprsign", function (tt, d) { PF.O("#mo_cprSign", 0, 1, tt + (d ? 0.25 : 0), 0.01); });
      PF.O("#mo_cprTs", 0, 1, t + 0.45, 0.1); popSvg("#mo_cprTs", t + 0.45, "540 1436", 0.5);
      tl.fromTo("#mo_cprTcl", { x: -20 }, { x: 40, duration: Math.min(3.5, end - t), ease: "none", immediateRender: false }, t);
      R.dirty("cprtab", function (tt, d) { PF.O("#mo_cprT", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "hands") {
      PF.O("#mo_cprTh", 0, 1, t, 0.05);
      tl.fromTo("#mo_cprThd", { y: -460, scale: 1.25, svgOrigin: "470 1120" }, { y: 0, scale: 1, svgOrigin: "470 1120", duration: 0.26, ease: "power3.in", immediateRender: false }, t);
      S.rp = 0; press(S, t + 0.3, true); shake(t + 0.26, 0.2, 6);
      return null;
    }
    if (mode === "tap") { press(S, t + 0.08, true); if (o.jolt) M.cprtab(t, "jolt", t1, {}); return null; }
    if (mode === "jolt") { tl.fromTo("#mo_cprT", { scale: 1 }, { scale: +o.s || 1.08, duration: 0.08, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t); return null; }
    if (mode === "metro") {
      PF.O("#mo_cprTm", 0, 1, t, 0.05); popSvg("#mo_cprTmi", t, "900 1280", 0.3);
      S.ma = 0; S.mt = t + 0.1;
      b = beats(t + 0.3, end - 0.08);
      b.forEach(function (tb, k) { swingTo(S, tb, k % 2 ? 24 : -24); press(S, tb); });
      return null;
    }
    if (mode === "count") {
      var key = o.key || "b3", ws = ["one", "two", "three", "four", "five", "six", "seven", "eight"], ts = [];
      ws.forEach(function (w, k) { var x = (PF.VO.total > 0) ? PF.at(key, w) : t + k * 0.4; if (!(x > (k ? ts[k - 1] + 0.12 : t - 0.3))) x = k ? ts[k - 1] + 0.38 : t; ts.push(x); });
      PF.O("#mo_cprTc", 0, 1, ts[0] - 0.12, 0.08); popSvg("#mo_cprTci", ts[0] - 0.12, "540 520", 0.4);
      ts.forEach(function (tk, k) {
        PF.O("#mo_cprTd" + k, 0, 1, tk, 0.01); slam("#mo_cprTd" + k, tk, "540 520");
        if (k < 7) PF.O("#mo_cprTd" + k, 1, 0, ts[k + 1], 0.01);
        swingTo(S, tk, S.ma > 0 ? -24 : 24); press(S, tk, true);
      });
      S.last = ts[7];
      return null;
    }
    if (mode === "tempo") {
      PF.O("#mo_cprTc", 1, 0, t + 0.05, 0.2);
      b = beats(Math.max(t + 0.12, (S.mt || t) + BP), end - 0.1);
      b.forEach(function (tb) { swingTo(S, tb, S.ma > 0 ? -24 : 24); press(S, tb); });
      return null;
    }
    if (mode === "dial") {
      PF.O("#mo_cprTD", 0, 1, t, 0.06); popSvg("#mo_cprTDi", t, "480 640", 0.4);
      tl.fromTo("#mo_cprTn", { rotation: 0, svgOrigin: "480 700" }, { rotation: 30, svgOrigin: "480 700", duration: 0.5, ease: "power2.out", immediateRender: false }, t + 0.2);
      tl.fromTo("#mo_cprTn", { rotation: 30, svgOrigin: "480 700" }, { rotation: 22, svgOrigin: "480 700", duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t + 0.7);
      S.nd = 30;
      return null;
    }
    if (mode === "lo") {
      tl.fromTo("#mo_cprTn", { rotation: S.nd || 30, svgOrigin: "480 700" }, { rotation: 76, svgOrigin: "480 700", duration: 0.35, ease: "power2.out", immediateRender: false }, t);
      S.nd = 76;
      return null;
    }
    if (mode === "hi") {
      tl.fromTo("#mo_cprTn", { rotation: S.nd || 76, svgOrigin: "480 700" }, { rotation: 104, svgOrigin: "480 700", duration: 0.22, ease: "power2.out", immediateRender: false }, t);
      tl.fromTo("#mo_cprTn", { rotation: 104, svgOrigin: "480 700" }, { rotation: 97.5, svgOrigin: "480 700", duration: 0.3, ease: "back.out(3)", immediateRender: false }, t + 0.22);
      S.nd = 97.5;
      PF.O("#mo_cprTL", 0, 1, t + 0.1, 0.04); slam("#mo_cprTLi", t + 0.1, "480 808");
      PF.punch(t + 0.26, 1.03);
      return null;
    }
    if (mode === "min") {
      var ng = Math.max(1, Math.floor(Math.min(1.5, end - t - 0.1) / 0.36));
      tl.fromTo("#mo_cprTDg", { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: 2 * ng - 1, immediateRender: false }, t);
      pulse("#mo_cprTLi", t, 1, 0.36, "480 808", 1.1);
      return null;
    }
    return null;
  };

  // ================= HRUDNIK (bocny pohlad, celoplosne)
  var CX = 690, CB = 1335;                    // stred hrudnika, chrbat na zemi
  function chBuild() {
    if (st.cprC) return st.cprC;
    var s = "", i;
    s += '<defs>' + tiles("mo_cprTile2") + '</defs>';
    s += '<rect x="0" y="0" width="1080" height="800" fill="url(#mo_cprTile2)"/><rect x="0" y="0" width="1080" height="300" fill="#3c4250"/>' +
      '<rect x="40" y="262" width="220" height="22" rx="10" fill="#fff6d0"/><rect x="420" y="262" width="220" height="22" rx="10" fill="#fff6d0"/><rect x="800" y="262" width="220" height="22" rx="10" fill="#fff6d0"/>' +
      '<rect x="0" y="350" width="1080" height="34" fill="#2a6fb0"/>';
    s += '<rect x="0" y="790" width="1080" height="1130" fill="#c4beb2"/><rect x="0" y="790" width="1080" height="20" fill="#b9ae98"/>';
    [-300, 0, 300, 600, 900, 1200].forEach(function (x0) { s += '<path d="M' + x0 + ' 810 L ' + (x0 + (x0 - 540) * 1.2) + ' 1920" stroke="#ada698" stroke-width="5"/>'; });
    [960, 1160, 1460].forEach(function (y) { s += '<path d="M0 ' + y + ' H1080" stroke="#ada698" stroke-width="5"/>'; });
    // zachranca (za telom): trup + hlava
    s += '<g id="mo_cprCrB"><g id="mo_cprCrBi">' +
      '<path d="M556 870 Q ' + CX + ' 800 824 870 L 846 1300 L 534 1300 Z" fill="' + HOOD + '" stroke="' + HOODD + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M610 836 Q ' + CX + ' 880 770 836" fill="none" stroke="' + HOODD + '" stroke-width="16" stroke-linecap="round"/>' +
      '<rect x="664" y="770" width="52" height="56" fill="' + SKND + '"/>' +
      '<circle cx="586" cy="700" r="20" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="4"/><circle cx="794" cy="700" r="20" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="4"/>' +
      '<circle cx="' + CX + '" cy="690" r="106" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="5"/>' +
      '<path d="M584 690 Q 578 588 ' + CX + ' 580 Q 802 588 796 690 Q 780 630 ' + CX + ' 626 Q 610 628 584 690 Z" fill="' + HAIR + '"/>' +
      '<g fill="#dff1fb" fill-opacity="0.3" stroke="' + INK + '" stroke-width="6"><circle cx="650" cy="706" r="28"/><circle cx="730" cy="706" r="28"/></g>' +
      '<path d="M678 704 L 702 704" stroke="' + INK + '" stroke-width="6"/>' +
      '<circle cx="652" cy="712" r="9" fill="' + INK + '"/><circle cx="728" cy="712" r="9" fill="' + INK + '"/>' +
      '<path d="M624 664 L 668 670 M712 670 L 756 664" stroke="' + HAIR + '" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M664 758 Q ' + CX + ' 750 716 758" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/></g></g>';
    // lezaci (bocny pohlad, na chrbte, hlava vlavo)
    s += '<g id="mo_cprCp"><ellipse cx="650" cy="' + (CB + 6) + '" rx="470" ry="22" fill="#000" opacity="0.16"/>' +
      '<path d="M960 ' + CB + ' L 960 1222 L 1120 1236 L 1120 ' + CB + ' Z" fill="' + PANTS + '"/>' +
      '<rect x="300" y="1228" width="60" height="70" fill="' + MSKD + '"/>' +
      '<g id="mo_cprCc"><path d="M320 ' + CB + ' L 320 1226 Q 340 1192 420 1182 Q 560 1150 ' + CX + ' 1150 Q 800 1152 880 1178 Q 950 1198 990 1214 L 990 ' + CB + ' Z" fill="' + COAT + '" stroke="' + COATD + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M400 1250 Q 520 1290 660 1292" fill="none" stroke="' + COATD + '" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M335 1205 Q 360 1186 392 1184" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/></g>' +
      '<circle cx="250" cy="1242" r="88" fill="' + MSK + '" stroke="' + MSKD + '" stroke-width="5"/>' +
      '<path d="M170 1270 Q 166 1180 230 1160 Q 196 1210 214 1300 Q 190 1300 170 1270 Z" fill="' + GREY + '"/>' +
      '<circle cx="222" cy="1258" r="16" fill="' + MSK + '" stroke="' + MSKD + '" stroke-width="4"/>' +
      '<path d="M262 1156 q22 -4 26 14" fill="none" stroke="' + MSKD + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M268 1200 q10 12 24 6" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M300 1186 Q 318 1214 304 1240 Q 290 1214 300 1186 Z" fill="#8d8d8d"/></g>';
    // ziara, vlny tlaku, ruky zachrancu (pred telom)
    s += '<g id="mo_cprCgl" opacity="0"><g id="mo_cprCgli"><ellipse cx="' + CX + '" cy="1130" rx="150" ry="80" fill="#ffe066" opacity="0.8"/></g></g>';
    s += '<g fill="none" stroke="#ffffff" stroke-width="7">';
    for (i = 0; i < 8; i++) s += '<ellipse id="mo_cprCq' + i + '" cx="' + CX + '" cy="1160" rx="150" ry="34" opacity="0"/>';
    s += '</g>';
    s += '<g id="mo_cprCrF"><g id="mo_cprCrFi">' +
      '<path d="M590 880 L 664 1110 M790 880 L 716 1110" stroke="' + HOOD + '" stroke-width="76" stroke-linecap="round"/>' +
      '<path d="M652 1074 L 664 1112 M728 1074 L 716 1112" stroke="' + HOODD + '" stroke-width="80"/>' +
      '<ellipse cx="' + CX + '" cy="1134" rx="74" ry="26" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="5"/>' +
      '<ellipse cx="' + CX + '" cy="1120" rx="64" ry="24" fill="#f6d4b4" stroke="' + SKND + '" stroke-width="5"/>' +
      '<path d="M650 1118 q8 -6 16 0 M684 1114 q8 -6 16 0 M716 1118 q8 -6 16 0" fill="none" stroke="' + SKND + '" stroke-width="4" stroke-linecap="round"/></g></g>';
    s += '<g id="mo_cprCg" opacity="0"><g id="mo_cprCgR"><circle cx="' + CX + '" cy="1150" r="104" fill="none" stroke="' + RED + '" stroke-width="10" stroke-dasharray="26 16"/></g></g>';
    s += '<g id="mo_cprCgL" opacity="0"><g id="mo_cprCgLi"><rect x="440" y="1386" width="500" height="80" rx="16" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="6"/>' + txt(CX, 1442, 46, RED, "CENTER OF CHEST") + '</g></g>';
    s += '<g id="mo_cprCt" opacity="0"><g id="mo_cprCti"><rect x="250" y="400" width="580" height="84" rx="16" fill="' + RED + '"/>' + txt(540, 458, 46, "#ffffff", "REAL EMERGENCY ONLY") + '</g></g>';
    s += '<g id="mo_cprCh" opacity="0"><g id="mo_cprChi"><rect x="260" y="400" width="560" height="84" rx="16" fill="' + GREEN + '"/>' + txt(540, 458, 50, "#ffffff", "HANDS-ONLY CPR") + '</g></g>';
    s += '<g id="mo_cprCk" opacity="0"><g id="mo_cprCki"><rect x="826" y="520" width="226" height="124" rx="18" fill="' + PAPER + '" stroke="' + GREEN + '" stroke-width="6"/>' +
      txt(939, 576, 50, "#2f7d45", "100–120") + txt(939, 624, 34, "#2f7d45", "/ MIN") + '</g></g>';
    full("mo_cprC", s);
    PF.S("#mo_cprCrB,#mo_cprCrF", { y: -46 }, 0);
    st.cprC = { rp: 0, bt: [] };
    return st.cprC;
  }
  function compress(S, tb) {                  // jedno stlacenie hrudnika presne v case tb
    var k = 0.12, o1 = CX + " " + CB;
    tl.fromTo("#mo_cprCc", { scaleY: 1, svgOrigin: o1 }, { scaleY: 0.86, svgOrigin: o1, duration: k, ease: "power2.in", immediateRender: false }, tb - k);
    tl.fromTo("#mo_cprCc", { scaleY: 0.86, svgOrigin: o1 }, { scaleY: 1, svgOrigin: o1, duration: 0.22, ease: "power2.out", immediateRender: false }, tb);
    tl.fromTo("#mo_cprCrBi,#mo_cprCrFi", { y: 0 }, { y: 26, duration: k, ease: "power2.in", immediateRender: false }, tb - k);
    tl.fromTo("#mo_cprCrBi,#mo_cprCrFi", { y: 26 }, { y: 0, duration: 0.22, ease: "power2.out", immediateRender: false }, tb);
    var r = "#mo_cprCq" + (S.rp++ % 8);
    tl.fromTo(r, { opacity: 0.95, scale: 0.5, svgOrigin: CX + " 1160" }, { opacity: 0, scale: 1.7, svgOrigin: CX + " 1160", duration: 0.45, ease: "power1.out", immediateRender: false }, tb);
  }
  function inBuild() {
    if (st.cprI) return st.cprI;
    var s = '<defs><clipPath id="mo_cprIcp"><circle cx="235" cy="235" r="222"/></clipPath></defs><g clip-path="url(#mo_cprIcp)">' +
      '<rect x="0" y="0" width="470" height="470" fill="#fdf2e4"/>' +
      '<g id="mo_cprIc"><rect x="-10" y="255" width="490" height="230" fill="#e9a07f"/><rect x="-10" y="255" width="490" height="24" fill="' + MSK + '"/>' +
      '<rect x="40" y="304" width="390" height="26" rx="13" fill="#fff6ea" stroke="#d9b9a0" stroke-width="4"/><rect x="60" y="346" width="350" height="22" rx="11" fill="#fff6ea" stroke="#d9b9a0" stroke-width="4"/></g>' +
      '<path d="M60 255 H 440" stroke="#8a8f99" stroke-width="5" stroke-dasharray="14 10"/>' +
      '<g id="mo_cprIdl" opacity="0"><path d="M60 330 H 440" stroke="' + RED + '" stroke-width="6" stroke-dasharray="14 10"/></g>' +
      '<rect x="112" y="232" width="36" height="150" fill="#f2c230" stroke="' + INK + '" stroke-width="3"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return '<path d="M112 ' + (240 + k * 18) + ' h' + (k % 2 ? 12 : 22) + '" stroke="' + INK + '" stroke-width="3"/>'; }).join("") +
      '<g id="mo_cprIh"><rect x="232" y="-20" width="120" height="176" fill="' + HOOD + '"/><rect x="226" y="120" width="132" height="40" fill="' + HOODD + '"/>' +
      '<rect x="196" y="150" width="192" height="58" rx="28" fill="' + SKN + '" stroke="' + SKND + '" stroke-width="5"/>' +
      '<rect x="206" y="196" width="172" height="58" rx="26" fill="#f6d4b4" stroke="' + SKND + '" stroke-width="5"/></g>' +
      '<g id="mo_cprIa" opacity="0"><path d="M170 262 L 170 318" stroke="' + RED + '" stroke-width="9" stroke-linecap="round"/><path d="M156 306 L 170 326 L 184 306 Z" fill="' + RED + '"/></g>' +
      '<g id="mo_cprIl" opacity="0"><g id="mo_cprIli">' + txt(118, 132, 30, INK, "AT LEAST") + txt(118, 206, 72, RED, "2 IN") + '</g></g>' +
      '<g id="mo_cprIu" opacity="0"><g id="mo_cprIui"><path d="M418 330 L 418 236" stroke="' + GREEN + '" stroke-width="12" stroke-linecap="round"/><path d="M398 250 L 418 220 L 438 250 Z" fill="' + GREEN + '"/>' +
      txt(235, 428, 44, "#1f5f33", "BACK UP") + '</g></g></g>' +
      '<circle cx="235" cy="235" r="222" fill="none" stroke="' + INK + '" stroke-width="20" opacity="0.35"/><circle cx="235" cy="235" r="222" fill="none" stroke="' + PAPER + '" stroke-width="12"/>';
    UI().insertAdjacentHTML("beforeend", '<div id="mo_cprI" style="position:absolute;left:36px;top:388px;width:470px;height:470px;opacity:0">' +
      '<svg viewBox="0 0 470 470" style="position:absolute;left:0;top:0;width:470px;height:470px"><g id="mo_cprIin">' + s + '</g></svg></div>');
    st.cprI = {};
    return st.cprI;
  }
  function inPress(tb) {
    var k = 0.12;
    tl.fromTo("#mo_cprIc", { scaleY: 1, svgOrigin: "235 485" }, { scaleY: 0.66, svgOrigin: "235 485", duration: k, ease: "power2.in", immediateRender: false }, tb - k);
    tl.fromTo("#mo_cprIc", { scaleY: 0.66, svgOrigin: "235 485" }, { scaleY: 1, svgOrigin: "235 485", duration: 0.22, ease: "power2.out", immediateRender: false }, tb);
    tl.fromTo("#mo_cprIh", { y: 0 }, { y: 78, duration: k, ease: "power2.in", immediateRender: false }, tb - k);
    tl.fromTo("#mo_cprIh", { y: 78 }, { y: 0, duration: 0.22, ease: "power2.out", immediateRender: false }, tb);
  }
  M.cprch = function (t, mode, t1, o) {
    o = o || {}; var S = chBuild(), end = (t1 || t + 3), i, n;
    if (!mode) {
      ["cprtab"].forEach(function (k) { R.clean(k, t + 0.4, 0); });
      PF.S("#mo_cprC", { opacity: 1 }, t);
      tl.fromTo("#mo_cprC", { x: -1080 }, { x: 0, duration: 0.36, ease: "power3.out", immediateRender: false }, t);
      tl.fromTo("#mo_cprCrB,#mo_cprCrF", { y: -46 }, { y: -60, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t + 0.4);
      R.dirty("cprch", function (tt, d) { PF.O("#mo_cprC", 1, 0, tt, d ? 0.2 : 0.01); PF.S("#mo_cprCrB,#mo_cprCrF", { y: -46 }, tt + (d ? 0.22 : 0.02)); });
      return null;
    }
    if (mode === "tag") {
      PF.O("#mo_cprCt", 0, 1, t, 0.04); slam("#mo_cprCti", t, "540 442");
      PF.punch(t + 0.16, 1.03); shake(t + 0.16, 0.2, 6);
      R.dirty("cprtag", function (tt, d) { PF.O("#mo_cprCt", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "press" || mode === "push") {
      if (o.clean) String(o.clean).split(",").forEach(function (k) { R.clean(k.trim(), t, 0.2); });
      var t0 = t + 0.1;
      if (mode === "press") { tl.fromTo("#mo_cprCrB,#mo_cprCrF", { y: -46 }, { y: 0, duration: 0.12, ease: "power2.in", immediateRender: false }, t); t0 = t + 0.12 + BP * 0.6; }
      S.bt = beats(t0, end - 0.1);
      S.bt.forEach(function (tb) { compress(S, tb); });
      return null;
    }
    if (mode === "chip") {
      PF.O("#mo_cprCk", 0, 1, t, 0.05); popSvg("#mo_cprCki", t, "939 582", 0.3);
      return null;
    }
    if (mode === "target") {
      PF.O("#mo_cprCg", 0, 1, t, 0.06); popSvg("#mo_cprCgR", t, CX + " 1150", 2.0);
      tl.fromTo("#mo_cprCgR", { rotation: 0, svgOrigin: CX + " 1150" }, { rotation: 90, svgOrigin: CX + " 1150", duration: Math.min(2.5, end - t), ease: "none", immediateRender: false }, t + 0.3);
      PF.O("#mo_cprCgL", 0, 1, t + 0.1, 0.06); popSvg("#mo_cprCgLi", t + 0.1, CX + " 1426", 0.4);
      R.dirty("cprtgt", function (tt, d) { PF.O("#mo_cprCg", 1, 0, tt, d ? 0.15 : 0.01); PF.O("#mo_cprCgL", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "inset") {
      inBuild();
      PF.O("#mo_cprI", 0, 1, t, 0.06);
      tl.fromTo("#mo_cprI", { scale: 0.3, rotation: -10 }, { scale: 1, rotation: 0, duration: 0.36, ease: "back.out(1.7)", immediateRender: false }, t);
      PF.O("#mo_cprIl", 0, 1, t + 0.2, 0.06);
      (S.bt || []).forEach(function (tb) { if (tb > t + 0.3) inPress(tb); });
      R.dirty("cprin", function (tt, d) { PF.O("#mo_cprI", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "deep") {
      PF.O("#mo_cprIdl", 0, 1, t, 0.06); PF.O("#mo_cprIa", 0, 1, t, 0.06);
      slam("#mo_cprIli", t, "118 180"); PF.punch(t + 0.16, 1.03);
      return null;
    }
    if (mode === "back") {
      PF.O("#mo_cprIu", 0, 1, t, 0.06);
      tl.fromTo("#mo_cprIui", { y: 60 }, { y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: false }, t);
      PF.O("#mo_cprIa", 1, 0.25, t, 0.2);
      return null;
    }
    if (mode === "lips") {
      if (!document.getElementById("mo_cprL")) {
        var lp = '<path d="M90 160 Q 150 92 215 128 Q 280 92 340 160 Q 215 176 90 160 Z" fill="#d9485b" stroke="#a8303f" stroke-width="6" stroke-linejoin="round"/>' +
          '<path d="M90 162 Q 215 178 340 162 Q 300 250 215 252 Q 130 250 90 162 Z" fill="#e8667a" stroke="#a8303f" stroke-width="6" stroke-linejoin="round"/>' +
          '<path d="M140 200 Q 215 218 290 200" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.6"/>' +
          '<g id="mo_cprLx" opacity="0"><g id="mo_cprLxi"><path d="M100 60 L 330 290 M330 60 L 100 290" stroke="' + RED + '" stroke-width="30" stroke-linecap="round"/></g></g>' +
          txt(215, 336, 44, INK, "NOT NEEDED");
        UI().insertAdjacentHTML("beforeend", '<div id="mo_cprL" style="position:absolute;left:46px;top:396px;width:430px;height:370px;opacity:0">' +
          '<div id="mo_cprLIn" style="position:absolute;left:0;top:0;width:430px;height:370px;background:' + PAPER + ';border-radius:18px;box-shadow:8px 10px 0 rgba(0,0,0,0.22)">' +
          '<svg viewBox="0 0 430 370" style="position:absolute;left:0;top:0;width:430px;height:370px">' + lp + '</svg></div></div>');
      }
      PF.O("#mo_cprL", 0, 1, t, 0.06); popIn("#mo_cprLIn", t, -8, -2);
      R.dirty("cprlip", function (tt, d) { PF.O("#mo_cprL", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "x") {
      PF.O("#mo_cprLx", 0, 1, t, 0.03); slam("#mo_cprLxi", t, "215 175");
      PF.punch(t + 0.16, 1.035); shake(t + 0.16, 0.22, 8);
      return null;
    }
    if (mode === "lipsoff") {
      tl.fromTo("#mo_cprL", { x: 0, rotation: 0 }, { x: -620, rotation: -14, duration: 0.4, ease: "power2.in", immediateRender: false }, t);
      R.clean("cprlip", t + 0.4, 0);
      PF.S("#mo_cprL", { x: 0, rotation: 0 }, t + 0.45);
      return null;
    }
    if (mode === "glow") {
      PF.O("#mo_cprCgl", 0, 1, t, 0.12);
      n = Math.max(1, Math.floor(Math.min(1.8, end - t - 0.1) / BP));
      pulse("#mo_cprCgli", t, n, BP, CX + " 1130", 1.18);
      PF.O("#mo_cprCh", 0, 1, t + 0.05, 0.04); slam("#mo_cprChi", t + 0.05, "540 442");
      R.dirty("cprglow", function (tt, d) { PF.O("#mo_cprCgl", 1, 0, tt, d ? 0.15 : 0.01); PF.O("#mo_cprCh", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    return null;
  };

  // ================= SANCA PREZITIA
  function svBuild() {
    if (st.cprS) return st.cprS;
    var s = '<rect x="0" y="0" width="1080" height="1920" fill="#141826" opacity="0.6"/>' +
      '<g id="mo_cprSi"><rect x="82" y="402" width="940" height="950" rx="28" fill="#000" opacity="0.25"/>' +
      '<rect x="70" y="390" width="940" height="950" rx="28" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/>' +
      txt(540, 482, 58, INK, "CHANCE OF SURVIVAL") +
      '<g id="mo_cprSn" opacity="0"><g id="mo_cprSni"><rect x="290" y="520" width="500" height="80" rx="16" fill="' + GREEN + '"/>' + txt(540, 576, 44, "#ffffff", "START RIGHT AWAY") + '</g></g>' +
      '<g id="mo_cprSh"><path d="M280 870 C 160 790 180 690 250 690 C 268 690 278 700 280 714 C 282 700 292 690 310 690 C 380 690 400 790 280 870 Z" fill="' + RED + '" stroke="#a8303f" stroke-width="6" transform="translate(-140 -350) scale(1.5)"/></g>' +
      '<path d="M140 1182 H 940" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<g id="mo_cprSb0"><rect x="200" y="1060" width="160" height="120" rx="10" fill="#9aa3ad"/></g>' +
      '<g id="mo_cprSb1"><rect x="460" y="940" width="160" height="240" rx="10" fill="' + GREEN + '"/></g>' +
      '<g id="mo_cprSb2"><rect x="720" y="820" width="160" height="360" rx="10" fill="' + GREEN + '"/></g>' +
      '<g id="mo_cprSv1" opacity="0">' + txt(540, 918, 84, "#2f7d45", "x2") + '</g>' +
      '<g id="mo_cprSv2" opacity="0">' + txt(800, 798, 84, "#2f7d45", "x3") + '</g>' +
      txt(280, 1246, 38, "#7a828c", "WAITING") + '<g id="mo_cprSl" opacity="0">' + txt(670, 1246, 38, "#2f7d45", "CPR RIGHT AWAY") + '</g>' +
      '<g id="mo_cprSk" opacity="0" stroke="#f2b632" stroke-width="9" stroke-linecap="round"><path d="M800 700 v-50 M740 718 l-30 -30 M860 718 l30 -30 M712 770 h-40 M888 770 h40"/></g></g>';
    full("mo_cprS", s);
    PF.S("#mo_cprSb0,#mo_cprSb1,#mo_cprSb2", { scaleY: 0, svgOrigin: "540 1180" }, 0);
    st.cprS = {};
    return st.cprS;
  }
  function grow(sel, t) { tl.fromTo(sel, { scaleY: 0, svgOrigin: "540 1180" }, { scaleY: 1, svgOrigin: "540 1180", duration: 0.4, ease: "back.out(1.6)", immediateRender: false }, t); }
  M.cprsv = function (t, mode, t1, o) {
    o = o || {}; svBuild(); var end = (t1 || t + 3), n;
    if (!mode) {
      PF.O("#mo_cprS", 0, 1, t, 0.12);
      R.clean("cprglow", t + 0.12, 0); R.clean("cprch", t + 0.12, 0);
      tl.fromTo("#mo_cprSi", { y: 900 }, { y: 0, duration: 0.4, ease: "back.out(1.2)", immediateRender: false }, t);
      grow("#mo_cprSb0", t + 0.35);
      n = Math.max(1, Math.floor(Math.min(3.6, end - t - 0.2) / 0.6));
      pulse("#mo_cprSh", t + 0.4, n, 0.6, "280 800", 1.1);
      R.dirty("cprsv", function (tt, d) { PF.O("#mo_cprS", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "now") { PF.O("#mo_cprSn", 0, 1, t, 0.04); slam("#mo_cprSni", t, "540 560"); PF.punch(t + 0.16, 1.03); return null; }
    if (mode === "x2") {
      grow("#mo_cprSb1", t); PF.O("#mo_cprSl", 0, 1, t, 0.1);
      PF.O("#mo_cprSv1", 0, 1, t + 0.25, 0.04); slam("#mo_cprSv1", t + 0.25, "540 890");
      return null;
    }
    if (mode === "x3") {
      grow("#mo_cprSb2", t);
      PF.O("#mo_cprSv2", 0, 1, t + 0.25, 0.04); slam("#mo_cprSv2", t + 0.25, "800 770");
      tl.fromTo("#mo_cprSk", { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "power1.out", immediateRender: false }, t + 0.4);
      tl.fromTo("#mo_cprSk", { scale: 0.6, svgOrigin: "800 760" }, { scale: 1.3, svgOrigin: "800 760", duration: 0.5, ease: "power2.out", immediateRender: false }, t + 0.4);
      PF.punch(t + 0.42, 1.04);
      return null;
    }
    if (mode === "glow") {
      tl.fromTo("#mo_cprSi", { scale: 1, svgOrigin: "540 860" }, { scale: 1.03, svgOrigin: "540 860", duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t);
      return null;
    }
    return null;
  };
})();
