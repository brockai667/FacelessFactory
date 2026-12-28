// pack_standup.js - momenty pre ep02 "Everything Goes Black". Sceny: K izba, L nohy v kresle, D telo s odklapacim predkom, C hrud a sanitka.
// Hore bezi krizok HOLD (sd_hud) od "hard" po "let go".
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, X = PF.X, P = PF.P, O = PF.O, S = PF.S, shake = H.shake, st = H.st;
  var INK = "#2b2320", RED = "#d9483b", CREAM = "#fbf5ea", GOLD = "#ffd34d", SK = "#b97a4d", SKD = "#8f5732", SKL = "#d09a6e", TEAL = "#2fb3ab", TEALD = "#1f8a88", TEALL = "#63cfc5";
  var HERO = { look: "clothed", outfit: "hoodie", hairStyle: "bun", skin: "#b97a4d", skinDark: "#8f5732", blush: "#d9737a", hair: "#20140f", hairColor: "#20140f", suit: "#2f9f98", suitDark: "#1f7571", pants: "#3f73c9", pantsDark: "#2b5299", armL: 18, armR: -18 };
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
    var d = document.createElement("div"); d.className = "ms"; d.id = "sd_" + id; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 960px;opacity:" + (id === "K" ? 1 : 0);
    d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + inner + "</svg>"; document.getElementById("camRot").appendChild(d);
  }
  function mk(id, slot, o) { var h = PF.charBiped(Object.assign({ id: id }, HERO, o || {})); document.getElementById(slot).appendChild(document.getElementById(id + "_float")); S("#" + id + "_shadow", { opacity: 0 }, 0); S("#" + id + "_legs", { opacity: 0 }, 0); return h; }
  function face(h, t, eyes, mouth, lids, bl, br, by, d) { h.eyes(eyes, t); h.mouth(mouth, t); h.lids(lids, t, d || 0.12); h.brows(bl || 0, br || 0, by || 0, t, d || 0.15); }
  var cur = "K";
  function go(t, id, how, cx, cy) {                        // prechod sceny: iris | cut | up
    var a = "#sd_" + cur, b = "#sd_" + id, d = how === "cut" ? 0 : how === "up" ? 0.3 : 0.26; Z++; if (id === cur) return; cur = id;
    S(b, { zIndex: Z, opacity: 1, clipPath: "none", x: 0, y: 0, rotation: 0 }, t);
    if (how === "iris") tl.fromTo(b, { clipPath: "circle(0px at " + cx + "px " + cy + "px)" }, { clipPath: "circle(1500px at " + cx + "px " + cy + "px)", duration: d, ease: "power2.in", immediateRender: false }, t);
    if (how === "up") tl.fromTo(b, { y: 2050, rotation: 5 }, { y: 0, rotation: 0, duration: d, ease: "power3.out", immediateRender: false }, t);
    S(a, { opacity: 0 }, t + d + 0.02); if (d) S(b, { clipPath: "none" }, t + d + 0.02);
  }

  var BLUE = "#3f73c9", BLUED = "#2b5299", BLUEL = "#6a97e0", HOOD = "#2f9f98", HOODD = "#1f7571", HOODL = "#58c4ba", RD = "#e2433a", RDD = "#a82a2a", NIGHT = "#1a1138";
  function wob(cx, cy, rx, ry, n, amp, seed) { var r = PF.rnd(seed), d = "", i, p = []; for (i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, k = 1 + amp * (r() - 0.5) * 2; p.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]); }
    for (i = 0; i <= n; i++) { var q = p[i % n], q1 = p[(i + 1) % n], m = [(q[0] + q1[0]) / 2, (q[1] + q1[1]) / 2]; d += i ? " Q" + f1(q[0]) + " " + f1(q[1]) + " " + f1(m[0]) + " " + f1(m[1]) : "M" + f1(m[0]) + " " + f1(m[1]); } return d + " Z"; }
  function star(x, y, k, c) { return '<path transform="translate(' + f1(x) + " " + f1(y) + ") scale(" + f1(k) + ')" d="M0 -30 L8 -9 L30 -8 L13 6 L19 28 L0 15 L-19 28 L-13 6 L-30 -8 L-8 -9 Z" fill="' + c + '"/>'; }
  function arrow(x, y, r, k, c) { var d = "M0 -70 L62 -4 H26 V70 H-26 V-4 H-62 Z"; return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ") scale(" + k + ')">' + sh(d, 10, 0.3) + pa(d, c || RD, CREAM, 9) + "</g>"; }
  function rays(cx, cy, c, n) { var d = ""; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, b = a + Math.PI / n; d += "M" + cx + " " + cy + " L" + f1(cx + 2000 * Math.cos(a)) + " " + f1(cy + 2000 * Math.sin(a)) + " L" + f1(cx + 2000 * Math.cos(b)) + " " + f1(cy + 2000 * Math.sin(b)) + " Z "; } return pa(d, c); }

  // =====================================================================  K: izba
  function buildK(alt) {
    var s = "", i;
    s += '<rect x="-600" y="-600" width="2300" height="1900" fill="#f0896a"/>'; for (i = 0; i < 16; i++) s += '<rect x="' + (-560 + i * 140) + '" y="-600" width="70" height="1900" fill="#f49a78"/>';
    for (i = 0; i < 40; i++) s += '<path transform="translate(' + (-525 + (i % 8) * 280 + (Math.floor(i / 8) % 2) * 140) + " " + (60 + Math.floor(i / 8) * 230) + ')" d="M0 -20 Q14 -6 0 14 Q-14 -6 0 -20 Z M-4 6 q-20 0 -22 -16 q18 -2 22 16 Z M4 6 q20 0 22 -16 q-18 -2 -22 16 Z" fill="#fbbd96"/>';
    // okno
    s += cut(rr(40, 330, 330, 470, 20), CREAM, "#d8c7ae", 8) + '<clipPath id="sd_wi"><path d="' + rr(66, 356, 278, 418, 8) + '"/></clipPath><g clip-path="url(#sd_wi)"><rect x="60" y="350" width="300" height="440" fill="#8fd3ee"/>' + ci(280, 440, 46, "#fff0b8", GOLD, 6) + g("sd_kcl", cloud(180, 560, 0.62, "#ffffff", "#e2f3fb")) + pa("M60 700 q70 -60 150 -10 t160 -20 V800 H60 Z", "#5bb57d") + pa("M60 740 q90 -40 300 0 V800 H60 Z", "#3d8f64") + "</g>" + ln("M205 356 V774 M66 560 H344", CREAM, 15) + cut("M10 300 H400 L384 344 H26 Z", "#7a4f8f", "#5b3a70", 6) + cut("M14 340 Q90 520 40 820 H-40 V340 Z", "#a06cc0", "#7a4f8f", 6) + cut("M396 340 Q330 520 384 820 H440 Q452 560 420 340 Z", "#a06cc0", "#7a4f8f", 6);
    // obrazy + lampa
    s += '<g transform="rotate(3 880 520)">' + cut(rr(800, 420, 190, 230, 10), GOLD, "#c98f1f", 7) + '<rect x="820" y="440" width="150" height="190" fill="#5a93c9"/>' + pa("M820 590 l50 -70 l36 40 l30 -30 l34 50 V630 H820 Z", "#2f6a5a") + ci(930, 480, 17, "#fff0b8") + "</g>";
    s += pa(rr(972, 760, 18, 620, 6), "#5b3a70") + pa(rr(910, 1366, 140, 26, 12), "#5b3a70") + '<circle cx="981" cy="760" r="210" fill="url(#sd_lam)"/>' + cut("M920 690 H1042 L1084 830 H878 Z", GOLD, "#c98f1f", 7);
    s += '<defs><radialGradient id="sd_lam"><stop offset="0" stop-color="#fff2b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></radialGradient></defs>';
    // podlaha, koberec
    s += pa("M-600 1290 H1700 V2600 H-600 Z", "#8a5a83") + ln("M-600 1290 H1700", "#f7d9b8", 26); for (i = 0; i < 6; i++) s += ln("M-600 " + (1400 + i * i * 26 + i * 60) + " H1700", "#744a70", 6);
    s += sh("M540 1400 m-560 60 a560 130 0 1 0 1120 0 a560 130 0 1 0 -1120 0", 12, 0.25) + '<ellipse cx="540" cy="1470" rx="560" ry="130" fill="#3fa9a0" stroke="#2b8580" stroke-width="8"/><ellipse cx="540" cy="1470" rx="460" ry="98" fill="none" stroke="#fbf5ea" stroke-width="14" stroke-dasharray="46 28"/><ellipse cx="540" cy="1470" rx="340" ry="66" fill="#58c4ba"/>';
    // gauc
    var co = "#f2b134", cd = "#c5831a", cl = "#ffcd62";
    s += '<ellipse cx="540" cy="1392" rx="520" ry="26" fill="#1c1030" opacity="0.35"/>' + pa(rr(120, 1340, 40, 56, 8), "#5b3a30") + pa(rr(920, 1340, 40, 56, 8), "#5b3a30") + cut(rr(110, 860, 860, 440, 80), co, cd, 8) + ln("M540 880 V1180", cd, 7) + [[250, 1000], [400, 1080], [680, 1000], [830, 1080]].map(function (q) { return ci(q[0], q[1], 11, cd); }).join("") + cut(rr(150, 1150, 392, 120, 40), cl, cd, 7) + cut(rr(540, 1150, 392, 120, 40), cl, cd, 7) + cut(rr(110, 1240, 860, 110, 30), co, cd, 8) + cut(rr(50, 1020, 140, 340, 64), cl, cd, 8) + cut(rr(890, 1020, 140, 340, 64), cl, cd, 8);
    s += '<g transform="rotate(-14 300 1070)">' + cut(rr(210, 980, 170, 170, 34), "#d8719a", "#a84d73", 7) + star(295, 1065, 1.5, "#ffd9e8") + "</g>";
    if (alt) {                                             // kopia izby: tu pokojne vstane, na konci ju kruh vymeni za snimku 0
      s = s.replace(/sd_(kcl|wi|lam)/g, "sde_$1"); svgScene("E", g("sd_Er", s + '<g id="sd_Eh"></g>')); P("sd_Er", 540, 1200, { ty: -90 });
      B.e = mk("ste", "sd_Eh"); S("#ste_legs", { opacity: 1 }, 0); yoyo("#sde_kcl", { x: -40 }, { x: 60 }, 9); return;
    }
    svgScene("K", g("sd_Kr", s + '<g id="sd_Kh"></g>')); P("sd_Kr", 540, 1200);
    B.a = PF.charBiped(Object.assign({ id: "sta" }, HERO)); document.getElementById("sd_Kh").appendChild(document.getElementById("sta_float")); S("#sta_shadow", { opacity: 0 }, 0);
    X("sta_float", { s: 1.2, ty: 60, r: -6 }, 0, 0); woozy(0, 0);
    yoyo("#sd_kcl", { x: -40 }, { x: 60 }, 9);
  }
  function spin(h, id, t, d) { X(id + "_spL", { r: 0 }, t, 0); X(id + "_spR", { r: 0 }, t, 0); X(id + "_spL", { r: 200 * d }, t, d, "none"); X(id + "_spR", { r: -200 * d }, t, d, "none"); }
  function woozy(t, d) { B.a.eyes("eyesSp", t); B.a.mouth("mWob", t); B.a.brows(-12, 12, -2, t, d); X("sta_armL", { r: 152 }, t, d || 0); X("sta_armR", { r: -46 }, t, d || 0); X("sta_head", { r: -7 }, t, d || 0); }
  // kruh tmy (vrstvy papiera nad scenami)
  function buildT() {
    var big = "M-2600 -2600 H3700 V4500 H-2600 Z ", d = document.createElement("div"), s = "", i, r = PF.rnd(8); d.className = "ms"; d.id = "sd_T"; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:800;";
    var L = [[400, 520, "#5b3f9c", 0.42], [470, 610, "#3d2a78", 0.72], [545, 705, "#281a55", 0.95], [625, 800, NIGHT, 1]];
    L.forEach(function (q, k) { s += '<g id="sd_r' + k + '"><path fill-rule="evenodd" d="' + big + wob(540, 860, q[0], q[1], 22, 0.05, 40 + k) + '" fill="' + q[2] + '" opacity="' + q[3] + '"/>' + ln(wob(540, 860, q[0], q[1], 22, 0.05, 40 + k), k === 3 ? "#5b3f9c" : "#8f6fd0", 6, 'opacity="' + (0.35 + k * 0.1) + '"') + "</g>"; });
    var st0 = ""; for (i = 0; i < 26; i++) { var a = i * 2.4, R = 0.92 + r() * 0.5; st0 += star(540 + 560 * R * Math.cos(a), 860 + 740 * R * Math.sin(a), 0.5 + r() * 0.9, i % 3 ? "#ffd34d" : "#ff9ec4"); }
    s += g("sd_rs", st0); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + g("sd_Tg", s) + "</svg>"; document.getElementById("camRot").appendChild(d);
    P("sd_Tg", 540, 860); [0, 1, 2, 3].forEach(function (k) { yoyo("#sd_r" + k, { rotation: -3 - k, svgOrigin: "540 860" }, { rotation: 4 + k, svgOrigin: "540 860" }, 2.2 + k * 0.5); });
    X("sd_Tg", { s: 1.1 }, 0, 0);
    loopTo("#sd_rs", { rotation: 0, svgOrigin: "540 860" }, { rotation: 360, svgOrigin: "540 860" }, 11);
  }
  function ring(s, t, d, e) { X("sd_Tg", { s: s }, t, d || 0, e || "power2.inOut"); }

  // =====================================================================  L: nohy v kresle
  function buildL() {
    var s = '<rect x="-400" y="-400" width="1900" height="2800" fill="#ffc24d"/>' + g("sd_Lr", rays(540, 1000, "#ffd277", 13)), sk = "";
    s += pa("M-400 1530 H1500 V2400 H-400 Z", "#e8875a") + ln("M-400 1530 H1500", CREAM, 20) + '<ellipse cx="540" cy="1640" rx="700" ry="80" fill="#c96a45"/>';
    var c1 = "#7a5cc0", c2 = "#553c94", c3 = "#9a7fdc";
    var ch = pa(rr(150, 1330, 54, 160, 12), "#4a2f28") + pa(rr(876, 1330, 54, 160, 12), "#4a2f28") + cut("M190 1100 V420 Q190 220 390 210 H690 Q890 220 890 420 V1100 Z", c1, c2, 9) + ln("M250 1040 V440 Q250 280 400 270 H680 Q830 280 830 440 V1040", c3, 8, 'stroke-dasharray="26 18"') + cut(rr(180, 1020, 720, 330, 50), c1, c2, 9) + cut(rr(200, 960, 680, 150, 56), c3, c2, 8);
    // trup v mikine
    var to = "M330 1040 Q300 700 330 520 Q350 400 460 380 H620 Q730 400 750 520 Q780 700 750 1040 Q540 1090 330 1040 Z", el = "M350 470 Q230 520 196 720 Q170 820 200 900 L320 900 Q316 760 372 660 Z", er = "M730 470 Q850 520 884 720 Q910 820 880 900 L760 900 Q764 760 708 660 Z";
    var tr = cut("M400 60 H680 L700 430 H380 Z", HOODD, "#155c59", 7) + cut(to, HOOD, HOODD, 9) + pa("M420 384 Q540 520 660 384 L640 372 Q540 450 440 372 Z", HOODL, HOODD, 7) + ln("M500 470 V600 M580 470 V600", CREAM, 9) + ci(500, 606, 9, CREAM) + ci(580, 606, 9, CREAM) + pa("M420 800 H660 L700 960 H380 Z", HOODD, "#155c59", 6) + ln("M420 800 L380 960 M660 800 L700 960", HOODL, 6, 'stroke-dasharray="14 10"');
    ch += g("sd_Ltr", tr);
    var arms = cut(rr(84, 860, 150, 500, 66), c3, c2, 9) + cut(rr(846, 860, 150, 500, 66), c3, c2, 9) + cut(el, HOOD, HOODD, 9) + cut(er, HOOD, HOODD, 9) + [[212, 1], [868, -1]].map(function (q) { var o = '<g transform="translate(' + q[0] + " 910) scale(" + q[1] + ' 1)">' + cut(rr(-66, -26, 150, 90, 40), SK, SKD, 7); for (var z = 0; z < 4; z++) o += pa(rr(-62 + z * 34, 10, 36, 84, 18), SK, SKD, 6); return o + pa("M70 0 Q104 14 96 62 Q74 74 66 44 Z", SK, SKD, 6) + "</g>"; }).join("");
    var leg = function (id, x, m) {                         // dzinsy + lytko + teniska; kolbove spojenie v kolene
      var th = "M" + (x - 118) + " 960 Q" + (x - 120) + " 1090 " + (x - 96) + " 1150 H" + (x + 96) + " Q" + (x + 120) + " 1090 " + (x + 118) + " 960 Q" + x + " 900 " + (x - 118) + " 960 Z", si = "M" + (x - 94) + " 1100 Q" + (x - 108) + " 1220 " + (x - 70) + " 1420 H" + (x + 70) + " Q" + (x + 108) + " 1220 " + (x + 94) + " 1100 Q" + x + " 1040 " + (x - 94) + " 1100 Z";
      var sn = "M" + (x - 84) + " 1470 Q" + (x - 90) + " 1410 " + (x - 60) + " 1404 H" + (x + 60) + " Q" + (x + 90) + " 1410 " + (x + 84) + " 1470 L" + (x + 92) + " 1512 H" + (x - 92) + " Z";
      return g(id + "t", cut(th, BLUE, BLUED, 9) + g(id + "s", pa(rr(x - 52, 1380, 104, 50, 8), SK, SKD, 6) + cut(sn, RD, RDD, 8) + cut(rr(x - 102, 1496, 204, 44, 20), CREAM, "#c9bfae", 6) + ln("M" + (x - 34) + " 1428 h68 M" + (x - 38) + " 1452 h76", CREAM, 9) + cut(si, BLUE, BLUED, 9) + ln("M" + (x - 82) + " 1404 H" + (x + 82), BLUEL, 13) + ln("M" + (x + m * 58) + " 1120 Q" + (x + m * 70) + " 1240 " + (x + m * 44) + " 1390", BLUEL, 6, 'stroke-dasharray="16 11"') + g(id + "m", ln("M" + (x - 44) + " 1170 q-22 60 4 130 M" + (x + 44) + " 1170 q22 60 -4 130 M" + x + " 1180 v90", "#ffd34d", 11), 0)) + ln("M" + (x - 60) + " 1090 q60 34 120 0", BLUED, 6));
    };
    s += '<g transform="translate(540 1652) scale(1.38) translate(-540 -1540)">' + g("sd_Lc", ch + g("sd_Lgs", cut("M316 960 Q320 900 540 900 Q760 900 768 960 L764 1050 Q540 1110 320 1050 Z", BLUE, BLUED, 9) + leg("sd_ll", 440, -1) + leg("sd_lr", 646, 1)) + arms) + "</g>";
    s += g("sd_ar", [[182, 1190, 90], [898, 1190, -90]].map(function (q, k) { return g("sd_ar" + k, arrow(q[0], q[1], q[2], 1.45, RD)); }).join(""), 0) + g("sd_ab", [[190, 700, 90], [890, 700, -90]].map(function (q, k) { return g("sd_ab" + k, arrow(q[0], q[1], q[2], 1.25, "#ff8a2b")); }).join(""), 0) + g("sd_au", [[300, 1262, 0], [780, 1262, 0]].map(function (q, k) { return g("sd_au" + k, arrow(q[0], q[1], q[2], 1.1, "#ff8a2b")); }).join(""), 0);
    // zamok
    s += g("sd_lk", '<g transform="translate(540 760)">' + g("sd_lki", g("sd_lks", ln("M-92 -60 V-130 Q-92 -230 0 -230 Q92 -230 92 -130 V-60", "#3a335c", 62) + ln("M-92 -60 V-130 Q-92 -230 0 -230 Q92 -230 92 -130 V-60", "#d8d2e6", 44)) + cut(rr(-170, -80, 340, 270, 46), GOLD, "#c98f1f", 12) + tx(0, 88, 118, INK, "HOLD")) + "</g>", 0);
    svgScene("L", s); P("sd_lrt", 646, 930); P("sd_lrs", 646, 1110); P("sd_llt", 440, 930); P("sd_lls", 440, 1110); P("sd_Lgs", 540, 1000); P("sd_Ltr", 540, 1050); P("sd_Lc", 540, 1300);
    yoyo("#sd_ar0,#sd_ab0", { x: -10 }, { x: 34 }, 0.44); yoyo("#sd_ar1,#sd_ab1", { x: 10 }, { x: -34 }, 0.44); yoyo("#sd_au0,#sd_au1", { y: 18 }, { y: -22 }, 0.44);
    loopTo("#sd_Lr", { rotation: 0, svgOrigin: "540 1000" }, { rotation: 55.3846, svgOrigin: "540 1000" }, 9);
  }
  function trem(t, d) { tl.fromTo("#sd_Lgs", { x: -3 }, { x: 4, duration: 0.05, ease: "none", yoyo: true, repeat: Math.max(1, Math.round(d / 0.05)) | 1, immediateRender: false }, t); }

  // =====================================================================  D: telo s odklapacim predkom
  var BP = "M404 566 Q540 528 676 566 Q770 596 782 706 L772 960 Q768 1040 762 1080 L742 1450 Q740 1490 702 1490 H612 Q580 1490 578 1450 L558 1140 Q540 1108 522 1140 L502 1450 Q500 1490 468 1490 H378 Q340 1490 338 1450 L318 1080 Q312 1040 308 960 L298 706 Q310 596 404 566 Z";
  var HT = "M540 790 C 440 720 420 650 462 612 C 496 584 530 602 540 632 C 550 602 584 584 618 612 C 660 650 640 720 540 790 Z";
  var BRN = "M440 718 C 424 690 440 652 476 648 C 488 628 520 624 540 636 C 560 622 596 626 606 646 C 640 648 656 680 644 706 C 660 730 640 760 612 758 C 596 776 560 778 540 766 C 520 778 486 776 470 760 C 444 762 428 740 440 718 Z";
  function buildD() {
    var s = '<rect id="sd_Dbg" x="-1400" y="-1400" width="3900" height="4600" fill="#f2805a"/>' + g("sd_Dr", rays(540, 800, "#f7976f", 14)), i;
    s += '<ellipse cx="540" cy="1500" rx="330" ry="34" fill="#1c1030" opacity="0.3"/>';
    var arm = function (m) { return '<g transform="translate(540 0) scale(' + m + ' 1)">' + cut("M222 640 Q300 690 318 860 L334 1010 Q290 1030 246 1012 L214 860 Z", HOOD, HOODD, 8) + ci(292, 1046, 46, SK, SKD, 7) + "</g>"; };
    s += '<g id="sd_Dh"></g>' + g("sd_Dal", arm(-1)) + g("sd_Dar", arm(1)) + [430, 650].map(function (q) { return cut("M" + (q - 90) + " 1476 Q" + (q - 86) + " 1440 " + q + " 1440 Q" + (q + 86) + " 1440 " + (q + 90) + " 1476 V1512 H" + (q - 90) + " Z", RD, RDD, 7) + pa(rr(q - 100, 1500, 200, 34, 16), CREAM, "#c9bfae", 5); }).join("");
    // dutina
    s += sh(BP, 14, 0.35) + pa(BP, "#ffe9d0") + '<clipPath id="sd_bc"><path d="' + BP + '"/></clipPath><g clip-path="url(#sd_bc)">';
    s += ln("M470 760 Q420 900 420 1060 L420 1460 M610 760 Q660 900 660 1060 L660 1460", "#f3b9a4", 62) + ln("M470 760 Q420 900 420 1060 L420 1460 M610 760 Q660 900 660 1060 L660 1460", "#ffd3c2", 40);
    var wv = "M-200 0", w2 = "M-200 0"; for (i = 0; i < 14; i++) { wv += " q30 -30 60 0 t60 0"; w2 += " q30 26 60 0 t60 0"; }
    s += g("sd_lv", '<g id="sd_lvw">' + pa(w2 + " V1400 H-200 Z", "#b52f33") + "</g>" + '<g id="sd_lvv"><g transform="translate(0 16)">' + pa(wv + " V1400 H-200 Z", RD) + ln(wv, "#ff8d7c", 10) + "</g></g>" + [[380, 90], [470, 210], [640, 130], [700, 260], [420, 330], [650, 380], [560, 60], [350, 200]].map(function (q) { return '<g transform="translate(' + q[0] + " " + q[1] + ')"><ellipse rx="24" ry="17" fill="#f06a5c" stroke="#b52f33" stroke-width="5"/><ellipse rx="10" ry="6" fill="#c93a37"/></g>'; }).join(""));
    s += g("sd_dr", [400, 470, 600, 680].map(function (q, k) { return '<path id="sd_d' + k + '" opacity="0" d="M' + q + " 760 q-30 44 0 62 q30 -18 0 -62 Z" + '" fill="' + RD + '" stroke="#b52f33" stroke-width="5"/>'; }).join(""));
    s += g("sd_ua", [420, 540, 660].map(function (q, k) { return g("sd_u" + k, arrow(q, 1200, 0, 1.0, GOLD)); }).join(""), 0) + "</g>";
    // srdce
    s += g("sd_h", g("sd_hb", ln("M508 640 Q490 580 510 548 M560 630 Q580 580 566 544", RDD, 30) + ln("M508 640 Q490 580 510 548 M560 630 Q580 580 566 544", "#ff7a6b", 18) + sh(HT, 10, 0.3) + '<path id="sd_hp" d="' + HT + '" fill="' + RD + '" stroke="' + RDD + '" stroke-width="8"/>' + ln("M470 650 q10 -28 34 -30", "#ffb3a8", 11) + ci(508, 686, 19, "#fff", INK, 4) + ci(572, 686, 19, "#fff", INK, 4) + ci(511, 688, 9, INK) + ci(575, 688, 9, INK) + g("sd_hs", ln("M520 722 q20 18 40 0", INK, 7)) + g("sd_ho", ln("M522 734 q9 -14 18 0 t18 0", INK, 7) + pa("M626 640 q-16 24 0 32 q16 -8 0 -32 Z", "#7fd0f0", "#ffffff", 3), 0)));
    s += ln(BP, HOODD, 13);
    // dvierka = predna strana tela
    s += g("sd_fp", g("sd_ff", '<g clip-path="url(#sd_bc)"><rect x="280" y="500" width="520" height="500" fill="' + HOOD + '"/><rect x="280" y="986" width="520" height="520" fill="' + BLUE + '"/>' + pa("M280 960 H800 V1004 H280 Z", HOODD) + pa("M400 780 H680 L724 930 H356 Z", HOODD, "#155c59", 6) + ln("M540 1010 V1140", BLUED, 8) + ln("M330 1100 L352 1470 M750 1100 L728 1470", BLUEL, 6, 'stroke-dasharray="16 12"') + ln("M338 1440 H502 M578 1440 H742", BLUEL, 16) + "</g>" + pa("M420 566 Q540 690 660 566 L636 556 Q540 640 444 556 Z", HOODL, HOODD, 7) + ln("M500 640 V750 M580 640 V750", CREAM, 9) + ci(500, 756, 9, CREAM) + ci(580, 756, 9, CREAM) + ln(BP, HOODD, 9)) + g("sd_fb", '<g clip-path="url(#sd_bc)"><rect x="280" y="500" width="520" height="500" fill="' + HOODL + '"/><rect x="280" y="986" width="520" height="520" fill="' + BLUEL + '"/><path d="M280 960 H800 V1004 H280 Z" fill="' + HOOD + '"/></g>' + ln("M350 640 Q540 590 730 640 M340 900 H740", "#8fded6", 9, 'stroke-dasharray="26 16"') + ln("M390 1060 V1440 M690 1060 V1440", "#a9c4f2", 9, 'stroke-dasharray="26 16"') + ln(BP, CREAM, 16), 0));
    // flasa
    s += g("sd_bo", '<g transform="translate(918 640)">' + g("sd_boi", (function () { var b = "M-40 -190 h80 v60 q0 30 40 60 q22 20 22 60 V250 q0 36 -36 36 H-66 q-36 0 -36 -36 V-10 q0 -40 22 -60 q40 -30 40 -60 Z"; return sh(b, 14, 0.35) + pa(b, "#eaf6fb", "#8fb4c6", 10) + '<clipPath id="sd_boc"><path d="' + b + '"/></clipPath><g clip-path="url(#sd_boc)">' + g("sd_bol", '<rect x="-110" y="0" width="220" height="330" fill="' + RD + '"/><rect x="-110" y="0" width="220" height="14" fill="#ff8d7c"/>') + "</g>" + ln(b, "#8fb4c6", 9) + pa(rr(-50, -226, 100, 48, 12), BLUE, BLUED, 6) + pa(rr(-86, 60, 172, 130, 18), CREAM, INK, 7) + tx(0, 104, 44, RD, "UP TO") + tx(0, 178, 78, INK, "1 L") + ln("M-74 -10 V40", "#ffffff", 12); })()) + "</g>", 0);
    // hodiny tlaku
    s += g("sd_ga", '<g transform="translate(540 938)">' + g("sd_gai", (function () { var o = sh(rr(-250, -250, 500, 420, 60), 18, 0.4) + pa(rr(-250, -250, 500, 420, 60), CREAM, INK, 12), k, c = ["#e2433a", "#ff8a2b", GOLD, "#8fcf5f", "#3fae72"]; for (k = 0; k < 5; k++) { var a = Math.PI * (1 + k / 5), b = Math.PI * (1 + (k + 1) / 5); o += '<path d="M' + f1(190 * Math.cos(a)) + " " + f1(40 + 190 * Math.sin(a)) + " A190 190 0 0 1 " + f1(190 * Math.cos(b)) + " " + f1(40 + 190 * Math.sin(b)) + '" fill="none" stroke="' + c[k] + '" stroke-width="54"/>'; }
      return o + g("sd_nd", pa("M-15 40 L0 -150 L15 40 Z", INK)) + ci(0, 40, 28, INK) + tx(0, 132, 58, INK, "BLOOD PRESSURE", "font-size:46px"); })()) + "</g>", 0);
    svgScene("D", g("sd_Dz", s)); P("sd_Dz", 540, 960, { ty: 60 }); P("sd_lv", 540, 0, { ty: 575 }); P("sd_h", 540, 700); P("sd_bol", 0, 0, { ty: 290 }); P("sd_nd", 0, 40, { r: 62 }); P("sd_Dal", 330, 650); P("sd_Dar", 750, 650);
    B.b = mk("stb", "sd_Dh"); X("stb_float", { ty: -318, s: 1.18 }, 0, 0); S("#stb_armL,#stb_armR", { opacity: 0 }, 0); face(B.b, 0, "eyesN", "mSmile", 0, 0, 0, 0);
    loopTo("#sd_lvv", { x: 0 }, { x: 120 }, 0.9); loopTo("#sd_lvw", { x: 0 }, { x: -120 }, 1.3); loopTo("#sd_Dr", { rotation: 0, svgOrigin: "540 800" }, { rotation: 51.4286, svgOrigin: "540 800" }, 9);
    yoyo("#sd_u0,#sd_u1,#sd_u2", { y: 30 }, { y: -50 }, 0.5); tl.fromTo("#sd_hb", { scale: 1, svgOrigin: "540 700" }, { scale: 1.1, svgOrigin: "540 700", duration: 0.19, ease: "sine.inOut", yoyo: true, repeat: 2 * Math.round(TOT / 0.76) - 1, repeatDelay: 0.19, immediateRender: false }, 0);
    // mozog (vyrez v cele, ako v ep01)
    var ar = "M424 768 V716 Q424 634 540 630 Q656 634 656 716 V768 Q540 752 424 768 Z", h = '<clipPath id="sd_ac"><path d="' + ar + '"/></clipPath><g clip-path="url(#sd_ac)"><rect id="sd_rm" x="400" y="600" width="280" height="190" fill="#ffd76a"/><g transform="translate(76 140) scale(0.86 0.8)">' + sh(BRN, 7, 0.3) + '<path id="sd_bp" d="' + BRN + '" fill="#f58ba6" stroke="#b8506e" stroke-width="6"/><g fill="none" stroke="#d9647f" stroke-width="6" stroke-linecap="round"><path d="M466 690 q20 -24 44 -6 q18 14 40 -6"/><path d="M540 642 q-6 22 6 34"/><path d="M598 672 q16 10 22 28"/></g>' + g("sd_bn", ci(512, 722, 17, "#fff", INK, 4) + ci(572, 722, 17, "#fff", INK, 4) + ci(515, 724, 8, INK) + ci(575, 724, 8, INK) + ln("M526 748 q16 12 32 0", INK, 5)) + g("sd_bz", ln("M498 712 l26 20 m0 -20 l-26 20 M560 712 l26 20 m0 -20 l-26 20", INK, 6) + ln("M524 752 q9 -10 18 0 t18 0", INK, 5), 0) + "</g></g>" + ln(ar, "#120b08", 8);
    document.getElementById("stb_head").insertAdjacentHTML("beforeend", g("sd_br", h, 0));
  }

  // =====================================================================  C: hrud a sanitka
  function buildC() {
    var s = '<rect x="-400" y="-400" width="1900" height="2800" fill="#4f7fd6"/>' + g("sd_Cr", rays(540, 900, "#5f8fe2", 12)) + '<g id="sd_Ch"></g>';
    s += '<g transform="translate(540 1040) scale(0.64) translate(-540 -1140)">' + g("sd_bz2", [0, 1, 2].map(function (k) { return '<path d="' + wob(540, 1140, 130 + k * 62, 130 + k * 62, 16, 0.05, 60 + k) + '" fill="none" stroke="' + ["#ff5a4a", "#ff8a5c", "#ffc27a"][k] + '" stroke-width="' + (20 - k * 4) + '" id="sd_pz' + k + '"/>'; }).join("") + [[330, 1010, -35], [760, 1010, 35], [310, 1270, -140], [780, 1270, 140]].map(function (q) { return '<g transform="translate(' + q[0] + " " + q[1] + ") rotate(" + q[2] + ')">' + pa("M-20 -70 L30 -70 L6 -14 L40 -14 L-26 78 L-6 8 L-38 8 Z", GOLD, INK, 8) + "</g>"; }).join(""), 0) + "</g>";
    // sanitka zboku
    var a = '<ellipse cx="0" cy="190" rx="560" ry="34" fill="#1c1030" opacity="0.35"/>' + cut("M-520 170 V-250 Q-520 -290 -480 -290 H190 V170 Z", "#fffdf8", "#c9bfae", 10) + cut("M180 170 V-210 H330 Q380 -206 410 -150 L470 -30 Q530 -16 534 50 V170 Z", "#fffdf8", "#c9bfae", 10) + pa("M236 -160 H320 Q352 -158 372 -120 L414 -34 H236 Z", "#3a335c", INK, 8) + pa("M260 -150 h50 l-40 110 h-24 V-140 Z", "#8fa6d6", null, 0, 'opacity="0.6"') + pa("M-516 40 H530 V92 H-516 Z", RD) + pa("M-516 104 H530 V118 H-516 Z", "#ff8a2b") + pa("M-250 -230 h84 v74 h74 v84 h-74 v74 h-84 v-74 h-74 v-84 h74 Z", BLUE, BLUED, 7) + pa(rr(500, 60, 34, 44, 10), "#fff2b0", "#c98f1f", 5) + pa(rr(-20, -340, 200, 50, 18), "#3a335c", INK, 6) + g("sd_s0", '<circle cx="30" cy="-320" r="130" fill="#ff5a4a" opacity="0.35"/>' + pa(rr(-12, -334, 88, 40, 14), "#ff5a4a")) + g("sd_s1", '<circle cx="130" cy="-320" r="130" fill="#5ab0ff" opacity="0.35"/>' + pa(rr(84, -334, 88, 40, 14), "#7cc4ff"), 0);
    [-330, 330].forEach(function (x, k) { a += ci(x, 170, 88, "#231b3c", "#120a24", 7) + g("sd_aw" + k, ci(x, 170, 42, "#d8d2e6", "#8c86a4", 6) + ln("M" + x + " 136 V204 M" + (x - 34) + " 170 H" + (x + 34), "#8c86a4", 8)); });
    s += '<g transform="translate(0 -110)">' + pa("M-400 1470 H1500 V2600 H-400 Z", "#5d5780") + ln("M-400 1470 H1500", "#efe8f4", 16) + [0, 1, 2, 3, 4].map(function (q) { return pa(rr(-60 + q * 270, 1720, 160, 26, 10), GOLD); }).join("") + g("sd_am", '<g transform="translate(540 1290)">' + a + "</g>") + "</g>";
    svgScene("C", s); P("sd_am", 540, 1290, { tx: -1500 }); P("sd_aw0", -330, 170); P("sd_aw1", 330, 170);
    B.c = mk("stc", "sd_Ch"); X("stc_float", { ty: 130, s: 1.6 }, 0, 0); face(B.c, 0, "eyesN", "mWob", 0.12, -14, 14, -4); B.c.arm("L", 18, 0, 0);
    // ruka na hrudi kreslena zvlast
    document.getElementById("stc_up").insertAdjacentHTML("beforeend", "");
    [0, 1, 2].forEach(function (k) { yoyo("#sd_pz" + k, { scale: 0.9, svgOrigin: "540 1140" }, { scale: 1.12, svgOrigin: "540 1140" }, 0.42 + k * 0.05); }); loopTo("#sd_Cr", { rotation: 0, svgOrigin: "540 900" }, { rotation: 60, svgOrigin: "540 900" }, 9);
  }

  // =====================================================================  HOLD kruzok (nad scenami)
  var CIRC = 2 * Math.PI * 96;
  function buildH() {
    var d = document.createElement("div"); d.id = "sd_H"; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:900;";
    var ic = '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-22 -48 L-10 0 L16 52" stroke="' + BLUED + '" stroke-width="26"/><path d="M22 -48 L10 0 L-16 52" stroke="' + BLUE + '" stroke-width="26"/><path d="M10 58 h26 M-10 58 h-26" stroke="' + RD + '" stroke-width="17"/></g>';
    var s = g("sd_hd", g("sd_hdp", '<g transform="translate(908 238)">' + '<circle cx="0" cy="12" r="122" fill="#1c1030" opacity="0.35"/>' + ci(0, 0, 120, CREAM, INK, 9) + '<circle r="96" fill="none" stroke="#e6dcc8" stroke-width="26"/><circle id="sd_hr" r="96" fill="none" stroke="#3fae72" stroke-width="26" stroke-dasharray="' + f1(CIRC) + " " + f1(CIRC) + '" stroke-dashoffset="' + f1(CIRC) + '" transform="rotate(-90)"/><g transform="scale(0.86)">' + ic + "</g></g>") + '<g transform="translate(908 402)">' + sh(rr(-104, -34, 208, 66, 18), 7, 0.35) + pa(rr(-104, -34, 208, 66, 18), RD, CREAM, 7) + tx(0, 18, 48, CREAM, "HOLD") + "</g>", 0);
    s += g("sd_sf", '<g transform="translate(400 196)">' + sh(rr(-340, -62, 660, 124, 24), 8, 0.35) + pa(rr(-340, -62, 660, 124, 24), "#1f2a37", CREAM, 6) + tx(-10, -8, 46, CREAM, "SEATED.") + tx(-10, 42, 46, GOLD, "STOP IF IT HURTS.") + "</g>", 0);
    s += g("sd_bu", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (k) { return g("sd_b" + k, star(908, 238, 1.2, k % 2 ? GOLD : "#3fae72")); }).join(""), 0);
    d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + s + "</svg>"; document.getElementById("camRot").appendChild(d); P("sd_hdp", 908, 238); P("sd_hd", 908, 300);
  }
  function hud(t, on) { if (on) { S("#sd_hd", { opacity: 1 }, t); X("sd_hd", { s: 0.2 }, t, 0); X("sd_hd", { s: 1 }, t, 0.3, "back.out(2.2)"); } }
  function build() { if (B) return B; B = {}; ["#layB", "#layM", "#layF"].forEach(function (s) { document.querySelector(s).style.opacity = 0; }); buildK(); buildK(true); buildL(); buildD(); buildC(); buildT(); buildH(); return B; }
  function crossed(on, t, d) { X("sd_lrt", { r: on ? 36 : 0 }, t, d || 0, "back.out(1.3)"); X("sd_lrs", { r: on ? -20 : 0 }, t, d || 0, "back.out(1.3)"); X("sd_llt", { r: on ? -10 : 0 }, t, d || 0, "power2.out"); X("sd_lls", { r: on ? -4 : 0 }, t, d || 0, "power2.out"); }
  function squash(t, n) { for (var k = 0; k < n; k++) { X("sd_Lgs", { sx: 0.9, sy: 1.03 }, t + k * 0.44, 0.16, "power2.out"); X("sd_Lgs", { sx: 0.95, sy: 1.01 }, t + k * 0.44 + 0.18, 0.22, "sine.inOut"); } }
  function sitPose(t, d) { X("sta_float", { ty: 150, r: 0, tx: 0, s: 1.2 }, t, d, "back.out(1.2)"); X("sta_legs", { sy: 0.55 }, t, d, "power2.out"); X("sta_head", { r: 0 }, t, d); X("sta_armL", { r: 24 }, t, d); X("sta_armR", { r: -24 }, t, d); }

  var A = {
    open: function () { spin(B.a, "sta", 0, 3.0); },
    rise: function (t) { X("sta_float", { ty: -34, r: 4 }, t - 0.05, 0.3, "back.out(1.8)"); X("sta_float", { ty: -8, r: 7 }, t + 0.35, 0.8, "sine.inOut"); X("sta_head", { r: 9 }, t + 0.1, 0.7, "sine.inOut"); ring(1.2, t - 0.05, 0.3, "power2.out"); },
    tunnel: function (t) { ring(0.86, t, 0.4, "power2.in"); X("sta_float", { r: -9, ty: 4 }, t, 0.65, "sine.inOut"); X("sta_head", { r: -14 }, t, 0.65, "sine.inOut"); X("sd_Kr", { r: 7, s: 1.12 }, t, 0.9, "sine.inOut"); },
    dark: function (t) { ring(0.6, t, 0.22, "power3.in"); PF.punch(t + 0.2, 1.05); shake(t + 0.2, 0.3, 10); B.a.eyes("eyesCl", t + 0.12); B.a.mouth("mO", t + 0.12); X("sta_float", { r: 10, ty: 40 }, t + 0.1, 0.5, "sine.in"); },
    body: function (t) { go(t - 0.02, "D", "iris", 540, 900); hid(t); X("sd_Dz", { s: 0.85, ty: -66 }, t, 0); X("sd_Dal", { r: 4 }, t, 0.4); X("sd_Dar", { r: -4 }, t, 0.4); },
    flap: function (t) {
      t -= 0.05; tl.fromTo("#sd_fp", { scaleX: 1, svgOrigin: "304 900" }, { scaleX: 0, svgOrigin: "304 900", duration: 0.2, ease: "power1.in", immediateRender: false }, t); S("#sd_ff", { opacity: 0 }, t + 0.2); S("#sd_fb", { opacity: 1 }, t + 0.2);
      tl.fromTo("#sd_fp", { scaleX: 0, svgOrigin: "304 900" }, { scaleX: -0.42, svgOrigin: "304 900", duration: 0.32, ease: "back.out(1.7)", immediateRender: false }, t + 0.2); B.b.look(0, 14, t + 0.1, 0.15); B.b.mouth("mO", t + 0.2); X("sd_Dal", { r: 40 }, t, 0.35, "power2.out"); PF.punch(t + 0.2, 1.03);
    },
    bottle: function (t) { S("#sd_bo", { opacity: 1 }, t - 0.1); tl.fromTo("#sd_boi", { scale: 0.2, rotation: 40, svgOrigin: "0 0" }, { scale: 1, rotation: 6, svgOrigin: "0 0", duration: 0.32, ease: "back.out(2)", immediateRender: false }, t - 0.1); X("sd_bol", { ty: -70 }, t + 0.1, 0.55, "power1.inOut"); X("sd_Dar", { r: -2 }, t, 0.2); },
    pool: function (t) { X("sd_lv", { ty: 1130 }, t - 0.05, 1.15, "power2.in"); X("sd_lv", { ty: 1085 }, t + 1.1, 0.25, "sine.out"); [0, 1, 2, 3].forEach(function (k) { var a = t + 0.25 + k * 0.16; O("#sd_d" + k, 0, 1, a, 0.05); tl.fromTo("#sd_d" + k, { y: 0 }, { y: 330, duration: 0.5, ease: "power2.in", immediateRender: false }, a); O("#sd_d" + k, 1, 0, a + 0.46, 0.05); }); face(B.b, t + 0.5, "eyesN", "mWob", 0.2, -12, 12, 0); B.b.look(0, 14, t + 0.5, 0.1); },
    heart: function (t) { X("sd_Dz", { s: 1.62, ty: 175, tx: 0 }, t - 0.05, 0.5, "power2.inOut"); S("#sd_bo", { opacity: 0 }, t + 0.2); S("#sd_hs", { opacity: 0 }, t + 0.3); S("#sd_ho", { opacity: 1 }, t + 0.3); PF.F("#sd_hp", RD, "#e88a86", t + 0.25, 0.6); X("sd_h", { s: 0.84 }, t + 0.25, 0.6, "sine.inOut"); for (var k = 0; k < 2; k++) { O("#sd_d" + (k + 1), 0, 1, t + 0.5 + k * 0.5, 0.05); tl.fromTo("#sd_d" + (k + 1), { y: 0 }, { y: 300, duration: 0.5, ease: "power2.in", immediateRender: false }, t + 0.5 + k * 0.5); O("#sd_d" + (k + 1), 1, 0, t + 0.96 + k * 0.5, 0.05); } },
    gauge: function (t) { S("#sd_ga", { opacity: 1 }, t - 0.3); tl.fromTo("#sd_gai", { scale: 0.2, rotation: -20, svgOrigin: "0 0" }, { scale: 0.72, rotation: -3, svgOrigin: "0 0", duration: 0.32, ease: "back.out(2)", immediateRender: false }, t - 0.3); },
    fall: function (t) { X("sd_nd", { r: -72 }, t - 0.05, 0.35, "bounce.out"); PF.punch(t + 0.1, 1.05); shake(t + 0.1, 0.3, 12); PF.F("#sd_Dbg", "#f2805a", "#b9476a", t, 0.2); },
    brain: function (t) { S("#sd_ga", { opacity: 0 }, t + 0.1); X("sd_Dz", { s: 1.85, ty: 1110 }, t - 0.05, 0.45, "power2.inOut"); S("#sd_br", { opacity: 1 }, t + 0.1); tl.fromTo("#sd_br", { scaleY: 0, svgOrigin: "540 768" }, { scaleY: 1, svgOrigin: "540 768", duration: 0.25, ease: "back.out(1.8)", immediateRender: false }, t + 0.1); B.b.look(0, -12, t + 0.2, 0.15); B.b.lids(0, t, 0.1); },
    dim: function (t) { PF.F("#sd_rm", "#ffd76a", "#2c2350", t, 0.12); PF.F("#sd_bp", "#f58ba6", "#8a7fa8", t, 0.35); S("#sd_bn", { opacity: 0 }, t + 0.1); S("#sd_bz", { opacity: 1 }, t + 0.1); B.b.eyes("eyesSp", t + 0.05); B.b.mouth("mWob", t); X("stb_head", { r: 10 }, t, 0.5, "sine.inOut"); ring(1.5, t - 0.4, 0); S("#sd_T", { opacity: 1 }, t - 0.02); ring(0.88, t, 0.45, "power2.in"); },
    push: function (t) {
      go(t - 0.02, "D", "iris", 540, 1100); hid(t - 0.05); X("sd_Dz", { s: 0.85, ty: -66 }, t - 0.05, 0); X("stb_head", { r: 0 }, t - 0.05, 0); S("#sd_ua", { opacity: 1 }, t + 0.25); X("sd_lv", { ty: 800 }, t + 0.35, 1.5, "power1.inOut"); PF.F("#sd_Dbg", "#b9476a", "#f2b134", t - 0.05, 0.05);
      PF.F("#sd_hp", "#e88a86", "#e55a50", t + 1.2, 0.6); X("sd_h", { s: 0.95 }, t + 1.2, 0.6, "sine.inOut"); S("#sd_ho", { opacity: 0 }, t + 1.7); S("#sd_hs", { opacity: 1 }, t + 1.7);
    },
    light: function (t) { var d = 0.8; PF.F("#sd_rm", "#2c2350", "#ffd76a", t, d); PF.F("#sd_bp", "#8a7fa8", "#f58ba6", t, d); O("#sd_bz", 1, 0, t + 0.42, 0.2); O("#sd_bn", 0, 1, t + 0.42, 0.2); B.b.eyes("eyesN", t + 0.5); B.b.lids(0.55, t + 0.45, 0.04); B.b.lids(0, t + 0.5, 0.35); B.b.look(0, 0, t + 0.4, 0); B.b.brows(0, 0, -4, t + 0.5, 0.25); B.b.mouth("mSmile", t + d); X("sd_Dal", { r: 24 }, t + 0.5, 0.35, "back.out(1.6)"); X("sd_Dar", { r: -24 }, t + 0.5, 0.35, "back.out(1.6)"); },
    again: function (t) { S("#sd_ua", { opacity: 0 }, t + 0.35); go(t - 0.04, "K", "iris", 540, 800); S("#sd_T", { opacity: 1 }, t); ring(1.6, t - 0.04, 0); X("sd_Kr", { r: 0, s: 1, ty: -90 }, t - 0.04, 0); X("sta_float", { ty: -10, r: 0 }, t - 0.04, 0); woozy(t - 0.03, 0); spin(B.a, "sta", t - 0.03, 2.0); ring(0.74, t + 0.4, 0.8, "power2.in"); X("sta_float", { r: 8 }, t + 0.1, 0.6, "sine.inOut"); X("sta_float", { r: -9 }, t + 0.7, 0.7, "sine.inOut"); X("sta_head", { r: 10 }, t + 0.1, 0.8, "sine.inOut"); X("sta_head", { r: -8 }, t + 0.9, 0.6, "sine.inOut"); },
    sit: function (t) { sitPose(t - 0.05, 0.3); PF.punch(t + 0.18, 1.03); ring(1.0, t, 0.3, "power2.out"); X("sd_Kr", { s: 1.04 }, t, 0.3); B.a.eyes("eyesN", t + 0.1); },
    lie: function (t) { X("sta_legs", { sy: 0.9 }, t - 0.02, 0.35); X("sta_float", { r: -90, tx: 95, ty: -20, s: 0.92 }, t - 0.02, 0.42, "power2.inOut"); B.a.arm("L", 40, t, 0.3); B.a.arm("R", -20, t, 0.3); ring(1.35, t + 0.1, 0.5, "power2.out"); B.a.mouth("mSmile", t + 0.5); B.a.lids(0.5, t + 0.6, 0.3); B.a.brows(0, 0, 0, t + 0.5, 0.2); },
    chest: function (t) { go(t - 0.02, "C", "iris", 540, 900); hid(t); S("#sd_bz2", { opacity: 1 }, t + 0.18); X("stc_head", { r: 8 }, t + 0.1, 0.4, "sine.inOut"); B.c.arm("R", 60, t + 0.05, 0.3, "back.out(1.3)"); B.c.arm("L", -52, t + 0.05, 0.3, "back.out(1.3)"); B.c.lids(0.25, t + 0.4, 0.3); X("stc_head", { r: -6 }, t + 0.9, 0.6, "sine.inOut"); X("stc_head", { r: 6 }, t + 1.6, 0.6, "sine.inOut"); shake(t + 0.25, 0.3, 8); },
    help: function (t) { X("stc_float", { ty: 100 }, t - 0.2, 0.5); X("sd_am", { tx: 0 }, t - 0.25, 0.75, "power3.out"); X("sd_aw0", { r: 720 }, t - 0.25, 0.75, "power3.out"); X("sd_aw1", { r: 720 }, t - 0.25, 0.75, "power3.out"); for (var k = 0; k < 6; k++) { S("#sd_s" + (k % 2), { opacity: 1 }, t - 0.2 + k * 0.2); S("#sd_s" + ((k + 1) % 2), { opacity: 0 }, t - 0.2 + k * 0.2); } B.c.lids(0.12, t + 0.3, 0.15); B.c.look(10, 12, t + 0.25, 0.2); },
    back: function (t) { go(t - 0.12, "E", "iris", 540, 1000); X("ste_float", { ty: 150, r: 0, tx: 0, s: 1.2 }, 0, 0); X("ste_legs", { sy: 0.55 }, 0, 0); X("ste_armL", { r: 24 }, 0, 0); X("ste_armR", { r: -24 }, 0, 0); face(B.e, 0, "eyesN", "mSmile", 0, 0, 0, 0); B.e.look(0, -10, t + 0.1, 0.25); },
    stand: function (t) { X("ste_legs", { sy: 1 }, t, 1.5, "sine.inOut"); X("ste_float", { ty: -10, r: 0 }, t, 1.5, "sine.inOut"); B.e.arm("L", 34, t, 1.2); B.e.arm("R", -34, t, 1.2); B.e.look(0, 0, t + 0.9, 0.3); },
    slow: function (t) { B.e.arm("L", 62, t + 0.35, 0.35, "back.out(1.6)"); B.e.arm("R", -62, t + 0.35, 0.35, "back.out(1.6)"); B.e.blink(t + 0.75);
      var e = TOT - 0.36, z = e - 0.1; X("sta_float", { ty: 60, r: -6, s: 1.2, tx: 0 }, z, 0); X("sta_legs", { sy: 1 }, z, 0); woozy(z, 0); B.a.lids(0, z, 0); X("sta_spL", { r: 0 }, z, 0); X("sta_spR", { r: 0 }, z, 0); X("sd_Kr", { r: 0, s: 1, ty: 0 }, z, 0); ring(1.1, z, 0);
      cur = "E"; go(e, "K", "iris", 540, 860); S("#sd_T", { opacity: 1 }, e);
      tl.fromTo("#sd_T", { clipPath: "circle(0px at 540px 860px)" }, { clipPath: "circle(1500px at 540px 860px)", duration: 0.26, ease: "power2.in", immediateRender: false }, e); S("#sd_T", { clipPath: "none" }, e + 0.28);
      tl.fromTo("#hook", { clipPath: "circle(0px at 480px 740px)" }, { clipPath: "circle(1500px at 480px 740px)", duration: 0.26, ease: "power2.in", immediateRender: false }, e); S("#hook", { clipPath: "none" }, e + 0.28); }
  };
  function hid(t) { S("#sd_T", { opacity: 0 }, t + 0.24); }
  var G = {
    legs: function (t) { go(t - 0.02, "L", "cut"); ring(2.3, t - 0.02, 0.34, "power2.in"); S("#sd_T", { opacity: 0 }, t + 0.34); crossed(false, t - 0.02, 0); S("#sd_sf", { opacity: 1 }, t + 0.25); tl.fromTo("#sd_sf", { x: -900 }, { x: 0, duration: 0.35, ease: "back.out(1.3)", immediateRender: false }, t + 0.25); X("sd_llt", { r: 7 }, t + 0.3, 0.25, "sine.inOut"); X("sd_lrt", { r: -7 }, t + 0.3, 0.25, "sine.inOut"); X("sd_llt", { r: 0 }, t + 0.6, 0.25, "sine.inOut"); X("sd_lrt", { r: 0 }, t + 0.6, 0.25, "sine.inOut"); },
    cross: function (t) { crossed(true, t - 0.05, 0.45); PF.punch(t + 0.2, 1.03); },
    squeeze: function (t) { S("#sd_ar,#sd_llm,#sd_lrm", { opacity: 1 }, t); squash(t, 3); trem(t + 0.1, 1.0); shake(t, 0.25, 7); },
    meter: function (t) { hud(t, true); tl.fromTo("#sd_hr", { attr: { "stroke-dashoffset": CIRC } }, { attr: { "stroke-dashoffset": 0 }, duration: PF.at("b8", "let") - t, ease: "none", immediateRender: false }, t); var n = Math.round((PF.at("b8", "let") - t - 0.4) / 0.36); tl.fromTo("#sd_hdp", { scale: 1, svgOrigin: "908 238" }, { scale: 1.07, svgOrigin: "908 238", duration: 0.36, ease: "sine.inOut", yoyo: true, repeat: (n | 1), immediateRender: false }, t + 0.32); },
    all: function (t) { S("#sd_ar", { opacity: 0 }, t); S("#sd_au", { opacity: 1 }, t); X("sd_Lc", { ty: -34 }, t, 0.16, "power2.out"); X("sd_Lc", { ty: -14 }, t + 0.18, 0.3, "sine.inOut"); squash(t + 0.1, 5); trem(t, 2.4); },
    belly: function (t) { S("#sd_ab", { opacity: 1 }, t - 0.05); X("sd_Ltr", { sx: 0.9, sy: 1.03 }, t, 0.18, "power2.out"); X("sd_Ltr", { sx: 0.94 }, t + 0.2, 0.3, "sine.inOut"); shake(t, 0.25, 7); },
    lock: function (t) { S("#sd_ab,#sd_au", { opacity: 0 }, t); S("#sd_ar", { opacity: 1 }, t); S("#sd_lk", { opacity: 1 }, t); tl.fromTo("#sd_lki", { scale: 2.4, rotation: -20, svgOrigin: "0 0" }, { scale: 1.12, rotation: -5, svgOrigin: "0 0", duration: 0.18, ease: "power3.in", immediateRender: false }, t); tl.fromTo("#sd_lks", { y: -50 }, { y: 0, duration: 0.12, ease: "power3.in", immediateRender: false }, t + 0.32); PF.punch(t + 0.16, 1.05); shake(t + 0.4, 0.25, 9); tl.fromTo("#sd_lki", { rotation: -5, svgOrigin: "0 0" }, { rotation: 5, svgOrigin: "0 0", duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 0.5); S("#sd_sf", { opacity: 0 }, PF.seg("b3")[0] + 0.2); },
    pulse: function (t) { S("#sd_lk", { opacity: 0 }, t - 0.05); S("#sd_ar", { opacity: 1 }, t - 0.05); go(t - 0.02, "L", "cut"); hid(t - 0.24); S("#sd_sf", { opacity: 1 }, t); S("#sd_sf", { opacity: 0 }, PF.at("b6", "muscles") - 0.06); squash(t, 3); trem(t, 1.4); PF.punch(t, 1.05); shake(t + 0.05, 0.3, 9); },
    badge: function (t) { t -= 0.05; go(t, "L", "iris", 540, 1100); hid(t); squash(t + 0.25, 2); trem(t + 0.2, 0.9); PF.punch(t + 0.3, 1.04); },
    off: function (t) { S("#sd_hdp", { opacity: 0 }, t + 0.16); O("#sd_hd", 1, 0, t + 0.16, 0.12); S("#sd_bu", { opacity: 1 }, t + 0.14); for (var k = 0; k < 10; k++) { var a = k * 0.628; tl.fromTo("#sd_b" + k, { x: 0, y: 0, rotation: 0, transformOrigin: "50% 50%" }, { x: 330 * Math.cos(a), y: 330 * Math.sin(a) + 60, rotation: 200, duration: 0.6, ease: "power2.out", immediateRender: false }, t + 0.14); } O("#sd_bu", 1, 0, t + 0.5, 0.25); S("#sd_ar,#sd_llm,#sd_lrm", { opacity: 0 }, t + 0.1); crossed(false, t + 0.1, 0.4); X("sd_Lgs", { sx: 1.05, sy: 0.98 }, t + 0.1, 0.16, "power2.out"); X("sd_Lgs", { sx: 1, sy: 1 }, t + 0.28, 0.3, "sine.inOut"); X("sd_Ltr", { sx: 1.03 }, t + 0.1, 0.16, "power2.out"); X("sd_Ltr", { sx: 1, sy: 1 }, t + 0.28, 0.3, "sine.inOut"); X("sd_Lc", { ty: 0 }, t + 0.1, 0.3, "back.out(2)"); PF.punch(t + 0.14, 1.03); }
  };
  M.std = function (t, mode, t1, o) { build(); if (A[mode]) A[mode](t, t1 || t + 2, o || {}); return null; };
  M.stdme = function (t, mode, t1, o) { build(); if (G[mode]) G[mode](t, t1 || t + 2, o || {}); return null; };

})();
