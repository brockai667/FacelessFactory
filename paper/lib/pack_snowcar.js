// pack_snowcar.js - momenty pre video 057 Stranded In A Snowstorm
// snowcar ""      = noc v snehovej burke od snimku 0 (obloha, plan, tyce, vlocky, auto v zaveji, hrdina v aute); bez dirty
//         "open"  = naraz od snimku 0: naraz vetra, auto narazi do zaveja, snehova sprska
//         "spin"  = zadne koleso sa pretaca, sneh odlieta, auto sa kyva
//         "gust"  = naraz vetra cez obraz, hrdina prizmuri oci
//         "pile"  = zavej narastie, sneh na streche, kapote a skle pribudne (dirty "spile")
//         "door"  = kluka zasvieti, hrdina sa nakloni k dveram, stopy vedu k prerusovanej postave "HELP?" (dirty "sghost")
//         "x"     = cervene X cez postavu a kluku, hrdina cukne spat; postava sama zmizne
//         "heat"  = motor bezi: auto sa trasie, z vyfuku idu oblacky
//         "warm"  = teplo v aute: oranzove vlny, tvar sa zohreje (dirty "swarm")
//         "window"= okno klesne o kusok, dnu prudi modry vzduch "FRESH AIR" (dirty "swin")
//         "cloth" = cervena handra na anténe, vlaje (dirty "scloth")
//         "dome"  = stropne svetlo: kabina a sneh okolo svietia (dirty "sdome")
//         "runs"  = obláčiky z výfuku (bez dirty)
//         "stop"  = sneženie prestane (dirty "sstop")
//         "hood"  = kapota sa zdvihne (dirty "shood")
//         "plow"  = daleko vpravo pluh, svetla sa otocia k autu (dirty "splow")
// sface   = vyraz tvare bez pohybu kamery (dirty "face")
// sslots  "" = 4 tmave kolieska 1-4 dole na snehu; "1".."4" = koliesko zozelenie + fajka; "all" = vsetky pulznu; "p1".."p4" = jedno pulzne (dirty "sslots")
// swhite  "" = karta OUTSIDE: postavicka ide do metelice, nechava stopy; "lost" = zmizne v bielom, stopy zafuka, "?" (dirty "swhite")
// spipe   "" = karta EXHAUST PIPE: vyfuk pod snehom; "dig" = rukavica ho odhrabe; "gas" = sivy plyn sa plazi do kabiny; "x" = X cez plyn (dirty "spipe")
// sclock  "" = karta ENGINE ON s hodinami; "fill" = vysek 10 minut sa naplni (dirty "sclock")
// saerial "" = karta FROM ABOVE: pohlad zhora, kamera odide hore, auto skoro neviditelne; "find" = hladaci kruh, "?" (dirty "saerial")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, OV = H.OV, st = H.st, shake = H.shake, uid = H.uid;
  var INK = "#2b2320", RED = "#d9483b", PAPER = "#fbf5ea", CAR = "#2f8f83", CARD = "#226b62", NAVY = "#26324f", GRN = "#3aa45c", SNOW = "#eef3fa";
  var CP = { tx: 10, ty: 0, s: 0.56 };                                   // hrdina v aute (snimok 0 = posledny)
  var CT = 'transform="translate(550 1090) scale(0.8) translate(-630 -1220)"';   // auto: suradnice ako v pack_tornado, zmensene
  function TOT() { return PF.VO.total || 30; }
  function flash(t, a) { tl.fromTo("#mo_flash", { opacity: a || 0.6 }, { opacity: 0, duration: 0.25, ease: "power1.out", immediateRender: false }, t); }
  function wpt(x, y) { return [550 + (x - 630) * 0.8, 1090 + (y - 1220) * 0.8]; }   // suradnice auta -> svet
  function faceBack() { R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function yoyoUntil(sel, from, to, per, t0, t1) {                       // kmitanie od t0 po t1 (konci vo vychodzom stave)
    var n = Math.max(1, Math.floor((t1 - t0) / per));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), t0);
  }

  // ================= SCENA: noc, burka, auto v zaveji
  function car() {
    var body = '<path d="M150 1180 Q150 1124 210 1120 L770 1120 L905 1150 Q1045 1168 1052 1235 L1052 1380 Q1052 1420 1012 1420 L190 1420 Q150 1420 150 1380 Z" fill="' + CAR + '" stroke="' + CARD + '" stroke-width="8"/>' +
      '<path d="M160 1300 H1042" stroke="' + CARD + '" stroke-width="6"/><path d="M560 1126 V1410" stroke="' + CARD + '" stroke-width="5"/>' +
      '<rect x="1018" y="1215" width="34" height="46" rx="10" fill="#ffd34d"/><rect x="150" y="1180" width="22" height="50" rx="8" fill="#e2475b"/>' +
      '<rect x="112" y="1384" width="52" height="16" rx="7" fill="#6b7280" stroke="#4b5260" stroke-width="4"/>';
    var handle = '<g id="mo_scHdG" opacity="0"><rect x="536" y="1150" width="118" height="56" rx="28" fill="#ffe27a" opacity="0.55"/></g>' +
      '<rect x="560" y="1170" width="70" height="16" rx="8" fill="' + CARD + '"/>';
    var bay = '<path d="M790 1124 L1040 1172 L1048 1204 Z" fill="#1d2433"/>';
    var hood = '<g id="mo_scHood"><path d="M778 1118 L905 1148 Q1030 1164 1052 1200 L1052 1214 Q1020 1178 905 1162 L778 1132 Z" fill="' + CAR + '" stroke="' + CARD + '" stroke-width="5"/>' +
      '<g id="mo_scHs"><path d="M790 1118 Q 850 1098 905 1128 Q 985 1136 1044 1166 L1046 1176 Q 960 1158 905 1146 L790 1124 Z" fill="#f2f6fc" stroke="#c4d2e8" stroke-width="4"/></g></g>';
    var glass = '<g clip-path="url(#mo_scWinC)"><g id="mo_scGl"><path d="M215 1110 L310 842 L712 834 L880 1110 Z" fill="#cfe7f5" opacity="0.16"/>' +
      '<path d="M306 852 L714 844" stroke="#eaf6ff" stroke-width="9" stroke-linecap="round" opacity="0.85"/></g></g>';
    var frame = '<path d="M196 1124 L300 826 L720 818 L905 1124" fill="none" stroke="' + CAR + '" stroke-width="34" stroke-linejoin="round"/>' +
      '<path d="M196 1124 L300 826 L720 818 L905 1124" fill="none" stroke="' + CARD + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<rect x="900" y="1092" width="46" height="34" rx="8" fill="' + CARD + '"/>';
    var roof = '<g id="mo_scRf"><path d="M296 822 Q 310 788 420 790 Q 520 776 640 786 Q 716 790 726 818 Z" fill="#f2f6fc" stroke="#c4d2e8" stroke-width="4"/></g>';
    var ws = '<g id="mo_scWs"><path d="M742 1124 L905 1124 L866 1052 Q 800 1084 742 1124 Z" fill="#f2f6fc" stroke="#c4d2e8" stroke-width="4"/></g>';
    var dome = '<g id="mo_scDm" opacity="0"><circle cx="420" cy="856" r="44" fill="#fff2b0" opacity="0.5"/><circle cx="420" cy="856" r="18" fill="#fff6cf" stroke="#e0b84a" stroke-width="4"/></g>';
    var ant = '<path d="M382 824 L352 694" stroke="#1f2430" stroke-width="6" stroke-linecap="round"/><circle cx="352" cy="692" r="7" fill="#1f2430"/>';
    var cloth = '<g id="mo_scCl" opacity="0"><g id="mo_scClIn"><path d="M354 700 Q 300 690 250 706 Q 262 726 246 748 Q 300 734 358 742 Z" fill="' + RED + '" stroke="#a8322a" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M330 706 Q 300 712 276 716" stroke="#f07a6e" stroke-width="5" stroke-linecap="round" fill="none"/></g></g>';
    var air = '<g id="mo_scAir" opacity="0"><path id="mo_scAirP" d="M1090 960 Q 940 916 820 900 Q 730 888 660 880" fill="none" stroke="#7fd0ff" stroke-width="16" stroke-linecap="round" stroke-dasharray="44 26"/>' +
      '<path d="M690 858 L650 880 L690 902" fill="none" stroke="#7fd0ff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="1010" y="1040" style="font-family:Pop;font-weight:600;font-size:56px;text-anchor:middle;fill:#bfe8ff">FRESH AIR</text></g>';
    var wheel = function (x) { return '<circle cx="' + x + '" cy="1420" r="70" fill="#2b2320"/><circle cx="' + x + '" cy="1420" r="36" fill="#9aa2aa"/>' +
      '<g id="mo_scWh' + x + '"><path d="M' + x + ' 1390 V1450 M' + (x - 30) + ' 1420 H' + (x + 30) + '" stroke="#5d646b" stroke-width="9" stroke-linecap="round"/></g>'; };
    return { front: bay + body + handle + hood + glass + air + frame + roof + ws + dome + ant + cloth + wheel(330) + wheel(870) };
  }
  function buildSc() {
    if (st.sc) return st.sc;
    var Hh = C().hero, p = Hh.p, rr = PF.rnd(5701), i, m = "", T = PF.VO.total;
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_scSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1530"/><stop offset="0.6" stop-color="#1f2d55"/><stop offset="1" stop-color="#4a5d8e"/></linearGradient>' +
      '<linearGradient id="mo_scGnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aebddb"/><stop offset="1" stop-color="#dfe8f5"/></linearGradient>' +
      '<linearGradient id="mo_scLip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f0fa"/><stop offset="1" stop-color="#c9d6ec"/></linearGradient>' +
      '<radialGradient id="mo_scHaloG"><stop offset="0" stop-color="#ffd27a" stop-opacity="0.75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="mo_scWinC"><path d="M215 1110 L310 842 L712 834 L880 1110 Z"/></clipPath>');
    m += '<rect x="-700" y="-800" width="2480" height="2100" fill="url(#mo_scSky)"/>';
    m += '<g fill="#2a3760" opacity="0.8">';
    [[-120, 220, 1.3], [300, 160, 1.1], [700, 250, 1.4], [1100, 190, 1.0], [140, 470, 0.9], [880, 520, 1.0]].forEach(function (c) {
      m += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + (260 * c[2]).toFixed(0) + '" ry="' + (70 * c[2]).toFixed(0) + '"/>'; });
    m += '</g>';
    m += '<path d="M-700 1150 C -400 1100 -100 1130 200 1112 C 500 1094 800 1126 1100 1104 C 1400 1090 1600 1120 1780 1110 V1400 H-700 Z" fill="#7d8fb6"/>';
    var pines = "";
    [[-140, 1.0], [-60, 0.8], [40, 1.1], [120, 0.7], [700, 0.8], [780, 1.1], [860, 0.9], [1150, 1.0], [1230, 0.8]].forEach(function (q) {
      var x = q[0], s = q[1], b = 1130;
      pines += '<path d="M' + x + ' ' + (b - 110 * s).toFixed(0) + ' L' + (x + 34 * s).toFixed(0) + ' ' + b + ' L' + (x - 34 * s).toFixed(0) + ' ' + b + ' Z"/>'; });
    m += '<g fill="#34416a">' + pines + '</g>';
    m += '<path d="M-700 1176 C -300 1150 100 1172 500 1160 C 900 1150 1300 1172 1780 1160 V1400 H-700 Z" fill="#a3b3d3"/>';
    m += '<ellipse id="mo_scHalo" cx="540" cy="1180" rx="640" ry="300" fill="url(#mo_scHaloG)" opacity="0"/>';
    m += '<path d="M-700 1196 C -200 1186 300 1204 800 1194 C 1200 1188 1500 1200 1780 1194 V2300 H-700 Z" fill="url(#mo_scGnd)"/>';
    // tyce pri ceste (oranzove spicky)
    m += '<rect x="1004" y="1050" width="14" height="170" rx="5" fill="#e9ecf2"/><rect x="1004" y="1050" width="14" height="44" rx="5" fill="#f08a2b"/>' +
      '<rect x="44" y="1090" width="11" height="120" rx="4" fill="#e9ecf2"/><rect x="44" y="1090" width="11" height="32" rx="4" fill="#f08a2b"/>';
    // pluh daleko vpravo (skryty)
    m += '<g id="mo_scPl" opacity="0"><g id="mo_scPlIn">' +
      '<polygon id="mo_scPlB" points="948,1140 640,1090 640,1210" fill="#fff2b0" opacity="0"/>' +
      '<rect x="962" y="1124" width="74" height="28" rx="5" fill="#e8a33a" stroke="#b97a1f" stroke-width="3"/><rect x="1000" y="1102" width="32" height="26" rx="5" fill="#e8a33a" stroke="#b97a1f" stroke-width="3"/>' +
      '<path d="M944 1126 L962 1126 L962 1156 L938 1160 Z" fill="#c9ced6" stroke="#8f96a1" stroke-width="3"/>' +
      '<circle cx="975" cy="1152" r="9" fill="#2b2320"/><circle cx="1022" cy="1152" r="9" fill="#2b2320"/>' +
      '<rect x="1008" y="1094" width="12" height="8" rx="2" fill="#ff9a3a"/>' +
      '<g id="mo_scPlL"><circle cx="958" cy="1134" r="10" fill="#fff6c8"/><circle cx="958" cy="1134" r="22" fill="#fff6c8" opacity="0.4"/></g></g></g>';
    // vlocky (za autom), vietor fuka sprava -> padaju sikmo dolava; tri useky = slucka bez skoku
    var sn = "", fl = [];
    for (i = 0; i < 54; i++) {
      var fx0 = -150 + rr() * 1500, dr = -220 - rr() * 160, f0 = rr();
      fl.push([fx0, dr, f0, PF.loopPeriod(2.2 + rr() * 1.4)]);
      sn += '<circle id="mo_scSn' + i + '" cx="0" cy="0" r="' + (3 + rr() * 5).toFixed(1) + '" opacity="' + (0.6 + rr() * 0.4).toFixed(2) + '"/>';
    }
    m += '<g id="mo_scFl" fill="#ffffff">' + sn + '</g>';
    var back = '<g ' + CT + '><g id="mo_scCarB"><path d="M215 1110 L310 842 L712 834 L880 1110 Z" fill="#4a5577"/>' +
      '<path id="mo_scCabW" d="M215 1110 L310 842 L712 834 L880 1110 Z" fill="#ffcf7a" opacity="0"/>' +
      '<g id="mo_scHt" opacity="0" fill="none" stroke="#ff9a4a" stroke-width="10" stroke-linecap="round">' +
      '<path d="M330 1100 q-20 -40 0 -80 q20 -40 0 -80"/><path d="M800 1100 q-20 -40 0 -80 q20 -40 0 -80"/><path d="M440 1100 q-16 -34 0 -68"/></g>' +
      '<rect x="505" y="950" width="250" height="190" rx="40" fill="#2f3550"/><rect x="575" y="850" width="110" height="100" rx="26" fill="#2f3550"/></g></g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_scBg">' + m + '</g>' + back);
    var c = car(), fr = "";
    // predny zavej + nizky okraj snehu (kolesa su zaborene)
    fr += '<g id="mo_scDrG"><path d="M380 1290 C 520 1222 700 1150 880 1120 C 980 1106 1080 1130 1180 1170 V1320 H380 Z" fill="#e6eef9" stroke="#b9c8e2" stroke-width="5"/></g>';
    fr += '<path d="M620 1300 C 720 1240 800 1170 890 1110 C 960 1096 1060 1120 1200 1160 V1320 H620 Z" fill="#edf3fb" stroke="#b9c8e2" stroke-width="5"/>';
    fr += '<path d="M-700 1282 C -200 1270 200 1290 560 1280 C 900 1272 1300 1288 1780 1278 V2300 H-700 Z" fill="url(#mo_scLip)"/>';
    fr += '<g fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.6"><path d="M40 1340 q70 -10 140 0"/><path d="M820 1352 q70 -10 140 0"/><path d="M380 1410 q60 -8 120 0"/></g>';
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g ' + CT + '><g id="mo_scCar">' + c.front + '</g></g><g id="mo_scFr">' + fr + '</g><g id="mo_scFx"></g>');
    fl.forEach(function (q, j) {
      var sel = "#mo_scSn" + j, P = q[3], k = Math.max(0, Math.round(T / P) - 1), pos = function (y) { return "translate(" + (q[0] + q[1] * (y + 60) / 1400).toFixed(1) + " " + y.toFixed(1) + ")"; },
        y0 = -60 + q[2] * 1400, a = P * (1 - q[2]);
      tl.set(sel, { attr: { transform: pos(y0) } }, 0);
      if (!(T > 0)) return;
      tl.fromTo(sel, { attr: { transform: pos(y0) } }, { attr: { transform: pos(1340) }, duration: Math.max(0.01, a), ease: "none", immediateRender: false }, 0);
      if (k > 0) tl.fromTo(sel, { attr: { transform: pos(-60) } }, { attr: { transform: pos(1340) }, duration: P, ease: "none", repeat: k - 1, immediateRender: false }, a);
      tl.fromTo(sel, { attr: { transform: pos(-60) } }, { attr: { transform: pos(y0) }, duration: Math.max(0.01, P * q[2]), ease: "none", immediateRender: false }, a + k * P);
    });
    PF.P("mo_scCar", 600, 1420, {}); PF.P("mo_scCarB", 600, 1420, {});
    PF.P("mo_scWh330", 330, 1420, {}); PF.P("mo_scWh870", 870, 1420, {});
    PF.P("mo_scHood", 780, 1124, {}); PF.P("mo_scHs", 900, 1150, {});
    PF.P("mo_scRf", 510, 822, {}); PF.P("mo_scWs", 830, 1124, { sy: 0.45 });
    PF.P("mo_scDrG", 780, 1320, { sy: 0.25 });
    PF.P("mo_scGl", 540, 970, {}); PF.P("mo_scClIn", 354, 720, {});
    PF.P("mo_scPlIn", 990, 1150, {});
    PF.X(p + "float", CP, 0, 0);
    PF.S("#" + p + "legs", { opacity: 0 }, 0);
    Hh.shadow(false, 0);
    st.sc = { pile: false };
    return st.sc;
  }
  function jolt(t, amp) {                                // auto aj hrdina poskocia spolu
    var p = C().hero.p;
    PF.XY("mo_scCar", { ty: amp }, t, 0.09, "power2.out", 1); PF.XY("mo_scCarB", { ty: amp }, t, 0.09, "power2.out", 1);
    PF.XY(p + "float", { ty: CP.ty + amp * 0.8 }, t, 0.09, "power2.out", 1);
  }
  function streaks(t, dur, n0, y0, y1) {                 // naraz vetra: biele pruhy sprava dolava (obrazovka)
    var id = uid("mo_scWd"), g = OV(), n = Math.max(8, Math.round(dur * (n0 || 14))), rr = PF.rnd(5800 + Math.round(t * 10)), i;
    for (i = 0; i < n; i++) {
      var sid = id + "s" + i, y = (y0 || 420) + rr() * ((y1 || 1380) - (y0 || 420)), len = 220 + rr() * 300, tt = t + i * (dur - 0.4) / n;
      PF.el("path", { id: sid, d: "M0 0 h" + len.toFixed(0) + " q40 0 60 -16", stroke: "#ffffff", "stroke-width": (8 + rr() * 7).toFixed(1), "stroke-linecap": "round", fill: "none", opacity: 0 }, g);
      PF.S("#" + sid, { opacity: 0.85 }, tt);
      tl.fromTo("#" + sid, { x: 1180, y: y }, { x: -480, y: y + 40, duration: 0.4, ease: "none", immediateRender: false }, tt);
      PF.S("#" + sid, { opacity: 0 }, tt + 0.4);
    }
  }
  function spray(t, x, y, n, dx, seed) {                 // snehove hrudky odletia z bodu (svet)
    var g = document.getElementById("mo_scFx"), id = uid("mo_scSp"), rr = PF.rnd(seed || 61), i;
    for (i = 0; i < n; i++) {
      var sid = id + "c" + i, tt = t + i * 0.04, ex = x + dx * (0.4 + rr() * 0.9), ey = y - 90 - rr() * 150, r = 9 + rr() * 12;
      PF.el("circle", { id: sid, cx: 0, cy: 0, r: r.toFixed(1), fill: "#f4f8fd", stroke: "#c4d2e8", "stroke-width": 3, opacity: 0 }, g);
      PF.S("#" + sid, { opacity: 1 }, tt);
      tl.fromTo("#" + sid, { x: x, y: y }, { x: (x + ex) / 2 + (ex - x) * 0.25, y: ey, duration: 0.26, ease: "power2.out", immediateRender: false }, tt);
      tl.fromTo("#" + sid, { x: (x + ex) / 2 + (ex - x) * 0.25, y: ey }, { x: ex, y: ey + 120, duration: 0.3, ease: "power2.in", immediateRender: false }, tt + 0.26);
      PF.O("#" + sid, 1, 0, tt + 0.42, 0.14);
    }
  }
  function puffs(t, dur) {                               // vyfuk: sive obláčiky stúpajú
    var g = document.getElementById("mo_scFx"), id = uid("mo_scPf"), P = wpt(112, 1392), n = Math.max(2, Math.round(dur / 0.28)), i;
    for (i = 0; i < n; i++) {
      var sid = id + "p" + i, tt = t + i * 0.28;
      PF.el("circle", { id: sid, cx: 0, cy: 0, r: 16, fill: "#c3c9d4", opacity: 0 }, g);
      PF.S("#" + sid, { opacity: 0.85 }, tt);
      tl.fromTo("#" + sid, { x: P[0], y: P[1], scale: 0.6, transformOrigin: "50% 50%" }, { x: P[0] - 40 - (i % 3) * 18, y: P[1] - 150, scale: 2.2, duration: 0.9, ease: "power1.out", immediateRender: false }, tt);
      PF.O("#" + sid, 0.85, 0, tt + 0.5, 0.4);
    }
  }
  function ghost() {
    if (st.scg) return;
    var fp = "", i, pts = [[420, 1312], [372, 1330], [326, 1314], [282, 1334], [240, 1318], [204, 1338]];
    pts.forEach(function (q, k) { fp += '<ellipse id="mo_scFp' + k + '" cx="' + q[0] + '" cy="' + q[1] + '" rx="16" ry="8" fill="#8a9bbf" opacity="0"/>'; });
    var g = '<g id="mo_scGh" opacity="0"><g id="mo_scGhIn"><g fill="#ffffff" fill-opacity="0.22" stroke="#ffffff" stroke-width="7" stroke-dasharray="18 12" stroke-linejoin="round">' +
      '<circle cx="140" cy="1128" r="40"/><path d="M96 1182 Q 140 1166 184 1182 L 196 1268 L 84 1268 Z"/><path d="M104 1268 L 100 1346 M176 1268 L 182 1346" stroke-linecap="round"/></g></g>' +
      '<g id="mo_scHelp"><rect x="20" y="872" width="210" height="84" rx="18" fill="#ffe27a" fill-opacity="0.18" stroke="#ffe27a" stroke-width="6" stroke-dasharray="20 12"/>' +
      '<text x="125" y="932" style="font-family:Pop;font-weight:600;font-size:52px;text-anchor:middle;fill:#ffe27a">HELP?</text></g></g>';
    var x = '<g id="mo_scGx" opacity="0"><g id="mo_scGxIn"><path d="M40 1040 L 300 1360 M300 1040 L 40 1360" stroke="' + PAPER + '" stroke-width="56" stroke-linecap="round"/>' +
      '<path d="M40 1040 L 300 1360 M300 1040 L 40 1360" stroke="' + RED + '" stroke-width="34" stroke-linecap="round"/></g></g>';
    document.getElementById("mo_scFr").insertAdjacentHTML("beforeend", '<g id="mo_scFps">' + fp + '</g>' + g + x);
    PF.P("mo_scGhIn", 140, 1346, {}); PF.P("mo_scGxIn", 170, 1200, {}); PF.P("mo_scHelp", 125, 914, {});
    st.scg = { n: pts.length };
  }

  M.snowcar = function (t, mode, t1, o) {
    o = o || {}; var S = buildSc(), Hh = C().hero, p = Hh.p, T1 = t1 || t + 2;
    if (!mode) return null;
    if (mode === "open") {                               // naraz od snimku 0
      streaks(t, 1.0, 16);
      jolt(t + 0.12, 10); spray(t + 0.12, 900, 1150, 9, 260, 71);
      PF.punch(t + 0.05, 1.035); shake(t + 0.12, 0.25, 8);
      return null;
    }
    if (mode === "spin") {                               // zadne koleso sa pretaca, sneh lieta
      var d = Math.min(o.dur || 1.0, T1 - t - 0.1);
      PF.X("mo_scWh330", { r: -1080 }, t, d, "power1.inOut"); PF.X("mo_scWh330", { r: 0 }, t + d + 0.01, 0);
      PF.X("mo_scWh870", { r: -360 }, t, d, "power1.inOut"); PF.X("mo_scWh870", { r: 0 }, t + d + 0.01, 0);
      var w = wpt(330, 1420);
      spray(t + 0.05, w[0] - 20, w[1] + 10, 8, -260, 81); spray(t + 0.4, w[0] - 20, w[1] + 10, 6, -220, 82);
      PF.XY("mo_scCar", { r: -1.6 }, t, 0.18, "sine.inOut", 3); PF.XY("mo_scCarB", { r: -1.6 }, t, 0.18, "sine.inOut", 3);
      shake(t, 0.5, 6);
      return null;
    }
    if (mode === "cam") {                                // pohyb kamery (svet), o: s, x, y, d
      R.camTo(t, o.s || 1.2, o.x == null ? 540 : o.x, o.y == null ? 960 : o.y, o.d || 0.35, "power2.inOut");
      return null;
    }
    if (mode === "gust") {
      if (o.out) R.camTo(t, 1.0, 540, 960, 0.3, "power2.out");
      streaks(t, o.dur || 1.1, 18);
      Hh.lids(0.45, t, 0.1); Hh.lids(0, Math.min(t + 1.0, T1 - 0.05), 0.15);
      shake(t, 0.3, 5);
      return null;
    }
    if (mode === "pile") {                               // zavej narastie
      PF.X("mo_scDrG", { sy: 1 }, t, 0.7, "power2.out");
      PF.X("mo_scRf", { sy: 1.8 }, t + 0.3, 0.6, "power2.out");
      PF.X("mo_scWs", { sy: 1.15 }, t + 0.35, 0.6, "power2.out");
      PF.X("mo_scHs", { sy: 1.6 }, t + 0.4, 0.5, "power2.out");
      spray(t + 0.1, 760, 1170, 7, 120, 91);
      shake(t, 0.35, 5); PF.punch(t + 0.1, 1.025);
      R.dirty("spile", function (tt, d) { var q = d ? 0.3 : 0; PF.X("mo_scDrG", { sy: 0.25 }, tt, q); PF.X("mo_scRf", { sy: 1 }, tt, q); PF.X("mo_scWs", { sy: 0.45 }, tt, q); PF.X("mo_scHs", { sy: 1 }, tt, q); });
      return null;
    }
    if (mode === "door") {                               // chodza po pomoc vyzera mudro
      ghost();
      var te = Math.min(t + 1.6, T1 - 0.35);
      PF.O("#mo_scHdG", 0, 1, t, 0.1);
      tl.fromTo("#mo_scHdG", { opacity: 1 }, { opacity: 0.35, duration: 0.16, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 0.1);
      PF.O("#mo_scHdG", 1, 0, te, 0.15);
      PF.X(p + "float", { tx: CP.tx - 26, r: -5 }, t, 0.3, "power2.out"); Hh.look(-12, 8, t, 0.15);
      PF.X(p + "float", CP, te, 0.25, "power2.inOut"); Hh.look(0, 0, te, 0.2);
      for (var k = 0; k < st.scg.n; k++) PF.O("#mo_scFp" + k, 0, 1, t + 0.15 + k * 0.12, 0.08);
      PF.O("#mo_scGh", 0, 1, t + 0.3, 0.15);
      PF.X("mo_scGhIn", { tx: -30 }, t + 0.3, 1.0, "none");
      PF.XY("mo_scGhIn", { ty: -10 }, t + 0.3, 0.12, "sine.inOut", 7);
      tl.fromTo("#mo_scHelp", { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, t + 0.6);
      PF.XY("mo_scHelp", { s: 1.15 }, t + 0.6, 0.14, "power2.out", 1);
      R.camTo(t + 0.05, 1.18, 420, 1110, 0.4, "power2.out");
      R.dirty("sghost", function (tt, d) {
        var q = d ? 0.15 : 0.01; PF.O("#mo_scGh", 1, 0, tt, q); PF.O("#mo_scGx", 1, 0, tt, q); PF.O("#mo_scFps", 1, 0, tt, q);
        PF.X("mo_scGhIn", { tx: 0 }, tt + q + 0.01, 0); PF.S("#mo_scFps", { opacity: 1 }, tt + q + 0.02);
        for (var j = 0; j < st.scg.n; j++) PF.S("#mo_scFp" + j, { opacity: 0 }, tt + q + 0.01);
      });
      return null;
    }
    if (mode === "x") {                                  // nie! cervene X cez postavu
      if (!st.scg) return null;
      PF.O("#mo_scGx", 0, 1, t, 0.02);
      PF.X("mo_scGxIn", { s: 2.2, r: -14 }, t, 0); PF.X("mo_scGxIn", { s: 1, r: 0 }, t + 0.01, 0.16, "power3.in");
      shake(t + 0.16, 0.3, 12); PF.punch(t + 0.16, 1.045);
      PF.XY(p + "float", { tx: CP.tx + 14, r: 3 }, t + 0.1, 0.12, "power2.out", 1);
      R.camTo(t + 0.12, 1.06, 538, 980, 0.25, "power3.out");
      var off = Math.min(t + 1.0, T1 - 0.2);
      R.clean("sghost", off, 0.2);
      return null;
    }
    if (mode === "heat" || mode === "runs") {            // motor bezi: vyfuk (heat aj teplo v kabine)
      var dd = Math.min(o.dur || 2.0, T1 - t - 0.2);
      if (mode === "heat") M.snowcar(t + 0.5, "warm", T1, o);
      puffs(t, dd);
      PF.XY("mo_scCar", { ty: 2 }, t, 0.05, "none", 2 * Math.max(1, Math.floor(dd / 0.1)) - 1);
      PF.XY("mo_scCarB", { ty: 2 }, t, 0.05, "none", 2 * Math.max(1, Math.floor(dd / 0.1)) - 1);
      return null;
    }
    if (mode === "warm") {                               // teplo v kabine
      PF.O("#mo_scHt", 0, 1, t, 0.2);
      yoyoUntil("#mo_scHt", { y: 0 }, { y: -14 }, 0.5, t, T1 - 0.3);
      Hh.tint("#ff9a4a", 0, 0.22, t, 0.4);
      R.setFace(t + 0.1, "smile"); faceBack();
      R.dirty("swarm", function (tt, d) { PF.O("#mo_scHt", 1, 0, tt, d ? 0.2 : 0.01); C().hero.tint("#ff9a4a", 0.22, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "window") {                             // okno o kusok dole + cerstvy vzduch
      PF.X("mo_scGl", { ty: 46 }, t, 0.4, "power2.out");
      PF.O("#mo_scAir", 0, 1, t + 0.25, 0.15);
      tl.fromTo("#mo_scAirP", { attr: { "stroke-dashoffset": 0 } }, { attr: { "stroke-dashoffset": -280 }, duration: Math.max(0.6, T1 - t - 0.5), ease: "none", immediateRender: false }, t + 0.25);
      R.dirty("swin", function (tt, d) { PF.O("#mo_scAir", 1, 0, tt, d ? 0.15 : 0.01); PF.X("mo_scGl", { ty: 0 }, tt, d ? 0.25 : 0); });
      return null;
    }
    if (mode === "cloth") {                              // cervena handra na anténe
      PF.O("#mo_scCl", 0, 1, t, 0.05);
      PF.X("mo_scClIn", { s: 0.2, r: 30 }, t, 0); PF.X("mo_scClIn", { s: 1, r: 0 }, t + 0.01, 0.3, "back.out(2.6)");
      var tf = Math.max(t + 1, TOT() - 0.7);
      yoyoUntil("#mo_scClIn path", { scaleY: 1, transformOrigin: "100% 50%" }, { scaleY: 0.78, transformOrigin: "100% 50%" }, 0.24, t + 0.32, tf);
      PF.punch(t + 0.2, 1.02);
      R.dirty("scloth", function (tt, d) { PF.O("#mo_scCl", 1, 0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "dome") {                               // stropne svetlo
      PF.O("#mo_scDm", 0, 1, t, 0.04); PF.O("#mo_scDm", 1, 0.3, t + 0.08, 0.05); PF.O("#mo_scDm", 0.3, 1, t + 0.16, 0.05);
      PF.O("#mo_scCabW", 0, 0.7, t + 0.16, 0.2); PF.O("#mo_scHalo", 0, 1, t + 0.16, 0.35);
      flash(t + 0.16, 0.25);
      R.dirty("sdome", function (tt, d) { var q = d ? 0.2 : 0.01; PF.O("#mo_scDm", 1, 0, tt, q); PF.O("#mo_scCabW", 0.7, 0, tt, q); PF.O("#mo_scHalo", 1, 0, tt, q); });
      return null;
    }
    if (mode === "stop") {                               // snezenie prestane
      PF.O("#mo_scFl", 1, 0.06, t, 0.8);
      R.dirty("sstop", function (tt, d) { PF.O("#mo_scFl", 0.06, 1, tt, d ? 0.5 : 0.01); });
      return null;
    }
    if (mode === "hood") {                               // kapota hore
      PF.X("mo_scHood", { r: -34 }, t, 0.35, "back.out(2)");
      jolt(t + 0.2, 5);
      R.dirty("shood", function (tt, d) { PF.X("mo_scHood", { r: 0 }, tt, d ? 0.25 : 0); });
      return null;
    }
    if (mode === "plow") {                               // pluh daleko, svetla sa otocia k autu
      PF.O("#mo_scPl", 0, 1, t, 0.2);
      PF.X("mo_scPlIn", { tx: -50, s: 1.35 }, t, Math.max(0.6, T1 - t - 0.1), "power1.out");
      PF.O("#mo_scPlB", 0, 0.4, t + 0.35, 0.25);
      tl.fromTo("#mo_scPlL", { opacity: 1 }, { opacity: 0.5, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, t + 0.2);
      R.dirty("splow", function (tt, d) { var q = d ? 0.2 : 0.01; PF.O("#mo_scPl", 1, 0, tt, q); PF.X("mo_scPlIn", { tx: 0, s: 1 }, tt + q + 0.01, 0); PF.S("#mo_scPlB", { opacity: 0 }, tt + q + 0.01); });
      return null;
    }
    return null;
  };

  M.sface = function (t, name, t1, o) {
    R.setFace(t, name || "worried");
    faceBack();
    return null;
  };

  // ================= 4 kolieska krokov (dole na snehu)
  var SLX = [330, 470, 610, 750];
  M.sslots = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), i;
    if (!st.scs) {
      var h = "";
      for (i = 0; i < 4; i++) {
        h += '<div id="mo_scS' + i + '" style="position:absolute;left:' + (SLX[i] - 60) + 'px;top:1338px;width:120px;height:120px;opacity:0">' +
          '<div id="mo_scS' + i + 'In" style="position:relative;width:120px;height:120px;border-radius:60px;background:' + NAVY + ';border:7px solid ' + PAPER + ';box-sizing:border-box;box-shadow:0 7px 0 rgba(20,26,44,.45);transform-origin:50% 50%">' +
          '<div id="mo_scS' + i + 'G" style="position:absolute;left:0;top:0;right:0;bottom:0;border-radius:60px;background:' + GRN + ';opacity:0"></div>' +
          '<div style="position:absolute;left:0;top:0;right:0;bottom:0;font-family:Pop;font-weight:600;font-size:64px;line-height:108px;text-align:center;color:#ffffff">' + (i + 1) + '</div>' +
          '<svg viewBox="0 0 100 100" style="position:absolute;left:52px;top:-30px;width:70px;height:70px;overflow:visible"><g id="mo_scS' + i + 'K" opacity="0">' +
          '<circle cx="50" cy="50" r="46" fill="' + PAPER + '"/><path d="M26 52 L44 70 L76 32" fill="none" stroke="' + GRN + '" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g></svg>' +
          '</div></div>';
      }
      u.insertAdjacentHTML("beforeend", h);
      st.scs = { on: false, done: [0, 0, 0, 0] };
    }
    var S = st.scs;
    function reg() {
      R.dirty("sslots", function (tt, d) {
        var q = d ? 0.15 : 0.01;
        for (var j = 0; j < 4; j++) { PF.O("#mo_scS" + j, 1, 0, tt, q); if (S.done[j]) { PF.S("#mo_scS" + j + "G", { opacity: 0 }, tt + q + 0.01); PF.S("#mo_scS" + j + "K", { opacity: 0 }, tt + q + 0.01); } }
        S.on = false; S.done = [0, 0, 0, 0];
      });
    }
    if (!mode) {
      if (S.on) return null;
      for (i = 0; i < 4; i++) {
        PF.O("#mo_scS" + i, 0, 1, t + i * 0.12, 0.06);
        tl.fromTo("#mo_scS" + i + "In", { y: 160, scale: 0.5 }, { y: 0, scale: 1, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t + i * 0.12);
      }
      S.on = true; reg();
      return null;
    }
    if (mode === "all") {
      for (i = 0; i < 4; i++) tl.fromTo("#mo_scS" + i + "In", { scale: 1 }, { scale: 1.25, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + i * 0.12);
      return null;
    }
    if (mode.charAt(0) === "p") {
      i = (+mode.slice(1) || 1) - 1;
      tl.fromTo("#mo_scS" + i + "In", { scale: 1 }, { scale: 1.3, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 3, immediateRender: false }, t);
      return null;
    }
    i = (+mode || 1) - 1;
    if (S.done[i]) return null;
    PF.O("#mo_scS" + i + "G", 0, 1, t, 0.12);
    tl.fromTo("#mo_scS" + i + "In", { scale: 1 }, { scale: 1.3, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
    PF.O("#mo_scS" + i + "K", 0, 1, t + 0.12, 0.05);
    tl.fromTo("#mo_scS" + i + "K", { scale: 2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, t + 0.12);
    S.done[i] = 1;
    return null;
  };

  // ================= karty (HTML) hore
  function card(id, top, w, label, vw, vh, inner) {
    var left = Math.round((1080 - w) / 2), sw = w - 28, sh = Math.round(sw * vh / vw);
    UI().insertAdjacentHTML("beforeend",
      '<div id="' + id + '" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;opacity:0">' +
      '<div id="' + id + 'In" style="background:' + PAPER + ';border-radius:18px;box-shadow:0 10px 0 rgba(43,35,32,.35);padding:10px 14px 14px;box-sizing:border-box;width:' + w + 'px;transform-origin:50% 50%">' +
      '<div style="font-family:Hand;font-weight:700;font-size:38px;letter-spacing:.12em;color:' + RED + ';line-height:1.15;text-align:center;margin-bottom:6px">' + label + '</div>' +
      '<svg viewBox="0 0 ' + vw + ' ' + vh + '" style="position:static;display:block;overflow:hidden;width:' + sw + 'px;height:' + sh + 'px;border-radius:12px">' + inner + '</svg></div></div>');
  }
  function cardIn(id, t) {
    PF.O("#" + id, 0, 1, t, 0.08);
    tl.fromTo("#" + id + "In", { scale: 0.4, rotation: -7 }, { scale: 1, rotation: -1.5, duration: 0.36, ease: "back.out(2)", immediateRender: false }, t);
  }
  function cardOff(key, id) { R.dirty(key, function (tt, d) { PF.O("#" + id, 1, 0, tt, d ? 0.15 : 0.01); }); }
  function mini(x, y, s, id) {                           // postavicka hrdinu (horcicova mikina) na karte
    return '<g id="' + id + '"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<rect x="-26" y="-6" width="52" height="66" rx="18" fill="#d9a21e" stroke="#a87a10" stroke-width="5"/>' +
      '<circle cx="0" cy="-34" r="28" fill="#5a3825" stroke="' + INK + '" stroke-width="5"/><path d="M-26 -44 Q 0 -72 26 -44" fill="#1a120d"/>' +
      '<path d="M-14 60 L-18 96 M14 60 L18 96" stroke="#2f3550" stroke-width="12" stroke-linecap="round"/></g></g>';
  }

  // swhite: postavicka ide do metelice
  M.swhite = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2, i;
    if (!st.scw) {
      var fp = "", s = "", rr = PF.rnd(5901);
      for (i = 0; i < 7; i++) fp += '<ellipse id="mo_scWp' + i + '" cx="' + (560 - i * 56) + '" cy="' + (300 + (i % 2) * 14) + '" rx="14" ry="7" fill="#8a9bbf" opacity="0"/>';
      for (i = 0; i < 14; i++) { var y = 20 + rr() * 300, x = rr() * 900; s += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' h' + (90 + rr() * 120).toFixed(0) + '" stroke="#ffffff" stroke-width="' + (5 + rr() * 5).toFixed(0) + '" stroke-linecap="round"/>'; }
      var inner = '<defs><linearGradient id="mo_scWg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4f7fc" stop-opacity="1"/><stop offset="0.7" stop-color="#f4f7fc" stop-opacity="0.9"/><stop offset="1" stop-color="#f4f7fc" stop-opacity="0"/></linearGradient></defs>' +
        '<rect x="0" y="0" width="860" height="340" fill="#b8c6de"/><path d="M0 238 C 200 226 500 246 860 232 V340 H0 Z" fill="#eef3fa"/>' +
        '<g transform="translate(660 186)"><rect x="0" y="22" width="150" height="46" rx="14" fill="' + CAR + '"/><path d="M24 24 L44 -6 L110 -6 L134 24 Z" fill="' + CAR + '"/>' +
        '<path d="M20 0 Q 70 -24 136 4 L 120 -8 L 40 -12 Z" fill="#f2f6fc"/><circle cx="34" cy="70" r="15" fill="' + INK + '"/><circle cx="118" cy="70" r="15" fill="' + INK + '"/>' +
        '<path d="M80 72 C 120 50 170 52 200 72 Z" fill="#eef3fa"/></g>' +
        '<g id="mo_scWpG">' + fp + '</g>' + mini(600, 214, 0.9, "mo_scWf") +
        '<g id="mo_scWb" opacity="0.7"><g id="mo_scWbM">' + s + '</g></g>' +
        '<rect id="mo_scWo" x="0" y="0" width="860" height="340" fill="url(#mo_scWg)" opacity="0"/>' +
        '<g id="mo_scWq" opacity="0"><text x="250" y="230" style="font-family:Pop;font-weight:600;font-size:190px;text-anchor:middle;fill:' + RED + '">?</text></g>';
      card("mo_scW", 290, 880, "OUTSIDE", 860, 340, inner);
      st.scw = true;
    }
    if (!mode) {
      cardIn("mo_scW", t);
      var dw = Math.max(1.2, T1 - t - 0.2);
      tl.fromTo("#mo_scWf", { x: 0 }, { x: -380, duration: dw, ease: "none", immediateRender: false }, t + 0.1);
      tl.fromTo("#mo_scWf", { y: 0 }, { y: -8, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 2 * Math.max(1, Math.floor(dw / 0.28)) - 1, immediateRender: false }, t + 0.1);
      for (i = 0; i < 7; i++) PF.O("#mo_scWp" + i, 0, 1, t + 0.15 + i * dw / 7 * 0.95, 0.06);
      tl.fromTo("#mo_scWbM", { x: 0 }, { x: -420, duration: dw + 0.5, ease: "none", immediateRender: false }, t);
      cardOff("swhite", "mo_scW");
      return null;
    }
    if (mode === "lost") {                               // metelica ho pohlti
      PF.O("#mo_scWo", 0, 1, t, 0.45);
      PF.O("#mo_scWf", 1, 0, t + 0.15, 0.4);
      for (i = 0; i < 7; i++) PF.O("#mo_scWp" + i, 1, 0, t + 0.05 + i * 0.07, 0.15);
      PF.O("#mo_scWb", 0.7, 1, t, 0.2);
      PF.O("#mo_scWq", 0, 1, t + 0.4, 0.05);
      tl.fromTo("#mo_scWq", { scale: 2.2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.2, ease: "power3.in", immediateRender: false }, t + 0.4);
      shake(t + 0.6, 0.2, 6);
      return null;
    }
    return null;
  };

  // spipe: vyfuk pod snehom
  M.spipe = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2, i;
    if (!st.scp) {
      var inner = '<rect x="0" y="0" width="880" height="340" fill="#25315a"/><path d="M0 286 H880 V340 H0 Z" fill="#dfe8f5"/>' +
        // zadok auta zblizka
        '<path d="M140 40 Q 140 20 170 20 L 440 20 L 440 250 L 170 250 Q 120 250 120 210 L 120 70 Q 120 40 140 40 Z" fill="' + CAR + '" stroke="' + CARD + '" stroke-width="6"/>' +
        '<rect x="128" y="70" width="26" height="70" rx="10" fill="#e2475b"/><rect x="116" y="226" width="324" height="32" rx="12" fill="#3b4150"/>' +
        '<rect x="96" y="262" width="150" height="34" rx="14" fill="#7d8592" stroke="#4b5260" stroke-width="5"/><ellipse cx="98" cy="279" rx="12" ry="16" fill="#1d2130"/>' +
        '<g id="mo_scPs"><path d="M10 340 C 20 270 70 236 150 238 C 230 240 290 280 310 340 Z" fill="#f2f6fc" stroke="#b9c8e2" stroke-width="5"/></g>' +
        '<g id="mo_scPo" opacity="0"><circle cx="60" cy="250" r="16" fill="#c3c9d4"/><circle cx="36" cy="210" r="22" fill="#c3c9d4"/><circle cx="20" cy="160" r="26" fill="#c3c9d4" opacity="0.7"/></g>' +
        '<g id="mo_scPm"><path d="M-40 270 Q -30 236 6 240 L 60 250 Q 82 256 76 278 Q 70 298 44 296 L -30 300 Z" fill="' + RED + '" stroke="#a8322a" stroke-width="5"/>' +
        '<path d="M18 246 Q 36 226 52 240" fill="none" stroke="#a8322a" stroke-width="5"/><rect x="-80" y="262" width="56" height="40" rx="10" fill="#d9a21e"/></g>' +
        // vpravo: auto a plyn
        '<line x1="462" y1="30" x2="462" y2="310" stroke="#4a5577" stroke-width="4" stroke-dasharray="12 10"/>' +
        '<g transform="translate(560 120)"><path d="M0 120 L0 70 Q0 56 14 56 L 40 56 L 74 6 L 196 6 L 236 56 L 270 60 Q 284 62 284 80 L 284 120 Z" fill="' + CAR + '" stroke="' + CARD + '" stroke-width="5"/>' +
        '<path d="M50 56 L 80 16 L 190 16 L 222 56 Z" fill="#4a5577"/>' + '<g transform="translate(124 34) scale(0.42)"><circle cx="0" cy="0" r="40" fill="#5a3825" stroke="' + INK + '" stroke-width="6"/><path d="M-36 -14 Q 0 -54 36 -14" fill="#1a120d"/></g>' +
        '<circle cx="62" cy="124" r="22" fill="' + INK + '"/><circle cx="226" cy="124" r="22" fill="' + INK + '"/><rect x="-14" y="104" width="20" height="10" rx="4" fill="#7d8592"/></g>' +
        '<g id="mo_scPg" opacity="0"><g id="mo_scPgIn"><circle cx="560" cy="230" r="34" fill="#9aa0ab"/><circle cx="600" cy="204" r="40" fill="#8a909b"/><circle cx="640" cy="176" r="42" fill="#9aa0ab"/>' +
        '<circle cx="684" cy="166" r="34" fill="#8a909b"/><text x="610" y="214" style="font-family:Pop;font-weight:600;font-size:44px;text-anchor:middle;fill:#ffffff">GAS</text></g></g>' +
        '<g id="mo_scPx" opacity="0"><g id="mo_scPxIn"><path d="M520 90 L 740 290 M740 90 L 520 290" stroke="' + PAPER + '" stroke-width="44" stroke-linecap="round"/>' +
        '<path d="M520 90 L 740 290 M740 90 L 520 290" stroke="' + RED + '" stroke-width="26" stroke-linecap="round"/></g></g>';
      card("mo_scP", 290, 900, "EXHAUST PIPE", 880, 340, inner);
      PF.P("mo_scPs", 160, 340, {}); PF.P("mo_scPm", 20, 270, { tx: -120 });
      PF.P("mo_scPgIn", 560, 240, {}); PF.P("mo_scPxIn", 630, 190, {});
      st.scp = true;
    }
    if (!mode) { R.clean("swhite", t, 1); cardIn("mo_scP", t); cardOff("spipe", "mo_scP"); return null; }
    if (mode === "dig") {                                // rukavica odhrabe sneh
      PF.X("mo_scPm", { tx: 40 }, t, 0.22, "power2.out");
      PF.X("mo_scPm", { tx: 150, ty: -30, r: -18 }, t + 0.22, 0.2, "power2.in");
      PF.X("mo_scPs", { sx: 0.5, sy: 0.35, tx: 80 }, t + 0.28, 0.25, "power2.out");
      PF.X("mo_scPm", { tx: -160, ty: 0, r: 0 }, t + 0.5, 0.3, "power2.in");
      PF.O("#mo_scPo", 0, 1, t + 0.55, 0.15);
      tl.fromTo("#mo_scPo", { y: 0 }, { y: -26, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 2 * Math.max(1, Math.floor((T1 - t - 0.7) / 1.0)) - 1, immediateRender: false }, t + 0.55);
      return null;
    }
    if (mode === "gas") {                                // ak by bol zaborený: plyn sa plazi do kabiny
      PF.O("#mo_scPg", 0, 1, t, 0.2);
      PF.X("mo_scPgIn", { s: 0.4, tx: -30, ty: 40 }, t, 0);
      PF.X("mo_scPgIn", { s: 1, tx: 0, ty: 0 }, t + 0.01, 0.6, "power2.out");
      return null;
    }
    if (mode === "x") {
      PF.O("#mo_scPx", 0, 1, t, 0.02);
      PF.X("mo_scPxIn", { s: 2, r: -12 }, t, 0); PF.X("mo_scPxIn", { s: 1, r: 0 }, t + 0.01, 0.16, "power3.in");
      PF.O("#mo_scPg", 1, 0.25, t + 0.3, 0.3);
      shake(t + 0.16, 0.25, 9); PF.punch(t + 0.16, 1.03);
      return null;
    }
    return null;
  };

  // sclock: 10 minut kazdu hodinu
  M.sclock = function (t, mode, t1, o) {
    o = o || {}; var i;
    if (!st.scc) {
      var ticks = "";
      for (i = 0; i < 12; i++) { var a = i * Math.PI / 6, r0 = i % 3 ? 118 : 106; ticks += '<line x1="' + (230 + Math.sin(a) * r0).toFixed(1) + '" y1="' + (180 - Math.cos(a) * r0).toFixed(1) + '" x2="' + (230 + Math.sin(a) * 134).toFixed(1) + '" y2="' + (180 - Math.cos(a) * 134).toFixed(1) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 5 : 9) + '" stroke-linecap="round"/>'; }
      var inner = '<circle cx="230" cy="180" r="150" fill="#ffffff" stroke="' + INK + '" stroke-width="10"/>' +
        '<circle id="mo_scCw" cx="230" cy="180" r="66" fill="none" stroke="#ff9a4a" stroke-width="132" stroke-dasharray="0 415" transform="rotate(-90 230 180)"/>' + ticks +
        '<g id="mo_scCh"><line x1="230" y1="180" x2="230" y2="62" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/></g><circle cx="230" cy="180" r="12" fill="' + INK + '"/>' +
        '<g id="mo_scCt" opacity="0"><rect x="120" y="246" width="220" height="74" rx="14" fill="' + RED + '"/><text x="230" y="301" style="font-family:Pop;font-weight:600;font-size:54px;text-anchor:middle;fill:#ffffff">10 MIN</text></g>';
      card("mo_scC", 290, 500, "ENGINE ON", 460, 340, inner);
      PF.P("mo_scCh", 230, 180, {});
      st.scc = true;
    }
    if (!mode) { R.clean("spipe", t, 1); cardIn("mo_scC", t); cardOff("sclock", "mo_scC"); return null; }
    if (mode === "fill") {
      PF.AT("#mo_scCw", { "stroke-dasharray": "0 415" }, { "stroke-dasharray": "69 415" }, t, 0.7, "power1.inOut");
      PF.X("mo_scCh", { r: 60 }, t, 0.7, "power1.inOut");
      PF.O("#mo_scCt", 0, 1, t + 0.6, 0.05);
      tl.fromTo("#mo_scCt", { scale: 1.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.18, ease: "power3.in", immediateRender: false }, t + 0.6);
      PF.punch(t + 0.78, 1.025);
      return null;
    }
    return null;
  };

  // saerial: pohlad zhora - auto v snehu skoro nevidno
  M.saerial = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2, i;
    if (!st.sca) {
      var rr = PF.rnd(6001), dr = "", s = "";
      for (i = 0; i < 12; i++) dr += '<path d="M' + (rr() * 880).toFixed(0) + ' ' + (rr() * 340).toFixed(0) + ' q60 -18 130 0" fill="none" stroke="#c6d3e8" stroke-width="7" stroke-linecap="round"/>';
      for (i = 0; i < 12; i++) s += '<path d="M' + (rr() * 1000).toFixed(0) + ' ' + (rr() * 340).toFixed(0) + ' h' + (70 + rr() * 100).toFixed(0) + '" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>';
      var inner = '<rect x="0" y="0" width="880" height="340" fill="#eef3fa"/>' +
        '<g id="mo_scAz"><g>' + dr +
        '<path d="M-40 300 L 920 40" stroke="#c9d3e3" stroke-width="10" stroke-dasharray="40 30"/><path d="M-40 380 L 920 120" stroke="#c9d3e3" stroke-width="10" stroke-dasharray="40 30"/>' +
        '<g transform="translate(440 172) rotate(-15)"><rect x="-30" y="-16" width="60" height="32" rx="10" fill="#e3eaf5" stroke="#b5c3da" stroke-width="4"/><rect x="-6" y="-12" width="14" height="24" rx="4" fill="#9fc7c1" opacity="0.6"/></g></g></g>' +
        '<g opacity="0.8"><g id="mo_scAs">' + s + '</g></g>' +
        '<g id="mo_scAr" opacity="0"><g id="mo_scArIn"><circle cx="0" cy="0" r="62" fill="none" stroke="' + RED + '" stroke-width="10" stroke-dasharray="26 14"/><line x1="44" y1="44" x2="90" y2="90" stroke="' + RED + '" stroke-width="14" stroke-linecap="round"/></g></g>' +
        '<g id="mo_scAq" opacity="0"><text x="760" y="200" style="font-family:Pop;font-weight:600;font-size:150px;text-anchor:middle;fill:' + RED + '">?</text></g>';
      card("mo_scA", 290, 900, "FROM ABOVE", 880, 340, inner);
      st.sca = true;
    }
    if (!mode) {
      cardIn("mo_scA", t);
      tl.fromTo("#mo_scAz", { scale: 3, svgOrigin: "440 172" }, { scale: 1, duration: 0.9, ease: "power2.out", immediateRender: false }, t + 0.05);
      tl.fromTo("#mo_scAs", { x: 0 }, { x: -260, duration: Math.max(1, T1 - t), ease: "none", immediateRender: false }, t);
      cardOff("saerial", "mo_scA");
      return null;
    }
    if (mode === "find") {                               // hladaci kruh nic nenajde
      PF.O("#mo_scAr", 0, 1, t, 0.08);
      var pts = [[200, 120], [330, 250], [560, 110], [620, 240]], dd = Math.max(0.24, (Math.min(T1, t + 1.4) - t) / pts.length);
      tl.set("#mo_scAr", { x: 120, y: 200 }, t);
      pts.forEach(function (q, k) { tl.to("#mo_scAr", { x: q[0], y: q[1], duration: dd, ease: "sine.inOut" }, t + k * dd); });
      PF.O("#mo_scAq", 0, 1, t + pts.length * dd * 0.6, 0.05);
      tl.fromTo("#mo_scAq", { scale: 2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.2, ease: "power3.in", immediateRender: false }, t + pts.length * dd * 0.6);
      return null;
    }
    return null;
  };
})();
