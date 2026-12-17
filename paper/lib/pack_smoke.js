// pack_smoke.js - momenty pre video 047 Smoke At Night (vsetky id zacinaju mo_smoke)
// smroom  "" = tmava spalna od snimku 0 (okno, dvere, hlasic na strope s blikajucou LED a cervenym svetlom, postel, hrdina lezi pod perinou); bez dirty
//         "blare" = velke kruhy z hlasica + cerveny zablesk; "bolt" = hrdina sa prudko posadi, perina spadne (dirty "pose" vrati lezanie)
//         "smoke" = dym spod dveri + vrstva dymu pod stropom (dirty "smsmoke"); "sniff" = privonia, pozrie k dverom
//         "roll" = skotuli sa z postele; "window" = dvere cervene s X, zelena sipka k oknu, okno sa otvori, hrdina ukaze (dirty "smwin")
//         "back" = spat v spalni, usmev; "outro" = upratanie balicka kariet pred navratom na hook
// smface  vyraz tvare bez pohybu kamery (dirty "face")
// smhero  "lookup" = pozrie hore na casovac (dirty "look"); "nod" = prikyvne hlavou
// smtimer "" = karta LESS THAN 2:00, odpocitava 1 s za sekundu; "mini" = zmensi sa do laveho horneho rohu (dirty "smtimer")
// smslots "" = styri prazdne ocislovane policka (dirty "smslots")
// smcrawl panel: chodba z boku, vlastna kreslena postavicka sa plazi pod dymom; "sink" = dym klesne, pas CLEAN AIR (dirty "smcrawl")
// smdoor  panel: dvere zblizka; "palm" = ruka prijde dlanou; "back" = otoci sa na chrbat ruky; "touch" = dotkne sa dveri, teplomer;
//         "hot" = dvere zhavia, ruka ucukne; "fire" = dvere priesvitne, za nimi plamene; "x" = velke cervene X (dirty "smdoor")
// smplan  panel: podorys bytu zhora; "run" = postavicka bezi von a troje dvere sa za nou zabuchnu (dirty "smplan")
// smtest  panel: delena obrazovka DOOR CLOSED / DOOR OPEN; "close", "cool" (UNDER 100°F), "open" (dym), "hot" (1000°F+) (dirty "smtest")
// smlawn  svet: nocny travnik, dymiaci dom, schranka; hrdina pribehne; "stop" = velka stopka na dverach domu (dirty "smlawn")
// smdeck  styri karty krokov sa poskladaju vpravo (dirty "smdeck")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake, uid = H.uid;
  var INK = "#2b2320", RED = "#d9483b", GRN = "#3fbf6a", SK = "#b97a4d", SKD = "#9a6038", SKL = "#d39a6c", PJ = "#c0504d", PJD = "#9a3b39", HAIR = "#2b1a12";
  var SP = { tx: 0, ty: 0, s: 1, r: 0 };                   // sedi v posteli
  var LP = { tx: 40, ty: -90, s: 1, r: -90 };              // lezi, hlava na vankusi (snimok 0 = posledny)
  function TOT() { return PF.VO.total || 30; }
  function loopTo(sel, from, to, per, t0, t1) {
    if (!(PF.VO.total > 0)) return;
    var a = t0 || 0, b = t1 || TOT(), p = t1 ? per : PF.loopPeriod(per), n = Math.max(1, Math.round((b - a) / p));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: p, ease: "none", repeat: n - 1, immediateRender: false }), a);
  }
  function yoyo(sel, from, to, per, t0, t1) {
    if (!(PF.VO.total > 0)) return;
    var a = t0 || 0, b = t1 || TOT(), p = t1 ? per : PF.loopPeriod(per), n = Math.max(1, Math.round((b - a) / p));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), a);
  }
  function swing(sel, a, b, per, t0, t1) {                // kyvanie cez attr transform (funguje aj vo vnorenych skupinach)
    var n = Math.max(2, Math.round((t1 - t0) / (per / 2)));
    tl.fromTo(sel, { attr: { transform: "rotate(" + a + ")" } }, { attr: { transform: "rotate(" + b + ")" }, duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: n - 1, immediateRender: false }, t0);
  }
  function flash(t, a) { tl.fromTo("#mo_flash", { opacity: a || 0.7 }, { opacity: 0, duration: 0.25, ease: "power1.out", immediateRender: false }, t); }
  function pop(sel, t, s0, ox, oy) {
    tl.fromTo(sel, { scale: s0 || 0.3, svgOrigin: ox + " " + oy }, { scale: 1, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, t);
  }
  function panelIn(id, t, cx, cy) {                       // kruhove odhalenie panelu (celej obrazovky)
    PF.S("#" + id, { opacity: 1 }, t);
    tl.fromTo("#" + id, { clipPath: "circle(0px at " + cx + "px " + cy + "px)" }, { clipPath: "circle(2300px at " + cx + "px " + cy + "px)", duration: 0.38, ease: "power1.in", immediateRender: false }, t);
    PF.S("#" + id, { clipPath: "none" }, t + 0.4);
  }
  function hero() { return C().hero; }
  function fmt(s) { s = Math.max(0, s); var r = s % 60; return "<i>" + Math.floor(s / 60) + "</i>:<i>" + Math.floor(r / 10) + "</i><i>" + (r % 10) + "</i>"; }
  function txt(x, y, s, size, col, extra) {
    return '<text x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + size + 'px;text-anchor:middle;fill:' + col + ';' + (extra || "") + '">' + s + '</text>';
  }

  // ================= SPALNA (od snimku 0)
  function buildRoom() {
    if (st.smr) return st.smr;
    var Hh = hero(), p = Hh.p, m = "", f = "", i, stars = "", sm = "";
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_smokeWallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2846"/><stop offset="1" stop-color="#161c31"/></linearGradient>');
    m += '<rect x="-600" y="-700" width="2280" height="2900" fill="url(#mo_smokeWallG)"/>';
    m += '<rect x="-600" y="-700" width="2280" height="1104" fill="#121729"/><rect x="-600" y="402" width="2280" height="10" fill="#2c3657"/>';
    // okno vlavo
    for (i = 0; i < 7; i++) stars += '<circle cx="' + (90 + (i * 37) % 190) + '" cy="' + (510 + (i * 71) % 300) + '" r="' + (i % 2 ? 3 : 4) + '" fill="#e9e4c8" opacity="0.8"/>';
    m += '<rect x="48" y="458" width="264" height="404" rx="10" fill="#3a4566"/><rect x="66" y="476" width="228" height="368" fill="#1d2a52"/>' + stars +
      '<circle cx="136" cy="566" r="36" fill="#efe9c8"/><circle cx="152" cy="556" r="32" fill="#1d2a52"/>' +
      '<rect id="mo_smokeWinO" x="66" y="476" width="228" height="368" fill="#8fc6ef" opacity="0"/>' +
      '<g id="mo_smokeWsL"><rect x="70" y="480" width="110" height="360" fill="#2d3f72" fill-opacity="0.45" stroke="#5f6c8e" stroke-width="10"/><path d="M70 660 H180" stroke="#5f6c8e" stroke-width="8"/></g>' +
      '<g id="mo_smokeWsR"><rect x="180" y="480" width="110" height="360" fill="#2d3f72" fill-opacity="0.45" stroke="#5f6c8e" stroke-width="10"/><path d="M180 660 H290" stroke="#5f6c8e" stroke-width="8"/></g>' +
      '<rect id="mo_smokeWinG" x="42" y="452" width="276" height="416" rx="14" fill="none" stroke="#4fd97a" stroke-width="14" opacity="0"/>';
    // dvere vpravo
    m += '<rect x="782" y="472" width="236" height="666" fill="#2a1f1a"/>' +
      '<rect x="796" y="486" width="208" height="644" fill="#5e4332"/><rect x="818" y="512" width="164" height="262" fill="none" stroke="#4a3426" stroke-width="8"/>' +
      '<rect x="818" y="802" width="164" height="300" fill="none" stroke="#4a3426" stroke-width="8"/><circle cx="826" cy="806" r="15" fill="#c9a25a"/>' +
      '<rect id="mo_smokeDG" x="796" y="486" width="208" height="644" fill="#ff4a2a" opacity="0"/>' +
      '<rect x="796" y="1128" width="208" height="9" fill="#07090f"/>' +
      '<g id="mo_smokeDX" opacity="0"><path d="M836 650 L964 970 M964 650 L836 970" stroke="#fbf5ea" stroke-width="44" stroke-linecap="round"/>' +
      '<path d="M836 650 L964 970 M964 650 L836 970" stroke="' + RED + '" stroke-width="26" stroke-linecap="round"/></g>';
    // podlaha + postel (zadna cast)
    m += '<rect x="-600" y="1420" width="2280" height="1300" fill="#131824"/>';
    m += '<rect x="-24" y="736" width="124" height="740" rx="26" fill="#43365a"/><rect x="-4" y="770" width="84" height="300" rx="16" fill="#52436c"/>';
    m += '<rect x="984" y="900" width="112" height="576" rx="22" fill="#43365a"/>';
    m += '<ellipse cx="205" cy="1082" rx="168" ry="60" fill="#cdd4e2"/><path d="M80 1072 q120 -26 250 0" fill="none" stroke="#b4bccd" stroke-width="6"/>';
    // dym spod dveri
    m += '<g id="mo_smokeDP" opacity="0">' + [0, 1, 2, 3].map(function (k) {
      return '<ellipse id="mo_smokeDP' + k + '" cx="' + (826 + k * 50) + '" cy="1112" rx="46" ry="30" fill="#8a909e" opacity="0.8"/>'; }).join("") + '</g>';
    // dym pod stropom
    for (i = 0; i < 16; i++) sm += '<ellipse cx="' + (-700 + i * 200) + '" cy="548" rx="150" ry="62" fill="#5f6677"/><ellipse cx="' + (-610 + i * 200) + '" cy="476" rx="120" ry="48" fill="#737a8b"/>';
    m += '<g id="mo_smokeSm" opacity="0"><g id="mo_smokeSmM"><rect x="-700" y="404" width="3200" height="130" fill="#5f6677"/>' + sm + '</g></g>';
    // hlasic na strope
    m += '<g id="mo_smokeRl" opacity="0.9"><path d="M530 430 A90 90 0 0 0 710 430" fill="none" stroke="#ff6a5a" stroke-width="8" stroke-linecap="round"/></g>' +
      '<g id="mo_smokeRb" opacity="0"><path d="M520 430 A100 100 0 0 0 720 430" fill="none" stroke="#ff6a5a" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M470 430 A150 150 0 0 0 770 430" fill="none" stroke="#ff6a5a" stroke-width="9" stroke-linecap="round" opacity="0.7"/></g>' +
      '<rect x="560" y="404" width="120" height="18" rx="6" fill="#e6e8e2"/><ellipse cx="620" cy="424" rx="54" ry="14" fill="#cfd2cc"/>' +
      '<circle id="mo_smokeLed" cx="648" cy="426" r="8" fill="#ff3b30"/>';
    // popredie: perina, matrac, celo postele, noc, cervene svetlo, vykricniky, sipka
    f += '<g id="mo_smokeBed"><g id="mo_smokeBl"><path d="M300 1440 L300 950 Q300 812 430 808 L930 815 Q1010 819 1010 930 L1010 1440 Z" fill="#4e68ad"/>' +
      '<path d="M340 960 Q650 930 990 960 M330 1050 Q650 1020 1000 1050" stroke="#6b84c4" stroke-width="8" fill="none"/></g>' +
      '<rect x="30" y="1128" width="1020" height="58" rx="22" fill="#dfe4ee"/>' +
      '<rect x="18" y="1176" width="1044" height="306" rx="24" fill="#5b4a78"/><path d="M60 1262 H1020" stroke="#4b3c66" stroke-width="8"/></g>';
    f += '<rect id="mo_smokeNt" x="-600" y="-700" width="2280" height="2900" fill="#0a0f2e" opacity="0.2"/>';
    f += '<g id="mo_smokeStrW"><rect id="mo_smokeStr" x="-600" y="-700" width="2280" height="2900" fill="#ff2a1a" opacity="0"/></g>';
    f += '<g id="mo_smokeEx" opacity="0">' + txt(300, 650, "!", 150, "#ffd34d") + txt(790, 650, "!", 150, "#ffd34d") + '</g>';
    f += '<g id="mo_smokeArW" opacity="0"><path id="mo_smokeAr" d="M790 600 Q560 440 330 600" fill="none" stroke="#4fd97a" stroke-width="24" stroke-linecap="round"/>' +
      '<g id="mo_smokeArH" opacity="0" transform="translate(330 600) rotate(146)"><path d="M-40 -34 L16 0 L-40 34" fill="none" stroke="#4fd97a" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/></g></g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_smokeRoom">' + m + '</g><g id="mo_smokeLawnW"></g>');
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_smokeFront">' + f + '</g>');
    PF.P("mo_smokeBl", 650, 1440, {});
    PF.P("mo_smokeWsL", 66, 660, {}); PF.P("mo_smokeWsR", 294, 660, {});
    // nekonecne slucky: LED, cervene svetlo, male kruhy, dym pod stropom
    loopTo("#mo_smokeLed", { opacity: 1 }, { opacity: 0.15 }, 0.6);
    loopTo("#mo_smokeStr", { opacity: 0.17 }, { opacity: 0 }, 0.6);
    loopTo("#mo_smokeRl", { scale: 0.35, opacity: 0.95, svgOrigin: "620 430" }, { scale: 1.25, opacity: 0 }, 0.6);
    loopTo("#mo_smokeSmM", { x: 0 }, { x: -400 }, 5);
    PF.X(p + "float", LP, 0, 0);
    Hh.arm("L", 5, 0, 0.01); Hh.arm("R", -5, 0, 0.01);
    // snimok 0: vlastne zavrete oci (prekryv v hlave), ovladane len tymto balickom -> plati aj na 1. snimku
    var hc = document.querySelector("#" + p + "head circle[r='165']"), skc = hc ? hc.getAttribute("fill") : SK;
    document.getElementById(p + "eyesCl").insertAdjacentHTML("afterend", '<g id="mo_smokeSlp"><circle cx="484" cy="832" r="42" fill="' + skc + '"/><circle cx="596" cy="832" r="42" fill="' + skc + '"/>' +
      '<path d="M454 834 Q 484 856 514 834 M566 834 Q 596 856 626 834" fill="none" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/></g>');
    Hh.shadow(false, 0);
    st.smr = 1;
    return st.smr;
  }
  function poseReg() {                                     // navrat do lezania pod perinou (snimok 0)
    var Hh = hero(), p = Hh.p, a0 = C().arms0;
    R.dirty("pose", function (tt, d) {
      PF.X(p + "float", LP, tt, d ? 0.3 : 0); Hh.arm("L", 5, tt, d ? 0.3 : 0.01); Hh.arm("R", -5, tt, d ? 0.3 : 0.01);
      PF.X("mo_smokeBl", { sy: 1 }, tt, d ? 0.3 : 0); Hh.look(0, 0, tt, 0);
      PF.S("#mo_smokeSlp", { opacity: 1 }, tt + (d ? 0.2 : 0));
    });
  }
  function faceReg() { R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function sit(t) { var Hh = hero(), a0 = C().arms0; PF.X(Hh.p + "float", SP, t, 0); Hh.arm("L", a0[0], t, 0.01); Hh.arm("R", a0[1], t, 0.01); }

  M.smroom = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); var Hh = hero(), p = Hh.p;
    if (mode === "blare") {
      PF.S("#mo_smokeRb", { opacity: 1 }, t);
      tl.fromTo("#mo_smokeRb", { scale: 0.3, opacity: 1, svgOrigin: "620 430" }, { scale: 2.1, opacity: 0, duration: 0.45, ease: "power1.out", repeat: 2, immediateRender: false }, t);
      PF.S("#mo_smokeRb", { opacity: 0 }, t + 1.4);
      tl.fromTo("#mo_smokeNt", { attr: { fill: "#7a0d08" }, opacity: 0.45 }, { attr: { fill: "#0a0f2e" }, opacity: 0.2, duration: 0.4, ease: "power1.out", immediateRender: false }, t);
      PF.punch(t, 1.03); shake(t, 0.3, 6);
      return null;
    }
    if (mode === "bolt") {                                 // prudko sa posadi
      PF.X(p + "float", SP, t, 0.3, "back.out(1.5)");
      PF.X("mo_smokeBl", { sy: 0.48 }, t + 0.05, 0.3, "power2.out");
      PF.S("#mo_smokeSlp", { opacity: 0 }, t);
      Hh.arm("L", 125, t, 0.15); Hh.arm("R", -125, t, 0.15);
      Hh.arm("L", 40, t + 0.55, 0.25); Hh.arm("R", -40, t + 0.55, 0.25);
      R.setFace(t, "shocked"); faceReg(); poseReg();
      PF.S("#mo_smokeEx", { opacity: 1 }, t + 0.15);
      pop("#mo_smokeEx", t + 0.15, 0.2, 540, 600);
      PF.O("#mo_smokeEx", 1, 0, t + 0.9, 0.15);
      flash(t + 0.12, 0.35); PF.punch(t + 0.25, 1.04); shake(t + 0.25, 0.25, 8);
      return null;
    }
    if (mode === "smoke") {
      PF.O("#mo_smokeSm", 0, 1, t, 0.5);
      tl.fromTo("#mo_smokeSm", { x: 900 }, { x: 0, duration: 1.3, ease: "power2.out", immediateRender: false }, t);
      PF.O("#mo_smokeDP", 0, 1, t, 0.2);
      [0, 1, 2, 3].forEach(function (k) {
        loopTo("#mo_smokeDP" + k, { y: 0, scale: 0.6, opacity: 0.9, svgOrigin: (826 + k * 50) + " 1112" }, { y: -150, scale: 1.6, opacity: 0 }, 1.1, t + k * 0.25, TOT());
      });
      R.dirty("smsmoke", function (tt, d) { PF.O("#mo_smokeSm", 1, 0, tt, d ? 0.25 : 0.01); PF.O("#mo_smokeDP", 1, 0, tt, d ? 0.25 : 0.01); });
      return null;
    }
    if (mode === "sniff") {
      Hh.look(14, -2, t, 0.15);
      PF.XY(p + "float", { ty: -14 }, t, 0.1, "sine.inOut", 3);
      R.setFace(t + 0.2, "worried"); faceReg();
      R.dirty("look", function (tt, d) { Hh.look(0, 0, tt, d ? 0.2 : 0); });
      return null;
    }
    if (mode === "roll") {                                 // skotuli sa z postele doprava dole
      Hh.look(0, 0, t, 0.1);
      PF.X(p + "float", { tx: 60, ty: -60, r: 30 }, t, 0.2, "power1.out");
      PF.X(p + "float", { tx: 420, ty: 520, r: 110 }, t + 0.2, 0.32, "power2.in");
      PF.X("mo_smokeBl", { sy: 0.4 }, t + 0.1, 0.3);
      shake(t + 0.5, 0.2, 7);
      return null;
    }
    if (mode === "window") {                               // dvere su horuce -> druha cesta von: okno
      R.clean("smdoor", t - 0.02, 0.01);
      sit(t - 0.02);
      PF.O("#mo_smokeDG", 0, 0.55, t - 0.02, 0.2);
      tl.fromTo("#mo_smokeDG", { opacity: 0.55 }, { opacity: 0.3, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, t + 0.2);
      PF.S("#mo_smokeDX", { opacity: 1 }, t - 0.02);
      PF.S("#mo_smokeArW", { opacity: 1 }, t);
      PF.draw("mo_smokeAr", t + 0.1, 0.45);
      PF.S("#mo_smokeArH", { opacity: 1 }, t + 0.52); pop("#mo_smokeArH", t + 0.52, 0.2, 330, 600);
      PF.X("mo_smokeWsL", { sx: 0.12 }, t + 0.5, 0.35, "power2.out"); PF.X("mo_smokeWsR", { sx: 0.12 }, t + 0.5, 0.35, "power2.out");
      PF.O("#mo_smokeWinO", 0, 0.85, t + 0.5, 0.3); PF.O("#mo_smokeWinG", 0, 1, t + 0.6, 0.15);
      tl.fromTo("#mo_smokeWinG", { opacity: 1 }, { opacity: 0.4, duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, t + 0.75);
      Hh.arm("L", 118, t + 0.1, 0.25, "back.out(1.6)"); Hh.look(-14, -6, t + 0.1, 0.15);
      R.setFace(t + 0.1, "worried"); faceReg();
      R.dirty("smwin", function (tt, d) {
        var q = d ? 0.2 : 0.01;
        PF.O("#mo_smokeDG", 0.3, 0, tt, q); PF.O("#mo_smokeDX", 1, 0, tt, q); PF.O("#mo_smokeArW", 1, 0, tt, q); PF.S("#mo_smokeArH", { opacity: 0 }, tt + q);
        PF.X("mo_smokeWsL", { sx: 1 }, tt, q); PF.X("mo_smokeWsR", { sx: 1 }, tt, q); PF.O("#mo_smokeWinO", 0.85, 0, tt, q); PF.O("#mo_smokeWinG", 0.4, 0, tt, q);
        Hh.arm("L", C().arms0[0], tt, q); Hh.look(0, 0, tt, 0);
      });
      return null;
    }
    if (mode === "back") {                                 // spat v spalni (koniec)
      sit(t); Hh.look(0, 0, t, 0.01);
      PF.XY(p + "float", { ty: -24 }, t + 0.05, 0.14, "power2.out", 1);
      R.setFace(t + 0.1, "smile"); faceReg();
      return null;
    }
    if (mode === "outro") { var to = Math.max(t, TOT() - 0.78); R.clean("smdeck", to, 0.25); return null; }
    return null;                                           // "" = postavit (od snimku 0)
  };

  M.smface = function (t, name, t1, o) { R.setFace(t, name || "worried"); faceReg(); return null; };

  M.smhero = function (t, mode, t1, o) {
    buildRoom(); var Hh = hero(), p = Hh.p;
    if (mode === "lookup") {
      Hh.look(0, -14, t, 0.15); Hh.brows(-10, 10, -10, t, 0.15);
      PF.XY(p + "float", { ty: -16 }, t, 0.14, "power2.out", 1);
      R.dirty("look", function (tt, d) { Hh.look(0, 0, tt, d ? 0.2 : 0); });
      return null;
    }
    if (mode === "nod") {
      Hh.look(0, 0, t, 0.1);
      PF.XY(p + "head", { ty: 22 }, t, 0.14, "sine.inOut", 3);
      return null;
    }
    return null;
  };

  // ================= CASOVAC  LESS THAN 2:00
  M.smtimer = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), i;
    if (!st.smtm) {
      u.insertAdjacentHTML("beforeend", '<div class="mo mo-timer" id="mo_smokeTm" style="top:' + (o.y || 150) + 'px"><div class="mo-paper" id="mo_smokeTmIn">' +
        '<span class="mo-lbl" style="color:#b8342a;font-size:52px">LESS THAN</span><span class="mo-dig" id="mo_smokeTmD">' + fmt(120) + '</span></div></div>');
      st.smtm = { t0: t };
    }
    if (mode === "mini") {
      tl.fromTo("#mo_smokeTmIn", { x: 0, y: 0, scale: 1, transformOrigin: "50% 0%" }, { x: -366, y: 160, scale: 0.6, duration: 0.4, ease: "power2.inOut", immediateRender: false }, t);
      return null;
    }
    PF.O("#mo_smokeTm", 0, 1, t, 0.06);
    tl.fromTo("#mo_smokeTmIn", { scale: 0.4, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2)", immediateRender: false }, t);
    for (i = 1; i <= 60; i++) tl.set("#mo_smokeTmD", { innerHTML: fmt(120 - i) }, t + 1.0 + i - 1);
    for (i = 0; i < 4; i++) tl.fromTo("#mo_smokeTmD", { color: "#b8342a" }, { color: "#2b2320", duration: 0.5, ease: "power1.out", immediateRender: false }, t + 1.0 + i);
    R.dirty("smtimer", function (tt, d) { PF.O("#mo_smokeTm", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= STYRI PRAZDNE POLICKA
  M.smslots = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), i, h = "";
    if (!st.smsl) {
      for (i = 0; i < 4; i++) h += '<div id="mo_smokeSl' + i + '" style="width:196px;height:150px;border:8px dashed #fbf5ea;border-radius:22px;display:flex;align-items:center;justify-content:center;background:rgba(18,23,41,.7)">' +
        '<span style="font-family:Pop;font-weight:600;font-size:88px;line-height:1;color:#fbf5ea">' + (i + 1) + '</span></div>';
      u.insertAdjacentHTML("beforeend", '<div class="mo" id="mo_smokeSlW" style="top:' + (o.y || 1236) + 'px"><div style="display:flex;gap:24px">' + h + '</div></div>');
      st.smsl = 1;
    }
    PF.O("#mo_smokeSlW", 0, 1, t, 0.05);
    for (i = 0; i < 4; i++) tl.fromTo("#mo_smokeSl" + i, { scale: 0, rotation: -12, y: 80 }, { scale: 1, rotation: 0, y: 0, duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, t + i * 0.13);
    R.dirty("smslots", function (tt, d) { PF.O("#mo_smokeSlW", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= PLAZENIE POD DYMOM (panel)
  function crawler() {                                     // postavicka na styroch z boku (hlava vpravo), pivot v bedre na podlahe
    var leg = function (col, id) { return '<g transform="translate(0 -150)"><g id="' + id + '" transform="rotate(0)">' +
      '<path d="M0 0 L12 128 L-150 128" fill="none" stroke="' + col + '" stroke-width="60" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<ellipse cx="-168" cy="130" rx="26" ry="20" fill="' + SKD + '"/></g></g>'; };
    var arm = function (col, hand, id) { return '<g transform="translate(232 -176)"><g id="' + id + '" transform="rotate(0)">' +
      '<path d="M0 0 L16 150" fill="none" stroke="' + col + '" stroke-width="46" stroke-linecap="round"/>' +
      '<ellipse cx="26" cy="166" rx="34" ry="17" fill="' + hand + '"/></g></g>'; };
    return leg(PJD, "mo_smokeCLf") + arm(PJD, SKD, "mo_smokeCAf") +
      '<path d="M-6 -150 L236 -178" fill="none" stroke="' + PJ + '" stroke-width="104" stroke-linecap="round"/>' +
      '<path d="M40 -196 L60 -110 M110 -204 L126 -116 M180 -212 L192 -124" stroke="#d9746f" stroke-width="10" stroke-linecap="round"/>' +
      leg(PJ, "mo_smokeCLn") +
      '<path d="M262 -262 Q206 -246 214 -160 Q220 -112 262 -98 L300 -150 Z" fill="' + HAIR + '"/>' +
      '<circle cx="322" cy="-198" r="64" fill="' + SK + '"/>' +
      '<path d="M258 -206 Q262 -276 330 -270 Q384 -264 388 -214 Q352 -240 302 -230 Q276 -218 258 -206 Z" fill="' + HAIR + '"/>' +
      '<circle cx="356" cy="-204" r="8" fill="' + INK + '"/><path d="M342 -226 L370 -222" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M360 -172 q10 4 18 -2" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      arm(PJ, SK, "mo_smokeCAn");
  }
  function buildCrawl() {
    if (st.smc) return;
    var s = PF.panel("mo_smokeCr", 3, true), g = "", i, sm = "", fl = "";
    g += '<rect width="1080" height="1920" fill="#222a44"/>';
    g += '<rect x="70" y="690" width="230" height="610" fill="#171d31" stroke="#3a4566" stroke-width="10"/><rect x="800" y="690" width="230" height="610" fill="#171d31" stroke="#3a4566" stroke-width="10"/>';
    g += '<rect x="450" y="560" width="190" height="140" fill="#2f3858" stroke="#4a5577" stroke-width="10"/>';
    for (i = 0; i < 6; i++) fl += '<path d="M0 ' + (1360 + i * 100) + ' H1080" stroke="#4a3e37" stroke-width="5"/>';
    g += '<rect y="1300" width="1080" height="620" fill="#3c312c"/>' + fl + '<rect y="1286" width="1080" height="20" fill="#4a5577"/>';
    // pas cisteho vzduchu
    g += '<g id="mo_smokeCa" opacity="0"><rect x="0" y="1020" width="1080" height="270" fill="#4fd97a" opacity="0.10"/>' +
      '<path d="M0 1020 H1080" stroke="#4fd97a" stroke-width="8" stroke-dasharray="34 20"/></g>';
    // postavicka
    g += '<g id="mo_smokeCw" transform="translate(40 1300)"><g id="mo_smokeCb" transform="translate(0 0)">' + crawler() + '</g></g>';
    // dym (zhora)
    for (i = 0; i < 12; i++) sm += '<ellipse cx="' + (-300 + i * 160) + '" cy="700" rx="120" ry="64" fill="#646b7c"/><ellipse cx="' + (-220 + i * 160) + '" cy="610" rx="110" ry="56" fill="#7a8193"/>';
    g += '<g id="mo_smokeCs"><g id="mo_smokeCsM"><rect x="-300" y="-20" width="1900" height="700" fill="#646b7c"/>' + sm + '</g></g>';
    g += '<g id="mo_smokeCl" opacity="0"><rect x="680" y="934" width="380" height="76" rx="38" fill="#122018" opacity="0.85"/>' + txt(870, 990, "CLEAN AIR", 52, "#4fd97a", "letter-spacing:3px") + '</g>';
    s.innerHTML = g;
    loopTo("#mo_smokeCsM", { x: 0 }, { x: -320 }, 3);
    st.smc = 1;
  }
  M.smcrawl = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); buildCrawl();
    if (mode === "sink") {
      tl.fromTo("#mo_smokeCs", { y: 0 }, { y: 300, duration: 0.8, ease: "power2.inOut", immediateRender: false }, t);
      PF.O("#mo_smokeCa", 0, 1, t + 0.5, 0.25); PF.O("#mo_smokeCl", 0, 1, t + 0.6, 0.1);
      pop("#mo_smokeCl", t + 0.6, 0.4, 870, 972);
      return null;
    }
    var te = Math.max(t + 1.5, (t1 || t + 3) + 0.4);
    panelIn("mo_smokeCr", t, 540, 1200);
    sit(t + 0.4);
    tl.fromTo("#mo_smokeCw", { attr: { transform: "translate(40 1300)" } }, { attr: { transform: "translate(470 1300)" }, duration: te - t, ease: "none", immediateRender: false }, t);
    swing("#mo_smokeCLn", -16, 16, 0.6, t, te); swing("#mo_smokeCAf", -16, 16, 0.6, t, te);
    swing("#mo_smokeCLf", 16, -16, 0.6, t, te); swing("#mo_smokeCAn", 16, -16, 0.6, t, te);
    tl.fromTo("#mo_smokeCb", { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(0 -10)" }, duration: 0.15, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.round((te - t) / 0.15)) - 1, immediateRender: false }, t);
    R.dirty("smcrawl", function (tt, d) { PF.O("#mo_smokeCr", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= DVERE ZBLIZKA (panel)
  function hand() {                                        // ruka smeruje dolava, zapastie v (0,0)
    var pal = '<path d="M0 -62 Q-150 -72 -172 -44 L-172 52 Q-150 72 0 62 Z" fill="' + SK + '"/>', fp = "", fb = "", i;
    for (i = 0; i < 4; i++) {
      var y = -60 + i * 31;
      fp += '<rect x="-300" y="' + y + '" width="150" height="30" rx="15" fill="' + SK + '"/>';
      fb += '<rect x="-300" y="' + y + '" width="150" height="30" rx="15" fill="' + SKD + '"/><rect x="-296" y="' + (y + 5) + '" width="30" height="20" rx="8" fill="#f1d6c0"/>' +
        '<circle cx="-168" cy="' + (y + 15) + '" r="15" fill="' + SKL + '"/>';
    }
    return '<g id="mo_smokeHp">' + pal + fp + '<path d="M-40 -60 Q-70 -120 -130 -130 L-140 -104 Q-90 -96 -76 -56 Z" fill="' + SK + '"/>' +
      '<ellipse cx="-90" cy="2" rx="62" ry="46" fill="' + SKL + '"/><path d="M-140 -20 Q-90 -8 -40 -26 M-150 22 Q-100 34 -46 18" fill="none" stroke="#8a5530" stroke-width="5" stroke-linecap="round"/></g>' +
      '<g id="mo_smokeHb" opacity="0"><path d="M0 -62 Q-150 -72 -172 -44 L-172 52 Q-150 72 0 62 Z" fill="' + SKD + '"/>' + fb +
      '<path d="M-40 62 Q-70 118 -130 128 L-140 102 Q-90 94 -76 58 Z" fill="' + SKD + '"/>' +
      '<path d="M-20 -40 L-150 -46 M-20 -10 L-150 -14 M-20 20 L-150 18" stroke="#83502c" stroke-width="5" stroke-linecap="round" opacity="0.7"/></g>';
  }
  function buildDoor() {
    if (st.smd) return;
    var s = PF.panel("mo_smokeDo", 3, true), g = "", fl = "", i;
    g += '<defs><radialGradient id="mo_smokeHeat" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stop-color="#ffb347"/><stop offset="0.6" stop-color="#ff5a2a"/><stop offset="1" stop-color="#b8241a"/></radialGradient></defs>';
    g += '<rect width="1080" height="1920" fill="#252d48"/><rect y="1480" width="1080" height="440" fill="#3c312c"/>';
    g += '<rect x="226" y="306" width="628" height="1180" fill="#2a1f1a"/>';
    // plamene za dverami
    var F = [[330, 900, "#d9483b"], [450, 1000, "#f08a2b"], [560, 820, "#d9483b"], [660, 960, "#f08a2b"], [760, 860, "#d9483b"], [400, 1150, "#ffd34d"], [620, 1180, "#ffd34d"]];
    F.forEach(function (q, k) { var x = q[0], top = q[1];
      fl += '<path id="mo_smokeFl' + k + '" d="M' + (x - 90) + ' 1470 Q' + (x - 110) + ' ' + ((top + 1470) / 2) + ' ' + x + ' ' + top + ' Q' + (x + 110) + ' ' + ((top + 1470) / 2) + ' ' + (x + 90) + ' 1470 Z" fill="' + q[2] + '"/>'; });
    g += '<clipPath id="mo_smokeDfC"><rect x="250" y="330" width="580" height="1140"/></clipPath>';
    g += '<g id="mo_smokeDf" clip-path="url(#mo_smokeDfC)"><rect x="250" y="330" width="580" height="1140" fill="#3a140c"/>' + fl + '</g>';
    // dvere
    g += '<g id="mo_smokeDd"><rect x="250" y="330" width="580" height="1140" fill="#8a5a3a" stroke="#6a4228" stroke-width="6"/>' +
      '<rect x="300" y="390" width="220" height="460" fill="#93623f" stroke="#6a4228" stroke-width="10"/><rect x="560" y="390" width="220" height="460" fill="#93623f" stroke="#6a4228" stroke-width="10"/>' +
      '<rect x="300" y="910" width="220" height="500" fill="#93623f" stroke="#6a4228" stroke-width="10"/><rect x="560" y="910" width="220" height="500" fill="#93623f" stroke="#6a4228" stroke-width="10"/>' +
      '<circle cx="790" cy="900" r="28" fill="#d9b36a" stroke="#8a6a2a" stroke-width="6"/></g>';
    g += '<rect id="mo_smokeDh" x="250" y="330" width="580" height="1140" fill="url(#mo_smokeHeat)" opacity="0"/>';
    g += '<rect id="mo_smokeDo2" x="250" y="330" width="580" height="1140" fill="none" stroke="#ffd34d" stroke-width="10" stroke-dasharray="30 18" opacity="0"/>';
    g += '<rect x="250" y="1468" width="580" height="16" fill="#0a0c14"/><rect id="mo_smokeDgp" x="250" y="1468" width="580" height="16" fill="#ff9a3c" opacity="0"/>';
    g += '<ellipse id="mo_smokeDsp" cx="540" cy="1490" rx="330" ry="16" fill="#ff9a3c" opacity="0"/>';
    // tepelny opar
    g += '<g id="mo_smokeDw" opacity="0"><g id="mo_smokeDwM">' + [330, 470, 610, 750].map(function (x) {
      return '<path d="M' + x + ' 1400 q24 -60 0 -120 q-24 -60 0 -120 q24 -60 0 -120 q-24 -60 0 -120 q24 -60 0 -120 q-24 -60 0 -120 q24 -60 0 -120" fill="none" stroke="#ffe0b0" stroke-width="8" stroke-linecap="round" opacity="0.6"/>'; }).join("") + '</g></g>';
    // teplomer vlavo od dveri
    g += '<g id="mo_smokeDt" opacity="0"><rect x="925" y="860" width="80" height="450" rx="40" fill="#fbf5ea" stroke="' + INK + '" stroke-width="8"/>' +
      '<rect id="mo_smokeDtm" x="945" y="1180" width="40" height="130" rx="14" fill="#e8a33d"/><circle cx="965" cy="1340" r="62" fill="#e8a33d" stroke="' + INK + '" stroke-width="8"/>' +
      '<circle id="mo_smokeDtb" cx="965" cy="1340" r="50" fill="#e8a33d"/>' +
      '<path d="M1005 950 H1030 M1005 1030 H1030 M1005 1110 H1030 M1005 1190 H1030" stroke="' + INK + '" stroke-width="7"/></g>';
    // ruka (vysunie sa sprava)
    g += '<g id="mo_smokeHs" transform="translate(1700 560) scale(1.3)"><rect x="0" y="-72" width="520" height="144" rx="24" fill="' + PJ + '"/><rect x="0" y="-72" width="38" height="144" rx="12" fill="' + PJD + '"/>' +
      '<g transform="translate(-150 0)"><g id="mo_smokeHf" transform="scale(1 1)"><g transform="translate(150 0)">' + hand() + '</g></g></g></g>';
    g += '<g id="mo_smokeRp" opacity="0">' + [0, 1].map(function (k) { return '<circle id="mo_smokeRp' + k + '" cx="470" cy="560" r="60" fill="none" stroke="#fbf5ea" stroke-width="8"/>'; }).join("") + '</g>';
    g += '<g id="mo_smokeDx" opacity="0"><path d="M300 420 L780 1380 M780 420 L300 1380" stroke="#fbf5ea" stroke-width="80" stroke-linecap="round"/>' +
      '<path d="M300 420 L780 1380 M780 420 L300 1380" stroke="' + RED + '" stroke-width="50" stroke-linecap="round"/></g>';
    s.innerHTML = g;
    F.forEach(function (q, k) { yoyo("#mo_smokeFl" + k, { scaleY: 0.82, scaleX: 1.05, svgOrigin: q[0] + " 1470" }, { scaleY: 1.1, scaleX: 0.92 }, 0.4 + (k % 3) * 0.13); });
    loopTo("#mo_smokeDwM", { y: 0 }, { y: -240 }, 1.2);
    st.smd = 1;
  }
  M.smdoor = function (t, mode, t1, o) {
    o = o || {}; buildDoor();
    if (mode === "palm") {
      tl.fromTo("#mo_smokeHs", { attr: { transform: "translate(1700 560) scale(1.3)" } }, { attr: { transform: "translate(900 560) scale(1.3)" }, duration: 0.4, ease: "power3.out", immediateRender: false }, t);
      return null;
    }
    if (mode === "back") {                                 // otocenie na chrbat ruky
      tl.fromTo("#mo_smokeHf", { attr: { transform: "scale(1 1)" } }, { attr: { transform: "scale(1 0.04)" }, duration: 0.13, ease: "power2.in", immediateRender: false }, t);
      PF.S("#mo_smokeHp", { opacity: 0 }, t + 0.13); PF.S("#mo_smokeHb", { opacity: 1 }, t + 0.13);
      tl.fromTo("#mo_smokeHf", { attr: { transform: "scale(1 0.04)" } }, { attr: { transform: "scale(1 1)" }, duration: 0.15, ease: "back.out(2)", immediateRender: false }, t + 0.13);
      return null;
    }
    if (mode === "touch") {
      tl.fromTo("#mo_smokeHs", { attr: { transform: "translate(900 560) scale(1.3)" } }, { attr: { transform: "translate(830 560) scale(1.3)" }, duration: 0.18, ease: "power2.in", immediateRender: false }, t);
      PF.S("#mo_smokeRp", { opacity: 1 }, t + 0.18);
      [0, 1].forEach(function (k) { tl.fromTo("#mo_smokeRp" + k, { attr: { r: 30 }, opacity: 0.9 }, { attr: { r: 150 }, opacity: 0, duration: 0.5, ease: "power1.out", immediateRender: false }, t + 0.18 + k * 0.18); });
      PF.S("#mo_smokeRp", { opacity: 0 }, t + 1.0);
      PF.S("#mo_smokeDt", { opacity: 1 }, t + 0.3); pop("#mo_smokeDt", t + 0.3, 0.2, 965, 1340);
      PF.punch(t + 0.18, 1.02);
      return null;
    }
    if (mode === "hot") {
      PF.O("#mo_smokeDh", 0, 0.7, t, 0.25);
      tl.fromTo("#mo_smokeDh", { opacity: 0.7 }, { opacity: 0.45, duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 17, immediateRender: false }, t + 0.25);
      PF.O("#mo_smokeDw", 0, 1, t, 0.3);
      PF.S("#mo_smokeDgp,#mo_smokeDsp", { opacity: 0.9 }, t);
      tl.fromTo("#mo_smokeDgp,#mo_smokeDsp", { opacity: 0.95 }, { opacity: 0.35, duration: 0.09, ease: "none", yoyo: true, repeat: 41, immediateRender: false }, t);
      tl.fromTo("#mo_smokeHs", { attr: { transform: "translate(830 560) scale(1.3)" } }, { attr: { transform: "translate(1500 600) scale(1.3)" }, duration: 0.2, ease: "power3.out", immediateRender: false }, t + 0.05);
      tl.fromTo("#mo_smokeDtm", { attr: { y: 1180, height: 130 } }, { attr: { y: 880, height: 430 }, duration: 0.4, ease: "power2.out", immediateRender: false }, t);
      tl.fromTo("#mo_smokeDtm,#mo_smokeDtb", { attr: { fill: "#e8a33d" } }, { attr: { fill: RED }, duration: 0.3, immediateRender: false }, t);
      shake(t + 0.05, 0.25, 7);
      return null;
    }
    if (mode === "fire") {                                 // dvere priesvitne: za nimi hori
      PF.O("#mo_smokeDd", 1, 0.22, t, 0.3); PF.O("#mo_smokeDh", 0.6, 0.2, t, 0.3); PF.O("#mo_smokeDo2", 0, 1, t + 0.1, 0.2);
      PF.punch(t + 0.1, 1.025);
      return null;
    }
    if (mode === "x") {
      PF.S("#mo_smokeDx", { opacity: 1 }, t);
      tl.fromTo("#mo_smokeDx", { scale: 2.2, svgOrigin: "540 900" }, { scale: 1, duration: 0.15, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.15, 1.035); shake(t + 0.15, 0.22, 9);
      return null;
    }
    panelIn("mo_smokeDo", t, 540, 900);
    R.clean("smcrawl", t + 0.42, 0.01);
    R.dirty("smdoor", function (tt, d) { PF.O("#mo_smokeDo", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= PODORYS: zatvaraj dvere za sebou (panel)
  function buildPlan() {
    if (st.smp) return;
    var s = PF.panel("mo_smokePl", 3, true), g = "", W = "stroke=\"" + INK + "\" stroke-width=\"14\" stroke-linecap=\"square\" fill=\"none\"";
    g += '<rect width="1080" height="1920" fill="#1b2338"/>';
    g += '<rect x="70" y="420" width="940" height="1030" rx="10" fill="#efe3c6"/>';
    g += '<rect x="70" y="420" width="400" height="380" fill="#e4f0dc"/>';                       // spalna (zelenkava)
    g += '<rect x="610" y="420" width="400" height="380" fill="#f3d2c4"/>';                      // izba s ohnom
    // dym (z izby s ohnom do chodby)
    var P = [[810, 560, 130, 0], [740, 700, 110, 0], [900, 720, 100, 0], [540, 700, 90, 1], [540, 560, 80, 2], [540, 860, 90, 3], [540, 1000, 80, 4]];
    g += '<g id="mo_smokePs">' + P.map(function (q, k) { return '<circle id="mo_smokePs' + k + '" cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="#7b8190" opacity="0"/>'; }).join("") + '</g>';
    // plamen
    g += '<g id="mo_smokePf"><path d="M810 690 Q740 650 770 580 Q790 610 800 600 Q790 540 830 500 Q830 560 860 580 Q880 640 810 690 Z" fill="#f08a2b" stroke="' + RED + '" stroke-width="6"/>' +
      '<path d="M812 676 Q786 650 800 620 Q812 636 824 630 Q838 650 812 676 Z" fill="#ffd34d"/></g>';
    // steny
    g += '<rect x="70" y="420" width="940" height="1030" rx="10" ' + W + '/>';
    g += '<path d="M470 420 V640 M470 770 V800 H70" ' + W + '/>';
    g += '<path d="M610 420 V640 M610 770 V800 H1010" ' + W + '/>';
    g += '<path d="M470 800 V1060 H70 M610 800 V1060 H1010" ' + W + '/>';
    g += '<path d="M760 1450 H900" stroke="#efe3c6" stroke-width="18"/>';                      // otvor dveri von
    // dvere: D1 spalna, D2 chodba -> obyvacka, D3 von, F izba s ohnom (otvorene)
    var door = function (id, x1, y1, x2, y2, rot) { return '<g id="' + id + '" transform="rotate(' + rot + ' ' + x1 + ' ' + y1 + ')"><path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="#8a5a3a" stroke-width="16" stroke-linecap="round"/></g>'; };
    g += door("mo_smokePd1", 470, 640, 470, 770, 90) + door("mo_smokePd2", 470, 1060, 610, 1060, 90) + door("mo_smokePd3", 760, 1450, 900, 1450, -90) + door("mo_smokePdF", 610, 640, 610, 770, -90);
    g += '<g id="mo_smokePk" opacity="0">' + [1, 2, 3].map(function (k) { return '<circle id="mo_smokePk' + k + '" r="40" fill="none" stroke="' + RED + '" stroke-width="8" cx="0" cy="0" opacity="0"/>'; }).join("") + '</g>';
    // popisky
    g += '<text x="270" y="486" style="font-family:Hand;font-weight:700;font-size:40px;letter-spacing:3px;text-anchor:middle;fill:' + INK + '">BEDROOM</text>';
    g += '<text x="810" y="486" style="font-family:Hand;font-weight:700;font-size:40px;letter-spacing:3px;text-anchor:middle;fill:#9e2418">FIRE</text>';
    g += '<text x="300" y="1280" style="font-family:Hand;font-weight:700;font-size:40px;letter-spacing:3px;text-anchor:middle;fill:' + INK + '">LIVING ROOM</text>';
    g += '<text x="830" y="1404" style="font-family:Pop;font-weight:600;font-size:46px;letter-spacing:2px;text-anchor:middle;fill:#2f8f4e">EXIT</text>';
    // postavicka zhora
    g += '<g id="mo_smokeTk" transform="translate(300 640)"><g id="mo_smokeTkB" transform="translate(0 0) scale(1.35)"><ellipse cx="0" cy="10" rx="44" ry="18" fill="#000" opacity="0.15"/>' +
      '<ellipse cx="0" cy="0" rx="42" ry="30" fill="' + PJ + '" stroke="' + INK + '" stroke-width="5"/><circle cx="0" cy="-2" r="22" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M-22 -2 A22 22 0 0 1 22 -2 Q10 -12 0 -10 Q-12 -12 -22 -2 Z" fill="' + HAIR + '"/></g></g>';
    s.innerHTML = g;
    yoyo("#mo_smokePf", { scale: 0.88, svgOrigin: "810 690" }, { scale: 1.08 }, 0.45);
    st.smp = 1;
  }
  M.smplan = function (t, mode, t1, o) {
    o = o || {}; buildPlan();
    if (mode === "run") {                                  // bezi von, troje dvere sa za nou zabuchnu
      var path = [[300, 640], [400, 705], [540, 705], [540, 1140], [830, 1360], [830, 1500]], dt = [0, 0.16, 0.3, 0.68, 1.0, 1.22], i;
      for (i = 1; i < path.length; i++) tl.fromTo("#mo_smokeTk", { attr: { transform: "translate(" + path[i - 1][0] + " " + path[i - 1][1] + ")" } },
        { attr: { transform: "translate(" + path[i][0] + " " + path[i][1] + ")" }, duration: dt[i] - dt[i - 1], ease: "none", immediateRender: false }, t + dt[i - 1]);
      PF.O("#mo_smokeTk", 1, 0, t + 1.1, 0.12);
      tl.fromTo("#mo_smokeTkB", { attr: { transform: "translate(0 0) scale(1.35)" } }, { attr: { transform: "translate(0 0) scale(1.5)" }, duration: 0.08, ease: "sine.inOut", yoyo: true, repeat: 13, immediateRender: false }, t);
      [["mo_smokePd1", 470, 640, 90, 0.36, 470, 705], ["mo_smokePd2", 470, 1060, 90, 0.78, 540, 1060], ["mo_smokePd3", 760, 1450, -90, 1.26, 830, 1450]].forEach(function (q, k) {
        var tt = t + q[4];
        tl.fromTo("#" + q[0], { attr: { transform: "rotate(" + q[3] + " " + q[1] + " " + q[2] + ")" } }, { attr: { transform: "rotate(0 " + q[1] + " " + q[2] + ")" }, duration: 0.12, ease: "power3.in", immediateRender: false }, tt);
        PF.S("#mo_smokePk", { opacity: 1 }, tt + 0.12);
        tl.fromTo("#mo_smokePk" + (k + 1), { attr: { cx: q[5], cy: q[6], r: 20 }, opacity: 1 }, { attr: { cx: q[5], cy: q[6], r: 110 }, opacity: 0, duration: 0.4, ease: "power1.out", immediateRender: false }, tt + 0.12);
        PF.punch(tt + 0.12, 1.025); shake(tt + 0.12, 0.12, 6);
      });
      return null;
    }
    panelIn("mo_smokePl", t, 540, 900);
    R.clean("smwin", t + 0.42, 0.01);
    [0, 1, 2, 3, 4, 5, 6].forEach(function (k) { var tt = t + (k < 3 ? 0.1 + k * 0.15 : 0.6 + (k - 3) * 0.45);
      tl.fromTo("#mo_smokePs" + k, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 0.75, scale: 1, duration: 0.9, ease: "power1.out", immediateRender: false }, tt); });
    R.dirty("smplan", function (tt, d) { PF.O("#mo_smokePl", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= DELENA OBRAZOVKA: dvere zatvorene vs otvorene (panel, najvacsi obraz)
  function room(X, k) {
    var g = "", L = k === "L";
    g += '<clipPath id="mo_smokeTc' + k + '"><rect x="' + X + '" y="300" width="480" height="1140"/></clipPath>';
    g += '<g clip-path="url(#mo_smokeTc' + k + ')"><rect x="' + X + '" y="300" width="480" height="940" fill="#e8dcc4"/><rect x="' + X + '" y="1240" width="480" height="200" fill="#b98d62"/>';
    // chodba za dverami (hori)
    g += '<rect x="' + (X + 220) + '" y="760" width="180" height="480" fill="#3a140c"/>' +
      '<rect id="mo_smokeTh' + k + '" x="' + (X + 220) + '" y="760" width="180" height="480" fill="#ff7a1a" opacity="0.1"/>' +
      '<path id="mo_smokeTf' + k + '" d="M' + (X + 230) + ' 1240 Q' + (X + 250) + ' 1040 ' + (X + 290) + ' 980 Q' + (X + 300) + ' 1080 ' + (X + 320) + ' 1060 Q' + (X + 350) + ' 940 ' + (X + 380) + ' 900 Q' + (X + 400) + ' 1100 ' + (X + 392) + ' 1240 Z" fill="#f08a2b"/>';
    // nocny stolik + postel (male)
    g += '<rect x="' + (X + 40) + '" y="1250" width="150" height="70" rx="12" fill="#7a8fc0"/><rect x="' + (X + 40) + '" y="1236" width="60" height="40" rx="14" fill="#fbf5ea"/>';
    // dym a ohen (len prava izba)
    if (!L) {
      g += '<g id="mo_smokeTsR" opacity="0">' + [[310, 900, 140], [200, 760, 160], [380, 640, 150], [120, 520, 150], [300, 440, 170], [430, 1080, 120], [140, 1000, 140]].map(function (q) {
        return '<circle cx="' + (X + q[0]) + '" cy="' + q[1] + '" r="' + q[2] + '" fill="#5d6373"/>'; }).join("") + '</g>';
      g += '<g id="mo_smokeTcu">' + [0, 1, 2, 3].map(function (q) { return '<circle id="mo_smokeTcu' + q + '" cx="' + (X + 310) + '" cy="800" r="44" fill="#6b7180" opacity="0"/>'; }).join("") + '</g>';
      g += '<rect id="mo_smokeTbR" x="' + X + '" y="300" width="480" height="1140" fill="url(#mo_smokeHotG)" opacity="0"/>';
    }
    g += '</g>';
    // dvere
    g += '<rect x="' + (X + 212) + '" y="752" width="196" height="490" fill="none" stroke="#5a3a26" stroke-width="12"/>';
    g += '<rect x="' + (X + 220) + '" y="760" width="22" height="480" fill="#8a5a3a" stroke="#6a4228" stroke-width="5"/>';   // otvorene kridlo (uzky pas)
    g += '<g id="mo_smokeTd' + k + '" opacity="0"><g transform="translate(' + (X + 220) + ' 760)"><rect width="180" height="480" fill="#8a5a3a" stroke="#6a4228" stroke-width="6"/>' +
      '<rect x="24" y="30" width="132" height="190" fill="none" stroke="#6a4228" stroke-width="7"/><rect x="24" y="250" width="132" height="200" fill="none" stroke="#6a4228" stroke-width="7"/><circle cx="150" cy="250" r="12" fill="#d9b36a"/></g></g>';
    // teplomer
    g += '<rect x="' + (X + 70) + '" y="420" width="60" height="740" rx="30" fill="#fbf5ea" stroke="' + INK + '" stroke-width="7"/>';
    g += '<rect id="mo_smokeTm' + k + '" x="' + (X + 86) + '" y="1080" width="28" height="100" rx="10" fill="' + (L ? "#e8a33d" : "#e8a33d") + '"/>';
    g += '<circle id="mo_smokeTb' + k + '" cx="' + (X + 100) + '" cy="1196" r="50" fill="#e8a33d" stroke="' + INK + '" stroke-width="7"/>';
    g += '<path d="M' + (X + 130) + ' 520 h22 M' + (X + 130) + ' 640 h22 M' + (X + 130) + ' 760 h22 M' + (X + 130) + ' 880 h22 M' + (X + 130) + ' 1000 h22" stroke="' + INK + '" stroke-width="6"/>';
    g += '<rect x="' + X + '" y="300" width="480" height="1140" fill="none" stroke="#fbf5ea" stroke-width="10"/>';
    // popisok dole
    g += '<rect x="' + (X + 40) + '" y="1336" width="400" height="80" rx="16" fill="' + INK + '" opacity="0.85"/>' + txt(X + 240, 1394, L ? "DOOR CLOSED" : "DOOR OPEN", 46, "#fbf5ea", "letter-spacing:2px");
    return g;
  }
  function buildTest() {
    if (st.smt) return;
    var s = PF.panel("mo_smokeTe", 3, true), g = "";
    g += '<defs><linearGradient id="mo_smokeHotG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0b0b"/><stop offset="0.55" stop-color="#3a1408"/><stop offset="1" stop-color="#ff7a1a"/></linearGradient></defs>';
    g += '<rect width="1080" height="1920" fill="#141a28"/>';
    g += '<g id="mo_smokeTt">' + txt(540, 252, "FIRE TEST", 70, "#fbf5ea", "letter-spacing:6px") + '</g>';
    g += room(40, "L") + room(560, "R");
    g += '<rect id="mo_smokeTgL" x="34" y="294" width="492" height="1152" rx="8" fill="none" stroke="' + GRN + '" stroke-width="16" opacity="0"/>';
    g += '<g id="mo_smokeTvL" opacity="0"><rect x="70" y="320" width="420" height="96" rx="18" fill="#fbf5ea"/>' + txt(280, 390, "UNDER 100°F", 60, "#2f8f4e") + '</g>';
    g += '<g id="mo_smokeTvR" opacity="0"><rect x="590" y="314" width="420" height="116" rx="18" fill="#fbf5ea"/>' + txt(800, 404, "1000°F+", 92, RED) + '</g>';
    g += '<g id="mo_smokeTxR" opacity="0">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i / 8 * Math.PI * 2, x = 660, y = 1196;
      return '<path d="M' + (x + Math.cos(a) * 70).toFixed(0) + ' ' + (y + Math.sin(a) * 70).toFixed(0) + ' L' + (x + Math.cos(a) * 130).toFixed(0) + ' ' + (y + Math.sin(a) * 130).toFixed(0) + '" stroke="#ffd34d" stroke-width="14" stroke-linecap="round"/>'; }).join("") + '</g>';
    s.innerHTML = g;
    yoyo("#mo_smokeTfL", { scaleY: 0.8, svgOrigin: "350 1240" }, { scaleY: 1.12 }, 0.42);
    yoyo("#mo_smokeTfR", { scaleY: 0.8, svgOrigin: "870 1240" }, { scaleY: 1.12 }, 0.5);
    st.smt = { L: [1080, 100], R: [1080, 100] };
  }
  function merc(k, h, t, d, ease) {
    var S = st.smt, a = S[k], y = 1180 - h;
    tl.fromTo("#mo_smokeTm" + k, { attr: { y: a[0], height: a[1] } }, { attr: { y: y, height: h }, duration: d, ease: ease || "power1.inOut", immediateRender: false }, t);
    S[k] = [y, h];
  }
  M.smtest = function (t, mode, t1, o) {
    o = o || {}; buildTest();
    if (mode === "close") {
      PF.S("#mo_smokeTdL", { opacity: 1 }, t);
      tl.fromTo("#mo_smokeTdL", { scaleX: 0.12, svgOrigin: "260 760" }, { scaleX: 1, duration: 0.18, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.18, 1.03); shake(t + 0.18, 0.18, 7);
      merc("L", 240, t + 0.2, 1.1, "sine.out");
      return null;
    }
    if (mode === "cool") {
      merc("L", 262, t, 0.18, "back.out(3)"); PF.punch(t + 0.05, 1.02);
      merc("R", 330, t + 0.2, 1.6, "sine.inOut");
      tl.fromTo("#mo_smokeThR", { opacity: 0.35 }, { opacity: 0.75, duration: 1.6, ease: "sine.in", immediateRender: false }, t + 0.2);
      tl.fromTo("#mo_smokeTmL,#mo_smokeTbL", { attr: { fill: "#e8a33d" } }, { attr: { fill: GRN }, duration: 0.3, immediateRender: false }, t);
      PF.S("#mo_smokeTvL", { opacity: 1 }, t); pop("#mo_smokeTvL", t, 0.3, 280, 368);
      PF.O("#mo_smokeTgL", 0, 1, t + 0.1, 0.15);
      tl.fromTo("#mo_smokeTgL", { opacity: 1 }, { opacity: 0.45, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, t + 0.3);
      return null;
    }
    if (mode === "open") {                                 // dym sa vali do otvorenej izby
      PF.S("#mo_smokeTsR", { opacity: 0.9 }, t);
      tl.fromTo("#mo_smokeTsR", { scale: 0.1, svgOrigin: "870 1000" }, { scale: 1, duration: 1.0, ease: "power1.out", immediateRender: false }, t);
      yoyo("#mo_smokeTsR", { x: 0, y: 0 }, { x: -14, y: -10 }, 0.6, t + 1.0, t + 4.4);
      merc("R", 560, t, 1.0, "power1.in");
      tl.fromTo("#mo_smokeTmR,#mo_smokeTbR", { attr: { fill: "#e8a33d" } }, { attr: { fill: "#f06a2b" }, duration: 0.9, immediateRender: false }, t);
      shake(t + 0.6, 0.4, 3);
      return null;
    }
    if (mode === "four") {                                 // drzi sa pocas "Fourth": nadpis ustupi karte kroku, 1000°F+ pulzuje
      PF.O("#mo_smokeTt", 1, 0, t - 0.1, 0.15);
      tl.fromTo("#mo_smokeTvR", { scale: 1, svgOrigin: "800 372" }, { scale: 1.12, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      shake(t, 0.2, 6);
      return null;
    }
    if (mode === "hot") {
      t += o.d || 0;
      merc("R", 756, t, 0.25, "power3.in");
      tl.fromTo("#mo_smokeTmR,#mo_smokeTbR", { attr: { fill: "#f06a2b" } }, { attr: { fill: RED }, duration: 0.2, immediateRender: false }, t);
      yoyo("#mo_smokeTbR", { opacity: 0.92 }, { opacity: 0.7 }, 0.36, t + 0.7, t + 3.2);
      yoyo("#mo_smokeTvR", { scale: 1, svgOrigin: "800 372" }, { scale: 1.05 }, 0.5, t + 0.5, t + 1.5);
      PF.S("#mo_smokeTxR", { opacity: 1 }, t + 0.25); pop("#mo_smokeTxR", t + 0.25, 0.4, 660, 1196);
      PF.O("#mo_smokeTxR", 1, 0, t + 0.9, 0.2);
      PF.O("#mo_smokeTbR", 0, 0.92, t + 0.15, 0.5);
      PF.S("#mo_smokeTvR", { opacity: 1 }, t + 0.25);
      tl.fromTo("#mo_smokeTvR", { scale: 2.4, svgOrigin: "800 372" }, { scale: 1, duration: 0.15, ease: "power3.in", immediateRender: false }, t + 0.25);
      PF.punch(t + 0.4, 1.04); shake(t + 0.4, 0.35, 10);
      return null;
    }
    panelIn("mo_smokeTe", t, 540, 900);
    R.clean("smplan", t + 0.42, 0.01);
    merc("L", 200, t + 0.3, 1.8, "sine.inOut"); merc("R", 230, t + 0.3, 1.8, "sine.inOut");
    tl.fromTo("#mo_smokeThL,#mo_smokeThR", { opacity: 0.1 }, { opacity: 0.35, duration: 1.8, ease: "sine.in", immediateRender: false }, t + 0.3);
    yoyo("#mo_smokeThL,#mo_smokeThR", { attr: { "fill-opacity": 1 } }, { attr: { "fill-opacity": 0.7 } }, 0.26, t, t + 8);
    [0, 1, 2, 3].forEach(function (q) { loopTo("#mo_smokeTcu" + q, { x: 0, y: 0, scale: 0.4, opacity: 0.85, svgOrigin: "870 800" }, { x: -110, y: -180, scale: 1.8, opacity: 0 }, 1.3, t + 0.2 + q * 0.32, t + 8); });
    R.dirty("smtest", function (tt, d) { PF.O("#mo_smokeTe", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= TRAVNIK VONKU (svet)
  function buildLawn() {
    if (st.sml) return;
    var m = "", i, stars = "";
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_smokeSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1430"/><stop offset="1" stop-color="#2a3a64"/></linearGradient>');
    for (i = 0; i < 18; i++) stars += '<circle cx="' + ((i * 151) % 1200 - 60) + '" cy="' + (380 + (i * 97) % 420) + '" r="' + (i % 3 ? 3 : 5) + '" fill="#e9e4c8" opacity="0.8"/>';
    m += '<rect x="-600" y="-700" width="2280" height="2120" fill="url(#mo_smokeSky)"/>' + stars + '<circle cx="930" cy="520" r="54" fill="#efe9c8"/>';
    m += '<g id="mo_smokeLsm">' + [0, 1, 2].map(function (k) { return '<circle id="mo_smokeLs' + k + '" cx="360" cy="560" r="50" fill="#6b7180"/>'; }).join("") + '</g>';
    m += '<rect x="330" y="600" width="60" height="140" fill="#4a3a34"/>';
    m += '<path d="M-90 790 L200 570 L490 790 Z" fill="#3e302b"/><rect x="-40" y="780" width="480" height="640" fill="#6b5a4e"/>';
    m += '<rect id="mo_smokeLw1" x="20" y="860" width="130" height="120" fill="#ff9a3c"/><rect id="mo_smokeLw2" x="280" y="860" width="130" height="120" fill="#ff9a3c"/>';
    m += '<path d="M20 920 H150 M85 860 V980 M280 920 H410 M345 860 V980" stroke="#4a3a34" stroke-width="8"/>';
    m += '<rect x="150" y="1140" width="140" height="280" fill="#3a2a22"/><circle cx="270" cy="1290" r="10" fill="#c9a25a"/>';
    m += '<rect x="-600" y="1400" width="2280" height="1300" fill="#1f3a2a"/><path d="M-600 1402 H1680" stroke="#2f5a3e" stroke-width="10"/>';
    m += '<rect x="902" y="1210" width="20" height="200" fill="#6a4a30"/><rect x="842" y="1130" width="140" height="90" rx="34" fill="#3d6fb0" stroke="#2c5590" stroke-width="6"/>' +
      '<rect x="972" y="1100" width="12" height="60" fill="' + RED + '"/><rect x="972" y="1100" width="40" height="24" fill="' + RED + '"/>';
    // stopka
    m += '<g id="mo_smokeStop" opacity="0"><g transform="translate(220 1270) scale(0.78) translate(-220 -1180)"><circle cx="220" cy="1180" r="170" fill="' + RED + '" stroke="#fbf5ea" stroke-width="16"/>' +
      '<g fill="#fbf5ea"><rect x="160" y="1150" width="120" height="120" rx="26"/>' + [0, 1, 2, 3].map(function (k) { return '<rect x="' + (162 + k * 30) + '" y="' + (1066 - (k === 1 || k === 2 ? 14 : 0)) + '" width="26" height="110" rx="13"/>'; }).join("") +
      '<rect x="110" y="1170" width="80" height="28" rx="14" transform="rotate(-35 150 1184)"/></g></g></g>';
    document.getElementById("mo_smokeLawnW").insertAdjacentHTML("beforeend", '<g id="mo_smokeLawn" opacity="0">' + m + '</g>');
    [0, 1, 2].forEach(function (k) { loopTo("#mo_smokeLs" + k, { y: 0, x: 0, scale: 0.5, opacity: 0.9, svgOrigin: "360 560" }, { y: -260, x: 80, scale: 2.0, opacity: 0 }, 1.8, k * 0.6, TOT()); });
    yoyo("#mo_smokeLw1,#mo_smokeLw2", { opacity: 1 }, { opacity: 0.6 }, 0.3);
    st.sml = 1;
  }
  M.smlawn = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); buildLawn(); var Hh = hero(), p = Hh.p;
    if (mode === "stop") {
      PF.S("#mo_smokeStop", { opacity: 1 }, t); pop("#mo_smokeStop", t, 0.2, 220, 1270);
      PF.punch(t + 0.2, 1.03);
      Hh.look(-14, 0, t, 0.1); Hh.look(10, 0, t + 0.22, 0.12); Hh.look(-12, 0, t + 0.44, 0.12); Hh.look(0, 0, t + 0.66, 0.12);
      PF.XY(p + "head", { r: 7 }, t + 0.1, 0.12, "sine.inOut", 5);
      Hh.arm("L", 100, t + 0.3, 0.2, "back.out(1.6)"); Hh.arm("L", C().arms0[0], t + 1.4, 0.3);
      R.setFace(t, "worried"); faceReg();
      return null;
    }
    flash(t - 0.02, 0.8);
    PF.S("#mo_smokeLawn", { opacity: 1 }, t); PF.S("#mo_smokeBed,#mo_smokeStrW", { opacity: 0 }, t);
    R.clean("smtest", t + 0.02, 0.01);
    Hh.shadow(true, t);
    PF.X(p + "float", { tx: -760, ty: 0, r: 0 }, t, 0);
    PF.X(p + "float", { tx: 130 }, t + 0.02, 0.85, "power2.out");
    Hh.run(t, t + 0.85, 0.28, 40, -40, 0.4);
    Hh.look(-12, 0, t + 0.9, 0.15);
    Hh.arm("R", C().arms0[1], t + 1.14, 0.15);
    R.setFace(t, "worried"); faceReg();
    R.dirty("smlawn", function (tt, d) {
      PF.S("#mo_smokeLawn,#mo_smokeStop", { opacity: 0 }, tt); PF.S("#mo_smokeBed,#mo_smokeStrW", { opacity: 1 }, tt);
      Hh.shadow(false, tt); PF.X(p + "float", SP, tt, 0); Hh.look(0, 0, tt, 0);
    });
    return null;
  };

  // ================= BALICEK STYROCH KARIET (koniec)
  M.smdeck = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), W = ["LOW", "HAND", "CLOSE", "OUT"], i;
    if (!st.smdk) {
      var h = "";
      for (i = 0; i < 4; i++) h += '<div class="mo mo-right" id="mo_smokeDk' + i + '" style="top:' + ((o.y || 540) + i * 104) + 'px"><div class="mo-paper" id="mo_smokeDk' + i + 'In" style="padding:12px 24px 10px 12px;display:flex;align-items:center;gap:16px;font-size:52px;line-height:1;white-space:nowrap;width:290px">' +
        '<em style="font-style:normal;display:inline-block;width:76px;height:76px;line-height:80px;border-radius:38px;background:#b8342a;color:#ffffff;font-size:54px">' + (i + 1) + '</em><span>' + W[i] + '</span></div></div>';
      u.insertAdjacentHTML("beforeend", '<div id="mo_smokeDk">' + h + '</div>');
      st.smdk = 1;
    }
    for (i = 0; i < 4; i++) {
      var tt = t + i * 0.14, rot = [-4, 3, -2, 4][i];
      PF.O("#mo_smokeDk" + i, 0, 1, tt, 0.05);
      tl.fromTo("#mo_smokeDk" + i + "In", { x: 420, y: -200, rotation: 30 }, { x: 0, y: 0, rotation: rot, duration: 0.32, ease: "back.out(1.6)", immediateRender: false }, tt);
    }
    R.dirty("smdeck", function (tt, d) { for (var k = 0; k < 4; k++) PF.O("#mo_smokeDk" + k, 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };
})();
