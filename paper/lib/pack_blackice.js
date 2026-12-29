// pack_blackice.js - momenty pre ep06 "You Just Drove Onto Black Ice" (lad na ceste). Styl: vystrihovany papier.
// Balik ma vlastne celoplosne sceny (div .ms v #camRot), prostredie enginu je schovane (opacity 0, defs ostavaju zive).
//   P = pohlad vodicky na cestu, volant a pedale (snimka 0)   T = koleso zblizka   S = auto zhora   C = cira vrstva ladu   B = most zboku
// bip   open (snimka 0) | ice | foot | moving | gas | brake | pick | quick | neither | nogas | nobrake | lift | stomp | yank | hold | steady | look | next | hush | one | up
// bit   tire | hear | quiet | ice          bis   skid | spin | roll
// bic   see | black | strike | clear | through          bib   bridge | first | above | below
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, X = PF.X, P = PF.P, S = PF.S, shake = H.shake;
  var INK = "#1d3240", CREAM = "#fff6e4", GOLD = "#ffd24a", RED = "#e4402f", REDD = "#a5261d", REDL = "#f4715f", GRN = "#43a85e", GRND = "#24703b", GRNL = "#7fd08f",
    ICE = "#d5f6ff", ICE2 = "#8fdcf2", ICED = "#3f9fc6", ROAD = "#35566f", ROADD = "#27445a", ROADL = "#54788f", SNOW = "#f8fcff", SNOWS = "#c6dcf0", SNOWD = "#9dbfdd",
    COG = "#c4823f", COGD = "#955a28", COGL = "#e6b071", MAT = "#f0d9ac", MATD = "#d8b97e", BOOT = "#f6b52f", BOOTD = "#b97512", DEN = "#4478b8", DEND = "#2b5389", CAR = "#ffcb2e", CARD = "#d6970c", CARL = "#ffe27c",
    JAC = "#f3e0bc", JACD = "#c5a36c", STL = "#5f8bab", STLD = "#3a6480", STLL = "#93b9d2";
  var HERO = { look: "clothed", outfit: "hoodie", hairStyle: "long", skin: "#efc09a", skinDark: "#cc9268", blush: "#ee8f86", hair: "#7d3a20", hairColor: "#7d3a20", suit: JAC, suitDark: JACD, pants: DEN, pantsDark: DEND, patch: RED, armL: 18, armR: -18 };
  var TOT = PF.VO.total || 30, B = null, Z = 10, ST = {}, CUR = {};
  // ---------- pomocky
  function f1(v) { return (+v).toFixed(1); }
  function pa(d, f, s, sw, ex) { return '<path d="' + d + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (ex ? " " + ex : "") + "/>"; }
  function ln(d, s, sw, ex) { return pa(d, "none", s, sw, ex); }
  function sh(d, dy, o, dx) { return '<path d="' + d + '" fill="#14283a" opacity="' + (o || 0.26) + '" transform="translate(' + (dx || 0) + " " + (dy || 10) + ')"/>'; }
  function cut(d, f, s, sw, dy) { return sh(d, dy || 10) + pa(d, f, s, sw); }                 // vystrizok = tien + papier + hrana
  function ci(x, y, r, f, s, sw, ex) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '"' : "") + (ex ? " " + ex : "") + "/>"; }
  function el(x, y, a, b, f, s, sw, ex) { return '<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="' + f1(a) + '" ry="' + f1(b) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '"' : "") + (ex ? " " + ex : "") + "/>"; }
  function rr(x, y, w, h, q) { q = Math.min(q, w / 2, h / 2); return "M" + f1(x + q) + " " + f1(y) + " h" + f1(w - 2 * q) + " q" + q + " 0 " + q + " " + q + " v" + f1(h - 2 * q) + " q0 " + q + " " + (-q) + " " + q + " h" + f1(2 * q - w) + " q" + (-q) + " 0 " + (-q) + " " + (-q) + " v" + f1(2 * q - h) + " q0 " + (-q) + " " + q + " " + (-q) + " Z"; }
  function tx(x, y, s, f, t, ex) { return '<text data-layout-allow-overlap data-layout-allow-overflow x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + s + "px;text-anchor:middle;fill:" + f + ";" + (ex || "") + '">' + t + "</text>"; }
  function g(id, inner, op) { return '<g id="' + id + '"' + (op === undefined ? "" : ' opacity="' + op + '"') + ">" + inner + "</g>"; }
  function at(x, y, r, k, inner) { return '<g transform="translate(' + f1(x) + " " + f1(y) + ") rotate(" + f1(r || 0) + ") scale(" + (k || 1) + ')">' + inner + "</g>"; }
  function FT(sel, a, b, t) { if (a.svgOrigin) gsap.set(sel, { svgOrigin: a.svgOrigin }); a = Object.assign({}, a); b = Object.assign({ immediateRender: false }, b); delete a.svgOrigin; delete b.svgOrigin; tl.fromTo(sel, a, b, t); }   // stred otacania len raz: GSAP ho inak pri posunutej skupine prepocita a kresba odskoci
  function loopTo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); FT(sel, a, Object.assign({}, b, { duration: p, ease: b.ease || "none", repeat: n - 1, immediateRender: false }), 0); }
  function yoyo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); FT(sel, a, Object.assign({}, b, { duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), 0); }
  function shiver(sel, a, b, t, dur, per) { var n = Math.max(1, Math.round(dur / per)) | 1; FT(sel, a, Object.assign({}, b, { duration: per, ease: "sine.inOut", yoyo: true, repeat: n, immediateRender: false }), t); }
  function mv(id, to, t, d, e) { var a = ST[id], b; if (!a) { a = ST[id] = { x: 0, y: 0, scale: 1, rotation: 0 }; gsap.set("#" + id, { svgOrigin: to.svgOrigin || "0 0" }); } b = Object.assign({}, a, to); delete b.svgOrigin; tl.fromTo("#" + id, Object.assign({}, a), Object.assign({}, b, { duration: d || 0.001, ease: e || "power2.out", immediateRender: false }), t); ST[id] = b; }
  function morph(id, d, t, du, e) { FT("#" + id, { attr: { d: CUR[id] } }, { attr: { d: d }, duration: du || 0.001, ease: e || "power2.out", immediateRender: false }, t); CUR[id] = d; }
  function pine(x, y, h, c, c2) { var w = h * 0.34, d = "", i; for (i = 0; i < 3; i++) { var a = y - h + i * h * 0.24, b = a + h * 0.42, ww = w * (0.55 + i * 0.25); d += "M" + f1(x) + " " + f1(a) + " L" + f1(x + ww) + " " + f1(b) + " L" + f1(x - ww) + " " + f1(b) + " Z "; }
    return '<rect x="' + f1(x - h * 0.04) + '" y="' + f1(y - h * 0.2) + '" width="' + f1(h * 0.08) + '" height="' + f1(h * 0.2) + '" fill="#6b4a3c"/>' + pa(d, c) + (c2 ? pa("M" + f1(x) + " " + f1(y - h) + " L" + f1(x - w * 0.55) + " " + f1(y - h * 0.58) + " L" + f1(x - w * 0.1) + " " + f1(y - h * 0.62) + " Z M" + f1(x) + " " + f1(y - h * 0.7) + " L" + f1(x - w * 0.8) + " " + f1(y - h * 0.34) + " L" + f1(x - w * 0.15) + " " + f1(y - h * 0.4) + " Z", c2) : ""); }
  function cloud(x, y, k, c, c2) { var d = "M-150 40 q-60 -4 -52 -50 q10 -40 56 -34 q20 -58 84 -48 q44 -50 98 -4 q66 -14 74 44 q54 10 34 58 q-10 34 -50 34 Z"; return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')">' + cut(d, c, null, 0, 12) + pa("M-140 22 q60 -30 130 -8 q80 -34 230 6 q0 22 -36 20 L-150 40 Z", c2) + "</g>"; }
  function ridge(seed, y, amp, step) { var r = PF.rnd(seed), d = "M-900 3000 L-900 " + y, x; for (x = -900; x <= 2000; x += step) d += " Q" + f1(x + step * 0.3) + " " + f1(y - amp * (0.5 + r())) + " " + f1(x + step) + " " + f1(y - amp * 0.35 * r()); return d + " L2300 3000 Z"; }
  function sky(seed, cols, y0, y1, sunx, suny, sr) {      // papierove pasy oblohy + slnko s kruhmi
    var s = '<rect x="-900" y="-900" width="2900" height="3900" fill="' + cols[0] + '"/>', i, n = cols.length, h = (y1 - y0) / (n - 1), r = PF.rnd(seed);
    for (i = 1; i < n; i++) { var y = y0 + (i - 1) * h, d = "M-900 " + f1(y), x; for (x = -900; x < 2000; x += 300) d += " q" + f1(75 + r() * 60) + " " + f1(-20 - r() * 26) + " 150 0 t150 " + f1(-8 + r() * 16); s += sh(d + " L2000 2600 L-900 2600 Z", -9, 0.12) + pa(d + " L2000 2600 L-900 2600 Z", cols[i]); }
    if (sunx) s += ci(sunx, suny, sr * 2.3, "#fff3c4", null, 0, 'opacity="0.35"') + ci(sunx, suny, sr * 1.6, "#fff3c4", null, 0, 'opacity="0.5"') + ci(sunx, suny, sr, "#fff8dc", "#ffd76b", 7);
    return s;
  }
  function star(x, y, r, c, ex) { var q = r * 0.15; return pa("M" + f1(x) + " " + f1(y - r) + " Q" + f1(x + q) + " " + f1(y - q) + " " + f1(x + r) + " " + f1(y) + " Q" + f1(x + q) + " " + f1(y + q) + " " + f1(x) + " " + f1(y + r) + " Q" + f1(x - q) + " " + f1(y + q) + " " + f1(x - r) + " " + f1(y) + " Q" + f1(x - q) + " " + f1(y - q) + " " + f1(x) + " " + f1(y - r) + " Z", c || "#ffffff", null, 0, ex); }
  function flake(x, y, r, c, w, rot) { var s = "", i; for (i = 0; i < 3; i++) s += '<g transform="rotate(' + i * 60 + ')">' + ln("M0 " + f1(-r) + " V" + f1(r) + " M" + f1(-r * 0.3) + " " + f1(-r * 0.86) + " L0 " + f1(-r * 0.52) + " L" + f1(r * 0.3) + " " + f1(-r * 0.86) + " M" + f1(-r * 0.3) + " " + f1(r * 0.86) + " L0 " + f1(r * 0.52) + " L" + f1(r * 0.3) + " " + f1(r * 0.86), c, w) + "</g>"; return at(x, y, rot || 0, 1, s); }
  function snowfall(id, seed, n, x0, x1) {                 // padajuci sneh; dve kopie nad sebou = hladka slucka
    var r = PF.rnd(seed), s = "", i; for (i = 0; i < n; i++) { var x = x0 + r() * (x1 - x0), y = r() * 1920, q = 5 + r() * 9; s += ci(x, y, q, "#ffffff", null, 0, 'opacity="0.85"') + ci(x, y - 1920, q, "#ffffff", null, 0, 'opacity="0.85"'); } return g(id, s); }
  // tvar na veciach: oci eo (otvorene) ew (vyplasene) es (usmiate) ex (> <), usta ms (usmev) mo (O) mf (vlnka) mb (velky usmev) mg (zuby) mn (rovne)
  var EY = ["eo", "ew", "es", "ex"], MO = ["ms", "mo", "mf", "mb", "mg", "mn"];
  function mug(id, x, y, k, e0, m0) {
    var e = {}, m = {}, s = "";
    e.eo = ci(-46, 0, 37, "#ffffff", INK, 6) + ci(46, 0, 37, "#ffffff", INK, 6) + g(id + "pu", ci(-46, 0, 19, INK) + ci(46, 0, 19, INK) + ci(-39, -7, 7, "#ffffff") + ci(53, -7, 7, "#ffffff"));
    e.ew = ci(-49, -3, 45, "#ffffff", INK, 6) + ci(49, -3, 45, "#ffffff", INK, 6) + ci(-49, -3, 11, INK) + ci(49, -3, 11, INK);
    e.es = ln("M-80 10 Q-46 -36 -12 10 M12 10 Q46 -36 80 10", INK, 12);
    e.ex = ln("M-78 -24 L-24 2 L-78 28 M78 -24 L24 2 L78 28", INK, 12);
    m.ms = ln("M-36 56 Q0 94 36 56", INK, 11); m.mo = el(0, 78, 22, 28, "#7d1f2c", INK, 7); m.mf = ln("M-46 76 q15 -22 31 0 t31 0 t31 0", INK, 10); m.mn = ln("M-28 72 H28", INK, 11);
    m.mb = pa("M-46 50 H46 Q42 108 0 108 Q-42 108 -46 50 Z", "#7d1f2c", INK, 7) + pa("M-26 92 Q0 70 26 92 Q14 104 0 104 Q-14 104 -26 92 Z", "#f0837b");
    m.mg = pa(rr(-48, 50, 96, 44, 16), "#ffffff", INK, 7) + ln("M-46 72 H46 M-22 52 V92 M2 52 V92 M26 52 V92", INK, 5);
    EY.forEach(function (q) { s += g(id + q, e[q], q === (e0 || "eo") ? 1 : 0); }); MO.forEach(function (q) { s += g(id + q, m[q], q === (m0 || "ms") ? 1 : 0); });
    return at(x, y, 0, k, ci(-96, 48, 17, "#ff9d94", null, 0, 'opacity="0.75"') + ci(96, 48, 17, "#ff9d94", null, 0, 'opacity="0.75"') + s);
  }
  function ff(id, t, e, m) { EY.forEach(function (q) { S("#" + id + q, { opacity: q === e ? 1 : 0 }, t); }); MO.forEach(function (q) { S("#" + id + q, { opacity: q === m ? 1 : 0 }, t); }); }
  function svgScene(id, inner) { var d = document.createElement("div"); d.className = "ms"; d.id = "bi_" + id; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 960px;opacity:" + (id === "P" ? 1 : 0); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + inner + "</svg>"; document.getElementById("camRot").appendChild(d); }
  function face(h, t, eyes, mouth, lids, bl, br, by, d) { h.eyes(eyes, t); h.mouth(mouth, t); h.lids(lids, t, d || 0.12); h.brows(bl || 0, br || 0, by || 0, t, d || 0.15); }
  var cur = "P";
  function go(t, id, how, cx, cy) { var a = "#bi_" + cur, b = "#bi_" + id, d = how === "cut" ? 0 : 0.26; Z++; if (id === cur) return; cur = id;
    S(b, { zIndex: Z, opacity: 1, clipPath: "none" }, t);
    if (d) FT(b, { clipPath: "circle(0px at " + cx + "px " + cy + "px)" }, { clipPath: "circle(1700px at " + cx + "px " + cy + "px)", duration: d, ease: "power2.in", immediateRender: false }, t);
    S(a, { opacity: 0 }, t + d + 0.02); if (d) S(b, { clipPath: "none" }, t + d + 0.02); }

  // =====================================================================  P: pohlad vodicky
  var VX = 540, VY = 452;
  function fan(a, b, c, ex) { return pa("M" + VX + " " + VY + " L" + f1(VX + a * 22) + " " + (VY + 2200) + " L" + f1(VX + b * 22) + " " + (VY + 2200) + " Z", c, null, 0, ex); }   // pas od ubeznika (px na 100 px hlbky)
  function beam(x, y0, y1, c, s) { return pa("M" + VX + " " + VY + " L" + f1(VX + x * 9) + " " + f1(VY + y0 * 9) + " L" + f1(VX + x * 9) + " " + f1(VY + y1 * 9) + " Z", c, s, 3); }    // nosnik beziaci k ubezniku
  function rows(base, fn) { for (var n = -7, s = ""; n <= 5; n++) { var K = Math.pow(base, n); if (K > 0.012 && K < 20) s += '<g transform="translate(' + VX + " " + VY + ") scale(" + K.toFixed(5) + ')">' + fn(n) + "</g>"; } return s; }
  function mitt(ns) {                                        // rukavica: prsty hore, palec vpravo, zapastie a rukav dole
    var b = "M-66 98 Q-90 10 -78 -52 Q-64 -126 4 -128 Q72 -126 80 -52 Q84 0 66 98 Q0 118 -66 98 Z", th = "M50 52 Q122 44 136 -14 Q140 -60 106 -62 Q80 -60 74 -20 Q66 6 44 12 Z", sl = "M-74 118 L-128 900 H128 L74 118 Q0 146 -74 118 Z", i, s;
    s = (ns ? "" : sh(sl, 16, 0.26, 10) + pa(sl, JAC, JACD, 7) + ln("M-30 176 Q-44 420 -60 800 M36 190 Q48 420 60 800", JACD, 5, 'opacity="0.55"')) + sh(th, 9, 0.24) + pa(th, "#fffdf6", "#c9bb9c", 6) + sh(b, 12, 0.28) + pa(b, "#fffdf6", "#c9bb9c", 6);
    for (i = 0; i < 4; i++) s += ln("M" + (-54 + i * 36) + " " + (-84 - (i === 1 || i === 2 ? 22 : 0)) + " q9 12 18 0 M" + (-54 + i * 36) + " 56 q9 12 18 0 M" + (-54 + i * 36) + " 78 q9 12 18 0", "#dccfb2", 5);
    return s + flake(0, -24, 40, "#3f9fc6", 8, 12) + sh(rr(-80, 88, 160, 58, 22), 6, 0.24) + pa(rr(-80, 88, 160, 58, 22), RED, REDD, 6) + ln("M-52 98 V136 M-26 98 V138 M0 98 V138 M26 98 V138 M52 98 V136", REDD, 6, 'opacity="0.7"');
  }
  var SOLE = "M-124 -392 Q-134 -604 0 -612 Q134 -604 124 -392 Q120 -260 110 -150 L112 40 H-112 L-110 -150 Q-120 -260 -124 -392 Z";
  function boot() {                                        // cizma zhora, spicka hore, pata (0,0) = bod otacania
    var up = "M-107 -392 Q-115 -587 0 -595 Q115 -587 107 -392 Q103 -262 93 -150 L94 30 H-94 L-93 -150 Q-103 -262 -107 -392 Z", s, i, y, d = "";
    s = pa(SOLE, "#6a4326", "#432813", 7) + pa(up, BOOT, BOOTD, 7) + pa("M-109 -430 Q-108 -587 0 -595 Q108 -587 109 -430 Q0 -492 -109 -430 Z", "#e2951a", BOOTD, 6) + ln("M-100 -412 Q0 -472 100 -412", CREAM, 4, 'stroke-dasharray="12 9"') + ln("M-66 -536 Q-44 -566 -8 -571", "#ffe3a3", 13, 'opacity="0.85"') + ln("M-92 -360 Q-88 -250 -80 -170 M92 -360 Q88 -250 80 -170", CREAM, 4, 'stroke-dasharray="12 9" opacity="0.8"');
    s += pa("M-46 -424 Q0 -450 46 -424 L58 -130 H-58 Z", "#ffd98a", BOOTD, 5);
    for (i = 0; i < 4; i++) { y = -398 + i * 62; d += "M-64 " + y + " L64 " + (y + 44) + " M64 " + y + " L-64 " + (y + 44) + " "; }
    s += ln(d, "#8a5712", 24) + ln(d, "#fff6e4", 15); for (i = 0; i < 5; i++) s += ci(-66, -398 + i * 62, 9, "#fff6e4", "#8a5712", 5) + ci(66, -398 + i * 62, 9, "#fff6e4", "#8a5712", 5);
    var f = ""; for (i = 0; i < 17; i++) { var a = Math.PI * (i / 16); f += ci(-120 * Math.cos(a), -112 - 34 * Math.sin(a), 32, "#fffaf0", "#d9c8a4", 5); }
    s += sh("M-150 -124 Q0 -196 150 -124 Q160 -84 118 -72 H-118 Q-160 -84 -150 -124 Z", 8, 0.22) + f + pa("M-116 -112 Q0 -162 116 -112 L100 -84 H-100 Z", "#fffaf0");
    var leg = "M-106 -96 Q0 -138 106 -96 L196 760 H-196 Z"; s += sh(leg, -9, 0.22) + pa(leg, DEN, DEND, 8) + ln("M62 -106 Q92 300 120 740", "#f3c877", 5, 'stroke-dasharray="16 11"') + ln("M76 -100 Q108 300 138 740", DEND, 5) + ln("M-86 -40 q70 34 130 4 M-96 60 q60 30 110 10", DEND, 6, 'opacity="0.6"') + ln("M-60 -84 Q-74 200 -100 700", "#7fa9dc", 14, 'opacity="0.55"');
    return s;
  }
  function pedal(id, x, y, w, h, c, cd, cl, lab, fs, ly, fy, fk, e0, m0, mid, low) {   // mid = pasky pod stitkom, low = nozicka zdola (scena L)
    var s = "", bar = pa(rr(x - 25, y - h / 2 - 230, 50, 270, 14), "#a9bfce", "#6b8aa0", 6) + ln("M" + (x - 10) + " " + (y - h / 2 - 220) + " v190", "#dcebf5", 9, 'opacity="0.8"');
    s += sh(rr(-w / 2, -h / 2, w, h, 46), 20, 0.34) + pa(rr(-w / 2, -h / 2, w, h, 46), c, cd, 10) + ln("M" + (-w / 2 + 40) + " " + (-h / 2 + 20) + " H" + (w / 2 - 40), cl, 11, 'opacity="0.9"') + ln(rr(-w / 2 + 20, -h / 2 + 34, w - 40, h - 54, 28), cl, 5, 'opacity="0.55" stroke-dasharray="15 11"');
    s += mug(id + "f", 0, fy, fk, e0, m0) + (mid || "") + pa(rr(-w / 2 + 20, ly - fs * 0.92, w - 40, fs * 1.2, 20), cd) + tx(0, ly, fs, CREAM, lab);
    if (low) bar = pa(rr(x - 30, y + h / 2 - 40, 60, 100, 12), "#a9bfce", "#6b8aa0", 6);
    return bar + at(x, y, 0, 1, g(id + "w", g(id, s)));
  }
  function tape(id, x, y, L, r) {                          // vystrazna paska
    var i, s = "", w = 58; for (i = -8; i <= 8; i++) s += pa("M" + (i * 58 - 14) + " " + w / 2 + " l28 0 l36 " + (-w) + " l-28 0 Z", INK);
    return at(x, y, r, 1, g(id, sh(rr(-L / 2, -w / 2, L, w, 4), 10, 0.36) + '<clipPath id="' + id + 'c"><path d="' + rr(-L / 2, -w / 2, L, w, 4) + '"/></clipPath>' + pa(rr(-L / 2, -w / 2, L, w, 4), GOLD) + '<g clip-path="url(#' + id + 'c)">' + s + "</g>", 0));
  }
  function buildP() {
    var w = "", c = "", i, r = PF.rnd(12), D, V;
    w += sky(31, ["#4fabe2", "#7cc6ee", "#aadcf5", "#d6eef7", "#fff1cc", "#ffe0a0"], 30, 446, 742, 418, 42) + g("bi_cl", cloud(250, 330, 0.62, "#ffffff", "#dcecf8") + cloud(930, 210, 0.5, "#ffffff", "#dcecf8"));
    w += cut(ridge(5, 436, 84, 240), "#bcd6ec", null, 0, -7) + cut(ridge(9, 452, 48, 170), "#e3f0fa", null, 0, -7);
    for (i = 0; i < 40; i++) w += pine(-420 + i * 49 + r() * 20, 462, 26 + r() * 30, i % 3 ? "#3a7f88" : "#4b949b", "#ffffff");
    D = '<rect x="-3000" y="452" width="7000" height="2400" fill="#d3e6f5"/>' + pa("M-3000 470 Q540 450 4000 470 V520 Q540 480 -3000 530 Z", "#eaf4fc") + pa("M-3000 600 Q540 540 4000 600 V720 Q540 620 -3000 730 Z", "#bcd7ec");
    D += fan(-592, -478, SNOW) + fan(-592, -560, SNOWS) + fan(178, 262, SNOW) + fan(236, 262, SNOWS) + fan(-490, 190, ROADD) + fan(-484, 184, ROAD);
    D += fan(-300, -262, "#5e8ba6", 'opacity="0.6"') + fan(-120, -96, "#6fa6c2", 'opacity="0.55"') + fan(-46, 62, "#8fd0e8", 'opacity="0.42"') + fan(-8, 26, "#c9f1fb", 'opacity="0.5"') + fan(108, 128, "#6fa6c2", 'opacity="0.55"') + fan(-466, -452, "#f2f8fc") + fan(158, 168, "#f2f8fc");
    D += g("bi_Z1", rows(2, function () { return pa("M-142 100 h15 L-190 150 h-22 Z", GOLD) + star(74, 128, 17) + star(-46, 108, 12) + star(-300, 118, 16) + ln("M30 150 q34 -12 70 2 M-250 132 q30 -10 60 0", "#e9fbff", 5, 'opacity="0.8"'); }));
    D += '<clipPath id="bi_rc"><path d="M540 452 L-10108 2652 H4588 Z"/></clipPath><g clip-path="url(#bi_rc)">' + g("bi_gl", pa("M-300 440 H60 L-280 900 H-640 Z", "#ffffff", null, 0, 'opacity="0.8"') + pa("M120 440 H190 L-150 900 H-220 Z", "#ffffff", null, 0, 'opacity="0.65"'), 0) + '</g><g clip-path="url(#bi_rc)">' + g("bi_ref", [[566, 20, 4, 0], [580, 30, 5, 7], [597, 26, 5, -9], [616, 44, 6, 6], [638, 34, 6, -12], [661, 58, 8, 8], [688, 46, 8, -10]].map(function (q) { var x = 742 + q[3], y = q[0]; return pa("M" + (x - q[1]) + " " + y + " Q" + x + " " + (y - q[2] * 2) + " " + (x + q[1]) + " " + y + " Q" + x + " " + (y + q[2] * 2) + " " + (x - q[1]) + " " + y + " Z", "#ffe9a8", null, 0, 'opacity="0.92"'); }).join("")) + "</g>";     // prebliknutie ladu, odraz slnka
    V = beam(-590, 12, 28, STL, STLD) + beam(-590, 50, 60, STL, STLD) + beam(256, 12, 28, STL, STLD) + beam(256, 50, 60, STL, STLD) + beam(-590, -330, -306, STL, STLD) + beam(256, -330, -306, STL, STLD);
    V += g("bi_Z2", rows(2, function () { return pa("M248 8 h16 v92 h-16 Z M-598 8 h16 v92 h-16 Z", STL, STLD, 3) + pa("M243 2 h26 v9 h-26 Z M-603 2 h26 v9 h-26 Z", "#ffffff"); }));
    V += g("bi_Z3", rows(4, function () { return pa("M-604 -340 H-576 V100 H-604 Z", STL, STLD, 4) + pa("M242 -340 H270 V100 H242 Z", STL, STLD, 4) + ln("M-576 -230 L-470 -318 M242 -230 L136 -318", STLD, 15) + ln("M-576 -230 L-470 -318 M242 -230 L136 -318", STL, 9) + pa("M-616 -352 H282 V-306 H-616 Z", STL, STLD, 4) + pa("M-616 -340 H282 V-330 H-616 Z", STLL) + pa("M-622 -354 Q-400 -374 -180 -358 Q40 -372 288 -354 V-346 H-622 Z", "#ffffff"); }));
    // ---------- kabina: podlaha, dvere, konzola
    c += '<rect x="-900" y="900" width="2900" height="2300" fill="' + COG + '"/>' + pa("M-900 1480 Q540 1400 2000 1480 V3200 H-900 Z", "#d39a58");
    for (i = 0; i < 90; i++) { var qx = -60 + r() * 1200, qy = 1060 + r() * 860; c += ln("M" + f1(qx) + " " + f1(qy) + " l" + f1(8 + r() * 10) + " " + f1(-6 - r() * 8), i % 2 ? "#e0ac6d" : "#a96c33", 5, 'opacity="0.6"'); }
    c += cut("M108 1510 Q540 1440 972 1510 L1050 3000 H30 Z", MAT, MATD, 9, 12); for (i = 0; i < 12; i++) c += ln("M" + (128 - i * 5) + " " + (1560 + i * 62) + " Q540 " + (1496 + i * 62) + " " + (952 + i * 5) + " " + (1560 + i * 62), MATD, 9, 'opacity="0.75"');
    for (i = 0; i < 9; i++) c += ci(170 + r() * 740, 1570 + r() * 300, 7 + r() * 8, "#ffffff", "#c6dcf0", 3);                                   // sneh z ciziem
    c += sh("M-900 960 H58 Q104 1400 40 3000 H-900 Z", 0, 0.25, 16) + pa("M-900 960 H58 Q104 1400 40 3000 H-900 Z", "#f6e6c6", JACD, 7) + ln("M30 1040 Q72 1400 14 2600", COGD, 5, 'stroke-dasharray="18 12"') + sh("M2000 960 H1024 Q978 1400 1042 3000 H2000 Z", 0, 0.25, -16) + pa("M2000 960 H1024 Q978 1400 1042 3000 H2000 Z", "#f6e6c6", JACD, 7) + ln("M1052 1040 Q1008 1400 1068 2600", COGD, 5, 'stroke-dasharray="18 12"');
    // pedale
    c += pedal("bi_br", 262, 1244, 356, 268, RED, REDD, REDL, "BRAKE", 74, 108, -66, 0.92, "eo", "mb", tape("bi_x1", 0, 14, 430, -13) + tape("bi_x2", 0, 14, 430, 13)) + pedal("bi_ga", 858, 1222, 204, 366, GRN, GRND, GRNL, "GAS", 70, 156, -56, 0.8, "eo", "mb", tape("bi_x3", 0, 36, 290, -24) + tape("bi_x4", 0, 36, 290, 24));
    // cizma (tien zvlast: vzdialenost tiena = vyska nad pedalom)
    c += g("bi_bs", g("bi_bs2", at(560, 1806, 0, 1, pa(SOLE, "#14283a") + pa("M-150 -124 Q0 -196 150 -124 L196 760 H-196 Z", "#14283a")), 0.34)) + g("bi_bt", g("bi_bt2", at(560, 1806, 0, 1, boot())));
    var hit = ""; for (i = 0; i < 9; i++) hit += '<g transform="rotate(' + (-112 + i * 25) + ')">' + pa("M-15 -218 L0 -330 L15 -218 Z", CREAM, RED, 8) + "</g>"; c += g("bi_hit", at(286, 1246, 0, 1, hit), 0);
    // palubna doska + budiky
    var da = "M-900 770 Q100 690 540 690 Q980 690 2000 770 V1010 Q980 1062 540 1062 Q100 1062 -900 1010 Z";
    c += '<path d="M-900 1000 Q540 1120 2000 1000 V1064 Q540 1134 -900 1064 Z" fill="#5a3214" opacity="0.3"/>' + sh(da, 16, 0.3) + pa(da, "#a96830", "#7a4519", 9) + pa("M-900 770 Q100 690 540 690 Q980 690 2000 770 V806 Q980 728 540 728 Q100 728 -900 806 Z", COGL) + ln("M-300 826 Q200 756 540 756 Q880 756 1380 826", CREAM, 5, 'stroke-dasharray="20 14" opacity="0.85"') + ln("M-300 990 Q200 1032 540 1032 Q880 1032 1380 990", CREAM, 5, 'stroke-dasharray="20 14" opacity="0.6"');
    [[36, 850], [908, 850]].forEach(function (q) { c += pa(rr(q[0], q[1], 136, 92, 22), "#6f3f18", "#5a3214", 6); for (var z = 0; z < 3; z++) c += ln("M" + (q[0] + 22) + " " + (q[1] + 24 + z * 22) + " h92", COGL, 7, 'opacity="0.7"'); });
    c += cut("M322 906 Q322 742 540 742 Q758 742 758 906 Z", "#1f3a4d", "#12242f", 8, 8);
    [[420, 838], [660, 838]].forEach(function (q, z) { c += ci(q[0], q[1], 60, "#f3fafd", "#9cb8ca", 6); for (var a = 0; a <= 6; a++) { var an = (150 + a * 40) * Math.PI / 180; c += ln("M" + f1(q[0] + 42 * Math.cos(an)) + " " + f1(q[1] + 42 * Math.sin(an)) + " L" + f1(q[0] + 52 * Math.cos(an)) + " " + f1(q[1] + 52 * Math.sin(an)), a > 4 ? RED : INK, 6); }
      c += g("bi_nd" + z, ln("M" + q[0] + " " + q[1] + " L" + (q[0] - 6) + " " + (q[1] - 42), RED, 8)) + ci(q[0], q[1], 10, INK); });
    c += pa(rr(492, 772, 96, 92, 14), "#0f1f2a", "#4d7f9d", 4) + flake(540, 803, 24, ICE2, 6);
    // volant: veniec sa netoci (je kruhovy), toci sa stred v rovine volantu
    var EL = function (a, b, col, sw, dy, ex) { return '<ellipse cx="540" cy="' + (905 + (dy || 0)) + '" rx="' + a + '" ry="' + b + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '" ' + (ex || "") + "/>"; };
    var sp = pa("M-100 -46 L-318 -40 V58 L-104 74 Z M100 -46 L318 -40 V58 L104 74 Z M-62 90 L-46 318 H46 L62 90 Z", "#2f5068", "#152c3c", 8) + ci(0, 8, 138, "#f6e6c6", JACD, 9) + ci(0, 8, 104, "#fff6e4", "#dcc391", 5) + ln("M-46 8 h26 l40 -30 v60 l-40 -30 M40 -12 q14 20 0 40 M58 -26 q24 34 0 68", COGD, 11);
    c += g("bi_Wh", EL(335, 184, "#14283a", 64, 22, 'opacity="0.3"') + '<g transform="translate(540 905) scale(1 0.552)">' + g("bi_Wr", sp) + "</g>" + EL(335, 184, "#122634", 68) + EL(335, 184, "#2f5068", 52) + '<path d="M232 820 Q330 726 540 726 Q750 726 848 820" fill="none" stroke="#7fa8c2" stroke-width="10" stroke-linecap="round" opacity="0.8"/>' +
      g("bi_mL", at(212, 900, 74, 1, mitt())) + g("bi_mR", '<g transform="translate(1080 0) scale(-1 1)">' + at(212, 900, 74, 1, mitt()) + "</g>"));
    // sipka pohladu (kam chces ist)
    var ar = "M540 716 Q536 600 548 520"; c += g("bi_ar", ln(ar, CREAM, 46, 'stroke-dasharray="230" id="bi_a1"') + ln(ar, RED, 26, 'stroke-dasharray="230" id="bi_a2"') + g("bi_ah", pa("M488 536 L556 446 L604 548 L548 530 Z", RED, CREAM, 12), 0), 0);
    c += g("bi_hs", [0, 1, 2, 3, 4, 5, 6, 7].map(function (q) { var a = (q * 45 + 22) * Math.PI / 180; return star(540 + 430 * Math.cos(a), 905 + 270 * Math.sin(a), q % 2 ? 40 : 58, q % 2 ? GOLD : "#ffffff"); }).join(""), 0);
    svgScene("P", '<rect x="-900" y="-900" width="2900" height="3900" fill="#4fabe2"/>' + g("bi_Pr", g("bi_W", g("bi_Wy", w + D + V)) + g("bi_Cab", c)));
    P("bi_Pr", 540, 960); P("bi_W", 540, 700); P("bi_Cab", 540, 960); P("bi_bt", 560, 1806); P("bi_bs", 560, 1806, { tx: 26, ty: 44 }); P("bi_Wh", 540, 905); P("bi_mL", 212, 900); P("bi_mR", 868, 900);
    var ez2 = function (p) { return Math.pow(2, p) - 1; }, ez4 = function (p) { return (Math.pow(4, p) - 1) / 3; }, or = VX + " " + VY;   // log-zoom okolo ubeznika = rovnomerna jazda bez skoku
    loopTo("#bi_Z1,#bi_Z2", { scale: 1, svgOrigin: or }, { scale: 2, svgOrigin: or, ease: ez2 }, 0.56); loopTo("#bi_Z3", { scale: 1, svgOrigin: or }, { scale: 4, svgOrigin: or, ease: ez4 }, 1.12);
    yoyo("#bi_Wy", { rotation: -0.9, x: -9, svgOrigin: "540 700" }, { rotation: 0.9, x: 9, svgOrigin: "540 700" }, 2.4); yoyo("#bi_ref", { scaleX: 0.8, svgOrigin: "742 456" }, { scaleX: 1.15, svgOrigin: "742 456" }, 0.7); yoyo("#bi_cl", { x: -14 }, { x: 18 }, 9);
    yoyo("#bi_bt2", { y: 0, rotation: -0.7, svgOrigin: "560 1806" }, { y: 14, rotation: 0.9, svgOrigin: "560 1806" }, 0.92); yoyo("#bi_bs2", { y: 0, rotation: -0.7, svgOrigin: "560 1806" }, { y: 24, rotation: 0.9, svgOrigin: "560 1806" }, 0.92);
    yoyo("#bi_brw", { rotation: -1.4, svgOrigin: "0 -130" }, { rotation: 1.4, svgOrigin: "0 -130" }, 1.1); yoyo("#bi_gaw", { rotation: 1.6, svgOrigin: "0 -180" }, { rotation: -1.6, svgOrigin: "0 -180" }, 0.94);
    yoyo("#bi_nd0", { rotation: -22, svgOrigin: "420 838" }, { rotation: -8, svgOrigin: "420 838" }, 0.8); yoyo("#bi_nd1", { rotation: 24, svgOrigin: "660 838" }, { rotation: 38, svgOrigin: "660 838" }, 1.3);
  }
  function cam(t, d, s, x, y, e) { X("bi_Pr", { s: s, tx: x, ty: y }, t, d, e || "power2.inOut"); }
  function foot(t, d, r, h, s, ty, e) { var o = s || 1; X("bi_bt", { r: r, s: o, ty: ty || 0 }, t, d, e); X("bi_bs", { r: r, s: o, tx: 26 * h, ty: (ty || 0) + 44 * h }, t, d, e); }   // r = kam mieri, h = vyska nad pedalom (1 = ako na snimke 0)
  function wheel(t, d, r, e) { mv("bi_Wr", { rotation: r }, t, d, e); }

  // =====================================================================  T: koleso zblizka (hukot -> ticho)
  var GY = 1316;                                           // cesta
  function wave(seed, amp, n) { var r = PF.rnd(seed), d = "M-400 0", i; for (i = 1; i < n; i++) d += " L" + f1(-400 + i * 800 / n) + " " + f1((i % 2 ? -1 : 1) * amp * (0.35 + 0.65 * r()) * Math.sin(Math.PI * i / n + 0.05)); return d + " L400 0"; }
  function buildT() {
    var w = "", i, r = PF.rnd(41), t = "", d, x;
    w += '<rect x="-900" y="-900" width="2900" height="3900" fill="#cfe5f5"/>' + pa("M-900 1130 Q200 1080 700 1140 T2000 1120 V1500 H-900 Z", SNOW) + pa("M-900 1210 Q300 1170 900 1220 T2000 1200 V1500 H-900 Z", "#dcebf7");
    // cesta: drsny asfalt tecie dozadu; ladova platna pride zlava doprava na slovo "quiet"
    w += '<rect x="-900" y="' + GY + '" width="2900" height="1700" fill="' + ROAD + '"/>';
    d = ""; var st = ""; for (i = 0; i < 26; i++) { x = i * 21.6; d += ci(x, GY + 3, 10 + r() * 7, ROAD); } for (i = 0; i < 46; i++) st += pa("M" + f1(r() * 540) + " " + f1(GY + 26 + r() * 560) + " l" + f1(12 + r() * 22) + " " + f1(-6 - r() * 8) + " l" + f1(6 + r() * 12) + " " + f1(12 + r() * 12) + " l" + f1(-18 - r() * 14) + " " + f1(6 + r() * 8) + " Z", ["#6f93aa", "#26415a", "#89abc0", "#456a83"][i % 4]);
    var rep = ""; for (i = -2; i < 5; i++) rep += '<g transform="translate(' + i * 540 + ' 0)">' + d + st + "</g>"; w += g("bi_tR", rep);
    var ice = pa("M-1400 " + (GY - 14) + " H1980 Q2010 " + (GY - 12) + " 2020 " + (GY + 12) + " V3000 H-1400 Z", "#2b4d66") + el(540, GY + 118, 300, 112, "#1a3042", null, 0, 'opacity="0.55"');
    [[-40, 60], [190, 34], [760, 70], [930, 30], [1130, 60]].forEach(function (q) { ice += pa("M" + q[0] + " " + (GY + 20) + " q26 150 -10 300 q-26 160 14 330 h" + q[1] + " q-30 -170 0 -330 q34 -150 6 -300 Z", "#8fdcf2", null, 0, 'opacity="0.3"'); });
    ice += pa("M-1400 " + (GY - 16) + " H1980 Q2012 " + (GY - 12) + " 2022 " + (GY + 16) + " H-1400 Z", "#dff8ff", "#8fdcf2", 4) + pa("M-1400 " + (GY - 11) + " H1960 v7 H-1400 Z", "#ffffff");
    w += g("bi_tI", ice + g("bi_tg", star(150, GY + 90, 46) + star(890, GY + 60, 34) + star(300, GY + 330, 30) + star(770, GY + 350, 44) + star(60, GY + 420, 24)));
    // karoseria
    w += '<clipPath id="bi_tk"><rect x="-900" y="0" width="2900" height="1088"/></clipPath><g clip-path="url(#bi_tk)"><circle cx="540" cy="880" r="528" fill="#14283a"/></g>';
    var bd = "M-900 -900 H2000 V1092 H1022 A530 530 0 1 0 58 1092 H-900 Z"; w += sh(bd, 18, 0.3) + pa(bd, CAR, CARD, 9) + ln("M1012 1092 A514 514 0 1 0 68 1092", "#8a5f06", 18) + ln("M1040 1070 A540 540 0 1 0 40 1070", CARL, 12, 'opacity="0.9"');
    w += pa("M-900 300 Q540 236 2000 300 V330 Q540 266 -900 330 Z", CARL, null, 0, 'opacity="0.8"') + ln("M-900 344 Q540 280 2000 344", CARD, 6) + ln("M-70 -900 V1000", CARD, 9) + pa("M-900 1056 H30 V1092 H-900 Z M1050 1056 H2000 V1092 H1050 Z", "#2f4a5e") + cut("M930 372 Q1010 340 1200 352 V470 Q1010 486 930 440 Q912 404 930 372 Z", "#fffbe6", "#d6970c", 9, 8);
    w += pa("M180 -900 L-120 330 H40 L340 -900 Z M420 -900 L120 330 H170 L470 -900 Z", "#fff3bf", null, 0, 'opacity="0.35"');
    // koleso
    t = ""; for (i = 0; i < 40; i++) t += '<g transform="rotate(' + i * 9 + ')">' + pa(rr(-17, -452, 34, 52, 9), "#22384a", "#122430", 5) + "</g>";
    t += ci(0, 0, 424, "#30495c", "#152835", 9) + ci(0, 0, 398, "none", "#456478", 7); for (i = 0; i < 40; i++) t += '<g transform="rotate(' + (i * 9 + 4) + ')">' + ln("M0 -418 V-398", "#152835", 8) + "</g>";
    for (i = 0; i < 3; i++) t += '<g transform="rotate(' + (i * 120 + 20) + ')">' + flake(0, -346, 30, "#e9f8ff", 7) + ln("M-150 -311 A345 345 0 0 0 -262 -224", "#7f9db0", 13) + "</g>";
    t += ci(0, 0, 300, "#152835") + ci(0, 0, 288, "#c3d9e7", "#83a3b8", 8); for (i = 0; i < 10; i++) t += '<g transform="rotate(' + i * 36 + ')">' + pa("M-34 -270 Q0 -282 34 -270 L20 -214 Q0 -220 -20 -214 Z", "#274054", "#83a3b8", 5) + "</g>"; for (i = 0; i < 5; i++) t += '<g transform="rotate(' + (i * 72 + 18) + ')">' + ci(0, -240, 11, "#f4fafd", "#83a3b8", 5) + "</g>";
    w += g("bi_th", at(540, 880, 0, 1, g("bi_tw", t) + ci(0, 0, 200, "#83a3b8") + ci(0, -5, 196, "#f7fcff", "#9cb8ca", 7) + ln("M-140 -86 A168 168 0 0 1 -30 -164", "#ffffff", 16) + mug("bi_tf", 0, -26, 1.42, "eo", "mo")));
    // vibracie pri ceste
    var z = function (x, k) { return at(x, GY - 90, 0, 1, '<g transform="scale(' + k + ' 1)">' + ln("M0 -70 l34 28 l-34 28 l34 28 l-34 28", CREAM, 30) + ln("M0 -70 l34 28 l-34 28 l34 28 l-34 28", RED, 15) + ln("M62 -96 l42 38 l-42 38 l42 38 l-42 38", CREAM, 30) + ln("M62 -96 l42 38 l-42 38 l42 38 l-42 38", RED, 15) + "</g>"); };
    w += g("bi_tv", g("bi_tv1", z(150, -1)) + g("bi_tv2", z(930, 1)));
    // karta so zvukom
    var cd = pa(rr(-470, -84, 940, 168, 30), CREAM, INK, 9) + ln("M-270 0 H430", "#d9c8a4", 5, 'stroke-dasharray="10 14"');
    var spk = pa("M-432 -22 H-406 L-366 -56 V56 L-406 22 H-432 Z", INK, INK, 8);
    w += at(540, 420, 0, 1, g("bi_tc", sh(rr(-470, -84, 940, 168, 30), 14, 0.34) + cd + spk + g("bi_ts1", ln("M-344 -26 q18 26 0 52 M-322 -44 q34 44 0 88", RED, 11)) + g("bi_ts2", ln("M-340 -26 L-292 26 M-292 -26 L-340 26", RED, 15), 0) + at(78, 0, 0, 0.88, g("bi_tz", g("bi_tz1", ln(wave(3, 74, 34), RED, 14)) + g("bi_tz2", ln(wave(8, 66, 30), "#f08a2c", 10))) + g("bi_tq", ln("M-400 0 H400", ICED, 16), 0))));
    // stitok ICE
    w += at(240, 1180, -5, 1, g("bi_tl", sh(rr(-126, -72, 252, 144, 26), 12, 0.36) + pa("M60 64 L96 132 L-10 66 Z", "#ffffff", ICED, 9) + pa(rr(-126, -72, 252, 144, 26), "#ffffff", ICED, 10) + tx(0, 40, 112, "#1f7fa8", "ICE"), 0));
    svgScene("T", g("bi_Tr", w)); P("bi_Tr", 540, 960);
    mv("bi_tI", { x: 3400 }, 0); loopTo("#bi_tR", { x: 0 }, { x: -540 }, 0.44); loopTo("#bi_tw", { rotation: 0, svgOrigin: "0 0" }, { rotation: 360, svgOrigin: "0 0" }, 1.7);
    yoyo("#bi_th", { y: -5 }, { y: 5 }, 0.17); yoyo("#bi_tz1", { scaleY: 0.35, svgOrigin: "0 0" }, { scaleY: 1.05, svgOrigin: "0 0" }, 0.17); yoyo("#bi_tz2", { scaleY: -1, svgOrigin: "0 0" }, { scaleY: 0.9, svgOrigin: "0 0" }, 0.23);
    yoyo("#bi_tv1", { x: 0 }, { x: -26 }, 0.2); yoyo("#bi_tv2", { x: 26 }, { x: 0 }, 0.2); yoyo("#bi_tg", { opacity: 0.35 }, { opacity: 1 }, 0.8);
  }

  // =====================================================================  S: auto zhora (smyk, otocenie, rovna jazda)
  function carTop() {                                      // auto zhora, predok hore, stred (0,0), asi 300 x 600
    var s = "", body = "M-116 -290 Q0 -320 116 -290 Q150 -268 150 -196 V206 Q150 274 114 290 Q0 306 -114 290 Q-150 274 -150 206 V-196 Q-150 -268 -116 -290 Z";
    s += g("bi_cw1", pa(rr(-172, -214, 44, 104, 14), "#22384a", "#122430", 5)) + g("bi_cw2", pa(rr(128, -214, 44, 104, 14), "#22384a", "#122430", 5)) + pa(rr(-172, 116, 44, 104, 14), "#22384a", "#122430", 5) + pa(rr(128, 116, 44, 104, 14), "#22384a", "#122430", 5);
    s += pa(rr(-196, -112, 52, 34, 14), CAR, CARD, 6) + pa(rr(144, -112, 52, 34, 14), CAR, CARD, 6) + pa(body, CAR, CARD, 9) + pa("M-100 -276 Q0 -302 100 -276 L88 -140 Q0 -164 -88 -140 Z", CARL, CARD, 5) + ln("M-52 -282 L-42 -158 M52 -282 L42 -158", CARD, 6);
    s += pa("M-126 -262 q34 -26 62 -22 l-8 34 q-30 0 -50 16 Z M126 -262 q-34 -26 -62 -22 l8 34 q30 0 50 16 Z", "#fffbe6", CARD, 5);
    s += pa("M-122 -122 Q0 -168 122 -122 L98 -52 Q0 -78 -98 -52 Z", "#2f5068", "#152c3c", 7) + pa("M-88 -124 l44 -14 l-22 72 l-24 6 Z", "#8fc3dd", null, 0, 'opacity="0.7"') + pa("M-136 -86 L-110 -40 V132 L-136 172 Z M136 -86 L110 -40 V132 L136 172 Z", "#2f5068", "#152c3c", 5);
    // sklenena strecha: vidno vodicku, volant, sedadla
    s += pa(rr(-102, -48, 204, 190, 34), "#c4823f", "#152c3c", 8) + pa(rr(-90, 6, 84, 126, 26), "#e6b071", "#955a28", 5) + pa(rr(6, 6, 84, 126, 26), "#e6b071", "#955a28", 5);
    s += pa("M-92 40 Q-48 8 -4 40 L-10 104 H-86 Z", JAC, JACD, 5) + el(-48, -20, 40, 17, "none", "#1d3240", 11) + ln("M-84 58 L-82 -14 M-12 58 L-14 -14", JAC, 24) + ci(-82, -20, 15, "#fffdf6", "#c9bb9c", 5) + ci(-14, -20, 15, "#fffdf6", "#c9bb9c", 5);
    s += pa("M-88 84 Q-104 26 -48 22 Q8 26 -8 84 Q-48 104 -88 84 Z", "#7d3a20", "#5a2614", 5) + ci(-48, 54, 36, RED, REDD, 6) + ln("M-78 54 A30 30 0 0 1 -18 54", REDL, 6) + ci(-48, 50, 18, "#ffffff", "#d5dfe8", 5);
    s += pa(rr(-102, -48, 204, 190, 34), "#bfe9f7", null, 0, 'opacity="0.16"') + pa("M22 -44 h44 l-70 182 h-44 Z", "#ffffff", null, 0, 'opacity="0.28"');
    s += pa("M-100 156 Q0 178 100 156 L116 214 Q0 238 -116 214 Z", "#2f5068", "#152c3c", 7) + pa("M46 164 l26 -4 l12 52 l-28 6 Z", "#8fc3dd", null, 0, 'opacity="0.6"');
    s += g("bi_cb", [-1, 1].map(function (q) { return pa("M" + q * 134 + " 286 L" + q * 196 + " 474 Q" + q * 108 + " 512 " + q * 14 + " 474 L" + q * 60 + " 286 Z", "#ff6a4a", null, 0, 'opacity="0.38"') + pa("M" + q * 122 + " 286 L" + q * 156 + " 408 Q" + q * 104 + " 432 " + q * 50 + " 408 L" + q * 72 + " 286 Z", "#ffb199", null, 0, 'opacity="0.55"'); }).join(""), 0) + pa("M-132 262 h64 q6 26 -14 28 q-46 -4 -50 -28 Z M132 262 h-64 q-6 26 14 28 q46 -4 50 -28 Z", "#ff5a43", REDD, 5);
    return s;
  }
  function treeTop(x, y, k, seed) { var s = "", i, d = "", R = [92, 66, 38], j; for (j = 0; j < 3; j++) { d = ""; for (i = 0; i <= 20; i++) { var a = i * Math.PI / 10 + j * 0.3 + seed, q = R[j] * (i % 2 ? 0.74 : 1); d += (i ? " L" : "M") + f1(q * Math.cos(a)) + " " + f1(q * Math.sin(a)); } s += (j ? "" : sh(d + " Z", 16, 0.28, 12)) + pa(d + " Z", ["#3a7f88", "#5aa3a8", "#ffffff"][j]); } return at(x, y, 0, k, s); }
  function buildS() {
    var w = "", i, r = PF.rnd(23), y, x, L = 640, u = "", d, n;
    w += '<rect x="-900" y="-900" width="2900" height="3900" fill="#e9f3fb"/>' + '<rect x="96" y="-900" width="888" height="3900" fill="#27445a"/><rect x="112" y="-900" width="856" height="3900" fill="#35607c"/>';
    [[190, 60, 0.3], [330, 26, 0.3], [560, 110, 0.26], [720, 24, 0.4], [860, 50, 0.28]].forEach(function (q) { w += pa("M" + q[0] + " -900 h" + q[1] + " v3900 h" + -q[1] + " Z", ICE2, null, 0, 'opacity="' + q[2] + '"'); });
    // jeden opakujuci sa kus cesty (vyska L): zaveje, stromy, ciary, trblietky
    var bank = function (x0, dir) { d = "M" + (x0 - dir * 700) + " 0"; d = "M" + x0 + " 0"; for (n = 1; n <= 16; n++) d += " Q" + f1(x0 + dir * (n % 2 ? 34 : 14)) + " " + f1((n - 0.5) * L / 16) + " " + x0 + " " + f1(n * L / 16); return d + " L" + (x0 - dir * 760) + " " + L + " V0 Z"; };
    u += pa(bank(118, 1), "#27445a", null, 0, 'opacity="0.3" transform="translate(12 6)"') + pa(bank(110, 1), SNOW) + pa(bank(970, -1), "#27445a", null, 0, 'opacity="0.22" transform="translate(-6 8)"') + pa(bank(972, -1), SNOW) + pa(bank(74, 1), "#dcebf7") + pa(bank(1008, -1), "#dcebf7");
    u += pa(rr(300, 40, 20, 170, 6), GOLD, null, 0, 'opacity="0.9"') + pa(rr(300, 360, 20, 170, 6), GOLD, null, 0, 'opacity="0.9"');
    u += star(196, 300, 34) + star(880, 120, 40) + star(760, 520, 28) + star(430, 590, 26) + ln("M640 260 q30 60 -6 130 M210 520 q24 50 0 100 M900 330 q-30 60 0 120", "#dff8ff", 8, 'opacity="0.7"');
    u += treeTop(-30, 130, 0.9, 1) + treeTop(24, 470, 0.72, 2) + treeTop(1092, 250, 0.95, 3) + treeTop(1050, 560, 0.66, 0.5);
    var rep = ""; for (i = -3; i < 5; i++) rep += '<g transform="translate(0 ' + i * L + ')">' + u + "</g>"; w += g("bi_sZ", rep);
    // sucha cesta (pride zhora pri "let the car roll")
    var dry = '<rect x="112" y="-4200" width="856" height="4200" fill="#7f95a3"/>'; for (i = 0; i < 150; i++) { x = 130 + r() * 810; y = -30 - r() * 4100; dry += pa("M" + f1(x) + " " + f1(y) + " l14 -8 l10 12 l-16 8 Z", i % 2 ? "#667d8c" : "#9bafbb"); }
    dry += pa("M112 0 " + [0, 1, 2, 3, 4, 5, 6, 7].map(function (q) { return "l54 " + (q % 2 ? -26 : 26) + " l53 " + (q % 2 ? 26 : -26); }).join(" ") + " V-60 H112 Z", "#7f95a3") + pa("M124 -4200 h18 v4200 h-18 Z M938 -4200 h18 v4200 h-18 Z", "#ffffff"); for (i = 0; i < 14; i++) dry += pa(rr(300, -240 - i * 320, 24, 190, 6), GOLD);
    w += g("bi_sD", dry);
    // stopy: sucha rovna jazda / smyk / otocky
    var tr = function (id, d2, len) { return ln(d2, "#e9fbff", 30, 'id="' + id + 'a" opacity="0.5" stroke-dasharray="' + len + '"') + ln(d2, "#ffffff", 9, 'id="' + id + 'b" opacity="0.9" stroke-dasharray="' + len + '"'); };
    w += g("bi_st1", tr("bi_k1", "M430 2100 C430 1700 440 1480 470 1300 S600 1000 640 860", 1500) + tr("bi_k2", "M700 2100 C700 1760 700 1560 730 1400 S850 1180 890 1040", 1500), 0);
    w += g("bi_st2", tr("bi_k3", "M560 2100 C560 1700 420 1500 330 1240 C240 960 420 700 620 760 C820 820 840 1080 660 1160 C520 1220 420 1120 440 1000", 3000), 0);
    // auto
    var car = sh("M-116 -290 Q0 -320 116 -290 Q150 -268 150 -196 V206 Q150 274 114 290 Q0 306 -114 290 Q-150 274 -150 206 V-196 Q-150 -268 -116 -290 Z", 34, 0.36, 22) + carTop();
    w += g("bi_sc", at(540, 960, 0, 1, g("bi_sc2", car)));
    // striekajuci lad pri smyku
    var sp = ""; for (i = 0; i < 16; i++) { x = -150 + r() * 220; y = r() * 260; sp += pa("M" + f1(x) + " " + f1(y) + " l" + f1(16 + r() * 22) + " " + f1(-8 - r() * 14) + " l" + f1(4 + r() * 10) + " " + f1(18 + r() * 14) + " Z", i % 3 ? "#ffffff" : ICE2, ICED, 3); } w += g("bi_sq", at(300, 1150, 0, 1, sp), 0);
    // sipky otacania
    var ro = function (rot) { return '<g transform="rotate(' + rot + ')">' + ln("M-330 -190 A380 380 0 0 1 150 -350", CREAM, 54) + ln("M-330 -190 A380 380 0 0 1 150 -350", RED, 32) + pa("M128 -430 L262 -298 L82 -262 Z", RED, CREAM, 14) + "</g>"; };
    w += g("bi_sr", at(540, 960, 0, 1, g("bi_sr2", ro(0) + ro(180))), 0);
    svgScene("S", g("bi_Sr", w)); P("bi_Sr", 540, 960); P("bi_sc", 540, 960);
    loopTo("#bi_sZ", { y: 0 }, { y: L }, 0.56); yoyo("#bi_sc2", { x: -3, rotation: -0.5, svgOrigin: "0 0" }, { x: 3, rotation: 0.5, svgOrigin: "0 0" }, 0.5);
    mv("bi_sD", { y: -400 }, 0);
  }
  function trail(id, len, t, d, e) { [id + "a", id + "b"].forEach(function (q) { FT("#" + q, { attr: { "stroke-dashoffset": len } }, { attr: { "stroke-dashoffset": 0 }, duration: d, ease: e || "power2.out", immediateRender: false }, t); }); }

  // =====================================================================  C: rez cestou, ciru vrstvu ladu zdvihne a pozera cez nu
  var HC = null, SLV = { down: ["M418 896 Q350 880 286 958", "M662 896 Q730 880 794 958"], up: ["M418 900 Q300 1012 196 934", "M662 900 Q780 1012 884 934"] };
  function buildC() {
    var w = "", i, r = PF.rnd(57), x, y, b = "";
    w += sky(77, ["#79c3ec", "#98d3f2", "#b8e2f7", "#d9f0fa", "#fff0cb"], 150, 860, 0) + cut(ridge(15, 820, 170, 330), "#b4d0e9", null, 0, -8) + cut(ridge(19, 905, 90, 240), "#d8e9f6", null, 0, -8);
    [[-10, 960, 250], [92, 985, 330], [214, 950, 210], [1090, 960, 260], [985, 990, 340], [866, 950, 220]].forEach(function (q, k) { w += pine(q[0], q[1], q[2], k % 2 ? "#3a7f88" : "#4b949b", "#ffffff"); });
    w += cut("M-900 950 Q300 910 800 962 T2000 940 V3000 H-900 Z", SNOW, "#c6dcf0", 5, -8) + pa("M-900 1500 Q300 1440 900 1510 T2000 1480 V3000 H-900 Z", "#dfecf8") + snowfall("bi_sn1", 5, 20, 0, 1080);
    w += g("bi_chw", '<g transform="translate(540 1161) scale(1.24) translate(-540 -1100)">' + g("bi_ch", "") + "</g>");
    // kus cesty: vrch, asfalt, strk, zem
    var front = "M60 1140 H1020 V1770 Q1020 1800 990 1800 H90 Q60 1800 60 1770 Z";
    b += el(540, 1806, 520, 34, "#14283a", null, 0, 'opacity="0.22"') + sh("M150 1026 H930 L1020 1140 H60 Z", -8, 0.18) + pa("M150 1026 H930 L1020 1140 H60 Z", "#2f5068", "#1b3344", 7);
    [[232, 0], [500, 0], [768, 0]].forEach(function (q) { var a = q[0], k = (a + 40 - 540) * 0.05; b += pa("M" + (a - k * 0.2) + " 1072 h92 l" + f1(6 + k * 0.4) + " 26 h-98 Z", GOLD, "#d29a13", 4); });
    b += '<clipPath id="bi_fc"><path d="' + front + '"/></clipPath>' + pa(front, ROAD, "#1b3344", 7) + '<g clip-path="url(#bi_fc)">';
    for (i = 0; i < 64; i++) { x = 60 + r() * 960; y = 1160 + r() * 300; var q0 = 12 + r() * 24; b += pa("M" + f1(x) + " " + f1(y) + " l" + f1(q0) + " " + f1(-q0 * 0.5) + " l" + f1(q0 * 0.8) + " " + f1(q0 * 0.7) + " l" + f1(-q0 * 0.7) + " " + f1(q0 * 0.7) + " l" + f1(-q0 * 0.9) + " " + f1(-q0 * 0.2) + " Z", ["#6f93aa", "#26415a", "#8fb0c4", "#4b7088"][i % 4]); }
    b += pa("M0 1490 q90 -22 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 V1900 H0 Z", "#b9a48b", "#8d7860", 6); for (i = 0; i < 46; i++) { x = 60 + r() * 960; y = 1510 + r() * 130; b += el(x, y, 16 + r() * 18, 12 + r() * 10, ["#d8c8b0", "#94806a", "#c9b69b", "#7d6a57"][i % 4], "#7d6a57", 3); }
    b += pa("M0 1660 q90 20 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 V1900 H0 Z", "#8b5a38", "#6b4326", 6); for (i = 0; i < 26; i++) b += ci(70 + r() * 940, 1690 + r() * 100, 5 + r() * 9, i % 2 ? "#a97548" : "#6b4326"); b += "</g>";
    // lad na ceste (kym lezi, vidno len slaby lesk)
    b += g("bi_il", pa("M150 1018 H930 L1022 1132 H58 Z", ICE, null, 0, 'opacity="0.13"') + pa("M58 1130 H1022 V1146 H58 Z", ICE, null, 0, 'opacity="0.35"') + g("bi_ig", star(236, 1052, 26) + star(846, 1096, 32) + star(610, 1040, 20)));
    w += g("bi_bk", b);
    // rukavy + tabula ladu + rukavice
    ["L", "R"].forEach(function (k, z) { CUR["bi_s" + k + "1"] = CUR["bi_s" + k + "2"] = SLV.down[z]; w += '<path id="bi_s' + k + '1" d="' + SLV.down[z] + '" fill="none" stroke="' + JACD + '" stroke-width="106" stroke-linecap="round"/><path id="bi_s' + k + '2" d="' + SLV.down[z] + '" fill="none" stroke="' + JAC + '" stroke-width="92" stroke-linecap="round"/>'; });
    var pn = rr(205, 512, 670, 452, 44);
    w += g("bi_pn", g("bi_pn2", pa(pn, ICE2, null, 0, 'opacity="0.12"') + '<clipPath id="bi_pc"><path d="' + pn + '"/></clipPath><g clip-path="url(#bi_pc)">' + pa("M300 480 H420 L230 1000 H110 Z M470 480 H510 L320 1000 H280 Z", "#ffffff", null, 0, 'opacity="0.38"') + g("bi_pg", pa("M-60 480 H90 L-100 1000 H-250 Z", "#ffffff", null, 0, 'opacity="0.7"')) + "</g>" + ln(pn, "#6fc7e6", 20) + ln(pn, "#ffffff", 11) + star(262, 566, 46) + star(822, 900, 40) + star(806, 560, 24)), 0);
    w += g("bi_cL", at(296, 1030, 8, 0.92, mitt(1))) + g("bi_cR", '<g transform="translate(1080 0) scale(-1 1)">' + at(296, 1030, 8, 0.92, mitt(1)) + "</g>");
    // pohlad ocami cez lad na cestu
    var vi = "M478 796 L522 1084 M602 796 L558 1084"; w += g("bi_vi", ln(vi, CREAM, 30, 'id="bi_v1" stroke-dasharray="292"') + ln(vi, "#ff7a2c", 16, 'id="bi_v2" stroke-dasharray="292"') + g("bi_vh", pa("M484 1066 H596 L540 1136 Z", "#ff7a2c", CREAM, 10), 0), 0);
    // tabula s nazvom
    w += at(540, 236, 0, 1, g("bi_sgw", g("bi_sg", ln("M-300 -110 V-900 M300 -110 V-900", "#8b5a38", 12) + sh(rr(-440, -112, 880, 212, 34), 16, 0.34) + pa(rr(-440, -112, 880, 212, 34), CREAM, INK, 11) + ci(-300, -86, 11, INK) + ci(300, -86, 11, INK) +
      g("bi_wB", tx(-134, 50, 136, INK, "BLACK")) + g("bi_wC", tx(-134, 50, 136, ICE, "CLEAR", "stroke:#1f8fbd;stroke-width:17px;paint-order:stroke;stroke-linejoin:round"), 0) + tx(278, 50, 136, "#1f8fbd", "ICE") + g("bi_wx", ln("M-372 30 L104 -22", CREAM, 32, 'id="bi_wx1" stroke-dasharray="480"') + ln("M-372 30 L104 -22", RED, 22, 'id="bi_wx2" stroke-dasharray="480"'), 0))));
    svgScene("C", g("bi_Cr", w)); P("bi_Cr", 540, 960); P("bi_pn", 540, 738, { sx: 1.14, sy: 0.2, ty: 344 }); P("bi_cL", 296, 1030, { sy: -1, ty: 44, tx: -14 }); P("bi_cR", 784, 1030, { sy: -1, ty: 44, tx: 14 });
    HC = PF.charBiped(Object.assign({ id: "biH" }, HERO)); document.getElementById("bi_ch").appendChild(document.getElementById("biH_float"));
    [].forEach.call(document.getElementById("biH_float").querySelectorAll("path"), function (q) { var d = q.getAttribute("d") || ""; if (d.indexOf("M390 730 C 348 850") === 0) q.setAttribute("d", "M390 730 C 346 800 344 880 380 930 C 424 940 436 880 446 800 Z"); if (d.indexOf("M690 730 C 732 850") === 0) q.setAttribute("d", "M690 730 C 734 800 736 880 700 930 C 656 940 644 880 634 800 Z"); });   // kratsie vlasy: konceky by trcali spod rukavov ["_shadow", "_legs", "_armL", "_armR"].forEach(function (q) { S("#biH" + q, { opacity: 0 }, 0); });
    var hat = pa("M374 742 Q360 566 540 560 Q720 566 706 742 Z", RED, REDD, 7) + ln("M430 610 Q404 660 402 700 M486 580 Q468 640 466 700 M594 580 Q612 640 614 700 M650 610 Q676 660 678 700", REDD, 6, 'opacity="0.55"') + ln("M420 640 Q440 600 480 586", REDL, 11);
    for (i = 0; i < 12; i++) hat += ci(540 + 38 * Math.cos(i * Math.PI / 6), 548 + 34 * Math.sin(i * Math.PI / 6), 21, "#ffffff", "#c9d8e6", 5); hat += ci(540, 548, 38, "#ffffff") + ln("M516 536 q10 -14 26 -14 M540 566 q16 0 24 -12", "#c9d8e6", 5);
    hat += sh(rr(364, 692, 352, 70, 30), 7, 0.22) + pa(rr(364, 692, 352, 70, 30), "#ffffff", "#c9d8e6", 6); for (i = 0; i < 10; i++) hat += ln("M" + (396 + i * 32) + " 704 v46", "#c9d8e6", 6);
    document.getElementById("biH_head").insertAdjacentHTML("beforeend", hat);
    face(HC, 0, "eyesN", "mO", 0, 0, 0, -4, 0.01);
    yoyo("#bi_chw", { y: -4 }, { y: 5 }, 1.7); loopTo("#bi_sn1", { y: 0 }, { y: 1920 }, 7.5); yoyo("#bi_ig", { opacity: 0.15 }, { opacity: 1 }, 1.3); yoyo("#bi_sg", { rotation: -1.1, svgOrigin: "0 -500" }, { rotation: 1.1, svgOrigin: "0 -500" }, 2.1);
    yoyo("#bi_pn2", { rotation: -0.8, svgOrigin: "540 738" }, { rotation: 0.8, svgOrigin: "540 738" }, 1.3); loopTo("#bi_pg", { x: 0 }, { x: 1250 }, 1.5); mv("bi_sgw", { y: -560 }, 0);
  }
  function sleeves(to, t, d, e) { ["L", "R"].forEach(function (k, z) { morph("bi_s" + k + "1", SLV[to][z], t, d, e); morph("bi_s" + k + "2", SLV[to][z], t, d, e); }); }

  // =====================================================================  B: most zboku, studeny vzduch zhora aj zdola
  var DK = 852, DB = 1026;                                  // vrch a spodok mostovky
  function carSide() {                                     // auto zboku, predok vpravo, stred kolies y 42
    var s = "", body = "M-158 44 L-160 2 Q-158 -26 -126 -30 L-92 -34 Q-62 -96 -18 -100 H46 Q78 -98 108 -36 L146 -26 Q166 -18 164 10 V44 Z";
    s += sh(body, 9, 0.28, 6) + pa(body, CAR, CARD, 8) + pa("M-72 -36 Q-50 -80 -16 -84 H4 V-36 Z M18 -84 H42 Q62 -80 86 -36 H18 Z", "#bfe6f7", "#2f5068", 6) + ln("M-150 -4 H156", CARL, 8, 'opacity="0.9"') + ln("M11 -34 V40", CARD, 5) + ln("M24 0 h22", CARD, 8);
    s += '<clipPath id="bi_bw"><path d="M18 -84 H42 Q62 -80 86 -36 H18 Z"/></clipPath><g clip-path="url(#bi_bw)">' + ci(40, -46, 19, "#efc09a", "#cc9268", 3) + pa("M20 -52 Q20 -74 41 -74 Q62 -74 60 -52 Z", RED, REDD, 3) + ci(50, -45, 3.4, INK) + "</g>" + ci(40, -76, 7, "#ffffff", "#c9d8e6", 2);
    s += pa("M150 -8 h14 v18 h-12 Z", "#fffbe6", CARD, 4) + pa("M-160 -8 h12 v18 h-12 Z", "#ff5a43", REDD, 4) + pa("M-164 32 H168 V48 H-164 Z", "#2f4a5e");
    ["bi_bv1", "bi_bv2"].forEach(function (q, z) { s += at(z ? 98 : -92, 46, 0, 1, g(q, ci(0, 0, 33, "#22384a", "#122430", 5) + ci(0, 0, 18, "#c3d9e7", "#83a3b8", 4) + ln("M-15 0 H15 M0 -15 V15", "#83a3b8", 5))); });
    return s;
  }
  function gustArrow(x, y, k, up) { return at(x, y, up ? 180 : 0, k, sh("M-46 -150 H46 V24 H98 L0 142 L-98 24 H-46 Z", up ? -12 : 12, 0.24) + pa("M-46 -150 H46 V24 H98 L0 142 L-98 24 H-46 Z", ICE, "#ffffff", 16) + pa("M-46 -150 H46 V24 H98 L0 142 L-98 24 H-46 Z", "none", ICED, 6) + flake(0, -58, 34, ICED, 8, 0) + ln("M-26 40 L0 82 L26 40", ICED, 11)); }
  function windy(id, x, y, k, m0) {                         // fukajuci oblak s tvarou
    return at(x, y, 0, k, g(id, sh("M-196 60 q-70 -6 -62 -64 q10 -48 66 -42 q22 -72 104 -58 q58 -58 122 -6 q82 -18 92 54 q66 12 44 72 q-12 42 -62 44 Z", 14, 0.26) + pa("M-196 60 q-70 -6 -62 -64 q10 -48 66 -42 q22 -72 104 -58 q58 -58 122 -6 q82 -18 92 54 q66 12 44 72 q-12 42 -62 44 Z", "#ffffff", "#a9cfe8", 8) + '<clipPath id="' + id + 'k"><path d="M-196 60 q-70 -6 -62 -64 q10 -48 66 -42 q22 -72 104 -58 q58 -58 122 -6 q82 -18 92 54 q66 12 44 72 q-12 42 -62 44 Z"/></clipPath><g clip-path="url(#' + id + 'k)">' + pa("M-290 40 Q-190 6 -60 34 Q60 2 220 30 V90 H-290 Z", "#d3e8f6") + "</g>" + pa("M-196 60 q-70 -6 -62 -64 q10 -48 66 -42 q22 -72 104 -58 q58 -58 122 -6 q82 -18 92 54 q66 12 44 72 q-12 42 -62 44 Z", "none", "#a9cfe8", 8) + mug(id + "f", -34, -44, 0.84, "eo", m0 || "mo")));
  }
  function buildB() {
    var w = "", i, r = PF.rnd(88), x, y, s;
    w += sky(91, ["#2f86b4", "#4a9fc9", "#6bb6da", "#93cde9", "#c4e6f5"], 120, 800, 0) + cut(ridge(33, 800, 190, 300), "#7fb3d3", null, 0, -8) + cut(ridge(37, 880, 110, 230), "#a9d0e6", null, 0, -8);
    for (i = 0; i < 24; i++) w += pine(-60 + i * 52 + r() * 24, 930 + r() * 20, 90 + r() * 70, i % 2 ? "#3a7f88" : "#4b949b", "#ffffff");
    // roklina: vzduch pod mostom, rieka
    w += pa("M-900 930 Q300 890 900 936 T2000 920 V3000 H-900 Z", "#8fbfda") + pa("M-900 1080 Q300 1020 1000 1090 T2000 1070 V3000 H-900 Z", "#6ea7c8") + pa("M-900 1290 Q300 1230 1000 1300 T2000 1280 V3000 H-900 Z", "#5593b8");
    w += '<rect x="-900" y="1730" width="2900" height="1300" fill="#2f6f95"/>' + g("bi_bz", [0, 1, 2, 3].map(function (q) { var d = "M-600 " + (1760 + q * 46); for (var n = 0; n < 30; n++) d += " q40 " + (n % 2 ? 14 : -14) + " 80 0"; return ln(d, q % 2 ? "#8fcbe6" : "#c9ecf8", 7, 'opacity="0.75"'); }).join(""));
    w += pa("M250 1760 l70 -12 l54 16 l-20 20 l-90 4 Z M700 1810 l80 -10 l40 18 l-30 18 l-96 -4 Z", "#eef9ff", "#a9cfe8", 4) + snowfall("bi_sn2", 6, 26, 0, 1080);
    // brehy: zem drzi teplo (hneda, teple vlnky)
    var bank = function (dir) { var X0 = function (v) { return f1(dir > 0 ? v : 1080 - v); }, d = "M" + X0(-900) + " 856 H" + X0(158) + " L" + X0(150) + " 1040 Q" + X0(128) + " 1200 " + X0(92) + " 1320 Q" + X0(70) + " 1480 " + X0(20) + " 1640 L" + X0(-20) + " 1900 V3000 H" + X0(-900) + " Z", b = sh(d, 12, 0.28, 14 * dir) + pa(d, "#9a633c", "#6b4326", 8);
      b += '<clipPath id="bi_bk' + (dir > 0 ? 1 : 2) + '"><path d="' + d + '"/></clipPath><g clip-path="url(#bi_bk' + (dir > 0 ? 1 : 2) + ')">' + pa("M" + X0(-900) + " 1010 Q" + X0(0) + " 980 " + X0(260) + " 1030 V1130 Q" + X0(0) + " 1080 " + X0(-900) + " 1120 Z", "#b57a4c") + pa("M" + X0(-900) + " 1240 Q" + X0(0) + " 1200 " + X0(260) + " 1260 V1400 Q" + X0(0) + " 1330 " + X0(-900) + " 1380 Z", "#7d4c2c") + pa("M" + X0(-900) + " 1520 Q" + X0(0) + " 1480 " + X0(260) + " 1540 V1660 Q" + X0(0) + " 1600 " + X0(-900) + " 1650 Z", "#b57a4c");
      for (i = 0; i < 14; i++) b += el(+X0(r() * 130), 930 + r() * 640, 9 + r() * 13, 7 + r() * 9, i % 2 ? "#c99a6d" : "#6b4326"); b += "</g>";
      b += pa("M" + X0(-900) + " 836 H" + X0(166) + " V876 H" + X0(-900) + " Z", "#5c7686", "#2c4252", 6) + pa("M" + X0(-900) + " 878 H" + X0(150) + " Q" + X0(140) + " 904 " + X0(110) + " 896 Q" + X0(70) + " 916 " + X0(30) + " 898 Q" + X0(-10) + " 912 " + X0(-60) + " 900 H" + X0(-900) + " Z", SNOW); return b; };
    // nosna konstrukcia (za autom)
    var tr = "M150 848 L248 640 H832 L930 848 M248 640 V848 M394 640 V848 M540 640 V848 M686 640 V848 M832 640 V848 M248 848 L394 640 M394 848 L540 640 M686 848 L540 640 M832 848 L686 640";
    var bridge = sh("M246 626 H834 V652 H246 Z", 10, 0.24) + ln(tr, STLD, 30) + ln(tr, STL, 19) + ln("M250 634 H830", STLL, 6) + pa("M240 628 Q300 604 380 618 Q470 600 560 616 Q650 602 730 618 Q800 604 842 628 Z", "#ffffff"); [248, 394, 540, 686, 832].forEach(function (q) { bridge += ci(q, 640, 17, STLL, STLD, 6); });
    bridge += g("bi_bc", at(400, 794, 0, 1.12, carSide()));
    // mostovka s tvarou
    var dk = "M118 " + DK + " H962 V" + (DB - 24) + " Q962 " + DB + " 938 " + DB + " H142 Q118 " + DB + " 118 " + (DB - 24) + " Z"; bridge += sh(dk, 18, 0.32) + pa(dk, STL, STLD, 9) + pa("M118 " + DK + " H962 V" + (DK + 26) + " H118 Z", "#3c5666", "#23384a", 5) + pa("M126 " + (DB - 34) + " H954 V" + (DB - 24) + " H126 Z", STLD, null, 0, 'opacity="0.55"') + ln("M140 " + (DK + 44) + " H940", STLL, 7, 'opacity="0.8"');
    for (i = 0; i < 8; i++) { x = 158 + i * 109; if (x < 400 || x > 680) bridge += ci(x, DK + 74, 9, STLL, STLD, 4) + ci(x, DB - 52, 9, STLL, STLD, 4); }
    bridge += g("bi_bf_s", mug("bi_bf", 540, DK + 70, 0.92, "eo", "ms"));
    // cencule + ladova poleva len na moste
    s = ""; var s2 = ""; for (i = 0; i < 19; i++) { x = 142 + i * 44 + r() * 8; var L = 54 + r() * 92, wd = 13 + r() * 6, ic = pa("M" + f1(x - wd) + " " + (DB - 6) + " H" + f1(x + wd) + " L" + f1(x + 2) + " " + f1(DB + L) + " Z", ICE, ICED, 4) + ln("M" + f1(x - wd * 0.35) + " " + (DB + 6) + " L" + f1(x - 1) + " " + f1(DB + L * 0.55), "#ffffff", 5); if (i % 2) s += ic; else s2 += ic; }
    bridge += g("bi_bi1", s) + g("bi_bi2", s2);
    var gl = "M110 " + (DK - 20) + " Q300 " + (DK - 30) + " 540 " + (DK - 22) + " T970 " + (DK - 20) + " V" + (DK + 20) + " q-14 42 -28 0 q-16 26 -34 0 q-14 62 -30 0 q-26 18 -60 0 q-16 38 -32 0 q-30 16 -66 0 L330 " + (DK + 20) + " q-16 48 -32 0 q-24 18 -52 0 q-14 34 -30 0 q-22 20 -46 0 q-16 56 -32 0 H110 Z";
    bridge += g("bi_bg", pa(gl, ICE, ICED, 6) + ln("M126 " + (DK - 12) + " H954", "#ffffff", 8) + star(210, DK - 10, 34) + star(880, DK - 8, 42) + star(640, DK - 12, 26), 0);
    // medaila 1ST
    s = ""; for (i = 0; i < 16; i++) s += '<g transform="rotate(' + i * 22.5 + ')">' + pa("M-26 -96 Q0 -138 26 -96 Z", i % 2 ? RED : "#c5301f", REDD, 4) + "</g>"; bridge += at(798, 700, 6, 1, g("bi_bm", sh("M-48 70 L-76 196 L-34 172 L-14 206 L4 84 Z M48 70 L76 196 L34 172 L14 206 L-4 84 Z", 8, 0.26) + pa("M-48 70 L-76 196 L-34 172 L-14 206 L4 84 Z", RED, REDD, 5) + pa("M48 70 L76 196 L34 172 L14 206 L-4 84 Z", "#c5301f", REDD, 5) + ci(0, 10, 112, "#14283a", null, 0, 'opacity="0.24"') + s + ci(0, 0, 100, GOLD, "#d29a13", 8) + ci(0, 0, 82, "none", "#fff3c4", 5) + tx(0, 32, 90, INK, "1ST"), 0));
    var dia = function (k) { return "M" + -16 * k + " " + -216 * k + " Q0 " + -232 * k + " " + 16 * k + " " + -216 * k + " L" + 216 * k + " " + -16 * k + " Q" + 232 * k + " 0 " + 216 * k + " " + 16 * k + " L" + 16 * k + " " + 216 * k + " Q0 " + 232 * k + " " + -16 * k + " " + 216 * k + " L" + -216 * k + " " + 16 * k + " Q" + -232 * k + " 0 " + -216 * k + " " + -16 * k + " Z"; };
    var sig = pa("M-15 190 H15 V300 H-15 Z", "#8ba3b5", STLD, 6) + sh(dia(1), 14, 0.3) + pa(dia(1), GOLD, "#ffffff", 14) + pa(dia(1), GOLD, "#c98f10", 5) + pa(dia(0.915), "none", INK, 8) + tx(0, -52, 58, INK, "BRIDGE") + tx(0, 18, 51, INK, "ICES BEFORE") + tx(0, 88, 58, INK, "ROAD") + ci(0, -164, 7, "#c98f10") + ci(0, 164, 7, "#c98f10");
    bridge = at(540, 372, 0, 1, g("bi_bq", sig, 0)) + bridge;
    w += bank(1) + bank(-1) + g("bi_bb", bridge);
    // vzduch
    w += g("bi_ga1", gustArrow(250, 560, 0.86) + gustArrow(540, 540, 0.86) + gustArrow(830, 560, 0.86), 0) + windy("bi_w1", 560, 276, 1.5) + g("bi_ga2", gustArrow(196, 1262, 0.86, 1) + gustArrow(540, 1236, 0.86, 1) + gustArrow(884, 1262, 0.86, 1), 0) + windy("bi_w2", 566, 1694, 1.4);
    svgScene("B", g("bi_Br", w)); P("bi_Br", 540, 960);
    mv("bi_w1", { y: -560 }, 0); mv("bi_w2", { y: 560 }, 0); S("#bi_bi1,#bi_bi2", { opacity: 0 }, 0);
    loopTo("#bi_sn2", { y: 0 }, { y: 1920 }, 6); loopTo("#bi_bz", { x: 0 }, { x: 160 }, 1.6); loopTo("#bi_bv1,#bi_bv2", { rotation: 0, svgOrigin: "0 0" }, { rotation: 360, svgOrigin: "0 0" }, 0.7); yoyo("#bi_bb", { y: -3 }, { y: 4 }, 0.62);
    yoyo("#bi_ga1", { y: -14 }, { y: 16 }, 0.5); yoyo("#bi_ga2", { y: 14 }, { y: -16 }, 0.5);
  }

  // =====================================================================  L: noha zboku (zdvihnutie nad pedale je vidno len zboku)
  function bootSide() {                                    // cizma zboku, spicka vpravo, podrazka na y 0
    var s = "", i, f = "", leg = "M-272 -420 L-640 -1500 H-150 L-8 -420 Z";
    s += sh(leg, 10, 0.24, 14) + pa(leg, DEN, DEND, 8) + ln("M-52 -430 L-226 -1500", "#f3c877", 5, 'stroke-dasharray="16 11"') + ln("M-36 -430 L-206 -1500", DEND, 5) + ln("M-230 -470 q70 40 150 6 M-300 -640 q90 44 190 6 M-330 -790 q80 40 160 16", DEND, 6, 'opacity="0.6"') + ln("M-232 -520 L-470 -1240", "#7fa9dc", 14, 'opacity="0.55"');
    var sole = "M-298 -10 Q-308 -64 -292 -82 H308 Q346 -66 336 -20 Q331 3 304 3 H98 L74 -22 H-92 L-114 3 H-280 Q-298 3 -298 -10 Z", up = "M-290 -76 Q-306 -190 -270 -300 L-264 -410 H-22 L-18 -336 Q10 -262 104 -232 Q236 -206 302 -146 Q334 -112 324 -76 Z";
    s += sh(sole, 16, 0.3, 8) + pa(sole, "#6a4326", "#432813", 7) + ln("M-262 -8 v-22 M-218 -8 v-22 M-174 -8 v-22 M146 -8 v-22 M190 -8 v-22 M234 -8 v-22 M278 -8 v-22", "#432813", 9);
    s += pa("M-36 -424 L18 -428 L10 -334 Q34 -274 122 -246 L104 -222 Q-6 -256 -30 -336 Z", "#ffd98a", BOOTD, 6) + pa(up, BOOT, BOOTD, 7) + pa("M160 -216 Q264 -188 304 -144 Q334 -110 324 -76 H180 Q136 -140 160 -216 Z", "#e2951a", BOOTD, 6) + pa("M-290 -76 Q-304 -170 -280 -262 Q-198 -236 -182 -150 L-178 -76 Z", "#e2951a", BOOTD, 6);
    s += ln("M152 -86 Q112 -140 134 -212 M-162 -86 Q-166 -168 -190 -204", CREAM, 4, 'stroke-dasharray="12 9"') + ln("M216 -178 Q262 -158 286 -126", "#ffe3a3", 13, 'opacity="0.9"') + ln("M-238 -300 Q-248 -250 -250 -276", "#ffe3a3", 10, 'opacity="0.7"');
    [[-20, -372], [-8, -328], [20, -288], [62, -258], [110, -238]].forEach(function (q, z) { var ex = q[0] - 62 + z * 5, ey = q[1] + 14 + z * 9; s += ln("M" + ex + " " + ey + " L" + q[0] + " " + q[1], "#8a5712", 25) + ln("M" + ex + " " + ey + " L" + q[0] + " " + q[1], "#fff6e4", 15) + ci(ex, ey, 9, "#fff6e4", "#8a5712", 5); });
    for (i = 0; i < 11; i++) f += ci(-282 + i * 28.5, -420 - 9 * Math.sin(Math.PI * i / 10), 33, "#fffaf0", "#d9c8a4", 5);
    return s + sh("M-300 -440 H16 V-392 H-300 Z", 12, 0.2) + f + pa("M-280 -434 H2 V-406 H-280 Z", "#fffaf0");
  }
  function buildL() {
    var w = "", i, r = PF.rnd(64);
    w += '<rect x="-900" y="-900" width="2900" height="3900" fill="#cf9048"/>' + ci(560, 780, 640, "#dba561") + ci(560, 780, 500, "#e9bd7f") + ci(560, 780, 360, "#f5d6a4");
    for (i = 0; i < 60; i++) { var qx = -60 + r() * 1200, qy = 60 + r() * 1260; w += ln("M" + f1(qx) + " " + f1(qy) + " l" + f1(8 + r() * 10) + " " + f1(-6 - r() * 8), i % 2 ? "#fbe3ba" : "#b97a3c", 5, 'opacity="0.45"'); }
    w += cut("M-900 -900 H2000 V96 Q540 190 -900 96 Z", "#a96830", "#7a4519", 9, 16) + ln("M-300 66 Q540 142 1380 66", CREAM, 5, 'stroke-dasharray="20 14" opacity="0.7"');
    w += cut("M-900 1330 Q540 1262 2000 1330 V3000 H-900 Z", MAT, MATD, 9, -10); for (i = 0; i < 12; i++) w += ln("M-300 " + (1396 + i * 62) + " Q540 " + (1332 + i * 62) + " 1380 " + (1396 + i * 62), MATD, 9, 'opacity="0.75"');
    for (i = 0; i < 9; i++) w += ci(90 + r() * 900, 1540 + r() * 330, 8 + r() * 9, "#ffffff", "#c6dcf0", 3);
    w += el(540, 1346, 420, 26, "#14283a", null, 0, 'opacity="0.18"');
    w += pedal("bi_lb", 322, 1200, 356, 268, RED, REDD, REDL, "BRAKE", 74, 112, -66, 0.86, "eo", "mb", "", 1) + pedal("bi_lg", 752, 1200, 300, 268, GRN, GRND, GRNL, "GAS", 78, 112, -66, 0.86, "eo", "mb", "", 1);
    var lines = ""; [[300, 84], [392, 128], [484, 150], [580, 150], [676, 128], [768, 84]].forEach(function (q) { lines += ln("M" + q[0] + " " + 1022 + " v" + -q[1], CREAM, 26, 'opacity="0.95"') + ln("M" + q[0] + " " + 1022 + " v" + -q[1], "#f08a2c", 12); }); w += g("bi_lm", lines, 0);
    var ua = function (x) { return at(x, 860, 0, 0.92, sh("M-48 160 H48 V-20 H104 L0 -150 L-104 -20 H-48 Z", 14, 0.28) + pa("M-48 160 H48 V-20 H104 L0 -150 L-104 -20 H-48 Z", GRN, CREAM, 26) + pa("M-48 160 H48 V-20 H104 L0 -150 L-104 -20 H-48 Z", GRN, GRND, 7) + ln("M-26 140 V-6", GRNL, 10, 'opacity="0.9"')); };
    w += g("bi_lu", g("bi_lu2", ua(124) + ua(958)), 0);
    w += g("bi_lf", g("bi_lf2", at(532, 1074, 0, 1, bootSide())));
    svgScene("L", g("bi_Lr", w)); P("bi_Lr", 540, 960); P("bi_lf", 532, 1074);
    yoyo("#bi_lf2", { y: -7, rotation: -0.8, svgOrigin: "532 1074" }, { y: 9, rotation: 0.8, svgOrigin: "532 1074" }, 0.6); yoyo("#bi_lu2", { y: 16 }, { y: -20 }, 0.42);
    yoyo("#bi_lbw", { rotation: -1.4, svgOrigin: "0 130" }, { rotation: 1.4, svgOrigin: "0 130" }, 0.7); yoyo("#bi_lgw", { rotation: 1.5, svgOrigin: "0 130" }, { rotation: -1.5, svgOrigin: "0 130" }, 0.62);
  }
  function liftL(t) {                                      // t = slovo; strih je 0.1 s predtym, cizma este stlaca oba pedale
    go(t - 0.1, "L", "cut"); S("#bi_lm,#bi_lu", { opacity: 0 }, t - 0.1); X("bi_Lr", { s: 1.1, ty: 20 }, t - 0.1, 0); X("bi_Lr", { s: 1, ty: 0 }, t, 0.4, "power2.out");
    X("bi_lf", { ty: 14, r: 0 }, t - 0.1, 0); ["bi_lb", "bi_lg"].forEach(function (q) { mv(q, { scale: 0.93, y: 16 }, t - 0.1); ff(q + "f", t - 0.1, "ex", "mg"); });
    X("bi_lf", { ty: -262, r: -8 }, t - 0.01, 0.34, "back.out(1.7)");
    ["bi_lb", "bi_lg"].forEach(function (q, i) { mv(q, { scale: 1.08, y: -14 }, t + 0.03 + i * 0.03, 0.12, "power2.out"); mv(q, { scale: 1, y: 0 }, t + 0.15 + i * 0.03, 0.22, "back.out(2.6)"); ff(q + "f", t + 0.03, "es", "mb"); });
    S("#bi_lm", { opacity: 1 }, t + 0.02); FT("#bi_lm", { scaleY: 0.1, svgOrigin: "540 1030" }, { scaleY: 1, svgOrigin: "540 1030", duration: 0.2, ease: "power2.out" }, t + 0.02); S("#bi_lm", { opacity: 0 }, t + 0.36);
    S("#bi_lu", { opacity: 1 }, t + 0.06); FT("#bi_lu", { y: 150, scaleY: 0.4, svgOrigin: "540 1000" }, { y: 0, scaleY: 1, svgOrigin: "540 1000", duration: 0.26, ease: "back.out(1.8)" }, t + 0.06);
  }

  // =====================================================================  peciatky: vlastna vrstva nad scenami
  function buildSt() {
    var d = document.createElement("div"), s = ""; d.id = "bi_SS"; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:900;";
    var card = function (k, w, inner, i) { var h = 150; s += at(540, 216, i % 2 ? 2 : -2, 1, g("bi_s_" + k, sh(rr(-w / 2, -h / 2, w, h, 26), 14, 0.36) + pa(rr(-w / 2, -h / 2, w, h, 26), CREAM, RED, 12) + ln(rr(-w / 2 + 17, -h / 2 + 17, w - 34, h - 34, 14), RED, 4, 'opacity="0.55"') + inner, 0)); };
    card("ask", 860, tx(0, 33, 92, INK, "GAS OR BRAKE?"), 0); card("no", 600, tx(0, 35, 100, RED, "NEITHER!"), 1);
    var arr = function (x) { return ln("M" + (x - 44) + " 0 H" + (x + 26), RED, 20) + pa("M" + (x + 14) + " -36 L" + (x + 62) + " 0 L" + (x + 14) + " 36 Z", RED); };
    card("sk", 780, tx(-196, 33, 92, INK, "BRAKE") + arr(18) + tx(232, 33, 92, RED, "SKID"), 0); card("sp", 720, tx(-190, 33, 92, INK, "YANK") + arr(2) + tx(206, 33, 92, RED, "SPIN"), 1);
    d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + s + "</svg>"; document.getElementById("camRot").appendChild(d);
  }
  function say(k, t) { S("#bi_s_" + k, { opacity: 1 }, t); mv("bi_s_" + k, { scale: 1.16, rotation: 5, y: -36 }, t); mv("bi_s_" + k, { scale: 1, rotation: 0, y: 0 }, t + 0.002, 0.22, "back.out(1.7)"); }
  function hush(k, t) { S("#bi_s_" + k, { opacity: 0 }, t); }
  function hop(id, t, k, y) { mv(id, { scale: k || 1.12, y: y || -14 }, t, 0.1, "power2.out"); mv(id, { scale: 1, y: 0 }, t + 0.1, 0.24, "back.out(2.6)"); }
  function pop(id, t, d) { S("#" + id, { opacity: 1 }, t); mv(id, { scale: 0.2, rotation: -10 }, t); mv(id, { scale: 1, rotation: 0 }, t + 0.002, d || 0.26, "back.out(1.9)"); }
  function tapes(a, b, t) { [a, b].forEach(function (q, i) { S("#" + q, { opacity: 1 }, t + i * 0.1); mv(q, { scale: 2.3, rotation: i ? 14 : -14 }, t + i * 0.1); mv(q, { scale: 1, rotation: 0 }, t + i * 0.1 + 0.002, 0.13, "power3.in"); }); }
  function pads(t, e1, m1, e2, m2) { ff("bi_brf", t, e1, m1); ff("bi_gaf", t, e2 || e1, m2 || m1); }
  function gaze(t, a, b) { mv("bi_brfpu", { x: a, y: b || 0 }, t, 0.12); mv("bi_gafpu", { x: -a, y: b || 0 }, t, 0.12); }    // zrenicky pedalov (a > 0 = na cizmu)
  function glint(t, d) { S("#bi_gl", { opacity: 1 }, t); mv("bi_gl", { x: 0 }, t); mv("bi_gl", { x: 1900 }, t + 0.002, d || 0.6, "power1.in"); S("#bi_gl", { opacity: 0 }, t + (d || 0.6)); }
  function slip(t, k) { X("bi_W", { r: -5 * k, tx: -64 * k }, t, 0.26, "power2.out"); X("bi_W", { r: 3.4 * k, tx: 42 * k }, t + 0.26, 0.4, "sine.inOut"); X("bi_W", { r: 0, tx: 0 }, t + 0.66, 0.46, "sine.inOut"); }
  function hands(t, d, a, e) {                             // ruky idu po venci o uhol a (stupne, + = doprava)
    var r = a * Math.PI / 180, cx = 540, cy = 905, L = Math.PI + r, R = r, k = Math.min(1, Math.abs(a) / 70);
    X("bi_mL", { tx: cx + 328 * Math.cos(L) - 212, ty: cy + 184 * Math.sin(L) - 900 - 5 * (1 - k), r: -20 * k * (a > 0 ? 1 : -1) }, t, d, e); X("bi_mR", { tx: cx + 328 * Math.cos(R) - 868, ty: cy + 184 * Math.sin(R) - 900 - 5 * (1 - k), r: 20 * k * (a > 0 ? 1 : -1) }, t, d, e); }
  function calm(t) { X("bi_W", { r: 0, tx: 0 }, t, 0); X("bi_Cab", { r: 0 }, t, 0); hands(t, 0, 0); wheel(t, 0, 0); }

  function build() { if (B) return B; B = {}; ["#layB", "#layM", "#layF"].forEach(function (s) { document.querySelector(s).style.opacity = 0; }); buildP(); buildT(); buildS(); buildC(); buildB(); buildL(); buildSt(); return B; }

  // =====================================================================  dej
  var A = {
    open: function (t) { gaze(t + 0.02, 0); },
    ice: function (t) {
      glint(t - 0.36, 0.7); slip(t, 1); X("bi_Cab", { r: 1.5 }, t, 0.2, "power2.out"); X("bi_Cab", { r: -0.9 }, t + 0.2, 0.3, "sine.inOut"); X("bi_Cab", { r: 0 }, t + 0.5, 0.3, "sine.inOut");
      hands(t, 0.18, 16, "power2.out"); wheel(t, 0.18, 24, "power2.out"); hands(t + 0.18, 0.28, -12, "sine.inOut"); wheel(t + 0.18, 0.28, -18, "sine.inOut"); hands(t + 0.46, 0.3, 0, "sine.inOut"); wheel(t + 0.46, 0.3, 0, "sine.inOut");
      shake(t, 0.32, 9); pads(t, "ew", "mo"); pads(t + 0.72, "eo", "mb");
    },
    foot: function (t) { cam(t - 0.12, 0.42, 1.25, 0, -172); gaze(t, 13, 4); hop("bi_br", t + 0.02, 1.06, -8); hop("bi_ga", t + 0.14, 1.06, -8); },
    moving: function (t) { foot(t - 0.04, 0.26, -21, 0.7, 1, 0, "power2.inOut"); hop("bi_br", t + 0.16, 1.07, -10); foot(t + 0.36, 0.32, 21, 0.7, 1, 0, "power2.inOut"); hop("bi_ga", t + 0.6, 1.07, -10); foot(t + 0.76, 0.3, 0, 1, 1, 0, "sine.inOut"); },
    gas: function (t) { say("ask", t); foot(t - 0.06, 0.24, 14, 0.5, 0.98, 0, "power2.out"); cam(t - 0.1, 0.3, 1.27, -4, -176); hop("bi_ga", t + 0.06, 1.16, -20); hop("bi_ga", t + 0.46, 1.1, -14); pads(t, "eo", "mn", "es", "mb"); PF.punch(t, 1.02); },
    brake: function (t) { foot(t - 0.08, 0.28, -13, 0.5, 0.98, 0, "power2.inOut"); cam(t - 0.12, 0.34, 1.29, 8, -180); hop("bi_br", t + 0.06, 1.14, -20); hop("bi_br", t + 0.44, 1.09, -14); pads(t, "es", "mb", "eo", "mn"); PF.punch(t, 1.02); },
    pick: function (t) { cam(t - 0.1, 0.3, 1.25, 0, -172); foot(t - 0.05, 0.25, 0, 1, 1, 0, "sine.inOut"); pads(t, "eo", "mb"); for (var i = 0; i < 4; i++) hop(i % 2 ? "bi_ga" : "bi_br", t + i * 0.17, 1.1, -16); },
    quick: function (t) { pads(t, "ew", "mo"); [-13, 13, -13, 0].forEach(function (r, i) { foot(t - 0.02 + i * 0.13, 0.12, r, 0.8, 1, 0, "sine.inOut"); }); cam(t - 0.04, 0.5, 1.33, 0, -186, "power1.in"); },
    neither: function (t) { go(t - 0.1, "P", "cut"); calm(t - 0.1); cam(t - 0.1, 0, 1.4, 0, -200); cam(t - 0.09, 0.3, 1.25, 0, -172, "power3.out"); foot(t - 0.1, 0, 0, 1, 1, 0); hush("ask", t - 0.02); say("no", t); pads(t - 0.1, "ew", "mo"); gaze(t - 0.1, 0); shake(t + 0.04, 0.3, 11); [7, -7, 5, -5, 0].forEach(function (r, i) { foot(t + 0.05 + i * 0.12, 0.12, r, 1, 1, 0, "sine.inOut"); }); },
    nogas: function (t) { tapes("bi_x3", "bi_x4", t - 0.12); ff("bi_gaf", t, "ex", "mf"); hop("bi_ga", t + 0.02, 0.92, 10); cam(t - 0.15, 0.26, 1.29, -2, -180); foot(t - 0.05, 0.22, -7, 1.2, 1.02, 20); PF.punch(t + 0.02, 1.03); shake(t + 0.02, 0.2, 7); },
    nobrake: function (t) { tapes("bi_x1", "bi_x2", t - 0.12); ff("bi_brf", t, "ex", "mf"); hop("bi_br", t + 0.02, 0.92, 10); cam(t - 0.15, 0.28, 1.3, 6, -182); foot(t - 0.05, 0.22, 7, 1.2, 1.02, 20); PF.punch(t + 0.02, 1.03); shake(t + 0.02, 0.2, 7); },
    lift: function (t, t1) { hush("no", t - 0.1); liftL(t); },
    stomp: function (t) { go(t, "P", "cut"); S("#bi_x1,#bi_x2,#bi_x3,#bi_x4", { opacity: 0 }, t); cam(t, 0, 1.62, 400, -390); cam(t + 0.02, 0.24, 1.86, 505, -480, "power2.in"); foot(t, 0, -8, 1.8, 1.12, 60); foot(t + 0.02, 0.22, -24, 0.14, 0.95, -48, "power3.in"); pads(t, "ew", "mo", "eo", "mn");
      var h = t + 0.24; mv("bi_br", { scale: 0.88, y: 26 }, h, 0.06, "power2.out"); mv("bi_br", { scale: 0.92, y: 18 }, h + 0.06, 0.2, "sine.out"); ff("bi_brf", h, "ex", "mg"); shake(h, 0.36, 16); PF.punch(h, 1.05); S("#bi_hit", { opacity: 1 }, h); FT("#bi_hit", { scale: 0.7, svgOrigin: "286 1246" }, { scale: 1.12, svgOrigin: "286 1246", duration: 0.24, ease: "power2.out" }, h); S("#bi_hit", { opacity: 0 }, h + 0.3); shiver("#bi_bt2", { x: -4 }, { x: 4 }, h + 0.3, 0.7, 0.05); S("#bi_bt2", { x: 0 }, h + 1.08); },
    yank: function (t) { hush("sk", t - 0.04); go(t - 0.04, "P", "cut"); mv("bi_br", { scale: 1, y: 0 }, t - 0.04); pads(t - 0.04, "eo", "mb"); foot(t - 0.04, 0, 0, 1, 1, 0); cam(t - 0.04, 0, 1.16, 0, -130); hands(t - 0.04, 0, 0); wheel(t - 0.04, 0, 0);
      hands(t + 0.02, 0.26, 72, "power3.out"); wheel(t + 0.02, 0.26, 108, "power3.out"); cam(t, 0.5, 1.25, 16, -156, "power2.out"); X("bi_W", { r: -7, tx: -120 }, t + 0.1, 0.8, "power1.in"); X("bi_Cab", { r: 3 }, t + 0.04, 0.3, "back.out(2)"); shake(t + 0.05, 0.25, 10); },
    hold: function (t) { go(t, "P", "cut"); hush("sp", t); calm(t); foot(t, 0, 0, 1.6, 1.08, 60); pads(t, "eo", "ms"); cam(t, 0, 1.36, 0, -200); cam(t + 0.02, 0.6, 1.24, 0, -152, "power2.out"); [9, -8, 7, -6, 4, 0].forEach(function (a, i) { hands(t + 0.06 + i * 0.15, 0.15, a, "sine.inOut"); wheel(t + 0.06 + i * 0.15, 0.15, a * 1.4, "sine.inOut"); }); },
    steady: function (t) { hands(t - 0.05, 0.08, 0); wheel(t - 0.05, 0.08, 0); PF.punch(t, 1.03); S("#bi_hs", { opacity: 1 }, t); FT("#bi_hs", { scale: 0.7, svgOrigin: "540 905" }, { scale: 1.12, svgOrigin: "540 905", duration: 0.45, ease: "power2.out", immediateRender: false }, t); S("#bi_hs", { opacity: 0 }, t + 0.46); },
    look: function (t) { cam(t - 0.12, 0.55, 1.86, 0, 590, "power2.inOut"); S("#bi_ar", { opacity: 1 }, t + 0.25); trail2("bi_a1", "bi_a2", 230, t + 0.25, 0.36); S("#bi_ah", { opacity: 1 }, t + 0.52); FT("#bi_ah", { scale: 0.3, svgOrigin: "548 530" }, { scale: 1, svgOrigin: "548 530", duration: 0.22, ease: "back.out(2.4)", immediateRender: false }, t + 0.52); shiver("#bi_ar", { y: 0 }, { y: -9 }, t + 0.76, 0.6, 0.14); },
    next: function (t) { go(t - 0.1, "P", "cut"); S("#bi_ar,#bi_ah", { opacity: 0 }, t - 0.1); calm(t - 0.1); pads(t - 0.1, "eo", "mb"); gaze(t - 0.1, 0); foot(t - 0.1, 0, 0, 1, 1, 0); cam(t - 0.1, 0, 1.12, 0, -66); cam(t - 0.08, 0.7, 1, 0, 0, "power2.out"); hush("ask", t - 0.1); },
    hush: function (t) { glint(t - 0.12, 0.62); slip(t + 0.1, 0.55); pads(t + 0.1, "ew", "mo"); pads(t + 0.72, "eo", "mb"); },
    one: function (t) { cam(t - 0.1, 0.4, 1.25, 0, -172); gaze(t, 13, 4); foot(t - 0.02, 0.3, -20, 0.4, 0.97, -10, "power2.inOut"); hop("bi_br", t + 0.22, 1.08, -12); foot(t + 0.46, 0.32, 20, 0.4, 0.97, -10, "power2.inOut"); hop("bi_ga", t + 0.7, 1.08, -12); foot(t + 0.96, 0.24, 0, 0.5, 0.97, -10, "sine.inOut"); },
    up: function (t) { liftL(t); var q = Math.min(t + 0.6, TOT - 0.46); go(q, "P", "cut"); calm(q); foot(q, 0, 0, 1, 1, 0); gaze(q, 0); pads(q, "eo", "mb"); cam(q, 0, 1.12, 0, 36); cam(q + 0.01, Math.max(0.2, TOT - 0.06 - q), 1, 0, 0, "power2.out"); }
  };
  function trail2(a, b, len, t, d, e) { [a, b].forEach(function (q) { FT("#" + q, { attr: { "stroke-dashoffset": len } }, { attr: { "stroke-dashoffset": 0 }, duration: d, ease: e || "power2.out", immediateRender: false }, t); }); }

  var AT = {
    tire: function (t) { go(t, "T", "cut"); X("bi_Tr", { s: 1.12, ty: -40 }, t, 0); X("bi_Tr", { s: 1, ty: 0 }, t + 0.01, 0.4, "power3.out"); mv("bi_tc", { scale: 0.2, y: -120 }, t); mv("bi_tc", { scale: 1, y: 0 }, t + 0.06, 0.3, "back.out(1.6)"); },
    hear: function (t) { hop("bi_tc", t, 1.08, -10); X("bi_Tr", { s: 1.06, ty: 24 }, t, 1.5, "sine.inOut"); ff("bi_tf", t, "eo", "mg"); PF.punch(t, 1.02); },
    quiet: function (t) { mv("bi_tI", { x: 0 }, t - 0.14, 0.2, "none"); S("#bi_tv,#bi_tz,#bi_ts1", { opacity: 0 }, t); S("#bi_tq,#bi_ts2", { opacity: 1 }, t); hop("bi_tc", t, 1.06, -8); FT("#bi_tq", { scaleY: 6, svgOrigin: "0 0" }, { scaleY: 1, svgOrigin: "0 0", duration: 0.16, ease: "power2.out", immediateRender: false }, t); ff("bi_tf", t, "ew", "mn"); X("bi_Tr", { s: 1, ty: 0 }, t, 0.5, "power2.out"); },
    ice: function (t) { mv("bi_tc", { scale: 0.1, y: -90 }, t - 0.24, 0.16, "power2.in"); S("#bi_tc", { opacity: 0 }, t - 0.08); pop("bi_tl", t - 0.04); ff("bi_tf", t, "ew", "mf"); X("bi_Tr", { s: 1.16, ty: -90, tx: 40 }, t - 0.05, 0.4, "back.out(1.4)"); PF.punch(t, 1.03); }
  };
  function car(t, d, r, x, y, e) { X("bi_sc", { r: r, tx: x, ty: y || 0 }, t, d, e); }
  var AS = {
    skid: function (t, t1) { go(t, "S", "cut"); S("#bi_sr,#bi_st2", { opacity: 0 }, t); S("#bi_cb,#bi_st1", { opacity: 1 }, t); X("bi_Sr", { s: 1.12 }, t, 0); X("bi_Sr", { s: 1 }, t + 0.01, 0.6, "power2.out"); mv("bi_sD", { y: -400 }, t); mv("bi_cw1", { rotation: 0, svgOrigin: "-150 -162" }, t); mv("bi_cw2", { rotation: 0, svgOrigin: "150 -162" }, t);
      car(t, 0, 4, -60, 60); car(t + 0.02, 0.62, 34, 96, -10, "power2.out"); car(t + 0.64, 0.6, 27, 150, -40, "sine.inOut"); trail("bi_k1", 1500, t, 0.6); trail("bi_k2", 1500, t, 0.6);
      S("#bi_sq", { opacity: 1 }, t + 0.1); FT("#bi_sq", { x: 60, y: -60, scale: 0.5, svgOrigin: "300 1150" }, { x: -120, y: 130, scale: 1.25, svgOrigin: "300 1150", duration: 0.5, ease: "power2.out", immediateRender: false }, t + 0.1); S("#bi_sq", { opacity: 0 }, t + 0.6); say("sk", t + 0.3); shake(t + 0.05, 0.3, 9); },
    spin: function (t) { t -= 0.32; go(t, "S", "cut"); S("#bi_st1,#bi_cb,#bi_sq", { opacity: 0 }, t); S("#bi_sr,#bi_st2", { opacity: 1 }, t); X("bi_Sr", { s: 1.08 }, t, 0); X("bi_Sr", { s: 0.94 }, t + 0.01, 0.8, "power2.out"); car(t, 0, 20, 0, 0); car(t + 0.01, 1.05, 470, 30, -20, "power1.out"); trail("bi_k3", 3000, t, 0.9, "power1.out"); mv("bi_sr2", { rotation: -30 }, t); mv("bi_sr2", { rotation: 200 }, t + 0.01, 1.05, "power1.out"); say("sp", t + 0.22); shake(t + 0.03, 0.3, 10); },
    roll: function (t) { go(t, "S", "cut"); S("#bi_st1,#bi_st2,#bi_sr,#bi_cb,#bi_sq", { opacity: 0 }, t); X("bi_Sr", { s: 1.1, ty: 40 }, t, 0); X("bi_Sr", { s: 1, ty: 0 }, t + 0.01, 0.8, "power2.out"); car(t, 0, 0, 90, 60); car(t + 0.01, 1.1, 0, 90, -30, "sine.inOut"); mv("bi_sD", { y: 180 }, t); mv("bi_sD", { y: 1600 }, t + 0.002, 1.24, "none"); }
  };
  var AC = {
    see: function (t) { go(t, "C", "cut"); hush("sp", t); X("bi_Cr", { s: 1.14, ty: -60 }, t, 0); X("bi_Cr", { s: 1, ty: 0 }, t + 0.01, 0.5, "power2.out"); HC.look(-15, 12, t + 0.12, 0.16); HC.look(15, 12, t + 0.46, 0.2); X("biH_head", { r: -5 }, t + 0.12, 0.2); X("biH_head", { r: 5 }, t + 0.46, 0.24); HC.look(0, 14, t + 0.86, 0.14); X("biH_head", { r: 0 }, t + 0.86, 0.2); HC.brows(-8, 8, -8, t + 0.12, 0.2); },
    black: function (t) { mv("bi_sgw", { y: 0 }, t - 0.1, 0.42, "back.out(1.5)"); HC.look(0, -16, t + 0.02, 0.12); HC.mouth("mO", t); HC.brows(0, 0, -16, t, 0.15); },
    strike: function (t) { S("#bi_wx", { opacity: 1 }, t - 0.04); trail2("bi_wx1", "bi_wx2", 480, t - 0.04, 0.18, "power2.in"); PF.punch(t + 0.12, 1.03); shake(t + 0.12, 0.2, 6); X("biH_head", { r: -4 }, t + 0.12, 0.12); X("biH_head", { r: 0 }, t + 0.3, 0.25); HC.eyes("eyesN", t); },
    clear: function (t) { S("#bi_wB,#bi_wx", { opacity: 0 }, t + 0.02); S("#bi_wC", { opacity: 1 }, t + 0.02); FT("#bi_wC", { scaleY: 0.1, svgOrigin: "-134 0" }, { scaleY: 1, svgOrigin: "-134 0", duration: 0.24, ease: "back.out(2.4)", immediateRender: false }, t + 0.02);
      S("#bi_pn", { opacity: 1 }, t - 0.22); X("bi_pn", { sx: 1, sy: 1, ty: 0 }, t - 0.22, 0.5, "back.out(1.3)"); X("bi_cL", { sy: 1 }, t - 0.24, 0.14, "power1.inOut"); X("bi_cR", { sy: 1 }, t - 0.24, 0.14, "power1.inOut"); X("bi_cL", { tx: -84, ty: -222 }, t - 0.1, 0.32, "back.out(1.3)"); X("bi_cR", { tx: 84, ty: -222 }, t - 0.1, 0.32, "back.out(1.3)"); sleeves("up", t - 0.22, 0.44, "back.out(1.3)");
      HC.look(0, 0, t, 0.12); HC.mouth("mBig", t + 0.1); HC.brows(0, 0, -12, t, 0.15); PF.punch(t + 0.05, 1.03); },
    through: function (t) { S("#bi_vi", { opacity: 1 }, t); trail2("bi_v1", "bi_v2", 292, t, 0.3, "power1.in"); S("#bi_vh", { opacity: 1 }, t + 0.26); FT("#bi_vh", { scale: 0.3, svgOrigin: "540 1080" }, { scale: 1, svgOrigin: "540 1080", duration: 0.2, ease: "back.out(2.6)", immediateRender: false }, t + 0.26); HC.look(0, 16, t, 0.12); HC.mouth("mO", t + 0.05); HC.brows(-6, 6, -6, t, 0.15); X("bi_Cr", { s: 1.08, ty: 20 }, t, 0.7, "sine.inOut"); shiver("#bi_vi", { y: 0 }, { y: 10 }, t + 0.46, 0.3, 0.13); }
  };
  var AB = {
    bridge: function (t) { go(t, "B", "cut"); X("bi_Br", { s: 1.36, ty: 40 }, t, 0); X("bi_Br", { s: 1.18, ty: 56 }, t + 0.01, 0.7, "power2.out"); S("#bi_bq", { opacity: 1 }, t + 0.24); FT("#bi_bq", { y: -640, rotation: -10, svgOrigin: "0 260" }, { y: 0, rotation: 0, svgOrigin: "0 260", duration: 0.42, ease: "back.out(1.25)", immediateRender: false }, t + 0.24); FT("#bi_bc", { x: -620 }, { x: 0, duration: 0.9, ease: "power2.out", immediateRender: false }, t); },
    first: function (t) { S("#bi_bg", { opacity: 1 }, t - 0.04); FT("#bi_bg", { scaleX: 0.02, svgOrigin: "540 852" }, { scaleX: 1, svgOrigin: "540 852", duration: 0.24, ease: "power2.out", immediateRender: false }, t - 0.04); S("#bi_bi1,#bi_bi2", { opacity: 1 }, t + 0.08); FT("#bi_bi1", { scaleY: 0.05, svgOrigin: "540 1020" }, { scaleY: 0.8, svgOrigin: "540 1020", duration: 0.26, ease: "back.out(2)", immediateRender: false }, t + 0.08); FT("#bi_bi2", { scaleY: 0.05, svgOrigin: "540 1020" }, { scaleY: 0.8, svgOrigin: "540 1020", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t + 0.16);
      ff("bi_bf", t, "ew", "mo"); pop("bi_bm", t + 0.04, 0.3); PF.punch(t + 0.06, 1.035); },
    cold: function (t) { X("bi_Br", { s: 1, ty: 0 }, t - 0.12, 0.5, "power2.inOut"); mv("bi_bm", { scale: 0.1 }, t - 0.06, 0.14, "power2.in"); S("#bi_bm", { opacity: 0 }, t + 0.08); FT("#bi_bq", { y: 0 }, { y: -760, duration: 0.24, ease: "power2.in", immediateRender: false }, t - 0.16); S("#bi_bq", { opacity: 0 }, t + 0.09); mv("bi_w1", { y: 0 }, t - 0.1, 0.42, "back.out(1.3)"); shiver("#bi_bf_s", { x: -4 }, { x: 4 }, t, 2.0, 0.05); ff("bi_bf", t + 0.05, "ew", "mg"); ff("bi_w1f", t, "eo", "ms"); },
    above: function (t) { ff("bi_w1f", t - 0.16, "ex", "mo"); mv("bi_w1", { scale: 1.1 }, t - 0.18, 0.12); mv("bi_w1", { scale: 1 }, t - 0.06, 0.2, "power2.out"); S("#bi_ga1", { opacity: 1 }, t - 0.06); FT("#bi_ga1", { scaleY: 0.1, svgOrigin: "540 400" }, { scaleY: 1, svgOrigin: "540 400", duration: 0.24, ease: "back.out(1.6)", immediateRender: false }, t - 0.06); shake(t + 0.05, 0.25, 6); mv("bi_w2", { y: 0 }, t + 0.2, 0.36, "back.out(1.2)"); ff("bi_w2f", t + 0.2, "eo", "ms"); },
    below: function (t) { ff("bi_w2f", t - 0.16, "ex", "mo"); S("#bi_ga2", { opacity: 1 }, t - 0.08); FT("#bi_ga2", { scaleY: 0.1, svgOrigin: "540 1470" }, { scaleY: 1, svgOrigin: "540 1470", duration: 0.24, ease: "back.out(1.6)", immediateRender: false }, t - 0.08); shake(t + 0.03, 0.25, 6); FT("#bi_bi1,#bi_bi2", { scaleY: 0.8 }, { scaleY: 1.12, duration: 0.2, ease: "power2.out" }, t + 0.05); ff("bi_bf", t, "ex", "mg"); }
  };
  M.bip = function (t, mode, t1, o) { build(); if (A[mode]) A[mode](t, t1 || t + 2, o || {}); return null; };
  M.bit = function (t, mode, t1, o) { build(); if (AT[mode]) AT[mode](t, t1 || t + 2, o || {}); return null; };
  M.bis = function (t, mode, t1, o) { build(); if (AS[mode]) AS[mode](t, t1 || t + 2, o || {}); return null; };
  M.bic = function (t, mode, t1, o) { build(); if (AC[mode]) AC[mode](t, t1 || t + 2, o || {}); return null; };
  M.bib = function (t, mode, t1, o) { build(); if (AB[mode]) AB[mode](t, t1 || t + 2, o || {}); return null; };
})();
