// pack_legsleep.js - momenty pre ep05 "Your Leg Is Already Falling Asleep". Sceny: K pohlad do vlastneho lona (prekrizene nohy, ponozky s tvarou, mobil),
// N vnutro kolena (tepna tecie, nerv stlacilo druhe koleno), W noha v posteli (zaspi, mravcenie, rano), T vstavanie (necitis podlahu / uz ju citis), D dni a doktor.
// Peciatky s textom su vo vlastnej vrstve nad scenami (lg_S), aby ich zoom sceny neposuval.
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, X = PF.X, P = PF.P, O = PF.O, S = PF.S, shake = H.shake;
  var INK = "#2b2030", CREAM = "#fff6e3", CREAMD = "#c4a878", RED = "#e8433c", REDD = "#9c2329", GOLD = "#ffd21f", GOLDD = "#b87a00", LIME = "#bfe35f", LIMED = "#7fae2a", LIMEL = "#d8f18f",
    PINK = "#f2538f", PINKD = "#a9235d", PINKL = "#ff93bd", MANGO = "#ffae2b", MANGOD = "#c9720a", MANGOL = "#ffca6b", VIO = "#6c4fe0", VIOD = "#43309a", VIOL = "#a996ff", PLUM = "#34154a", SK = "#8a5a3c", SKD = "#5a3622", SKL = "#ad7a56", WOOD = "#f3c98d", WOODD = "#dba966";
  var HERO = { look: "clothed", outfit: "hoodie", hairStyle: "spiky", skin: SK, skinDark: SKD, blush: "#c0626a", hair: "#1d1413", hairColor: "#1d1413", suit: MANGO, suitDark: MANGOD, pants: PINK, pantsDark: PINKD, patch: "#ffffff", armL: 18, armR: -18 };
  var TOT = PF.VO.total || 30, B = null, Z = 10, ST = {}, CUR = {};
  // ---------- pomocky
  function f1(v) { return (+v).toFixed(1); }
  function pa(d, f, s, sw, ex) { return '<path d="' + d + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (ex ? " " + ex : "") + "/>"; }
  function ln(d, s, sw, ex) { return pa(d, "none", s, sw, ex); }
  function sh(d, dy, o, dx) { return '<path d="' + d + '" fill="#1c1030" opacity="' + (o || 0.26) + '" transform="translate(' + (dx || 0) + " " + (dy || 10) + ')"/>'; }
  function cut(d, f, s, sw, dy) { return sh(d, dy || 10) + pa(d, f, s, sw); }                 // vystrizok = tien + papier + hrana
  function ci(x, y, r, f, s, sw, ex) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '"' : "") + (ex ? " " + ex : "") + "/>"; }
  function rr(x, y, w, h, q) { q = Math.min(q, w / 2, h / 2); return "M" + f1(x + q) + " " + f1(y) + " h" + f1(w - 2 * q) + " q" + q + " 0 " + q + " " + q + " v" + f1(h - 2 * q) + " q0 " + q + " " + (-q) + " " + q + " h" + f1(2 * q - w) + " q" + (-q) + " 0 " + (-q) + " " + (-q) + " v" + f1(2 * q - h) + " q0 " + (-q) + " " + q + " " + (-q) + " Z"; }
  function tx(x, y, s, f, t, ex) { return '<text data-layout-allow-overlap data-layout-allow-overflow x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + s + "px;text-anchor:middle;fill:" + f + ";" + (ex || "") + '">' + t + "</text>"; }
  function g(id, inner, op) { return '<g id="' + id + '"' + (op === undefined ? "" : ' opacity="' + op + '"') + ">" + inner + "</g>"; }
  function at(x, y, r, k, inner) { return '<g transform="translate(' + f1(x) + " " + f1(y) + ") rotate(" + f1(r || 0) + ") scale(" + (k || 1) + ')">' + inner + "</g>"; }
  function loopTo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); tl.fromTo(sel, a, Object.assign({}, b, { duration: p, ease: b.ease || "none", repeat: n - 1, immediateRender: false }), 0); }
  function yoyo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); tl.fromTo(sel, a, Object.assign({}, b, { duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), 0); }
  function shiver(sel, a, b, t, dur, per) { var n = Math.max(1, Math.round(dur / per)) | 1; tl.fromTo(sel, a, Object.assign({}, b, { duration: per, ease: "sine.inOut", yoyo: true, repeat: n, immediateRender: false }), t); }  // skonci tam, kde zacal
  function mv(id, to, t, d, e) { var a = ST[id] || (ST[id] = { x: 0, y: 0, scale: 1, rotation: 0, svgOrigin: "0 0" }), b = Object.assign({}, a, to); a = Object.assign({}, a, to.svgOrigin ? { svgOrigin: to.svgOrigin } : {}); tl.fromTo("#" + id, a, Object.assign({}, b, { duration: d || 0.001, ease: e || "power2.out", immediateRender: false }), t); ST[id] = b; }
  function morph(id, d, t, du, e) { tl.fromTo("#" + id, { attr: { d: CUR[id] } }, { attr: { d: d }, duration: du || 0.001, ease: e || "power2.out", immediateRender: false }, t); CUR[id] = d; }
  function star(x, y, k, c) { return '<path transform="translate(' + f1(x) + " " + f1(y) + ") scale(" + f1(k) + ')" d="M0 -30 L8 -9 L30 -8 L13 6 L19 28 L0 15 L-19 28 L-13 6 L-30 -8 L-8 -9 Z" fill="' + c + '"/>'; }
  function rays(cx, cy, c, n) { var d = ""; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, b = a + Math.PI / n; d += "M" + cx + " " + cy + " L" + f1(cx + 2200 * Math.cos(a)) + " " + f1(cy + 2200 * Math.sin(a)) + " L" + f1(cx + 2200 * Math.cos(b)) + " " + f1(cy + 2200 * Math.sin(b)) + " Z "; } return pa(d, c); }
  function svgScene(id, inner) { var d = document.createElement("div"); d.className = "ms"; d.id = "lg_" + id; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 960px;opacity:" + (id === "K" ? 1 : 0); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + inner + "</svg>"; document.getElementById("camRot").appendChild(d); }
  function mk(id, slot, o) { var h = PF.charBiped(Object.assign({ id: id }, HERO, o || {})); document.getElementById(slot).appendChild(document.getElementById(id + "_float")); S("#" + id + "_shadow", { opacity: 0 }, 0); return h; }
  function face(h, t, eyes, mouth, lids, bl, br, by, d) { h.eyes(eyes, t); h.mouth(mouth, t); h.lids(lids, t, d || 0.12); h.brows(bl || 0, br || 0, by || 0, t, d || 0.15); }
  var cur = "K";
  function go(t, id, how, cx, cy) {                        // prechod sceny: iris | cut
    var a = "#lg_" + cur, b = "#lg_" + id, d = how === "cut" ? 0 : 0.26; Z++; if (id === cur) return; cur = id;
    S(b, { zIndex: Z, opacity: 1, clipPath: "none" }, t);
    if (d) tl.fromTo(b, { clipPath: "circle(0px at " + cx + "px " + cy + "px)" }, { clipPath: "circle(1700px at " + cx + "px " + cy + "px)", duration: d, ease: "power2.in", immediateRender: false }, t);
    S(a, { opacity: 0 }, t + d + 0.02); if (d) S(b, { clipPath: "none" }, t + d + 0.02);
  }

  // =====================================================================  ponozka s prstami a tvarou (pohlad zhora), stred 0,0, prsty hore; m = 1 prava, -1 lava
  var TOE = [[-66, -266, 90, 170], [6, -256, 60, 140], [57, -238, 56, 130], [100, -204, 52, 120], [134, -162, 46, 108]];
  var EY = ["eo", "eh", "es", "ew", "ex"], MO = ["ms", "mo", "mf", "my", "mb"];
  function foot(id, m, eye, mou) {
    var s = "", i, r = PF.rnd(m * 7 + 40), fx = 16 * m;
    TOE.forEach(function (q, k) { var d = rr(q[0] - q[2] / 2, q[1], q[2], q[3], q[2] / 2); s += g(id + "t" + k, sh(d, 9, 0.2) + pa(d, VIO, VIOD, 7) + ln("M" + (q[0] - q[2] * 0.2) + " " + (q[1] + 24) + " q5 -9 15 -9", VIOL, 7)); });
    var b = "M-64 240 Q-92 150 -84 60 Q-80 10 -106 -50 Q-130 -112 -96 -146 Q-20 -174 66 -146 Q136 -116 146 -50 Q150 20 116 100 Q98 170 72 240 Q4 300 -64 240 Z";
    s += sh(b, 13, 0.26) + '<clipPath id="' + id + 'cp"><path d="' + b + '"/></clipPath>' + pa(b, CREAM) + '<g clip-path="url(#' + id + 'cp)">' + ln("M-120 128 Q10 164 150 122", LIMED, 24) + ln("M-120 178 Q10 214 150 172", LIMED, 24) + pa("M-140 -130 Q-10 -170 150 -96 L160 -220 H-150 Z", VIO) + ln("M-140 -124 Q-10 -164 150 -90", VIOL, 8, 'stroke-dasharray="20 14"') + "</g>" + pa(b, "none", CREAMD, 8);
    s = '<g transform="scale(' + m + ' 1)">' + s + "</g>";
    var dn = ""; for (i = 0; i < 9; i++) { var yy = -226 + i * 54, hw = i < 1 ? 84 : i < 3 ? 116 : i < 6 ? 100 : 74, row = "", kk; for (kk = 0; kk < 6; kk++) row += ci(fx - hw + (kk + 0.2 + r() * 0.6) * hw / 3, yy + (r() - 0.5) * 40, 6 + Math.round(r() * 6), PLUM); dn += g(id + "d" + i, row, 0); }
    s += g(id + "dw", dn);                                 // bodky = necitlivost (sum), pod tvarou
    var e = function (k, inner) { return g(id + k, inner, k === eye || k === mou ? 1 : 0); }, L = fx - 47, R = fx + 47, y = -26;
    s += ci(fx - 88, 40, 19, "#ffb1a6") + ci(fx + 88, 40, 19, "#ffb1a6");
    s += e("eo", ci(L, y, 38, "#fff", INK, 6) + ci(R, y, 38, "#fff", INK, 6) + g(id + "pu", ci(L, y + 2, 18, INK) + ci(R, y + 2, 18, INK) + ci(L + 6, y - 5, 6, "#fff") + ci(R + 6, y - 5, 6, "#fff")));
    var lid = function (x) { return pa("M" + (x - 41) + " " + (y + 6) + " A41 41 0 0 1 " + (x + 41) + " " + (y + 6) + " Z", "#e9d5ab", INK, 6); };
    s += e("eh", ci(L, y, 38, "#fff", INK, 6) + ci(R, y, 38, "#fff", INK, 6) + ci(L, y + 16, 15, INK) + ci(R, y + 16, 15, INK) + lid(L) + lid(R));
    s += e("es", ln("M" + (L - 34) + " " + (y - 4) + " q34 32 68 0 M" + (R - 34) + " " + (y - 4) + " q34 32 68 0", INK, 10));
    s += e("ew", ci(L, y, 46, "#fff", INK, 6) + ci(R, y, 46, "#fff", INK, 6) + ci(L, y, 11, INK) + ci(R, y, 11, INK));
    s += e("ex", ln("M" + (L - 24) + " " + (y - 26) + " L" + (L + 22) + " " + y + " L" + (L - 24) + " " + (y + 26) + " M" + (R + 24) + " " + (y - 26) + " L" + (R - 22) + " " + y + " L" + (R + 24) + " " + (y + 26), INK, 11));
    s += e("ms", ln("M" + (fx - 28) + " 42 q28 28 56 0", INK, 9)) + e("mo", '<ellipse cx="' + fx + '" cy="56" rx="15" ry="19" fill="' + INK + '"/>') + e("mf", ln("M" + (fx - 26) + " 54 q13 -13 26 0 t26 0", INK, 9));
    s += e("my", '<ellipse cx="' + fx + '" cy="66" rx="33" ry="42" fill="' + INK + '"/><ellipse cx="' + fx + '" cy="90" rx="21" ry="15" fill="#ff7f93"/>') + e("mb", pa("M" + (fx - 46) + " 34 H" + (fx + 46) + " Q" + (fx + 38) + " 94 " + fx + " 94 Q" + (fx - 38) + " 94 " + (fx - 46) + " 34 Z", INK, INK, 6) + '<ellipse cx="' + fx + '" cy="82" rx="24" ry="11" fill="#ff7f93"/>');
    return s;
  }
  function ff(id, t, e, m) { EY.forEach(function (k) { S("#" + id + k, { opacity: k === e ? 1 : 0 }, t); }); MO.forEach(function (k) { S("#" + id + k, { opacity: k === m ? 1 : 0 }, t); }); }
  function dots(id, t, on, step, n) { for (var i = 0; i < (n || 9); i++) S("#" + id + "d" + i, { opacity: on ? 0.62 : 0 }, t + i * (step || 0)); }
  function wig(id, t, dur, per, amp) { TOE.forEach(function (q, k) { var a = t + k * 0.24 * per, n = Math.max(1, Math.floor((dur - k * 0.24 * per) / (per / 2)) - 1); if (n % 2 === 0) n--; if (n < 1) n = 1; var o = q[0] + " " + (q[1] + q[3] - 24); tl.fromTo("#" + id + "t" + k, { y: 0, rotation: 0, svgOrigin: o }, { y: -amp, rotation: (k - 1.6) * amp * 0.12, svgOrigin: o, duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: n, immediateRender: false }, a); }); }
  function zz(id, x, y, k, on, lean) { return at(x, y, 0, k, g(id, [[0, 0, 84], [62, -92, 112], [8, -206, 144]].map(function (q, i) { return g(id + i, tx(f1(q[0] - q[1] * (lean || 0)), q[1], q[2], VIO, "Z", "paint-order:stroke;stroke:" + CREAM + ";stroke-width:18px;stroke-linejoin:round")); }).join(""), on ? 1 : 0)); }
  function bob(id) { [0, 1, 2].forEach(function (i) { yoyo("#" + id + i, { y: i % 2 ? 12 : -12, x: i % 2 ? -6 : 8 }, { y: i % 2 ? -16 : 16, x: i % 2 ? 8 : -6 }, 1.1 + i * 0.25); }); }

  // =====================================================================  K: pohlad do vlastneho lona
  function legK(id, cx, m) {
    var fid = id + "f_", th = "M" + (cx - 164) + " 2060 Q" + (cx - 176) + " 1520 " + (cx - 132) + " 1160 Q" + (cx - 118) + " 1026 " + cx + " 1022 Q" + (cx + 118) + " 1026 " + (cx + 132) + " 1160 Q" + (cx + 176) + " 1520 " + (cx + 164) + " 2060 Z", sn = "M" + (cx - 116) + " 1160 Q" + (cx - 122) + " 960 " + (cx - 104) + " 812 Q" + cx + " 780 " + (cx + 104) + " 812 Q" + (cx + 122) + " 960 " + (cx + 116) + " 1160 Z", r = PF.rnd(m + 9), dn = "", i, k;
    for (i = 0; i < 6; i++) { var row = ""; for (k = 0; k < 6; k++) row += ci(cx - 92 + (k + 0.2 + r() * 0.6) * 31, 846 + i * 46 + (r() - 0.5) * 34, 6 + Math.round(r() * 6), PLUM); dn += g(id + "sd" + i, row, 0); }
    return g(id + "w", g(id + "h", g(id + "k", g(id + "a", g(id + "s", at(cx, 590, 0, 1, foot(fid, m, m > 0 ? "eh" : "eo", m > 0 ? "mf" : "ms")) + (m > 0 ? zz("lg_rz", cx + 176, 640, 0.8, true, 0.36) : ""))) +
      cut(sn, PINK, PINKD, 9) + ln("M" + (cx - 106) + " 842 Q" + cx + " 812 " + (cx + 106) + " 842", PINKL, 15) + ln("M" + (cx + m * 62) + " 870 Q" + (cx + m * 74) + " 1000 " + (cx + m * 66) + " 1100", PINKD, 6, 'stroke-dasharray="17 13"') + g(id + "sw", dn)) +
      cut(th, PINK, PINKD, 9) + ln("M" + (cx - 74) + " 1108 q74 -44 148 0 M" + (cx - 88) + " 1160 q88 -44 176 0", PINKD, 7) + ln("M" + (cx + m * 96) + " 1200 Q" + (cx + m * 128) + " 1560 " + (cx + m * 118) + " 1980", PINKL, 7, 'stroke-dasharray="19 14"') + (m > 0 ? "" : at(cx - 6, 1300, -8, 1, cut(rr(-58, -58, 116, 116, 16), MANGO, MANGOD, 7) + ln(rr(-44, -44, 88, 88, 10), CREAM, 5, 'stroke-dasharray="11 9"') + star(0, 3, 1.1, CREAM)))));
  }
  function buildK() {
    var s = '<rect x="-900" y="-900" width="2900" height="3900" fill="' + WOOD + '"/>', i, a;
    for (i = 0; i < 14; i++) s += ln("M-900 " + (-560 + i * 190) + " H2000", WOODD, 7) + ln("M" + (-420 + (i % 3) * 260) + " " + (-560 + i * 190) + " v190 M" + (720 + (i % 3) * 240) + " " + (-560 + i * 190) + " v190", WOODD, 7);
    s += ci(540, 690, 724, "#1c1030", null, 0, 'opacity="0.2"') + ci(540, 666, 720, LIME, LIMED, 14) + '<circle cx="540" cy="666" r="652" fill="none" stroke="' + CREAM + '" stroke-width="18" stroke-dasharray="44 30"/>' + ci(540, 666, 560, LIMEL) + ci(540, 666, 430, LIME);
    for (i = 0; i < 26; i++) { a = i * 2 * Math.PI / 26; s += '<path transform="translate(' + f1(540 + 496 * Math.cos(a)) + " " + f1(666 + 496 * Math.sin(a)) + ") rotate(" + f1(a * 180 / Math.PI + 90) + ')" d="M0 -34 Q24 -8 0 30 Q-24 -8 0 -34 Z" fill="' + (i % 2 ? LIMED : "#ff93bd") + '"/>'; }
    s += pa("M-60 170 L150 88 L410 640 L190 742 Z M186 74 L396 -8 L668 520 L446 624 Z", "#ffffff", null, 0, 'opacity="0.26"');
    s += at(984, 1030, 0, 1, ci(0, 12, 74, "#1c1030", null, 0, 'opacity="0.25"') + pa("M56 -30 q62 -10 58 34 q-4 40 -62 30", "none", VIOD, 26) + pa("M56 -30 q62 -10 58 34 q-4 40 -62 30", "none", VIOL, 14) + ci(0, 0, 72, VIOL, VIOD, 8) + ci(0, 0, 52, "#7a4526", "#54301c", 6) + pa("M-26 -16 q26 -26 52 0", "none", "#a8683d", 8) + g("lg_Kst", ln("M-20 -14 c-26 -30 22 -52 0 -84 s20 -48 4 -76 M22 -20 c-26 -30 22 -52 0 -84 s20 -48 4 -76", "#ffffff", 12, 'opacity="0.75"')));
    s += cut("M-300 1352 Q540 1262 1380 1352 V2400 H-300 Z", "#fff0d2", "#cfae78", 11, -10) + ln("M-300 1408 Q540 1318 1380 1408", "#ecd3a2", 12) + ln("M540 1330 V2400", "#ecd3a2", 12);
    s += legK("lg_l", 318, -1) + legK("lg_r", 762, 1);
    s += g("lg_tg", [["LEFT", 302, -4], ["RIGHT", 778, 4]].map(function (q, k) { return at(q[1], 912, q[2], 1, g("lg_tg" + k, sh(rr(-140, -58, 280, 116, 24), 10, 0.35) + '<path id="lg_tgb' + k + '" d="' + rr(-140, -58, 280, 116, 24) + '" fill="' + CREAM + '" stroke="' + VIOD + '" stroke-width="9"/>' + tx(0, 26, 72, INK, q[0]), 0)); }).join(""));
    // mikina, ruky, mobil
    s += cut("M120 2200 Q180 1890 540 1868 Q900 1890 960 2200 Z", MANGO, MANGOD, 9, -8);
    var side = function (m, back) { return '<g transform="translate(540 0) scale(' + m + ' 1)">' + (back ? cut("M150 1600 Q236 1584 296 1668 Q330 1770 262 1838 Q180 1880 120 1810 Z", SK, SKD, 8) + cut("M640 2120 L640 1850 Q470 1712 318 1668 Q258 1700 242 1822 Q362 1890 380 2200 Z", MANGO, MANGOD, 9) + ln("M322 1690 Q276 1730 264 1816", MANGOL, 15) : ln("M250 1778 Q198 1728 126 1650", SKD, 82) + ln("M250 1778 Q198 1728 126 1650", SK, 66) + ln("M122 1640 q14 -18 30 -4", "#f0b9a0", 20)) + "</g>"; };
    s += side(-1, true) + side(1, true) + sh(rr(384, 1494, 312, 520, 46), 14, 0.35) + pa(rr(384, 1494, 312, 520, 46), INK, "#0f0a16", 8) + '<clipPath id="lg_ph"><path d="' + rr(406, 1518, 268, 470, 28) + '"/></clipPath><g clip-path="url(#lg_ph)"><rect x="400" y="1510" width="280" height="490" fill="' + LIME + '"/>' + ln("M490 1990 Q520 1800 590 1660 M590 1990 Q560 1800 480 1650", PINKD, 74) + ln("M490 1990 Q520 1800 590 1660", PINK, 60) + '<ellipse cx="604" cy="1622" rx="38" ry="52" fill="' + CREAM + '" stroke="' + CREAMD + '" stroke-width="6"/>' + ln("M590 1990 Q560 1800 480 1650", PINKD, 74) + ln("M590 1990 Q560 1800 480 1650", PINK, 60) + '<ellipse cx="470" cy="1614" rx="38" ry="52" fill="' + CREAM + '" stroke="' + CREAMD + '" stroke-width="6"/>' +
      g("lg_ph2", '<rect x="400" y="1510" width="280" height="490" fill="#7dd8f2"/><rect x="400" y="1796" width="280" height="210" fill="#2f9cc4"/>' + ci(540, 1700, 92, "#5fb83a", CREAM, 10) + pa("M514 1640 h52 v34 h34 v52 h-34 v34 h-52 v-34 h-34 v-52 h34 Z", "#ffffff") + pa(rr(440, 1846, 200, 22, 11), CREAM) + pa(rr(440, 1846, 128, 22, 11), VIO), 0) + "</g>" + side(-1, false) + side(1, false);
    svgScene("K", g("lg_Kr", s)); P("lg_Kr", 540, 960);
    [["lg_l", 318], ["lg_r", 762]].forEach(function (q) { P(q[0] + "w", q[1], 1980); P(q[0] + "h", q[1], 1980); P(q[0] + "k", q[1], 1130); P(q[0] + "a", q[1], 800); yoyo("#" + q[0] + "f_dw", { x: -3, y: 2 }, { x: 4, y: -3 }, 0.14); yoyo("#" + q[0] + "sw", { x: 3, y: -2 }, { x: -4, y: 3 }, 0.14); });
    yoyo("#lg_rs", { rotation: -5, svgOrigin: "762 800" }, { rotation: 6, svgOrigin: "762 800" }, 1.9); yoyo("#lg_ls", { rotation: 2, svgOrigin: "318 800" }, { rotation: -3, svgOrigin: "318 800" }, 1.5);
    yoyo("#lg_Kst", { x: -6, y: 6 }, { x: 8, y: -10 }, 1.3); bob("lg_rz");
    // prvy obraz = posledny obraz: nohy prekrizene, prava driemka
    pose(0, 0, true); cam(0, 0, 1.1, 0, 24); mv("lg_lf_pu", { x: -13, y: 5 }, 0);
  }
  function cam(t, d, s, x, y, e) { X("lg_Kr", { s: s, tx: x, ty: y }, t, d, e || "power2.inOut"); }
  function pose(t, d, cr, e) {
    var c = cr ? 1 : 0; e = e || "back.out(1.2)";
    X("lg_rh", { r: -19 * c }, t, d, e); X("lg_rk", { r: -11 * c }, t, d, e); X("lg_ra", { r: 14 * c }, t, d, e); X("lg_lh", { r: 13 * c }, t, d, e); X("lg_lk", { r: 9 * c }, t, d, e); X("lg_la", { r: -12 * c }, t, d, e);
    if (d) { X("lg_rw", { s: 1.07 }, t, d * 0.5, "power2.out"); X("lg_rw", { s: 1 }, t + d * 0.5, d * 0.5, "power2.in"); }
  }

  // =====================================================================  peciatky (vlastna vrstva nad scenami)
  var STAMPS = { toes: ["WIGGLE YOUR TOES", PINK, 960], which: ["WHICH IS SLOWER?", VIO, 940], nob: ["NOT BLOOD", RED, 640], ner: ["A NERVE!", GOLDD, 560], ves: ["TINY VESSELS", RED, 720], fas: ["FALLING ASLEEP", VIO, 830], wak: ["WAKING UP!", "#ef7d00", 660], nof: ["NO FLOOR?", VIO, 620], fee: ["FEEL THE FLOOR", LIMED, 850], doc: ["SEE A DOCTOR", RED, 760] };
  function buildS() {
    var d = document.createElement("div"), s = ""; d.id = "lg_S"; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:900;";
    Object.keys(STAMPS).forEach(function (k, i) { var q = STAMPS[k], w = q[2], h = 146; s += at(540, 214, i % 2 ? 2 : -2, 1, g("lg_s_" + k, sh(rr(-w / 2, -h / 2, w, h, 26), 14, 0.36) + pa(rr(-w / 2, -h / 2, w, h, 26), CREAM, q[1], 12) + ln(rr(-w / 2 + 17, -h / 2 + 17, w - 34, h - 34, 14), q[1], 4, 'opacity="0.55"') + tx(0, 31, 88, INK, q[0]) + (k === "fas" ? '<path id="lg_strk" d="M-386 34 L386 -30" fill="none" stroke="' + RED + '" stroke-width="26" stroke-linecap="round" stroke-dasharray="780" stroke-dashoffset="780"/>' : ""), 0)); });
    var ar = "M262 306 C170 420 168 620 236 800", hd = "M182 748 L244 822 L272 728";
    s += g("lg_ar", [[CREAM, 40], [RED, 20]].map(function (q, i) { return '<path class="lg_ar1" d="' + ar + '" fill="none" stroke="' + q[0] + '" stroke-width="' + q[1] + '" stroke-linecap="round" stroke-dasharray="560" stroke-dashoffset="560"/>'; }).join("") + g("lg_arh", ln(hd, CREAM, 40) + ln(hd, RED, 20) + ln("M236 790 L236 800", RED, 20), 0), 0);
    d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + s + "</svg>"; document.getElementById("camRot").appendChild(d);
  }
  function ptr(t) { S("#lg_ar", { opacity: 1 }, t); S("#lg_arh", { opacity: 0 }, t); tl.fromTo(".lg_ar1", { strokeDashoffset: 560 }, { strokeDashoffset: 0, duration: 0.2, ease: "power2.in", immediateRender: false }, t); S("#lg_arh", { opacity: 1 }, t + 0.17); }
  function say(k, t) { var w = STAMPS[k][2], big = w > 700; S("#lg_s_" + k, { opacity: 1 }, t); mv("lg_s_" + k, { scale: Math.min(1.6, 1000 / w), rotation: big ? 3 : 6, y: big ? -84 : 0 }, t); mv("lg_s_" + k, { scale: 1, rotation: 0, y: 0 }, t + 0.001, 0.22, "back.out(1.5)"); }
  function hush(k, t) { S("#lg_s_" + k, { opacity: 0 }, t); }

  // =====================================================================  N: vnutro kolena
  function bell(x, w) { return Math.exp(-Math.pow((x - 540) / (w || 92), 2)); }
  function sides(x) { return Math.exp(-Math.pow((x - 336) / 80, 2)) + Math.exp(-Math.pow((x - 744) / 80, 2)); }
  function nMid(x, q) { return 936 - q * 24 * bell(x, 130); }
  function nHalf(x, q) { return 42 + q * (15 * sides(x) - 32 * bell(x)); }
  function nerveD(q) { var a = "", b = "", x; for (x = -80; x <= 1160; x += 31) { a += (x > -80 ? " L" : "M") + x + " " + f1(nMid(x, q) - nHalf(x, q)); } for (x = 1160; x >= -80; x -= 31) b += " L" + x + " " + f1(nMid(x, q) + nHalf(x, q)); return a + b + " Z"; }
  function fibD(q, k) { var a = "", x; for (x = -80; x <= 1160; x += 31) a += (x > -80 ? " L" : "M") + x + " " + f1(nMid(x, q) + k * nHalf(x, q)); return a; }
  function vineD(q) { var a = "", x; for (x = -80; x <= 1160; x += 10) a += (x > -80 ? " L" : "M") + x + " " + f1(nMid(x, q) + (nHalf(x, q) + 7) * Math.sin(x * 2 * Math.PI / 130)); return a; }
  function spark(k) { return pa("M8 -34 L-20 6 H-2 L-10 34 L22 -8 H3 Z", "#fffbe0", GOLDD, 5) + ""; }
  function buildN() {
    var s = '<rect x="-900" y="-900" width="2900" height="3900" fill="' + LIME + '"/>' + g("lg_Nr", rays(540, 700, LIMEL, 13)), i, leg = "M-200 392 Q260 330 560 366 Q900 402 1280 344 V1112 Q900 1140 640 1106 Q360 1070 -200 1126 Z", W = rr(62, 446, 956, 600, 66);
    s += sh(leg, 22, 0.3) + pa(leg, PINK, PINKD, 12) + ln("M-200 420 Q260 360 560 396 Q900 432 1280 374", PINKL, 9, 'stroke-dasharray="22 16"');
    s += '<clipPath id="lg_Nc"><path d="' + W + '"/></clipPath>' + pa(W, PLUM) + '<g clip-path="url(#lg_Nc)">'; for (i = 0; i < 8; i++) s += ln("M-60 " + (470 + i * 84) + " Q300 " + (440 + i * 84) + " 560 " + (478 + i * 82) + " T1160 " + (460 + i * 84), "#54286c", 20);
    // tepna: hrube cervene potrubie, krv tecie
    s += g("lg_Na", ln("M-80 560 H1160", REDD, 138) + ln("M-80 560 H1160", RED, 112) + ln("M-80 524 H1160", "#ff8378", 13) + g("lg_Nac", [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return at(-190 + k * 190, 566, 0, 1, '<ellipse rx="50" ry="36" fill="#ff6a5e" stroke="' + REDD + '" stroke-width="7"/>' + ci(-15, -6, 7, INK) + ci(17, -6, 7, INK) + ln("M-13 9 q14 13 28 0", INK, 6)); }).join("")));
    // kosti: stehno + pistala
    s += cut("M-120 660 H262 Q296 622 356 630 Q430 640 426 706 Q458 768 402 806 Q330 836 288 776 H-120 Z", "#fff3dc", "#cdb48a", 9) + cut("M1200 712 H708 Q664 680 606 682 Q500 690 486 782 Q484 868 548 884 Q626 892 668 838 Q690 812 724 808 H1200 Z", "#fff3dc", "#cdb48a", 9) + ln("M548 738 q34 -26 74 -12 M322 672 q30 -12 56 2", "#e6d0a5", 9);
    // nerv + cievky, ktore ho zivia
    CUR.lg_Nn = nerveD(0); CUR.lg_Ns = CUR.lg_Nn; CUR.lg_Ng = CUR.lg_Nn; CUR.lg_Nf1 = fibD(0, -0.42); CUR.lg_Nf2 = fibD(0, 0.4); ["lg_Nv1", "lg_Nv2", "lg_Nv3", "lg_Nv4"].forEach(function (k) { CUR[k] = vineD(0); });
    s += '<path id="lg_Ns" d="' + CUR.lg_Ns + '" fill="#120520" opacity="0.4" transform="translate(0 12)"/><path id="lg_Nn" d="' + CUR.lg_Nn + '" fill="' + GOLD + '" stroke="' + GOLDD + '" stroke-width="9" stroke-linejoin="round"/><path id="lg_Nf1" d="' + CUR.lg_Nf1 + '" fill="none" stroke="#fff0a0" stroke-width="9" stroke-linecap="round"/><path id="lg_Nf2" d="' + CUR.lg_Nf2 + '" fill="none" stroke="#e6a800" stroke-width="7"/>';
    s += '<clipPath id="lg_Ncl"><rect x="-100" y="760" width="600" height="320"/></clipPath><g clip-path="url(#lg_Ncl)">' + g("lg_Ngw", '<path id="lg_Ng" d="' + CUR.lg_Ng + '" fill="#8f80b8" stroke="#5b4a86" stroke-width="9" stroke-linejoin="round"/>', 0) + "</g>";
    s += g("lg_Nrun", [0, 1, 2, 3, 4, 5].map(function (k) { return at(20 + k * 220, 936, 0, 1.15, spark(k)); }).join("")) + g("lg_Nstk", [[668, 0], [746, 14], [826, -10], [900, 8], [972, -6]].map(function (q, k) { return at(q[0], 936, q[1], 1.15, g("lg_Nst" + k, spark(k), 0)); }).join(""));
    s += '<path id="lg_Nv1" d="' + CUR.lg_Nv1 + '" fill="none" stroke="' + REDD + '" stroke-width="17"/><path id="lg_Nv2" d="' + CUR.lg_Nv2 + '" fill="none" stroke="' + RED + '" stroke-width="10"/><path id="lg_Nv3" d="' + CUR.lg_Nv3 + '" fill="none" stroke="#ffd0c8" stroke-width="6" stroke-dasharray="15 25" stroke-linecap="round"/>';
    s += '<clipPath id="lg_Ncm"><rect x="418" y="760" width="244" height="320"/></clipPath><g clip-path="url(#lg_Ncm)"><path id="lg_Nv4" d="' + CUR.lg_Nv4 + '" fill="none" stroke="#f7e4df" stroke-width="13" opacity="0"/></g></g>' + ln(W, CREAM, 15) + ln(W, PINKD, 5);
    // dvierka v nohaviciach
    s += g("lg_Nd", g("lg_Ndf", pa(W, PINK) + ln(rr(82, 466, 916, 560, 52), CREAM, 9, 'stroke-dasharray="28 18"') + ln("M120 610 Q420 560 960 600 M160 900 Q520 960 930 890", PINKD, 7, 'opacity="0.45"') + at(540, 742, 0, 1.3, cut(rr(-92, -92, 184, 184, 26), MANGO, MANGOD, 9) + ln(rr(-72, -72, 144, 144, 16), CREAM, 7, 'stroke-dasharray="16 12"') + star(0, 4, 1.9, CREAM)) + ln(W, PINKD, 9)) + g("lg_Ndb", pa(W, PINKL, PINKD, 12) + ln(rr(92, 476, 896, 540, 46), CREAM, 14, 'stroke-dasharray="30 20"'), 0));
    // druhe koleno tlaci zdola
    s += g("lg_Nk", g("lg_Nkb", cut("M-60 2400 V1760 Q-30 1330 250 1172 Q540 1040 830 1172 Q1110 1330 1140 1760 V2400 Z", "#dd3b7b", "#8c1a4b", 13, -16) + ln("M330 1186 Q540 1092 750 1186", "#b32a62", 9) + ln("M96 1540 Q170 1330 300 1226 M984 1540 Q910 1330 780 1226", PINKL, 11, 'stroke-dasharray="24 17"') +
      ci(372, 1300, 32, "#ff7bab") + ci(708, 1300, 32, "#ff7bab") +
      g("lg_Nfa", ci(466, 1240, 46, "#fff", INK, 7) + ci(614, 1240, 46, "#fff", INK, 7) + ci(466, 1224, 20, INK) + ci(614, 1224, 20, INK) + ci(473, 1216, 7, "#fff") + ci(621, 1216, 7, "#fff") + ln("M512 1306 q28 22 56 0", INK, 10)) +
      g("lg_Nfb", ln("M436 1212 L494 1240 L436 1268 M644 1212 L586 1240 L644 1268", INK, 13) + pa(rr(482, 1286, 116, 46, 16), "#fff", INK, 8) + ln("M511 1288 V1330 M540 1288 V1330 M569 1288 V1330 M484 1309 H596", INK, 5), 0) +
      at(540, 1742, -6, 1.5, cut(rr(-58, -58, 116, 116, 16), MANGO, MANGOD, 7) + ln(rr(-44, -44, 88, 88, 10), CREAM, 5, 'stroke-dasharray="11 9"') + star(0, 3, 1.1, CREAM))));
    s += g("lg_Nb", [[-1, 300, 1080, -38], [1, 780, 1080, 38], [-1, 214, 990, -66], [1, 866, 990, 66]].map(function (q) { return at(q[1], q[2], q[3], 1, pa("M-13 0 L0 -86 L13 0 Z", GOLD, INK, 5)); }).join(""), 0);
    s += g("lg_Nok", at(900, 566, 0, 1, g("lg_Noki", ci(0, 10, 84, "#1c1030", null, 0, 'opacity="0.35"') + ci(0, 0, 80, "#5fb83a", CREAM, 11) + ln("M-36 2 L-8 32 L40 -30", CREAM, 22))), 0);
    svgScene("N", g("lg_Nz", s)); P("lg_Nz", 540, 930); P("lg_Nk", 540, 1500);
    loopTo("#lg_Nr", { rotation: 0, svgOrigin: "540 700" }, { rotation: 55.3846, svgOrigin: "540 700" }, 9); loopTo("#lg_Nac", { x: 0 }, { x: 190 }, 0.62); loopTo("#lg_Nrun", { x: 0 }, { x: -220 }, 0.4); loopTo("#lg_Nv3", { strokeDashoffset: 0 }, { strokeDashoffset: -40 }, 0.3);
    yoyo("#lg_Nkb", { y: 6 }, { y: -12 }, 0.9); [0, 1, 2, 3, 4].forEach(function (k) { yoyo("#lg_Nst" + k, { x: -7, y: 3 }, { x: 6, y: -5 }, 0.13 + k * 0.01); });
  }
  function squeeze(q, t, d, e) { morph("lg_Ns", nerveD(q), t, d, e); morph("lg_Nn", nerveD(q), t, d, e); morph("lg_Ng", nerveD(q), t, d, e); morph("lg_Nf1", fibD(q, -0.42), t, d, e); morph("lg_Nf2", fibD(q, 0.4), t, d, e);["lg_Nv1", "lg_Nv2", "lg_Nv3", "lg_Nv4"].forEach(function (k) { morph(k, vineD(q), t, d, e); }); }

  // =====================================================================  W: noha v posteli
  function clock(id) { var leg = "M-46 66 L-66 100 M46 66 L66 100"; return ln(leg, INK, 18) + g(id + "bl", cut("M-78 -56 a44 44 0 0 1 72 -46 Z", PINK, PINKD, 7) + cut("M78 -56 a44 44 0 0 0 -72 -46 Z", PINK, PINKD, 7) + ln("M0 -112 v24", INK, 14)) + ci(0, 9, 90, "#1c1030", null, 0, 'opacity="0.3"') + ci(0, 0, 88, RED, REDD, 8) + ci(0, 0, 64, CREAM, "#d9c08d", 6) + ln("M0 0 V-40 M0 0 L28 14", INK, 12) + ci(0, 0, 9, INK) + g(id + "rg", ln("M-128 -78 q-26 26 -20 62 M128 -78 q26 26 20 62 M-160 -98 q-40 42 -30 98 M160 -98 q40 42 30 98", GOLD, 13), 0); }
  function buildW() {
    var s = '<rect id="lg_Wbg" x="-900" y="-900" width="2900" height="3900" fill="#4634a6"/>', i, r = PF.rnd(33), st = "";
    for (i = 0; i < 18; i++) st += star(40 + r() * 1000, 60 + r() * 520, 0.45 + r() * 0.6, i % 3 ? "#ffe58a" : "#ffb0d2");
    s += g("lg_Wst", st + at(162, 420, -14, 1, sh("M30 -92 A96 96 0 1 0 92 34 A76 76 0 1 1 30 -92 Z", 8, 0.3) + pa("M30 -92 A96 96 0 1 0 92 34 A76 76 0 1 1 30 -92 Z", "#fff0a8", "#e0b64a", 7)));
    s += g("lg_Wday", ci(540, 620, 1900, "#ffc62e")) + g("lg_Wsn", g("lg_Wry", rays(540, 620, "#ffe58a", 15), 0) + g("lg_Wso", ci(540, 620, 520, "#fff3b0", null, 0, 'opacity="0.5"') + ci(540, 620, 420, "#ffe04f", "#ffb700", 14)));
    // celo postele, vankus
    s += cut("M96 1500 V640 Q96 520 220 520 H860 Q984 520 984 640 V1500 Z", "#ff7a4a", "#c44a1e", 12) + ln("M160 1400 V660 Q160 586 240 586 H840 Q920 586 920 660 V1400", "#ffa27c", 10, 'stroke-dasharray="26 18"') + ci(110, 520, 44, "#ff7a4a", "#c44a1e", 10) + ci(970, 520, 44, "#ff7a4a", "#c44a1e", 10);
    s += cut("M196 660 Q180 590 270 600 Q540 628 810 600 Q900 590 884 660 Q864 830 884 1000 Q900 1070 810 1060 H270 Q180 1070 196 1000 Q216 830 196 660 Z", "#aee9f2", "#5fb0c4", 10) + ln("M240 680 q40 40 20 90 M842 680 q-40 40 -20 90", "#5fb0c4", 7);
    s += '<g transform="translate(518 822) scale(1.46)">' + g("lg_Wf", foot("lg_wf_", 1, "eh", "my")) + "</g>";
    s += g("lg_Wbo", [[372, 560, 20, 1.1], [716, 600, -18, 1.2], [352, 800, -30, 1], [738, 830, 26, 1.1], [540, 470, 6, 1.2], [440, 960, 14, 1], [650, 972, -12, 1]].map(function (q, k) { return at(q[0], q[1], q[2], q[3], g("lg_Wb" + k, pa("M10 -58 L-32 8 H-4 L-16 58 L36 -14 H6 Z", "#fff7b8", "#ef8a00", 8))); }).join(""), 0);
    // paplon zo stvorcov
    var bl = "M30 1150 Q150 1010 540 1020 Q930 1010 1050 1150 L1130 2400 H-50 Z"; s += sh(bl, -14, 0.25) + '<clipPath id="lg_Wbc"><path d="' + bl + '"/></clipPath>' + pa(bl, LIME) + '<g clip-path="url(#lg_Wbc)">'; for (i = 0; i < 40; i++) { var cx = i % 5, cy = Math.floor(i / 5); if ((cx + cy) % 2) s += '<rect x="' + (-40 + cx * 232) + '" y="' + (1130 + cy * 210) + '" width="232" height="210" fill="' + PINK + '"/>' + star(76 + cx * 232, 1240 + cy * 210, 1.6, PINKL); else s += ci(76 + cx * 232, 1235 + cy * 210, 34, LIMED); } for (i = 0; i < 6; i++) s += ln("M" + (-40 + i * 232) + " 1100 V2400 M-60 " + (1130 + i * 210) + " H1140", CREAM, 8, 'stroke-dasharray="20 15"'); s += "</g>" + pa(bl, "none", LIMED, 12) + cut("M22 1166 Q150 1010 540 1016 Q930 1010 1058 1166 Q930 1104 540 1106 Q150 1104 22 1166 Z", CREAM, CREAMD, 9);
    s += at(938, 408, 8, 0.92, g("lg_Wck", clock("lg_Wc_")));
    // spendliky (mravcenie)
    var col = [PINK, LIME, GOLD, "#4cc9f0", "#ff7a4a"]; for (i = 0; i < 14; i++) { var an = 168 + i * 204 / 13, a = an * Math.PI / 180; s += '<g transform="translate(' + f1(546 + 214 * Math.cos(a)) + " " + f1(800 + 312 * Math.sin(a)) + ") rotate(" + f1(an + 90) + ')">' + g("lg_Wq" + i, g("lg_Wp" + i, ln("M0 0 V-120", INK, 15) + ln("M0 0 V-118", "#eef3fb", 7) + ci(0, -138, 30, col[i % 5], INK, 7) + ci(-9, -147, 8, "#ffffff")), 0) + "</g>"; }
    s += zz("lg_wz", 792, 706, 0.84, false);
    svgScene("W", s); P("lg_Wf", 0, 240); P("lg_Wsn", 540, 620, { ty: 1100 }); P("lg_Wck", 0, 0); mv("lg_Wday", { scale: 0, svgOrigin: "540 620" }, 0);
    bob("lg_wz"); loopTo("#lg_Wry", { rotation: 0, svgOrigin: "540 620" }, { rotation: 48, svgOrigin: "540 620" }, 8); yoyo("#lg_Wst", { y: -6 }, { y: 10 }, 2.4); yoyo("#lg_wf_dw", { x: -3, y: 2 }, { x: 4, y: -3 }, 0.14);
    for (i = 0; i < 14; i++) yoyo("#lg_Wp" + i, { y: i % 2 ? -44 : 4 }, { y: i % 2 ? 4 : -44 }, 0.22 + (i % 4) * 0.03); for (i = 0; i < 7; i++) yoyo("#lg_Wb" + i, { opacity: i % 2 ? 1 : 0.1 }, { opacity: i % 2 ? 0.1 : 1 }, 0.16 + (i % 3) * 0.03);
  }

  // =====================================================================  T: vstavanie
  var LEGS = { standL: "M492 960 C490 1110 452 1230 434 1300", standR: "M588 960 C590 1110 628 1230 646 1300", sitL: "M470 1140 C444 1180 424 1240 434 1300", sitR: "M610 1140 C636 1180 656 1240 646 1300", upL: "M492 850 C490 1050 452 1200 434 1300", upR: "M588 850 C590 1050 628 1200 646 1300", jelA: "M588 960 C740 1120 540 1226 646 1300", jelB: "M588 960 C500 1130 760 1210 646 1300" };
  function footF(id, x, y, m, eye) {                       // noha spredu, prsty k divakovi
    var b = "M-76 34 Q-88 -40 -34 -62 Q0 -72 34 -62 Q88 -40 76 34 Q0 58 -76 34 Z", t = [[-52, 34], [-18, 30], [12, 27], [38, 25], [62, 22]], s = sh(b, 10, 0.28) + pa(b, CREAM, CREAMD, 7) + ln("M-60 -34 Q0 -54 60 -34", LIMED, 13), r = PF.rnd(m + 50), i, dn = "";
    t.forEach(function (q, k) { var w = q[1], d = rr(m * q[0] - w / 2, 6, w, 52, w / 2); s += g(id + "t" + k, pa(d, VIO, VIOD, 6)); });
    s += g(id + "eo", ci(-26, -12, 17, "#fff", INK, 5) + ci(26, -12, 17, "#fff", INK, 5) + ci(-26, -10, 8, INK) + ci(26, -10, 8, INK), eye ? 1 : 0) + g(id + "es", ln("M-42 -14 q16 14 32 0 M10 -14 q16 14 32 0", INK, 7), eye ? 0 : 1);
    for (i = 0; i < 5; i++) { var row = ""; for (var k = 0; k < 6; k++) row += ci(-60 + k * 24 + r() * 10, -44 + i * 21 + r() * 8, 4 + Math.round(r() * 3), PLUM); dn += g(id + "d" + i, row, 0); }
    return at(x, y, 0, 1, g(id + "b", s + g(id + "dw", dn)));
  }
  function buildT() {
    var s = '<rect x="-900" y="-900" width="2900" height="2110" fill="#cbb9ff"/>', i; for (i = 0; i < 16; i++) s += '<rect x="' + (-620 + i * 150) + '" y="-900" width="75" height="2110" fill="#d7c9ff"/>';
    s += cut(rr(40, 300, 300, 420, 22), CREAM, "#cdb48a", 9) + '<clipPath id="lg_Tw"><path d="' + rr(66, 326, 248, 368, 10) + '"/></clipPath><g clip-path="url(#lg_Tw)"><rect x="60" y="320" width="260" height="380" fill="#9be4f5"/>' + ci(236, 412, 46, "#fff0a0", GOLD, 8) + g("lg_Tcl", pa("M96 540 q-34 -4 -28 -32 q8 -24 36 -18 q14 -34 52 -26 q30 -20 56 8 q40 -6 40 30 q2 34 -40 38 Z", "#ffffff")) + pa("M50 700 V628 Q130 570 210 616 T340 596 V700 Z", LIMED) + "</g>" + ln("M190 326 V694 M66 510 H314", CREAM, 14);
    s += '<g transform="rotate(3 900 480)">' + cut(rr(790, 340, 224, 270, 14), PINK, PINKD, 9) + '<rect x="814" y="364" width="176" height="222" fill="#ffe3ef"/>' + pa("M902 560 C 830 500 822 440 862 424 C 884 416 902 432 902 446 C 902 432 920 416 942 424 C 982 440 974 500 902 560 Z", PINK) + "</g>";
    s += pa("M-900 1208 H2000 V2800 H-900 Z", WOOD) + ln("M-900 1208 H2000", CREAM, 24); for (i = 0; i < 6; i++) s += ln("M-900 " + (1290 + i * i * 22 + i * 66) + " H2000", WOODD, 7);
    s += '<ellipse cx="540" cy="1366" rx="640" ry="150" fill="#1c1030" opacity="0.2"/><ellipse cx="540" cy="1352" rx="636" ry="148" fill="' + LIME + '" stroke="' + LIMED + '" stroke-width="11"/><ellipse cx="540" cy="1352" rx="560" ry="122" fill="none" stroke="' + CREAM + '" stroke-width="13" stroke-dasharray="44 28"/><ellipse cx="540" cy="1352" rx="470" ry="96" fill="' + LIMEL + '"/>';
    var c1 = "#fff0d2", c2 = "#cfae78", c3 = "#fffaf0"; s += pa(rr(110, 1210, 44, 60, 8), "#8a5a3c") + pa(rr(926, 1210, 44, 60, 8), "#8a5a3c") + cut(rr(110, 700, 860, 480, 90), c1, c2, 10) + ln("M540 716 V1060", c2, 8) + cut(rr(150, 1040, 390, 120, 40), c3, c2, 8) + cut(rr(540, 1040, 390, 120, 40), c3, c2, 8) + cut(rr(110, 1130, 860, 104, 30), c1, c2, 9) + cut(rr(40, 880, 146, 356, 66), c3, c2, 9) + cut(rr(894, 880, 146, 356, 66), c3, c2, 9) + at(250, 962, -14, 1, cut(rr(-88, -88, 176, 176, 34), LIME, LIMED, 8) + ci(0, 0, 40, LIMEL));
    // popredie: hrncek a papuce
    s += at(140, 1690, -4, 1.12, sh(rr(-62, -66, 124, 138, 24), 14, 0.3) + pa("M58 -36 q62 -8 58 34 q-4 42 -58 36", "none", VIOD, 28) + pa("M58 -36 q62 -8 58 34 q-4 42 -58 36", "none", VIOL, 14) + pa(rr(-62, -66, 124, 138, 24), VIOL, VIOD, 8) + '<ellipse cx="0" cy="-60" rx="56" ry="17" fill="#7a4526" stroke="' + VIOD + '" stroke-width="7"/>' + star(0, 14, 1.2, GOLD) + g("lg_Tst", ln("M-18 -88 c-22 -26 18 -44 0 -72 M20 -88 c-22 -26 18 -44 0 -72", "#ffffff", 11, 'opacity="0.8"')));
    s += [[866, 1672, -10], [970, 1702, 6]].map(function (q) { return at(q[0], q[1], q[2], 0.95, sh("M-50 -92 Q0 -112 50 -92 Q66 0 46 92 Q0 112 -46 92 Q-66 0 -50 -92 Z", 13, 0.3) + pa("M-50 -92 Q0 -112 50 -92 Q66 0 46 92 Q0 112 -46 92 Q-66 0 -50 -92 Z", PINKL, PINKD, 8) + pa("M-57 -44 Q0 -66 57 -44 Q60 40 46 92 Q0 112 -46 92 Q-60 40 -57 -44 Z", PINK, PINKD, 8) + pa("M0 66 C-34 40 -36 14 -18 8 C-8 6 0 14 0 20 C0 14 8 6 18 8 C36 14 34 40 0 66 Z", CREAM)); }).join("");
    // diera = podlaha, ktoru necitis
    s += g("lg_Tho", '<ellipse cx="648" cy="1364" rx="116" ry="40" fill="#5a45b8" opacity="0.9"/><ellipse cx="648" cy="1364" rx="116" ry="40" fill="none" stroke="' + CREAM + '" stroke-width="11" stroke-dasharray="30 20"/>', 0) + g("lg_Tok", '<ellipse cx="648" cy="1364" rx="124" ry="44" fill="#fff59a" stroke="#5fb83a" stroke-width="11"/>', 0);
    CUR.lg_TLo = CUR.lg_TLi = LEGS.sitL; CUR.lg_TRo = CUR.lg_TRi = LEGS.sitR;
    var l2 = function (k, c, w) { return '<path id="lg_T' + k + '" d="' + CUR["lg_T" + k] + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; };
    var sl = function (m) { return '<g transform="translate(540 0) scale(' + m + ' 1)">' + ln("M116 1186 C120 1230 112 1262 106 1300", PINKD, 104) + ln("M116 1186 C120 1230 112 1262 106 1300", PINK, 86) + '<ellipse cx="116" cy="1170" rx="70" ry="60" fill="' + PINK + '" stroke="' + PINKD + '" stroke-width="9"/>' + ln("M116 1206 V1262", PINK, 84) + ln("M80 1172 q36 -26 72 0 M88 1200 q28 -18 56 0", PINKD, 7) + "</g>"; };
    s += g("lg_Th", g("lg_Tlb", l2("Lo", PINKD, 104) + l2("Li", PINK, 86) + l2("Ro", PINKD, 104) + l2("Ri", PINK, 86), 0) + g("lg_Tb", '<g transform="translate(540 1110) scale(1.16) translate(-540 -1292)"><g id="lg_Ts"></g></g>') + g("lg_Tlf", sl(-1) + sl(1)) + footF("lg_tl_", 432, 1326, -1, true) + footF("lg_tr_", 648, 1326, 1, false) + g("lg_Tz2", zz("lg_tz", 706, 1232, 0.4, false)));
    s += g("lg_Tsr", [0, 1, 2, 3, 4].map(function (k) { return g("lg_Tsr" + k, '<path transform="scale(2.1)" d="M0 -30 L8 -9 L30 -8 L13 6 L19 28 L0 15 L-19 28 L-13 6 L-30 -8 L-8 -9 Z" fill="' + (k % 2 ? GOLD : PINK) + '" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round"/>'); }).join(""), 0);
    svgScene("T", g("lg_Tz", s)); P("lg_Tz", 540, 960, { ty: TY }); [0, 1, 2, 3, 4].forEach(function (k) { P("lg_Tsr" + k, 0, 0, { tx: 770, ty: 1000, s: 0.4 }); }); P("lg_Th", 640, 1340); P("lg_Tb", 540, 1110, { ty: 82 });
    B.t = mk("lgt", "lg_Ts"); S("#lgt_legs", { opacity: 0 }, 0); face(B.t, 0, "eyesN", "mSmile", 0, 0, 0, 0); X("lgt_armL", { r: 22 }, 0, 0); X("lgt_armR", { r: -22 }, 0, 0);
    yoyo("#lg_Tcl", { x: -30 }, { x: 60 }, 7); yoyo("#lg_Tst", { x: -5, y: 5 }, { x: 7, y: -9 }, 1.3); bob("lg_tz"); yoyo("#lg_tr_dw", { x: -2, y: 1 }, { x: 3, y: -2 }, 0.14); yoyo("#lg_Tho", { y: 0 }, { y: 7 }, 0.5);
  }
  var TY = -44;                                            // zakladna vyska sceny T
  function front(on, t) { S("#lg_Tlf", { opacity: on ? 1 : 0 }, t); S("#lg_Tlb", { opacity: on ? 0 : 1 }, t); }      // sediace nohy (pred mikinou) / stojace (za nou)
  function legs(l, r, t, d, e) { ["o", "i"].forEach(function (k) { morph("lg_TL" + k, LEGS[l], t, d, e); morph("lg_TR" + k, LEGS[r], t, d, e); }); }
  function zoomFeet(t, d) { X("lg_Tz", { s: 2.3, tx: 0, ty: -790 }, t, d, "power3.inOut"); }
  function footEyes(id, on, t) { S("#" + id + "eo", { opacity: on ? 1 : 0 }, t); S("#" + id + "es", { opacity: on ? 0 : 1 }, t); }
  function wigF(id, t, dur, per, amp) { for (var k = 0; k < 5; k++) { var n = Math.max(1, Math.floor(dur / (per / 2)) - 1); if (n % 2 === 0) n--; if (n < 1) n = 1; tl.fromTo("#" + id + "t" + k, { y: 0 }, { y: -amp, duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: n, immediateRender: false }, t + k * 0.05); } }

  // =====================================================================  D: opakuje sa / doktor
  function buildD() {
    var s = '<rect x="-900" y="-900" width="2900" height="3900" fill="#62cbea"/>' + g("lg_Dr", rays(540, 860, "#7dd8f2", 13)) + pa("M-900 1300 H2000 V2800 H-900 Z", "#2f9cc4") + [-8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return ln("M" + (540 + k * 150) + " 1300 L" + (540 + k * 330) + " 1960", "#48b3d8", 6); }).join("") + [1356, 1440, 1566, 1752].map(function (y) { return ln("M-900 " + y + " H2000", "#48b3d8", 6); }).join("") + ln("M-900 1300 H2000", CREAM, 18), i, d3 = ["MON", "TUE", "WED"];
    s += '<g id="lg_Dl"><ellipse cx="300" cy="1318" rx="200" ry="30" fill="#1c1030" opacity="0.25"/>';
    for (i = 2; i >= 0; i--) s += g("lg_Dp" + i, sh(rr(120, 340, 380, 340, 26), 12, 0.3) + pa(rr(120, 340, 380, 340, 26), CREAM, CREAMD, 8) + pa("M120 420 V366 Q120 340 146 340 H474 Q500 340 500 366 V420 Z", [PINK, "#ff7a4a", VIO][i], INK, 0) + tx(310, 536, 96, INK, d3[i]) + tx(310, 640, 84, VIO, "Zzz"));
    s += [200, 310, 420].map(function (x) { return ln("M" + x + " 318 v52", INK, 16) + ln("M" + x + " 318 v50", "#e8edf5", 7); }).join("");
    s += '<g transform="translate(290 1036) scale(1.06)">' + g("lg_Df", foot("lg_df_", 1, "es", "mo")) + "</g>" + zz("lg_dz", 545, 800, 0.8, true) + "</g>";
    s += g("lg_Dcw", '<ellipse cx="775" cy="1318" rx="150" ry="22" fill="#1c1030" opacity="0.25"/>' + at(775, 1166, 0, 1.35, g("lg_Dck", clock("lg_Dc_"))), 0);
    s += g("lg_Dd", '<ellipse cx="770" cy="1322" rx="230" ry="32" fill="#1c1030" opacity="0.28"/><g transform="translate(776 1158) scale(1.08) translate(-540 -1292)"><g id="lg_Ds"></g></g>');
    svgScene("D", s); P("lg_Dl", 300, 1318, { s: 1.16, tx: 170 }); P("lg_Dd", 770, 1300, { tx: 760 }); P("lg_Df", 0, 240); P("lg_Dck", 0, 0);
    B.d = mk("lgd", "lg_Ds", { outfit: "labcoat", hairStyle: "bun", skin: "#e2b08a", skinDark: "#b9805a", blush: "#e58f86", hair: "#c9c3bd", hairColor: "#c9c3bd", suit: "#5fb83a", suitDark: "#3f8a24", patch: RED, glasses: true, pants: "#3a4a74", pantsDark: "#26345a" }); face(B.d, 0, "eyesN", "mSmile", 0, 0, 0, 0); X("lgd_armL", { r: 64 }, 0, 0); X("lgd_armR", { r: -20 }, 0, 0);
    document.getElementById("lgd_up").insertAdjacentHTML("beforeend", ln("M482 954 Q474 1036 520 1062 M598 954 Q606 1036 560 1062 M520 1062 Q540 1076 560 1062 M540 1070 V1128", INK, 11) + ci(540, 1142, 21, "#dfe6ee", INK, 7));
    loopTo("#lg_Dr", { rotation: 0, svgOrigin: "540 860" }, { rotation: 55.3846, svgOrigin: "540 860" }, 9); bob("lg_dz");
  }
  function ring(id, t, dur) { S("#" + id + "rg", { opacity: 1 }, t); S("#" + id + "rg", { opacity: 0 }, t + dur); }

  function build() { if (B) return B; B = {}; ["#layB", "#layM", "#layF"].forEach(function (s) { document.querySelector(s).style.opacity = 0; }); buildK(); buildN(); buildW(); buildT(); buildD(); buildS(); return B; }
  function tag(k, t, on) { S("#lg_tg" + k, { opacity: on ? 1 : 0 }, t); if (on) { mv("lg_tg" + k, { scale: 0.3 }, t); mv("lg_tg" + k, { scale: 1 }, t + 0.001, 0.26, "back.out(2)"); } }
  function hopFoot(id, t, h, d) { X(id, { ty: -h }, t, d * 0.4, "power2.out"); X(id, { ty: 0 }, t + d * 0.4, d * 0.6, "bounce.out"); }

  var A = {};
  A.lgk = {
    open: function (t) {                                     // 0,3-1,4 s: hornou nohou hupne, bdela noha zmurkne a pozrie na druhu
      X("lg_rk", { r: -4 }, t + 0.42, 0.17, "power2.out"); X("lg_rk", { r: -11 }, t + 0.59, 0.34, "bounce.out"); X("lg_ra", { r: 7 }, t + 0.42, 0.17, "power2.out"); X("lg_ra", { r: 14 }, t + 0.59, 0.4, "bounce.out");
      ff("lg_lf_", t + 0.98, "es", "ms"); ff("lg_lf_", t + 1.1, "eo", "mo"); mv("lg_lf_pu", { x: -18, y: 3 }, t + 1.1, 0.12);
    },
    one: function (t) { cam(t - 0.1, 0.55, 1.28, 60, 128); mv("lg_lf_pu", { x: -17, y: 8 }, t, 0.2); },
    dots: function (t) { dots("lg_rf_", t, true, 0.07); for (var i = 0; i < 6; i++) S("#lg_rsd" + i, { opacity: 0.62 }, t + 0.63 + i * 0.07); X("lg_ra", { r: 20 }, t + 0.1, 0.35, "sine.inOut"); X("lg_ra", { r: 14 }, t + 0.45, 0.14, "power2.out"); },
    sleep: function (t) { ff("lg_rf_", t, "es", "mo"); X("lg_ra", { r: 25 }, t, 0.42, "bounce.out"); X("lg_la", { r: -2 }, t + 0.12, 0.3, "back.out(2)"); mv("lg_rz", { scale: 1.2 }, t, 0.35, "back.out(2)"); ff("lg_lf_", t + 0.12, "ew", "mo"); shake(t + 0.14, 0.2, 5); },
    uncross: function (t) { cam(t - 0.12, 0.5, 1.22, 0, 178); pose(t, 0.42, false, "back.out(1.3)"); S("#lg_rz", { opacity: 0 }, t + 0.12); ff("lg_lf_", t + 0.3, "eo", "ms"); mv("lg_lf_pu", { x: 0, y: 0 }, t + 0.3); ff("lg_rf_", t + 0.36, "eh", "mf"); PF.punch(t + 0.34, 1.02); shake(t + 0.34, 0.22, 7); },
    wiggle: function (t) { var e = PF.seg("b3")[0] + 0.1; say("toes", t - 0.14); t += 0.24; wig("lg_lf_", t, e - t, 0.3, 26); wig("lg_rf_", t + 0.38, e - t + 0.3, 0.92, 11); ff("lg_lf_", t + 0.05, "eo", "mb"); },
    which: function (t) { hush("toes", t - 0.06); say("which", t - 0.06); tag(0, t + 0.08, true); tag(1, t + 0.24, true); mv("lg_lf_pu", { x: 15, y: 3 }, t + 0.1, 0.18); },
    slower: function (t) { ff("lg_rf_", t, "eh", "my"); X("lg_ra", { r: 7 }, t, 0.4, "sine.inOut"); PF.punch(t, 1.02); ff("lg_lf_", t + 0.05, "eo", "ms"); },
    keep: function (t) { hush("which", t - 0.05); say("toes", t - 0.05); ff("lg_rf_", t, "eh", "mf"); X("lg_ra", { r: 0 }, t, 0.25, "sine.inOut"); hopFoot("lg_la", t, 34, 0.34); hopFoot("lg_ra", t + 0.22, 22, 0.5); },
    left: function (t) { hush("toes", t - 0.12); mv("lg_tg0", { scale: 1.22 }, t, 0.16, "back.out(2)"); PF.F("#lg_tgb0", CREAM, GOLD, t, 0.08); ff("lg_lf_", t, "ew", "mb"); hopFoot("lg_la", t, 56, 0.4); cam(t - 0.08, 0.26, 1.24, 16, 184); mv("lg_tg0", { scale: 1 }, t + 0.42, 0.14); PF.F("#lg_tgb0", GOLD, CREAM, t + 0.42, 0.1); },
    right: function (t) { mv("lg_tg1", { scale: 1.22 }, t, 0.16, "back.out(2)"); PF.F("#lg_tgb1", CREAM, GOLD, t, 0.08); ff("lg_rf_", t, "eh", "my"); hopFoot("lg_ra", t + 0.04, 30, 0.6); cam(t - 0.08, 0.3, 1.24, -16, 184); ff("lg_lf_", t, "eo", "ms"); },
    slow: function (t) { tag(0, t, false); tag(1, t, false); cam(t - 0.12, 0.3, 2.0, -560, 560, "power3.inOut"); ff("lg_rf_", t, "es", "mo"); S("#lg_rz", { opacity: 1 }, t + 0.05); mv("lg_rz", { scale: 0.8 }, t + 0.05); X("lg_ra", { r: 9 }, t, 0.4, "sine.inOut"); },
    phone: function (t) {                                    // zaver: pohlad z mobilu na vlastne nohy (uz su zase vedla seba)
      S("#lg_ph2", { opacity: 1 }, t - 0.1); dots("lg_rf_", t - 0.1, false, 0); for (var i = 0; i < 6; i++) S("#lg_rsd" + i, { opacity: 0 }, t - 0.1); S("#lg_rz", { opacity: 0 }, t - 0.1); mv("lg_rz", { scale: 1 }, t - 0.1); X("lg_ra", { r: 0 }, t - 0.1, 0); ff("lg_rf_", t - 0.1, "eo", "ms"); ff("lg_lf_", t - 0.1, "eo", "ms");
      cam(t - 0.09, 0, 2.05, 0, -1540); hush("doc", t - 0.06); go(t - 0.06, "K", "iris", 540, 900); cam(t + 0.2, 0.3, 2.2, 0, -1660, "sine.inOut");
    },
    down: function (t) { cam(t - 0.16, 0.46, 1.1, 0, 24, "power3.inOut"); S("#lg_ph2", { opacity: 0 }, t + 0.1); wig("lg_lf_", t + 0.1, 0.7, 0.28, 18); wig("lg_rf_", t + 0.16, 0.7, 0.3, 18); mv("lg_lf_pu", { x: 0, y: 14 }, t, 0.15); },
    cross: function (t) { pose(t - 0.06, 0.42, true, "back.out(1.5)"); PF.punch(t + 0.28, 1.03); shake(t + 0.3, 0.24, 8); ff("lg_rf_", t + 0.24, "ew", "mo"); ff("lg_lf_", t + 0.24, "ew", "mo"); },
    loop: function (t) { ff("lg_lf_", t + 0.02, "eo", "ms"); mv("lg_lf_pu", { x: -13, y: 5 }, t + 0.02, 0.2); ff("lg_rf_", t + 0.06, "eh", "mf"); S("#lg_rz", { opacity: 1 }, t + 0.08); }
  };
  A.lgn = {
    leg: function (t) { go(t - 0.06, "N", "iris", 540, 820); },
    open: function (t) { t -= 0.1; var o = "540 446"; tl.fromTo("#lg_Nd", { scaleY: 1, svgOrigin: o }, { scaleY: 0, svgOrigin: o, duration: 0.16, ease: "power1.in", immediateRender: false }, t); S("#lg_Ndf", { opacity: 0 }, t + 0.16); S("#lg_Ndb", { opacity: 1 }, t + 0.16); tl.fromTo("#lg_Nd", { scaleY: 0, svgOrigin: o }, { scaleY: -0.21, svgOrigin: o, duration: 0.26, ease: "back.out(1.8)", immediateRender: false }, t + 0.16); PF.punch(t + 0.16, 1.03); },
    blood: function (t) { say("nob", t - 0.02); S("#lg_Nok", { opacity: 1 }, t + 0.06); mv("lg_Noki", { scale: 0.2 }, t + 0.06); mv("lg_Noki", { scale: 1 }, t + 0.061, 0.3, "back.out(2.4)"); tl.fromTo("#lg_Na", { scaleY: 1, svgOrigin: "540 560" }, { scaleY: 1.14, svgOrigin: "540 560", duration: 0.14, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, t); },
    squash: function (t) { hush("nob", t - 0.02); X("lg_Nk", { ty: 40 }, t - 0.24, 0.14, "sine.out"); X("lg_Nk", { ty: -168 }, t - 0.08, 0.13, "power3.in"); squeeze(1, t, 0.1, "power2.out"); PF.punch(t + 0.04, 1.06); shake(t + 0.04, 0.34, 15); S("#lg_Nfa", { opacity: 0 }, t - 0.1); S("#lg_Nfb", { opacity: 1 }, t - 0.1); S("#lg_Nb", { opacity: 1 }, t + 0.04); S("#lg_Nb", { opacity: 0 }, t + 0.42); S("#lg_Nrun", { opacity: 0 }, t + 0.06); for (var k = 0; k < 5; k++) S("#lg_Nst" + k, { opacity: 1 }, t + 0.08 + k * 0.09); O("#lg_Ngw", 0, 1, t + 0.1, 0.4); },
    nerve: function (t) { say("ner", t - 0.05); X("lg_Nz", { s: 1.32, ty: 34 }, t - 0.05, 0.36, "power2.out"); ptr(t + 0.08); },
    tiny: function (t) { hush("ner", t - 0.06); S("#lg_ar", { opacity: 0 }, t - 0.2); say("ves", t - 0.06); X("lg_Nz", { s: 1.66, ty: 16 }, t - 0.2, 0.42, "power3.inOut"); ptr(t + 0.1); tl.fromTo("#lg_Nv2", { strokeWidth: 10 }, { strokeWidth: 17, duration: 0.16, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, t + 0.1); },
    feed: function (t) { O("#lg_Nv4", 0, 1, t - 0.1, 0.25); X("lg_Nk", { ty: -186 }, t - 0.1, 0.12, "power3.in"); shake(t, 0.25, 9); X("lg_Nz", { s: 1.78, ty: 12 }, t, 0.6, "sine.inOut"); }
  };
  A.lgw = {
    bed: function (t) { hush("ves", t - 0.05); S("#lg_ar", { opacity: 0 }, t - 0.05); go(t - 0.08, "W", "iris", 540, 860); X("lg_Wf", { sy: 0.96 }, t + 0.1, 0.3, "sine.inOut"); dots("lg_wf_", t, true, 0.05); },
    quiet: function (t) { ff("lg_wf_", t - 0.05, "es", "mo"); X("lg_Wf", { r: 7, sy: 0.93 }, t - 0.05, 0.4, "bounce.out"); S("#lg_wz", { opacity: 1 }, t); mv("lg_wz", { scale: 0.4 }, t); mv("lg_wz", { scale: 1 }, t + 0.001, 0.4, "back.out(1.8)"); },
    pins: function (t) { S("#lg_wz", { opacity: 0 }, t); for (var i = 0; i < 14; i += 2) S("#lg_Wq" + i, { opacity: 1 }, t - 0.04 + i * 0.02); ff("lg_wf_", t + 0.04, "ew", "mf"); X("lg_Wf", { r: 0, sy: 1.04 }, t, 0.16, "back.out(2)"); S("#lg_Wbo", { opacity: 1 }, t + 0.1); shake(t + 0.05, 0.25, 8); },
    needles: function (t) { for (var i = 1; i < 14; i += 2) S("#lg_Wq" + i, { opacity: 1 }, t - 0.04 + i * 0.02); ff("lg_wf_", t, "ex", "mf"); shiver("#lg_wf_dw", { opacity: 1 }, { opacity: 0.35 }, t, 0.8, 0.08); X("lg_Wf", { r: -4 }, t, 0.1); X("lg_Wf", { r: 4 }, t + 0.1, 0.12); X("lg_Wf", { r: -3 }, t + 0.22, 0.12); X("lg_Wf", { r: 0 }, t + 0.34, 0.12); shake(t, 0.3, 9); },
    nope: function (t) { say("fas", t - 0.1); ff("lg_wf_", t - 0.05, "eo", "mf"); X("lg_Wf", { r: -9 }, t - 0.02, 0.13, "sine.inOut"); X("lg_Wf", { r: 9 }, t + 0.11, 0.18, "sine.inOut"); X("lg_Wf", { r: -7 }, t + 0.29, 0.18, "sine.inOut"); X("lg_Wf", { r: 0 }, t + 0.47, 0.16, "sine.inOut"); },
    strike: function (t) { tl.fromTo("#lg_strk", { strokeDashoffset: 780 }, { strokeDashoffset: 0, duration: 0.2, ease: "power2.in", immediateRender: false }, t - 0.02); shake(t + 0.18, 0.22, 9); dots("lg_wf_", t + 0.2, false, 0.05); },
    wake: function (t) {
      hush("fas", t - 0.06); say("wak", t - 0.04); mv("lg_Wday", { scale: 1 }, t - 0.12, 0.34, "power2.in"); S("#lg_Wst", { opacity: 0 }, t + 0.24); X("lg_Wsn", { ty: 0 }, t - 0.12, 0.5, "back.out(1.3)"); O("#lg_Wry", 0, 1, t + 0.1, 0.3); ff("lg_wf_", t, "eo", "mb"); for (var i = 0; i < 14; i++) { tl.fromTo("#lg_Wq" + i, { y: 0 }, { y: -620, duration: 0.36, ease: "power2.in", immediateRender: false }, t + 0.02 + (i % 5) * 0.03); S("#lg_Wq" + i, { opacity: 0 }, t + 0.54); }
      S("#lg_Wbo", { opacity: 0 }, t + 0.1); X("lg_Wf", { sy: 1.13, ty: -16 }, t, 0.3, "back.out(2)"); PF.punch(t + 0.1, 1.04); TOE.forEach(function (q, k) { var o = q[0] + " " + (q[1] + q[3]); tl.fromTo("#lg_wf_t" + k, { rotation: 0, y: 0, svgOrigin: o }, { rotation: (k - 1.7) * 11, y: -20, svgOrigin: o, duration: 0.28, ease: "back.out(2.2)", immediateRender: false }, t + 0.04); });
    },
    up: function (t) { ring("lg_Wc_", t - 0.05, 2); tl.fromTo("#lg_Wck", { rotation: -13, svgOrigin: "0 0" }, { rotation: 13, svgOrigin: "0 0", duration: 0.05, yoyo: true, repeat: 17, ease: "sine.inOut", immediateRender: false }, t - 0.05); X("lg_Wf", { ty: -46, sy: 1.06 }, t, 0.14, "power2.out"); X("lg_Wf", { ty: 0, sy: 1.08 }, t + 0.14, 0.3, "bounce.out"); }
  };
  A.lgt = {
    sit: function (t) { hush("wak", t - 0.02); go(t - 0.1, "T", "iris", 540, 900); dots("lg_tr_", t - 0.1, true, 0, 5); S("#lg_tz", { opacity: 1 }, t); B.t.look(0, 8, t, 0.2); },
    jump: function (t) { X("lg_Tb", { ty: 106 }, t - 0.16, 0.12, "sine.out"); front(false, t - 0.02); X("lg_Tb", { ty: -96 }, t - 0.04, 0.24, "back.out(1.6)"); legs("upL", "upR", t - 0.04, 0.22); B.t.arm("L", 150, t - 0.04, 0.24, "back.out(1.6)"); B.t.arm("R", -150, t - 0.04, 0.24, "back.out(1.6)"); B.t.mouth("mBig", t); B.t.look(0, 0, t, 0.1); X("lg_Tb", { ty: 0 }, t + 0.32, 0.18, "power2.in"); legs("standL", "standR", t + 0.32, 0.18, "power2.in"); PF.punch(t + 0.5, 1.03); shake(t + 0.5, 0.2, 7); },
    numb: function (t) { zoomFeet(t - 0.12, 0.34); wigF("lg_tl_", t, 1.4, 0.24, 9); B.t.mouth("mO", t); shiver("#lg_tr_b", { rotation: -3, svgOrigin: "0 30" }, { rotation: 3, svgOrigin: "0 30" }, t + 0.1, 0.9, 0.12); },
    floor: function (t) { S("#lg_Tho", { opacity: 1 }, t - 0.05); say("nof", t - 0.05); legs("standL", "jelA", t - 0.02, 0.16); legs("standL", "jelB", t + 0.16, 0.2, "sine.inOut"); legs("standL", "jelA", t + 0.38, 0.2, "sine.inOut"); },
    trip: function (t) {
      hush("nof", t - 0.12); X("lg_Tz", { s: 1, tx: 0, ty: TY }, t - 0.24, 0.26, "power3.inOut"); face(B.t, t - 0.2, "eyesN", "mO", 0, -14, 14, -8); B.t.arm("L", 120, t - 0.2, 0.2); B.t.arm("R", -125, t - 0.2, 0.2); legs("standL", "jelB", t - 0.02, 0.2); X("lg_Th", { r: 74, s: 0.83, tx: -512, ty: 26 }, t - 0.02, 0.3, "power2.in"); PF.punch(t + 0.28, 1.07); shake(t + 0.28, 0.4, 18); B.t.eyes("eyesSp", t + 0.28); B.t.mouth("mWob", t + 0.28); S("#lg_Tho", { opacity: 0 }, t + 0.1); S("#lg_tz", { opacity: 0 }, t); S("#lg_Tsr", { opacity: 1 }, t + 0.26);
      [[-262, -200], [-168, -326], [-14, -384], [138, -336], [208, -196]].forEach(function (q, k) { X("lg_Tsr" + k, { tx: 770 + q[0], ty: 1000 + q[1], s: 1, r: 150 }, t + 0.26, 0.42, "power3.out"); X("lg_Tsr" + k, { ty: 1000 + q[1] + 26, r: 200 }, t + 0.68, 0.5, "sine.inOut"); });
    },
    wig: function (t) {
      S("#lg_Tsr", { opacity: 0 }, t - 0.06); X("lg_Th", { r: 0, s: 1, tx: 0, ty: 0 }, t - 0.06, 0); front(true, t - 0.06); S("#lg_tz", { opacity: 1 }, t - 0.06); X("lg_Tb", { ty: 82 }, t - 0.06, 0); legs("sitL", "sitR", t - 0.06, 0.001); face(B.t, t - 0.06, "eyesN", "mSmile", 0, 0, 0, 0, 0.02); B.t.arm("L", 22, t - 0.06, 0.01); B.t.arm("R", -22, t - 0.06, 0.01); B.t.look(0, 14, t - 0.05, 0.02); X("lg_Tz", { s: 2.3, tx: 0, ty: -790 }, t - 0.06, 0); S("#lg_Tho", { opacity: 1 }, t - 0.06);
      wigF("lg_tl_", t, 1.5, 0.26, 12); wigF("lg_tr_", t + 0.12, 1.4, 0.42, 9);
    },
    feel: function (t) { say("fee", t - 0.05); for (var i = 0; i < 5; i++) S("#lg_tr_d" + (4 - i), { opacity: 0 }, t + 0.1 + i * 0.12); S("#lg_tz", { opacity: 0 }, t + 0.2); },
    solid: function (t) { S("#lg_Tho", { opacity: 0 }, t); S("#lg_Tok", { opacity: 1 }, t); tl.fromTo("#lg_Tok", { scale: 0.4, svgOrigin: "648 1364" }, { scale: 1, svgOrigin: "648 1364", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t); footEyes("lg_tr_", true, t); tl.fromTo("#lg_tr_b", { y: 0 }, { y: -16, duration: 0.11, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t); PF.punch(t + 0.05, 1.02); },
    stand: function (t) { hush("fee", t - 0.02); front(false, t + 0.04); X("lg_Tz", { s: 1, tx: 0, ty: TY }, t - 0.2, 0.34, "power3.inOut"); X("lg_Tb", { ty: 0 }, t - 0.05, 0.5, "power2.inOut"); legs("standL", "standR", t - 0.05, 0.5, "power2.inOut"); B.t.look(0, 0, t, 0.2); B.t.mouth("mBig", t + 0.3); B.t.arm("L", 128, t + 0.32, 0.3, "back.out(1.8)"); B.t.arm("R", -128, t + 0.32, 0.3, "back.out(1.8)"); O("#lg_Tok", 1, 0, t + 0.4, 0.3); }
  };
  A.lgd = {
    days: function (t) { go(t - 0.1, "D", "iris", 480, 470); flipDay(0, t + 0.42); },
    back: function (t) { flipDay(1, t - 0.08); X("lg_Df", { r: -6 }, t, 0.3, "sine.inOut"); },
    never: function (t) { X("lg_Dl", { s: 1, tx: 0 }, t - 0.3, 0.36, "power3.inOut"); S("#lg_Dcw", { opacity: 1 }, t - 0.1); tl.fromTo("#lg_Dcw", { scale: 0.3, svgOrigin: "775 1310" }, { scale: 1, svgOrigin: "775 1310", duration: 0.28, ease: "back.out(2)", immediateRender: false }, t - 0.1); ring("lg_Dc_", t + 0.05, 1.2); tl.fromTo("#lg_Dck", { rotation: -13, svgOrigin: "0 0" }, { rotation: 13, svgOrigin: "0 0", duration: 0.05, yoyo: true, repeat: 23, ease: "sine.inOut", immediateRender: false }, t + 0.05); X("lg_Df", { r: 5 }, t + 0.1, 0.4, "sine.inOut"); mv("lg_dz", { scale: 1.25 }, t, 0.3, "back.out(2)"); },
    doctor: function (t) { say("doc", t); S("#lg_Dcw", { opacity: 0 }, t + 0.16); X("lg_Dd", { tx: 0 }, t - 0.2, 0.45, "back.out(1.1)"); B.d.look(-14, 10, t, 0.2); ff("lg_df_", t + 0.3, "eh", "mf"); S("#lg_dz", { opacity: 0 }, t + 0.24); X("lg_Df", { r: 0 }, t + 0.24, 0.2); B.d.arm("L", 82, t + 0.35, 0.3, "back.out(1.6)"); B.d.blink(t + 0.95); }
  };
  function flipDay(i, t) { tl.fromTo("#lg_Dp" + i, { scaleY: 1, svgOrigin: "310 342" }, { scaleY: 0, svgOrigin: "310 342", duration: 0.22, ease: "power2.in", immediateRender: false }, t); S("#lg_Dp" + i, { opacity: 0 }, t + 0.22); tl.fromTo("#lg_Dp" + (i + 1), { rotation: -3, svgOrigin: "310 342" }, { rotation: 0, svgOrigin: "310 342", duration: 0.3, ease: "back.out(3)", immediateRender: false }, t + 0.18); }

  M.lgk = function (t, mode, t1, o) { build(); if (A.lgk[mode]) A.lgk[mode](t, t1 || t + 2, o || {}); return null; };
  M.lgn = function (t, mode, t1, o) { build(); if (A.lgn[mode]) A.lgn[mode](t, t1 || t + 2, o || {}); return null; };
  M.lgw = function (t, mode, t1, o) { build(); if (A.lgw[mode]) A.lgw[mode](t, t1 || t + 2, o || {}); return null; };
  M.lgt = function (t, mode, t1, o) { build(); if (A.lgt[mode]) A.lgt[mode](t, t1 || t + 2, o || {}); return null; };
  M.lgd = function (t, mode, t1, o) { build(); if (A.lgd[mode]) A.lgd[mode](t, t1 || t + 2, o || {}); return null; };
})();
