// pack_frost.js - momenty pre video 058 Frozen Fingers (slnecny lyziarsky svah, lanovka, chata; zblizka ruka s omrzlinami, chata s lavorom)
// frslope ""      = svah od snimku 0 (obloha, slnko, stity, smreky, lanovka so sedackami v slucke, chata s dymom, snezenie);
//                   hrdinovi pridá okuliare na celo a palcaky (bez dirty)
//         "lodge" = vnutro chaty sa vsunie sprava (frlodge)
// fropen  ""      = karty A/B pri hrdinovi od snimku 0 + naraz nadpisu (hook_do "@0.0"); "A"/"B" = karta pulzne, hrdina sa pozrie
// frtease arg = s; druhy hak: cervene X skace medzi hornymi kartami A/B, hrdina sa zlakne
// frhand  velka karta zblizka (frhand): "glove" = ruka v palcaku, palcak odleti; "pale" = dva konceky zbelu + brnenie + NUMB;
//         "rub" = karta s bledymi koncekmi, snehova gula drhne; "crack" = cervene praskliny + DAMAGE; "two" = druha ruka sa trie;
//         "no" = cerveny zakaz; "hard" = karta, konceky stvrdnu (ladova glazura); "blue" = konceky zmodraju; "med" = cerveny kriz + MEDICAL HELP; "off"
// frbowl  stol s lavorom vlazovej vody pred hrdinom, ruky sa ponoria (frbowl, face)
// frtherm karta vpravo s teplomerom (frtherm): "" = ortut na WARM; "hot" = skoci k HOT, X na HOT, spat na WARM
// frtimer velka karta: kruh sa toci, konceky prstov z bielej do ruzova, "15–30 MIN" (frtimer): "" = do polovice; "full" = cely kruh
// frheat  rad kariet dole: "fire" / "radiator" / "pad" = karta vyskoci a dostane X (frheat)
// frloop  "" = karta vpravo so sluckou THAW/FREEZE, hrdina ustupi dolava; "wait" = ruka hore STOP; "red" = slucka zcervenie + MORE DAMAGE;
//         na konci vety sa vsetko samo vrati (frloop)
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake;
  var INK = "#2b2320", RED = "#d9483b", GREEN = "#3fa35b", PAPER = "#fbf5ea", BLUE = "#3f7fbf";
  var SKIN = "#b97a4d", SKIND = "#9a603a", SUIT = "#d6336c", SUITD = "#a61e4d", MIT = "#24395e", MITD = "#16243d";
  var PALE = "#eef3f6", ICEB = "#9db8e0", PINK = "#d98a78";
  function TOT() { return PF.VO.total || 30; }
  function yoyoA(sel, a, b, per) {
    if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, { attr: { transform: a } }, { attr: { transform: b }, duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, 0);
  }
  function yoyoO(sel, a, b, per) {
    if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, { opacity: a }, { opacity: b, duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, 0);
  }
  // slucka po parametri u (0..1): zo startu do konca, cele kola, od zaciatku po start -> posledny snimok = prvy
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
  function tag(x, y, w, s, col, id) {
    return '<g id="' + id + '" opacity="0"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="78" rx="14" fill="' + PAPER + '" stroke="' + col + '" stroke-width="7"/>' +
      txt(x + w / 2, y + 56, s, 48, col) + '</g>';
  }
  function xmark(cx, cy, s) {
    var d = "M" + (cx - s) + " " + (cy - s) + " L" + (cx + s) + " " + (cy + s) + " M" + (cx + s) + " " + (cy - s) + " L" + (cx - s) + " " + (cy + s);
    return '<path d="' + d + '" stroke="' + PAPER + '" stroke-width="' + (s * 0.62).toFixed(0) + '" stroke-linecap="round"/><path d="' + d + '" stroke="' + RED + '" stroke-width="' + (s * 0.36).toFixed(0) + '" stroke-linecap="round"/>';
  }

  // ================= SVAH (pozadie od snimku 0)
  function pine(x, y, s, col, snow) {
    var o = "", i;
    o += '<rect x="' + (x - 9 * s) + '" y="' + (y - 30 * s) + '" width="' + (18 * s) + '" height="' + (40 * s) + '" fill="#5a3c26"/>';
    for (i = 0; i < 3; i++) { var w = (110 - i * 26) * s, yb = y - 20 * s - i * 62 * s, yt = yb - 110 * s;
      o += '<path d="M' + (x - w / 2) + ' ' + yb + ' L' + x + ' ' + yt + ' L' + (x + w / 2) + ' ' + yb + ' Z" fill="' + col + '"/>' +
        '<path d="M' + (x - w * 0.22) + ' ' + (yt + 46 * s) + ' L' + x + ' ' + yt + ' L' + (x + w * 0.22) + ' ' + (yt + 46 * s) + ' Q' + x + ' ' + (yt + 34 * s) + ' ' + (x - w * 0.22) + ' ' + (yt + 46 * s) + ' Z" fill="' + snow + '"/>' +
        '<path d="M' + (x - w / 2) + ' ' + yb + ' Q' + (x - w / 4) + ' ' + (yb - 16 * s) + ' ' + x + ' ' + (yb - 6 * s) + ' Q' + (x + w / 4) + ' ' + (yb - 16 * s) + ' ' + (x + w / 2) + ' ' + yb + ' Z" fill="' + snow + '" opacity="0.9"/>'; }
    return o;
  }
  var CAB = [[-200, 610], [1300, 390]];      // lano lanovky (horne)
  function cabAt(u, off) { return [CAB[0][0] + (CAB[1][0] - CAB[0][0]) * u, CAB[0][1] + (CAB[1][1] - CAB[0][1]) * u + (off || 0)]; }
  function chair(id, col, rider) {
    return '<g id="' + id + '"><path d="M0 0 V92" stroke="#3b4552" stroke-width="6"/><circle cx="0" cy="0" r="9" fill="#3b4552"/>' +
      (rider ? '<circle cx="-6" cy="62" r="20" fill="' + rider[1] + '"/><rect x="-28" y="78" width="44" height="34" rx="12" fill="' + rider[0] + '"/>' : "") +
      '<path d="M-44 92 H40 V120 H-44 Z" fill="' + col + '" stroke="#2b2f38" stroke-width="5" stroke-linejoin="round"/><path d="M-44 92 V60" stroke="#2b2f38" stroke-width="6" stroke-linecap="round"/></g>';
  }
  function buildSlope() {
    if (st.fs) return st.fs;
    var Hh = C().hero, p = Hh.p, m = "", i, rr = PF.rnd(5801);
    UI();
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_frostSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa8e2"/><stop offset="0.55" stop-color="#a9d6f3"/><stop offset="1" stop-color="#e6f4fc"/></linearGradient>' +
      '<linearGradient id="mo_frostSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.5" stop-color="#eef5fb"/><stop offset="1" stop-color="#cfdeec"/></linearGradient>' +
      '<linearGradient id="mo_frostWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#f6b54a"/></linearGradient>' +
      '<linearGradient id="mo_frostWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07848"/><stop offset="1" stop-color="#8a5a34"/></linearGradient>' +
      '<radialGradient id="mo_frostLamp"><stop offset="0" stop-color="#ffe7a0" stop-opacity="0.75"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="mo_frostLens" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd24a"/><stop offset="0.5" stop-color="#f28c28"/><stop offset="1" stop-color="#c2410c"/></linearGradient>');
    m += '<rect x="-600" y="-700" width="2280" height="2300" fill="url(#mo_frostSky)"/>';
    m += '<circle cx="880" cy="470" r="170" fill="url(#gSun)" opacity="0.9"/><circle cx="880" cy="470" r="62" fill="#fff6c8"/>';
    // vzdialene stity
    m += '<path d="M-600 1010 L-260 700 L-80 820 L150 590 L360 800 L560 650 L760 830 L990 610 L1200 790 L1680 1010 Z" fill="#e8f1f9"/>' +
      '<path d="M150 590 L250 760 L200 800 L360 800 Z M560 650 L640 760 L600 800 L760 830 Z M990 610 L1080 740 L1030 790 L1200 790 Z M-260 700 L-180 800 L-80 820 Z" fill="#bcd2e8"/>' +
      '<path d="M120 640 L150 590 L190 650 L160 640 Z M530 690 L560 650 L600 700 L570 690 Z M960 655 L990 610 L1030 668 L995 655 Z" fill="#ffffff"/>';
    // vzdialeny les
    var far = ""; for (i = 0; i < 22; i++) far += pine(-120 + i * 62 + rr() * 30, 1040 + rr() * 20, 0.55 + rr() * 0.2, "#4f7d74", "#e9f2f8");
    m += '<g opacity="0.75">' + far + '</g>';
    // stredny svah
    m += '<path d="M-600 1060 C -200 1000 300 1030 600 1060 C 900 1090 1300 1040 1680 1080 V1500 H-600 Z" fill="#f4f9fd"/>' +
      '<path d="M-600 1120 C -100 1080 400 1110 700 1150 C 1000 1190 1400 1150 1680 1170" fill="none" stroke="#d6e4f1" stroke-width="16"/>';
    // lanovka: stoziare, lana, sedacky (slucka)
    var tw = function (x) { var top = cabAt((x - CAB[0][0]) / (CAB[1][0] - CAB[0][0]))[1];
      return '<path d="M' + (x - 12) + ' 1110 L' + (x - 6) + ' ' + (top + 10) + ' L' + (x + 6) + ' ' + (top + 10) + ' L' + (x + 12) + ' 1110 Z" fill="#6c7886"/>' +
        '<rect x="' + (x - 50) + '" y="' + (top - 8) + '" width="100" height="16" rx="5" fill="#4a5563"/>'; };
    m += tw(170) + tw(930);
    m += '<path d="M' + CAB[0][0] + ' ' + CAB[0][1] + ' L' + CAB[1][0] + ' ' + CAB[1][1] + '" stroke="#3b4552" stroke-width="5"/>' +
      '<path d="M' + CAB[0][0] + ' ' + (CAB[0][1] + 30) + ' L' + CAB[1][0] + ' ' + (CAB[1][1] + 30) + '" stroke="#3b4552" stroke-width="5"/>';
    var ch = "", CH = [[0.06, "#e0483b", ["#2f6fb5", "#3a2418"]], [0.4, "#f2b632", null], [0.73, "#e0483b", ["#3fa35b", "#c9a26b"]], [0.22, "#f2b632", null], [0.58, "#e0483b", ["#7b3fa8", "#2a1a14"]], [0.9, "#f2b632", null]];
    CH.forEach(function (q, k) { ch += chair("mo_frostCh" + k, q[1], q[2]); });
    m += '<g>' + ch + '</g>';
    // pravy les + chata
    var rt = ""; [[860, 1240, 1.0], [960, 1210, 1.25], [1050, 1250, 0.95], [80, 1230, 1.15], [180, 1260, 0.9], [-10, 1250, 1.0]].forEach(function (q) { rt += pine(q[0], q[1], q[2], "#2f5d4a", "#ffffff"); });
    m += '<g filter="url(#cut)">' + rt + '</g>';
    m += '<g filter="url(#cut)" id="mo_frostHut">' +
      '<rect x="690" y="1050" width="250" height="210" fill="url(#mo_frostWood)" stroke="#5e3b20" stroke-width="6"/>' +
      '<path d="M690 1090 H940 M690 1130 H940 M690 1170 H940 M690 1210 H940" stroke="#6e4526" stroke-width="4" opacity="0.6"/>' +
      '<rect x="878" y="930" width="34" height="90" fill="#7a4a2a" stroke="#5e3b20" stroke-width="5"/><rect x="872" y="922" width="46" height="18" rx="6" fill="#ffffff"/>' +
      '<path d="M660 1066 L815 950 L970 1066 Z" fill="#7a4a2a"/><path d="M650 1072 Q 815 920 980 1072 L 970 1050 Q 815 930 660 1050 Z" fill="#ffffff" stroke="#d3e2ef" stroke-width="4"/>' +
      '<rect x="716" y="1110" width="74" height="64" rx="6" fill="url(#mo_frostWin)" stroke="#5e3b20" stroke-width="6"/><path d="M753 1110 V1174 M716 1142 H790" stroke="#5e3b20" stroke-width="5"/>' +
      '<rect x="830" y="1140" width="70" height="120" rx="8" fill="#6e4526" stroke="#4a2c16" stroke-width="5"/><circle cx="888" cy="1204" r="6" fill="#f2b632"/>' +
      '<path d="M680 1262 Q 815 1240 950 1262" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round"/></g>';
    var sm = ""; for (i = 0; i < 3; i++) sm += '<circle id="mo_frostSm' + i + '" cx="0" cy="0" r="22" fill="#ffffff"/>';
    m += '<g opacity="0.85">' + sm + '</g>';
    // popredie: snehove pole, stopy lyzi, tycky
    m += '<path d="M-600 1290 C -200 1262 300 1276 540 1284 C 800 1276 1300 1262 1680 1290 V2600 H-600 Z" fill="url(#mo_frostSnow)"/>' +
      '<path d="M380 2100 C 430 1800 500 1500 520 1300 M440 2100 C 480 1800 540 1500 548 1300" fill="none" stroke="#c9dbeb" stroke-width="8" opacity="0.8"/>' +
      '<path d="M900 2100 C 820 1800 700 1480 640 1300 M960 2100 C 870 1800 740 1480 668 1300" fill="none" stroke="#c9dbeb" stroke-width="8" opacity="0.6"/>' +
      '<g><rect x="232" y="1250" width="12" height="110" fill="#f28c28"/><rect x="232" y="1268" width="12" height="16" fill="#2b2320"/><rect x="232" y="1300" width="12" height="16" fill="#2b2320"/>' +
      '<rect x="842" y="1262" width="12" height="104" fill="#f28c28"/><rect x="842" y="1280" width="12" height="16" fill="#2b2320"/><rect x="842" y="1312" width="12" height="16" fill="#2b2320"/></g>' +
      '<ellipse cx="160" cy="1400" rx="90" ry="22" fill="#e1ecf6"/><ellipse cx="930" cy="1420" rx="110" ry="24" fill="#e1ecf6"/>';
    // snezenie (za postavou)
    var fl = "", FL = [];
    for (i = 0; i < 26; i++) { FL.push([-40 + rr() * 1160, (rr() - 0.5) * 160, rr(), 4.5 + rr() * 3.5, 5 + rr() * 6]);
      fl += '<circle id="mo_frostFl' + i + '" cx="0" cy="0" r="' + FL[i][4].toFixed(1) + '" fill="#ffffff" opacity="0.9"/>'; }
    m += '<g>' + fl + '</g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_frostBack">' + m + '</g>');
    // pohyb
    CH.forEach(function (q, k) {
      loopU("#mo_frostCh" + k, function (u) { var a = k < 3 ? cabAt(u, 0) : cabAt(1 - u, 30); return { attr: { transform: "translate(" + a[0].toFixed(1) + " " + a[1].toFixed(1) + ")" } }; }, k < 3 ? q[0] : 1 - q[0], 13);
    });
    FL.forEach(function (q, j) {
      loopU("#mo_frostFl" + j, function (u) { var y = -60 + u * 1620; return { attr: { transform: "translate(" + (q[0] + q[1] * u).toFixed(1) + " " + y.toFixed(1) + ")" } }; }, q[2], q[3]);
    });
    for (i = 0; i < 3; i++) loopU("#mo_frostSm" + i, function (u) { return { attr: { transform: "translate(" + (895 + 50 * u).toFixed(1) + " " + (905 - 190 * u).toFixed(1) + ") scale(" + (0.5 + 1.1 * u).toFixed(3) + ")" }, opacity: 1 - u }; }, i / 3, 3.6);
    // hrdina: okuliare na cele, palcaky
    document.getElementById(p + "head").insertAdjacentHTML("beforeend", '<g id="mo_frostGg"><path d="M380 700 Q 540 664 700 700" fill="none" stroke="#2b2320" stroke-width="18"/>' +
      '<rect x="448" y="650" width="184" height="78" rx="34" fill="url(#mo_frostLens)" stroke="#2b2320" stroke-width="9"/>' +
      '<path d="M474 676 q24 -14 54 -10" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.7"/></g>');
    var mit = function (cx) { return '<g class="mo_frostMit"><path d="M' + (cx - 34) + ' 1150 Q ' + (cx - 38) + ' 1196 ' + cx + ' 1200 Q ' + (cx + 38) + ' 1196 ' + (cx + 34) + ' 1150 Q ' + (cx + 32) + ' 1118 ' + cx + ' 1116 Q ' + (cx - 32) + ' 1118 ' + (cx - 34) + ' 1150 Z" fill="' + MIT + '" stroke="' + MITD + '" stroke-width="6"/>' +
      '<rect x="' + (cx - 34) + '" y="1112" width="68" height="20" rx="8" fill="#3a5688"/></g>'; };
    document.getElementById(p + "armL").insertAdjacentHTML("beforeend", mit(428));
    document.getElementById(p + "handR").insertAdjacentHTML("afterend", mit(652));
    st.fs = { lodge: false };
    return st.fs;
  }
  function buildLodge() {
    if (st.fl) return st.fl;
    var p = C().hero.p, m = "", i, rr = PF.rnd(5803);
    m += '<rect x="-600" y="-700" width="2280" height="2300" fill="#a8703f"/>';
    for (i = 0; i < 24; i++) { var x = -600 + i * 96; m += '<rect x="' + x + '" y="-700" width="92" height="2000" fill="' + ["#b47a46", "#a26a39", "#ad7442"][i % 3] + '"/><path d="M' + (x + 30 + rr() * 30) + ' ' + (200 + rr() * 900) + ' q8 20 0 40" stroke="#7d4f28" stroke-width="5" fill="none" opacity="0.6"/>'; }
    // okno so zasnezenym svahom
    m += '<g filter="url(#cut)"><rect x="96" y="430" width="330" height="360" rx="10" fill="#6e4526"/><rect x="116" y="450" width="290" height="320" fill="#bfe1f6"/>' +
      '<path d="M116 690 L190 610 L250 660 L320 580 L406 680 V770 H116 Z" fill="#ffffff"/><path d="M116 730 Q 260 700 406 740 V770 H116 Z" fill="#e3eef7"/>' +
      '<path d="M261 450 V770 M116 610 H406" stroke="#6e4526" stroke-width="14"/>' +
      '<path d="M116 450 q40 10 46 44 q-20 -6 -46 6 Z M406 450 q-40 10 -46 44 q20 -6 46 6 Z M116 770 q36 -14 50 -46 q-22 18 -50 14 Z M406 770 q-36 -14 -50 -46 q22 18 50 14 Z" fill="#ffffff" opacity="0.85"/></g>';
    // police s hrnckami, lyze opreté o stenu, lampa
    m += '<g filter="url(#cut)"><rect x="690" y="610" width="320" height="20" rx="6" fill="#6e4526"/>' +
      '<rect x="716" y="548" width="54" height="62" rx="10" fill="#d9483b"/><path d="M770 562 q22 0 22 20 q0 20 -22 20" fill="none" stroke="#d9483b" stroke-width="9"/>' +
      '<rect x="814" y="556" width="50" height="54" rx="10" fill="#3f7fbf"/><rect x="900" y="540" width="70" height="70" rx="8" fill="#f2c94c"/><path d="M908 560 h54 M908 578 h54" stroke="#c79a1e" stroke-width="5"/>' +
      '<rect x="880" y="700" width="34" height="560" rx="16" fill="#3f7fbf" transform="rotate(6 897 980)"/><rect x="932" y="696" width="34" height="566" rx="16" fill="#3f7fbf" transform="rotate(9 949 980)"/>' +
      '<path d="M886 700 q12 -40 28 -6 M940 694 q14 -40 28 -4" fill="#3f7fbf"/></g>' +
      '<circle cx="740" cy="330" r="260" fill="url(#mo_frostLamp)"/><path d="M740 -100 V250" stroke="#3a2a1e" stroke-width="6"/><path d="M680 300 Q 740 230 800 300 Z" fill="#2f6b5a"/><circle cx="740" cy="306" r="18" fill="#fff3b0"/>';
    // podlaha
    m += '<path d="M-600 1300 H1680 V2600 H-600 Z" fill="#7a4a2a"/><path d="M-600 1300 H1680" stroke="#5e3b20" stroke-width="10"/>';
    for (i = 0; i < 6; i++) m += '<path d="M-600 ' + (1360 + i * 90) + ' H1680" stroke="#6a3f22" stroke-width="5"/>';
    document.getElementById("mo_frostBack").insertAdjacentHTML("afterend", '<g id="mo_frostIn" opacity="0"><g id="mo_frostInM" transform="translate(1300 0)">' + m + '</g></g>');
    st.fl = true;
    return st.fl;
  }
  M.frslope = function (t, mode, t1, o) {
    o = o || {}; var S = buildSlope();
    if (mode === "lodge") {
      buildLodge(); if (S.lodge) return null;
      PF.S("#mo_frostIn", { opacity: 1 }, t);
      tl.fromTo("#mo_frostInM", { attr: { transform: "translate(1300 0)" } }, { attr: { transform: "translate(0 0)" }, duration: 0.34, ease: "power3.out", immediateRender: false }, t);
      PF.punch(t + 0.3, 1.025); shake(t + 0.32, 0.16, 6);
      S.lodge = true;
      R.dirty("frlodge", function (tt, d) { if (!S.lodge) return; S.lodge = false;
        if (d) { tl.fromTo("#mo_frostInM", { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(-1300 0)" }, duration: 0.34, ease: "power3.in", immediateRender: false }, tt); tt += 0.35; }
        PF.S("#mo_frostIn", { opacity: 0 }, tt); PF.S("#mo_frostInM", { attr: { transform: "translate(1300 0)" } }, tt + 0.01); });
      return null;
    }
    return null;
  };

  // ================= OTVORENIE: karty A/B pri hrdinovi od snimku 0
  var OPN = { A: { x: 20, c: "#c96a12", to: [133, -790] }, B: { x: 760, c: "#3f7fbf", to: [-133, -790] } };
  function iconA() { return '<svg viewBox="0 0 160 96" style="position:static;display:block;width:160px;height:96px;margin:0 auto 4px">' +
    '<path d="M14 40 H146 L128 88 H32 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/><path d="M22 48 H138 L132 64 H28 Z" fill="#7cc4f2"/>' +
    '<path d="M56 30 q-10 -12 0 -24 M80 30 q-10 -12 0 -24 M104 30 q-10 -12 0 -24" fill="none" stroke="#f2a93b" stroke-width="6" stroke-linecap="round"/></svg>'; }
  function iconB() { return '<svg viewBox="0 0 160 96" style="position:static;display:block;width:160px;height:96px;margin:0 auto 4px">' +
    '<circle cx="66" cy="50" r="36" fill="#ffffff" stroke="#9fb8cf" stroke-width="6"/><path d="M44 54 q14 14 36 6" fill="none" stroke="#cfdeec" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M96 30 q34 -6 50 20 q-6 30 -40 34 q-10 -20 -10 -54 Z" fill="' + MIT + '" stroke="' + MITD + '" stroke-width="5"/></svg>'; }
  M.fropen = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero;
    if (mode === "A" || mode === "B") {
      if (!st.fo) return null;
      tl.fromTo("#mo_frostO" + mode + "In", { scale: 1 }, { scale: 1.2, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 3, immediateRender: false }, t);
      tl.fromTo("#mo_frostO" + mode + "G", { opacity: 0 }, { opacity: 0.9, duration: 0.12, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t);
      Hh.look(mode === "A" ? 16 : -16, 4, t, 0.15);
      PF.X(Hh.p + "head", { r: mode === "A" ? 7 : -7 }, t, 0.2, "power2.out");
      PF.punch(t + 0.05, 1.025);
      Hh.move(mode === "A" ? -26 : 26, 0, mode === "A" ? -3 : 3, t, 0.25, "power2.out");
      if (mode === "B" || o.back) { var tb = Math.max(t + 0.35, (t1 || t + 1) - 0.25); Hh.move(0, 0, 0, tb, 0.2, "power2.inOut"); Hh.look(0, 0, tb, 0.2); PF.X(Hh.p + "head", { r: 0 }, tb, 0.2, "power2.inOut"); }
      return null;
    }
    if (st.fo) return null;
    var html = "";
    ["A", "B"].forEach(function (L) {
      var q = OPN[L];
      html += '<div id="mo_frostO' + L + '" style="position:absolute;left:' + q.x + 'px;top:' + (o.y || 1000) + 'px;width:300px;opacity:0">' +
        '<div id="mo_frostO' + L + 'In" style="position:relative;transform-origin:50% 50%">' +
        '<div id="mo_frostO' + L + 'G" style="position:absolute;left:-14px;top:-14px;right:-14px;bottom:-14px;border-radius:26px;background:#fff3a0;opacity:0"></div>' +
        '<div class="mo-ch" style="position:relative;width:300px;opacity:1;font-size:56px;line-height:1.02;padding:62px 6px 18px"><em style="background:' + q.c + '">' + L + '</em>' +
        (L === "A" ? iconA() + (o.a || "WARM<br>WATER") : iconB() + (o.b || "RUB<br>SNOW")) + '</div></div></div>';
    });
    u.insertAdjacentHTML("beforeend", html);
    st.fo = true;
    var T1 = t1 || 3, TT = TOT(), ty = o.y || 1000;
    ["A", "B"].forEach(function (L, k) {
      var s = "#mo_frostO" + L, si = s + "In", q = OPN[L], r = L === "A" ? -4 : 4;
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
    // nervy v 0-1.5 s: karty postupne poskocia, kamera drgne
    if (T1 > 1.6) {
      tl.fromTo("#mo_frostOAIn", { scale: 1 }, { scale: 1.16, duration: 0.13, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, 0.7);
      tl.fromTo("#mo_frostOBIn", { scale: 1 }, { scale: 1.16, duration: 0.13, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, 1.05);
      // naraz vetra so snehom cez cely obraz (pred postavou, za kartami)
      var gb = "", gr = PF.rnd(5809), gi;
      for (gi = 0; gi < 14; gi++) gb += '<ellipse cx="' + (gr() * 900).toFixed(0) + '" cy="' + (820 + gr() * 560).toFixed(0) + '" rx="' + (120 + gr() * 160).toFixed(0) + '" ry="' + (50 + gr() * 60).toFixed(0) + '" fill="#ffffff" opacity="' + (0.6 + gr() * 0.35).toFixed(2) + '"/>';
      for (gi = 0; gi < 30; gi++) gb += '<circle cx="' + (gr() * 1000).toFixed(0) + '" cy="' + (600 + gr() * 900).toFixed(0) + '" r="' + (6 + gr() * 10).toFixed(1) + '" fill="#ffffff"/>';
      document.getElementById(Hh.p + "float").insertAdjacentHTML("afterend", '<g id="mo_frostGust" opacity="0" transform="translate(-1100 0)">' + gb + '</g>');
      PF.S("#mo_frostGust", { opacity: 1 }, 0.7);
      tl.fromTo("#mo_frostGust", { attr: { transform: "translate(-1100 0)" } }, { attr: { transform: "translate(1300 -60)" }, duration: 0.6, ease: "none", immediateRender: false }, 0.7);
      PF.S("#mo_frostGust", { opacity: 0 }, 1.31);
      Hh.move(10, 0, 4, 0.8, 0.12, "power2.out"); Hh.move(0, 0, 0, 1.25, 0.25, "power2.inOut");
      shake(0.8, 0.25, 8);
    }
    return null;
  };

  // ================= DRUHY HAK: cervene X skace medzi kartami A a B
  M.frtease = function (t, arg, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero, dur = Math.min(+arg || 1.3, (t1 || t + 3) - t - 0.3), i;
    if (!st.ft) {
      u.insertAdjacentHTML("beforeend", '<div id="mo_frostTx" style="position:absolute;left:0;top:0;width:220px;height:220px;opacity:0">' +
        '<svg viewBox="0 0 100 100" style="position:absolute;left:0;top:0;width:220px;height:220px;overflow:visible"><g id="mo_frostTxIn">' +
        '<path d="M16 16 L84 84 M84 16 L16 84" fill="none" stroke="' + PAPER + '" stroke-width="30" stroke-linecap="round"/>' +
        '<path d="M16 16 L84 84 M84 16 L16 84" fill="none" stroke="' + RED + '" stroke-width="18" stroke-linecap="round"/></g></svg></div>');
      st.ft = true;
    }
    var XA = [193, (o.y || 196) - 24], XB = [667, (o.y || 196) - 24];
    shake(t, 0.25, 10);
    R.camTo(t + 0.05, 1.3, 545, 850, 0.22, "power3.out");
    R.setFace(t, "shocked"); Hh.look(0, -6, t, 0.12);
    var n = Math.max(2, Math.floor(dur / 0.3));
    for (i = 0; i < n; i++) {
      var tt = t + 0.15 + i * 0.3, P = i % 2 ? XB : XA;
      tl.set("#mo_frostTx", { x: P[0], y: P[1] }, tt);
      if (i === 0) PF.S("#mo_frostTx", { opacity: 1 }, tt);
      tl.fromTo("#mo_frostTxIn", { scale: 1.8, rotation: -18, svgOrigin: "50 50" }, { scale: 1, rotation: i % 2 ? 6 : -6, svgOrigin: "50 50", duration: 0.13, ease: "power3.in", immediateRender: false }, tt);
      tl.fromTo("#mo_ch" + (i % 2 ? "B" : "A"), { y: 0 }, { y: 10, duration: 0.07, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, tt + 0.13);
      PF.punch(tt + 0.13, 1.035);
    }
    var te = t + 0.15 + n * 0.3;
    PF.O("#mo_frostTx", 1, 0, te - 0.1, 0.12);
    tl.fromTo("#mo_chA,#mo_chB", { scale: 1 }, { scale: 1.12, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, te);
    R.setFace(te + 0.2, C().face0); Hh.look(0, 0, te + 0.2, 0.2);
    var tb = Math.min(te + 0.5, (t1 || te + 1) - 0.35);
    R.camTo(tb, 1.0, 540, 960, 0.3, "power2.inOut");
    return null;
  };

  // ================= RUKA ZBLIZKA (velka karta)
  var FING = [[300, 150, 62], [370, 108, 62], [440, 128, 62], [508, 186, 58]];
  function handBuild() {
    if (st.fh) return st.fh;
    var u = UI(), s = "", i, W = 860, Hh = 760, rr = PF.rnd(5805);
    s += '<defs><clipPath id="mo_frostHc"><rect x="0" y="0" width="' + W + '" height="' + Hh + '" rx="20"/></clipPath></defs><g clip-path="url(#mo_frostHc)">';
    s += '<rect width="' + W + '" height="' + Hh + '" fill="#d6e7f4"/><path d="M0 560 C 200 520 600 540 860 500 V760 H0 Z" fill="#eef5fb"/>';
    for (i = 0; i < 24; i++) s += '<circle cx="' + (rr() * W).toFixed(0) + '" cy="' + (rr() * Hh).toFixed(0) + '" r="' + (4 + rr() * 5).toFixed(1) + '" fill="#ffffff" opacity="0.8"/>';
    // ruka
    s += '<rect x="270" y="590" width="320" height="200" rx="30" fill="' + SUIT + '" stroke="' + SUITD + '" stroke-width="6"/><rect x="262" y="580" width="336" height="52" rx="22" fill="' + SUITD + '"/>';
    s += '<rect x="196" y="360" width="72" height="200" rx="36" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6" transform="rotate(-36 262 540)"/>';
    FING.forEach(function (f) { s += '<rect x="' + f[0] + '" y="' + f[1] + '" width="' + f[2] + '" height="' + (470 - f[1]) + '" rx="' + (f[2] / 2) + '" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6"/>'; });
    s += '<rect x="288" y="360" width="284" height="262" rx="90" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6"/>';
    s += '<path d="M330 470 q40 22 90 10 M450 500 q40 -10 80 6" fill="none" stroke="' + SKIND + '" stroke-width="5" stroke-linecap="round" opacity="0.7"/>';
    FING.forEach(function (f, k) {
      s += '<rect id="mo_frostT' + k + '" x="' + f[0] + '" y="' + f[1] + '" width="' + f[2] + '" height="112" rx="' + (f[2] / 2) + '" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6"/>' +
        '<rect x="' + (f[0] + 13) + '" y="' + (f[1] + 14) + '" width="' + (f[2] - 26) + '" height="40" rx="13" fill="#ffffff" opacity="0.35"/>';
    });
    // praskliny + cervena ziara
    var ck = "";
    [[0, 1], [1, 1]].forEach(function (q) { var f = FING[q[0]], x = f[0] + f[2] / 2, y = f[1] + 30;
      ck += "M" + (x - 8) + " " + y + " l12 26 l-14 22 l16 26 l-10 30 l14 34 M" + (x + 4) + " " + (y + 60) + " l18 14 M" + (x - 6) + " " + (y + 100) + " l-16 16 "; });
    s += '<g id="mo_frostCkG" opacity="0"><rect x="296" y="100" width="140" height="130" rx="40" fill="' + RED + '" opacity="0.28"/></g>';
    s += '<path id="mo_frostCk" d="' + ck + '" fill="none" stroke="#b3201c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="100"/>';
    // ladova glazura + modre skvrny
    s += '<g id="mo_frostGz" opacity="0">' + [0, 1].map(function (k) { var f = FING[k]; return '<rect x="' + (f[0] + 4) + '" y="' + (f[1] + 4) + '" width="' + (f[2] - 8) + '" height="100" rx="' + (f[2] / 2 - 4) + '" fill="#ffffff" opacity="0.45"/>' +
      '<path d="M' + (f[0] + 16) + ' ' + (f[1] + 24) + ' l20 30 M' + (f[0] + 38) + ' ' + (f[1] + 20) + ' l10 18" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>'; }).join("") +
      '<path d="M270 120 l14 0 m-7 -7 v14 M454 70 l16 0 m-8 -8 v16 M246 220 l12 0 m-6 -6 v12" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/></g>';
    s += '<g id="mo_frostBl" opacity="0"><circle cx="322" cy="190" r="16" fill="#7f8fcf" opacity="0.8"/><circle cx="344" cy="226" r="11" fill="#6f7fc0" opacity="0.8"/><circle cx="392" cy="150" r="15" fill="#7f8fcf" opacity="0.8"/><circle cx="410" cy="196" r="12" fill="#6f7fc0" opacity="0.8"/></g>';
    // brnenie
    s += '<g id="mo_frostNb" opacity="0" fill="none" stroke="#3f7fbf" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M250 150 l-18 -10 l10 -14 l-18 -10"/><path d="M330 72 l-6 -18 l14 -4 l-6 -18"/><path d="M420 56 l6 -18 l14 4 l6 -18"/><path d="M482 120 l18 -10 l-8 -14 l18 -10"/></g>';
    // palcak
    s += '<g id="mo_frostMt"><path d="M262 520 Q 196 470 214 420 Q 236 380 288 420 L 290 250 Q 292 84 432 84 Q 576 84 578 250 L 580 640 L 280 640 Z" fill="' + MIT + '" stroke="' + MITD + '" stroke-width="8" stroke-linejoin="round"/>' +
      '<rect x="272" y="560" width="316" height="84" rx="22" fill="#3a5688" stroke="' + MITD + '" stroke-width="6"/>' +
      '<g fill="#ffffff" opacity="0.85"><path d="M432 260 l0 60 M406 274 l52 32 M458 274 l-52 32" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><circle cx="350" cy="400" r="8"/><circle cx="512" cy="400" r="8"/><circle cx="432" cy="440" r="8"/></g></g>';
    // snehova gula v palcaku
    s += '<g id="mo_frostSn" opacity="0"><g id="mo_frostSnIn"><path d="M58 18 q66 -18 92 30 q-6 64 -76 66 q-30 -40 -16 -96 Z" fill="' + MIT + '" stroke="' + MITD + '" stroke-width="6"/>' +
      '<circle cx="0" cy="40" r="74" fill="#ffffff" stroke="#a9c2d8" stroke-width="7"/><path d="M-40 52 q26 26 66 8" fill="none" stroke="#d3e2ef" stroke-width="8" stroke-linecap="round"/><circle cx="-24" cy="16" r="9" fill="#e3eef7"/></g></g>';
    var cr = ""; for (i = 0; i < 8; i++) cr += '<circle id="mo_frostCr' + i + '" cx="0" cy="0" r="' + (8 + (i % 3) * 3) + '" fill="#ffffff" stroke="#a9c2d8" stroke-width="3" opacity="0"/>';
    s += '<g>' + cr + '</g>';
    // druha ruka (trie)
    s += '<g id="mo_frostH2" opacity="0"><g id="mo_frostH2In"><rect x="640" y="250" width="280" height="190" rx="30" fill="' + SUIT + '" stroke="' + SUITD + '" stroke-width="6"/>' +
      [[260, 50], [300, 44], [340, 46], [380, 40]].map(function (f, k) { return '<rect x="' + (360 + k * 6) + '" y="' + f[0] + '" width="' + (260 - k * 10) + '" height="' + f[1] + '" rx="' + (f[1] / 2) + '" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6"/>'; }).join("") +
      '<rect x="520" y="246" width="160" height="200" rx="70" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6"/><rect x="470" y="204" width="130" height="56" rx="28" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6" transform="rotate(-20 600 232)"/></g></g>';
    // zakaz
    s += '<g id="mo_frostNo" opacity="0"><circle cx="430" cy="330" r="290" fill="none" stroke="' + PAPER + '" stroke-width="66"/><path d="M225 125 L635 535" stroke="' + PAPER + '" stroke-width="66" stroke-linecap="round"/>' +
      '<circle cx="430" cy="330" r="290" fill="none" stroke="' + RED + '" stroke-width="44"/><path d="M225 125 L635 535" stroke="' + RED + '" stroke-width="44" stroke-linecap="round"/></g>';
    // cerveny kriz
    s += '<g id="mo_frostMd" opacity="0"><g id="mo_frostMdIn"><circle cx="720" cy="300" r="96" fill="#ffffff" stroke="' + RED + '" stroke-width="10"/><path d="M698 236 h44 v42 h42 v44 h-42 v42 h-44 v-42 h-42 v-44 h42 Z" fill="' + RED + '"/></g></g>';
    // stitky
    s += tag(28, 28, 220, "NUMB", BLUE, "mo_frostTgN") + tag(560, 28, 272, "DAMAGE", RED, "mo_frostTgD") + tag(200, 654, 460, "MEDICAL HELP", RED, "mo_frostTgM");
    s += '</g>';
    u.insertAdjacentHTML("beforeend", '<div class="mo" id="mo_frostHp" style="top:400px"><div class="mo-paper" id="mo_frostHpIn" style="padding:12px;width:' + W + 'px">' +
      '<svg viewBox="0 0 ' + W + ' ' + Hh + '" style="position:static;display:block;width:' + W + 'px;height:' + Hh + 'px">' + s + '</svg></div></div>');
    PF.P("mo_frostMt", 430, 360, {});
    PF.P("mo_frostH2In", 600, 330, { tx: 520 });
    PF.P("mo_frostMdIn", 720, 300, {});
    st.fh = { on: false, busy: 0 };
    return st.fh;
  }
  function tips(col, t, dur, from) { if (dur) PF.F("#mo_frostT0,#mo_frostT1", from, col, t, dur); else PF.S("#mo_frostT0,#mo_frostT1", { fill: col }, t); }
  M.frhand = function (t, mode, t1, o) {
    o = o || {}; var S = handBuild(), end = t1 || t + 3, i;
    function open(glove) {
      var t0 = t - 0.03;
      if (!S.on) {
        PF.S("#mo_frostNb,#mo_frostSn,#mo_frostH2,#mo_frostNo,#mo_frostMd,#mo_frostGz,#mo_frostBl,#mo_frostCkG,#mo_frostTgN,#mo_frostTgD,#mo_frostTgM", { opacity: 0 }, t0);
        PF.S("#mo_frostCk", { attr: { "stroke-dashoffset": 100 } }, t0);
        PF.S("#mo_frostMt", { opacity: glove ? 1 : 0 }, t0); PF.X("mo_frostMt", { tx: 0, ty: 0, r: 0 }, t0, 0);
        PF.X("mo_frostH2In", { tx: 520 }, t0, 0);
        tips(glove ? SKIN : PALE, t0);
        PF.O("#mo_frostHp", 0, 1, t, 0.06); popIn("#mo_frostHpIn", t, -5, -1); S.on = true; S.busy = t + 0.1;
      }
      R.dirty("frhand", function (tt, d) { if (S.on) PF.O("#mo_frostHp", 1, 0, Math.max(tt, S.busy), d ? 0.18 : 0.01); S.on = false; });
    }
    if (mode === "off") { R.clean("frhand", t, 0.18); return null; }
    if (mode === "glove") {                 // palcak sa stiahne a odleti
      open(true);
      var tg = t + 0.42;
      PF.X("mo_frostMt", { ty: -60, r: -6 }, tg, 0.16, "power2.out");
      PF.X("mo_frostMt", { tx: 640, ty: -520, r: 50 }, tg + 0.16, 0.36, "power2.in");
      PF.S("#mo_frostMt", { opacity: 0 }, tg + 0.54);
      PF.punch(tg + 0.1, 1.02);
      S.busy = tg + 0.6;
      return null;
    }
    if (mode === "pale") {                  // dva konceky zbelu, brnenie, NUMB
      tips(PALE, t, 0.5, SKIN);
      PF.O("#mo_frostNb", 0, 1, t + 0.25, 0.05);
      var nb = Math.max(1, Math.floor((end - t - 0.6) / 0.24));
      tl.fromTo("#mo_frostNb", { opacity: 1 }, { opacity: 0.25, duration: 0.12, ease: "none", yoyo: true, repeat: 2 * nb - 1, immediateRender: false }, t + 0.3);
      PF.O("#mo_frostTgN", 0, 1, t + 0.45, 0.05);
      tl.fromTo("#mo_frostTgN", { scale: 0.3, svgOrigin: "138 67" }, { scale: 1, svgOrigin: "138 67", duration: 0.28, ease: "back.out(2.2)", immediateRender: false }, t + 0.45);
      S.busy = Math.max(S.busy, t + 0.75);
      return null;
    }
    if (mode === "rub") {                   // snehova gula drhne konceky
      open(false);
      var tr = t + 0.2, dR = Math.max(0.9, Math.min(2.6, end - tr - 0.3)), n = Math.max(2, Math.floor(dR / 0.3));
      PF.S("#mo_frostSnIn", { attr: { transform: "translate(520 170) rotate(10)" } }, t - 0.02);
      PF.O("#mo_frostSn", 0, 1, t + 0.05, 0.08);
      tl.fromTo("#mo_frostSnIn", { attr: { transform: "translate(760 120) rotate(30)" } }, { attr: { transform: "translate(520 170) rotate(10)" }, duration: 0.2, ease: "power2.out", immediateRender: false }, t + 0.02);
      tl.fromTo("#mo_frostSnIn", { attr: { transform: "translate(520 170) rotate(10)" } }, { attr: { transform: "translate(310 190) rotate(-14)" }, duration: 0.15, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, tr);
      for (i = 0; i < 8; i++) { var tc = tr + 0.15 + i * (dR - 0.3) / 8, cx = 300 + (i % 4) * 60, sel = "#mo_frostCr" + i;
        PF.S(sel, { opacity: 1 }, tc);
        tl.fromTo(sel, { attr: { transform: "translate(" + cx + " 190)" } }, { attr: { transform: "translate(" + (cx + (i % 2 ? 90 : -90)) + " 420)" }, duration: 0.45, ease: "power1.in", immediateRender: false }, tc);
        PF.S(sel, { opacity: 0 }, tc + 0.45); }
      S.snE = tr + 2 * n * 0.15;
      PF.O("#mo_frostSn", 1, 0, Math.min(end - 0.15, Math.max(S.snE, t + 1)), 0.12);
      return null;
    }
    if (mode === "crack") {                 // cervene praskliny pod kozou
      PF.O("#mo_frostCkG", 0, 1, t, 0.15);
      tl.fromTo("#mo_frostCk", { attr: { "stroke-dashoffset": 100 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.4, ease: "power1.out", immediateRender: false }, t);
      PF.O("#mo_frostTgD", 0, 1, t + 0.3, 0.05);
      tl.fromTo("#mo_frostTgD", { scale: 0.3, svgOrigin: "696 67" }, { scale: 1, svgOrigin: "696 67", duration: 0.28, ease: "back.out(2.2)", immediateRender: false }, t + 0.3);
      tl.fromTo("#mo_frostHpIn", { x: -8 }, { x: 8, duration: 0.05, ease: "none", yoyo: true, repeat: 5, immediateRender: false }, t + 0.1);
      PF.S("#mo_frostHpIn", { x: 0 }, t + 0.42);
      PF.punch(t + 0.1, 1.03);
      S.busy = Math.max(S.busy, t + 0.6);
      return null;
    }
    if (mode === "two") {                   // druha ruka sa trie o prsty
      open(false);
      PF.S("#mo_frostSn", { opacity: 0 }, t); PF.O("#mo_frostCkG,#mo_frostTgD", 1, 0, t, 0.1); PF.S("#mo_frostCk", { attr: { "stroke-dashoffset": 100 } }, t + 0.1);
      PF.S("#mo_frostH2", { opacity: 1 }, t);
      PF.X("mo_frostH2In", { tx: 0 }, t, 0.22, "power2.out");
      var n2 = Math.max(2, Math.floor((Math.min(1.6, end - t - 0.6)) / 0.28));
      PF.XY("mo_frostH2In", { tx: -110, ty: 18 }, t + 0.24, 0.14, "sine.inOut", 2 * n2 - 1);
      return null;
    }
    if (mode === "no") {                    // velky cerveny zakaz
      slam("#mo_frostNo", t, "430 330"); PF.punch(t + 0.15, 1.04); shake(t + 0.15, 0.2, 9);
      S.busy = Math.max(S.busy, t + 0.4);
      return null;
    }
    if (mode === "hard") {                  // konceky stvrdnu: ladova glazura
      open(false);
      PF.O("#mo_frostGz", 0, 1, t + 0.25, 0.3);
      tips("#f8fbff", t + 0.25, 0.3, PALE);
      tl.fromTo("#mo_frostT0,#mo_frostT1", { scale: 1 }, { scale: 1.06, transformOrigin: "50% 50%", duration: 0.1, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t + 0.3);
      PF.punch(t + 0.3, 1.02);
      return null;
    }
    if (mode === "blue") {
      tips(ICEB, t, 0.35, "#f8fbff"); PF.O("#mo_frostBl", 0, 1, t + 0.15, 0.25);
      S.busy = Math.max(S.busy, t + 0.5);
      return null;
    }
    if (mode === "med") {                   // cerveny kriz pulzuje + MEDICAL HELP
      PF.O("#mo_frostMd", 0, 1, t, 0.05);
      PF.X("mo_frostMdIn", { s: 0.3 }, t - 0.01, 0); PF.X("mo_frostMdIn", { s: 1 }, t, 0.3, "back.out(2.4)");
      var np = Math.max(1, Math.floor((end - t - 0.7) / 0.5));
      PF.XY("mo_frostMdIn", { s: 1.12 }, t + 0.35, 0.25, "sine.inOut", 2 * np - 1);
      PF.O("#mo_frostTgM", 0, 1, t + 0.15, 0.05);
      tl.fromTo("#mo_frostTgM", { scale: 0.3, svgOrigin: "430 693" }, { scale: 1, svgOrigin: "430 693", duration: 0.28, ease: "back.out(2.2)", immediateRender: false }, t + 0.15);
      PF.punch(t + 0.2, 1.03);
      S.busy = Math.max(S.busy, t + 0.5);
      return null;
    }
    return null;
  };

  // ================= STOL S LAVOROM (chata)
  M.frbowl = function (t, mode, t1, o) {
    o = o || {}; var Hh = C().hero, p = Hh.p;
    if (!st.fb) {
      var tb = '<g filter="url(#cut)"><rect x="200" y="1290" width="40" height="190" fill="#6e4526"/><rect x="840" y="1290" width="40" height="190" fill="#6e4526"/>' +
        '<rect x="170" y="1186" width="740" height="118" rx="8" fill="#8a5a34" stroke="#5e3b20" stroke-width="6"/><path d="M190 1230 H890 M190 1266 H890" stroke="#6e4526" stroke-width="4" opacity="0.6"/>' +
        '<rect x="140" y="1150" width="800" height="42" rx="10" fill="#b07848" stroke="#5e3b20" stroke-width="6"/></g>';
      var bw = '<g id="mo_frostBwW"><ellipse cx="540" cy="1074" rx="252" ry="40" fill="#8fd0f5"/>' +
        '<ellipse id="mo_frostRp0" cx="430" cy="1076" rx="40" ry="8" fill="none" stroke="#ffffff" stroke-width="4" opacity="0"/><ellipse id="mo_frostRp1" cx="650" cy="1076" rx="40" ry="8" fill="none" stroke="#ffffff" stroke-width="4" opacity="0"/></g>' +
        '<path d="M282 1070 Q 300 1150 330 1156 H750 Q 780 1150 798 1070 Q 540 1124 282 1070 Z" fill="#f4f8fb" stroke="#9fb8cf" stroke-width="6" stroke-linejoin="round"/>' +
        '<path d="M282 1070 Q 540 1124 798 1070" fill="none" stroke="#3f7fbf" stroke-width="12" stroke-linecap="round"/><path d="M330 1110 Q 540 1140 750 1110" fill="none" stroke="#dbe7f1" stroke-width="8"/>';
      document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_frostBw" opacity="0"><g id="mo_frostBwIn">' + tb + bw + '</g></g>');
      PF.P("mo_frostBwIn", 540, 1300, { ty: 560 });
      st.fb = { on: false };
    }
    var td = t + 0.4;
    PF.S("#mo_frostBw", { opacity: 1 }, t);
    PF.X("mo_frostBwIn", { ty: 0 }, t, 0.36, "back.out(1.4)");
    Hh.move(0, 30, 0, td, 0.3, "power2.inOut");
    PF.O("#" + p + "armL .mo_frostMit, #" + p + "armR .mo_frostMit", 1, 0, td, 0.12);
    [0, 1].forEach(function (k) { var sel = "#mo_frostRp" + k;
      if (PF.VO.total > 0) { var n = Math.max(1, Math.floor(((t1 || t + 3) + 6 - td) / 1.1));
        tl.fromTo(sel, { attr: { rx: 20, ry: 4 }, opacity: 0.9 }, { attr: { rx: 90, ry: 16 }, opacity: 0, duration: 1.1, ease: "power1.out", repeat: n - 1, immediateRender: false }, td + 0.2 + k * 0.5); } });
    faceSet(td + 0.2, "smile"); Hh.puff(td + 0.3);
    PF.punch(td + 0.05, 1.02);
    st.fb.on = true;
    R.dirty("frbowl", function (tt, d) { if (!st.fb.on) return; st.fb.on = false; var q = d ? 0.3 : 0.01;
      PF.X("mo_frostBwIn", { ty: 560 }, tt, q, "power2.in"); PF.S("#mo_frostBw", { opacity: 0 }, tt + q + 0.01);
      PF.S("#mo_frostRp0,#mo_frostRp1", { opacity: 0 }, tt + q + 0.01);
      Hh.move(0, 0, 0, tt, q, "power2.inOut");
      PF.O("#" + p + "armL .mo_frostMit, #" + p + "armR .mo_frostMit", 0, 1, tt, d ? 0.12 : 0.01); });
    return null;
  };

  // ================= TEPLOMER (karta vpravo)
  var TY = { cold: 330, warm: 215, hot: 95 };
  M.frtherm = function (t, mode, t1, o) {
    o = o || {}; var u = UI();
    if (!st.fm) {
      var s = '<rect x="150" y="40" width="190" height="110" rx="14" fill="#fbe0dc"/><rect x="150" y="160" width="190" height="110" rx="14" fill="#dcf2dc"/><rect x="150" y="280" width="190" height="100" rx="14" fill="#dcebf7"/>' +
        txt(245, 112, "HOT", 50, RED) + txt(245, 232, "WARM", 50, GREEN) + txt(245, 346, "COLD", 50, BLUE) +
        '<rect id="mo_frostTwG" x="142" y="152" width="206" height="126" rx="18" fill="none" stroke="' + GREEN + '" stroke-width="10" opacity="0"/>' +
        '<g id="mo_frostThX" opacity="0">' + xmark(245, 95, 52) + '</g>' +
        '<defs><clipPath id="mo_frostThC"><rect x="58" y="30" width="44" height="380" rx="22"/></clipPath></defs>' +
        '<rect x="50" y="22" width="60" height="396" rx="30" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>' +
        '<g clip-path="url(#mo_frostThC)"><rect id="mo_frostTm" x="58" y="' + TY.cold + '" width="44" height="400" fill="' + RED + '"/></g>' +
        '<circle cx="80" cy="430" r="40" fill="' + RED + '" stroke="' + INK + '" stroke-width="7"/><path d="M80 380 V420" stroke="' + RED + '" stroke-width="26"/>';
      u.insertAdjacentHTML("beforeend", '<div class="mo mo-right" id="mo_frostTh" style="top:' + (o.y || 450) + 'px"><div class="mo-paper" id="mo_frostThIn" style="padding:12px 12px 8px;width:340px">' +
        '<svg viewBox="0 0 360 480" style="position:static;display:block;width:340px;height:453px">' + s + '</svg></div></div>');
      st.fm = { on: false, busy: 0 };
    }
    var S = st.fm, Y = function (k) { return { attr: { y: TY[k] } }; };
    if (!mode) {
      PF.S("#mo_frostTm", Y("cold"), t - 0.02); PF.S("#mo_frostThX,#mo_frostTwG", { opacity: 0 }, t - 0.02);
      PF.O("#mo_frostTh", 0, 1, t, 0.06); popIn("#mo_frostThIn", t, 8, 2); S.on = true;
      tl.fromTo("#mo_frostTm", Y("cold"), Object.assign(Y("warm"), { duration: 0.45, ease: "power2.out", immediateRender: false }), t + 0.2);
      PF.O("#mo_frostTwG", 0, 1, t + 0.6, 0.1);
      S.busy = t + 0.7;
      R.dirty("frtherm", function (tt, d) { if (S.on) PF.O("#mo_frostTh", 1, 0, Math.max(tt, S.busy), d ? 0.18 : 0.01); S.on = false; });
      return null;
    }
    if (mode === "hot") {                   // skoci k HOT, X, spat na WARM
      tl.fromTo("#mo_frostTm", Y("warm"), Object.assign(Y("hot"), { duration: 0.18, ease: "power2.out", immediateRender: false }), t);
      slam("#mo_frostThX", t + 0.2, "245 95"); PF.punch(t + 0.35, 1.03); shake(t + 0.35, 0.15, 6);
      tl.fromTo("#mo_frostTm", Y("hot"), Object.assign(Y("warm"), { duration: 0.3, ease: "power2.inOut", immediateRender: false }), t + 0.45);
      tl.fromTo("#mo_frostTwG", { opacity: 1 }, { opacity: 0.2, duration: 0.1, yoyo: true, repeat: 3, ease: "none", immediateRender: false }, t + 0.75);
      S.busy = t + 1.2;
      return null;
    }
    return null;
  };

  // ================= CASOVAC 15–30 MIN (velka karta)
  M.frtimer = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), R0 = 170, CIRC = 2 * Math.PI * R0;
    if (!st.fq) {
      var s = '<circle cx="300" cy="230" r="' + R0 + '" fill="#f3f7fa" stroke="#dfe6ec" stroke-width="34"/>' +
        '<circle id="mo_frostTq" cx="300" cy="230" r="' + R0 + '" fill="none" stroke="#f2a93b" stroke-width="34" stroke-dasharray="' + CIRC.toFixed(1) + ' ' + CIRC.toFixed(1) + '" stroke-dashoffset="' + CIRC.toFixed(1) + '" transform="rotate(-90 300 230)"/>' +
        '<g id="mo_frostTqH"><path d="M300 230 V96" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/></g><circle cx="300" cy="230" r="14" fill="' + INK + '"/>' +
        // prsty vo vode
        '<g transform="translate(0 6)"><rect x="236" y="150" width="56" height="150" rx="28" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6"/><rect x="306" y="134" width="56" height="166" rx="28" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6"/>' +
        '<rect id="mo_frostQt0" x="236" y="150" width="56" height="70" rx="28" fill="' + PALE + '" stroke="' + SKIND + '" stroke-width="6"/><rect id="mo_frostQt1" x="306" y="134" width="56" height="70" rx="28" fill="' + PALE + '" stroke="' + SKIND + '" stroke-width="6"/>' +
        '<path d="M190 262 q28 -14 56 0 q28 14 56 0 q28 -14 56 0 q28 14 56 0 V330 H190 Z" fill="#7cc4f2" opacity="0.85"/></g>';
      u.insertAdjacentHTML("beforeend", '<div class="mo" id="mo_frostTi" style="top:' + (o.y || 400) + 'px"><div class="mo-paper" id="mo_frostTiIn" style="padding:14px 20px 8px;width:600px">' +
        '<svg viewBox="0 0 600 460" style="position:static;display:block;width:600px;height:460px">' + s + '</svg>' +
        '<div style="font-family:Pop;font-weight:600;font-size:86px;line-height:1;color:' + INK + ';padding:4px 0 10px">15–30 MIN</div></div></div>');
      PF.P("mo_frostTqH", 300, 230, {});
      st.fq = { on: false, busy: 0 };
    }
    var S = st.fq;
    if (!mode) {
      PF.S("#mo_frostTq", { attr: { "stroke-dashoffset": CIRC } }, t - 0.02); PF.S("#mo_frostQt0,#mo_frostQt1", { fill: PALE }, t - 0.02); PF.X("mo_frostTqH", { r: 0 }, t - 0.02, 0);
      PF.S("#mo_frostTq", { stroke: "#f2a93b" }, t - 0.02);
      PF.O("#mo_frostTi", 0, 1, t, 0.06); popIn("#mo_frostTiIn", t, -6, -1); S.on = true;
      tl.fromTo("#mo_frostTq", { attr: { "stroke-dashoffset": CIRC } }, { attr: { "stroke-dashoffset": CIRC / 2 }, duration: 0.7, ease: "power1.inOut", immediateRender: false }, t + 0.2);
      PF.X("mo_frostTqH", { r: 180 }, t + 0.2, 0.7, "power1.inOut");
      PF.F("#mo_frostQt0,#mo_frostQt1", PALE, "#e6b4a0", t + 0.3, 0.7);
      S.busy = t + 1.0;
      R.dirty("frtimer", function (tt, d) { if (S.on) PF.O("#mo_frostTi", 1, 0, Math.max(tt, S.busy), d ? 0.18 : 0.01); S.on = false; });
      return null;
    }
    if (mode === "full") {
      var d = Math.max(0.5, Math.min(0.9, (t1 || t + 2) - t - 0.5));
      tl.fromTo("#mo_frostTq", { attr: { "stroke-dashoffset": CIRC / 2 } }, { attr: { "stroke-dashoffset": 0 }, duration: d, ease: "power1.inOut", immediateRender: false }, t);
      PF.X("mo_frostTqH", { r: 360 }, t, d, "power1.inOut");
      tl.fromTo("#mo_frostTq", { stroke: "#f2a93b" }, { stroke: GREEN, duration: 0.3, ease: "none", immediateRender: false }, t + d * 0.5);
      PF.F("#mo_frostQt0,#mo_frostQt1", "#e6b4a0", PINK, t, d);
      tl.fromTo("#mo_frostTiIn", { scale: 1 }, { scale: 1.06, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + d);
      S.busy = t + d + 0.3;
      return null;
    }
    return null;
  };

  // ================= TEPLO NIE: ohen, radiator, vyhrievacia podlozka
  var HEAT = { fire: [30, "FIRE"], radiator: [385, "RADIATOR"], pad: [740, "HEATING PAD"] };
  function heatIcon(k) {
    if (k === "fire") return '<path d="M60 170 L230 140 M60 140 L230 170" stroke="#6e4526" stroke-width="22" stroke-linecap="round"/>' +
      '<path d="M145 30 C 190 70 210 110 190 140 C 175 160 115 160 100 140 C 82 112 100 84 120 70 C 120 92 130 100 140 96 C 128 70 134 50 145 30 Z" fill="#f2702b"/>' +
      '<path d="M146 80 C 168 100 172 124 160 138 C 150 148 132 148 124 138 C 116 124 126 108 134 100 C 136 112 142 114 146 110 Z" fill="#ffd24a"/>';
    if (k === "radiator") { var r = '<rect x="40" y="60" width="210" height="16" rx="6" fill="#9aa6b2"/><rect x="40" y="166" width="210" height="16" rx="6" fill="#9aa6b2"/>', i;
      for (i = 0; i < 6; i++) r += '<rect x="' + (46 + i * 34) + '" y="50" width="26" height="140" rx="12" fill="#e9eef2" stroke="#8592a0" stroke-width="5"/>';
      return r + '<path d="M90 40 q-10 -12 0 -24 M145 40 q-10 -12 0 -24 M200 40 q-10 -12 0 -24" fill="none" stroke="#f2702b" stroke-width="6" stroke-linecap="round"/>'; }
    return '<rect x="50" y="70" width="190" height="110" rx="26" fill="#e98aa8" stroke="#b9587a" stroke-width="6"/><path d="M70 100 H220 M70 125 H220 M70 150 H220" stroke="#f5b8cb" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M240 150 q30 0 26 30 q-4 20 -24 22" fill="none" stroke="#5a6470" stroke-width="7"/><rect x="226" y="196" width="30" height="20" rx="5" fill="#5a6470"/>' +
      '<path d="M100 56 q-10 -12 0 -24 M150 56 q-10 -12 0 -24 M200 56 q-10 -12 0 -24" fill="none" stroke="#f2702b" stroke-width="6" stroke-linecap="round"/>';
  }
  M.frheat = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero, q = HEAT[mode];
    if (!q) return null;
    if (!st.fx) {
      var html = "";
      Object.keys(HEAT).forEach(function (k) {
        html += '<div id="mo_frostHt_' + k + '" style="position:absolute;left:' + HEAT[k][0] + 'px;top:' + (o.y || 1110) + 'px;width:310px;opacity:0"><div class="mo-paper" id="mo_frostHt_' + k + 'In" style="padding:10px 10px 12px">' +
          '<svg viewBox="0 0 290 230" style="position:static;display:block;width:290px;height:230px">' + heatIcon(k) + '<g id="mo_frostHx_' + k + '" opacity="0">' + xmark(145, 115, 78) + '</g></svg>' +
          '<span class="mo-lbl" style="font-size:' + (k === "pad" ? 34 : 38) + 'px">' + HEAT[k][1] + '</span></div></div>';
      });
      u.insertAdjacentHTML("beforeend", html);
      st.fx = { on: {}, busy: 0 };
    }
    var S = st.fx, s = "#mo_frostHt_" + mode;
    PF.S("#mo_frostHx_" + mode, { opacity: 0 }, t - 0.02);
    PF.O(s, 0, 1, t, 0.06); popIn(s + "In", t, mode === "radiator" ? 6 : -6, mode === "radiator" ? 2 : -2);
    slam("#mo_frostHx_" + mode, t + 0.38, "145 115"); PF.punch(t + 0.53, 1.03); shake(t + 0.53, 0.15, 6);
    PF.XY(Hh.p + "head", { r: 6 }, t + 0.38, 0.09, "sine.inOut", 3);
    S.on[mode] = true; S.busy = t + 0.6;
    R.dirty("frheat", function (tt, d) { Object.keys(S.on).forEach(function (k) { if (S.on[k]) PF.O("#mo_frostHt_" + k, 1, 0, Math.max(tt, S.busy), d ? 0.18 : 0.01); }); S.on = {}; });
    return null;
  };

  // ================= ROZMRAZIT A ZNOVA ZAMRZNUT: slucka THAW/FREEZE
  M.frloop = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero, p = Hh.p, a0 = C().arms0, end = t1 || t + 4;
    if (!st.fp) {
      var arc = function (a0d, a1d, col) { var r = 150, cx = 220, cy = 236, A = a0d * Math.PI / 180, B = a1d * Math.PI / 180,
          x0 = cx + r * Math.cos(A), y0 = cy + r * Math.sin(A), x1 = cx + r * Math.cos(B), y1 = cy + r * Math.sin(B), hd = B + Math.PI / 2,
          ax = x1 + 26 * Math.cos(hd - 2.5), ay = y1 + 26 * Math.sin(hd - 2.5), bx = x1 + 26 * Math.cos(hd + 2.5), by = y1 + 26 * Math.sin(hd + 2.5);
        return '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="22" stroke-linecap="round"/>' +
          '<path d="M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ' L' + (x1 + 30 * Math.cos(hd)).toFixed(1) + ' ' + (y1 + 30 * Math.sin(hd)).toFixed(1) + ' L' + bx.toFixed(1) + ' ' + by.toFixed(1) + ' Z" fill="' + col + '" stroke="' + col + '" stroke-width="8" stroke-linejoin="round"/>'; };
      var s = '<rect width="440" height="470" fill="#eaf3fa"/>' +
        '<g id="mo_frostLpA">' + arc(-160, -25, "#f2a93b") + arc(20, 155, "#5aa9e6") + '</g>' +
        '<g id="mo_frostLpR" opacity="0">' + arc(-160, -25, RED) + arc(20, 155, RED) + '</g>' +
        '<rect x="188" y="150" width="64" height="200" rx="32" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="6"/><rect id="mo_frostLt" x="188" y="150" width="64" height="80" rx="32" fill="' + PALE + '" stroke="' + SKIND + '" stroke-width="6"/>' +
        '<path d="M150 360 Q 220 330 290 360 V380 H150 Z" fill="' + SUIT + '"/>' +
        txt(220, 52, "THAW", 48, "#c96a12") + txt(220, 452, "FREEZE", 48, "#2f6fb5") +
        '<g id="mo_frostLm" opacity="0"><rect x="40" y="200" width="360" height="80" rx="14" fill="' + RED + '" stroke="' + PAPER + '" stroke-width="7"/>' + txt(220, 256, "MORE DAMAGE", 46, "#ffffff") + '</g>';
      u.insertAdjacentHTML("beforeend", '<div class="mo mo-right" id="mo_frostLp" style="top:' + (o.y || 470) + 'px"><div class="mo-paper" id="mo_frostLpIn" style="padding:10px;width:440px">' +
        '<svg viewBox="0 0 440 470" style="position:static;display:block;width:440px;height:470px">' + s + '</svg></div></div>');
      st.fp = { on: false, wait: false, te: 0 };
    }
    var S = st.fp;
    if (!mode) {
      var te = end - 0.4; S.te = te;
      PF.S("#mo_frostLpR,#mo_frostLm", { opacity: 0 }, t - 0.02); PF.S("#mo_frostLt", { fill: PALE }, t - 0.02);
      PF.O("#mo_frostLp", 0, 1, t, 0.06); popIn("#mo_frostLpIn", t, 7, 2); S.on = true;
      Hh.move(-230, 0, 0, t, 0.4, "power2.inOut"); Hh.look(14, 0, t + 0.2, 0.2);
      var n = Math.max(1, Math.floor((te - t - 0.2) / 1.0));
      tl.fromTo("#mo_frostLpA,#mo_frostLpR", { rotation: 0, svgOrigin: "220 236" }, { rotation: 360 * n, svgOrigin: "220 236", duration: n * 1.0, ease: "none", immediateRender: false }, t + 0.2);
      for (var i = 0; i < n * 2; i++) PF.F("#mo_frostLt", i % 2 ? "#f3c09a" : PALE, i % 2 ? PALE : "#f3c09a", t + 0.2 + i * 0.5, 0.3);
      faceSet(t + 0.1, "worried");
      Hh.move(0, 0, 0, te, 0.3, "power2.inOut"); Hh.look(0, 0, te, 0.2);
      PF.O("#mo_frostLp", 1, 0, te + 0.1, 0.15);
      R.dirty("frloop", function (tt, d) { if (!S.on) return; S.on = false; tt = Math.max(tt, S.te + 0.32); PF.S("#mo_frostLp", { opacity: 0 }, tt);
        if (S.wait) { Hh.arm("R", a0[1], tt, 0.01); S.wait = false; } });
      return null;
    }
    if (mode === "wait") {                  // ruka hore: stoj
      Hh.arm("R", -112, t, 0.22, "back.out(1.6)"); PF.X(p + "head", { r: -4 }, t, 0.2);
      faceSet(t, "angry");
      PF.punch(t + 0.1, 1.025);
      Hh.arm("R", a0[1], S.te, 0.3); PF.X(p + "head", { r: 0 }, S.te, 0.25);
      S.wait = true;
      return null;
    }
    if (mode === "red") {                   // slucka zcervenie, MORE DAMAGE
      PF.O("#mo_frostLpR", 0, 1, t, 0.2);
      slam("#mo_frostLm", t + 0.15, "220 240"); PF.punch(t + 0.3, 1.035); shake(t + 0.3, 0.18, 8);
      tl.fromTo("#mo_frostLpIn", { x: -6 }, { x: 6, duration: 0.05, ease: "none", yoyo: true, repeat: 5, immediateRender: false }, t + 0.3);
      PF.S("#mo_frostLpIn", { x: 0 }, t + 0.62);
      faceSet(t + 0.15, "shocked");
      return null;
    }
    return null;
  };
})();
