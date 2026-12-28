/* MindBlown ep03 "You Grabbed A Hot Pan". Vlastne sceny cez cely obraz (ako pack_msleep / pack_standup):
   P panvica + ruka + tri karty · K kuchyna (sporak v strede, mraznicka vpravo, drez vlavo) · C karty a zoznam · H dlan s tvarou
   W kohutik a hodiny (20 minut) · Z nemocnica · F film (pretacanie). Popalenina sa NIKDY nekresli: iba cervena ziara. */
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, X = PF.X, P = PF.P, O = PF.O, S = PF.S, shake = H.shake;
  var INK = "#2b2320", RED = "#d9483b", REDD = "#9c2f28", CREAM = "#fbf5ea", GOLD = "#ffd34d", ORG = "#ff8a2b", GRN = "#3fae72", GRND = "#23794b";
  var SK = "#f4cda8", SKD = "#c0845a", SKL = "#fbe0c6", WAT = "#63c7f2", WATD = "#2a86c8", WATL = "#d3f3ff", CHR = "#dfe7f3", CHRD = "#5f6c8f", CHRL = "#ffffff";
  var ICE = "#aee3fa", ICED = "#2f7fb8", BUT = "#ffd94f", BUTD = "#b9851a", PANC = "#443b78", PAND = "#1d183a";
  var HERO = { look: "clothed", skin: "#f1c9a5", skinDark: "#dca87f", blush: "#f2a0a0", outfit: "tshirt", hairStyle: "long", hair: "#d08a35", suit: "#4a6fb5", suitDark: "#365389", lashes: true };
  var TOT = PF.VO.total || 30, B = null, Z = 10, cur = "P", A = {}, G = {}, T3 = {};

  // ---------------------------------------------------------------- kreslenie
  function f1(v) { return (+v).toFixed(1); }
  function pa(d, f, s, sw, ex) { return '<path d="' + d + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (ex ? " " + ex : "") + "/>"; }
  function ln(d, s, sw, ex) { return pa(d, "none", s, sw, ex); }
  function sh(d, dy, o, dx) { return '<path d="' + d + '" fill="#1c1030" opacity="' + (o || 0.26) + '" transform="translate(' + (dx || 0) + " " + (dy || 10) + ')"/>'; }
  function cut(d, f, s, sw, dy) { return sh(d, dy || 10) + pa(d, f, s, sw); }
  function ci(x, y, r, f, s, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '"' : "") + "/>"; }
  function el(x, y, a, b, f, s, sw, ex) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '"' : "") + (ex ? " " + ex : "") + "/>"; }
  function rr(x, y, w, h, q) { q = Math.min(q, w / 2, h / 2); return "M" + (x + q) + " " + y + " h" + (w - 2 * q) + " q" + q + " 0 " + q + " " + q + " v" + (h - 2 * q) + " q0 " + q + " " + (-q) + " " + q + " h" + (2 * q - w) + " q" + (-q) + " 0 " + (-q) + " " + (-q) + " v" + (2 * q - h) + " q0 " + (-q) + " " + q + " " + (-q) + " Z"; }
  function tx(x, y, s, f, t, ex) { return '<text data-layout-allow-overlap data-layout-allow-overflow x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + s + "px;text-anchor:middle;fill:" + f + ";" + (ex || "") + '">' + t + "</text>"; }
  function g(id, inner, op) { return '<g id="' + id + '"' + (op === undefined ? "" : ' opacity="' + op + '"') + ">" + inner + "</g>"; }
  function at(x, y, inner, r, k, ky) { return '<g transform="translate(' + f1(x) + " " + f1(y) + ")" + (r ? " rotate(" + r + ")" : "") + (k ? " scale(" + k + (ky ? " " + ky : "") + ")" : "") + '">' + inner + "</g>"; }
  function rays(cx, cy, c, n) { var d = ""; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, b = a + Math.PI / n; d += "M" + cx + " " + cy + " L" + f1(cx + 2200 * Math.cos(a)) + " " + f1(cy + 2200 * Math.sin(a)) + " L" + f1(cx + 2200 * Math.cos(b)) + " " + f1(cy + 2200 * Math.sin(b)) + " Z "; } return pa(d, c); }
  function rad(id, c, o0, o1) { return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '" stop-opacity="' + o0 + '"/><stop offset="0.55" stop-color="' + c + '" stop-opacity="' + (o0 * 0.6 + (o1 || 0) * 0.4) + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="' + (o1 || 0) + '"/></radialGradient>'; }
  function cloud(x, y, k, f, sc, ex) { var c = [[-92, 12, 60], [-34, -38, 80], [52, -30, 74], [104, 16, 56], [6, 30, 84]], a = "", b = ""; c.forEach(function (q) { a += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (q[2] + 7) + '"/>'; b += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '"/>'; }); return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')"' + (ex ? " " + ex : "") + '><g fill="' + sc + '">' + a + '</g><g fill="' + f + '">' + b + "</g>" + ln("M-84 -4 q10 -34 42 -34 M-20 -86 q32 -22 60 -2", "#ffffff", 9, 'opacity="0.75"') + "</g>"; }
  function bolt(x, y, r, k) { return at(x, y, sh("M-20 -70 L30 -70 L6 -14 L40 -14 L-26 78 L-6 8 L-38 8 Z", 8, 0.3) + pa("M-20 -70 L30 -70 L6 -14 L40 -14 L-26 78 L-6 8 L-38 8 Z", GOLD, INK, 9), r, k || 1); }
  function burst(n, r1, r2, rot) { var d = ""; for (var i = 0; i < 2 * n; i++) { var a = (rot || 0) + i * Math.PI / n, r = i % 2 ? r1 : r2; d += (i ? " L" : "M") + f1(r * Math.cos(a)) + " " + f1(r * Math.sin(a)); } return d + " Z"; }
  function star(x, y, k, c) { return '<path transform="translate(' + f1(x) + " " + f1(y) + ") scale(" + f1(k) + ')" d="M0 -30 L8 -9 L30 -8 L13 6 L19 28 L0 15 L-19 28 L-13 6 L-30 -8 L-8 -9 Z" fill="' + c + '"/>'; }
  function flame(x, y, w, h) { function d(w, h) { return "M0 0 C" + f1(-w) + " " + f1(-h * 0.08) + " " + f1(-w * 0.95) + " " + f1(-h * 0.5) + " " + f1(-w * 0.1) + " " + f1(-h) + " C" + f1(w * 0.08) + " " + f1(-h * 0.66) + " " + f1(w * 1.15) + " " + f1(-h * 0.5) + " 0 0 Z"; } return at(x, y, pa(d(w, h), "#ff7422", "#c4401b", 6) + pa(d(w * 0.55, h * 0.58), GOLD)); }
  function bigX(k) { var a = "M-250 -190 L-186 -254 L254 186 L190 250 Z", b = "M250 -194 L188 -256 L-254 190 L-188 254 Z"; return '<g transform="scale(' + k + ')">' + sh(a, 18, 0.35) + sh(b, 18, 0.35) + pa(a, CREAM, CREAM, 34) + pa(b, CREAM, CREAM, 34) + pa(a, RED, RED, 6) + pa(b, RED, RED, 6) + "</g>"; }
  function tick(k) { var a = "M-190 20 L-128 -44 L-50 34 L142 -160 L206 -96 L-50 164 Z"; return '<g transform="scale(' + k + ')">' + sh(a, 18, 0.35) + pa(a, CREAM, CREAM, 38) + pa(a, GRN, GRN, 6) + "</g>"; }

  // ---------------------------------------------------------------- predmety
  function iceCube(face) {   // kocka ladu, cca 210 x 210, stred v 0 0
    var fr = rr(-96, -56, 164, 160, 22), tp = "M-82 -56 L-40 -102 H112 L66 -56 Z", rt = "M68 -48 L112 -102 V52 L68 96 Z";
    return sh("M-96 -40 L-40 -102 H112 V52 L68 104 H-80 Z", 12, 0.28) + pa(tp, "#e9fbff", ICED, 8) + pa(rt, "#79c3ea", ICED, 8) + pa(fr, ICE, ICED, 8) + ln("M-76 -28 V40 M-76 62 v10", "#ffffff", 11) + ln("M-30 -82 h54", "#ffffff", 9) +
      (face ? ci(-48, 14, 24, "#fff", INK, 5) + ci(20, 14, 24, "#fff", INK, 5) + ci(-40, 18, 11, INK) + ci(28, 18, 11, INK) + ln("M-76 -26 L-26 -8 M48 -26 L-2 -8", INK, 11) + ln("M-40 62 Q4 84 34 52", INK, 9) : ln("M-20 20 l30 30 M20 -10 l22 22", "#e9fbff", 9)); }
  function butter(face) {    // maslo na tanieriku, cca 260 x 190
    var fr = rr(-112, -34, 176, 104, 12), tp = "M-104 -34 L-58 -84 H116 L64 -34 Z", rt = "M64 -30 L116 -84 V16 L64 68 Z";
    return el(4, 78, 150, 26, "#1c1030", null, 0, 'opacity="0.25"') + el(2, 68, 148, 26, "#f3ecff", "#9a86c4", 7) + pa(tp, "#fff3b4", BUTD, 8) + pa(rt, "#eab935", BUTD, 8) + pa(fr, BUT, BUTD, 8) + ln("M-92 -10 V34", "#fff6c9", 11) + ln("M-44 -66 h70", "#ffffff", 9) + (face ? ci(-58, 12, 23, "#fff", INK, 5) + ci(12, 12, 23, "#fff", INK, 5) + ci(-52, 16, 10, INK) + ci(18, 16, 10, INK) + ln("M-86 -24 L-40 -10 M38 -24 L-6 -10", INK, 10) + ln("M-44 46 Q-14 62 14 44", INK, 8) : ""); }
  function tapIco() {        // vodovodny kohutik, cca 230 x 230
    var p = "M66 92 V-14 Q66 -78 2 -78 Q-60 -78 -60 -18 V2", dr = "M-60 30 Q-92 78 -60 98 Q-28 78 -60 30 Z";
    return ln(p, "#1c1030", 58, 'opacity="0.26" transform="translate(0 12)"') + ln(p, CHRD, 58) + ln(p, CHR, 42) + ln("M52 60 V-14 Q52 -64 4 -64", "#ffffff", 9) + pa(rr(-94, -2, 68, 24, 8), CHR, CHRD, 7) + pa(rr(22, 78, 90, 28, 10), CHR, CHRD, 7) + pa(rr(24, -128, 84, 26, 13), RED, REDD, 7) + pa(rr(54, -106, 24, 32, 6), CHR, CHRD, 6) + pa(dr, WAT, WATD, 7) + ln("M-68 66 q-4 14 6 20", "#ffffff", 7); }
  function card(id, x, y, w, h, bg, bd, ic, lab, fs, rot, ik) { var r = rr(-w / 2, -h / 2, w, h, 34); return g(id, at(x, y, sh(r, 16, 0.32) + pa(r, CREAM, INK, 9) + pa(rr(-w / 2 + 18, -h / 2 + 18, w - 36, h - 122, 22), bg, bd, 6) + at(0, -46, ic, 0, ik || 1) + tx(0, h / 2 - 34, fs, INK, lab), rot || 0)); }
  function panArt(id) {      // panvica: ustie elipsa (395,1085) 345 x 104, rucka doprava
    var bd = "M48 1086 Q58 1186 158 1222 Q395 1262 632 1222 Q732 1186 742 1086 Z", hd = "M716 1104 L1036 1062";
    return ln(hd, "#1c1030", 92, 'opacity="0.3" transform="translate(0 16)"') + ln(hd, PAND, 92) + ln(hd, PANC, 70) + ln("M730 1086 L1030 1046", "#7568b8", 12) + g(id + "hh", ln("M736 1101 L1036 1062", "#ff4a26", 70, 'opacity="0.75"') + ln("M740 1088 L1030 1050", "#ffb04a", 14)) + ci(1036, 1062, 13, PAND) + sh(bd, 18, 0.35) + pa(bd, PANC, PAND, 11) + ln("M96 1150 Q150 1196 260 1212", "#6a5dab", 13) + el(395, 1086, 347, 104, "#6457a4", PAND, 11) + el(395, 1092, 308, 82, "#2c2350") + el(395, 1096, 280, 70, "#a8322c") + g(id + "h", el(395, 1100, 236, 55, "#ff5a2a") + el(395, 1104, 150, 33, "#ffc046")); }

  // ---------------------------------------------------------------- casova os
  function loopTo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); tl.fromTo(sel, a, Object.assign({}, b, { duration: p, ease: b.ease || "none", repeat: n - 1, immediateRender: false }), 0); }
  function yoyo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); tl.fromTo(sel, a, Object.assign({}, b, { duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), 0); }
  function pop(sel, t, org, s0, r, d) { tl.fromTo(sel, { scale: s0 === undefined ? 0.3 : s0, rotation: r || 0, svgOrigin: org }, { svgOrigin: org, scale: 1, rotation: 0, duration: d || 0.32, ease: "back.out(2.2)", immediateRender: false }, t); }
  function ft(sel, a, b, t, d, e, rep) { tl.fromTo(sel, a, Object.assign({}, b, { duration: d, ease: e || "power2.out", immediateRender: false }, rep ? { repeat: rep, yoyo: true } : {}), t); }
  function svgScene(id, inner) { var d = document.createElement("div"); d.className = "ms"; d.id = "hp_" + id; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 960px;opacity:" + (id === "P" ? 1 : 0); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + inner + "</svg>"; document.getElementById("camRot").appendChild(d); }
  function mk(id, slot, legs, o) { var h = PF.charBiped(Object.assign({ id: id }, HERO, o || {})); document.getElementById(slot).appendChild(document.getElementById(id + "_float")); S("#" + id + "_shadow", { opacity: 0 }, 0); if (!legs) S("#" + id + "_legs", { opacity: 0 }, 0); return h; }
  function face(h, t, eyes, mouth, lids, bl, br, by, d) { h.eyes(eyes, t); h.mouth(mouth, t); h.lids(lids || 0, t, d || 0.12); h.brows(bl || 0, br || 0, by || 0, t, d || 0.15); }
  function burnGlow(id, k) { document.getElementById(id + "_armL").insertAdjacentHTML("beforeend", g(id + "_bg", '<circle cx="428" cy="1164" r="' + Math.round(86 * (k || 1)) + '" fill="url(#hp_gR)"/>' + ln("M362 1118 l-22 -20 M428 1240 v28 M494 1118 l22 -20 M356 1190 l-28 10 M500 1190 l28 10", "#ff5a2a", 9))); }
  function go(t, id, how, cx, cy) { var a = "#hp_" + cur, b = "#hp_" + id, d = how === "cut" ? 0 : how === "up" ? 0.3 : 0.26; Z++; if (id === cur) return; cur = id; t = Math.max(0, t);
    S(b, { zIndex: Z, opacity: 1, clipPath: "none", x: 0, y: 0, rotation: 0, scale: 1 }, t);
    if (how === "iris") tl.fromTo(b, { clipPath: "circle(0px at " + cx + "px " + cy + "px)" }, { clipPath: "circle(1500px at " + cx + "px " + cy + "px)", duration: d, ease: "power2.in", immediateRender: false }, t);
    if (how === "up") tl.fromTo(b, { y: 2050, rotation: 5 }, { y: 0, rotation: 0, duration: d, ease: "power3.out", immediateRender: false }, t);
    S(a, { opacity: 0 }, t + d + 0.02); if (d) S(b, { clipPath: "none" }, t + d + 0.02); }
  function slam(id, t, k) { S("#" + id, { opacity: 1 }, t); tl.fromTo("#" + id + "i", { scale: 2.6, rotation: -25, svgOrigin: "0 0" }, { scale: 1, rotation: 0, svgOrigin: "0 0", duration: 0.15, ease: "power3.in", immediateRender: false }, t); PF.punch(t + 0.14, 1.03); shake(t + 0.14, 0.22, k || 9); }
  function jit(sel, t, d, a) { tl.fromTo(sel, { x: -a, y: a * 0.4 }, { x: a, y: -a * 0.4, duration: 0.045, ease: "none", yoyo: true, repeat: Math.max(1, Math.round(d / 0.045)) | 1, immediateRender: false }, t); S(sel, { x: 0, y: 0 }, t + ((Math.max(1, Math.round(d / 0.045)) | 1) + 1) * 0.045 + 0.01); }

  // =====================================================================  P: panvica, ruka, tri karty (frame 0)
  // ruka na rucke: palec, dlan a predlaktie su JEDNA silueta (ziadny spoj na zapasti), styri prsty lezia navrchu
  var ARM = "M1018 1110 C1042 1190 1042 1262 1014 1326 C1001 1356 1002 1384 1008 1414 C1040 1590 1100 1760 1190 1950 Q1290 2180 1330 2420 H930 Q900 2110 880 2010 C836 1790 816 1640 810 1490 C808 1440 798 1408 770 1374 C706 1302 652 1226 634 1130 C624 1072 646 1032 680 1032 C712 1033 722 1068 724 1100 C726 1134 738 1160 762 1180 L800 1090 Q876 1065 1018 1110 Z";
  function fist(x, y, r, k, m) { var i, s = "", H4 = [26, 4, 0, 16], e = "";   // prsty vyrastaju z chrbta ruky: dole bez obrysu, medzi nimi len kratke ciary
    for (i = 0; i < 4; i++) { var L = -86 + i * 43, T = -74 + H4[i], d = "M" + L + " 60 V" + (T + 22) + " q0 -22 21.5 -22 q21.5 0 21.5 22 V60";
      s += pa(d + " V92 H" + (L + (i ? 0 : 12)) + " V60 Z", SK) + ln(d, SKD, 6) + pa(rr(L + 9, T + 6, 25, 27, 11), SKL) + ln("M" + (L + 13) + " " + (T + 52) + " q8.5 5 17 0", SKD, 4, 'opacity="0.55"'); e += ln("M" + (L + 10) + " 76 q11 -11 23 0", SKD, 4.5, 'opacity="0.6"'); }
    return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ") scale(" + (m * k) + " " + k + ')">' + s + e + "</g>"; }
  function smokeCol(id, x, seed, k) { var s = "", i, j, r = PF.rnd(seed), q = [[0, 0, 1], [64, -200, 0.82], [-46, -392, 1.12]]; for (j = -1; j < 4; j++) for (i = 0; i < 3; i++) s += cloud(x + q[i][0] * k, 1060 - j * 570 + q[i][1], q[i][2] * k * 0.9, "#f8eef6", "#c9b3d3"); return g(id, s); }
  var FL = [[64, 60, 236], [164, 56, 178], [262, 52, 150], [360, 54, 160], [458, 52, 146], [556, 54, 166], [652, 58, 190], [738, 56, 214]];
  function buildP() {
    var s = '<defs>' + rad("hp_gR", "#ff2f14", 0.95, 0) + rad("hp_gO", "#ffcf5a", 0.95, 0) + '<clipPath id="hp_cS"><rect x="-400" y="-400" width="1900" height="1490"/></clipPath></defs>', i;
    s += '<rect x="-400" y="-400" width="1900" height="2800" fill="#ff8343"/>' + g("hp_Pr", rays(540, 1050, "#ffa25f", 13)) + '<circle cx="420" cy="1080" r="620" fill="url(#hp_gO)" opacity="0.8"/>';
    s += '<g clip-path="url(#hp_cS)">' + smokeCol("hp_Ps0", 250, 3, 1.05) + smokeCol("hp_Ps1", 560, 4, 0.9) + "</g>";   // orez: dym sa rodi az za okrajom panvice
    // sporak
    s += pa("M-60 1268 H1140 V1360 H-60 Z", "#5a5088", "#2b2448", 9) + ln("M40 1300 H760", "#2b2448", 26) + ln("M130 1262 V1300 M655 1262 V1300", "#2b2448", 22);
    FL.forEach(function (q, k) { s += g("hp_Pf" + k, flame(q[0], 1300, q[1], q[2])); });
    s += pa("M-60 1348 H1140 V2300 H-60 Z", "#2fb3ab", "#1b7d78", 10) + pa("M-60 1348 H1140 V1372 H-60 Z", "#6fd6cd");
    [110, 330, 550].forEach(function (x, k) { s += sh("M" + (x - 64) + " 1574 a64 64 0 1 0 128 0 a64 64 0 1 0 -128 0 Z", 12, 0.32) + ci(x, 1574, 64, RED, REDD, 9) + at(x, 1574, pa(rr(-11, -54, 22, 66, 10), CREAM), [-40, 70, 10][k]); });
    s += cut(rr(56, 1700, 968, 700, 44), "#269c95", "#1b7d78", 9) + cut(rr(130, 1730, 820, 44, 22), CHR, CHRD, 8) + pa(rr(150, 1822, 780, 400, 34), "#4a2f52", "#1b7d78", 9) + '<ellipse cx="540" cy="1960" rx="330" ry="110" fill="#ff8a2b" opacity="0.55"/>';
    // panvica + ruka
    s += g("hp_Pp", panArt("hp_Pp"));
    s += '<circle id="hp_Pg" cx="872" cy="1084" r="290" fill="url(#hp_gR)"/>';
    s += g("hp_Pbs", at(872, 1070, g("hp_Pbsi", pa(burst(12, 210, 330, 0.1), "#fff3c4", null, 0) + pa(burst(12, 170, 272, 0.36), GOLD, null, 0) + pa(burst(12, 130, 214, 0.1), "#ff6a2a", null, 0))), 0);
    s += g("hp_Ph", sh(ARM, 14, 0.3) + pa(ARM, SK, SKD, 10) + ln("M838 1486 Q856 1640 890 1780", SKL, 14, 'opacity="0.8"') + pa("M660 1050 q26 -8 34 18 q4 20 0 34 q-20 10 -36 0 q-8 -30 2 -52 Z", SKL) + ln("M664 1160 q18 16 40 6", SKD, 7, 'opacity="0.5"') + fist(878, 1078, -7, 1.62, -1) + g("hp_Phg", '<circle cx="878" cy="1090" r="190" fill="url(#hp_gR)" opacity="0.62"/>'));
    s += g("hp_Pb0", bolt(694, 934, -44, 1.12)) + g("hp_Pb1", bolt(866, 906, -4, 0.92)) + g("hp_Pb2", bolt(1030, 930, 40, 1.0));
    // karty
    s += g("hp_Pc", card("hp_Pc0", 206, 650, 304, 356, "#4aa3e8", "#22649f", iceCube(), "ICE", 66, -6, 0.98) + card("hp_Pc1", 540, 632, 304, 356, "#e5588a", "#a8325f", butter(), "BUTTER", 60, 2, 0.88) + card("hp_Pc2", 874, 650, 304, 356, "#ffb531", "#c77f12", tapIco(), "TAP", 66, 6, 0.92));
    svgScene("P", s); P("hp_Ph", 878, 1300); P("hp_Pc", 540, 640); P("hp_Pp", 395, 1150); P("hp_Pg", 872, 1084);
    loopTo("#hp_Pr", { rotation: 0, svgOrigin: "540 1050" }, { rotation: 55.3846, svgOrigin: "540 1050" }, 8);
    loopTo("#hp_Ps0", { y: 0 }, { y: -570 }, 3.4); loopTo("#hp_Ps1", { y: 0 }, { y: -570 }, 2.6);
    FL.forEach(function (q, k) { yoyo("#hp_Pf" + k, { scaleY: 0.82, scaleX: 1.06, skewX: -4, svgOrigin: q[0] + " 1300" }, { scaleY: 1.18, scaleX: 0.92, skewX: 5, svgOrigin: q[0] + " 1300" }, [0.36, 0.44, 0.31, 0.5, 0.38, 0.33, 0.47, 0.41][k]); });
    [206, 540, 874].forEach(function (x, k) { yoyo("#hp_Pc" + k, { rotation: -2.2, y: 5, svgOrigin: x + " 650" }, { rotation: 2.2, y: -9, svgOrigin: x + " 650" }, [1.5, 1.2, 1.7][k]); });
    yoyo("#hp_Pph", { opacity: 0.65 }, { opacity: 1 }, 0.5); yoyo("#hp_Pphh", { opacity: 0.7 }, { opacity: 1 }, 0.44); yoyo("#hp_Phg", { opacity: 0.55 }, { opacity: 1 }, 0.44);
    [[694, 934], [866, 906], [1030, 930]].forEach(function (q, k) { yoyo("#hp_Pb" + k, { scale: 0.86, svgOrigin: q[0] + " " + q[1] }, { scale: 1.12, svgOrigin: q[0] + " " + q[1] }, 0.4 + k * 0.05); });
  }
  function pReset(t, cards) { X("hp_Ph", { tx: 0, ty: 0, r: 0 }, t, 0); S("#hp_Pbs", { opacity: 0 }, t); S("#hp_Pc", { opacity: cards ? 1 : 0 }, t); X("hp_Pg", { s: 1 }, t, 0); }
  function hiss(t) {   // "hot": vybuch hviezdy, ruka trhne a pusti rucku
    S("#hp_Pbs", { opacity: 1 }, t); ft("#hp_Pbsi", { scale: 0.2, rotation: -20, svgOrigin: "0 0" }, { scale: 1.15, rotation: 8, svgOrigin: "0 0" }, t, 0.16, "power3.out"); ft("#hp_Pbsi", { scale: 1.15, svgOrigin: "0 0" }, { scale: 0.98, svgOrigin: "0 0" }, t + 0.18, 0.11, "sine.inOut", 7);
    X("hp_Pg", { s: 1.45 }, t, 0.15); shake(t, 0.35, 12); PF.punch(t + 0.03, 1.05);
    X("hp_Ph", { r: -4, tx: -8 }, t, 0.06); X("hp_Ph", { r: 4, tx: 10 }, t + 0.07, 0.07); X("hp_Ph", { r: -3, tx: -6 }, t + 0.15, 0.07); X("hp_Ph", { r: 4, tx: 8 }, t + 0.23, 0.07);
    X("hp_Ph", { r: 13, tx: 44, ty: -116 }, t + 0.32, 0.2, "back.out(2)"); X("hp_Ph", { r: 5, tx: 26, ty: -96 }, t + 0.54, 0.13, "sine.inOut"); X("hp_Ph", { r: 14, tx: 48, ty: -118 }, t + 0.68, 0.13, "sine.inOut"); X("hp_Ph", { r: 6, tx: 28, ty: -98 }, t + 0.82, 0.13, "sine.inOut"); X("hp_Ph", { r: 13, tx: 44, ty: -114 }, t + 0.96, 0.13, "sine.inOut"); X("hp_Ph", { r: 6, tx: 30, ty: -100 }, t + 1.1, 0.13, "sine.inOut");
  }
  A.open = function (t) { ft("#hp_Pc", { y: 0 }, { y: 0 }, 0, 0.1); };
  A.hot = function (t) { hiss(t - 0.03); };

  // =====================================================================  K: kuchyna (panorama), beh doprava k mraznicke / dolava ku kohutiku
  var WS = 1;
  function buildK() {
    var s = "", i, j, d = "", c1 = "#f0835a", c2 = "#b4512e", c3 = "#f9a27c";
    s += '<rect x="-1800" y="-600" width="4700" height="1800" fill="#3fb6a8"/>';
    for (i = -12; i < 20; i++) d += "M" + (i * 150) + " -600 V1000 "; for (j = -4; j < 7; j++) d += "M-1800 " + (j * 150 - 10) + " H2900 "; s += ln(d, "#5accbd", 7);
    // okno nad drezom
    s += cut(rr(-960, 236, 560, 480, 26), CREAM, "#c9b38f", 9, 14) + '<clipPath id="hp_kw"><path d="' + rr(-926, 270, 492, 412, 14) + '"/></clipPath><g clip-path="url(#hp_kw)"><rect x="-930" y="266" width="500" height="420" fill="#7ed3f7"/>' + ci(-540, 360, 58, GOLD) + '<circle cx="-540" cy="360" r="92" fill="' + GOLD + '" opacity="0.3"/>' + g("hp_Kc0", cloud(-800, 380, 0.52, "#ffffff", "#bfe6f7")) + pa("M-940 640 Q-800 520 -660 620 Q-540 540 -420 620 V700 H-940 Z", "#4bb06d") + pa("M-940 670 Q-760 600 -600 668 Q-500 630 -420 670 V700 H-940 Z", "#2f8f55") + "</g>" + ln("M-680 270 V682 M-926 476 H-434", CREAM, 20);
    // polica a digestor
    s += cut("M320 -300 H760 V300 L840 470 H240 L320 300 Z", CHR, CHRD, 9) + ln("M250 440 H830", CHRD, 7) + pa(rr(420, 372, 240, 26, 13), RED);
    s += cut(rr(-300, 560, 440, 30, 10), "#c98a4e", "#8a5a2c", 7);
    [[-250, "#ffd34d"], [-160, "#f0835a"], [-70, "#ffffff"]].forEach(function (q) { s += cut(rr(q[0], 460, 66, 100, 14), q[1], INK, 6, 5); }); s += cut("M36 560 q-26 -60 -2 -100 h50 q24 40 -2 100 Z", "#8a63d6", INK, 6, 5);
    s += cut(rr(880, 120, 400, 470, 24), c1, c2, 9) + pa(rr(904, 146, 168, 418, 14), c3, c2, 6) + pa(rr(1088, 146, 168, 418, 14), c3, c2, 6) + ci(1050, 480, 13, CREAM, c2, 5) + ci(1110, 480, 13, CREAM, c2, 5);
    // podlaha
    var ys = [1440, 1500, 1580, 1686, 1822, 1996, 2300], fw = 190, sk = 0.5; s += '<rect x="-2600" y="1440" width="6300" height="900" fill="#fff0d2"/>'; d = ""; for (j = 0; j < 6; j++) for (i = -13; i < 20; i++) if ((i + j) % 2 === 0) { var xa = i * fw - (ys[j] - 1440) * sk, xb = i * fw - (ys[j + 1] - 1440) * sk; d += "M" + f1(xa) + " " + ys[j] + " h" + fw + " L" + f1(xb + fw) + " " + ys[j + 1] + " h" + (-fw) + " Z "; } s += pa(d, "#e9b684");
    // linka
    s += pa("M-1800 985 H1310 V1440 H-1800 Z", c1, c2, 9) + pa("M-1800 1418 H1310 V1446 H-1800 Z", "#7c3a22");
    for (i = -1740; i < 1250; i += 306) if (i < 280 - 306 || i > 700) s += pa(rr(i + 14, 1022, 278, 376, 18), c3, c2, 6) + pa(rr(i + 98, 1052, 110, 20, 10), CREAM, c2, 5);
    s += cut("M-1800 932 H1316 V986 H-1800 Z", "#fff3dc", "#c9a877", 8, 12);
    // drez a kohutik
    s += cut("M-960 924 H-400 V1130 Q-404 1176 -450 1176 H-910 Q-956 1176 -960 1130 Z", "#ffffff", "#9fb1c8", 9) + ln("M-926 1000 V1110", "#dce6f2", 12) + '<g id="hp_Kst" opacity="0">' + pa("M-664 772 h84 v150 h-84 Z", WAT, WATD, 6) + g("hp_Ksw", ln("M-640 600 v44 M-606 640 v60 M-640 720 v44 M-606 760 v60 M-640 840 v44 M-606 880 v36", "#ffffff", 9)) + "</g>";
    var tp = "M-820 930 V640 Q-820 520 -720 520 Q-622 520 -622 640 V742";
    s += ln(tp, "#1c1030", 88, 'opacity="0.25" transform="translate(0 14)"') + ln(tp, CHRD, 88) + ln(tp, CHR, 68) + ln("M-838 900 V640 Q-838 536 -730 536", "#ffffff", 13) + pa(rr(-676, 728, 108, 44, 12), CHR, CHRD, 8) + pa(rr(-880, 900, 120, 34, 12), CHR, CHRD, 8) + g("hp_Kth", pa(rr(-772, 760, 96, 30, 15), RED, REDD, 8));
    // sporak s panvicou
    s += cut(rr(300, 950, 480, 510, 22), "#fdf6ea", "#b9a98c", 9) + pa("M300 1000 H780 V1090 H300 Z", "#e9ddc6") + [372, 480, 600, 708].map(function (x) { return ci(x, 1046, 27, RED, REDD, 6) + ln("M" + x + " 1046 v-18", CREAM, 7); }).join("") + pa(rr(344, 1130, 392, 270, 26), "#4a2f52", "#b9a98c", 8) + el(540, 1330, 130, 50, "#ff8a2b", null, 0, 'opacity="0.55"') + pa(rr(374, 1108, 332, 26, 13), CHR, CHRD, 6);
    s += g("hp_Ks", cloud(420, 700, 0.62, "#f8eef6", "#c9b3d3") + cloud(500, 560, 0.5, "#f8eef6", "#c9b3d3") + cloud(430, 430, 0.7, "#f8eef6", "#c9b3d3")) + at(372, 372, panArt("hp_Kp"), 0, 0.5);
    // chladnicka: hore mraznicka (otvori sa), dole chladnicka
    s += sh(rr(1330, 400, 540, 1080, 66), 16, 0.35, 10) + pa(rr(1330, 400, 540, 1080, 66), "#e3f5fd", "#3c6f9e", 11) + pa(rr(1356, 926, 488, 520, 40), "#cfeefb", "#3c6f9e", 8) + pa(rr(1390, 980, 34, 190, 17), CHR, CHRD, 7) + ln("M1820 980 V1380", "#ffffff", 14) + pa(rr(1380, 1470, 70, 34, 10), "#3c6f9e") + pa(rr(1750, 1470, 70, 34, 10), "#3c6f9e");
    s += pa(rr(1356, 430, 488, 476, 40), "#2456a8", "#3c6f9e", 8) + '<clipPath id="hp_kf"><path d="' + rr(1360, 434, 480, 468, 38) + '"/></clipPath><g clip-path="url(#hp_kf)"><circle cx="1600" cy="680" r="330" fill="url(#hp_gI)"/>' + pa("M1350 430 H1850 V500 Q1820 560 1796 500 Q1772 590 1740 504 Q1716 548 1690 500 Q1660 600 1624 504 Q1596 550 1570 500 Q1540 580 1506 504 Q1480 546 1452 500 Q1420 586 1392 500 Q1370 530 1350 500 Z", "#f3fcff", "#9fd8f2", 6) + pa("M1350 910 V866 Q1420 838 1500 858 Q1600 830 1700 858 Q1780 838 1850 862 V910 Z", "#f3fcff", "#9fd8f2", 6) + "</g>";
    s += g("hp_Ki", at(1596, 712, iceCube(true), 0, 1.42));
    s += g("hp_Kd", g("hp_Kdf", pa(rr(1350, 424, 500, 488, 44), "#bfe8fa", "#3c6f9e", 9) + pa(rr(1384, 470, 34, 190, 17), CHR, CHRD, 7) + ln("M1822 480 V850", "#ffffff", 14) + '<g transform="translate(1620 668)">' + [0, 60, 120].map(function (a) { return '<g transform="rotate(' + a + ')">' + ln("M0 -120 V120 M-34 -96 L0 -62 L34 -96 M-34 96 L0 62 L34 96", "#4aa3e8", 17) + "</g>"; }).join("") + "</g>") + g("hp_Kdb", pa(rr(1350, 424, 500, 488, 44), "#e9f8fe", "#3c6f9e", 9) + pa(rr(1400, 480, 400, 150, 20), "#cfeefb", "#8fc3df", 7) + pa(rr(1400, 690, 400, 150, 20), "#cfeefb", "#8fc3df", 7), 0));
    s += g("hp_Kfg", g("hp_Kf0", cloud(1430, 930, 0.95, "#f4fcff", "#b5def0")) + g("hp_Kf1", cloud(1690, 950, 1.1, "#f4fcff", "#b5def0")) + g("hp_Kf2", cloud(1300, 860, 0.72, "#f4fcff", "#b5def0")), 0);
    var bub = g("hp_Kh", "");
    var over = g("hp_Kq", '<rect x="-400" y="-400" width="1900" height="2800" fill="#1c1030" opacity="0.2"/>' + at(540, 300, g("hp_Kqi", sh("M-170 0 a170 170 0 1 0 340 0 a170 170 0 1 0 -340 0 Z", 16, 0.4) + ci(0, 0, 170, RED, CREAM, 18) + pa(rr(-74, -84, 52, 168, 14), CREAM) + pa(rr(22, -84, 52, 168, 14), CREAM))), 0);
    svgScene("K", '<defs><radialGradient id="hp_gI"><stop offset="0" stop-color="#d9f6ff"/><stop offset="0.6" stop-color="#6fc3ee"/><stop offset="1" stop-color="#2f6fc0"/></radialGradient></defs>' + g("hp_Kw", s) + bub + g("hp_Kfr", "") + over);
    P("hp_Kw", 0, 0, { tx: 120 }); P("hp_Kd", 1846, 668); P("hp_Ki", 1596, 760); P("hp_Kh", 540, 1500); P("hp_Kth", -772, 775);
    B.k = mk("hpk", "hp_Kh", true); X("hpk_float", { tx: -150, ty: 90 }, 0, 0); burnGlow("hpk"); face(B.k, 0, "eyesN", "mWob", 0, -18, 18, -10); B.k.look(12, 0, 0, 0);
    document.getElementById("hp_Kh").insertAdjacentHTML("afterbegin", '<ellipse id="hp_Kshd" cx="390" cy="1560" rx="190" ry="26" fill="#1c1030" opacity="0.3"/>'); P("hp_Kshd", 390, 1560);
    yoyo("#hp_Kf0", { x: -16, y: 0 }, { x: 22, y: 14 }, 1.5); yoyo("#hp_Kf1", { x: 18, y: 6 }, { x: -20, y: -8 }, 1.9); yoyo("#hp_Kf2", { x: -10, y: 8 }, { x: 24, y: -6 }, 1.3); yoyo("#hp_Kc0", { x: -30 }, { x: 40 }, 6); yoyo("#hp_Ks", { y: 14 }, { y: -26 }, 1.2);
    loopTo("#hp_Ksw", { y: 0 }, { y: 160 }, 0.32); yoyo("#hpk_bg", { opacity: 0.55 }, { opacity: 1 }, 0.44);
  }
  A.run = function (t) {   // vybehne doprava, kuchyna ubieha
    go(t - 0.05, "K", "cut"); X("hp_Kw", { tx: 120 }, 0, 0); X("hp_Kw", { tx: -790 }, t - 0.02, 0.62, "power2.inOut"); X("hpk_float", { r: 9, tx: -170 }, t - 0.02, 0.2);
    B.k.run(t - 0.04, t + 0.5, 0.24, 128, -70, 0.55); X("hp_Kshd", { tx: -20 }, t, 0);
  };
  A.ice = function (t) {   // dvierka mraznicky sa otvoria, siahne po ladovej kocke
    ft("#hp_Kd", { scaleX: 1, svgOrigin: "1846 668" }, { scaleX: 0, svgOrigin: "1846 668" }, t, 0.14, "power1.in"); S("#hp_Kdf", { opacity: 0 }, t + 0.14); S("#hp_Kdb", { opacity: 1 }, t + 0.14); ft("#hp_Kd", { scaleX: 0, svgOrigin: "1846 668" }, { scaleX: -0.3, svgOrigin: "1846 668" }, t + 0.14, 0.2, "back.out(1.6)");
    O("#hp_Kfg", 0, 1, t + 0.06, 0.2); X("hp_Ki", { s: 0.6 }, t - 0.02, 0); X("hp_Ki", { s: 1.06 }, t + 0.1, 0.25, "back.out(2)"); X("hp_Ki", { s: 1 }, t + 0.36, 0.2);
    X("hpk_float", { r: 13, tx: -140 }, t + 0.22, 0.3, "back.out(1.4)"); B.k.arm("R", -112, t + 0.24, 0.22, "back.out(1.6)"); B.k.arm("L", 134, t + 0.24, 0.2); B.k.mouth("mO", t + 0.2); B.k.look(14, -4, t + 0.1, 0.1); X("hpk_legL", { r: 16, sy: 0.86 }, t + 0.3, 0.16); X("hpk_legR", { r: -8 }, t + 0.3, 0.16);
  };
  A.stop = function (t) {   // stopka: obraz stuhne, velke tlacidlo pauza
    S("#hp_Kq", { opacity: 1 }, t - 0.02); ft("#hp_Kqi", { scale: 2.7, rotation: -20, svgOrigin: "0 0" }, { scale: 1, rotation: 0, svgOrigin: "0 0" }, t - 0.02, 0.15, "power3.in"); PF.punch(t + 0.13, 1.05); shake(t + 0.13, 0.28, 13);
    ft("#hp_Kqi", { scale: 1, svgOrigin: "0 0" }, { scale: 1.07, svgOrigin: "0 0" }, t + 0.36, 0.2, "sine.inOut", 5); B.k.look(4, 2, t + 0.5, 0.12); B.k.mouth("mWob", t + 0.5); B.k.brows(-18, 18, -10, t + 0.5, 0.12); X("hpk_head", { r: -5 }, t + 0.5, 0.2, "back.out(2)");
  };

  // =====================================================================  C: tri karty na vyber, DON'T LIST
  var CX = [194, 540, 886], BULB = [[30, 96], [150, 133], [280, 118], [410, 82], [540, 66], [670, 82], [800, 118], [930, 133], [1050, 96]];
  function buildC() {
    var s = '<rect x="-400" y="-400" width="1900" height="2800" fill="#6243bd"/>' + g("hp_Cr", rays(540, 640, "#7556d2", 14)), k, o;
    s += '<circle cx="540" cy="620" r="760" fill="url(#hp_gV)"/>';
    for (k = 0; k < 3; k++) s += g("hp_Ce" + k, pa(rr(CX[k] - 150, 420, 300, 384, 34), "#1c1030", CREAM, 9, 'fill-opacity="0.25" stroke-dasharray="30 24"') + tx(CX[k], 676, 190, CREAM, "?", "opacity:0.75"));
    var ic = [["#4aa3e8", "#22649f", iceCube(), "ICE", 70, 1.06], ["#e5588a", "#a8325f", butter(), "BUTTER", 66, 0.94], ["#ffb531", "#c77f12", tapIco(), "TAP", 70, 1.02]];
    o = ""; for (k = 0; k < 3; k++) { var q = ic[k]; o += g("hp_Cc" + k, card("hp_Cw" + k, CX[k], 612, 322, 400, q[0], q[1], q[2], q[3], q[4], 0, q[5]) + g("hp_Cx" + k, at(CX[k] - (k === 2 ? 96 : 0), k === 2 ? 474 : 568, g("hp_Cx" + k + "i", k === 2 ? tick(0.46) : bigX(0.5))), 0), 0); }
    for (k = 0; k < 2; k++) o += g("hp_Cn" + k, at(0, 612, pa(rr(-176, -215, 352, 430, 50), "none", RED, 22)), 0);
    o += g("hp_Cs", at(0, 612, pa(rr(-176, -215, 352, 430, 50), "none", "#5fe39a", 24)), 0);
    s += g("hp_Cg", o);
    s += g("hp_Csp", [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (k) { return g("hp_Csp" + k, star(886, 600, 1.5, k % 2 ? GOLD : "#ffffff")); }).join(""), 0);
    // girlanda so ziarovkami + pult
    s += ln("M-60 40 Q130 170 330 96 Q540 20 750 96 Q950 170 1140 40", "#2f1f66", 9) + BULB.map(function (q, k) { return g("hp_Cu" + k, ci(q[0], q[1], 27, k % 2 ? GOLD : "#ff8fb4", "#2f1f66", 6) + ci(q[0] - 8, q[1] - 8, 7, "#ffffff")); }).join("");
    s += '<g id="hp_Ch"></g>' + cut("M-60 1640 H1140 V2300 H-60 Z", "#f0835a", "#b4512e", 10, -8) + cut("M-80 1606 H1160 V1668 H-80 Z", "#fff3dc", "#c9a877", 9, 8) + [90, 270, 450, 630, 810, 990].map(function (x, k) { return g("hp_Cv" + k, ci(x, 1746, 34, k % 2 ? GOLD : "#ffffff", "#b4512e", 8)); }).join("") + pa("M-60 1826 H1140 V1846 H-60 Z", "#b4512e", null, 0, 'opacity="0.5"');
    // zoznam
    var cl = sh(rr(-216, -226, 432, 470, 30), 16, 0.35) + pa(rr(-216, -226, 432, 470, 30), "#c98a4e", "#7d4f24", 10) + pa(rr(-188, -186, 376, 404, 12), CREAM, "#d8cbb0", 6) + pa(rr(-92, -262, 184, 70, 18), CHR, CHRD, 8) + ci(0, -236, 11, CHRD);
    cl += tx(0, -96, 62, RED, "DON’T LIST", "letter-spacing:-1px") + ln("M-160 -66 H160", INK, 7);
    [18, 144].forEach(function (y, k) { cl += '<g transform="translate(-136 ' + (y - 22) + ') scale(0.13)">' + pa("M-250 -190 L-186 -254 L254 186 L190 250 Z", RED) + pa("M250 -194 L188 -256 L-254 190 L-188 254 Z", RED) + "</g>" + g("hp_Cq" + k, tx(34, y + 6, 78, "#85765d", "? ? ?")) + g("hp_Cl" + k, tx(34, y + 2, 66, INK, k ? "BUTTER" : "ICE"), 0) + (k ? "" : ln("M-160 60 H160", "#d8cbb0", 5)); });
    s += g("hp_Cbo", g("hp_Cb", at(800, 1120, cl, 4)), 0);
    // PICK ONE + ubiehajuci cas
    s += g("hp_Ct", g("hp_Cti", at(540, 208, sh(rr(-392, -108, 784, 216, 30), 14, 0.35) + pa(rr(-392, -108, 784, 216, 30), CREAM, RED, 14) + tx(0, 14, 120, RED, "PICK ONE", "letter-spacing:2px") + pa(rr(-350, 50, 700, 36, 18), INK) + g("hp_Cbar", pa(rr(-344, 56, 688, 24, 12), GOLD)) + g("hp_Cbar2", pa(rr(-344, 56, 688, 24, 12), "#ff5a3c"), 0), -1.5)));
    svgScene("C", '<defs>' + rad("hp_gV", "#a98bff", 0.75, 0) + "</defs>" + s);
    [0, 1, 2].forEach(function (k) { P("hp_Cc" + k, CX[k], 612); yoyo("#hp_Cw" + k, { rotation: -1.6, y: 4, svgOrigin: CX[k] + " 612" }, { rotation: 1.6, y: -7, svgOrigin: CX[k] + " 612" }, [1.3, 1.6, 1.15][k]); });
    P("hp_Cg", 540, 612); P("hp_Cb", 800, 1120, { ty: 1000, r: 24 }); P("hp_Ct", 540, 208, { ty: -420 }); P("hp_Ch", 540, 1100);
    B.c = mk("hpc", "hp_Ch"); X("hpc_float", { ty: 560, s: 1.32 }, 0, 0); burnGlow("hpc"); B.c.arm("L", 158, 0, 0); B.c.arm("R", -16, 0, 0); face(B.c, 0, "eyesN", "mWob", 0, -16, 16, -8); B.c.look(0, -12, 0, 0);
    loopTo("#hp_Cr", { rotation: 0, svgOrigin: "540 640" }, { rotation: 51.4286, svgOrigin: "540 640" }, 9); yoyo("#hpc_bg", { opacity: 0.55 }, { opacity: 1 }, 0.44); yoyo("#hp_Ch", { y: 0 }, { y: -14 }, 1.4); BULB.forEach(function (q, k) { yoyo("#hp_Cu" + k, { opacity: k % 2 ? 0.45 : 1 }, { opacity: k % 2 ? 1 : 0.45 }, 0.62); }); [0, 1, 2, 3, 4, 5].forEach(function (k) { yoyo("#hp_Cv" + k, { opacity: k % 2 ? 0.4 : 1 }, { opacity: k % 2 ? 1 : 0.4 }, 0.62); });
  }
  function cardIn(k, t) {   // karta prileti a dosadne na svoje miesto
    t -= 0.16; if (k === 0) t = Math.max(t, PF.at("b1", "ice") - 0.12);
    S("#hp_Cc" + k, { opacity: 1 }, t); X("hp_Cc" + k, { ty: [-60, -900, -60][k], tx: [-560, 0, 560][k], r: [-40, 26, 40][k], s: 1.3 }, t - 0.01, 0); X("hp_Cc" + k, { ty: 0, tx: 0, r: 0, s: 1 }, t, 0.24, "back.out(1.25)"); S("#hp_Ce" + k, { opacity: 0 }, t + 0.2); PF.punch(t + 0.2, 1.025); shake(t + 0.2, 0.16, 6);
    B.c.look([-15, 0, 15][k], -13, t + 0.14, 0.12); X("hpc_head", { r: [-7, 0, 7][k] }, t + 0.14, 0.2, "back.out(2)");
  }
  G.ice = function (t) { go(t - 0.3, "C", "iris", 540, 300); X("hp_Ct", { ty: 0 }, t - 0.18, 0.34, "back.out(1.5)"); cardIn(0, t); };
  G.butter = function (t) { cardIn(1, t); };
  G.tap = function (t) { cardIn(2, t); };
  G.one = function (t) {   // "one helps": zeleny ram skace po kartach
    S("#hp_Cs", { opacity: 1 }, t - 0.02); [0, 2, 1, 0, 1, 2, 0, 1].forEach(function (k, i) { var a = t - 0.02 + i * 0.16; S("#hp_Cs", { x: CX[k] }, a); X("hp_Cc" + k, { s: 1.07 }, a, 0.06, "power2.out"); X("hp_Cc" + k, { s: 1 }, a + 0.07, 0.09, "sine.in"); B.c.look([-15, 0, 15][k], -13, a, 0.06); }); S("#hp_Cs", { opacity: 0 }, t + 1.27);
  };
  G.list = function (t) {   // "the other two ... don't list": dva cervene ramy a zoznam
    var u = t - 0.05, w = PF.at("b2", "list"); S("#hp_Cn0,#hp_Cn1", { opacity: 1 }, u); [[0, 1], [1, 2], [0, 2], [0, 1], [1, 2]].forEach(function (q, i) { var a = u + i * 0.16; S("#hp_Cn0", { x: CX[q[0]] }, a); S("#hp_Cn1", { x: CX[q[1]] }, a); q.forEach(function (k) { X("hp_Cc" + k, { s: 1.05 }, a, 0.05); X("hp_Cc" + k, { s: 1 }, a + 0.06, 0.08); }); }); S("#hp_Cn0,#hp_Cn1", { opacity: 0 }, u + 0.8);
    X("hpc_float", { tx: -196 }, u + 0.5, 0.3, "power2.inOut"); S("#hp_Cbo", { opacity: 1 }, w - 0.43); X("hp_Cb", { ty: 0, r: 0 }, w - 0.42, 0.42, "back.out(1.4)"); B.c.look(15, 6, w - 0.2, 0.15); X("hpc_head", { r: 6 }, w - 0.2, 0.25);
  };
  G.pick = function (t) {   // "pick fast": cas ubieha az po odpoved
    var e = PF.at("b3", "not") - 0.03, n, d = e - t; X("hp_Ct", { s: 1.12 }, t, 0.12, "power2.out"); X("hp_Ct", { s: 1.02 }, t + 0.13, 0.2, "sine.inOut"); ft("#hp_Cbar", { scaleX: 1, svgOrigin: "-344 68" }, { scaleX: 0, svgOrigin: "-344 68" }, t, d, "none"); ft("#hp_Cbar2", { scaleX: 1, svgOrigin: "-344 68" }, { scaleX: 0, svgOrigin: "-344 68" }, t, d, "none"); S("#hp_Cbar2", { opacity: 1 }, t + d * 0.55);
    for (n = 0; n < 4; n++) { var k = [0, 1, 2, 1][n], a = t + 0.12 + n * 0.3; B.c.look([-15, 0, 15][k], -13, a, 0.08); X("hpc_head", { r: [-7, 0, 7][k] }, a, 0.12); X("hp_Cc" + k, { s: 1.1, ty: -14 }, a, 0.1, "power2.out"); X("hp_Cc" + k, { s: 1, ty: 0 }, a + 0.11, 0.16, "sine.inOut"); }
    X("hp_Ct", { ty: -420 }, e + 0.02, 0.2, "power2.in");
  };
  function out(k, t, mo) { slam("hp_Cx" + k, t - 0.1, 11); X("hp_Cc" + k, { s: 0.9, r: k ? 5 : -5 }, t + 0.04, 0.16, "back.out(2)"); B.c.mouth(mo || "mO", t); B.c.look([-15, 0, 15][k], -13, t - 0.02, 0.08); S("#hp_Cq" + k, { opacity: 0 }, t + 0.3); S("#hp_Cl" + k, { opacity: 1 }, t + 0.3); ft("#hp_Cl" + k, { scale: k ? 1.25 : 1.6, svgOrigin: "34 " + (k ? 124 : -2) }, { scale: 1, svgOrigin: "34 " + (k ? 124 : -2) }, t + 0.3, 0.14, "power3.in"); }
  G.xice = function (t) { X("hp_Cg", { ty: -96, s: 0.98 }, PF.at("b3", "not") + 0.02, 0.3, "back.out(1.3)"); out(0, t); };
  G.back = function (t) { go(t + 0.02, "C", "iris", 540, 520); B.c.look(0, -13, t, 0); B.c.mouth("mWob", t); X("hpc_head", { r: 0 }, t, 0); X("hp_Cc1", { s: 1.1 }, t + 0.3, 0.12); X("hp_Cc1", { s: 1.02 }, t + 0.43, 0.14); };
  G.xbutter = function (t) { out(1, t); };
  G.back2 = function (t) { go(t + 0.02, "C", "iris", 886, 520); B.c.look(15, -13, t, 0); B.c.mouth("mWob", t); X("hpc_head", { r: 5 }, t, 0); X("hp_Cc2", { s: 1.1 }, t + 0.3, 0.12); X("hp_Cc2", { s: 1.02 }, t + 0.43, 0.14); };
  G.ok = function (t) {   // kohutik = spravna odpoved
    slam("hp_Cx2", t - 0.1, 8); X("hp_Cc2", { s: 1.2, ty: 16, tx: -54, r: 3 }, t + 0.04, 0.2, "back.out(2)"); X("hp_Cc0", { s: 0.82, ty: 14 }, t + 0.04, 0.2); X("hp_Cc1", { s: 0.82, ty: 14, tx: -52 }, t + 0.04, 0.2); face(B.c, t + 0.05, "eyesHap", "mBig", 0, 0, 0, -8, 0.1); B.c.arm("R", -146, t + 0.05, 0.22, "back.out(1.8)"); X("hpc_float", { ty: 520 }, t + 0.05, 0.14, "power2.out"); X("hpc_float", { ty: 560 }, t + 0.2, 0.18, "power2.in");
    S("#hp_Csp", { opacity: 1 }, t + 0.03); for (var k = 0; k < 10; k++) { var a = k * 0.628 + 0.2; ft("#hp_Csp" + k, { x: 0, y: -90, rotation: 0, transformOrigin: "50% 50%" }, { x: 380 * Math.cos(a), y: 380 * Math.sin(a) - 90, rotation: 220 }, t + 0.03, 0.6, "power2.out"); } O("#hp_Csp", 1, 0, t + 0.42, 0.22);
  };

  // =====================================================================  H: velka dlan s tvarou (ziara, nikdy rana)
  var FING = [[372, 806, 250, 96, -15], [462, 764, 335, 106, -5], [566, 750, 372, 110, 2], [668, 776, 330, 106, 10]], THU = [716, 1050, 300, 122, 48];
  var PALM = "M322 830 Q318 756 384 748 L686 742 Q750 768 756 850 L764 960 Q770 1096 708 1168 Q690 1200 690 1244 L712 2300 H360 L384 1244 Q384 1204 356 1152 Q318 1060 322 830 Z";
  function hShapes() { return FING.concat([THU]).map(function (q) { return '<rect x="' + (-q[3] / 2) + '" y="' + (-q[2]) + '" width="' + q[3] + '" height="' + (q[2] + 70) + '" rx="' + (q[3] / 2) + '" transform="translate(' + q[0] + " " + q[1] + ") rotate(" + q[4] + ')"/>'; }).join("") + '<path d="' + PALM + '"/>'; }
  function handArt(f, o, l) { var sp = hShapes(), s = '<g fill="' + o + '" stroke="' + o + '" stroke-width="20" stroke-linejoin="round">' + sp + '</g><g fill="' + f + '">' + sp + "</g>";
    FING.forEach(function (q) { s += '<g transform="translate(' + q[0] + " " + q[1] + ") rotate(" + q[4] + ')">' + pa(rr(-q[3] / 2 + 16, -q[2] + 14, q[3] - 32, q[2] * 0.26, 34), l, null, 0, 'opacity="0.8"') + ln("M" + (-q[3] / 2 + 22) + " " + f1(-q[2] * 0.62) + " q" + (q[3] / 2 - 22) + " 12 " + (q[3] - 44) + " 0 M" + (-q[3] / 2 + 22) + " " + f1(-q[2] * 0.3) + " q" + (q[3] / 2 - 22) + " 12 " + (q[3] - 44) + " 0", o, 6, 'opacity="0.55"') + "</g>"; });
    return s + '<g transform="translate(' + THU[0] + " " + THU[1] + ") rotate(" + THU[4] + ')">' + pa(rr(-44, -286, 88, 84, 38), l, null, 0, 'opacity="0.8"') + ln("M-36 -160 q36 12 72 0", o, 6, 'opacity="0.55"') + "</g>" + ln("M700 900 Q664 980 690 1096", o, 7, 'opacity="0.5"') + ln("M398 1262 q142 26 284 0", o, 6, 'opacity="0.45"') + ln("M352 860 Q346 960 366 1070", l, 14, 'opacity="0.85"'); }
  function pEyes(r, px, py) { return ci(474, 968, 48, "#fff", INK, 7) + ci(606, 968, 48, "#fff", INK, 7) + ci(474 + px, 968 + py, r, INK) + ci(606 + px, 968 + py, r, INK) + ci(474 + px + r * 0.3, 968 + py - r * 0.35, r * 0.32, "#fff") + ci(606 + px + r * 0.3, 968 + py - r * 0.35, r * 0.32, "#fff"); }
  function pFace(id, k, op) { var s = "", wb = ln("M420 908 L502 882 M660 908 L578 882", INK, 13);
    if (k === "ow") s = pEyes(21, 0, -14) + wb + ln("M480 1094 q15 -26 30 0 t30 0 t30 0 t30 0", INK, 12) + pa("M664 990 q-22 34 0 46 q22 -12 0 -46 Z", WAT, WATD, 5);
    if (k === "cold") s = ci(410, 1040, 34, "#8fc4f0") + ci(670, 1040, 34, "#8fc4f0") + pEyes(12, 0, 2) + wb + pa(rr(470, 1062, 140, 56, 24), "#fff", INK, 9) + ln("M498 1064 V1116 M526 1064 V1116 M554 1064 V1116 M582 1064 V1116 M474 1090 H606", INK, 6);
    if (k === "yuck") s = pEyes(20, -4, 14) + pa("M424 966 A50 50 0 0 1 524 966 Z M556 966 A50 50 0 0 1 656 966 Z", "#e7b78e", INK, 7) + ln("M424 916 L510 926 M656 916 L570 926", INK, 13) + ln("M478 1090 Q540 1052 602 1090", INK, 12) + pa("M518 1074 Q540 1064 566 1076 V1118 Q542 1150 518 1116 Z", "#f0708c", INK, 7) + ln("M542 1080 V1112", "#b83f5c", 5);
    if (k === "up") s = pEyes(21, -8, -22) + ln("M420 900 Q462 872 506 892 M660 900 Q618 872 574 892", INK, 13) + ln("M506 1092 Q540 1074 576 1096", INK, 12);
    if (k === "hap") s = ci(408, 1040, 36, "#f58f8f") + ci(672, 1040, 36, "#f58f8f") + ln("M426 984 Q474 918 522 984 M558 984 Q606 918 654 984", INK, 14) + pa("M474 1052 Q540 1070 606 1052 Q598 1142 540 1142 Q482 1142 474 1052 Z", "#7c2430", INK, 9) + pa("M504 1114 Q540 1086 576 1114 Q560 1138 540 1138 Q520 1138 504 1114 Z", "#f0708c");
    return g(id, s, op ? 1 : 0); }
  var HF = ["ow", "cold", "yuck", "up", "hap"];
  function hf(k, t) { HF.forEach(function (q) { S("#hp_Hf" + q, { opacity: q === k ? 1 : 0 }, t); }); }
  function ringArt(c, d, gem) { return { b: pa("M-60 -8 Q-60 -40 0 -42 Q60 -40 60 -8 L46 -4 Q42 -24 0 -26 Q-42 -24 -46 -4 Z", d, INK, 6), f: pa("M-64 -10 Q-62 30 0 34 Q62 30 64 -10 L64 26 Q58 66 0 70 Q-58 66 -64 26 Z", c, INK, 8) + ln("M-44 40 Q-24 50 0 51", "#ffffff", 9) + (gem ? pa("M0 78 L-40 30 L-22 8 H22 L40 30 Z", gem, INK, 8) + ln("M-14 24 h16", "#ffffff", 8) : "") }; }
  function buildH() {
    var s = '<rect id="hp_Hbg" x="-400" y="-400" width="1900" height="2800" fill="#3568c9"/>' + '<g id="hp_Hr">' + '<path id="hp_Hry" d="' + rays(540, 900, "#000", 13).replace(/^<path d="([^"]*)".*$/, "$1") + '" fill="#4a7fdd"/></g>', i, r0 = ringArt(GOLD, "#c98f1f", "#ff4a6a"), r1 = ringArt("#d7deea", "#8b97b3");
    s += '<circle cx="540" cy="900" r="700" fill="url(#hp_gW)"/>' + '<circle id="hp_Hgl" cx="540" cy="880" r="560" fill="url(#hp_gR)" opacity="0.5"/>';
    s += g("hp_Hs0", [[110, 200, 1.1], [330, 60, 0.8], [900, 120, 1.2], [1000, 520, 0.9], [70, 640, 0.9], [200, 980, 1.2], [960, 1160, 1.1], [120, 1320, 0.9], [880, 1500, 0.9], [240, 1640, 1.1], [820, 330, 0.7], [1010, 860, 0.7]].map(function (q) { return [0, -1920].map(function (o) { return '<g transform="translate(' + q[0] + " " + (q[1] + o) + ") scale(" + q[2] + ')">' + [0, 60, 120].map(function (a) { return '<g transform="rotate(' + a + ')">' + ln("M0 -44 V44 M-13 -34 L0 -21 L13 -34 M-13 34 L0 21 L13 34", "#cfeaff", 8, 'opacity="0.8"') + "</g>"; }).join("") + "</g>"; }).join(""); }).join(""), 0);
    s += g("hp_Hs1", [[120, 240, 1.1], [300, 90, 0.8], [930, 160, 1.2], [1000, 620, 0.9], [90, 660, 0.9], [170, 1060, 1.1], [950, 1180, 1.1], [110, 1420, 0.9], [900, 1560, 0.9], [240, 1700, 1.1]].map(function (q) { return [0, -1920].map(function (o) { return '<g transform="translate(' + q[0] + " " + (q[1] + o) + ") scale(" + q[2] + ')">' + pa("M0 -46 Q-38 14 0 34 Q38 14 0 -46 Z", "#ffe16b", "#e9b225", 6, 'opacity="0.75"') + "</g>"; }).join(""); }).join(""), 0);
    var at0 = function (q, id, inner, a) { return '<g transform="translate(' + q[0] + " " + q[1] + ") rotate(" + q[4] + ')">' + g(id, at(0, -a, inner), 0) + "</g>"; };
    var h = at0(FING[1], "hp_Hr0b", r0.b, 150) + at0(FING[2], "hp_Hr1b", r1.b, 168);
    h += '<g opacity="0.3" transform="translate(6 20)" fill="#1c1030" stroke="#1c1030" stroke-width="20">' + hShapes() + "</g>" + handArt(SK, SKD, SKL) + '<g clip-path="url(#hp_hc)">' + g("hp_Hg", '<circle cx="540" cy="868" r="350" fill="url(#hp_gR)"/>') + "</g>";
    // zmrznuta kopia dlane
    h += g("hp_Hfz", '<g clip-path="url(#hp_hfr)">' + handArt("#b9e2f8", "#4a92cc", "#eefaff") + '<g clip-path="url(#hp_hc)">' + [[430, 640, 1], [560, 520, 0.9], [660, 640, 0.8], [360, 900, 0.9], [700, 900, 1], [540, 800, 1.1], [440, 1180, 1], [620, 1200, 0.9], [850, 880, 0.8], [540, 1360, 1]].map(function (q) { return '<g transform="translate(' + q[0] + " " + q[1] + ") scale(" + q[2] + ')">' + [0, 60, 120].map(function (a) { return '<g transform="rotate(' + a + ')">' + ln("M0 -58 V58 M-16 -44 L0 -28 L16 -44 M-16 44 L0 28 L16 44", "#ffffff", 8, 'opacity="0.95"') + "</g>"; }).join("") + "</g>"; }).join("") + "</g></g>");
    // mastnota
    h += g("hp_Hgs", '<g clip-path="url(#hp_hc)">' + '<path id="hp_Hg0" d="M800 800 Q640 850 540 838 Q420 824 300 872" fill="none" stroke="#e9b225" stroke-width="196" stroke-linecap="round"/>' + '<path id="hp_Hg1" d="M800 794 Q640 844 540 832 Q420 818 300 866" fill="none" stroke="#ffe16b" stroke-width="172" stroke-linecap="round"/>' + '<path id="hp_Hg2" d="M760 748 Q640 790 540 778 Q440 768 350 800" fill="none" stroke="#fffbe0" stroke-width="22" stroke-linecap="round"/></g>' + g("hp_Hdr", [[372, 0], [540, 1], [712, 2]].map(function (q) { return g("hp_Hd" + q[1], pa("M" + (q[0] - 19) + " 888 V950 Q" + (q[0] - 20) + " 978 " + q[0] + " 978 Q" + (q[0] + 20) + " 978 " + (q[0] + 19) + " 950 V888 Z", "#ffe16b", "#e9b225", 7)); }).join(""), 0), 0);
    h += g("hp_Hfs", HF.map(function (k, j) { return pFace("hp_Hf" + k, k, j === 0); }).join(""));
    h += at0(FING[1], "hp_Hr0f", r0.f, 150) + at0(FING[2], "hp_Hr1f", r1.f, 168);
    s += g("hp_Hh", g("hp_Hj", h));
    // teplo, ktore nemoze von
    s += g("hp_Hw", [392, 548, 704].map(function (x, k) { var d = "M-38 78 V-22 Q-38 -66 0 -66 Q38 -66 38 -22 V26"; return g("hp_Hw" + k, at(x, 690, ln(d, CREAM, 46) + pa("M-6 18 H82 L38 84 Z", CREAM, CREAM, 22) + ln(d, "#ff3d1f", 26) + pa("M-6 18 H82 L38 84 Z", "#ff3d1f", "#ff3d1f", 6), 0, 1.12)); }).join(""), 0);
    s += g("hp_Hi", g("hp_Hii", g("hp_Hi2", at(512, 690, iceCube(true), -6, 1.72))), 0) + g("hp_Hb", g("hp_Hbi", at(0, 0, butter(true), 0, 1.45)), 0);
    s += g("hp_Hbo", bolt(190, 760, -30, 1.3) + bolt(880, 700, 32, 1.3), 0);
    // ukazovatel skody
    s += g("hp_Hm", at(540, 196, sh(rr(-430, -118, 860, 236, 34), 16, 0.38) + pa(rr(-430, -118, 860, 236, 34), CREAM, INK, 11) + tx(0, -10, 104, RED, "DAMAGE", "letter-spacing:4px") + pa(rr(-392, 22, 784, 66, 33), INK) + '<clipPath id="hp_hmc"><path d="' + rr(-382, 32, 764, 46, 23) + '"/></clipPath><g clip-path="url(#hp_hmc)">' + g("hp_Hmb", '<rect x="-382" y="32" width="764" height="46" fill="url(#hp_gD)"/>') + "</g>", -1.5), 0);
    s += g("hp_Ht", at(540, 208, sh(rr(-420, -92, 840, 184, 30), 14, 0.38) + pa(rr(-420, -92, 840, 184, 30), CREAM, RED, 14) + tx(0, 40, 112, RED, "TRAPS HEAT"), -2), 0);
    s += g("hp_Hl", at(560, 214, sh(rr(-370, -96, 740, 192, 30), 14, 0.38) + pa(rr(-370, -96, 740, 192, 30), CREAM, INK, 12) + tx(0, 44, 124, RED, "LEAVE IT"), 2), 0) + g("hp_Hla", ln("M834 330 Q870 470 698 546", CREAM, 44) + pa("M736 492 L640 582 L770 598 Z", CREAM, CREAM, 26) + ln("M834 330 Q870 470 698 546", RED, 24) + pa("M736 492 L640 582 L770 598 Z", RED, RED, 8), 0);
    s += g("hp_Hsp", [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return g("hp_Hsp" + k, star(430, 430, 2.1, k % 2 ? GOLD : "#ffffff")); }).join(""), 0);
    svgScene("H", '<defs>' + rad("hp_gW", "#ffffff", 0.32, 0) + '<linearGradient id="hp_gD" gradientUnits="userSpaceOnUse" x1="-382" y1="0" x2="382" y2="0"><stop offset="0" stop-color="#3fae72"/><stop offset="0.45" stop-color="#ffd34d"/><stop offset="1" stop-color="#e2332a"/></linearGradient><clipPath id="hp_hc">' + hShapes() + '</clipPath><clipPath id="hp_hfr"><circle id="hp_hfc" cx="470" cy="800" r="0"/></clipPath></defs>' + s);
    P("hp_Hh", 540, 1400); P("hp_Hi", 512, 690); P("hp_Hb", 0, 0); P("hp_Hmb", -382, 55, { sx: 0 }); P("hp_Hm", 540, 196); P("hp_Ht", 540, 208); P("hp_Hl", 560, 214); P("hp_Hr0b", 0, 0); P("hp_Hr0f", 0, 0); P("hp_Hr1b", 0, 0); P("hp_Hr1f", 0, 0);
    loopTo("#hp_Hr", { rotation: 0, svgOrigin: "540 900" }, { rotation: 55.3846, svgOrigin: "540 900" }, 9); yoyo("#hp_Hg", { opacity: 0.5 }, { opacity: 0.92 }, 0.46); yoyo("#hp_Hgl", { opacity: 0.35 }, { opacity: 0.7 }, 0.46); yoyo("#hp_Hh", { rotation: -1.4, svgOrigin: "540 1500" }, { rotation: 1.4, svgOrigin: "540 1500" }, 1.5);
    loopTo("#hp_Hs0", { y: 0 }, { y: 1920 }, 5.5); loopTo("#hp_Hs1", { y: 0 }, { y: 1920 }, 4.6);
    yoyo("#hp_Hw0,#hp_Hw2", { y: 14 }, { y: -16 }, 0.42); yoyo("#hp_Hw1", { y: -16 }, { y: 14 }, 0.42);
  }
  function hBg(a, b, t) { S("#hp_Hbg", { attr: { fill: a } }, t); S("#hp_Hry", { attr: { fill: b } }, t); }
  T3.ice = function (t) {   // "it can damage": lad pristane na dlani
    go(t - 0.1, "H", "iris", 260, 560); hf("ow", t - 0.12); S("#hp_Hs0", { opacity: 1 }, t - 0.12); S("#hp_Hi", { opacity: 1 }, t - 0.02); X("hp_Hi", { ty: -900, r: -30 }, t - 0.03, 0); X("hp_Hi", { ty: 0, r: 0 }, t - 0.02, 0.2, "power2.in"); ft("#hp_Hi2", { scaleY: 0.82, scaleX: 1.12, svgOrigin: "500 870" }, { scaleY: 1, scaleX: 1, svgOrigin: "500 870" }, t + 0.18, 0.24, "back.out(2.6)"); shake(t + 0.18, 0.24, 9); PF.punch(t + 0.18, 1.03);
  };
  T3.frost = function (t) {   // "damage": namraza sa siri, dlan sa trasie, ukazovatel stupa
    ft("#hp_hfc", { attr: { r: 60 } }, { attr: { r: 760 } }, t - 0.05, 0.75, "power2.out"); hf("cold", t + 0.06); jit("#hp_Hj", t + 0.05, 1.5, 6); S("#hp_Hm", { opacity: 1 }, t - 0.06); X("hp_Hm", { s: 0.3 }, t - 0.07, 0); X("hp_Hm", { s: 1 }, t - 0.06, 0.28, "back.out(2)"); X("hp_Hmb", { sx: 0.52 }, t + 0.1, 0.5, "power2.out");
    yoy("#hp_Hi2", { rotation: 0, svgOrigin: "500 870" }, { rotation: 5, svgOrigin: "500 870" }, t + 0.1, 0.17, 9);
  };
  function yoy(sel, a, b, t, d, n) { tl.fromTo(sel, a, Object.assign({}, b, { duration: d, ease: "sine.inOut", yoyo: true, repeat: n, immediateRender: false }), t); }
  T3.more = function (t) { X("hp_Hmb", { sx: 1 }, t - 0.02, 0.26, "power3.in"); X("hp_Hm", { s: 1.12 }, t + 0.22, 0.1, "power2.out"); X("hp_Hm", { s: 1.04 }, t + 0.33, 0.16, "sine.inOut"); PF.punch(t + 0.22, 1.05); shake(t + 0.22, 0.3, 12); S("#hp_Hbo", { opacity: 1 }, t + 0.2); jit("#hp_Hbo", t + 0.2, 0.4, 7); };
  T3.butter = function (t) {   // maslo sa smykne po dlani
    var a = t - 0.12; hBg("#a83a62", "#bd4b74", a - 0.02); go(a, "H", "iris", 540, 560); S("#hp_Hi,#hp_Hm,#hp_Hbo,#hp_Hfz,#hp_Hs0", { opacity: 0 }, a - 0.02); S("#hp_Hs1", { opacity: 1 }, a - 0.02); hf("ow", a - 0.02); S("#hp_Hgs,#hp_Hb", { opacity: 1 }, a); S("#hp_Hg0,#hp_Hg1,#hp_Hg2", { opacity: 0 }, a - 0.02);
    X("hp_Hb", { tx: 980, ty: 330, r: 26 }, a - 0.02, 0); X("hp_Hb", { tx: 792, ty: 760, r: -8 }, t - 0.02, 0.24, "power2.in"); shake(t + 0.22, 0.2, 7);
  };
  T3.grease = function (t) {   // "grease": ostane mastny film
    X("hp_Hb", { tx: 226, ty: 846, r: -14 }, t, 0.42, "power1.inOut"); S("#hp_Hg0,#hp_Hg1,#hp_Hg2", { opacity: 1 }, t + 0.02); PF.draw("hp_Hg0", t + 0.02, 0.4); PF.draw("hp_Hg1", t + 0.02, 0.4); PF.draw("hp_Hg2", t + 0.08, 0.38); hf("yuck", t + 0.2);
    S("#hp_Hdr", { opacity: 1 }, t + 0.36); [0, 1, 2].forEach(function (k) { ft("#hp_Hd" + k, { scaleY: 0.1, svgOrigin: "540 890" }, { scaleY: [1.35, 0.62, 1.1][k], svgOrigin: "540 890" }, t + 0.36, 0.9 + k * 0.1, "sine.out"); });
  };
  T3.fresh = function (t) { S("#hp_Hw", { opacity: 1 }, t - 0.04); [0, 1, 2].forEach(function (k) { pop("#hp_Hw" + k, t - 0.04 + k * 0.05, [392, 548, 704][k] + " 770", 0.2); }); S("#hp_Ht", { opacity: 1 }, t); X("hp_Ht", { s: 1.32, r: -9 }, t - 0.01, 0); X("hp_Ht", { s: 1, r: 0 }, t, 0.16, "power3.in"); PF.punch(t + 0.15, 1.04); shake(t + 0.15, 0.22, 9); };
  T3.rings = function (t) {   // prstene
    var a = Math.max(0, t - 0.02); hBg("#6a3fb4", "#7d53ca", a - 0.01); go(a, "H", "iris", 540, 620); S("#hp_Hgs,#hp_Hb,#hp_Hw,#hp_Ht,#hp_Hdr,#hp_Hs1", { opacity: 0 }, a - 0.01); S("#hp_Hr0b,#hp_Hr0f,#hp_Hr1b,#hp_Hr1f", { opacity: 1 }, a - 0.01); hf("up", a - 0.01); PF.punch(PF.at("b7", "rings"), 1.04);
  };
  T3.off = function (t) {   // "off": prsten ide dole
    ["hp_Hr0b", "hp_Hr0f"].forEach(function (q) { X(q, { ty: 26 }, t - 0.12, 0.1, "power2.out"); X(q, { ty: -300 }, t, 0.24, "power2.in"); X(q, { ty: -560, tx: -170, r: -60 }, t + 0.24, 0.3, "power1.out"); }); S("#hp_Hr0b,#hp_Hr0f", { opacity: 0 }, t + 0.6);
    S("#hp_Hsp", { opacity: 1 }, t + 0.18); for (var k = 0; k < 8; k++) { var b = k * 0.785; ft("#hp_Hsp" + k, { x: 0, y: 0, scale: 0.4, transformOrigin: "50% 50%" }, { x: 250 * Math.cos(b), y: 250 * Math.sin(b), scale: 1, rotation: 160 }, t + 0.18, 0.4, "power2.out"); } O("#hp_Hsp", 1, 0, t + 0.42, 0.18); hf("hap", t + 0.2);
  };
  T3.stuck = function (t) {   // druhy prsten nejde: nechat tak
    var u = PF.at("b7", "unless"); hf("up", u - 0.05); ["hp_Hr1b", "hp_Hr1f"].forEach(function (q) { X(q, { ty: -26, r: 5 }, u, 0.1, "power2.out"); X(q, { ty: 0, r: -4 }, u + 0.11, 0.09); X(q, { ty: -24, r: 5 }, u + 0.22, 0.09, "power2.out"); X(q, { ty: 0, r: 0 }, u + 0.32, 0.08); }); jit("#hp_Hj", u, 0.34, 5);
    S("#hp_Hla", { opacity: 1 }, t + 0.17); ft("#hp_Hla", { x: 60, y: -50 }, { x: 0, y: 0 }, t + 0.17, 0.16, "power3.out"); yoy("#hp_Hla", { x: 0, y: 0 }, { x: 16, y: -12 }, t + 0.34, 0.16, 5);
    S("#hp_Hl", { opacity: 1 }, t); X("hp_Hl", { s: 1.34, r: 10 }, t - 0.01, 0); X("hp_Hl", { s: 1, r: 0 }, t, 0.16, "power3.in"); PF.punch(t + 0.15, 1.03); shake(t + 0.15, 0.22, 9);
  };

  // =====================================================================  W: kohutik, dlan pod vodou, hodiny (20 minut)
  var WC = 2 * Math.PI * 107.5;
  function buildW() {
    var s = '<rect x="-400" y="-400" width="1900" height="2800" fill="#7fd3e4"/>', i, j, d = "", o;
    for (i = -2; i < 9; i++) d += "M" + (i * 180) + " -400 V1300 "; for (j = -2; j < 8; j++) d += "M-400 " + (j * 180 + 40) + " H1500 "; s += ln(d, "#a6e4ee", 9) + '<circle cx="420" cy="960" r="720" fill="url(#hp_gW)"/>';
    // drez
    s += pa("M-90 1222 H1170 V1400 H-90 Z", "#3f8fb8", "#1f5f86", 9) + g("hp_Wst1", pa("M246 604 H358 V1330 H246 Z", WAT, WATD, 9) + '<clipPath id="hp_wst1"><path d="M252 606 H352 V1330 H252 Z"/></clipPath><g clip-path="url(#hp_wst1)">' + g("hp_Wsl1", [0, 1, 2, 3, 4, 5].map(function (k) { return ln("M272 " + (440 + k * 160) + " v70 M304 " + (500 + k * 160) + " v90 M334 " + (420 + k * 160) + " v60", "#ffffff", 13); }).join("")) + "</g>") + g("hp_Wsf", pa("M-300 1290 q45 -26 90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 t90 0 V1420 H-300 Z", "#8fdcf8", "#d8f5ff", 7));
    // kohutik
    var tp = "M-90 300 H120 Q302 300 302 470 V566";
    s += g("hp_Wt", ln(tp, "#1c1030", 158, 'opacity="0.25" transform="translate(0 18)"') + ln(tp, CHRD, 158) + ln(tp, CHR, 132) + ln("M-90 262 H120 Q340 262 340 470 V540", "#ffffff", 20, 'opacity="0.9"') + ln("M-90 350 H112 Q250 350 250 470 V540", "#b9c5dc", 16) + sh(rr(204, 548, 196, 60, 18), 10) + pa(rr(204, 548, 196, 60, 18), CHR, CHRD, 10) + pa(rr(70, 168, 52, 76, 12), CHR, CHRD, 9) + g("hp_Wh", cut(rr(-36, 118, 264, 62, 31), RED, REDD, 10) + ln("M0 140 H150", "#ff9c8e", 10)));
    // ruka vodorovne, prsty dolava
    var HT0 = '<g transform="translate(520 1016) rotate(-97) scale(0.86) translate(-540 -950)">';
    o = '<g transform="translate(6 20)" opacity="0.28">' + HT0 + '<g fill="#1c1030" stroke="#1c1030" stroke-width="20">' + hShapes() + "</g></g></g>" + HT0 + handArt(SK, SKD, SKL) + '<g clip-path="url(#hp_hc)">' + g("hp_Wg", '<circle cx="540" cy="868" r="370" fill="url(#hp_gR)"/>') + "</g></g>";
    s += g("hp_Wa", g("hp_Wai", o + g("hp_Wfs", '<g transform="translate(606 1020) scale(0.88) translate(-540 -1010)">' + ["ow", "hap"].map(function (k, q) { return pFace("hp_Wf" + k, k, q === 0); }).join("") + "</g>")));
    // voda: prud, rozstrek, stekanie
    s += g("hp_Wst", g("hp_Wst0", pa("M246 1010 V604 H358 V1010", WAT, WATD, 9) + '<clipPath id="hp_wst"><path d="M252 606 H352 V1012 H252 Z"/></clipPath><g clip-path="url(#hp_wst)">' + g("hp_Wsl", [0, 1, 2, 3].map(function (k) { return ln("M272 " + (440 + k * 160) + " v70 M304 " + (500 + k * 160) + " v90 M334 " + (420 + k * 160) + " v60", "#ffffff", 13); }).join("")) + "</g>"), 0);
    s += g("hp_Wsp", [[212, 990, 50], [302, 1016, 62], [394, 992, 50], [168, 1024, 34], [436, 1026, 36]].map(function (q) { return ci(q[0], q[1], q[2] + 7, WATD); }).join("") + [[212, 990, 50], [302, 1016, 62], [394, 992, 50], [168, 1024, 34], [436, 1026, 36]].map(function (q) { return ci(q[0], q[1], q[2], WATL); }).join(""), 0) + g("hp_Wdr", [[180, 940], [130, 900], [424, 936], [470, 890]].map(function (q, k) { return at(q[0], q[1], g("hp_Wd" + k, pa("M0 -26 q-24 34 0 50 q24 -16 0 -50 Z", WAT, "#ffffff", 6))); }).join("")) + g("hp_Wfl", [[150, 1240, 1], [430, 1190, 1.2], [560, 1176, 1], [660, 1160, 0.8]].map(function (q, k) { return g("hp_Wfl" + k, '<g transform="translate(' + q[0] + " " + q[1] + ") scale(" + q[2] + ')">' + pa("M0 -30 Q-26 10 0 26 Q26 10 0 -30 Z", WAT, "#ffffff", 7) + "</g>"); }).join(""), 0);
    s += g("hp_Wsm", cloud(360, 760, 0.6, "#ffffff", "#bfe6f0") + cloud(560, 690, 0.75, "#ffffff", "#bfe6f0") + cloud(470, 560, 0.5, "#ffffff", "#bfe6f0"), 0);
    // celo drezu
    s += cut("M-120 1318 H1200 V1500 Q1190 1556 1110 1556 H-30 Q-110 1556 -120 1500 Z", "#ffffff", "#8fa9c4", 11, -8) + ln("M-60 1354 H1130", "#dfe9f4", 14) + pa("M-120 1560 H1200 V2300 H-120 Z", "#f0835a", "#b4512e", 10) + pa("M-120 1564 H1200 V1596 H-120 Z", "#b4512e", null, 0, 'opacity="0.35"') + [[40, 480], [560, 480]].map(function (q) { return pa(rr(q[0], 1640, q[1], 600, 26), "#f9a27c", "#b4512e", 8) + pa(rr(q[0] + q[1] / 2 - 80, 1684, 160, 28, 14), CREAM, "#b4512e", 6); }).join("") + sh(rr(806, 1330, 190, 330, 16), 14, 0.3) + pa(rr(806, 1330, 190, 330, 16), "#ffd34d", "#b9851a", 8) + pa("M810 1560 H992 V1590 H810 Z M810 1606 H992 V1626 H810 Z", "#e5588a");
    // hodiny
    var c = sh("M-290 0 a290 290 0 1 0 580 0 a290 290 0 1 0 -580 0 Z", 20, 0.35) + ci(0, 0, 290, "#3568c9", "#1d3f86", 12) + ci(0, 0, 250, CREAM, "#1d3f86", 8);
    c += '<circle r="107.5" fill="none" stroke="' + WAT + '" stroke-width="215" id="hp_Ww" stroke-dasharray="' + f1(WC / 3) + " " + f1(WC) + '" stroke-dashoffset="' + f1(WC / 3) + '" transform="rotate(-90)"/>' + '<circle r="107.5" fill="none" stroke="#ffb9a8" stroke-width="215" id="hp_Wr" stroke-dasharray="' + f1(WC / 3) + " " + f1(WC) + '" stroke-dashoffset="' + f1(WC / 3) + '" transform="rotate(-90)"/>';
    for (i = 0; i < 60; i++) { var a = i * Math.PI / 30, r1 = i % 5 ? 226 : 206; c += ln("M" + f1(r1 * Math.sin(a)) + " " + f1(-r1 * Math.cos(a)) + " L" + f1(236 * Math.sin(a)) + " " + f1(-236 * Math.cos(a)), INK, i % 5 ? 4 : 11); }
    c += g("hp_Wmh", ln("M0 34 V-178", INK, 30) + ln("M0 20 V-170", "#3568c9", 14)) + g("hp_Wsh", ln("M0 50 V-214", RED, 10)) + ci(0, 0, 26, INK) + ci(0, 0, 11, GOLD);
    c += [5, 10, 15, 20].map(function (n) { var a = n * Math.PI / 30, x = f1(262 * Math.sin(a)), y = f1(-262 * Math.cos(a)); return g("hp_Wn" + n, ci(x, y, n === 20 ? 58 : 46, n === 20 ? GOLD : CREAM, "#1d3f86", 9) + tx(x, (+y + (n === 20 ? 23 : 18)).toFixed(1), n === 20 ? 64 : 50, "#1d3f86", n), 0); }).join("");
    s += g("hp_Wc", at(694, 440, c) + g("hp_Wlm", g("hp_Wlmi", at(694, 806, sh(rr(-208, -70, 416, 140, 34), 12, 0.35) + pa(rr(-208, -70, 416, 140, 34), "#3568c9", CREAM, 11) + tx(0, 36, 100, "#ffffff", "20 MIN"), -2))) + g("hp_Wls", at(694, 806, sh(rr(-208, -70, 416, 140, 34), 12, 0.35) + pa(rr(-208, -70, 416, 140, 34), CREAM, INK, 11) + tx(0, 36, 100, INK, "20 SEC"), 2), 0) + g("hp_Wx", at(694, 440, g("hp_Wxi", bigX(0.86))), 0), 0);
    svgScene("W", g("hp_Wz", s)); P("hp_Wz", 700, 600); P("hp_Wa", 520, 1016); P("hp_Wc", 694, 500); P("hp_Wst0", 302, 604, { sy: 0.01 }); P("hp_Wst1", 302, 604, { sy: 0.01 }); P("hp_Wmh", 0, 0); P("hp_Wsh", 0, 0); P("hp_Wsp", 302, 1016, { s: 0.01 }); P("hp_Wh", 96, 150); P("hp_Wlm", 694, 806); P("hp_Wls", 694, 806); S("#hp_Wst,#hp_Wst1,#hp_Wsp,#hp_Wfl", { opacity: 0 }, 0);
    loopTo("#hp_Wsl,#hp_Wsl1", { y: 0 }, { y: 160 }, 0.3); [0, 1, 2, 3].forEach(function (k) { loopTo("#hp_Wfl" + k, { y: 0, opacity: 1 }, { y: [70, 120, 130, 150][k], opacity: 0.9, ease: "power1.in" }, [0.5, 0.62, 0.44, 0.72][k]); }); loopTo("#hp_Wsf", { x: 0 }, { x: 180 }, 1.6); yoyo("#hp_Wai", { y: -5, rotation: -0.8, svgOrigin: "900 1016" }, { y: 7, rotation: 0.8, svgOrigin: "900 1016" }, 1.1); yoyo("#hp_Wsm", { y: 30 }, { y: -40 }, 1.0);
    [0, 1, 2, 3].forEach(function (k) { loopTo("#hp_Wd" + k, { x: 0, y: 0, scale: 1.1, svgOrigin: "0 0" }, { x: [-74, -110, 60, 96][k], y: [-60, 24, -80, -30][k], scale: 0.15, svgOrigin: "0 0", ease: "power1.out" }, [0.4, 0.5, 0.45, 0.55][k]); });
  }
  function water(t, on) { if (on) { S("#hp_Wst,#hp_Wst1,#hp_Wsp", { opacity: 1 }, t); X("hp_Wst0", { sy: 1 }, t, 0.16, "power2.in"); X("hp_Wst1", { sy: 1 }, t, 0.24, "power2.in"); S("#hp_Wfl", { opacity: 1 }, t + 0.3); X("hp_Wsp", { s: 1 }, t + 0.13, 0.18, "back.out(2)"); S("#hp_Wdr", { opacity: 1 }, t + 0.16); } }
  T3.tap = function (t) {   // "cool running water"
    var r = PF.at("b5", "running"); S("#hp_Wdr", { opacity: 0 }, 0); go(t - 0.14, "W", "iris", 886, 600); X("hp_Wh", { r: -16 }, t + 0.02, 0.18, "back.out(2)"); water(t + 0.08, true); O("#hp_Wsm", 0, 0.95, t + 0.26, 0.15); O("#hp_Wsm", 0.95, 0, t + 0.95, 0.5);
    S("#hp_Wfow", { opacity: 0 }, r + 0.12); S("#hp_Wfhap", { opacity: 1 }, r + 0.12); O("#hp_Wg", 1, 0.5, r, 0.8); PF.punch(t + 0.24, 1.03);
  };
  T3.clock = function (t) { S("#hp_Wc", { opacity: 1 }, t - 0.03); X("hp_Wc", { s: 0.2, r: -30 }, t - 0.04, 0); X("hp_Wc", { s: 1, r: 0 }, t - 0.03, 0.32, "back.out(1.8)"); X("hp_Wmh", { r: 4 }, t + 0.35, 0.4); tl.fromTo("#hp_Wlmi", { scale: 1, svgOrigin: "694 806" }, { scale: 1.08, svgOrigin: "694 806", duration: 0.13, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, PF.at("b5", "minutes")); };
  T3.secs = function (t) {   // "not twenty seconds": sekundova rucicka prejde 20 s, ruka ujde prilis skoro
    var a = PF.at("b6", "not"), b = PF.at("b6", "seconds"), k, n = 5; S("#hp_Wlm", { opacity: 0 }, a - 0.05); S("#hp_Wls", { opacity: 1 }, a - 0.05); X("hp_Wls", { s: 1.3 }, a - 0.06, 0); X("hp_Wls", { s: 1 }, a - 0.05, 0.2, "back.out(2)"); X("hp_Wmh", { r: 0 }, a - 0.1, 0.1);
    for (k = 1; k <= n; k++) X("hp_Wsh", { r: 120 * k / n }, a + (b - a - 0.1) * (k - 1) / n, 0.07, "back.out(2)"); ft("#hp_Wr", { attr: { "stroke-dashoffset": WC / 3 } }, { attr: { "stroke-dashoffset": 0 } }, a, b - a - 0.1, "none");
    X("hp_Wa", { tx: 330, ty: 40, r: 7 }, b - 0.22, 0.28, "power2.in"); S("#hp_Wfhap", { opacity: 0 }, b - 0.2); S("#hp_Wfow", { opacity: 1 }, b - 0.2); O("#hp_Wg", 0.5, 1, b - 0.2, 0.25); X("hp_Wsp", { ty: 268 }, b - 0.12, 0.16, "power2.in"); S("#hp_Wfl", { opacity: 0 }, b - 0.1); S("#hp_Wdr", { opacity: 0 }, b - 0.2);
  };
  T3.xsec = function (t) { S("#hp_Wx", { opacity: 1 }, t + 0.02); ft("#hp_Wxi", { scale: 2.4, rotation: -25, svgOrigin: "0 0" }, { scale: 1, rotation: 0, svgOrigin: "0 0" }, t + 0.02, 0.15, "power3.in"); PF.punch(t + 0.16, 1.04); shake(t + 0.16, 0.26, 11); };
  T3.sweep = function (t) {  // "twenty whole minutes": minutova rucicka naozaj prejde od 12 po 4 (20 minut)
    t = PF.at("b6", "twenty", 1); var e = PF.at("b6", "minutes") + 0.2, d = e - t, a = t - 0.06; S("#hp_Wx", { opacity: 0 }, a - 0.12); ft("#hp_Wr", { attr: { "stroke-dashoffset": 0 } }, { attr: { "stroke-dashoffset": WC / 3 } }, a - 0.12, 0.12, "none"); X("hp_Wa", { tx: 0, ty: 0, r: 0 }, a - 0.2, 0.3, "back.out(1.3)"); S("#hp_Wfow", { opacity: 0 }, a + 0.12); S("#hp_Wfhap", { opacity: 1 }, a + 0.12); O("#hp_Wg", 1, 0.1, a + 0.1, d); X("hp_Wsp", { ty: 0 }, a - 0.08, 0.14, "power2.out"); S("#hp_Wfl", { opacity: 1 }, a + 0.2); S("#hp_Wdr", { opacity: 1 }, a + 0.14);
    S("#hp_Wls", { opacity: 0 }, a - 0.02); S("#hp_Wlm", { opacity: 1 }, a - 0.02); X("hp_Wlm", { s: 1.5 }, a - 0.03, 0); X("hp_Wlm", { s: 1.1 }, a - 0.02, 0.22, "back.out(2)"); X("hp_Wsh", { r: 120 + 360 * 4 }, a, d + 0.06, "none"); X("hp_Wmh", { r: 120 }, a, d + 0.06, "none"); ft("#hp_Ww", { attr: { "stroke-dashoffset": WC / 3 } }, { attr: { "stroke-dashoffset": 0 } }, a, d + 0.06, "none");
    [5, 10, 15, 20].forEach(function (n) { var u = a + (d + 0.06) * n / 20, an = n * Math.PI / 30, og = f1(262 * Math.sin(an)) + " " + f1(-262 * Math.cos(an)); S("#hp_Wn" + n, { opacity: 1 }, u - 0.05); ft("#hp_Wn" + n, { scale: 1.9, svgOrigin: og }, { scale: 1, svgOrigin: og }, u - 0.05, 0.18, "back.out(1.6)"); }); X("hp_Wz", { s: 1.025 }, a, d, "sine.inOut"); PF.punch(e - 0.02, 1.04);
  };

  // =====================================================================  Z: nemocnica (velka alebo hlboka popalenina), dvere sa otvoria
  function buildZ() {
    var s = '<rect x="-400" y="-400" width="1900" height="2800" fill="#7ecdf2"/>' + '<circle cx="930" cy="80" r="170" fill="' + GOLD + '" opacity="0.3"/>' + ci(930, 80, 96, GOLD, "#eab935", 7), i, d = "";
    s += g("hp_Zc0", cloud(150, 70, 0.8, "#ffffff", "#bfe2f5")) + g("hp_Zc1", cloud(640, 34, 0.62, "#ffffff", "#bfe2f5"));
    // budova
    s += sh("M-80 380 H1160 V1440 H-80 Z", -16, 0.18) + pa("M-80 380 H1160 V1440 H-80 Z", "#fff0d8", "#c9a877", 10);
    for (i = 0; i < 7; i++) s += pa(rr(-70 + i * 190, 426, 142, 146, 16), "#8fd3f5", "#3f7fae", 8) + ln("M" + (-42 + i * 190) + " 520 l54 -60", "#e9fbff", 11);
    [600, 1000].forEach(function (x) { s += pa(rr(x, 690, 150, 230, 16), "#8fd3f5", "#3f7fae", 8) + ln("M" + (x + 30) + " 830 l70 -86", "#e9fbff", 12) + pa(rr(x, 1010, 150, 230, 16), "#8fd3f5", "#3f7fae", 8) + ln("M" + (x + 30) + " 1150 l70 -86", "#e9fbff", 12); });
    s += sh("M-80 356 H1160 V404 H-80 Z", 12, 0.25) + pa("M-80 352 H1160 V404 H-80 Z", "#3568c9", "#1d3f86", 9);
    // napis na streche
    s += pa("M250 300 h26 V360 h-26 Z M804 300 h26 V360 h-26 Z", "#5f6c8f", INK, 6);
    s += g("hp_Zs", at(540, 226, sh(rr(-436, -98, 872, 196, 34), 16, 0.35) + pa(rr(-436, -98, 872, 196, 34), "#2f62c4", CREAM, 14) + tx(0, 47, 132, "#ffffff", "HOSPITAL", "letter-spacing:8px")) + g("hp_Zsb", [150, 280, 410, 540, 670, 800, 930].map(function (x) { return ci(x, 141, 11, GOLD, "#8a5a10", 4) + ci(x, 311, 11, GOLD, "#8a5a10", 4); }).join("")));
    // dvere: vnutri svetlo, pult a lekar, dve sklenene kridla
    s += pa(rr(44, 636, 492, 830, 20), "#2f62c4", "#1d3f86", 10) + '<clipPath id="hp_zd"><rect x="74" y="664" width="432" height="790"/></clipPath><g clip-path="url(#hp_zd)"><rect x="60" y="650" width="460" height="820" fill="#ffe3a0"/>' + '<circle cx="290" cy="900" r="420" fill="url(#hp_gO)" opacity="0.8"/>' + pa("M60 1360 H520 V1470 H60 Z", "#c9b6e6", "#8f78b8", 7) + pa(rr(96, 700, 120, 84, 12), "#ffffff", "#c9a877", 7) + pa("M112 768 l26 -34 l20 20 l24 -30 l18 44 Z", GRN) + pa("M430 1300 q-30 -110 -64 -130 q56 0 76 60 q6 -90 50 -116 q0 90 -36 186 Z", GRN, GRND, 7) + pa("M404 1296 H484 L472 1380 H416 Z", "#f0835a", "#b4512e", 7) + '<g id="hp_Zd"></g>';
    var leaf = function (x) { return pa("M" + x + " 660 h218 v800 h-218 Z", "#a9def5", "#5f6c8f", 12, 'fill-opacity="0.86"') + ln("M" + (x + 40) + " 960 l130 -190 M" + (x + 40) + " 1060 l80 -116", "#ffffff", 16, 'opacity="0.8"') + pa("M" + (x + 6) + " 1230 h206 v26 h-206 Z", "#5f9ccb"); };
    s += g("hp_Zl", leaf(72) + pa(rr(258, 1030, 18, 150, 9), CHR, CHRD, 6)) + g("hp_Zr", leaf(290) + pa(rr(304, 1030, 18, 150, 9), CHR, CHRD, 6)) + "</g>";
    s += sh("M-20 592 H600 V664 H-20 Z", 18, 0.32) + pa("M-20 588 H600 V660 H-20 Z", "#ffffff", "#1d3f86", 9);
    for (i = 0; i < 8; i++) if (i % 2 === 0) d += "M" + (-20 + i * 78) + " 592 h78 v64 h-78 Z "; s += pa(d, "#3568c9");
    // chodnik, rohoz, krovie, cesta
    s += pa("M-80 1452 H1160 V1690 H-80 Z", "#e2d8ef", "#a898c4", 8) + ln("M180 1452 L90 1690 M420 1452 L380 1690 M660 1452 L670 1690 M900 1452 L960 1690 M-80 1560 H1160", "#c6b8dd", 7) + pa("M70 1456 H510 L548 1530 H32 Z", "#e2574c", "#9c2f28", 8) + pa("M-80 1690 H1160 V1740 H-80 Z", "#f8f3ff", "#a898c4", 7) + pa("M-80 1740 H1160 V2300 H-80 Z", "#5d5680") + pa("M60 1806 h190 l-22 40 h-190 Z M410 1806 h190 l-22 40 h-190 Z M760 1806 h190 l-22 40 h-190 Z", "#fff6df");
    s += sh("M930 1470 q-20 -90 60 -110 q30 -80 110 -40 V1470 Z", 10) + pa("M930 1470 q-20 -90 60 -110 q30 -80 110 -40 V1470 Z", GRN, GRND, 8) + ln("M978 1420 q16 -26 40 -22", "#6fd39b", 9);
    s += '<ellipse id="hp_Zshd" cx="800" cy="1568" rx="200" ry="26" fill="#1c1030" opacity="0.3"/><g id="hp_Zh"></g>';
    // stitky
    s += g("hp_Zt0", at(258, 486, sh(rr(-168, -84, 336, 168, 28), 14, 0.38) + pa("M66 70 L150 156 L132 62 Z", CREAM, RED, 13) + pa(rr(-168, -84, 336, 168, 28), CREAM, RED, 14) + pa("M74 52 H126 V74 H74 Z", CREAM) + tx(0, 44, 124, RED, "BIG"), -4), 0) + g("hp_Zt1", at(748, 486, sh(rr(-216, -84, 432, 168, 28), 14, 0.38) + pa("M-150 70 L-196 156 L-92 62 Z", CREAM, RED, 13) + pa(rr(-216, -84, 432, 168, 28), CREAM, RED, 14) + pa("M-148 52 H-94 V74 H-148 Z", CREAM) + tx(0, 44, 124, RED, "DEEP"), 4), 0);
    svgScene("Z", s); P("hp_Zl", 74, 1000); P("hp_Zr", 506, 1000); P("hp_Zs", 540, 226); P("hp_Zt0", 258, 486); P("hp_Zt1", 748, 486);
    B.d = mk("hpd", "hp_Zd", true, { outfit: "labcoat", hairStyle: "short", hair: "#2e2430", glasses: true, lashes: false, skin: "#b8794f", skinDark: "#8f5835", blush: "#d98a78", suit: "#4aa3e8", suitDark: "#22649f" }); X("hpd_float", { tx: -250, ty: 44, s: 0.82 }, 0, 0); face(B.d, 0, "eyesN", "mSmile", 0, 0, 0, -4); B.d.look(14, 2, 0, 0);
    B.z = mk("hpz", "hp_Zh", true); X("hpz_float", { tx: 262, ty: 100 }, 0, 0); document.getElementById("hpz_armL").insertAdjacentHTML("beforeend", g("hpz_big", '<ellipse cx="428" cy="1080" rx="150" ry="230" fill="url(#hp_gR)"/>', 0)); burnGlow("hpz"); document.getElementById("hpz_armL").insertAdjacentHTML("beforeend", g("hpz_dp", g("hpz_dpi", [190, 118.75, 74.2, 46.4].map(function (r, k) { return '<circle cx="428" cy="1162" r="' + r + '" fill="none" stroke="#ff2f14" stroke-width="' + f1(17 - k * 3.4) + '"/>'; }).join("")), 0));
    B.z.arm("L", 118, 0, 0); B.z.arm("R", -20, 0, 0); face(B.z, 0, "eyesN", "mWob", 0, -18, 18, -10); B.z.look(-15, 2, 0, 0);
    yoyo("#hpz_bg", { opacity: 0.6 }, { opacity: 1 }, 0.44); loopTo("#hpz_dpi", { scale: 1, svgOrigin: "428 1162" }, { scale: 0.625, svgOrigin: "428 1162" }, 0.42); yoyo("#hp_Zc0", { x: -30 }, { x: 50 }, 5); yoyo("#hp_Zc1", { x: 40 }, { x: -40 }, 6); yoyo("#hp_Zsb", { opacity: 0.4 }, { opacity: 1 }, 0.5); yoyo("#hp_Zh", { y: 0 }, { y: -10 }, 0.9);
  }
  function stamp(id, t, r) { S("#" + id, { opacity: 1 }, t); X(id, { s: 1.4, r: r }, t - 0.01, 0); X(id, { s: 1, r: 0 }, t, 0.15, "power3.in"); PF.punch(t + 0.14, 1.03); shake(t + 0.14, 0.2, 8); }
  A.hosp = function (t) { go(t - 0.12, "Z", "iris", 540, 900); };
  A.big = function (t) { stamp("hp_Zt0", t - 0.08, -14); O("#hpz_big", 0, 1, t - 0.02, 0.2); ft("#hpz_big", { scale: 0.3, svgOrigin: "428 1164" }, { scale: 1, svgOrigin: "428 1164" }, t - 0.02, 0.3, "back.out(1.6)"); B.z.mouth("mO", t); X("hpz_head", { r: 5 }, t, 0.18, "back.out(2)"); };
  A.deep = function (t) { stamp("hp_Zt1", t - 0.08, 14); O("#hpz_dp", 0, 1, t - 0.02, 0.12); B.z.mouth("mWob", t + 0.05); X("hpz_head", { r: -4 }, t, 0.18, "back.out(2)"); X("hpz_up", { r: 3 }, t, 0.2); };
  A.doors = function (t) {   // dvere sa rozidu, lekar kyva
    var a = PF.at("b7", "needs"); X("hp_Zl", { tx: -206 }, a, 0.34, "power2.inOut"); X("hp_Zr", { tx: 206 }, a, 0.34, "power2.inOut"); B.d.arm("L", 152, a + 0.16, 0.2, "back.out(1.6)"); B.d.armWave("L", 126, a + 0.38, 0.17, 5); B.d.mouth("mBig", a + 0.2); X("hpd_float", { s: 0.86, ty: 34 }, a + 0.12, 0.26, "back.out(1.8)");
    X("hp_Zs", { s: 1.09 }, t - 0.06, 0.12, "power2.out"); X("hp_Zs", { s: 1.02 }, t + 0.08, 0.24, "sine.inOut"); PF.punch(t, 1.03); B.z.mouth("mSmile", t + 0.05); B.z.brows(-8, 8, -8, t + 0.05, 0.15); X("hpz_head", { r: -6 }, t + 0.05, 0.2, "back.out(2)"); B.z.look(-15, -3, t, 0.1);
  };

  // =====================================================================  F: film sa pretoci spat a druhy pokus bezi ku kohutiku
  var FP = 1290, FK = 0.62, FO = ["Z", "H", "W", "C", "K", "P"];
  function buildF() {
    var s = '<rect x="-400" y="-400" width="1900" height="2800" fill="#4a34a0"/>' + g("hp_Fr", rays(540, 960, "#5c45b8", 13)) + '<rect x="78" y="-600" width="960" height="3200" fill="#1c1030" opacity="0.4"/>' + pa("M60 -600 H1020 V2600 H60 Z", "#1a1230", "#0e0820", 10), d = "", y;
    for (y = -5 * FP - 516; y < 2400; y += FP / 10) d += rr(86, y, 88, 68, 18) + " " + rr(906, y, 88, 68, 18) + " "; s += g("hp_Fp", pa(d, "#ffe9b8")); svgScene("F", s);
    var tri = "M-104 0 L-10 -84 V84 Z M-4 0 L90 -84 V84 Z";
    svgScene("R", g("hp_Rl", [[210, 26], [560, 14], [830, 40], [1190, 18], [1520, 30], [1720, 12]].map(function (q) { return '<rect x="-60" y="' + q[0] + '" width="1200" height="' + q[1] + '" fill="#ffffff" opacity="0.34"/>'; }).join(""), 0) + at(540, 300, g("hp_Ri", sh("M-170 0 a170 170 0 1 0 340 0 a170 170 0 1 0 -340 0 Z", 16, 0.4) + ci(0, 0, 170, RED, CREAM, 18) + pa(tri, CREAM, CREAM, 14))));
    loopTo("#hp_Fr", { rotation: 0, svgOrigin: "540 960" }, { rotation: -55.3846, svgOrigin: "540 960" }, 8); loopTo("#hp_Rl", { y: 0 }, { y: 420 }, 0.5);
    // "druhy pokus" + voda na ruku v kuchyni
    document.querySelector("#hp_P svg").insertAdjacentHTML("beforeend", g("hp_Pt", at(540, 330, sh(rr(-356, -122, 712, 244, 38), 18, 0.38) + pa(rr(-356, -122, 712, 244, 38), CREAM, INK, 14) + pa("M-356 -56 V-84 Q-356 -122 -318 -122 H318 Q356 -122 356 -84 V-56 Z", INK) + pa("M-316 -118 h70 l-40 58 h-70 Z M-176 -118 h70 l-40 58 h-70 Z M-36 -118 h70 l-40 58 h-70 Z M104 -118 h70 l-40 58 h-70 Z M244 -118 h70 l-40 58 h-70 Z", CREAM) + tx(0, 86, 146, RED, "TAKE 2"), -3), 0)); P("hp_Pt", 540, 330);
    document.getElementById("hp_Kfr").innerHTML = g("hp_Ksp", [[262, 872, 40], [312, 850, 50], [362, 874, 40], [230, 900, 26], [396, 902, 26]].map(function (q) { return ci(q[0], q[1], q[2] + 7, WATD); }).join("") + [[262, 872, 40], [312, 850, 50], [362, 874, 40], [230, 900, 26], [396, 902, 26]].map(function (q) { return ci(q[0], q[1], q[2], WATL); }).join(""), 0) +
      g("hp_Kdr", [[206, 830], [420, 836], [180, 880], [440, 890]].map(function (q, k) { return at(q[0], q[1], g("hp_Kdr" + k, pa("M0 -24 q-22 32 0 46 q22 -14 0 -46 Z", WAT, "#ffffff", 6))); }).join(""), 0) + g("hp_K20", at(778, 330, sh(rr(-236, -100, 472, 200, 34), 16, 0.38) + pa(rr(-236, -100, 472, 200, 34), "#3568c9", CREAM, 14) + tx(0, 46, 126, "#ffffff", "20 MIN"), 3), 0) + g("hp_Ksm", cloud(250, 640, 0.42, "#ffffff", "#cfe6ee") + cloud(390, 600, 0.5, "#ffffff", "#cfe6ee"), 0);
    P("hp_Ksp", 312, 870); P("hp_K20", 778, 330); [0, 1, 2, 3].forEach(function (k) { loopTo("#hp_Kdr" + k, { x: 0, y: 0, scale: 1.1, svgOrigin: "0 0" }, { x: [-70, 60, -90, 70][k], y: [-40, -50, 30, 20][k], scale: 0.15, svgOrigin: "0 0", ease: "power1.out" }, [0.4, 0.46, 0.5, 0.42][k]); }); yoyo("#hp_Ksm", { y: 24 }, { y: -30 }, 0.9);
  }
  A.rew = function (t) {   // "so, rewind": obraz sa zmensi na policko filmu a pas prebehne az k panvici
    var w = PF.at("end", "rewind"), y = PF.at("end", "you"), a = t - 0.04, b = w - 0.1, c = y - 0.2, D = c - b;
    S("#hp_F", { opacity: 1, zIndex: Z + 1 }, a);
    FO.forEach(function (q, i) { S("#hp_" + q, { opacity: 1, zIndex: Z + 8 - i, clipPath: "inset(0px round 80px)", x: 0, y: -i * FP, rotation: 0, scale: i ? FK : 1 }, a); });
    pReset(a, false); X("hp_Ph", { tx: 74, ty: -250, r: 12 }, a + 0.01, 0); X("hp_Pg", { s: 0.01 }, a + 0.01, 0);
    ft("#hp_Z", { scale: 1, clipPath: "inset(0px round 0px)" }, { scale: FK, clipPath: "inset(0px round 80px)" }, a, 0.32, "power3.out");
    FO.forEach(function (q, i) { ft("#hp_" + q, { y: -i * FP }, { y: (5 - i) * FP }, b, D, "power2.inOut"); }); ft("#hp_Fp", { y: 0 }, { y: 5 * FP }, b, D, "power2.inOut");
    S("#hp_R", { opacity: 1, zIndex: Z + 12 }, w - 0.2); ft("#hp_Ri", { scale: 2.6, rotation: 20, svgOrigin: "0 0" }, { scale: 1, rotation: 0, svgOrigin: "0 0" }, w - 0.2, 0.15, "power3.in"); shake(w - 0.05, 0.6, 7); ft("#hp_Ri", { x: 0 }, { x: -16 }, w, 0.12, "sine.inOut", 5); S("#hp_Rl", { opacity: 1 }, b + 0.1); S("#hp_Rl", { opacity: 0 }, c - 0.06); ft("#hp_Ri", { scale: 1, svgOrigin: "0 0" }, { scale: 0, svgOrigin: "0 0" }, c + 0.02, 0.16, "back.in(1.6)");
    S("#hp_P", { zIndex: Z + 10 }, c); ft("#hp_P", { scale: FK, clipPath: "inset(0px round 80px)" }, { scale: 1, clipPath: "inset(0px round 0px)" }, c + 0.01, 0.28, "power3.inOut"); S("#hp_P", { clipPath: "none" }, c + 0.31); S("#hp_Z,#hp_H,#hp_W,#hp_C,#hp_K,#hp_F,#hp_R", { opacity: 0 }, c + 0.31); cur = "P"; Z += 14;
  };
  A.again = function (t) {   // druhy pokus: ruka zase chyti panvicu
    var r = PF.at("end", "grab"); S("#hp_Pt", { opacity: 1 }, t + 0.06); X("hp_Pt", { s: 1.34, r: 8 }, t + 0.05, 0); X("hp_Pt", { s: 1, r: 0 }, t + 0.06, 0.15, "power3.in"); X("hp_Ph", { tx: 0, ty: 0, r: 0 }, r - 0.08, 0.15, "power3.in"); X("hp_Pg", { s: 1 }, r + 0.05, 0.16); PF.punch(r + 0.06, 1.04); shake(r + 0.06, 0.2, 8);
  };
  A.hot2 = function (t) { hiss(t - 0.03); };
  A.left = function (t) {   // tentoraz bezi dolava ku kohutiku
    var r = t - 0.4; S("#hp_Kq,#hp_Kfg", { opacity: 0 }, r); X("hp_Kw", { tx: -100 }, r, 0); X("hpk_float", { tx: 20, ty: 90, r: 0 }, r, 0); X("hpk_head", { r: 0 }, r, 0); X("hpk_legL", { r: 0, sy: 1 }, r, 0); X("hpk_legR", { r: 0, sy: 1 }, r, 0); X("hp_Kshd", { tx: 170 }, r, 0); B.k.arm("L", 121, r, 0); face(B.k, r, "eyesN", "mO", 0, -18, 18, -10, 0); B.k.look(-15, 0, r, 0);
    go(t - 0.05, "K", "cut"); X("hp_Kw", { tx: 932 }, t - 0.03, 0.42, "power2.inOut"); X("hpk_float", { r: -10, tx: -20 }, t - 0.03, 0.16); X("hp_Kshd", { tx: 210 }, t + 0.2, 0.2); B.k.run(t - 0.04, t + 0.25, 0.14, 121, -76, 0.6); X("hpk_float", { r: 0, tx: 60 }, t + 0.26, 0.18, "back.out(1.6)");
  };
  A.water = function (t) {   // voda na ruku, ulava; potom kruh spat na prvy obraz
    var e = TOT - 0.36; X("hp_Kth", { r: -34 }, t - 0.02, 0.12, "back.out(2)"); S("#hp_Kst", { opacity: 1 }, t + 0.06); X("hp_Ksp", { s: 0.01 }, t + 0.05, 0); S("#hp_Ksp,#hp_Kdr", { opacity: 1 }, t + 0.09); X("hp_Ksp", { s: 1 }, t + 0.09, 0.2, "back.out(2)"); PF.punch(t + 0.1, 1.04);
    face(B.k, t + 0.14, "eyesHap", "mBig", 0, 0, 0, -8, 0.1); X("hpk_head", { r: -5 }, t + 0.14, 0.2, "back.out(2)"); X("hpk_armR", { r: -146 }, t + 0.24, 0.2, "back.out(1.8)"); ft("#hpk_bg", { scale: 1, svgOrigin: "428 1164" }, { scale: 0.2, svgOrigin: "428 1164" }, t + 0.2, 0.45, "power1.in"); O("#hp_Ksm", 0, 0.95, t + 0.18, 0.12);
    S("#hp_K20", { opacity: 1 }, t + 0.3); X("hp_K20", { s: 0.45, r: -10 }, t + 0.29, 0); X("hp_K20", { s: 1, r: 0 }, t + 0.3, 0.22, "back.out(1.7)"); shake(t + 0.44, 0.18, 7);
    pReset(e - 0.1, true); S("#hp_Pt", { opacity: 0 }, e - 0.1); go(e, "P", "iris", 540, 860);
    tl.fromTo("#hook", { clipPath: "circle(0px at 480px 740px)" }, { clipPath: "circle(1500px at 480px 740px)", duration: 0.26, ease: "power2.in", immediateRender: false }, e); S("#hook", { clipPath: "none" }, e + 0.28);
  };

  // =====================================================================  spolocne
  function build() {
    if (B) return B; B = {}; ["#layB", "#layM", "#layF"].forEach(function (s) { document.querySelector(s).style.opacity = 0; });
    [typeof buildP !== "undefined" && buildP, typeof buildK !== "undefined" && buildK, typeof buildC !== "undefined" && buildC, typeof buildH !== "undefined" && buildH, typeof buildW !== "undefined" && buildW, typeof buildZ !== "undefined" && buildZ, typeof buildF !== "undefined" && buildF].forEach(function (f) { if (f) f(); });
    return B;
  }
  M.pan = function (t, mode, t1, o) { build(); if (A[mode]) A[mode](t, t1 || t + 2, o || {}); return null; };
  M.panc = function (t, mode, t1, o) { build(); if (G[mode]) G[mode](t, t1 || t + 2, o || {}); return null; };
  M.panst = function (t, mode, t1, o) { build(); if (T3[mode]) T3[mode](t, t1 || t + 2, o || {}); return null; };
})();
