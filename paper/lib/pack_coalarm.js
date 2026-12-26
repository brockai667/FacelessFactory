// pack_coalarm.js - momenty pre video 063 Carbon Monoxide Alarm (nocna chodba domu, hlasic CO; dvor so snehom, hasici; prierez domu)
// Vsetky id zacinaju mo_cma.
// cmhall  ""      = nocna chodba od snimku 0 (dvere vlavo, hlasic CO nad nimi s blikajucou LED, okno so snezenim, kotol s plamienkom); bez dirty
//         "blare" = kruhy z hlasica + cerveny zablesk steny + otras; "jolt" = hrdina sa strhne (rucky von, sok)
//         "door"  = zelene oramovanie dveri + sipka, hrdina sa pozrie dolava; "leak" = kuzel svetla na kotol + "?" (oboje samo zmizne)
//         "test"  = zelene kruhy okolo hlasica + fajka (samo zmizne pred koncom)
// cmopen  ""      = karty A/B pri hrdinovi od snimku 0 + naraz nadpisu; "A"/"B" = karta pulzne, hrdina sa pozrie
// cmtease arg = s; druhy hak: cervene X skace medzi hornymi kartami A/B
// cmhero  "torch" = baterka v pravej ruke, kuzel svetla, hrdina sa sebavedomo natoci ku kotlu (dirty "cmtorch", "face")
// cmhaze  ""      = sivy opar sa vplazi pred hrdinu; "head" = opar krúzi okolo hlavy, oci ospalé, hlava sa kyva; "tri" = varovny trojuholnik blika (dirty "cmhaze", "face")
// cmsense "see" / "smell" / "taste" = karta dole s okom, nosom, jazykom; kazdy dostane cervene preskrtnutie (dirty "cmsense")
// cmflu   ""      = karta vlavo LIKE THE FLU (hlava s bolestou, vreckovky); "fever" = karta vpravo, teplomer ostane dole, NO FEVER + fajka (dirty "cmflu")
// cmout   ""      = dvor v noci so snehom sa vsunie sprava (dom s otvorenymi dverami, dieta s psom) (dirty "cmout")
//         "phone" = karta vpravo, telefon, 911 sa vyťuká, vlny hovoru (dirty "cmphone")
// cmno    "door"  = hrdina sa natiahne k dveram, X na dverach + DON'T GO BACK IN; "pets" = karta dole: macka, laptop, taska, kazde X;
//         "wait"  = karta dole: presypacie hodiny s X + DON'T WAIT FOR SYMPTOMS (dirty "cmno")
// cmsafe  ""      = hasicske auto pricesi sprava, majak blika cerveno-modro; "ok" = zelena tabulka SAFE na dverach (dirty "cmsafe")
// cmhouse ""      = velka karta: prierez domu, spiaci v spalniach; "haze" = opar stupa z kotla; "alarms" = hlasice cvaknu na stenu pred spalnami
//         a na prizemie; "ok" = zelene kruhy + popis OUTSIDE SLEEPING AREAS (dirty "cmhouse")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake;
  var INK = "#2b2320", RED = "#d9483b", GREEN = "#3fa35b", PAPER = "#fbf5ea", BLUE = "#3f7fbf", HAZE = "#c3c9d6";
  function TOT() { return PF.VO.total || 30; }
  function yoyoA(sel, a, b, per) {
    if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, { attr: { transform: a } }, { attr: { transform: b }, duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, 0);
  }
  function yoyoO(sel, a, b, per) {
    if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, { opacity: a }, { opacity: b, duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, 0);
  }
  function loopU(sel, f, u0, per) {
    var T = PF.VO.total; tl.set(sel, f(u0), 0);
    if (!(T > 0)) return;
    var P = PF.loopPeriod(per), k = Math.max(0, Math.round(T / P) - 1), a = P * (1 - u0);
    var v = function (o) { o.ease = "none"; o.immediateRender = false; return o; };
    tl.fromTo(sel, f(u0), v(Object.assign(f(1), { duration: Math.max(0.01, a) })), 0);
    if (k > 0) tl.fromTo(sel, f(0), v(Object.assign(f(1), { duration: P, repeat: k - 1 })), a);
    tl.fromTo(sel, f(0), v(Object.assign(f(u0), { duration: Math.max(0.01, P * u0) })), a + k * P);
  }
  function popIn(sel, t, r0, r1) { tl.fromTo(sel, { scale: 0.4, rotation: r0 || -8 }, { scale: 1, rotation: r1 === undefined ? -2 : r1, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t); }
  function slam(sel, t, org) { PF.O(sel, 0, 1, t, 0.04); tl.fromTo(sel, { scale: 2.4, svgOrigin: org }, { scale: 1, svgOrigin: org, duration: 0.15, ease: "power3.in", immediateRender: false }, t); }
  function faceSet(t, name) { R.setFace(t, name); R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function txt(x, y, s, size, col, extra) { return '<text x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + size + 'px;text-anchor:middle;fill:' + col + (extra || "") + '">' + s + '</text>'; }
  function tag(x, y, w, s, col, id, size) {
    return '<g id="' + id + '" opacity="0"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="80" rx="14" fill="' + PAPER + '" stroke="' + col + '" stroke-width="7"/>' +
      txt(x + w / 2, y + 57, s, size || 46, col) + '</g>';
  }
  function xmark(cx, cy, s) {
    var d = "M" + (cx - s) + " " + (cy - s) + " L" + (cx + s) + " " + (cy + s) + " M" + (cx + s) + " " + (cy - s) + " L" + (cx - s) + " " + (cy + s);
    return '<path d="' + d + '" stroke="' + PAPER + '" stroke-width="' + (s * 0.62).toFixed(0) + '" stroke-linecap="round"/><path d="' + d + '" stroke="' + RED + '" stroke-width="' + (s * 0.36).toFixed(0) + '" stroke-linecap="round"/>';
  }
  function tick(cx, cy, s, col) {
    var d = "M" + (cx - s) + " " + cy + " L" + (cx - s * 0.3) + " " + (cy + s * 0.7) + " L" + (cx + s) + " " + (cy - s * 0.8);
    return '<path d="' + d + '" fill="none" stroke="' + PAPER + '" stroke-width="' + (s * 0.6).toFixed(0) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + (col || GREEN) + '" stroke-width="' + (s * 0.34).toFixed(0) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function alarmIcon(s) {   // maly hlasic CO (stred 0,0)
    return '<rect x="' + (-46 * s) + '" y="' + (-34 * s) + '" width="' + (92 * s) + '" height="' + (68 * s) + '" rx="' + (14 * s) + '" fill="#f4f1ea" stroke="#8d877d" stroke-width="' + (5 * s) + '"/>' +
      '<path d="M' + (-28 * s) + ' ' + (-8 * s) + ' h' + (40 * s) + ' M' + (-28 * s) + ' ' + (6 * s) + ' h' + (40 * s) + ' M' + (-28 * s) + ' ' + (20 * s) + ' h' + (40 * s) + '" stroke="#b9b2a6" stroke-width="' + (5 * s) + '" stroke-linecap="round"/>' +
      '<circle cx="' + (30 * s) + '" cy="' + (-16 * s) + '" r="' + (8 * s) + '" fill="' + RED + '"/>';
  }

  // ================= NOCNA CHODBA (pozadie od snimku 0)
  var AL = [175, 610];          // hlasic na stene
  var BO = [915, 1090];         // kotol (stred)
  function buildHall() {
    if (st.cmh) return st.cmh;
    var Hh = C().hero, p = Hh.p, m = "", i, rr = PF.rnd(6301);
    UI();
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_cmaWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3560"/><stop offset="1" stop-color="#3a4777"/></linearGradient>' +
      '<linearGradient id="mo_cmaFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3e2c"/><stop offset="1" stop-color="#3a281c"/></linearGradient>' +
      '<linearGradient id="mo_cmaNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1636"/><stop offset="1" stop-color="#2c3f72"/></linearGradient>' +
      '<linearGradient id="mo_cmaSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f0fb"/><stop offset="1" stop-color="#b9c8e2"/></linearGradient>' +
      '<linearGradient id="mo_cmaBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a8" stop-opacity="0.85"/><stop offset="1" stop-color="#fff2a8" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="mo_cmaLamp"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="mo_cmaRedG"><stop offset="0" stop-color="#ff5a4a" stop-opacity="0.9"/><stop offset="1" stop-color="#ff5a4a" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="mo_cmaWc"><rect x="812" y="492" width="196" height="256"/></clipPath>');
    // stena + tapeta + obklad
    m += '<rect x="-600" y="-700" width="2280" height="2000" fill="url(#mo_cmaWall)"/>';
    for (i = 0; i < 26; i++) m += '<path d="M' + (-600 + i * 90) + ' -700 V1050" stroke="#33406e" stroke-width="10" opacity="0.6"/>';
    m += '<rect x="-600" y="1050" width="2280" height="250" fill="#26305a"/><rect x="-600" y="1040" width="2280" height="18" fill="#4b5a8f"/>';
    for (i = 0; i < 20; i++) m += '<rect x="' + (-560 + i * 120) + '" y="1090" width="84" height="170" rx="6" fill="none" stroke="#323d6c" stroke-width="6"/>';
    m += '<rect x="-600" y="1290" width="2280" height="22" fill="#1a2142"/>';
    // podlaha + behuun
    m += '<rect x="-600" y="1310" width="2280" height="1300" fill="url(#mo_cmaFloor)"/>';
    for (i = 0; i < 7; i++) m += '<path d="M-600 ' + (1360 + i * 80) + ' H1680" stroke="#2f2117" stroke-width="5" opacity="0.7"/>';
    m += '<path d="M330 1400 L750 1400 L800 1520 L280 1520 Z" fill="#6e2d3a"/><path d="M350 1412 L730 1412 L772 1508 L308 1508 Z" fill="none" stroke="#c99a5a" stroke-width="5" stroke-dasharray="16 12"/>';
    // svetlo nocnej lampicky
    m += '<circle cx="540" cy="1250" r="330" fill="url(#mo_cmaLamp)"/>';
    // dvere vlavo
    m += '<g filter="url(#cut)"><rect x="40" y="740" width="270" height="570" fill="#1c2240"/><rect x="58" y="756" width="234" height="554" fill="#6e4326" stroke="#4a2c16" stroke-width="6"/>' +
      '<rect x="96" y="790" width="158" height="108" rx="6" fill="url(#mo_cmaNight)" stroke="#4a2c16" stroke-width="6"/><path d="M175 790 V898" stroke="#4a2c16" stroke-width="6"/>' +
      '<circle cx="128" cy="822" r="5" fill="#ffffff"/><circle cx="214" cy="850" r="4" fill="#ffffff"/><circle cx="150" cy="872" r="4" fill="#ffffff"/>' +
      '<rect x="96" y="940" width="158" height="140" rx="8" fill="none" stroke="#5a3519" stroke-width="7"/><rect x="96" y="1120" width="158" height="150" rx="8" fill="none" stroke="#5a3519" stroke-width="7"/>' +
      '<circle cx="268" cy="1080" r="13" fill="#e0b84a" stroke="#8a6a1e" stroke-width="4"/></g>';
    m += '<rect id="mo_cmaDg" x="46" y="744" width="258" height="566" rx="8" fill="none" stroke="' + GREEN + '" stroke-width="14" opacity="0"/>';
    m += '<g id="mo_cmaDa" opacity="0"><path d="M470 1150 H360" stroke="' + PAPER + '" stroke-width="40" stroke-linecap="round"/><path d="M470 1150 H360" stroke="' + GREEN + '" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M380 1100 L320 1150 L380 1200 Z" fill="' + GREEN + '" stroke="' + PAPER + '" stroke-width="8" stroke-linejoin="round"/></g>';
    // okno vpravo so snezenim
    m += '<g filter="url(#cut)"><rect x="792" y="472" width="236" height="296" fill="#1c2240"/><rect x="812" y="492" width="196" height="256" fill="url(#mo_cmaNight)"/>' +
      '<circle cx="968" cy="540" r="24" fill="#f4f1d8"/>' +
      '<path d="M812 690 L850 650 L890 680 L930 640 L1008 690 V748 H812 Z" fill="#141c3a"/><path d="M812 708 Q 910 690 1008 712 V748 H812 Z" fill="url(#mo_cmaSnow)"/>' +
      '<rect x="842" y="664" width="16" height="16" fill="#ffd66b"/><rect x="950" y="668" width="16" height="16" fill="#ffd66b"/></g>';
    var fl = "", FL = [];
    for (i = 0; i < 12; i++) { FL.push([818 + rr() * 184, (rr() - 0.5) * 40, rr(), 3.6 + rr() * 2.4, 3 + rr() * 3]);
      fl += '<circle id="mo_cmaFk' + i + '" cx="0" cy="0" r="' + FL[i][4].toFixed(1) + '" fill="#ffffff" opacity="0.9"/>'; }
    m += '<g clip-path="url(#mo_cmaWc)">' + fl + '</g>';
    m += '<path d="M910 492 V748 M812 620 H1008" stroke="#1c2240" stroke-width="12"/>' +
      '<path d="M786 470 q40 140 10 300 h-30 v-300 Z M1034 470 q-40 140 -10 300 h30 v-300 Z" fill="#7a3346"/>';
    // kotol vpravo dole
    m += '<g filter="url(#cut)"><path d="M980 880 V820 H1120" fill="none" stroke="#8a9099" stroke-width="22"/>' +
      '<rect x="820" y="880" width="190" height="420" rx="14" fill="#c9ccd1" stroke="#7d848e" stroke-width="7"/>' +
      '<rect x="842" y="906" width="146" height="70" rx="8" fill="#e3e6ea" stroke="#9aa1aa" stroke-width="5"/><circle cx="870" cy="941" r="12" fill="#7d848e"/><circle cx="910" cy="941" r="12" fill="#7d848e"/>' +
      '<rect x="868" y="1030" width="94" height="70" rx="10" fill="#1d2233" stroke="#7d848e" stroke-width="6"/>' +
      '<path d="M842 1150 H988 M842 1190 H988 M842 1230 H988" stroke="#a8aeb6" stroke-width="7" stroke-linecap="round"/></g>';
    m += '<g transform="translate(' + BO[0] + ' 1088)"><g id="mo_cmaFl"><path d="M0 -36 C 16 -14 18 6 0 10 C -18 6 -16 -14 0 -36 Z" fill="#5aa9ff"/><path d="M0 -18 C 8 -6 8 4 0 6 C -8 4 -8 -6 0 -18 Z" fill="#ffd24a"/></g></g>';
    m += '<g id="mo_cmaLk" opacity="0"><ellipse cx="' + BO[0] + '" cy="' + BO[1] + '" rx="150" ry="220" fill="#fff2a8" opacity="0.35"/>' +
      '<g id="mo_cmaLq">' + txt(BO[0], 860, "?", 150, "#f2c94c", ';stroke:' + INK + ';stroke-width:8px;paint-order:stroke') + '</g></g>';
    // hlasic CO
    m += '<circle id="mo_cmaLedG" cx="' + (AL[0] + 52) + '" cy="' + (AL[1] - 30) + '" r="46" fill="url(#mo_cmaRedG)" opacity="0.2"/>';
    var rg = ""; for (i = 0; i < 3; i++) rg += '<circle id="mo_cmaRg' + i + '" cx="' + AL[0] + '" cy="' + AL[1] + '" r="60" fill="none" stroke="#ff6b5a" stroke-width="12" opacity="0"/>';
    m += rg;
    m += '<circle id="mo_cmaTg0" cx="' + AL[0] + '" cy="' + AL[1] + '" r="110" fill="none" stroke="' + GREEN + '" stroke-width="12" opacity="0"/>';
    m += '<g transform="translate(' + AL[0] + ' ' + AL[1] + ')"><g id="mo_cmaAlS"><g filter="url(#cut)"><rect x="-90" y="-64" width="180" height="128" rx="24" fill="#f4f1ea" stroke="#8d877d" stroke-width="7"/>' +
      '<circle cx="-36" cy="6" r="34" fill="#e6e1d6" stroke="#b9b2a6" stroke-width="5"/><path d="M-52 -6 h32 M-56 6 h40 M-52 18 h32" stroke="#b9b2a6" stroke-width="5" stroke-linecap="round"/></g>' +
      txt(30, 30, "CO", 52, INK) + '<circle id="mo_cmaLed" cx="52" cy="-30" r="11" fill="' + RED + '"/></g></g>';
    m += '<g id="mo_cmaTk0" opacity="0">' + tick(AL[0] + 92, AL[1] - 70, 34) + '</g>';
    // cerveny zablesk (za postavou)
    m += '<rect id="mo_cmaRed" x="-600" y="-700" width="2280" height="2300" fill="#ff3b2b" opacity="0"/>';
    // varovny trojuholnik (za postavou)
    m += '<g id="mo_cmaTri" opacity="0"><path d="M860 560 L930 680 H790 Z" fill="#f2c94c" stroke="' + INK + '" stroke-width="9" stroke-linejoin="round"/><path d="M860 600 V640" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><circle cx="860" cy="660" r="7" fill="' + INK + '"/></g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_cmaBack">' + m + '</g>');
    // opar (pred postavou)
    var hz = "", HZ = [[300, 760, 230, 70], [760, 700, 250, 80], [540, 980, 300, 90], [200, 1120, 240, 70], [880, 1180, 260, 80], [560, 620, 210, 60], [430, 1240, 280, 70]];
    HZ.forEach(function (q, k) { hz += '<g id="mo_cmaHb' + k + '"><ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="' + q[3] + '" fill="' + HAZE + '" opacity="0.3"/>' +
      '<ellipse cx="' + (q[0] + q[2] * 0.4) + '" cy="' + (q[1] - q[3] * 0.4) + '" rx="' + (q[2] * 0.5) + '" ry="' + (q[3] * 0.7) + '" fill="' + HAZE + '" opacity="0.25"/></g>'; });
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_cmaHz" opacity="0">' + hz + '</g>');
    // pohyb od snimku 0 (slucky)
    FL.forEach(function (q, j) {
      loopU("#mo_cmaFk" + j, function (u) { var y = 480 + u * 290; return { attr: { transform: "translate(" + (q[0] + q[1] * u).toFixed(1) + " " + y.toFixed(1) + ")" } }; }, q[2], q[3]);
    });
    yoyoO("#mo_cmaLedG", 0.15, 0.95, 1.0);
    yoyoA("#mo_cmaFl", "scale(1 1)", "scale(0.86 1.16)", 0.6);
    HZ.forEach(function (q, k) { yoyoA("#mo_cmaHb" + k, "translate(-30 0)", "translate(34 -16)", 3.2 + k * 0.4); });
    PF.P("mo_cmaAlS", 0, 0, {});
    st.cmh = { on: true };
    return st.cmh;
  }
  M.cmhall = function (t, mode, t1, o) {
    o = o || {}; buildHall(); var Hh = C().hero, p = Hh.p, a0 = C().arms0, end = t1 || t + 3, i;
    if (mode === "blare") {
      for (i = 0; i < 3; i++) tl.fromTo("#mo_cmaRg" + i, { attr: { r: 60 }, opacity: 0.95 }, { attr: { r: 300 }, opacity: 0, duration: 0.55, ease: "power1.out", repeat: 1, immediateRender: false }, t + i * 0.17);
      tl.fromTo("#mo_cmaRed", { opacity: 0 }, { opacity: 0.3, duration: 0.12, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t);
      PF.XY("mo_cmaAlS", { r: 7 }, t, 0.05, "sine.inOut", 7);
      PF.punch(t + 0.02, 1.03); shake(t, 0.3, 7);
      return null;
    }
    if (mode === "siren") {   // hlasic vrieska cely hak: zablesk + kruhy kazdych 0,9 s
      for (var ft = t, j = 0; ft < end - 0.3; ft += 0.9, j++) {
        tl.fromTo("#mo_cmaRed", { opacity: 0 }, { opacity: 0.34, duration: 0.12, ease: "none", yoyo: true, repeat: 1, immediateRender: false }, ft);
        tl.fromTo("#mo_cmaRg" + (j % 3), { attr: { r: 60 }, opacity: 0.95 }, { attr: { r: 300 }, opacity: 0, duration: 0.55, ease: "power1.out", immediateRender: false }, ft);
        PF.XY("mo_cmaAlS", { r: 7 }, ft, 0.05, "sine.inOut", 3);
      }
      PF.punch(t + 0.02, 1.03); shake(t, 0.3, 7);
      return null;
    }
    if (mode === "jolt") {
      PF.XY(p + "float", { ty: -34 }, t, 0.12, "power2.out", 1);
      Hh.arm("L", 70, t, 0.12, "power2.out"); Hh.arm("R", -70, t, 0.12, "power2.out");
      Hh.arm("L", a0[0], t + 0.45, 0.25); Hh.arm("R", a0[1], t + 0.45, 0.25);
      R.setFace(t, "shocked"); R.setFace(Math.min(t + 0.8, end - 0.1), C().face0, 0.15);
      shake(t + 0.05, 0.2, 6);
      return null;
    }
    if (mode === "door") {
      var te = Math.min(t + 0.9, end - 0.2);
      R.camTo(t + 0.03, 1.32, 330, 1010, 0.28, "power3.out"); R.camTo(te, 1.06, 528, 980, 0.28, "power2.inOut");
      PF.O("#mo_cmaDg", 0, 1, t, 0.08); PF.O("#mo_cmaDa", 0, 1, t + 0.1, 0.08);
      tl.fromTo("#mo_cmaDg", { opacity: 1 }, { opacity: 0.35, duration: 0.18, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t + 0.1);
      tl.fromTo("#mo_cmaDa", { x: 30 }, { x: -20, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 0.1);
      PF.O("#mo_cmaDg,#mo_cmaDa", 1, 0, te, 0.15);
      Hh.look(-14, 0, t, 0.15); PF.X(p + "head", { r: 6 }, t, 0.2, "power2.out");
      Hh.look(0, 0, te, 0.2); PF.X(p + "head", { r: 0 }, te, 0.2);
      return null;
    }
    if (mode === "leak") {
      var tk = Math.min(t + 0.9, end - 0.2);
      R.camTo(t + 0.03, 1.32, 760, 1030, 0.28, "power3.out"); R.camTo(tk, 1.06, 528, 980, 0.28, "power2.inOut");
      PF.O("#mo_cmaLk", 0, 1, t, 0.1);
      tl.fromTo("#mo_cmaLq", { scale: 0.3, svgOrigin: BO[0] + " 820" }, { scale: 1, svgOrigin: BO[0] + " 820", duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 0.05);
      PF.O("#mo_cmaLk", 1, 0, tk, 0.15);
      Hh.look(14, 0, t, 0.15); PF.X(p + "head", { r: -6 }, t, 0.2, "power2.out");
      Hh.look(0, 0, tk, 0.2); PF.X(p + "head", { r: 0 }, tk, 0.2);
      return null;
    }
    if (mode === "test") {
      var tz = Math.min(t + 1.0, TOT() - 0.45);
      PF.O("#mo_cmaTg0", 0, 1, t, 0.05);
      tl.fromTo("#mo_cmaTg0", { attr: { r: 90 } }, { attr: { r: 150 }, duration: 0.35, ease: "power1.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      slam("#mo_cmaTk0", t + 0.1, (AL[0] + 92) + " " + (AL[1] - 70));
      PF.O("#mo_cmaTg0,#mo_cmaTk0", 1, 0, tz, 0.15);
      return null;
    }
    return null;
  };

  // ================= OTVORENIE: karty A/B pri hrdinovi od snimku 0
  var OPN = { A: { x: 20, c: "#c96a12", to: [133, -790] }, B: { x: 760, c: "#3f7fbf", to: [-133, -790] } };
  function iconA() { return '<svg viewBox="0 0 160 110" style="position:static;display:block;width:160px;height:110px;margin:0 auto 4px">' +
    '<rect x="20" y="8" width="62" height="96" rx="4" fill="#6e4326" stroke="' + INK + '" stroke-width="6"/><circle cx="70" cy="58" r="5" fill="#e0b84a"/>' +
    '<path d="M92 56 H146" stroke="' + GREEN + '" stroke-width="14" stroke-linecap="round"/><path d="M128 36 L150 56 L128 76" fill="none" stroke="' + GREEN + '" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function iconB() { return '<svg viewBox="0 0 160 110" style="position:static;display:block;width:160px;height:110px;margin:0 auto 4px">' +
    '<path d="M64 46 L150 14 V98 L64 66 Z" fill="#fff2a8" opacity="0.9"/>' +
    '<rect x="10" y="40" width="58" height="32" rx="8" fill="#3b4552" stroke="' + INK + '" stroke-width="5"/><rect x="62" y="34" width="14" height="44" rx="4" fill="#f2c94c" stroke="' + INK + '" stroke-width="5"/></svg>'; }
  M.cmopen = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero;
    if (mode === "A" || mode === "B") {
      if (!st.cmo) return null;
      tl.fromTo("#mo_cmaO" + mode + "In", { scale: 1 }, { scale: 1.2, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 3, immediateRender: false }, t);
      tl.fromTo("#mo_cmaO" + mode + "G", { opacity: 0 }, { opacity: 0.9, duration: 0.12, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t);
      Hh.look(mode === "A" ? -16 : 16, 4, t, 0.15);
      PF.X(Hh.p + "head", { r: mode === "A" ? 7 : -7 }, t, 0.2, "power2.out");
      PF.punch(t + 0.05, 1.025);
      Hh.move(mode === "A" ? -26 : 26, 0, mode === "A" ? -3 : 3, t, 0.25, "power2.out");
      if (mode === "B" || o.back) { var tb = Math.max(t + 0.35, (t1 || t + 1) - 0.25); Hh.move(0, 0, 0, tb, 0.2, "power2.inOut"); Hh.look(0, 0, tb, 0.2); PF.X(Hh.p + "head", { r: 0 }, tb, 0.2, "power2.inOut"); }
      return null;
    }
    if (st.cmo) return null;
    buildHall();
    var html = "";
    ["A", "B"].forEach(function (L) {
      var q = OPN[L];
      html += '<div id="mo_cmaO' + L + '" style="position:absolute;left:' + q.x + 'px;top:' + (o.y || 1000) + 'px;width:300px;opacity:0">' +
        '<div id="mo_cmaO' + L + 'In" style="position:relative;transform-origin:50% 50%">' +
        '<div id="mo_cmaO' + L + 'G" style="position:absolute;left:-14px;top:-14px;right:-14px;bottom:-14px;border-radius:26px;background:#fff3a0;opacity:0"></div>' +
        '<div class="mo-ch" style="position:relative;width:300px;opacity:1;font-size:56px;line-height:1.02;padding:62px 6px 18px"><em style="background:' + q.c + '">' + L + '</em>' +
        (L === "A" ? iconA() + (o.a || "GET<br>OUT") : iconB() + (o.b || "FIND THE<br>LEAK")) + '</div></div></div>';
    });
    u.insertAdjacentHTML("beforeend", html);
    st.cmo = true;
    var T1 = t1 || 3, TT = TOT(), ty = o.y || 1000;
    ["A", "B"].forEach(function (L, k) {
      var s = "#mo_cmaO" + L, si = s + "In", q = OPN[L], r = L === "A" ? -4 : 4;
      PF.S(s, { opacity: 1 }, 0);
      tl.set(si, { rotation: r }, 0);
      var n = Math.max(1, Math.floor((T1 - 0.5) / 0.9));
      tl.fromTo(si, { rotation: r }, { rotation: -r * 0.5, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, 0.05 + k * 0.2);
      tl.fromTo(s, { x: 0, y: 0, scale: 1 }, { x: q.to[0], y: q.to[1] + (1010 - ty), scale: 1.35, duration: 0.3, ease: "power2.in", immediateRender: false }, T1 - 0.34);
      PF.O(s, 1, 0, T1 - 0.12, 0.1);
      if (TT > T1 + 2) {
        tl.set(s, { x: 0, y: 0, scale: 1 }, TT - 0.5);
        tl.set(si, { rotation: r }, TT - 0.5);
        PF.O(s, 0, 1, TT - 0.4, 0.28);
      }
    });
    tl.fromTo("#hookIn", { scale: 1.22 }, { scale: 1, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, 0);
    PF.punch(0.05, 1.03);
    if (T1 > 1.6) {
      tl.fromTo("#mo_cmaOAIn", { scale: 1 }, { scale: 1.16, duration: 0.13, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, 0.7);
      tl.fromTo("#mo_cmaOBIn", { scale: 1 }, { scale: 1.16, duration: 0.13, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, 1.0);
    }
    return null;
  };

  // ================= DRUHY HAK: cervene X skace medzi kartami A a B
  M.cmtease = function (t, arg, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero, dur = Math.min(+arg || 1.3, (t1 || t + 3) - t - 0.3), i;
    if (!st.cmt) {
      u.insertAdjacentHTML("beforeend", '<div id="mo_cmaTx" style="position:absolute;left:0;top:0;width:220px;height:220px;opacity:0">' +
        '<svg viewBox="0 0 100 100" style="position:absolute;left:0;top:0;width:220px;height:220px;overflow:visible"><g id="mo_cmaTxIn">' +
        '<path d="M16 16 L84 84 M84 16 L16 84" fill="none" stroke="' + PAPER + '" stroke-width="30" stroke-linecap="round"/>' +
        '<path d="M16 16 L84 84 M84 16 L16 84" fill="none" stroke="' + RED + '" stroke-width="18" stroke-linecap="round"/></g></svg></div>');
      st.cmt = true;
    }
    var XA = [193, (o.y || 196) - 24], XB = [667, (o.y || 196) - 24];
    shake(t, 0.25, 10);
    R.setFace(t, "shocked"); Hh.look(0, -6, t, 0.12);
    var n = Math.max(2, Math.floor(dur / 0.3));
    for (i = 0; i < n; i++) {
      var tt = t + 0.15 + i * 0.3, P = i % 2 ? XB : XA;
      tl.set("#mo_cmaTx", { x: P[0], y: P[1] }, tt);
      if (i === 0) PF.S("#mo_cmaTx", { opacity: 1 }, tt);
      tl.fromTo("#mo_cmaTxIn", { scale: 1.8, rotation: -18, svgOrigin: "50 50" }, { scale: 1, rotation: i % 2 ? 6 : -6, svgOrigin: "50 50", duration: 0.13, ease: "power3.in", immediateRender: false }, tt);
      tl.fromTo("#mo_ch" + (i % 2 ? "B" : "A"), { y: 0 }, { y: 10, duration: 0.07, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, tt + 0.13);
      PF.punch(tt + 0.13, 1.035);
    }
    var te = t + 0.15 + n * 0.3;
    PF.O("#mo_cmaTx", 1, 0, te - 0.1, 0.12);
    tl.fromTo("#mo_chA,#mo_chB", { scale: 1 }, { scale: 1.12, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, te);
    Hh.look(0, 0, te + 0.2, 0.2);
    return null;
  };

  // ================= HRDINA S BATERKOU
  M.cmhero = function (t, mode, t1, o) {
    o = o || {}; var Hh = C().hero, p = Hh.p, a0 = C().arms0;
    if (!st.cmb) {
      document.getElementById(p + "armR").insertAdjacentHTML("beforeend", '<g id="mo_cmaTo" opacity="0">' +
        '<path d="M630 1236 L520 1700 L784 1700 L674 1236 Z" fill="url(#mo_cmaBeam)"/>' +
        '<rect x="630" y="1120" width="44" height="100" rx="10" fill="#3b4552" stroke="#1f252e" stroke-width="5"/><rect x="622" y="1208" width="60" height="30" rx="8" fill="#f2c94c" stroke="#1f252e" stroke-width="5"/></g>');
      st.cmb = { on: false };
    }
    var S = st.cmb;
    if (mode === "torch") {
      PF.O("#mo_cmaTo", 0, 1, t, 0.1);
      Hh.arm("R", -80, t, 0.3, "back.out(1.4)");
      Hh.move(40, 0, 2, t, 0.35, "power2.out"); Hh.look(14, 2, t, 0.2);
      faceSet(t + 0.1, "smile");
      PF.XY(p + "head", { r: -5 }, t + 0.4, 0.2, "sine.inOut", 1);
      S.on = true;
      R.dirty("cmtorch", function (tt, d) { if (!S.on) return; S.on = false; var q = d ? 0.25 : 0.01;
        PF.O("#mo_cmaTo", 1, 0, tt, q); Hh.arm("R", a0[1], tt, q); Hh.move(0, 0, 0, tt, q); Hh.look(0, 0, tt, q); });
      return null;
    }
    return null;
  };

  // ================= OPAR (CO)
  M.cmhaze = function (t, mode, t1, o) {
    o = o || {}; buildHall(); var Hh = C().hero, p = Hh.p, end = t1 || t + 3;
    if (!st.cmz) {
      document.getElementById(p + "head").insertAdjacentHTML("beforeend", '<g id="mo_cmaSw" opacity="0"><g id="mo_cmaSwIn">' +
        '<circle cx="540" cy="780" r="205" fill="none" stroke="#dfe3ec" stroke-width="16" stroke-dasharray="90 60" stroke-linecap="round" opacity="0.75"/>' +
        '<circle cx="540" cy="780" r="240" fill="none" stroke="#c3c9d6" stroke-width="12" stroke-dasharray="50 80" stroke-linecap="round" opacity="0.6"/></g></g>');
      st.cmz = { on: false, sw: false };
    }
    var S = st.cmz;
    function reg() {
      R.dirty("cmhaze", function (tt, d) { if (!S.on) return; S.on = false; var q = d ? 0.3 : 0.01;
        PF.O("#mo_cmaHz", 1, 0, tt, q); if (S.sw) { PF.O("#mo_cmaSw", 1, 0, tt, q); S.sw = false; } });
    }
    if (!mode) {
      PF.O("#mo_cmaHz", 0, 1, t, 0.6);
      tl.fromTo("#mo_cmaHz", { x: 160 }, { x: 0, duration: 0.9, ease: "power2.out", immediateRender: false }, t);
      S.on = true; reg();
      return null;
    }
    if (mode === "head") {
      if (!S.on) { PF.O("#mo_cmaHz", 0, 1, t, 0.4); S.on = true; }
      PF.O("#mo_cmaSw", 0, 1, t, 0.3); S.sw = true;
      var dr = Math.max(2, Math.min(14, TOT() - t - 1));
      tl.fromTo("#mo_cmaSwIn", { rotation: 0, svgOrigin: "540 780" }, { rotation: 40 * dr, svgOrigin: "540 780", duration: dr, ease: "none", immediateRender: false }, t);
      faceSet(t + 0.15, "tired");
      PF.XY(p + "head", { r: 5 }, t + 0.2, 0.35, "sine.inOut", 3);
      reg();
      return null;
    }
    if (mode === "tri") {
      var tz = Math.max(t + 0.6, end - 0.15);
      PF.O("#mo_cmaTri", 0, 1, t, 0.05);
      tl.fromTo("#mo_cmaTri", { scale: 0.3, svgOrigin: "860 640" }, { scale: 1, svgOrigin: "860 640", duration: 0.25, ease: "back.out(2.4)", immediateRender: false }, t);
      var nb = Math.max(1, Math.floor((tz - t - 0.3) / 0.3));
      tl.fromTo("#mo_cmaTri", { opacity: 1 }, { opacity: 0.25, duration: 0.15, ease: "none", yoyo: true, repeat: 2 * nb - 1, immediateRender: false }, t + 0.3);
      PF.O("#mo_cmaTri", 1, 0, tz, 0.12);
      return null;
    }
    return null;
  };

  // ================= ZMYSLY: oko, nos, jazyk (karta dole)
  var SNS = { see: 0, smell: 1, taste: 2 };
  M.cmsense = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero, k = SNS[mode];
    if (k === undefined) return null;
    if (!st.cms) {
      var s = '<rect width="900" height="330" fill="#eef1f7"/>', cx = [150, 450, 750];
      cx.forEach(function (x) { s += '<circle cx="' + x + '" cy="150" r="118" fill="#ffffff" stroke="#c9cfdb" stroke-width="6"/>'; });
      // oko
      s += '<path d="M60 150 Q 150 70 240 150 Q 150 230 60 150 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="8"/><circle cx="150" cy="150" r="38" fill="#4f8fcf"/><circle cx="150" cy="150" r="18" fill="' + INK + '"/><circle cx="162" cy="138" r="7" fill="#ffffff"/>';
      // nos
      s += '<path d="M440 70 C 440 120 420 170 400 190 C 395 210 420 222 445 214 C 460 226 492 222 494 204 C 496 190 480 182 470 186 C 470 150 470 110 470 70" fill="#e3ae82" stroke="#a96f45" stroke-width="7" stroke-linejoin="round"/><ellipse cx="442" cy="206" rx="10" ry="6" fill="#8a5233"/>';
      // jazyk
      s += '<path d="M670 120 Q 750 96 830 120 Q 820 176 750 180 Q 680 176 670 120 Z" fill="#7a2b2b" stroke="' + INK + '" stroke-width="7"/><path d="M710 150 Q 712 230 750 236 Q 788 230 790 150 Z" fill="#e06d7a" stroke="#a8404d" stroke-width="7"/><path d="M750 160 V214" stroke="#a8404d" stroke-width="5" stroke-linecap="round"/>';
      // opar cez kartu
      s += '<g id="mo_cmaSh" opacity="0.6"><path d="M-40 110 q60 -40 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" fill="none" stroke="' + HAZE + '" stroke-width="20" stroke-linecap="round"/>' +
        '<path d="M-100 210 q60 -40 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" fill="none" stroke="' + HAZE + '" stroke-width="16" stroke-linecap="round" opacity="0.8"/></g>';
      cx.forEach(function (x, j) { s += '<g id="mo_cmaSs' + j + '" opacity="0"><circle cx="' + x + '" cy="150" r="112" fill="none" stroke="' + PAPER + '" stroke-width="34"/><path d="M' + (x - 79) + ' 71 L' + (x + 79) + ' 229" stroke="' + PAPER + '" stroke-width="34" stroke-linecap="round"/>' +
        '<circle cx="' + x + '" cy="150" r="112" fill="none" stroke="' + RED + '" stroke-width="20"/><path d="M' + (x - 79) + ' 71 L' + (x + 79) + ' 229" stroke="' + RED + '" stroke-width="20" stroke-linecap="round"/></g>'; });
      s += txt(150, 312, "SEE", 40, INK) + txt(450, 312, "SMELL", 40, INK) + txt(750, 312, "TASTE", 40, INK);
      u.insertAdjacentHTML("beforeend", '<div class="mo" id="mo_cmaSn" style="top:' + (o.y || 1080) + 'px"><div class="mo-paper" id="mo_cmaSnIn" style="padding:10px;width:900px">' +
        '<svg viewBox="0 0 900 330" style="position:static;display:block;width:900px;height:330px">' + s + '</svg></div></div>');
      st.cms = { on: false, busy: 0 };
    }
    var S = st.cms;
    if (!S.on) {
      PF.S("#mo_cmaSs0,#mo_cmaSs1,#mo_cmaSs2", { opacity: 0 }, t - 0.06);
      PF.O("#mo_cmaSn", 0, 1, t - 0.05, 0.06); popIn("#mo_cmaSnIn", t - 0.05, -4, -1); S.on = true;
      var dr = Math.max(1.5, Math.min(6, (t1 || t + 3) - t + 0.5));
      tl.fromTo("#mo_cmaSh", { x: -120 }, { x: 120, duration: dr, ease: "none", immediateRender: false }, t - 0.05);
      R.dirty("cmsense", function (tt, d) { if (S.on) PF.O("#mo_cmaSn", 1, 0, Math.max(tt, S.busy), d ? 0.18 : 0.01); S.on = false; });
    }
    var cx2 = [150, 450, 750][k];
    slam("#mo_cmaSs" + k, t + 0.12, cx2 + " 150"); PF.punch(t + 0.27, 1.03); shake(t + 0.27, 0.14, 5);
    Hh.look(k === 1 ? 14 : -14, k === 2 ? 6 : -4, t, 0.12); Hh.look(0, 0, Math.min(t + 0.55, (t1 || t + 1) - 0.1), 0.15);
    S.busy = t + 0.4;
    return null;
  };

  // ================= AKO CHRIPKA, BEZ HOREUCKY (bocne karty)
  M.cmflu = function (t, mode, t1, o) {
    o = o || {}; var u = UI();
    if (!st.cmf) {
      var a = '<rect width="300" height="300" fill="#f3eee6"/>' +
        '<circle cx="150" cy="150" r="88" fill="#e3ae82" stroke="#a96f45" stroke-width="7"/>' +
        '<path d="M112 140 q14 10 28 0 M160 140 q14 10 28 0" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="150" cy="172" r="12" fill="#e0606a"/><path d="M128 206 q22 -14 44 0" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
        '<g id="mo_cmaFz"><path d="M54 70 l22 26 l-16 6 l22 28" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M246 70 l-22 26 l16 6 l-22 28" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>' +
        '<rect x="196" y="226" width="86" height="56" rx="8" fill="#7cc4f2" stroke="' + INK + '" stroke-width="5"/><path d="M222 226 q18 -40 34 0" fill="#ffffff" stroke="#b9c8d6" stroke-width="4"/>';
      var b = '<rect width="300" height="300" fill="#f3eee6"/>' +
        '<defs><clipPath id="mo_cmaFc"><rect x="124" y="30" width="32" height="210" rx="16"/></clipPath></defs>' +
        '<rect x="116" y="22" width="48" height="226" rx="24" fill="#ffffff" stroke="' + INK + '" stroke-width="6"/>' +
        '<g clip-path="url(#mo_cmaFc)"><rect id="mo_cmaFm" x="124" y="230" width="32" height="200" fill="' + RED + '"/></g>' +
        '<circle cx="140" cy="258" r="30" fill="' + RED + '" stroke="' + INK + '" stroke-width="6"/>' +
        '<path d="M164 90 H186 M164 130 H180 M164 170 H186 M164 210 H180" stroke="#9aa1aa" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M96 70 H190" stroke="' + RED + '" stroke-width="6" stroke-dasharray="12 8" opacity="0.8"/>' +
        '<g id="mo_cmaFt" opacity="0">' + tick(236, 200, 40) + '</g>';
      u.insertAdjacentHTML("beforeend",
        '<div class="mo mo-left" id="mo_cmaFa" style="top:' + (o.y || 430) + 'px"><div class="mo-paper" id="mo_cmaFaIn" style="padding:10px 10px 8px;width:320px">' +
        '<svg viewBox="0 0 300 300" style="position:static;display:block;width:300px;height:300px;margin:0 auto">' + a + '</svg><span class="mo-lbl" style="font-size:38px;padding-top:6px">LIKE THE FLU</span></div></div>' +
        '<div class="mo mo-right" id="mo_cmaFb" style="top:' + (o.y || 430) + 'px"><div class="mo-paper" id="mo_cmaFbIn" style="padding:10px 10px 8px;width:320px">' +
        '<svg viewBox="0 0 300 300" style="position:static;display:block;width:300px;height:300px;margin:0 auto">' + b + '</svg><span class="mo-lbl" style="font-size:38px;padding-top:6px">NO FEVER</span></div></div>');
      PF.P("mo_cmaFz", 150, 100, {});
      st.cmf = { a: false, b: false, busy: 0 };
    }
    var S = st.cmf, end = t1 || t + 3;
    function reg() { R.dirty("cmflu", function (tt, d) { var q = d ? 0.18 : 0.01, ta = Math.max(tt, S.busy);
      if (S.a) PF.O("#mo_cmaFa", 1, 0, ta, q); if (S.b) PF.O("#mo_cmaFb", 1, 0, ta, q); S.a = S.b = false; }); }
    if (!mode) {
      PF.O("#mo_cmaFa", 0, 1, t, 0.06); popIn("#mo_cmaFaIn", t, -8, -2); S.a = true;
      var n = Math.max(1, Math.floor((end - t - 0.4) / 0.36));
      PF.XY("mo_cmaFz", { s: 1.18 }, t + 0.25, 0.18, "sine.inOut", 2 * n - 1);
      S.busy = t + 0.4; reg();
      return null;
    }
    if (mode === "fever") {
      PF.S("#mo_cmaFm", { attr: { y: 230 } }, t - 0.02); PF.S("#mo_cmaFt", { opacity: 0 }, t - 0.02);
      PF.O("#mo_cmaFb", 0, 1, t, 0.06); popIn("#mo_cmaFbIn", t, 8, 2); S.b = true;
      tl.fromTo("#mo_cmaFm", { attr: { y: 230 } }, { attr: { y: 120 }, duration: 0.4, ease: "power2.out", immediateRender: false }, t + 0.15);
      tl.fromTo("#mo_cmaFm", { attr: { y: 120 } }, { attr: { y: 130 }, duration: 0.12, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t + 0.55);
      slam("#mo_cmaFt", t + 0.6, "236 200"); PF.punch(t + 0.75, 1.025);
      S.busy = t + 0.9; reg();
      return null;
    }
    return null;
  };

  // ================= DVOR V NOCI (svet)
  function buildYard() {
    if (st.cmy) return st.cmy;
    var m = "", i, rr = PF.rnd(6307);
    m += '<rect x="-600" y="-700" width="2280" height="2300" fill="url(#mo_cmaNight)"/>';
    for (i = 0; i < 40; i++) m += '<circle cx="' + (-200 + rr() * 1500).toFixed(0) + '" cy="' + (-100 + rr() * 900).toFixed(0) + '" r="' + (2 + rr() * 3).toFixed(1) + '" fill="#ffffff" opacity="' + (0.5 + rr() * 0.5).toFixed(2) + '"/>';
    m += '<circle cx="860" cy="330" r="60" fill="#f4f1d8"/><circle cx="884" cy="318" r="56" fill="#24345e" opacity="0.45"/>';
    // stromy vzadu
    var pine = function (x, y, s) { return '<path d="M' + (x - 70 * s) + ' ' + y + ' L' + x + ' ' + (y - 260 * s) + ' L' + (x + 70 * s) + ' ' + y + ' Z" fill="#1d3a3a"/>' +
      '<path d="M' + (x - 30 * s) + ' ' + (y - 160 * s) + ' L' + x + ' ' + (y - 260 * s) + ' L' + (x + 30 * s) + ' ' + (y - 160 * s) + ' Z" fill="#e9f0fb"/>'; };
    [[640, 1120, 1.1], [760, 1100, 1.4], [900, 1130, 1.2], [1040, 1110, 1.5], [1150, 1140, 1.1]].forEach(function (q) { m += pine(q[0], q[1], q[2]); });
    m += '<path d="M-600 1080 C -200 1050 400 1070 1680 1060 V1320 H-600 Z" fill="#cfdcef"/>';
    // dom vlavo
    m += '<g filter="url(#cut)"><rect x="-140" y="560" width="660" height="760" fill="#8a6f8f"/>' +
      '<path d="M-200 590 L190 330 L580 590 Z" fill="#3b2f4a"/><path d="M-210 596 L190 326 L590 596 L560 600 L190 360 L-180 600 Z" fill="#ffffff"/>' +
      '<rect x="20" y="660" width="130" height="120" rx="6" fill="#ffd66b" stroke="#4d3a52" stroke-width="7"/><path d="M85 660 V780 M20 720 H150" stroke="#4d3a52" stroke-width="6"/>' +
      '<rect x="300" y="660" width="130" height="120" rx="6" fill="#ffd66b" stroke="#4d3a52" stroke-width="7"/><path d="M365 660 V780 M300 720 H430" stroke="#4d3a52" stroke-width="6"/>' +
      '<rect x="146" y="990" width="168" height="330" fill="#ffe39a" stroke="#4d3a52" stroke-width="8"/><path d="M146 990 L96 1010 V1300 L146 1320 Z" fill="#8c2f2f" stroke="#5a1d1d" stroke-width="6"/>' +
      '<rect x="380" y="1010" width="110" height="110" rx="6" fill="#ffd66b" stroke="#4d3a52" stroke-width="7"/></g>';
    // sneh vpredu + chodnik
    m += '<path d="M-600 1300 C -100 1280 500 1290 1680 1286 V2600 H-600 Z" fill="url(#mo_cmaSnow)"/>' +
      '<path d="M150 1320 L320 1320 L460 1700 L40 1700 Z" fill="#a9b8d2" opacity="0.6"/>';
    // CERVENO-MODRY ZABLESK + HASICI
    m += '<g id="mo_cmaW" opacity="0"><rect id="mo_cmaWr" x="-600" y="-700" width="2280" height="2300" fill="#ff3b2b" opacity="0"/><rect id="mo_cmaWb" x="-600" y="-700" width="2280" height="2300" fill="#3b6bff" opacity="0"/></g>';
    m += '<g id="mo_cmaTk" opacity="0"><g id="mo_cmaTkIn"><g filter="url(#cut)">' +
      '<rect x="640" y="1060" width="560" height="300" rx="18" fill="#d9302a" stroke="#8c1c18" stroke-width="7"/>' +
      '<rect x="640" y="980" width="190" height="200" rx="18" fill="#d9302a" stroke="#8c1c18" stroke-width="7"/><rect x="664" y="1004" width="140" height="92" rx="10" fill="#bfe1f6" stroke="#8c1c18" stroke-width="6"/>' +
      '<path d="M860 1010 H1190 M860 1050 H1190" stroke="#c9ccd1" stroke-width="12"/><path d="M890 1010 V1050 M950 1010 V1050 M1010 1010 V1050 M1070 1010 V1050 M1130 1010 V1050" stroke="#c9ccd1" stroke-width="8"/>' +
      '<rect x="640" y="1240" width="560" height="26" fill="#ffffff"/><rect x="700" y="1120" width="80" height="60" rx="6" fill="#b5241f"/></g>' +
      '<rect id="mo_cmaLr" x="664" y="952" width="62" height="30" rx="8" fill="#ff3b2b" stroke="#6a1410" stroke-width="5"/><rect id="mo_cmaLb" x="742" y="952" width="62" height="30" rx="8" fill="#3b6bff" stroke="#14205a" stroke-width="5"/>' +
      '<circle cx="740" cy="1370" r="54" fill="#22252c"/><circle cx="740" cy="1370" r="22" fill="#9aa1aa"/><circle cx="1100" cy="1370" r="54" fill="#22252c"/><circle cx="1100" cy="1370" r="22" fill="#9aa1aa"/></g></g>';
    // dieta s psom
    m += '<g filter="url(#cut)"><g id="mo_cmaDgT"><path d="M1010 1380 q34 -30 44 -66" fill="none" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/></g></g>' +
      '<g filter="url(#cut)"><ellipse cx="950" cy="1400" rx="74" ry="40" fill="#b07848"/><rect x="900" y="1420" width="20" height="50" rx="8" fill="#8a5a34"/><rect x="980" y="1420" width="20" height="50" rx="8" fill="#8a5a34"/>' +
      '<circle cx="890" cy="1350" r="38" fill="#b07848"/><path d="M864 1330 q-24 20 -10 50 q14 -8 18 -30 Z" fill="#6e4526"/><circle cx="878" cy="1344" r="6" fill="' + INK + '"/><circle cx="856" cy="1364" r="8" fill="' + INK + '"/>' +
      '<rect x="790" y="1290" width="86" height="130" rx="26" fill="#2f8f6b" stroke="#1d6b4e" stroke-width="6"/><rect x="796" y="1416" width="30" height="54" rx="10" fill="#34466a"/><rect x="840" y="1416" width="30" height="54" rx="10" fill="#34466a"/>' +
      '<circle cx="833" cy="1240" r="50" fill="#e3ae82" stroke="#c68b5e" stroke-width="5"/><path d="M786 1232 Q 833 1170 880 1232 Z" fill="#f2c94c"/><circle cx="833" cy="1182" r="14" fill="#ffffff"/>' +
      '<path d="M818 1250 q6 -6 12 0 M840 1250 q6 -6 12 0" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M870 1330 Q 910 1350 930 1380" fill="none" stroke="#2f8f6b" stroke-width="22" stroke-linecap="round"/></g>';
    // tabulky na dverach
    m += '<g id="mo_cmaNx" opacity="0">' + xmark(230, 1150, 110) + '</g>' + tag(14, 860, 356, "DON'T GO BACK IN", RED, "mo_cmaNt", 33);
    m += '<g id="mo_cmaSf" opacity="0"><rect x="96" y="1080" width="268" height="120" rx="16" fill="' + PAPER + '" stroke="' + GREEN + '" stroke-width="9"/>' + txt(196, 1162, "SAFE", 64, GREEN) + tick(310, 1140, 30) + '</g>';
    // snezenie
    var fl = "", FL = [];
    for (i = 0; i < 22; i++) { FL.push([-40 + rr() * 1160, (rr() - 0.5) * 120, rr(), 5 + rr() * 3, 4 + rr() * 5]);
      fl += '<circle id="mo_cmaYf' + i + '" cx="0" cy="0" r="' + FL[i][4].toFixed(1) + '" fill="#ffffff" opacity="0.85"/>'; }
    m += '<g>' + fl + '</g>';
    document.getElementById("mo_cmaBack").insertAdjacentHTML("afterend", '<g id="mo_cmaYd" opacity="0"><g id="mo_cmaYdIn" transform="translate(1300 0)">' + m + '</g></g>');
    FL.forEach(function (q, j) {
      loopU("#mo_cmaYf" + j, function (u) { var y = -60 + u * 1640; return { attr: { transform: "translate(" + (q[0] + q[1] * u).toFixed(1) + " " + y.toFixed(1) + ")" } }; }, q[2], q[3]);
    });
    yoyoA("#mo_cmaDgT", "rotate(-8 1010 1380)", "rotate(14 1010 1380)", 0.5);
    PF.P("mo_cmaTkIn", 640, 1360, { tx: 900 });
    st.cmy = { on: false, ph: false };
    return st.cmy;
  }
  M.cmout = function (t, mode, t1, o) {
    o = o || {}; buildHall(); var S = buildYard(), Hh = C().hero, u = UI(), end = t1 || t + 3;
    if (mode === "phone") {
      if (!st.cmp) {
        var s = '<rect x="70" y="10" width="180" height="370" rx="32" fill="' + INK + '"/><rect x="84" y="44" width="152" height="296" rx="14" fill="#eaf6ff"/>' +
          '<defs><clipPath id="mo_cmaDc"><rect id="mo_cmaDr" x="84" y="80" width="0" height="120"/></clipPath></defs>' +
          '<g clip-path="url(#mo_cmaDc)">' + txt(160, 172, "911", 76, INK) + '</g>' +
          '<circle id="mo_cmaPb" cx="160" cy="280" r="36" fill="' + GREEN + '"/><path d="M144 266 q-4 18 14 32 q14 10 20 4 l-6 -10 q-6 4 -12 -4 q-8 -10 -4 -14 l-8 -8 Z" fill="#ffffff"/>' +
          '<g id="mo_cmaPw" opacity="0"><path d="M262 120 q24 30 0 60 M282 100 q40 50 0 100" fill="none" stroke="' + GREEN + '" stroke-width="9" stroke-linecap="round"/>' +
          '<path d="M58 120 q-24 30 0 60 M38 100 q-40 50 0 100" fill="none" stroke="' + GREEN + '" stroke-width="9" stroke-linecap="round"/></g>';
        u.insertAdjacentHTML("beforeend", '<div class="mo mo-right" id="mo_cmaPh" style="top:' + (o.y || 420) + 'px"><div class="mo-paper" id="mo_cmaPhIn" style="padding:10px 10px 8px;width:320px">' +
          '<svg viewBox="0 0 320 390" style="position:static;display:block;width:300px;height:366px;margin:0 auto">' + s + '</svg><span class="mo-lbl" style="font-size:34px;padding-top:4px">CALL FROM<br>OUTSIDE</span></div></div>');
        st.cmp = { on: false, busy: 0 };
      }
      var P = st.cmp;
      PF.S("#mo_cmaDr", { attr: { width: 0 } }, t - 0.02); PF.S("#mo_cmaPw", { opacity: 0 }, t - 0.02);
      PF.O("#mo_cmaPh", 0, 1, t, 0.06); popIn("#mo_cmaPhIn", t, 8, 2); P.on = true;
      PF.S("#mo_cmaDr", { attr: { width: 52 } }, t + 0.25); PF.S("#mo_cmaDr", { attr: { width: 94 } }, t + 0.45); PF.S("#mo_cmaDr", { attr: { width: 152 } }, t + 0.65);
      tl.fromTo("#mo_cmaPhIn", { y: 0 }, { y: 6, duration: 0.05, yoyo: true, repeat: 5, ease: "none", immediateRender: false }, t + 0.25);
      PF.O("#mo_cmaPw", 0, 1, t + 0.85, 0.05);
      var nw = Math.max(1, Math.floor((end - t - 1.1) / 0.4));
      tl.fromTo("#mo_cmaPw", { opacity: 1 }, { opacity: 0.2, duration: 0.2, ease: "none", yoyo: true, repeat: 2 * nw - 1, immediateRender: false }, t + 0.9);
      tl.fromTo("#mo_cmaPb", { attr: { r: 36 } }, { attr: { r: 42 }, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 2 * nw - 1, immediateRender: false }, t + 0.9);
      P.busy = t + 0.9;
      R.dirty("cmphone", function (tt, d) { if (P.on) PF.O("#mo_cmaPh", 1, 0, Math.max(tt, P.busy), d ? 0.18 : 0.01); P.on = false; });
      return null;
    }
    if (S.on) return null;
    PF.S("#mo_cmaYd", { opacity: 1 }, t);
    tl.fromTo("#mo_cmaYdIn", { attr: { transform: "translate(1300 0)" } }, { attr: { transform: "translate(0 0)" }, duration: 0.36, ease: "power3.out", immediateRender: false }, t);
    PF.XY(Hh.p + "float", { ty: -24 }, t + 0.05, 0.12, "power2.out", 3);
    PF.punch(t + 0.32, 1.025); shake(t + 0.34, 0.16, 6);
    Hh.puff(t + 0.6); faceSet(t + 0.3, "smile");
    S.on = true;
    R.dirty("cmout", function (tt, d) { if (!S.on) return; S.on = false;
      if (d) { tl.fromTo("#mo_cmaYdIn", { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(-1300 0)" }, duration: 0.34, ease: "power3.in", immediateRender: false }, tt); tt += 0.35; }
      PF.S("#mo_cmaYd", { opacity: 0 }, tt); PF.S("#mo_cmaYdIn", { attr: { transform: "translate(1300 0)" } }, tt + 0.01); });
    return null;
  };

  // ================= NEVRACAJ SA, NECAKAJ
  function stuffIcon(k) {
    if (k === 0) return '<path d="M70 190 Q 60 120 110 110 L120 80 L140 106 L160 106 L180 80 L190 110 Q 240 120 230 190 Z" fill="#7d848e" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<circle cx="130" cy="140" r="7" fill="#f2c94c"/><circle cx="170" cy="140" r="7" fill="#f2c94c"/><path d="M150 152 l-8 8 h16 Z" fill="#e06d7a"/><path d="M230 180 q40 -10 30 -60" fill="none" stroke="#7d848e" stroke-width="14" stroke-linecap="round"/>';
    if (k === 1) return '<rect x="80" y="80" width="140" height="94" rx="8" fill="#3b4552" stroke="' + INK + '" stroke-width="6"/><rect x="92" y="92" width="116" height="70" fill="#7cc4f2"/><path d="M56 178 H244 L232 198 H68 Z" fill="#9aa1aa" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
    return '<rect x="84" y="100" width="132" height="100" rx="14" fill="#c96a12" stroke="' + INK + '" stroke-width="6"/><path d="M120 100 V80 Q 150 62 180 80 V100" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="M84 140 H216" stroke="#9c4b0a" stroke-width="6"/><rect x="140" y="132" width="20" height="18" rx="4" fill="#f2c94c"/>';
  }
  M.cmno = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero, p = Hh.p, a0 = C().arms0, end = t1 || t + 3;
    buildYard();
    if (!st.cmn) {
      var s = '<rect width="900" height="270" fill="#eef1f7"/>';
      [0, 1, 2].forEach(function (k) { s += '<g transform="translate(' + (k * 300) + ' 0)">' + stuffIcon(k) + '<g id="mo_cmaNk' + k + '" opacity="0">' + xmark(150, 140, 78) + '</g></g>'; });
      var w = '<rect width="300" height="260" fill="#eef1f7"/><path d="M90 30 H210 M90 230 H210" stroke="#6e4526" stroke-width="16" stroke-linecap="round"/>' +
        '<path d="M100 38 Q 100 110 150 130 Q 200 110 200 38 Z M100 222 Q 100 150 150 130 Q 200 150 200 222 Z" fill="#dff1fb" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
        '<path d="M120 60 Q 150 100 180 60 Z" fill="#f2c94c"/><path d="M110 220 Q 150 180 190 220 Z" fill="#f2c94c"/><path d="M150 112 V200" stroke="#f2c94c" stroke-width="5" stroke-dasharray="8 8"/>' +
        '<g id="mo_cmaWx" opacity="0">' + xmark(150, 130, 84) + '</g>';
      u.insertAdjacentHTML("beforeend",
        '<div class="mo" id="mo_cmaNs" style="top:' + (o.y || 1110) + 'px"><div class="mo-paper" id="mo_cmaNsIn" style="padding:10px;width:900px">' +
        '<svg viewBox="0 0 900 270" style="position:static;display:block;width:900px;height:270px">' + s + '</svg></div></div>' +
        '<div class="mo" id="mo_cmaNw" style="top:' + (o.y || 1110) + 'px"><div class="mo-paper" id="mo_cmaNwIn" style="padding:10px 26px 10px 10px;width:860px;display:flex;align-items:center">' +
        '<svg viewBox="0 0 300 260" style="position:static;display:block;width:300px;height:260px;flex:none">' + w + '</svg>' +
        '<div style="font-family:Pop;font-weight:600;font-size:64px;line-height:1.05;color:' + RED + ';text-align:center;flex:1">DON\'T WAIT FOR SYMPTOMS</div></div></div>');
      st.cmn = { door: false, s: false, w: false, busy: 0 };
    }
    var S = st.cmn;
    function reg() { R.dirty("cmno", function (tt, d) { var q = d ? 0.18 : 0.01, ta = Math.max(tt, S.busy);
      if (S.door) PF.O("#mo_cmaNx,#mo_cmaNt", 1, 0, ta, q); if (S.s) PF.O("#mo_cmaNs", 1, 0, ta, q); if (S.w) PF.O("#mo_cmaNw", 1, 0, ta, q); S.door = S.s = S.w = false; }); }
    if (mode === "door") {
      Hh.move(-60, 0, -6, t, 0.3, "power2.out"); Hh.look(-14, 0, t, 0.15); Hh.arm("L", 75, t, 0.3, "power2.out");
      slam("#mo_cmaNx", t + 0.35, "230 1150"); PF.punch(t + 0.5, 1.035); shake(t + 0.5, 0.2, 8);
      PF.O("#mo_cmaNt", 0, 1, t + 0.45, 0.05);
      tl.fromTo("#mo_cmaNt", { scale: 0.3, svgOrigin: "192 900" }, { scale: 1, svgOrigin: "192 900", duration: 0.28, ease: "back.out(2.2)", immediateRender: false }, t + 0.45);
      var tb = Math.min(t + 0.75, end - 0.3);
      Hh.move(0, 0, 0, tb, 0.3, "power2.inOut"); Hh.arm("L", a0[0], tb, 0.3); Hh.look(0, 0, tb + 0.1, 0.2);
      faceSet(t + 0.5, "shocked");
      S.door = true; S.busy = t + 0.8; reg();
      return null;
    }
    if (mode === "pets") {
      PF.S("#mo_cmaNk0,#mo_cmaNk1,#mo_cmaNk2", { opacity: 0 }, t - 0.02);
      PF.O("#mo_cmaNs", 0, 1, t, 0.06); popIn("#mo_cmaNsIn", t, -4, -1); S.s = true;
      [0, 1, 2].forEach(function (k) { var tk = t + 0.3 + k * 0.32; slam("#mo_cmaNk" + k, tk, (k * 300 + 150) + " 140"); PF.punch(tk + 0.15, 1.025); });
      faceSet(t + 0.1, "worried");
      S.busy = t + 1.3; reg();
      return null;
    }
    if (mode === "wait") {
      if (S.s) { PF.O("#mo_cmaNs", 1, 0, Math.max(t - 0.1, S.busy), 0.1); S.s = false; }
      PF.S("#mo_cmaWx", { opacity: 0 }, t - 0.02);
      PF.O("#mo_cmaNw", 0, 1, t, 0.06); popIn("#mo_cmaNwIn", t, 4, 1); S.w = true;
      slam("#mo_cmaWx", t + 0.35, "150 130"); PF.punch(t + 0.5, 1.03); shake(t + 0.5, 0.16, 6);
      S.busy = t + 0.6; reg();
      return null;
    }
    return null;
  };

  // ================= HASICI: KYM NEPOVEDIA, ZE JE BEZPECNE
  M.cmsafe = function (t, mode, t1, o) {
    o = o || {}; var S = buildYard(), Hh = C().hero, end = t1 || t + 3;
    if (!st.cmq) st.cmq = { on: false, ok: false };
    var Q = st.cmq;
    if (mode === "ok") {
      slam("#mo_cmaSf", t, "230 1140"); PF.punch(t + 0.15, 1.03);
      faceSet(t + 0.1, "happy");
      Q.ok = true;
      return null;
    }
    PF.S("#mo_cmaTk,#mo_cmaW", { opacity: 1 }, t);
    PF.X("mo_cmaTkIn", { tx: 0 }, t, 0.6, "power2.out");
    PF.XY("mo_cmaTkIn", { ty: -6, r: -0.6 }, t + 0.6, 0.08, "sine.inOut", 3);
    shake(t + 0.6, 0.16, 6);
    var TE = Math.max(t + 1, TOT() - 1.5), n = Math.max(1, Math.floor((TE - t) / 0.5));
    tl.fromTo("#mo_cmaLr", { opacity: 1 }, { opacity: 0.25, duration: 0.25, ease: "none", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t);
    tl.fromTo("#mo_cmaLb", { opacity: 0.25 }, { opacity: 1, duration: 0.25, ease: "none", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t);
    tl.fromTo("#mo_cmaWr", { opacity: 0 }, { opacity: 0.16, duration: 0.25, ease: "none", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t + 0.25);
    tl.fromTo("#mo_cmaWb", { opacity: 0.12 }, { opacity: 0, duration: 0.25, ease: "none", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t + 0.25);
    Hh.look(14, 0, t + 0.2, 0.15); Hh.look(0, 0, Math.min(t + 1.0, end - 0.2), 0.2);
    Q.on = true;
    R.dirty("cmsafe", function (tt, d) { if (!Q.on) return; Q.on = false; var q = d ? 0.2 : 0.01;
      PF.O("#mo_cmaTk,#mo_cmaW", 1, 0, tt, q); PF.X("mo_cmaTkIn", { tx: 900 }, tt + q + 0.01, 0);
      if (Q.ok) { PF.O("#mo_cmaSf", 1, 0, tt, q); Q.ok = false; } });
    return null;
  };

  // ================= PRIEREZ DOMU (velka karta)
  var HA = [[345, 330], [515, 330], [430, 540]];
  M.cmhouse = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), end = t1 || t + 3, i;
    if (!st.cmu) {
      var s = '<rect width="860" height="720" fill="#1b2547"/>';
      s += '<circle cx="760" cy="90" r="34" fill="#f4f1d8"/>';
      s += '<path d="M30 260 L430 40 L830 260 Z" fill="#3b2f4a" stroke="#ffffff" stroke-width="8" stroke-linejoin="round"/>';
      s += '<rect x="70" y="260" width="720" height="430" fill="#f3e6d0" stroke="#4d3a52" stroke-width="10"/>';
      s += '<path d="M70 470 H790" stroke="#4d3a52" stroke-width="12"/>';
      // horne poschodie: spalna L, chodba, spalna P
      s += '<path d="M330 260 V380 M530 260 V380" stroke="#4d3a52" stroke-width="10"/><rect x="80" y="270" width="248" height="196" fill="#d9e2f2"/><rect x="532" y="270" width="248" height="196" fill="#d9e2f2"/>';
      s += '<path d="M360 466 L500 300" stroke="#a9805a" stroke-width="14"/><path d="M372 452 h22 M396 424 h22 M420 396 h22 M444 368 h22 M468 340 h22" stroke="#a9805a" stroke-width="8"/>';
      var bed = function (x, flip) { return '<rect x="' + x + '" y="400" width="200" height="50" rx="10" fill="#8a5a34"/><rect x="' + x + '" y="380" width="200" height="36" rx="12" fill="#6f8fd8"/>' +
        '<circle cx="' + (flip ? x + 170 : x + 30) + '" cy="378" r="24" fill="#e3ae82" stroke="#a96f45" stroke-width="4"/><rect x="' + (flip ? x + 140 : x) + '" y="372" width="60" height="14" rx="6" fill="#ffffff" opacity="0.8"/>' +
        '<path d="M' + (flip ? x + 160 : x + 20) + ' 378 q6 4 12 0 M' + (flip ? x + 172 : x + 32) + ' 378 q6 4 12 0" stroke="' + INK + '" stroke-width="3" fill="none"/>'; };
      s += bed(104, false) + bed(556, true);
      var zz = function (x, y, sc) { return '<path d="M' + x + ' ' + y + ' h' + (18 * sc) + ' l' + (-18 * sc) + ' ' + (22 * sc) + ' h' + (18 * sc) + '" fill="none" stroke="#3f7fbf" stroke-width="' + (5 * sc).toFixed(1) + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
      s += '<g id="mo_cmaZ0">' + zz(150, 320, 1) + zz(176, 292, 1.3) + '</g><g id="mo_cmaZ1">' + zz(690, 320, 1) + zz(716, 292, 1.3) + '</g>';
      // prizemie: obyvacka + kotol
      s += '<rect x="80" y="480" width="700" height="200" fill="#efe0c4"/><rect x="120" y="590" width="220" height="80" rx="18" fill="#c96a12"/><rect x="120" y="560" width="220" height="44" rx="16" fill="#e0843a"/>' +
        '<rect x="680" y="530" width="90" height="150" rx="8" fill="#c9ccd1" stroke="#7d848e" stroke-width="5"/><circle cx="725" cy="610" r="10" fill="#5aa9ff"/>';
      s += '<rect id="mo_cmaHr" x="80" y="680" width="700" height="0" fill="#8f98ad" opacity="0.55"/>';
      HA.forEach(function (q, k) { s += '<circle id="mo_cmaHp' + k + '" cx="' + q[0] + '" cy="' + q[1] + '" r="40" fill="none" stroke="' + GREEN + '" stroke-width="8" opacity="0"/>' +
        '<g transform="translate(' + q[0] + ' ' + q[1] + ')"><g id="mo_cmaHa' + k + '" opacity="0">' + alarmIcon(0.62) + '</g></g>'; });
      u.insertAdjacentHTML("beforeend", '<div class="mo" id="mo_cmaHo" style="top:' + (o.y || 390) + 'px"><div class="mo-paper" id="mo_cmaHoIn" style="padding:12px 12px 6px;width:860px">' +
        '<svg viewBox="0 0 860 720" style="position:static;display:block;width:860px;height:720px">' + s + '</svg>' +
        '<div id="mo_cmaHl" style="font-family:Pop;font-weight:600;font-size:52px;line-height:1.1;color:' + GREEN + ';padding:8px 0 6px;opacity:0">ALARMS OUTSIDE SLEEPING AREAS</div></div></div>');
      st.cmu = { on: false, busy: 0 };
    }
    var S = st.cmu;
    if (!mode) {
      PF.S("#mo_cmaHr", { attr: { y: 680, height: 0 } }, t - 0.02);
      PF.S("#mo_cmaHa0,#mo_cmaHa1,#mo_cmaHa2,#mo_cmaHp0,#mo_cmaHp1,#mo_cmaHp2,#mo_cmaHl", { opacity: 0 }, t - 0.02);
      PF.O("#mo_cmaHo", 0, 1, t, 0.06); popIn("#mo_cmaHoIn", t, -5, -1); S.on = true; PF.S("#mo_cmaAlS", { opacity: 0 }, t);
      var dz = Math.max(1, Math.min(10, (t1 || t + 4) + 5 - t)), nz = Math.max(1, Math.floor(dz / 0.8));
      tl.fromTo("#mo_cmaZ0,#mo_cmaZ1", { y: 0, opacity: 1 }, { y: -18, opacity: 0.3, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 2 * nz - 1, immediateRender: false }, t + 0.2);
      S.busy = t + 0.4;
      R.dirty("cmhouse", function (tt, d) { if (S.on) { var th = Math.max(tt, S.busy); PF.O("#mo_cmaHo", 1, 0, th, d ? 0.2 : 0.01); PF.S("#mo_cmaAlS", { opacity: 1 }, th + 0.02); } S.on = false; });
      return null;
    }
    if (mode === "haze") {
      tl.fromTo("#mo_cmaHr", { attr: { y: 680, height: 0 } }, { attr: { y: 270, height: 410 }, duration: 1.0, ease: "power1.inOut", immediateRender: false }, t);
      tl.fromTo("#mo_cmaHoIn", { x: -5 }, { x: 5, duration: 0.05, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t + 0.8);
      PF.S("#mo_cmaHoIn", { x: 0 }, t + 1.0);
      S.busy = Math.max(S.busy, t + 1.0);
      return null;
    }
    if (mode === "alarms") {
      HA.forEach(function (q, k) { var ta = t + k * 0.22; slam("#mo_cmaHa" + k, ta, "0 0"); PF.punch(ta + 0.15, 1.02); });
      S.busy = Math.max(S.busy, t + 0.8);
      return null;
    }
    if (mode === "ok") {
      HA.forEach(function (q, k) { var sel = "#mo_cmaHp" + k, nr = Math.max(1, Math.floor((end - t - 0.3) / 0.5));
        PF.S(sel, { opacity: 1 }, t);
        tl.fromTo(sel, { attr: { r: 30 }, opacity: 1 }, { attr: { r: 70 }, opacity: 0, duration: 0.5, ease: "power1.out", repeat: nr - 1, immediateRender: false }, t + k * 0.1); });
      tl.fromTo("#mo_cmaHr", { opacity: 0.55 }, { opacity: 0.25, duration: 0.5, ease: "power1.out", immediateRender: false }, t);
      PF.O("#mo_cmaHl", 0, 1, t, 0.1);
      tl.fromTo("#mo_cmaHl", { scale: 0.6 }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, t);
      S.busy = Math.max(S.busy, t + 0.5);
      return null;
    }
    return null;
  };
})();
