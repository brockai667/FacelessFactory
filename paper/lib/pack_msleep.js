// pack_msleep.js - momenty pre ep01 "You Just Fell Asleep" (mikrospanok). Styl: vystrihovany papier.
// Balik ma vlastne celoplosne sceny (div .ms v #camRot), prostredie enginu je schovane (opacity 0, defs ostavaju zive).
//   P = pohlad ocami vodica cez vlastne viecka    T = cesta a ihrisko zhora    C = kabina spredu
//   H = hlava s odklapacim okienkom (flap)         R = okno a radio             S = odstavne miesto
// msl   open (snimka 0) | lids | drift | jerk | top | shut | s1..s4 | top2 | cabin | empty | head | flap | off | on | gap |
//       window | x1 | radio | x2 | tired | yawn | stop | nap | wheel | close (= snimka 0)
// mslg  release | q | run | speed | field | land   (grafika sceny T)
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, X = PF.X, P = PF.P, O = PF.O, S = PF.S, shake = H.shake, st = H.st;
  var INK = "#2b2320", RED = "#d9483b", CREAM = "#fbf5ea", GOLD = "#ffd34d", SK = "#e3ae82", SKD = "#c68b5e", SKL = "#efc49c", TEAL = "#2fb3ab", TEALD = "#1f8a88", TEALL = "#63cfc5";
  var HERO = { look: "clothed", outfit: "tshirt", hairStyle: "short", skin: "#e3ae82", skinDark: "#c68b5e", blush: "#e98f86", hair: "#2a1d18", hairColor: "#2a1d18", suit: "#c9472f", suitDark: "#9c3422", armL: 18, armR: -18 };
  var TOT = PF.VO.total || 30, B = null, Z = 10;
  // ---------- pomocky
  function f1(v) { return (+v).toFixed(1); }
  function pa(d, f, s, sw, ex) { return '<path d="' + d + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (ex ? " " + ex : "") + "/>"; }
  function ln(d, s, sw, ex) { return pa(d, "none", s, sw, ex); }
  function sh(d, dy, o, dx) { return '<path d="' + d + '" fill="#1c1030" opacity="' + (o || 0.26) + '" transform="translate(' + (dx || 0) + " " + (dy || 10) + ')"/>'; }
  function cut(d, f, s, sw, dy) { return sh(d, dy || 10) + pa(d, f, s, sw); }                 // vystrizok = tien + papier + hrana
  function ci(x, y, r, f, s, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '"' : "") + "/>"; }
  function rr(x, y, w, h, q) { q = Math.min(q, w / 2, h / 2); return "M" + (x + q) + " " + y + " h" + (w - 2 * q) + " q" + q + " 0 " + q + " " + q + " v" + (h - 2 * q) + " q0 " + q + " " + (-q) + " " + q + " h" + (2 * q - w) + " q" + (-q) + " 0 " + (-q) + " " + (-q) + " v" + (2 * q - h) + " q0 " + (-q) + " " + q + " " + (-q) + " Z"; }
  function tx(x, y, s, f, t, ex) { return '<text data-layout-allow-overlap data-layout-allow-overflow x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + s + "px;text-anchor:middle;fill:" + f + ";" + (ex || "") + '">' + t + "</text>"; }
  function g(id, inner, op) { return '<g id="' + id + '"' + (op === undefined ? "" : ' opacity="' + op + '"') + ">" + inner + "</g>"; }
  function loopTo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); tl.fromTo(sel, a, Object.assign({}, b, { duration: p, ease: b.ease || "none", repeat: n - 1, immediateRender: false }), 0); }
  function yoyo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); tl.fromTo(sel, a, Object.assign({}, b, { duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), 0); }
  function pop(sel, t, org, s0, r) { tl.fromTo(sel, { scale: s0 || 0.3, rotation: r || 0, svgOrigin: org }, { svgOrigin: org, scale: 1, rotation: 0, duration: 0.32, ease: "back.out(2.2)", immediateRender: false }, t); }
  function pine(x, y, h, c, c2) { var w = h * 0.34, d = "", i; for (i = 0; i < 3; i++) { var a = y - h + i * h * 0.24, b = a + h * 0.42, ww = w * (0.55 + i * 0.25); d += "M" + f1(x) + " " + f1(a) + " L" + f1(x + ww) + " " + f1(b) + " L" + f1(x - ww) + " " + f1(b) + " Z "; }
    return '<rect x="' + f1(x - h * 0.04) + '" y="' + f1(y - h * 0.2) + '" width="' + f1(h * 0.08) + '" height="' + f1(h * 0.2) + '" fill="#5a3b35"/>' + pa(d, c) + (c2 ? pa("M" + f1(x) + " " + f1(y - h) + " L" + f1(x - w * 0.55) + " " + f1(y - h * 0.58) + " L" + f1(x - w * 0.1) + " " + f1(y - h * 0.62) + " Z M" + f1(x) + " " + f1(y - h * 0.7) + " L" + f1(x - w * 0.8) + " " + f1(y - h * 0.34) + " L" + f1(x - w * 0.15) + " " + f1(y - h * 0.4) + " Z", c2) : ""); }
  function cloud(x, y, k, c, c2) { var d = "M-150 40 q-60 -4 -52 -50 q10 -40 56 -34 q20 -58 84 -48 q44 -50 98 -4 q66 -14 74 44 q54 10 34 58 q-10 34 -50 34 Z"; return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')">' + cut(d, c, null, 0, 12) + pa("M-140 22 q60 -30 130 -8 q80 -34 230 6 q0 22 -36 20 L-150 40 Z", c2) + "</g>"; }
  function ridge(seed, y, amp, step) { var r = PF.rnd(seed), d = "M-700 2600 L-700 " + y, x; for (x = -700; x <= 1800; x += step) d += " Q" + f1(x + step * 0.3) + " " + f1(y - amp * (0.5 + r())) + " " + f1(x + step) + " " + f1(y - amp * 0.35 * r()); return d + " L1800 2600 Z"; }
  function sky(id, cols, y0, y1, sunx, suny, sr) {        // papierove pasy oblohy + slnko s kruhmi
    var s = '<rect x="-800" y="-700" width="2700" height="3000" fill="' + cols[0] + '"/>', i, n = cols.length, h = (y1 - y0) / (n - 1), r = PF.rnd(id);
    for (i = 1; i < n; i++) { var y = y0 + (i - 1) * h, d = "M-800 " + f1(y), x; for (x = -800; x < 1900; x += 300) d += " q" + f1(75 + r() * 60) + " " + f1(-26 - r() * 34) + " 150 0 t150 " + f1(-8 + r() * 16); s += cut(d + " L1900 2400 L-800 2400 Z", cols[i], null, 0, -9); }
    if (sunx) s += ci(sunx, suny, sr * 2.1, "#ffe9b0") .replace("/>", ' opacity="0.16"/>') + ci(sunx, suny, sr * 1.55, "#ffe9b0").replace("/>", ' opacity="0.24"/>') + ci(sunx, suny, sr, "#fff0b8", "#ffd977", 8);
    return s;
  }
  function svgScene(id, inner) {
    var d = document.createElement("div"); d.className = "ms"; d.id = "ms_" + id; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 960px;opacity:" + (id === "P" ? 1 : 0);
    d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + inner + "</svg>"; document.getElementById("camRot").appendChild(d);
  }
  function mk(id, slot, o) { var h = PF.charBiped(Object.assign({ id: id }, HERO, o || {})); document.getElementById(slot).appendChild(document.getElementById(id + "_float")); S("#" + id + "_shadow", { opacity: 0 }, 0); S("#" + id + "_legs", { opacity: 0 }, 0); return h; }
  function face(h, t, eyes, mouth, lids, bl, br, by, d) { h.eyes(eyes, t); h.mouth(mouth, t); h.lids(lids, t, d || 0.12); h.brows(bl || 0, br || 0, by || 0, t, d || 0.15); }
  var cur = "P";
  function go(t, id, how, cx, cy) {                        // prechod sceny: iris | cut | up
    var a = "#ms_" + cur, b = "#ms_" + id, d = how === "cut" ? 0 : how === "up" ? 0.3 : 0.26; Z++; if (id === cur) return; cur = id;
    S(b, { zIndex: Z, opacity: 1, clipPath: "none", x: 0, y: 0, rotation: 0 }, t);
    if (how === "iris") tl.fromTo(b, { clipPath: "circle(0px at " + cx + "px " + cy + "px)" }, { clipPath: "circle(1500px at " + cx + "px " + cy + "px)", duration: d, ease: "power2.in", immediateRender: false }, t);
    if (how === "up") tl.fromTo(b, { y: 2050, rotation: 5 }, { y: 0, rotation: 0, duration: d, ease: "power3.out", immediateRender: false }, t);
    S(a, { opacity: 0 }, t + d + 0.02); if (d) S(b, { clipPath: "none" }, t + d + 0.02);
  }

  // =====================================================================  P: pohlad vodica
  var VX = 540, VY = 905, LID = { zero: [385, 850, 1770, 1270], open: [70, 420, 2010, 1720], slit: [835, 965, 1130, 1035], half: [640, 900, 1420, 1170], peek: [770, 940, 1215, 1075] };
  function qy(c, s, x) { var u = (x + 140) / 1360, k = 2 * c - s; return (1 - u) * (1 - u) * s + 2 * u * (1 - u) * k + u * u * s; }
  function lidGeo(v) {
    var o = {}, i, x, y, dx, L, q = function (c, s, top) { return "M-140 " + top + " L-140 " + f1(s) + " Q540 " + f1(2 * c - s) + " 1220 " + f1(s) + " L1220 " + top + " Z"; }, l = function (c, s) { return "M-140 " + f1(s) + " Q540 " + f1(2 * c - s) + " 1220 " + f1(s); };
    var U = v[0], u = v[1], D = v[2], e = v[3];
    o.ms_Us = q(U + 26, u + 26, -500); o.ms_Ub = q(U, u, -500); o.ms_Uh = q(U - 150, u - 190, -500); o.ms_Ut = q(U - 320, u - 400, -500); o.ms_Uc = l(U - 78, u - 96); o.ms_Uc2 = l(U - 128, u - 156); o.ms_Ur = l(U - 9, u - 9); o.ms_Ur2 = l(U - 26, u - 27);
    o.ms_Ds = q(D - 22, e - 22, 2500); o.ms_Db = q(D, e, 2500); o.ms_Dh = q(D + 120, e + 170, 2500); o.ms_Dc = l(D + 66, e + 84); o.ms_Dr = l(D + 9, e + 9); o.ms_Dr2 = l(D + 24, e + 25);
    for (i = 0; i < 19; i++) { x = 0 + i * 60; y = qy(U, u, x) - 6; dx = (x - 540) / 540; L = 118 + 34 * Math.sin(i * 2.3) + 18 * Math.abs(dx);
      o["ms_ul" + i] = "M" + f1(x - 11) + " " + f1(y - 6) + " Q" + f1(x - 7 + dx * 12) + " " + f1(y + L * 0.72) + " " + f1(x + dx * 92 + 8 * Math.sin(i * 1.7)) + " " + f1(y + L * 0.94) + " Q" + f1(x + 10 + dx * 26) + " " + f1(y + L * 0.5) + " " + f1(x + 11) + " " + f1(y - 6) + " Z"; }
    for (i = 0; i < 15; i++) { x = 50 + i * 70; y = qy(D, e, x) + 6; dx = (x - 540) / 540; L = 62 + 16 * Math.sin(i * 3.1);
      o["ms_dl" + i] = "M" + f1(x - 8) + " " + f1(y + 4) + " Q" + f1(x - 4 + dx * 8) + " " + f1(y - L * 0.7) + " " + f1(x + dx * 52) + " " + f1(y - L) + " Q" + f1(x + 8 + dx * 20) + " " + f1(y - L * 0.5) + " " + f1(x + 8) + " " + f1(y + 4) + " Z"; }
    return o;
  }
  var lidNow = "zero";
  function lids(to, t, dur, ease) {
    var a = lidGeo(LID[lidNow]), b = lidGeo(LID[to]), k; lidNow = to;
    for (k in a) if (dur) tl.fromTo("#" + k, { attr: { d: a[k] } }, { attr: { d: b[k] }, duration: dur, ease: ease || "power2.inOut", immediateRender: false }, t); else S("#" + k, { attr: { d: b[k] } }, t);
    var mv = { zero: 40, open: 4, slit: 62, half: 46, peek: 56 }[to];                                    // to iste robia oci v zrkadle
    X("ms_mlid", { sy: mv / 62 }, t, dur || 0, ease);
  }
  function fist(x, y, r, k) {                              // ruka na volante pohladom vodica; k = -1 zrkadlovo
    var i, s = '<g transform="translate(' + x + " " + y + ") rotate(" + r + ") scale(" + k + ' 1)">', bk = "M-84 28 Q-96 118 -50 178 L74 190 Q110 120 86 26 Q0 -8 -84 28 Z";
    s += sh(bk, 12, 0.3) + pa(bk, SK, SKD, 6) + ln("M-40 120 q36 18 78 6", SKD, 5, 'opacity="0.6"');
    for (i = 0; i < 4; i++) s += sh(rr(-84 + i * 42, -58 + (i === 0 ? 14 : i === 3 ? 8 : 0), 44, 112, 22), 9, 0.25) + pa(rr(-84 + i * 42, -58 + (i === 0 ? 14 : i === 3 ? 8 : 0), 44, 112, 22), SK, SKD, 6) + ln("M" + (-72 + i * 42) + " " + (24) + " h20", SKD, 5, 'opacity="0.7"');
    var th = "M84 66 Q142 40 150 -10 Q152 -46 122 -44 Q98 -40 96 -4 Q80 20 62 34 Z"; s += sh(th, 9, 0.25) + pa(th, SK, SKD, 6) + pa("M126 -36 q18 2 16 24 q-12 6 -24 0 q-2 -20 8 -24 Z", "#f6d6b8");
    return s + "</g>";
  }
  function buildP() {
    var w = "", i, n, D = "", V = "", r = PF.rnd(12), K;
    // svet: obloha, hory, stromy
    w += '<defs><radialGradient id="ms_hal"><stop offset="0" stop-color="#fff6c9" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe58a" stop-opacity=".5"/><stop offset="1" stop-color="#ffe58a" stop-opacity="0"/></radialGradient><linearGradient id="ms_bm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff2b0" stop-opacity=".85"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></linearGradient></defs>';
    w += g("ms_sky", sky(31, ["#4a3f8c", "#6f4b9c", "#a9558f", "#e0697a", "#f58f5c", "#fdbf68"], 330, 830, 745, 800, 92) +
      g("ms_cl1", cloud(210, 640, 0.95, "#f7a08c", "#ffc7a4")) + g("ms_cl2", cloud(900, 470, 0.7, "#c871a0", "#e08fae")));
    w += cut(ridge(5, 860, 90, 260), "#7a4f8f", null, 0, -8) + cut(ridge(9, 884, 60, 190), "#573f7d", null, 0, -8);
    for (i = 0; i < 42; i++) w += pine(-560 + i * 54 + r() * 24, 912, 46 + r() * 54, i % 3 ? "#3a3566" : "#453c74");
    // zem a cesta (skupina ms_Gd sa pri vyboceni skosi okolo horizontu)
    D += '<rect x="-3000" y="905" width="7000" height="2200" fill="#4d8a63"/>' + pa("M-3000 905 H4000 V930 Q540 950 -3000 930 Z", "#3a6f58") + pa("M-3000 1010 Q540 960 4000 1010 V1120 Q540 1070 -3000 1130 Z", "#5b9c6b") + pa("M-3000 1260 Q540 1200 4000 1270 V1500 H-3000 Z", "#68ab70");
    for (i = -9; i < 12; i++) if (i < -3 || i > 2) D += ln("M540 905 L" + (540 + i * 520) + " 2000", "#3f7a58", 5, 'opacity="0.5"');
    D += pa("M536 905 L-1760 2005 H1590 L544 905 Z", "#7b7396") + pa("M538 905 L-1605 2005 H1420 L542 905 Z", "#5d5780");
    D += pa("M540 905 L-1570 2005 H-1500 Z", "#efe8f4") + pa("M540 905 L1310 2005 H1385 Z", "#efe8f4");
    D += pa("M540 905 L330 2005 H760 Z", "#665f8b", null, 0, 'opacity="0.6"');
    var dash = "", post, tree, pole;
    for (n = -5; n <= 4; n++) { K = Math.pow(2, n); dash += '<g transform="translate(540 905) scale(' + K + ')">' + pa("M-62.5 100 L-68 100 L-109 160 L-100 160 Z", "#ffd34d") + "</g>"; }
    D += g("ms_Z1", dash);
    post = pa("M100 52 h11 v50 h-11 Z", "#fbf5ea", "#c9bfd8", 1) + pa("M100 60 h11 v13 h-11 Z", RED);
    tree = pine(-262, 104, 190, "#2f6a5a", "#3f8a6c") + pine(236, 104, 150, "#2f6a5a", "#3f8a6c") + ci(-215, 100, 22, "#3d7f5f") + ci(196, 98, 17, "#4a9468") + ci(214, 100, 14, "#3d7f5f");
    pole = pa("M160 -290 h9 v394 h-9 Z", "#6d4a4a") + pa("M128 -262 h73 v8 h-73 Z", "#6d4a4a") + ci(133, -268, 5, "#ffe9b0") + ci(196, -268, 5, "#ffe9b0");
    for (n = -5; n <= 4; n++) { K = Math.pow(2, n); V += '<g transform="translate(540 905) scale(' + K + ')"><g class="ms_vm">' + tree + pole + post + "</g></g>"; }
    // kamion v protismere (zaklad: 400 px pod horizontom)
    var tk = '<g transform="translate(540 905)"><g id="ms_tkm"><g transform="translate(-520 400)">' + '<ellipse cx="0" cy="4" rx="236" ry="26" fill="#1c1030" opacity="0.4"/>' +
      cut(rr(-205, -640, 410, 560, 26), "#f4eee4", "#c9bfd8", 7) + pa("M-205 -560 h410 v36 h-410 Z", "#ef7d4f") + pa("M-205 -508 h410 v14 h-410 Z", "#ffd34d") +
      pa(rr(-196, -70, 74, 74, 14), INK) + pa(rr(122, -70, 74, 74, 14), INK) +
      cut("M-176 -400 Q-172 -440 -132 -440 H132 Q172 -440 176 -400 L190 -70 Q190 -44 160 -44 H-160 Q-190 -44 -190 -70 Z", "#e2533f", "#a93527", 7) +
      pa("M-150 -392 Q-148 -410 -128 -410 H128 Q148 -410 150 -392 L160 -262 H-160 Z", "#3a335c", "#a93527", 6) + pa("M-120 -400 h70 l-50 132 h-52 Z", "#8fa6d6", null, 0, 'opacity="0.55"') +
      pa(rr(-86, -236, 172, 118, 14), "#3a335c") + [0, 1, 2, 3].map(function (q) { return pa(rr(-72, -224 + q * 26, 144, 12, 6), "#d8d2e6"); }).join("") + pa(rr(-186, -92, 372, 40, 12), "#d8d2e6", "#a79fc0", 5) +
      '<circle cx="-136" cy="-150" r="170" fill="url(#ms_hal)"/><circle cx="136" cy="-150" r="170" fill="url(#ms_hal)"/>' + ci(-136, -150, 40, "#fff7cf", "#ffd34d", 8) + ci(136, -150, 40, "#fff7cf", "#ffd34d", 8) +
      [-90, 0, 90].map(function (q) { return pa(rr(q - 16, -460, 32, 18, 6), "#ffb13d"); }).join("") + "</g></g></g>";
    // tabula ostrej zakruty (pocas ratania)
    var chev = ""; for (i = 0; i < 3; i++) chev += pa("M" + (-150 + i * 108) + " -430 h56 l58 82 l-58 82 h-56 l58 -82 Z", INK);
    var sg = '<g transform="translate(540 905)"><g id="ms_sgm"><g transform="translate(470 400)">' + pa(rr(-120, -260, 26, 270, 6), "#8c86a4") + pa(rr(94, -260, 26, 270, 6), "#8c86a4") + cut(rr(-210, -470, 420, 246, 22), "#ffc933", INK, 10) + chev + ci(-186, -446, 7, INK) + ci(186, -446, 7, INK) + ci(-186, -248, 7, INK) + ci(186, -248, 7, INK) + "</g></g></g>";
    w += '<g id="ms_Gd" transform="matrix(1 0 0.0000 1 0.00 0)">' + D + "</g>" + g("ms_Z2", V) + g("ms_sg", sg, 0) + g("ms_tk", tk);
    // kabina
    var ink = "#33294f", d1 = "#463a6b", d2 = "#5b4c85", c = "";
    var roof = "M-200 -500 H1280 V230 Q540 110 -200 230 Z", pl = "M-200 100 L70 160 L-62 1290 L-200 1300 Z", pr = "M1280 100 L1010 160 L1142 1290 L1280 1300 Z";
    c += cut(roof, d1, d2, 8) + cut(pl, d1, d2, 8) + cut(pr, d1, d2, 8);
    // zrkadlo s ocami vodica
    c += '<path d="M716 150 L736 480" stroke="' + ink + '" stroke-width="26" stroke-linecap="round"/>' + g("ms_mir", cut(rr(545, 462, 400, 158, 60), ink, d2, 8) + '<clipPath id="ms_mirC"><path d="' + rr(563, 480, 364, 122, 46) + '"/></clipPath><g clip-path="url(#ms_mirC)">' + pa(rr(563, 480, 364, 122, 46), SK) +
      pa("M560 478 H930 V494 Q745 512 560 494 Z", "#2a1d18") + ln("M610 512 q46 -20 92 -4", "#2a1d18", 13) + ln("M790 508 q46 -16 92 4", "#2a1d18", 13) + [655, 836].map(function (q) { return '<ellipse cx="' + q + '" cy="558" rx="46" ry="30" fill="#fffdf8"/>' + ci(q, 560, 19, "#5a3b2a") + ci(q, 560, 9, "#120d10") + ci(q + 7, 552, 5, "#ffffff"); }).join("") +
      g("ms_mlid", [655, 836].map(function (q) { return pa("M" + (q - 52) + " 524 H" + (q + 52) + " V586 Q" + q + " 600 " + (q - 52) + " 586 Z", SKD) + ln("M" + (q - 48) + " 586 Q" + q + " 600 " + (q + 48) + " 586", "#2a1d18", 7); }).join("")) + ln("M738 566 q10 34 -8 40", SKD, 6) + pa("M600 470 L640 470 L590 610 L550 610 Z", "#ffffff", null, 0, 'opacity="0.18"') + "</g>");
    // stromcek na zrkadle
    c += g("ms_air", ln("M596 612 V676", CREAM, 5) + '<g transform="translate(596 812)">' + sh("M0 -140 L52 -70 H28 L66 -14 H14 V16 H-14 V-14 H-66 L-28 -70 H-52 Z", 8, 0.3) + pa("M0 -140 L52 -70 H28 L66 -14 H14 V16 H-14 V-14 H-66 L-28 -70 H-52 Z", TEAL, "#e9fffb", 5) + "</g>");
    // palubna doska
    var da = "M-200 1330 Q120 1238 300 1262 Q420 1180 540 1180 Q660 1180 780 1262 Q960 1238 1280 1330 V2500 H-200 Z";
    c += sh(da, -14, 0.3) + pa(da, d1, d2, 9) + ln("M-160 1364 Q120 1276 312 1300", "#8f7fbe", 5, 'stroke-dasharray="20 14"') + ln("M770 1300 Q960 1276 1240 1364", "#8f7fbe", 5, 'stroke-dasharray="20 14"');
    c += pa("M318 1420 Q318 1216 540 1216 Q762 1216 762 1420 Z", ink, d2, 8);
    c += ci(540, 1400, 128, "#231b3c", "#8f7fbe", 7); for (i = 0; i <= 8; i++) { var an = (200 + i * 17.5) * Math.PI / 180; c += ln("M" + f1(540 + 96 * Math.cos(an)) + " " + f1(1400 + 96 * Math.sin(an)) + " L" + f1(540 + 114 * Math.cos(an)) + " " + f1(1400 + 114 * Math.sin(an)), i > 5 ? "#ff7a5c" : CREAM, 7); }
    c += g("ms_nd", ln("M540 1400 L470 1330", "#ff7a5c", 10)) + ci(540, 1400, 16, CREAM);
    c += ci(378, 1392, 36, "#231b3c", "#8f7fbe", 5) + ln("M378 1392 L360 1370", GOLD, 7) + ci(702, 1392, 36, "#231b3c", "#8f7fbe", 5) + ln("M702 1392 L722 1374", TEALL, 7);
    [[40, 1420], [890, 1420]].forEach(function (q) { c += pa(rr(q[0], q[1], 170, 96, 22), ink, d2, 6); for (var z = 0; z < 4; z++) c += ln("M" + (q[0] + 22) + " " + (q[1] + 22 + z * 18) + " h126", "#7566a6", 7); });
    // predlaktia + volant + ruky
    var fl = "M170 1420 Q80 1560 -60 1760 L-60 2050 L140 2050 Q250 1720 330 1500 Z", fr = "M910 1420 Q1000 1560 1140 1760 L1140 2050 L940 2050 Q830 1720 750 1500 Z";
    var ring = function (col, w) { return '<circle cx="540" cy="1640" r="352" fill="none" stroke="' + col + '" stroke-width="' + w + '"/>'; };
    var wh = '<g transform="translate(0 14)" opacity="0.3"><circle cx="540" cy="1640" r="352" fill="none" stroke="#120a24" stroke-width="72"/></g>' + ring("#6f5aa8", 78) + ring("#b3a0e0", 62) + '<path d="M252 1440 A352 352 0 0 1 828 1440" fill="none" stroke="#e6dcff" stroke-width="9" opacity="0.8" stroke-linecap="round" transform="translate(0 -14)"/>' +
      pa("M212 1590 Q400 1560 440 1560 H640 Q680 1560 868 1590 L872 1690 Q700 1690 660 1760 L600 1990 H480 L420 1760 Q380 1690 208 1690 Z", "#8f7cc6", "#6f5aa8", 7) + ci(540, 1650, 92, "#3a2f5e", TEAL, 9) + ln("M500 1650 q40 -52 80 0 q-40 52 -80 0 Z", TEALL, 9);
    c += g("ms_Wh", wh + '<g>' + sh(fl, 14, 0.3) + pa(fl, SK, SKD, 6) + sh(fr, 14, 0.3) + pa(fr, SK, SKD, 6) + pa("M40 1610 L196 1700 L160 1786 L-10 1690 Z", "#3a335c", "#1f1838", 6) + ci(92, 1698, 52, "#fffdf8", "#1f1838", 9) + ln("M92 1698 V1666 M92 1698 L116 1708", INK, 7) + fist(246, 1434, -30, 1) + fist(834, 1434, 30, -1) + "</g>");
    // viecka
    var e = "", z0 = lidGeo(LID.zero), k = function (id, f, s, sw, ex) { return '<path id="' + id + '" d="' + z0[id] + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + sw + '" stroke-linecap="round"' : "") + " " + (ex || "") + "/>"; };
    e += k("ms_Us", "#1c1030", null, 0, 'opacity="0.34"') + k("ms_Ub", "#dba277") + k("ms_Uh", SK) + k("ms_Ut", SKL) + k("ms_Uc", "none", "#b8784f", 9) + k("ms_Uc2", "none", "#c98d62", 6, 'opacity="0.8"') + k("ms_Ur2", "none", "#d9786c", 20) + k("ms_Ur", "none", "#f0a297", 20);
    for (i = 0; i < 19; i++) e += k("ms_ul" + i, "#2a1a1c");
    e += k("ms_Ds", "#1c1030", null, 0, 'opacity="0.28"') + k("ms_Db", "#d69a72") + k("ms_Dh", SK) + k("ms_Dc", "none", "#b8784f", 8, 'opacity="0.8"') + k("ms_Dr2", "none", "#d9786c", 16) + k("ms_Dr", "none", "#f0a297", 18);
    for (i = 0; i < 15; i++) e += k("ms_dl" + i, "#2a1a1c");
    var nums = ""; for (i = 1; i <= 4; i++) nums += g("ms_n" + i, g("ms_ni" + i, tx(540, 700, 600, "#1c1030", i, "opacity:.3") .replace("<text ", '<text transform="translate(0 16)" ') + tx(540, 700, 600, i === 4 ? RED : CREAM, i, "stroke:" + (i === 4 ? CREAM : RED) + ";stroke-width:22px;paint-order:stroke;stroke-linejoin:round")), 0);
    svgScene("P", g("ms_W", w) + g("ms_I", c) + '<rect id="ms_dk" x="-300" y="-300" width="1700" height="2600" fill="#1c1030" opacity="0.12"/>' + g("ms_L", e) + nums);
    P("ms_W", 540, 1000); P("ms_tk", 540, 905, { s: 0.42 }); P("ms_sg", 540, 905, { s: 0.2 }); P("ms_Wh", 540, 1640); P("ms_mlid", 745, 524, { sy: 40 / 62 });
    var ez = function (p) { return Math.pow(2, p) - 1; };     // log-zoom okolo ubeznika = rovnomerna jazda bez skoku
    loopTo("#ms_Z1,#ms_Z2", { scale: 1, svgOrigin: "540 905" }, { scale: 2, svgOrigin: "540 905", ease: ez }, 0.5);
    yoyo("#ms_I", { y: 0 }, { y: 7 }, 0.62); yoyo("#ms_air", { rotation: -7, svgOrigin: "596 612" }, { rotation: 7, svgOrigin: "596 612" }, 1.7);
    yoyo("#ms_nd", { rotation: -3, svgOrigin: "540 1400" }, { rotation: 5, svgOrigin: "540 1400" }, 0.8); loopTo("#ms_cl1", { x: 0 }, { x: 0 }, 5); yoyo("#ms_cl2", { x: -20 }, { x: 30 }, 14);
  }
  var dv = { m: 0, tx: 0, r: 0 };
  function mat(m) { return "matrix(1 0 " + m.toFixed(4) + " 1 " + (-905 * m).toFixed(2) + " 0)"; }
  function drive(to, t, dur, ease) {                        // vybocenie: m = bocny posun (pruhy), r = natocenie, tx = pohlad
    ease = ease || "sine.inOut"; var a = dv; dv = to;
    var tw = function (sel, x, y) { if (dur) tl.fromTo(sel, x, Object.assign({}, y, { duration: dur, ease: ease, immediateRender: false }), t); else S(sel, y, t); };
    tw("#ms_Gd", { attr: { transform: mat(a.m) } }, { attr: { transform: mat(to.m) } }); tw(".ms_vm", { x: a.m * 100 }, { x: to.m * 100 }); tw("#ms_tkm,#ms_sgm", { x: a.m * 400 }, { x: to.m * 400 });
    X("ms_W", { r: to.r, tx: to.tx }, t, dur || 0, ease); X("ms_Wh", { r: to.w || 0 }, t, dur || 0, ease);
  }

  // =====================================================================  T: zhora
  var CARX = 640;
  function carTop() {
    var s = '<g>' + pa("M-46 -96 L-150 -420 H20 L-14 -96 Z", "url(#ms_bm)") + pa("M46 -96 L150 -420 H-20 L14 -96 Z", "url(#ms_bm)") + "</g>";
    s += [[-58, -66], [44, -66], [-58, 40], [44, 40]].map(function (q) { return pa(rr(q[0], q[1], 14, 36, 5), INK); }).join("");
    s += cut("M-40 -104 Q0 -116 40 -104 Q54 -98 54 -70 V74 Q54 100 40 104 Q0 112 -40 104 Q-54 100 -54 74 V-70 Q-54 -98 -40 -104 Z", TEAL, TEALD, 5, 8) + pa("M-34 -96 Q0 -106 34 -96 L30 -50 Q0 -58 -30 -50 Z", TEALL) + ln("M-18 -96 L-14 -54 M18 -96 L14 -54", TEALD, 3);
    s += pa("M-42 -42 Q0 -56 42 -42 L34 -16 Q0 -24 -34 -16 Z", "#3a335c") + pa("M-32 -42 l16 -5 l-8 26 l-10 3 Z", "#9fb7e6", null, 0, 'opacity="0.7"') + pa("M-34 -12 Q0 -20 34 -12 V44 Q0 50 -34 44 Z", "#46c4ba", TEALD, 3) + pa("M-34 50 Q0 56 34 50 L40 70 Q0 80 -40 70 Z", "#3a335c") + pa("M-47 -30 L-39 -12 V40 L-47 56 Z M47 -30 L39 -12 V40 L47 56 Z", "#3a335c");
    s += pa(rr(-68, -36, 16, 11, 4), TEALD) + pa(rr(52, -36, 16, 11, 4), TEALD) + pa(rr(-46, -103, 18, 10, 4), "#fff7cf") + pa(rr(28, -103, 18, 10, 4), "#fff7cf") + pa(rr(-46, 95, 20, 9, 4), "#ff5a4a") + pa(rr(26, 95, 20, 9, 4), "#ff5a4a");
    return s;
  }
  function buildT() {
    var w = "", i, r = PF.rnd(77), y, x, c, cols = ["#f0b75a", "#8f7cc6", "#4fa07c", "#e98a5e", "#6fb46a", "#d8719a", "#5a93c9", "#f3cd6d"];
    w += '<rect x="-900" y="-3400" width="2900" height="5000" fill="#5aa06a"/>';
    for (i = 0; i < 22; i++) for (var s = 0; s < 2; s++) { y = 1300 - i * 215; x = s ? 790 : -900; c = cols[(i * 3 + s * 5) % 8]; var d = "M" + x + " " + (y + r() * 20) + " h1080 v" + f1(-190 + r() * 14) + " h-1080 Z"; w += sh(d, 7, 0.2) + pa(d, c); for (var q = 1; q < 6; q++) w += '<path d="M' + x + " " + (y - q * 31) + ' h1080" stroke="#1c1030" stroke-width="5" opacity="0.09"/>'; }
    w += pa("M280 1600 H800 V-3400 H280 Z", "#6ea96b") + sh("M322 1600 H758 V-3400 H322 Z", 0, 0.2, 9) + pa("M322 1600 H758 V-3400 H322 Z", "#5d5780") + pa("M334 1600 h10 V-3400 h-10 Z M736 1600 h10 V-3400 h-10 Z", "#efe8f4"); for (i = 0; i < 40; i++) w += pa(rr(532, 1500 - i * 125, 16, 72, 6), GOLD);
    for (i = 0; i < 64; i++) { x = i % 2 ? 850 + r() * 640 : 220 - r() * 660; y = 1200 - i * 66; var R0 = 34 + r() * 30; w += '<circle cx="' + f1(x + 10) + '" cy="' + f1(y + 14) + '" r="' + f1(R0) + '" fill="#1c1030" opacity="0.25"/>' + ci(f1(x), f1(y), f1(R0), i % 3 ? "#2f7a5c" : "#3b8f64") + ci(f1(x - R0 * 0.25), f1(y - R0 * 0.28), f1(R0 * 0.55), i % 3 ? "#4aa273" : "#5bb57d"); }
    // ihrisko: 360 stop = 2400 jednotiek; brankove ciary -100 a -2100
    var fl = '<rect x="7" y="-2300" width="1066" height="2400" fill="#1c1030" opacity="0.3" transform="translate(16 18)"/><rect x="7" y="-2300" width="1066" height="2400" fill="#3fae57"/>';
    for (i = 0; i < 10; i++) if (i % 2) fl += '<rect x="7" y="' + (-300 - i * 200) + '" width="1066" height="200" fill="#4fc066"/>';
    fl += '<rect x="7" y="-100" width="1066" height="200" fill="' + RED + '"/><rect x="7" y="-2300" width="1066" height="200" fill="#3f73c9"/>'; for (i = 0; i < 9; i++) fl += pa("M" + (30 + i * 118) + " 96 l60 -192 h46 l-60 192 Z M" + (30 + i * 118) + " -2104 l60 -192 h46 l-60 192 Z", "#ffffff", null, 0, 'opacity="0.18"');
    for (i = 0; i <= 10; i++) fl += '<rect x="7" y="' + (-107 - i * 200) + '" width="1066" height="14" fill="#ffffff"/>'; for (i = 0; i < 100; i++) if (i % 5) fl += '<path d="M330 ' + (-100 - i * 20) + " h34 M716 " + (-100 - i * 20) + ' h34" stroke="#fff" stroke-width="6"/>';
    for (i = 1; i < 10; i++) { var nn = (i > 5 ? 10 - i : i) * 10; fl += tx(170, -100 - i * 200 + 38, 108, "#ffffff", nn) + tx(910, -100 - i * 200 + 38, 108, "#ffffff", nn); }
    fl += '<rect x="7" y="-2300" width="1066" height="2400" fill="none" stroke="#ffffff" stroke-width="16"/>';
    [[70, 1], [-2270, -1]].forEach(function (q) { fl += '<g transform="translate(540 ' + q[0] + ") scale(1 " + q[1] + ')">' + ln("M-130 -120 V0 H130 V-120 M0 0 V60", "#1c1030", 24, 'opacity="0.25" transform="translate(10 12)"') + ln("M-130 -120 V0 H130 V-120 M0 0 V60", GOLD, 22) + "</g>"; });
    var tape = '<rect x="' + (CARX - 34) + '" y="0" width="68" height="4000" fill="#ffd21f"/><rect x="' + (CARX - 34) + '" y="0" width="8" height="4000" fill="#e0a800"/>'; for (i = 0; i < 70; i++) tape += '<path d="M' + (CARX + 34) + " " + (i * 40) + " h" + (i % 5 ? -22 : -42) + '" stroke="' + INK + '" stroke-width="7"/>';
    w += '<clipPath id="ms_fc"><rect id="ms_fcr" x="-60" y="140" width="1200" height="0"/></clipPath>' + g("ms_fl", '<g clip-path="url(#ms_fc)">' + fl + "</g>", 0) + g("ms_rl", sh(rr(-20, -70, 1120, 140, 60), 26, 0.35) + pa(rr(-20, -70, 1120, 140, 60), "#4fc066", "#2f8f47", 8) + ln("M20 -30 H1060 M20 30 H1060", "#37994f", 8) + ci(1080, 0, 66, "#d8f2d4", "#2f8f47", 8) + ln("M1080 0 q24 -4 20 22 q-14 28 -44 12 q-24 -34 6 -58", "#2f8f47", 7), 0);
    // meter: pas je v skupine prilepenej k autu, orezany na start
    w += '<clipPath id="ms_tc"><rect x="400" y="-4000" width="500" height="3900"/></clipPath><g clip-path="url(#ms_tc)">' + g("ms_tp", '<g opacity="0.3" transform="translate(12 0)"><rect x="' + (CARX - 34) + '" y="0" width="68" height="4000" fill="#1c1030"/></g>' + tape, 0) + "</g>";
    w += g("ms_case", sh(rr(CARX - 92, -120, 184, 190, 40), 14, 0.35) + pa(rr(CARX - 92, -120, 184, 190, 40), RED, "#9c3422", 8) + ci(CARX, -26, 58, CREAM, "#9c3422", 7) + tx(CARX, -8, 46, INK, "FT") + pa(rr(CARX - 46, -136, 92, 28, 8), INK), 0);
    var car = g("ms_car", '<g id="ms_carw">' + carTop() + "</g>" + [0, 1, 2].map(function (q) { return '<g id="ms_tz' + q + '" opacity="0">' + tx(118 + q * 34, -30 - q * 62, 74 + q * 20, CREAM, "Z", "stroke:#2a2145;stroke-width:13px;paint-order:stroke;stroke-linejoin:round") + "</g>"; }).join(""));
    var ov = g("ms_q", g("ms_qi", tx(262, 900, 620, "#1c1030", "?", "opacity:.3").replace("<text ", '<text transform="translate(8 20)" ') + tx(262, 900, 620, CREAM, "?", "stroke:" + RED + ";stroke-width:30px;paint-order:stroke;stroke-linejoin:round")), 0) +
      g("ms_sp", '<g transform="translate(250 470) rotate(-5)">' + g("ms_spi", sh(rr(-160, -190, 320, 390, 34), 16, 0.35) + pa(rr(-160, -190, 320, 390, 34), "#ffffff", INK, 12) + tx(0, 60, 240, INK, "55") + tx(0, 158, 92, INK, "MPH")) + "</g>", 0) +
      g("ms_ld", '<g transform="translate(400 1010) rotate(-7)">' + g("ms_ldi", sh(rr(-300, -110, 600, 212, 26), 18, 0.4) + pa(rr(-300, -110, 600, 212, 26), CREAM, RED, 14) + tx(0, 48, 134, RED, "323 FEET")) + "</g>", 0);
    svgScene("T", g("ms_Tz", g("ms_Tm", w) + '<g transform="translate(' + CARX + ' 0)">' + car + "</g>") + ov);
    P("ms_Tz", 540, 0, { s: 1.75, ty: 1180 }); P("ms_Tm", 540, 0, { ty: -411 }); P("ms_tp", 540, 0, { ty: 411 }); P("ms_rl", 540, 0, { ty: 100 });
    yoyo("#ms_carw", { rotation: -5, x: -9, svgOrigin: "0 0" }, { rotation: 5, x: 9, svgOrigin: "0 0" }, 1.9);
  }
  function carTo(y0, y1, t, d, ease) { X("ms_Tm", { ty: -y0 }, t, 0); X("ms_tp", { ty: y0 + 60 }, t, 0); X("ms_Tm", { ty: -y1 }, t, d, ease || "none"); X("ms_tp", { ty: y1 + 60 }, t, d, ease || "none"); }

  // =====================================================================  C: kabina spredu
  function buildC() {
    var s = "", i, seat = function (x, w, y) { return cut(rr(x - w * 0.27, y - 170, w * 0.54, 200, 60), "#a18fd0", "#7463a8", 7) + cut("M" + (x - w / 2) + " 1400 V" + (y + 110) + " Q" + (x - w / 2) + " " + (y + 10) + " " + (x - w * 0.3) + " " + y + " H" + (x + w * 0.3) + " Q" + (x + w / 2) + " " + (y + 10) + " " + (x + w / 2) + " " + (y + 110) + " V1400 Z", "#a18fd0", "#7463a8", 7) + ln("M" + (x - w * 0.24) + " " + (y + 60) + " V1300 M" + (x + w * 0.24) + " " + (y + 60) + " V1300", "#8676bb", 7, 'stroke-dasharray="22 14"'); };
    s += sky(8, ["#4a3f8c", "#6f4b9c", "#c25f8a", "#f58f5c", "#fdbf68"], 60, 700) + cut(ridge(15, 760, 110, 230), "#573f7d", null, 0, -8);
    s += g("ms_Ct", (function () { var q = "", r = PF.rnd(4); for (i = 0; i < 24; i++) q += pine(-400 + i * 110, 900, 230 + (i % 4) * 50, i % 2 ? "#3a3566" : "#2f5a6a"); return q; })());
    var car = "";
    // karoseria za sklom
    car += cut("M-160 420 Q-120 210 120 190 Q540 130 960 190 Q1200 210 1240 420 L1300 1300 H-220 Z", TEAL, TEALD, 9) + pa("M120 214 Q540 160 960 214 Q900 196 540 186 Q180 196 120 214 Z", TEALL);
    var win = "M-40 1262 L74 356 Q92 306 150 300 Q540 256 930 300 Q988 306 1006 356 L1120 1262 Z";
    car += '<clipPath id="ms_cw"><path d="' + win + '"/></clipPath>' + pa(win, "#352b55", INK, 12) + '<g clip-path="url(#ms_cw)">';
    car += '<clipPath id="ms_crw"><path d="' + rr(230, 420, 620, 250, 50) + '"/></clipPath><g clip-path="url(#ms_crw)"><rect x="200" y="400" width="700" height="300" fill="#f58f5c"/><rect x="200" y="400" width="700" height="110" fill="#e0697a"/>' + ci(330, 560, 46, "#fff0b8") + pa("M200 600 q160 -50 330 0 t400 0 V700 H200 Z", "#573f7d") + pa("M200 636 H900 V700 H200 Z", "#4d8a63") + pa("M540 600 L380 700 H700 Z", "#5d5780") + g("ms_Crd", [0, 1, 2, 3].map(function (q) { return pa("M" + (538 - q * 1) + " " + (606 + q * q * 11) + " h" + (4 + q * 4) + " v" + (6 + q * 6) + " h" + (-4 - q * 4) + " Z", GOLD); }).join("")) + "</g>" + ln(rr(230, 420, 620, 250, 50), "#5b4c85", 14);
    car += seat(150, 330, 800) + seat(600, 430, 790);
    var dash = "M-200 1180 Q540 1110 1280 1180 V1400 H-200 Z";
    car += g("ms_gh", ln("M600 560 Q770 560 770 735 Q770 850 690 890 Q800 930 820 1230 M600 560 Q430 560 430 735 Q430 850 510 890 Q400 930 380 1230", CREAM, 15, 'stroke-dasharray="34 24"') + ln("M546 730 q14 14 28 0 M626 730 q14 14 28 0", CREAM, 9), 0) + '<g id="ms_Chw"><g id="ms_Ch"></g></g>';
    car += g("ms_bw", ln("M788 590 V890 Q788 990 690 1046 L470 1236", "#1f1838", 46) + ln("M788 590 V890 Q788 990 690 1046 L470 1236", "#5b4c85", 32) + ln("M788 590 V890 Q788 990 690 1046 L470 1236", "#7a69ad", 4, 'stroke-dasharray="14 10"'));
    car += g("ms_bh", sh("M770 560 h36 v430 h-36 Z", 8, 0.35, 12) + pa("M770 560 h36 v430 h-36 Z", "#5b4c85", "#1f1838", 6) + ln("M788 570 V980", "#7a69ad", 4, 'stroke-dasharray="14 10"') + cut(rr(736, 980, 104, 84, 14), "#d8d2e6", INK, 7) + pa(rr(758, 1056, 60, 74, 8), "#eef0f6", INK, 7) + pa(rr(774, 1078, 28, 22, 5), INK), 0) + cut(rr(758, 520, 60, 70, 16), "#2a2145", "#1f1838", 5);
    car += g("ms_puff", [[600, 640, 90], [470, 780, 70], [730, 790, 74], [540, 960, 84], [670, 980, 78], [600, 800, 100]].map(function (q) { return ci(q[0], q[1], q[2], CREAM, "#d8d2e6", 6); }).join(""), 0);
    car += sh(dash, -14, 0.3) + pa(dash, "#463a6b", "#5b4c85", 8);
    car += g("ms_Cw", '<circle cx="600" cy="1330" r="236" fill="none" stroke="#6f5fa0" stroke-width="60"/><circle cx="600" cy="1330" r="236" fill="none" stroke="#2a2145" stroke-width="46"/>' + pa("M380 1300 H820 V1350 H380 Z", "#2a2145") + '<rect x="586" y="1080" width="28" height="30" rx="6" fill="' + TEAL + '"/>' + g("ms_Cf", [[412, 1186, -34], [788, 1186, 34]].map(function (q) { var o = '<g transform="translate(' + q[0] + " " + q[1] + ") rotate(" + q[2] + ')">' + sh(rr(-56, -46, 112, 96, 44), 8, 0.3) + pa(rr(-56, -46, 112, 96, 44), SK, SKD, 6); for (var z = 0; z < 4; z++) o += pa(rr(-52 + z * 26, -40, 27, 62, 13), SK, SKD, 5); return o + "</g>"; }).join("")));
    car += pa("M170 300 L330 290 L90 1262 L-70 1262 Z M380 288 L430 286 L200 1262 L140 1262 Z", "#ffffff", null, 0, 'opacity="0.10"') + "</g>" + ln(win, TEALD, 20) + ln(win, "#0f5a5c", 6);
    car += pa(rr(470, 296, 220, 74, 30), "#2a2145", "#5b4c85", 7) + pa(rr(486, 308, 188, 48, 20), "#8fa6d6");
    // kapota
    var hood = "M-300 1258 Q540 1190 1380 1258 V2300 H-300 Z"; car += sh(hood, -14, 0.3) + pa(hood, TEAL, TEALD, 9) + pa("M190 1262 Q540 1226 890 1262 L1010 1750 H70 Z", TEALL, null, 0, 'opacity="0.55"') + ln("M190 1262 L60 1760 M890 1262 L1020 1760", TEALD, 8) + ln("M60 1240 L470 1212 M610 1212 L1020 1240", INK, 15) + ci(60, 1242, 16, INK) + ci(1020, 1242, 16, INK);
    car += pa(rr(140, 1762, 800, 150, 40), "#1f1838", TEALD, 8) + [0, 1, 2].map(function (q) { return ln("M180 " + (1796 + q * 36) + " H900", "#4d4270", 9); }).join("") + ci(10, 1770, 100, "#fff7cf", "#e9e3f3", 16) + ci(1070, 1770, 100, "#fff7cf", "#e9e3f3", 16) + ci(-10, 1750, 30, "#ffffff") + ci(1050, 1750, 30, "#ffffff");
    svgScene("C", s + g("ms_Cb", car));
    P("ms_bh", 788, 560); P("ms_Cw", 600, 1330); P("ms_gh", 600, 900); P("ms_Ch", 600, 900); P("ms_puff", 600, 830, { s: 0.3 });
    B.hc = mk("msa", "ms_Ch"); X("msa_float", { tx: 60, ty: 78, s: 0.98 }, 0, 0); X("msa_armL", { r: 2 }, 0, 0); X("msa_armR", { r: -2 }, 0, 0); face(B.hc, 0, "eyesN", "mWob", 0.6, 8, -8, 4);
    yoyo("#ms_Cb", { y: 0 }, { y: 9 }, 0.6); loopTo("#ms_Ct", { x: 0 }, { x: -220 }, 0.9);
  }

  // =====================================================================  H: hlava s okienkom
  var BR = "M440 718 C 424 690 440 652 476 648 C 488 628 520 624 540 636 C 560 622 596 626 606 646 C 640 648 656 680 644 706 C 660 730 640 760 612 758 C 596 776 560 778 540 766 C 520 778 486 776 470 760 C 444 762 428 740 440 718 Z";
  function buildH() {
    var s = '<rect id="ms_Hbg" x="-300" y="-300" width="1700" height="2600" fill="#5a49b0"/>', i, d = "", r = PF.rnd(3);
    for (i = 0; i < 14; i++) { var a = i * Math.PI / 7, b = a + Math.PI / 14; d += "M540 860 L" + f1(540 + 1900 * Math.cos(a)) + " " + f1(860 + 1900 * Math.sin(a)) + " L" + f1(540 + 1900 * Math.cos(b)) + " " + f1(860 + 1900 * Math.sin(b)) + " Z "; }
    s += g("ms_ray", pa(d, "#6d5bc6")); for (i = 0; i < 16; i++) { var x = r() * 1080, y = 80 + r() * 1500, k = 0.5 + r() * 0.8; s += '<path transform="translate(' + f1(x) + " " + f1(y) + ") scale(" + f1(k) + ')" d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="#ffd98a" opacity="0.75"/>'; }
    s += '<ellipse cx="540" cy="1360" rx="420" ry="60" fill="#1c1030" opacity="0"/><g id="ms_Hh"></g>';
    // filmovy pas s chybajucim obrazkom
    var fs = "", fr = function (x, k) { var y0 = 1246; var o = '<g transform="translate(' + x + ' 0)"><clipPath id="ms_f' + k + '"><path d="' + rr(0, y0, 330, 230, 14) + '"/></clipPath><g clip-path="url(#ms_f' + k + ')"><rect y="' + y0 + '" width="330" height="230" fill="#e0697a"/><rect y="' + (y0 + 70) + '" width="330" height="60" fill="#fdbf68"/>' + ci(90 + k * 26, y0 + 104, 30, "#fff0b8") + '<rect y="' + (y0 + 122) + '" width="330" height="120" fill="#4d8a63"/>' + pa("M160 " + (y0 + 122) + " L-10 " + (y0 + 240) + " H340 L176 " + (y0 + 122) + " Z", "#5d5780") + pa("M165 " + (y0 + 130) + " h6 l10 30 h-22 Z M156 " + (y0 + 172) + " h26 l14 60 h-52 Z", GOLD) + pine(40, y0 + 150, 90, "#2f5a5a") + pine(290, y0 + 152, 110, "#2f5a5a") + "</g></g>"; return o; };
    fs += sh("M-900 1190 H2300 V1530 H-900 Z", 18, 0.4) + pa("M-900 1190 H2300 V1530 H-900 Z", "#1f1838"); for (i = 0; i < 40; i++) fs += pa(rr(-880 + i * 80, 1204, 44, 28, 7), "#cfc6e6") + pa(rr(-880 + i * 80, 1488, 44, 28, 7), "#cfc6e6");
    for (i = -3; i <= 3; i++) if (i) fs += fr(375 + i * 356, i + 3);
    fs += pa(rr(375, 1246, 330, 230, 14), "#6d5bc6") + ln(rr(383, 1254, 314, 214, 12), CREAM, 8, 'stroke-dasharray="26 18"') + g("ms_fq", tx(540, 1428, 190, GOLD, "?", "stroke:" + INK + ";stroke-width:12px;paint-order:stroke;stroke-linejoin:round"));
    s += g("ms_fs", '<g transform="rotate(-2 540 1360)">' + fs + "</g>", 0);
    svgScene("H", s); loopTo("#ms_ray", { rotation: 0, svgOrigin: "540 860" }, { rotation: 51.4286, svgOrigin: "540 860" }, 8);
    B.hh = mk("msb", "ms_Hh"); X("msb_float", { ty: 490, s: 2.05 }, 0, 0); face(B.hh, 0, "eyesN", "mSmile", 0.15, 0, 0, 0);
    var arch = "M424 768 V716 Q424 634 540 630 Q656 634 656 716 V768 Q540 752 424 768 Z", bulb = "M612 632 V652", h = "";
    h += pa(arch, "#4a3a22") + '<clipPath id="ms_ac"><path d="' + arch + '"/></clipPath><g clip-path="url(#ms_ac)">' + '<rect id="ms_rm" x="400" y="600" width="280" height="190" fill="#ffd76a"/>' + '<path id="ms_gl" d="M622 664 L380 800 H700 V600 Z" fill="#fff3b8" opacity="0.7"/>' +
      '<g transform="translate(89 140) scale(0.8)">' + sh(BR, 7, 0.3) + pa(BR, "#f58ba6", "#b8506e", 6) + '<g fill="none" stroke="#d9647f" stroke-width="6" stroke-linecap="round"><path d="M466 690 q20 -24 44 -6 q18 14 40 -6"/><path d="M540 642 q-6 22 6 34"/><path d="M598 672 q16 10 22 28"/></g>' +
      g("ms_bo", ci(512, 722, 17, "#fff", INK, 4) + ci(572, 722, 17, "#fff", INK, 4) + ci(515, 724, 8, INK) + ci(575, 724, 8, INK) + ln("M526 748 q16 12 32 0", INK, 5)) + g("ms_bc", ln("M494 722 q18 14 36 0 M554 722 q18 14 36 0", INK, 6) + '<ellipse cx="542" cy="750" rx="8" ry="6" fill="' + INK + '"/>', 0) + "</g>" +
      ln("M634 640 V688", INK, 5) + g("ms_bu", '<circle cx="634" cy="708" r="32" fill="#fff7cf" opacity="0.6"/>') + '<circle id="ms_bb" cx="634" cy="708" r="14" fill="#fffbe0" stroke="' + INK + '" stroke-width="4"/>' + pa(rr(626, 686, 16, 11, 3), "#8c86a4", INK, 3) + "</g>" + ln(arch, "#1f1512", 7);
    h += '<g id="ms_fp"><g id="ms_fpf">' + pa(arch, "#2a1d18", "#1f1512", 5) + pa("M424 768 V738 Q540 716 656 738 V768 Q540 752 424 768 Z", SK, SKD, 4) + ln("M452 680 q30 -30 80 -32", "#ffffff", 8, 'opacity="0.22"') + '</g><g id="ms_fpb" opacity="0">' + pa(arch, CREAM, "#c9bfae", 6) + ln("M450 700 H630 M450 722 H630", "#e6dcc8", 5) + "</g></g>";
    document.getElementById("msb_head").insertAdjacentHTML("beforeend", h);
    document.getElementById("msb_head").insertAdjacentHTML("beforeend", g("ms_zz", ["Z", "Z", "Z"].map(function (z, q) { return '<g id="ms_z' + q + '" opacity="0">' + tx(676 + q * 26, 690 - q * 34, 44 + q * 14, CREAM, "Z", "stroke:#2a2145;stroke-width:9px;paint-order:stroke;stroke-linejoin:round") + "</g>"; }).join("")));
  }

  // =====================================================================  R: okno a radio
  function buildR() {
    var s = "", i, w0 = rr(110, 170, 860, 590, 90), door = "M-300 -900 H1400 V2400 H-300 Z M200 170 Q110 170 110 260 V760 H970 V260 Q970 170 880 170 Z";
    var up = '<rect x="-300" y="-300" width="1700" height="2600" fill="#352b55"/><rect x="60" y="120" width="960" height="700" fill="#4a3f72"/>' + pa("M620 170 H970 V500 Q800 520 640 440 Z", "#f58f5c") + pa("M640 350 H970 V500 Q800 520 640 440 Z", "#e0697a") + cut(rr(330, 300, 420, 560, 90), "#a18fd0", "#7463a8", 7) + '<g id="ms_Rh"></g>';
    up += '<clipPath id="ms_rwc"><path d="' + w0 + '"/></clipPath><g clip-path="url(#ms_rwc)">' + g("ms_rgl", '<rect x="100" y="160" width="880" height="620" fill="#bfe3f5" opacity="0.42"/>' + pa("M250 780 L520 160 H620 L350 780 Z M400 780 L670 160 H700 L430 780 Z", "#ffffff", null, 0, 'opacity="0.35"') + '<rect x="100" y="160" width="880" height="16" fill="#eafaff"/>') + "</g>";
    up += '<path d="M200 170 Q110 170 110 260 V760 H970 V260 Q970 170 880 170 Z" fill="none" stroke="#1c1030" stroke-width="40" opacity="0.22" transform="translate(0 14)"/><path fill-rule="evenodd" d="' + door + '" fill="' + TEAL + '"/>' + ln("M200 170 Q110 170 110 260 V760 H970 V260 Q970 170 880 170 Z", "#0f5a5c", 20) + ln("M200 146 Q86 146 86 260 V786 H994 V260 Q994 146 880 146 Z", TEALL, 9) + pa("M-300 800 H1400 V826 H-300 Z", TEALD) + pa(rr(640, 880, 250, 60, 30), "#0f5a5c") + pa(rr(652, 872, 230, 44, 22), TEALL) + ln("M-300 1010 H1400", TEALD, 8) + ln("M60 1400 Q540 1340 1020 1400", TEALD, 8) + sh("M-300 1090 H1400 V1240 H-300 Z", 8, 0.2) + pa("M-300 1090 H1400 V1142 H-300 Z", CREAM) + pa("M-300 1142 H1400 V1192 H-300 Z", "#ffb13d") + pa("M-300 1192 H1400 V1240 H-300 Z", "#ef6f4f") + ln("M-300 30 H1400", TEALD, 8) + ln("M-300 60 Q540 20 1400 60", TEALL, 9);
    up += g("ms_wi", [[-80, 300, 1], [-200, 460, 0.8], [40, 610, 1.1], [-320, 220, 0.7], [-420, 560, 0.9]].map(function (q) { return '<g transform="translate(' + q[0] + " " + q[1] + ") scale(" + q[2] + ')">' + ln("M0 0 H330 q70 0 70 -52 q0 -44 -44 -42 q-36 4 -30 36", "#ffffff", 17) + ln("M60 44 H250", "#ffffff", 12) + "</g>"; }).join("") + [[-260, 380], [-30, 520], [-460, 300]].map(function (q) { return pa("M" + q[0] + " " + q[1] + " q40 -50 90 -10 q-40 50 -90 10 Z", "#ffb13d", "#c9782a", 5); }).join(""));
    s += g("ms_Ru", up);
    var ra = "", pn = "M-300 960 L1400 910 V2500 H-300 Z"; ra += sh(pn, -20, 0.4) + pa(pn, "#e0697a") + pa("M-300 1010 L1400 960 V984 L-300 1034 Z", "#f58f7c");
    ra += '<g transform="rotate(-1.7 540 1270)">' + sh(rr(90, 1050, 900, 430, 50), 20, 0.4) + pa(rr(90, 1050, 900, 430, 50), CREAM, "#c9bfae", 9) + pa(rr(300, 1096, 480, 210, 26), "#231b3c", "#5b4c85", 9);
    for (i = 0; i < 10; i++) ra += '<rect id="ms_eq' + i + '" x="' + (326 + i * 43.5) + '" y="1126" width="30" height="156" rx="6" fill="' + ["#ff7a5c", "#ffb13d", GOLD, "#7fd98a", TEALL][i % 5] + '"/>';
    ra += [[190, 1200], [888, 1200]].map(function (q, k) { var o = ""; for (var z = 0; z < 9; z++) { var an = (150 + z * 30) * Math.PI / 180; o += ln("M" + f1(q[0] + 80 * Math.cos(an)) + " " + f1(q[1] + 80 * Math.sin(an)) + " L" + f1(q[0] + 92 * Math.cos(an)) + " " + f1(q[1] + 92 * Math.sin(an)), INK, 6); } return o + ci(q[0], q[1] + 8, 66, "#1c1030").replace("/>", ' opacity="0.3"/>') + ci(q[0], q[1], 64, "#5b4c85", "#2a2145", 8) + g("ms_kn" + k, ln("M" + q[0] + " " + (q[1] - 16) + " V" + (q[1] - 48), GOLD, 11)); }).join("") + [0, 1, 2, 3, 4].map(function (q) { return sh(rr(300 + q * 98, 1346, 86, 76, 16), 8, 0.3) + pa(rr(300 + q * 98, 1346, 86, 76, 16), [RED, "#ffb13d", TEAL, "#8f7cc6", "#5a93c9"][q], INK, 5); }).join("") + "</g>";
    ra += [0, 1, 2, 3].map(function (q) { return g("ms_nt" + q, '<g transform="translate(' + [210, 470, 700, 900][q] + ' 1040)">' + (q % 2 ? sh("M-30 60 V-60 L50 -80 V40 M0 0", 0, 0) + ln("M-26 40 V-60 L50 -80 V20", INK, 13) + '<ellipse cx="-44" cy="44" rx="26" ry="19" fill="' + INK + '"/><ellipse cx="32" cy="24" rx="26" ry="19" fill="' + INK + '"/>' : ln("M20 40 V-70 q40 14 40 54", INK, 13) + '<ellipse cx="0" cy="44" rx="27" ry="20" fill="' + INK + '"/>') + "</g>", 0); }).join("");
    s += g("ms_Rd", ra);
    var xx = function (id, x, y) { var a = "M-250 -190 L-186 -254 L254 186 L190 250 Z", b = "M250 -194 L188 -256 L-254 190 L-188 254 Z"; return g(id, '<g transform="translate(' + x + " " + y + ')">' + g(id + "i", sh(a, 18, 0.4) + sh(b, 18, 0.4) + pa(a, RED, CREAM, 12) + pa(b, "#e2574a", CREAM, 12)) + "</g>", 0); };
    s += xx("ms_x1", 540, 480) + xx("ms_x2", 540, 1250);
    svgScene("R", s); P("ms_Ru", 540, 960, { ty: 330 }); P("ms_Rd", 540, 960, { ty: 1150 }); P("ms_rgl", 540, 160); P("ms_x1", 540, 960, { ty: 330 });
    B.hr = mk("msc", "ms_Rh"); X("msc_float", { ty: -190, s: 1.1 }, 0, 0); face(B.hr, 0, "eyesN", "mWob", 0.62, 8, -8, 4);
    loopTo("#ms_wi", { x: 0 }, { x: 1700 }, 1.25);
    for (i = 0; i < 10; i++) yoyo("#ms_eq" + i, { scaleY: 0.25 + 0.1 * (i % 3), svgOrigin: "540 1282" }, { scaleY: 0.65 + 0.35 * Math.abs(Math.sin(i * 1.9)), svgOrigin: "540 1282" }, 0.3 + 0.06 * ((i * 7) % 5));
  }

  // =====================================================================  S: odstavne miesto
  function buildS() {
    var s = sky(19, ["#2c3a86", "#3f4a9c", "#6a5bb0", "#a96aa8", "#ef8f86"], 200, 900), i, r = PF.rnd(21);
    for (i = 0; i < 3; i++) { var sg = ""; for (var q = 0; q < 11; q++) { var kx = f1(r() * 1080), ky = f1(40 + r() * 560), kk = f1(0.25 + r() * 0.4); sg += '<path transform="translate(' + kx + " " + ky + ") scale(" + kk + ')" d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="#fff3cf"/>'; } s += g("ms_st" + i, sg); }
    s += g("ms_Scl", cloud(300, 420, 0.75, "#7f6cc4", "#9d8ad6"));
    s += '<circle cx="850" cy="560" r="150" fill="#fff3cf" opacity="0.16"/>' + ci(850, 560, 96, "#fff3cf", "#ffe19a", 7) + ci(820, 530, 16, "#f0dca6") + ci(880, 590, 22, "#f0dca6") + ci(868, 520, 10, "#f0dca6");
    s += cut(ridge(23, 900, 150, 300), "#4a4a94", null, 0, -9) + cut(ridge(27, 990, 90, 220), "#36407a", null, 0, -9); for (i = 0; i < 13; i++) s += '<g class="ms_sp' + (i % 2) + '">' + pine(-90 + i * 104, 1130 + (i % 3) * 18, 330 + (i * 37 % 5) * 46, i % 2 ? "#1f6a66" : "#2a7d70", i % 2 ? "#2f8a7c" : "#3f9c85") + "</g>";
    s += pa("M-300 1090 Q540 1050 1380 1090 V2400 H-300 Z", "#58a86f") + pa("M-300 1230 Q540 1180 1380 1230 V2400 H-300 Z", "#6a6394") + ln("M-300 1244 Q540 1194 1380 1244", "#8f88b6", 12) + pa("M-300 1500 H1380 V2400 H-300 Z", "#5d5780") + pa("M-300 1492 H1380 V1508 H-300 Z", "#efe8f4") + [0, 1, 2, 3, 4].map(function (q) { return pa(rr(-60 + q * 270, 1740, 160, 26, 10), GOLD); }).join("");
    // znacka P
    s += '<g transform="translate(34 0)">' + pa(rr(150, 860, 26, 420, 8), "#d8d2e6", "#8c86a4", 5) + '<g transform="rotate(-3 163 760)">' + cut(rr(33, 620, 260, 280, 34), "#3f73c9", "#ffffff", 14) + tx(163, 846, 240, "#ffffff", "P") + "</g></g>";
    var WF = "M338 1075 L396 822 L636 818 L636 1075 Z", WR = "M672 1075 L672 818 L866 822 L934 1075 Z", cab = "M338 1075 L396 816 L866 816 L934 1075 L940 1330 L332 1330 Z";
    var wheel = function (id, x) { return sh(rr(x - 86, 1259, 172, 172, 86), 8, 0.35) + ci(x, 1345, 86, "#231b3c", "#120a24", 6) + g(id, ci(x, 1345, 44, "#d8d2e6", "#8c86a4", 6) + ln("M" + x + " 1310 V1380 M" + (x - 35) + " 1345 H" + (x + 35), "#8c86a4", 8)); };
    var car = '<ellipse cx="550" cy="1428" rx="520" ry="30" fill="#1c1030" opacity="0.35"/><clipPath id="ms_sc"><path d="' + cab + '"/></clipPath>' + '<path d="' + cab + '" fill="#352b55"/><g clip-path="url(#ms_sc)">' + pa("M396 816 H866 L934 1000 H338 Z", "#4a3f72") + pa("M640 806 h30 v272 h-30 Z", TEAL, TEALD, 5) + g("ms_seat", cut(rr(452, 860, 180, 400, 60), "#a18fd0", "#7463a8", 7)) + '<g id="ms_Sh"></g></g>';
    car += ln("M330 1078 L392 812 Q396 798 418 798 L846 798 Q868 800 876 816 L942 1078", TEALD, 42) + ln("M330 1078 L392 812 Q396 798 418 798 L846 798 Q868 800 876 816 L942 1078", TEAL, 30) ;
    car += pa(WF, "#cfe7f5", null, 0, 'opacity="0.16"') + pa(WR, "#cfe7f5", null, 0, 'opacity="0.2"') + pa("M430 1060 L520 830 H560 L470 1060 Z M740 1060 L800 830 H826 L766 1060 Z", "#ffffff", null, 0, 'opacity="0.22"');
    var body = "M72 1124 Q72 1070 142 1062 L332 1058 L332 1075 L942 1075 L942 1060 L994 1064 Q1032 1070 1032 1122 L1032 1298 Q1032 1338 982 1338 L122 1338 Q72 1338 72 1288 Z";
    car += sh(body, 14, 0.35) + pa(body, TEAL, TEALD, 8) + pa("M90 1104 Q100 1080 150 1076 L330 1072 V1090 H942 V1076 L990 1080 Q1010 1086 1014 1110 Z", TEALL, null, 0, 'opacity="0.8"') + ln("M84 1222 H1022", TEALD, 6) + ln("M654 1082 V1330 M338 1082 Q330 1200 352 1330 M942 1082 V1180", TEALD, 6) + pa(rr(556, 1116, 70, 18, 9), "#0f5a5c") + pa(rr(866, 1116, 62, 18, 9), "#0f5a5c") + pa(rr(72, 1120, 40, 60, 14), "#fff7cf", "#e0c97a", 5) + pa(rr(1000, 1120, 32, 52, 10), "#ff5a4a", "#a93527", 5) + pa(rr(56, 1290, 110, 40, 14), "#d8d2e6", "#8c86a4", 5) + pa(rr(940, 1290, 110, 40, 14), "#d8d2e6", "#8c86a4", 5) + wheel("ms_w1", 240) + wheel("ms_w2", 860) + g("ms_hz", [92, 1016].map(function (q) { return '<circle cx="' + q + '" cy="1200" r="120" fill="url(#ms_hal)"/>' + ci(q, 1200, 17, "#ffb13d", "#fff3cf", 5); }).join(""), 0);
    s += g("ms_Sc", g("ms_Scb", car) + g("ms_Zs", [0, 1, 2].map(function (q) { return '<g id="ms_sz' + q + '" opacity="0">' + tx(850 + q * 62, 790 - q * 72, 84 + q * 26, CREAM, "Z", "stroke:#2a2145;stroke-width:16px;paint-order:stroke;stroke-linejoin:round") + "</g>"; }).join("")));
    s += g("ms_pass", '<g transform="translate(0 1800)">' + pa("M-250 -30 L-900 -120 V90 L-250 20 Z", "#fff2b0", null, 0, 'opacity="0.22"') + '<ellipse cx="20" cy="62" rx="300" ry="20" fill="#1c1030" opacity="0.4"/>' + pa("M-110 -60 L-60 -150 H110 L170 -60 Z", "#3a335c", "#a93527", 8) + ln("M30 -150 V-60", "#e2533f", 16) + cut("M-250 -20 Q-240 -62 -120 -66 H190 Q270 -60 272 -10 V40 H-250 Z", "#e2533f", "#a93527", 7) + ci(-140, 42, 48, "#231b3c", "#120a24", 6) + ci(-140, 42, 22, "#d8d2e6") + ci(160, 42, 48, "#231b3c", "#120a24", 6) + ci(160, 42, 22, "#d8d2e6") + pa(rr(-254, -26, 26, 34, 8), "#fff7cf") + "</g>", 0) + pa("M-300 1960 Q100 1840 300 1930 T1400 1880 V2500 H-300 Z", "#2a7d70");
    svgScene("S", s); P("ms_Sc", 540, 1300, { tx: 1250 }); P("ms_Scb", 540, 1345); P("ms_seat", 540, 1250); P("ms_w1", 240, 1345); P("ms_w2", 860, 1345); P("ms_Sh", 540, 1240);
    B.hs = mk("msd", "ms_Sh"); X("msd_float", { ty: 62, s: 0.62 }, 0, 0);
    for (i = 0; i < 3; i++) yoyo("#ms_st" + i, { opacity: 1 }, { opacity: 0.25 }, 0.9 + i * 0.35); yoyo("#ms_Scl", { x: -40 }, { x: 60 }, 6); yoyo(".ms_sp0", { rotation: -1.2, transformOrigin: "50% 100%" }, { rotation: 1.2, transformOrigin: "50% 100%" }, 2.6); yoyo(".ms_sp1", { rotation: 1.2, transformOrigin: "50% 100%" }, { rotation: -1.2, transformOrigin: "50% 100%" }, 2.1); face(B.hs, 0, "eyesN", "mWob", 0.5, 8, -8, 4);
  }

  function build() {
    if (B) return B; B = {};
    ["#layB", "#layM", "#layF"].forEach(function (s) { document.querySelector(s).style.opacity = 0; });
    buildP(); buildT(); buildC(); buildH(); buildR(); buildS(); return B;
  }
  function zzz(ids, t, t1, per) { ids.forEach(function (id, i) { var t0 = t + i * per, n = Math.max(0, Math.floor((t1 - t0 - 0.05) / (per * 3)) - 0); for (var k = 0; k <= n; k++) { var a = t0 + k * per * 3, d = Math.min(per * 2.4, t1 - a); if (d < 0.25) break; O(id, 0, 1, a, 0.1); tl.fromTo(id, { y: 26, scale: 0.6, transformOrigin: "50% 50%" }, { y: -34, scale: 1.05, duration: d, ease: "sine.out", immediateRender: false }, a); O(id, 1, 0, a + d - 0.12, 0.1); } }); }
  function yo2(sel, t) { tl.fromTo(sel, { rotation: 0, svgOrigin: "0 0" }, { rotation: 4, svgOrigin: "0 0", duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t); }
  function num(i, t, te, k) { k = k || 1; S("#ms_n" + i, { opacity: 1 }, t); tl.fromTo("#ms_ni" + i, { scale: 2.1 * k, rotation: i % 2 ? -14 : 14, svgOrigin: "540 500" }, { scale: k, rotation: i % 2 ? -4 : 4, svgOrigin: "540 500", duration: 0.18, ease: "power3.in", immediateRender: false }, t); S("#ms_n" + i, { opacity: 0 }, te); }
  function slam(id, t) { S("#" + id, { opacity: 1 }, t); tl.fromTo("#" + id + "i", { scale: 2.6, rotation: -25, svgOrigin: "0 0" }, { scale: 1, rotation: 0, svgOrigin: "0 0", duration: 0.15, ease: "power3.in", immediateRender: false }, t); PF.punch(t + 0.14, 1.03); shake(t + 0.14, 0.22, 9); }

  var A = {
    // ---- hak
    open: function () { },
    lids: function (t) { lids("slit", t, 0.45, "power2.in"); O("#ms_dk", 0.12, 0.3, t, 0.45); X("ms_tk", { s: 1.18 }, t, 2.3, "power1.in"); },
    drift: function (t, t1) { lids("peek", t - 0.14, 0.35, "sine.out"); drive({ m: 1.02, tx: 50, r: 9, w: -18 }, t, 1.45, "sine.inOut"); lids("half", t + 0.45, 0.4, "sine.out"); lids("slit", t + 1.1, 0.55, "sine.in"); },
    jerk: function (t) {
      lids("open", t - 0.02, 0.12, "power3.out"); O("#ms_dk", 0.3, 0, t, 0.1); PF.punch(t, 1.05); shake(t + 0.02, 0.4, 16);
      drive({ m: -0.2, tx: -40, r: -5, w: 30 }, t + 0.02, 0.16, "power3.out"); drive({ m: 0, tx: 0, r: 0, w: 0 }, t + 0.18, 0.3, "sine.inOut"); X("ms_tk", { s: 9 }, t + 0.04, 0.4, "power2.in"); S("#ms_tk", { opacity: 0 }, t + 0.45);
    },
    // ---- zhora
    top: function (t) { go(t - 0.02, "T", "iris", 540, 1000); carTo(411, 411 - 538 * (PF.seg("b2")[0] - t), t, PF.seg("b2")[0] - t); zzz(["#ms_tz0", "#ms_tz1", "#ms_tz2"], t + 0.15, PF.seg("b2")[0] - 0.03, 0.26); },
    // ---- ratanie
    shut: function (t) { go(t - 0.02, "P", "cut"); lids("half", t - 0.02, 0); O("#ms_dk", 0, 0.3, t, 0.2); S("#ms_sg", { opacity: 1 }, t); lids("slit", t, 0.35, "power2.in"); X("ms_sg", { s: 0.16 }, t, 0); drive({ m: -0.1, tx: 0, r: -1, w: 3 }, t, 0.7); },
    s1: function (t) { step(1, t, PF.at("b2", "two"), 0.27, { m: -0.28, tx: -10, r: -3, w: 6 }); }, s2: function (t) { step(2, t, PF.at("b2", "three"), 0.46, { m: -0.5, tx: -20, r: -5, w: 10 }); },
    s3: function (t) { step(3, t, PF.at("b2", "four"), 0.82, { m: -0.74, tx: -30, r: -7, w: 13 }); }, s4: function (t, t1) { step(4, t, t1 + 0.05, 0.98, { m: -0.98, tx: -30, r: -9, w: 16 }, 0.62, 0.3); var tz = t + 0.3; X("ms_sg", { s: 5.4 }, tz, t1 - 0.03 - tz, "power2.in"); drive({ m: -1.17, tx: -20, r: -3, w: 24 }, t + 0.82, Math.max(0.1, t1 - 0.04 - t - 0.82), "power2.in"); O("#ms_dk", 0.3, 0, t1 - 0.3, 0.25); shake(t1 - 0.16, 0.16, 12); },
    // ---- ihrisko
    top2: function (t) { S("#ms_q", { opacity: 0 }, t - 0.03); go(t - 0.02, "T", "cut"); var te = PF.at("b3", "football") + 0.1; zzz(["#ms_tz0", "#ms_tz1", "#ms_tz2"], t + 0.1, PF.at("b3", "hour"), 0.26); carTo(-690, -2253, t, te - t); X("ms_Tm", { ty: 2262 }, te, 0.75, "sine.out"); X("ms_tp", { ty: -2202 }, te, 0.75, "sine.out"); X("ms_Tz", { s: 1.45, ty: 1080 }, t - 0.02, 0); PF.punch(t, 1.04); },
    // ---- nikto
    cabin: function (t) { go(t - 0.05, "C", "iris", 600, 760); X("ms_Cw", { r: -8 }, t, 0); X("ms_Cw", { r: 6 }, t, 0.45, "sine.inOut"); B.hc.eyes("eyesCl", t - 0.06); X("msa_head", { r: 7 }, t + 0.1, 0.35); },
    empty: function (t, t1) {
      S("#ms_puff", { opacity: 1 }, t); X("ms_puff", { s: 1.15 }, t, 0.12, "power2.out"); O("#ms_puff", 1, 0, t + 0.12, 0.22); X("ms_puff", { s: 1.6 }, t + 0.12, 0.22); X("ms_puff", { s: 0.3 }, t + 0.4, 0);
      S("#ms_Ch,#ms_bw,#ms_Cf", { opacity: 0 }, t + 0.09); S("#ms_gh,#ms_bh", { opacity: 1 }, t + 0.09); PF.punch(t + 0.05, 1.04);
      X("ms_bh", { r: 17 }, t + 0.09, 0); X("ms_bh", { r: -13 }, t + 0.1, 0.4, "sine.inOut"); X("ms_bh", { r: 8 }, t + 0.5, 0.4, "sine.inOut"); X("ms_bh", { r: -4 }, t + 0.9, 0.4, "sine.inOut"); X("ms_Cw", { r: -34 }, t + 0.1, 0.6, "sine.inOut"); X("ms_Cw", { r: 12 }, t + 0.7, 0.6, "sine.inOut");
      tl.fromTo("#ms_gh", { opacity: 1 }, { opacity: 0.35, duration: 0.24, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, t + 0.3);
    },
    // ---- hlava
    head: function (t) { go(t - 0.1, "H", "up"); X("msb_float", { s: 1.85 }, t - 0.1, 0); X("msb_float", { s: 2.05 }, t, 0.6, "power2.out"); },
    flap: function (t) {
      tl.fromTo("#ms_fp", { scaleX: 1, svgOrigin: "424 700" }, { scaleX: 0, svgOrigin: "424 700", duration: 0.12, ease: "power1.in", immediateRender: false }, t); S("#ms_fpf", { opacity: 0 }, t + 0.12); S("#ms_fpb", { opacity: 1 }, t + 0.12);
      tl.fromTo("#ms_fp", { scaleX: 0, svgOrigin: "424 700" }, { scaleX: -0.62, svgOrigin: "424 700", duration: 0.24, ease: "back.out(2)", immediateRender: false }, t + 0.12); B.hh.look(0, -12, t + 0.05, 0.15); B.hh.arm("L", 62, t + 0.02, 0.25, "back.out(1.6)"); B.hh.arm("R", -30, t + 0.02, 0.25); PF.punch(t + 0.12, 1.02);
    },
    off: function (t) {
      t += 0.1; PF.F("#ms_rm", "#ffd76a", "#2c2350", t, 0.05); PF.F("#ms_bb", "#fffbe0", "#6d6488", t, 0.05); S("#ms_gl,#ms_bu", { opacity: 0 }, t); S("#ms_bo", { opacity: 0 }, t + 0.1); S("#ms_bc", { opacity: 1 }, t + 0.1);
      B.hh.arm("L", 6, t + 0.12, 0.35, "bounce.out"); B.hh.arm("R", -6, t + 0.12, 0.35, "bounce.out"); B.hh.look(0, 0, t, 0.1); B.hh.eyes("eyesCl", t + 0.1); B.hh.mouth("mO", t + 0.2); X("msb_head", { r: 9 }, t + 0.15, 0.6, "sine.inOut"); X("msb_float", { ty: 520 }, t + 0.15, 0.6, "sine.inOut"); PF.F("#ms_Hbg", "#5a49b0", "#3a3080", t, 0.12); O("#ms_ray", 1, 0.35, t, 0.12);
      zzz(["#ms_z0", "#ms_z1", "#ms_z2"], t + 0.2, PF.at("b5", "people") - 0.02, 0.17);
    },
    on: function (t) {
      PF.F("#ms_rm", "#2c2350", "#ffd76a", t, 0.05); PF.F("#ms_bb", "#6d6488", "#fffbe0", t, 0.05); S("#ms_gl", { opacity: 0.7 }, t); S("#ms_bu", { opacity: 1 }, t); S("#ms_bc", { opacity: 0 }, t); S("#ms_bo", { opacity: 1 }, t); PF.F("#ms_Hbg", "#3a3080", "#5a49b0", t, 0.1); O("#ms_ray", 0.35, 1, t, 0.1);
      B.hh.eyes("eyesN", t); B.hh.arm("L", 58, t, 0.22, "back.out(2)"); B.hh.arm("R", -58, t, 0.22, "back.out(2)"); B.hh.arm("L", 24, t + 0.5, 0.3); B.hh.arm("R", -24, t + 0.5, 0.3); B.hh.mouth("mSmile", t); X("msb_head", { r: -3 }, t, 0.12, "power2.out"); X("msb_head", { r: 0 }, t + 0.14, 0.2); X("msb_float", { ty: 440 }, t, 0.3, "back.out(1.6)"); B.hh.look(-12, 0, t + 0.25, 0.15); B.hh.look(12, 0, t + 0.55, 0.2);
    },
    gap: function (t) { S("#ms_fs", { opacity: 1 }, t - 0.12); tl.fromTo("#ms_fs", { x: 1500 }, { x: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, t - 0.12); B.hh.look(0, 14, t + 0.1, 0.15); B.hh.brows(-12, 12, -8, t + 0.15, 0.15); B.hh.mouth("mO", t + 0.2);
      tl.fromTo("#ms_fq", { scale: 0.4, svgOrigin: "540 1360" }, { scale: 1.12, svgOrigin: "540 1360", duration: 0.25, ease: "back.out(3)", immediateRender: false }, t + 0.3); tl.fromTo("#ms_fq", { rotation: -9, svgOrigin: "540 1360" }, { rotation: 9, svgOrigin: "540 1360", duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 2, immediateRender: false }, t + 0.3); PF.punch(t + 0.36, 1.025); },
    // ---- okno, radio
    window: function (t) { go(t - 0.05, "R", "iris", 540, 800); X("ms_rgl", { ty: 640 }, t + 0.25, 0.75, "sine.inOut"); O("#ms_wi", 0, 1, t + 0.3, 0.2); S("#ms_wi", { opacity: 0 }, t - 0.05); X("msc_head", { r: 5 }, t + 0.5, 0.5, "sine.inOut"); X("msc_head", { r: 11 }, t + 1.05, 0.5, "sine.inOut"); B.hr.lids(0.35, t + 0.85, 0.3); B.hr.eyes("eyesCl", t + 1.2); X("msc_float", { tx: 14 }, t + 0.4, 0.8); },
    x1: function (t) { slam("ms_x1", t); B.hr.eyes("eyesCl", t + 0.05); X("msc_head", { r: 16 }, t + 0.25, 0.4, "sine.inOut"); },
    radio: function (t) { X("ms_Ru", { ty: 0 }, t - 0.1, 0.32, "power3.out"); X("ms_x1", { ty: 0 }, t - 0.1, 0.32, "power3.out"); X("ms_Rd", { ty: 0 }, t - 0.1, 0.34, "back.out(1.2)");
      [0, 1, 2, 3].forEach(function (i) { var a = t + 0.15 + i * 0.13; O("#ms_nt" + i, 0, 1, a, 0.06); tl.fromTo("#ms_nt" + i, { y: 60, rotation: -12, transformOrigin: "50% 50%" }, { y: -190, rotation: 14, duration: 0.75, ease: "sine.out", immediateRender: false }, a); O("#ms_nt" + i, 1, 0, a + 0.6, 0.15); }); tl.fromTo("#ms_kn1", { rotation: -60, svgOrigin: "888 1200" }, { rotation: 110, svgOrigin: "888 1200", duration: 0.5, ease: "sine.inOut", immediateRender: false }, t + 0.1); },
    x2: function (t) { slam("ms_x2", t); },
    // ---- zivanie
    tired: function (t) { S("#ms_Ch,#ms_bw,#ms_Cf", { opacity: 1 }, t - 0.06); S("#ms_gh,#ms_bh", { opacity: 0 }, t - 0.06); face(B.hc, t - 0.06, "eyesN", "mWob", 0.55, 8, -8, 4, 0.01); X("msa_head", { r: 0 }, t - 0.06, 0); X("ms_Cw", { r: 0 }, t - 0.06, 0); go(t - 0.05, "C", "iris", 600, 760); },
    yawn: function (t, t1) {
      var y = "ms_yw"; if (!document.getElementById(y)) { document.getElementById("msa_head").insertAdjacentHTML("beforeend", '<g id="ms_yw" opacity="0">' + ln("M498 868 h1", SK, 2) + '<ellipse cx="540" cy="908" rx="50" ry="62" fill="#5a1420" stroke="' + SKD + '" stroke-width="7"/>' + '<ellipse cx="540" cy="944" rx="33" ry="22" fill="#f07a80"/>' + pa("M508 862 Q540 850 572 862 L568 876 H512 Z", "#ffffff") + "</g>" + g("ms_tear", pa("M416 838 q-18 26 0 36 q18 -10 0 -36 Z M664 838 q-18 26 0 36 q18 -10 0 -36 Z", "#7fd0f0", "#ffffff", 3), 0)); P(y, 540, 868, { s: 0.2 }); }
      B.hc.mouth("none", t); B.hc.eyes("eyesCl", t + 0.05); B.hc.brows(-10, 10, -14, t, 0.3); S("#ms_yw", { opacity: 1 }, t); X(y, { s: 1.12 }, t, 0.4, "sine.out"); X("msa_head", { r: -9, s: 1.08 }, t, 0.45, "sine.out"); X("msa_up", { sy: 1.05 }, t, 0.45); O("#ms_tear", 0, 1, t + 0.45, 0.1);
      tl.fromTo("#ms_Cb", { scale: 1, svgOrigin: "600 800" }, { scale: 1.16, svgOrigin: "600 800", duration: 0.8, ease: "sine.inOut", immediateRender: false }, t - 0.05);
      X(y, { s: 0.25 }, t + 0.72, 0.22, "sine.in"); X("msa_head", { r: 5, s: 1 }, t + 0.72, 0.25);
    },
    stop: function (t) { go(t - 0.1, "S", "iris", 700, 1100); X("ms_Sc", { tx: 0 }, t - 0.06, 0.75, "power3.out"); X("ms_w1", { r: -540 }, t - 0.06, 0.75, "power3.out"); X("ms_w2", { r: -540 }, t - 0.06, 0.75, "power3.out"); X("ms_Scb", { r: -2.4 }, t + 0.35, 0.25, "sine.out"); X("ms_Scb", { r: 0 }, t + 0.62, 0.35, "back.out(3)"); B.hs.lids(0.62, t + 0.8, 0.3); for (var k = 0; k < 5; k++) { S("#ms_hz", { opacity: 1 }, t + 0.62 + k * 0.5); S("#ms_hz", { opacity: 0 }, t + 0.87 + k * 0.5); }
      S("#ms_pass", { opacity: 1 }, t + 0.5); tl.fromTo("#ms_pass", { x: 2100 }, { x: -900, duration: 1.0, ease: "none", immediateRender: false }, t + 0.5); S("#ms_pass", { opacity: 0 }, t + 1.52); },
    nap: function (t, t1) { X("ms_seat", { r: 30, tx: 10 }, t, 0.4, "back.out(1.6)"); X("ms_Sh", { r: 30, tx: 10 }, t, 0.4, "back.out(1.6)"); B.hs.eyes("eyesCl", t + 0.1); B.hs.mouth("mSmile", t + 0.2); X("ms_Scb", { r: 1.4 }, t + 0.1, 0.15); X("ms_Scb", { r: 0 }, t + 0.25, 0.3, "back.out(3)"); zzz(["#ms_sz0", "#ms_sz1", "#ms_sz2"], t + 0.3, t1 + 0.1, 0.24); },
    // ---- navrat = snimka 0
    wheel: function (t) { go(t - 0.12, "P", "iris", 540, 1000); lids("open", t - 0.12, 0); S("#ms_dk", { opacity: 0 }, t - 0.12); S("#ms_sg", { opacity: 0 }, t - 0.12); S("#ms_tk", { opacity: 1 }, t - 0.12); X("ms_tk", { s: 0.12 }, t - 0.12, 0); X("ms_tk", { s: 0.42 }, t, TOT - t - 0.05, "power1.in"); drive({ m: 0, tx: 0, r: 0, w: 0 }, t - 0.12, 0); drive({ m: 0.05, tx: 0, r: 0.8, w: -5 }, t + 0.1, 0.7); drive({ m: 0, tx: 0, r: 0, w: 0 }, t + 0.8, 0.8);
      lids("peek", t + 0.45, 0.13, "power2.in"); lids("open", t + 0.6, 0.18, "power2.out"); },
    close: function (t) { lids("half", t - 0.05, 0.5, "sine.inOut"); lids("zero", t + 0.5, 0.45, "sine.out"); O("#ms_dk", 0, 0.12, t, 0.6); }
  };
  function step(i, t, te, s, d, k, ds) { num(i, t, te, k); lids("slit", t, 0.12, "power2.in"); lids(i > 2 ? "half" : "peek", t + 0.16, 0.38, "sine.out"); X("ms_sg", { s: s }, t, ds || Math.max(0.3, te - t - 0.02), "power1.in"); drive(d, t + 0.05, 0.75); PF.punch(t + 0.17, 1.025); }
  var G = {
    release: function (t) { S("#ms_case,#ms_tp", { opacity: 1 }, t); X("ms_Tz", { s: 1.0, ty: 700 }, t, 1.0, "power2.inOut"); },
    q: function (t, t1) { S("#ms_q", { opacity: 1 }, t); tl.fromTo("#ms_qi", { scale: 0.1, rotation: -40, svgOrigin: "262 700" }, { scale: 1, rotation: -8, svgOrigin: "262 700", duration: 0.35, ease: "back.out(2.2)", immediateRender: false }, t); tl.fromTo("#ms_qi", { rotation: -8, svgOrigin: "262 700" }, { rotation: 8, svgOrigin: "262 700", duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 2, immediateRender: false }, t + 0.36); },
    run: function (t, t1) { X("ms_Tz", { s: 0.78, ty: 470 }, t, Math.max(0.3, t1 - t), "sine.inOut"); },
    speed: function (t) { S("#ms_sp", { opacity: 1 }, t); tl.fromTo("#ms_spi", { scale: 0.2, rotation: -30, svgOrigin: "0 0" }, { scale: 1, rotation: 0, svgOrigin: "0 0", duration: 0.32, ease: "back.out(2.2)", immediateRender: false }, t); O("#ms_sp", 1, 0, PF.at("b3", "hour") + 0.1, 0.12); },
    field: function (t) { var te = PF.at("b3", "football"), d = te - t - 0.12; S("#ms_fl,#ms_rl", { opacity: 1 }, t); X("ms_rl", { ty: -2300 }, t, d, "power1.inOut"); tl.fromTo("#ms_fcr", { attr: { y: 100, height: 60 } }, { attr: { y: -2320, height: 2480 }, duration: d, ease: "power1.inOut", immediateRender: false }, t); O("#ms_rl", 1, 0, t + d, 0.08); X("ms_Tz", { s: 0.545, ty: 205 }, t, d + 0.1, "power2.inOut"); },
    land: function (t) { t += 0.1; S("#ms_ld", { opacity: 1 }, t); tl.fromTo("#ms_ldi", { scale: 2.4, svgOrigin: "0 0" }, { scale: 1, svgOrigin: "0 0", duration: 0.14, ease: "power3.in", immediateRender: false }, t); PF.punch(t + 0.02, 1.05); shake(t + 0.02, 0.32, 14); yo2("#ms_ldi", t + 0.16); }
  };
  M.msl = function (t, mode, t1, o) { build(); if (A[mode]) A[mode](t, t1 || t + 2, o || {}); return null; };
  M.mslg = function (t, mode, t1, o) { build(); if (G[mode]) G[mode](t, t1 || t + 2, o || {}); return null; };
})();
