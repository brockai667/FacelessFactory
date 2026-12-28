// pack_paralysis.js - momenty pre ep04 "You Wake Up And Can't Move".
// Sceny: K izba ocami leziaceho (muz vo dverach, zrkadlo, budik, stolicka), E tvar na vankusi + prepinace, S mozog a paka MUSCLES, F obria ruka pod paskou, M rano.
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, X = PF.X, P = PF.P, O = PF.O, S = PF.S, shake = H.shake;
  var INK = "#2b2320", CREAM = "#fbf5ea", CRD = "#d9c39a", RD = "#e0403f", RDD = "#a92433", RDL = "#f2675c", YEL = "#ffd968", YELL = "#ffe9a6", GRN = "#2fae6b", GRND = "#1d7a4a";
  var MINT = "#63bfa6", MINL = "#70cbb2", PINE = "#1f7f78", PIND = "#155c59", WOOD = "#d98a4b", WODD = "#a45d2a", SK = "#f1c9a5", SKD = "#c98a5e", SKL = "#fce6d4", BLU = "#3f86d6", BLD = "#2a5f9e", NAVY = "#2a1f47";
  var HERO = { look: "clothed", outfit: "pajamas", hairStyle: "curly", skin: SK, skinDark: SKD, blush: "#f0907f", hair: "#c9542a", suit: BLU, suitDark: BLD, stripe: "#ffffff", slipper: RD, armL: 18, armR: -18 };
  var TOT = PF.VO.total || 30, B = null, Z = 10;
  // ---------- pomocky
  function f1(v) { return (+v).toFixed(1); }
  function pa(d, f, s, sw, ex) { return '<path d="' + d + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (ex ? " " + ex : "") + "/>"; }
  function ln(d, s, sw, ex) { return pa(d, "none", s, sw, ex); }
  function sh(d, dy, o, dx) { return '<path d="' + d + '" fill="#1c1030" opacity="' + (o || 0.26) + '" transform="translate(' + (dx || 0) + " " + (dy || 10) + ')"/>'; }
  function cut(d, f, s, sw, dy) { return sh(d, dy || 10) + pa(d, f, s, sw); }
  function ci(x, y, r, f, s, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '"' : "") + "/>"; }
  function el(x, y, rx, ry, f, s, sw, ex) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 5) + '"' : "") + (ex ? " " + ex : "") + "/>"; }
  function re(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : "") + "/>"; }
  function rr(x, y, w, h, q) { q = Math.min(q, w / 2, h / 2); return "M" + (x + q) + " " + y + " h" + (w - 2 * q) + " q" + q + " 0 " + q + " " + q + " v" + (h - 2 * q) + " q0 " + q + " " + (-q) + " " + q + " h" + (2 * q - w) + " q" + (-q) + " 0 " + (-q) + " " + (-q) + " v" + (2 * q - h) + " q0 " + (-q) + " " + q + " " + (-q) + " Z"; }
  function tx(x, y, s, f, t, ex) { return '<text data-layout-allow-overlap data-layout-allow-overflow x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + s + "px;text-anchor:middle;fill:" + f + ";" + (ex || "") + '">' + t + "</text>"; }
  function g(id, inner, op) { return '<g id="' + id + '"' + (op === undefined ? "" : ' opacity="' + op + '"') + ">" + inner + "</g>"; }
  function at(x, y, r, k, inner) { return '<g transform="translate(' + x + " " + y + ") rotate(" + (r || 0) + ") scale(" + (k || 1) + ')">' + inner + "</g>"; }
  function mir(inner) { return '<g transform="translate(1080 0) scale(-1 1)">' + inner + "</g>"; }
  function loopTo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); tl.fromTo(sel, a, Object.assign({}, b, { duration: p, ease: b.ease || "none", repeat: n - 1, immediateRender: false }), 0); }
  function yoyo(sel, a, b, per) { if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT / p)); tl.fromTo(sel, a, Object.assign({}, b, { duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), 0); }
  function pop(sel, t, org, s0, r) { tl.fromTo(sel, { scale: s0 || 0.3, rotation: r || 0, svgOrigin: org }, { svgOrigin: org, scale: 1, rotation: 0, duration: 0.32, ease: "back.out(2.2)", immediateRender: false }, t); }
  function trem(sel, t, d, a) { a = a || 4; tl.fromTo(sel, { x: -a }, { x: a, duration: 0.045, ease: "none", yoyo: true, repeat: Math.max(1, Math.round(d / 0.045)) | 1, immediateRender: false }, t); S(sel, { x: 0 }, t + d + 0.1); }
  function wob(cx, cy, rx, ry, n, amp, seed) { var r = PF.rnd(seed), d = "", i, p = []; for (i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, k = 1 + amp * (r() - 0.5) * 2; p.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]); }
    for (i = 0; i <= n; i++) { var q = p[i % n], q1 = p[(i + 1) % n], m = [(q[0] + q1[0]) / 2, (q[1] + q1[1]) / 2]; d += i ? " Q" + f1(q[0]) + " " + f1(q[1]) + " " + f1(m[0]) + " " + f1(m[1]) : "M" + f1(m[0]) + " " + f1(m[1]); } return d + " Z"; }
  function star(x, y, k, c) { return '<path transform="translate(' + f1(x) + " " + f1(y) + ") scale(" + f1(k) + ')" d="M0 -30 L8 -9 L30 -8 L13 6 L19 28 L0 15 L-19 28 L-13 6 L-30 -8 L-8 -9 Z" fill="' + c + '"/>'; }
  function burst(cx, cy, R, r, n) { var d = ""; for (var i = 0; i < 2 * n; i++) { var a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r : R; d += (i ? " L" : "M") + f1(cx + q * Math.cos(a)) + " " + f1(cy + q * 0.86 * Math.sin(a)); } return d + " Z"; }
  function rays(cx, cy, c, n, R) { var d = ""; R = R || 2200; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, b = a + Math.PI / n; d += "M" + cx + " " + cy + " L" + f1(cx + R * Math.cos(a)) + " " + f1(cy + R * Math.sin(a)) + " L" + f1(cx + R * Math.cos(b)) + " " + f1(cy + R * Math.sin(b)) + " Z "; } return pa(d, c); }
  function uni(ds, f, s, w, dy) { var a = "", b = "", c = ""; ds.forEach(function (d) { if (dy) c += sh(d, dy, 0.3); a += pa(d, s, s, 2 * w); b += pa(d, f); }); return c + a + b; }   // viac tvarov s jednou spolocnou hranou
  function cap(x, y, len, w, r) {                          // kapsula (prst) od (x,y) smerom r stupnov od zvislice
    var a = r * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), nx = -uy, ny = ux, h = w / 2, x2 = x + ux * (len - h), y2 = y + uy * (len - h);
    return "M" + f1(x - nx * h) + " " + f1(y - ny * h) + " L" + f1(x2 - nx * h) + " " + f1(y2 - ny * h) + " A" + h + " " + h + " 0 0 1 " + f1(x2 + nx * h) + " " + f1(y2 + ny * h) + " L" + f1(x + nx * h) + " " + f1(y + ny * h) + " Z";
  }
  function capc(x, y, r) { return "M" + (x - r) + " " + y + " a" + r + " " + r + " 0 1 1 " + 2 * r + " 0 a" + r + " " + r + " 0 1 1 " + (-2 * r) + " 0 Z"; }
  function nail(x, y, len, w, r, n) { var a = r * Math.PI / 180, q = len - n * 1.2; return pa(cap(x + Math.sin(a) * q, y - Math.cos(a) * q, n, w * 0.58, r), SKL, "#e3ab8a", 4); }
  function svgScene(id, inner) {
    var d = document.createElement("div"); d.className = "ms"; d.id = "pz_" + id; d.style.cssText = "position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 960px;opacity:" + (id === "K" ? 1 : 0);
    d.innerHTML = '<svg viewBox="0 0 1080 1920" style="overflow:visible">' + inner + "</svg>"; document.getElementById("camRot").appendChild(d);
  }
  function mk(id, slot, o) { var h = PF.charBiped(Object.assign({ id: id }, HERO, o || {})); document.getElementById(slot).appendChild(document.getElementById(id + "_float")); S("#" + id + "_shadow", { opacity: 0 }, 0); return h; }
  function face(h, t, eyes, mouth, lids, bl, br, by, d) { h.eyes(eyes, t); h.mouth(mouth, t); h.lids(lids, t, d || 0.12); h.brows(bl || 0, br || 0, by || 0, t, d || 0.15); }
  var cur = "K";
  function go(t, id, how, cx, cy) {                        // prechod sceny: iris | cut | up
    var a = "#pz_" + cur, b = "#pz_" + id, d = how === "cut" ? 0 : how === "up" ? 0.3 : 0.26; Z++; if (id === cur) return; cur = id;
    S(b, { zIndex: Z, opacity: 1, clipPath: "none", x: 0, y: 0, rotation: 0 }, t);
    if (how === "iris") tl.fromTo(b, { clipPath: "circle(0px at " + cx + "px " + cy + "px)" }, { clipPath: "circle(1500px at " + cx + "px " + cy + "px)", duration: d, ease: "power2.in", immediateRender: false }, t);
    if (how === "up") tl.fromTo(b, { y: 2050, rotation: 5 }, { y: 0, rotation: 0, duration: d, ease: "power3.out", immediateRender: false }, t);
    S(a, { opacity: 0 }, t + d + 0.02); if (d) S(b, { clipPath: "none" }, t + d + 0.02);
  }

  // =====================================================================  spolocne rekvizity
  function tape(id, x, y, len, w, rot) {                   // zlto-cierna paska so zubatymi koncami
    var a = -len / 2, b = len / 2, h = w / 2, k, n = 5, d = "M" + f1(a) + " " + f1(-h), z = "";
    for (k = 0; k <= n; k++) d += " L" + f1(b + (k % 2 ? 0 : 15)) + " " + f1(-h + k * w / n);
    for (k = n; k > 0; k--) d += " L" + f1(a - (k % 2 ? 15 : 0)) + " " + f1(-h + k * w / n);
    for (k = a + 14; k < b - w * 0.5 - 40; k += w * 1.02) z += "M" + f1(k + w * 0.5) + " " + f1(-h + 2) + " h" + f1(w * 0.46) + " l" + f1(-w * 0.5) + " " + f1(w - 4) + " h" + f1(-w * 0.46) + " Z ";
    return '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ')">' + g(id, sh(d + " Z", 10, 0.34) + pa(d + " Z", "#ffcf33", "#c98f1f", 6) + pa(z, INK) + ln("M" + f1(a + 12) + " " + f1(-h + 9) + " H" + f1(b - 12), "#fff3b0", 4, 'opacity="0.7"')) + "</g>";
  }
  function man(id) {                                       // pan z papiera: (0,0) = stred chodidiel, vyska ~675, biela hrana ako vystrizok
    var C = NAVY, L = "#54428a", E = CREAM, W = 9;
    var ar = ["M-70 -424 Q-126 -414 -144 -340 L-184 -178 Q-188 -158 -166 -154 L-134 -150 Q-118 -152 -113 -170 L-78 -300 Z", "M-182 -172 L-122 -164 L-128 -116 Q-152 -102 -178 -118 Z", "M-180 -124 Q-190 -76 -184 -34 Q-176 -24 -170 -36 Q-164 -80 -162 -120 Z", "M-164 -120 Q-168 -66 -160 -18 Q-152 -8 -146 -20 Q-142 -70 -144 -118 Z", "M-146 -118 Q-146 -70 -136 -30 Q-128 -22 -124 -34 Q-122 -80 -126 -120 Z", "M-132 -158 Q-102 -140 -98 -98 Q-104 -86 -112 -98 Q-120 -122 -136 -130 Z"];
    var arm = function (n, m) { return '<g transform="scale(' + m + ' 1)">' + g(id + n, uni(ar, C, E, W) + ln("M-140 -320 L-172 -196", L, 6) + ln("M-184 -176 L-118 -166", L, 6)) + "</g>"; };
    var legs = ["M-90 -120 H-12 V-10 H-96 Z", "M-12 -24 H-74 Q-132 -22 -128 4 H-12 Z", "M90 -120 H12 V-10 H96 Z", "M12 -24 H74 Q132 -22 128 4 H12 Z"];
    var coat = "M-92 -426 Q-50 -452 0 -452 Q50 -452 92 -426 Q118 -408 124 -360 L164 -92 Q80 -64 0 -72 Q-80 -64 -164 -92 L-124 -360 Q-118 -408 -92 -426 Z";
    var hd = ["M-28 -480 H28 V-430 H-28 Z", "M-60 -548 Q-64 -452 -30 -430 Q0 -414 30 -430 Q64 -452 60 -548 Z", "M-140 -550 Q-132 -578 0 -580 Q132 -578 140 -550 Q120 -530 0 -528 Q-120 -530 -140 -550 Z", "M-82 -562 L-74 -650 Q-66 -678 -34 -668 Q0 -652 34 -668 Q66 -678 74 -650 L82 -562 Z"];
    var eye = function (x) { return el(x, -500, 24, 28, "#fff3b0", null, 0, 'opacity="0.22"') + el(x, -500, 12, 16, "#fff3b0"); };
    return g(id, uni(legs, C, E, W) + arm("_aL", 1) + arm("_aR", -1) + g(id + "_h", uni(hd, C, E, W) + pa("M-80 -592 L80 -592 L82 -562 H-82 Z", RD) + ln("M-60 -640 Q-56 -606 -60 -598", L, 6) + g(id + "_e", eye(-25) + eye(25)) + g(id + "_mo", ln("M-26 -481 Q0 -461 26 -481", "#fff3b0", 7), 0)) +
      uni([coat], C, E, W) + ln("M-46 -450 L-8 -330 L0 -84 M46 -450 L8 -330", L, 7) + ln("M-46 -450 L-70 -396 L-30 -372 M46 -450 L70 -396 L30 -372", L, 7) + ci(24, -280, 8, L) + ci(24, -220, 8, L) + ci(24, -160, 8, L) + ln("M-104 -210 L-62 -204 M104 -210 L62 -204", L, 7));
  }
  function pMan(id) { P(id, 0, 0); P(id + "_h", 0, -440); P(id + "_aL", -96, -396); P(id + "_aR", -96, -396); }
  function arms(id, l, r, t, d, e) { X(id + "_aL", { r: l }, t, d || 0, e); X(id + "_aR", { r: r }, t, d || 0, e); }
  var BRN = "M440 718 C 424 690 440 652 476 648 C 488 628 520 624 540 636 C 560 622 596 626 606 646 C 640 648 656 680 644 706 C 660 730 640 760 612 758 C 596 776 560 778 540 766 C 520 778 486 776 470 760 C 444 762 428 740 440 718 Z";
  function brain(id, k, cap0) {                            // mozog-postavicka, stred (0,0), sirka 232*k
    var e = function (x) { return ci(x, 712, 19, "#fff", INK, 4.5); }, u = function (x) { return ci(x, 714, 9, INK) + ci(x + 3, 710, 3, "#fff"); };
    var c = cap0 ? sh("M464 652 Q500 566 604 574 Q652 580 668 640 Q640 616 616 648 Q540 616 464 652 Z", 6, 0.3) + pa("M464 652 Q500 566 604 574 Q652 580 668 640 Q640 616 616 648 Q540 616 464 652 Z", "#8fe0c8", PINE, 6) + ln("M508 604 Q528 616 534 634 M560 578 Q584 598 590 636", CREAM, 13) + pa("M456 660 Q540 620 624 654 L620 634 Q540 602 460 638 Z", CREAM, "#bfe3d6", 5) + ci(662, 656, 15, CREAM, "#bfe3d6", 5) : "";
    return g(id, '<g transform="scale(' + k + ') translate(-540 -703)">' + sh(BRN, 8, 0.3) + pa(BRN, "#f78fab", "#b8506e", 6) + ln("M466 690 q20 -24 44 -6 q18 14 40 -6 M540 642 q-6 22 6 34 M598 668 q16 10 22 28 M470 740 q16 -14 30 0 M588 746 q14 -14 30 -4", "#d9647f", 6) + ln("M462 672 q8 -14 24 -14", "#ffd3de", 7) +
      g(id + "_ey", e(508) + e(572)) + g(id + "_pu", u(508) + u(572)) + g(id + "_ms", ln("M520 744 q20 16 40 0", INK, 6)) + g(id + "_mg", pa(rr(516, 738, 48, 20, 8), "#fff", INK, 5) + ln("M532 740 V756 M548 740 V756", INK, 3), 0) + g(id + "_br", ln("M490 688 L524 696 M590 688 L556 696", INK, 6), 0) + c + "</g>");
  }
  function hand(big) {                                     // lava ruka chrbtom hore, zapastie (0,0), prsty nahor ~ -320
    var F = [[-62, -120, 140, 46, -15], [-26, -140, 172, 50, -5], [22, -142, 186, 52, 2], [64, -128, 166, 50, 11], [60, -40, 140, 54, 46]];
    return uni(F.map(function (q) { return cap(q[0], q[1], q[2], q[3], q[4]); }).concat("M-74 34 C-92 -40 -98 -100 -88 -146 Q-60 -172 -8 -174 Q52 -174 86 -140 C98 -96 92 -36 74 34 Z"), SK, SKD, 7, 10) + F.map(function (q) { return nail(q[0], q[1], q[2], q[3], q[4], 30); }).join("") +
      ln("M-84 -128 q14 -16 30 -4 M-40 -146 q16 -14 32 -2 M10 -148 q16 -14 32 0 M56 -130 q14 -14 28 2", SKD, 5) + ln("M-44 -152 L-52 -190 M0 -156 L-3 -196 M46 -150 L52 -188", SKD, 6);
  }

  function poster() { return '<g transform="rotate(-3 1235 400)">' + cut(rr(1140, 270, 200, 250, 8), "#ffe9a6", "#d3a93c", 7) + ci(1240, 380, 64, RD) + pa("M1240 306 Q1276 350 1268 430 H1212 Q1204 350 1240 306 Z", CREAM, INK, 6) + ci(1240, 372, 15, "#8fd3ee", INK, 5) + pa("M1212 400 L1190 446 L1214 434 Z M1268 400 L1290 446 L1266 434 Z", RD, INK, 5) + pa("M1224 434 Q1240 492 1256 434 Z", "#ff9a3c", INK, 5) + "</g>"; }
  // =====================================================================  K: izba ocami leziaceho
  var CV = "M-1000 1370 Q-300 1250 130 1212 Q260 1200 340 1146 Q440 1074 522 1134 Q540 1148 558 1134 Q640 1074 740 1146 Q820 1200 950 1212 Q1380 1250 2080 1370";
  var MO = "M826 585 C826 480 872 446 940 436 C1002 428 1042 468 1042 548 V956 C1042 1030 1002 1064 940 1052 C872 1040 826 1006 826 905 Z", MI = "M852 594 C852 506 890 474 940 465 C988 457 1016 490 1016 562 V942 C1016 1004 988 1032 940 1023 C890 1014 852 982 852 896 Z";
  function buildK() {
    var s = "", i, j, f = "";
    // stena s vzorom, strop, lista, podlaha
    s += re(-1100, -1000, 3300, 2100, MINT); for (i = 0; i < 28; i++) s += re(-1100 + i * 120, -170, 60, 1230, MINL);
    for (j = 0; j < 6; j++) for (i = 0; i < 14; i++) s += '<path transform="translate(' + (-1010 + i * 240 + (j % 2) * 120) + " " + (-60 + j * 190) + ')" d="M4 -20 A20 20 0 1 0 20 10 A16 16 0 1 1 4 -20 Z" fill="#8bdcc4"/>';
    s += re(-1100, -1000, 3300, 830, "#3f9a86") + re(-1100, -196, 3300, 38, "#dff5ea") + re(-1100, -158, 3300, 14, "#2f8573", 0.45);
    s += re(-1100, 1060, 3300, 1900, "#2f6f74"); for (i = 0; i < 6; i++) s += ln("M-1100 " + (1086 + i * 34) + " H2200", "#275f64", 5); s += re(-1100, 1000, 3300, 60, "#dff5ea") + ln("M-1100 1016 H2200", "#a5d6c2", 6);
    // okno s mesiacom
    s += cut(rr(-6, 388, 262, 420, 16), CREAM, CRD, 8) + '<clipPath id="pz_wi"><path d="' + rr(18, 412, 214, 372, 6) + '"/></clipPath><g clip-path="url(#pz_wi)">' + re(10, 400, 240, 400, "#2b3a86") + pa("M10 640 Q80 590 140 630 T260 610 V800 H10 Z", "#3b4f9c") + ci(150, 512, 92, "#fff6cf").replace("/>", ' opacity="0.16"/>') + ci(150, 512, 62, "#fff6cf", "#ffe08a", 6) + ci(132, 496, 11, "#f1dfa4") + ci(168, 532, 15, "#f1dfa4") + ci(172, 488, 7, "#f1dfa4") +
      star(50, 460, 0.5, "#ffe9a6") + star(210, 600, 0.42, "#ffe9a6") + star(66, 580, 0.36, "#ffe9a6") + pa("M10 720 Q60 670 120 706 T250 690 V800 H10 Z", "#1b2559") + ln("M40 800 Q54 700 40 640 M44 700 Q90 668 104 620 M46 730 Q10 690 14 650 M78 676 Q104 672 122 656", "#141b44", 13) + "</g>" + ln("M125 412 V784 M18 604 H232", CREAM, 14) + cut(rr(-28, 794, 306, 30, 8), CREAM, CRD, 6);
    s += ln("M-160 364 H292", WODD, 15) + ci(296, 364, 15, WOOD, WODD, 6) + cut("M-150 370 H20 Q24 560 -40 850 H-150 Z", PINE, PIND, 7) + ln("M-100 384 Q-96 600 -120 840 M-50 384 Q-42 600 -80 844", PIND, 7) + cut("M232 370 H290 Q306 600 290 838 H240 Q214 600 232 370 Z", PINE, PIND, 7) + ln("M262 384 Q256 600 264 828", PIND, 6);
    s += pa("M352 1066 H728 L900 1230 H180 Z", "#ffe28a", null, 0, 'opacity="0.55"');
    // nocny stolik + budik + pohar
    s += cut(rr(-40, 986, 306, 330, 14), WOOD, WODD, 8) + pa(rr(-62, 972, 350, 34, 12), "#eda463", WODD, 7) + pa(rr(-10, 1032, 246, 96, 12), "#c97a3c", WODD, 6) + ci(113, 1080, 14, YEL, WODD, 5);
    s += '<g transform="translate(222 964)">' + pa("M-28 -78 H28 L22 4 H-22 Z", "#dff3f7", "#9cc5cf", 6) + pa("M-25 -44 H25 L21 0 H-21 Z", "#8fd3ee") + ln("M-14 -66 L-12 -12", "#ffffff", 6) + "</g>";
    s += el(108, 972, 84, 10, "#1c1030", null, 0, 'opacity="0.3"') + ln("M62 944 L44 966 M154 944 L172 966", RDD, 17) + g("pz_ckb", '<g transform="rotate(-34 108 880)">' + pa("M72 790 a36 36 0 0 1 72 0 Z", YEL, "#c98f1f", 7) + "</g>" + '<g transform="rotate(34 108 880)">' + pa("M72 790 a36 36 0 0 1 72 0 Z", YEL, "#c98f1f", 7) + "</g>" + ln("M108 800 V768", RDD, 11) + ci(108, 764, 13, YEL, "#c98f1f", 6)) + ci(108, 890, 84, "#1c1030").replace("/>", ' opacity="0.3"/>') + ci(108, 880, 84, RD, RDD, 9) + ln("M50 846 Q64 818 92 808", RDL, 9) + ci(108, 880, 63, CREAM, "#e6d6b8", 5);
    for (i = 0; i < 5; i++) { var a0 = (42 + i * 6) * Math.PI / 180, a1 = (48.6 + i * 6) * Math.PI / 180; s += '<path id="pz_ck' + i + '" opacity="0" d="M108 880 L' + f1(108 + 59 * Math.sin(a0)) + " " + f1(880 - 59 * Math.cos(a0)) + " A59 59 0 0 1 " + f1(108 + 59 * Math.sin(a1)) + " " + f1(880 - 59 * Math.cos(a1)) + ' Z" fill="' + GRN + '"/>'; }
    for (i = 0; i < 12; i++) { var q0 = i * Math.PI / 6; s += ln("M" + f1(108 + 54 * Math.sin(q0)) + " " + f1(880 - 54 * Math.cos(q0)) + " L" + f1(108 + (i % 3 ? 50 : 44) * Math.sin(q0)) + " " + f1(880 - (i % 3 ? 50 : 44) * Math.cos(q0)), INK, i % 3 ? 4 : 7); }
    s += ln("M108 880 L143 884", INK, 11) + g("pz_ckm", ln("M108 880 L" + f1(108 + 50 * Math.sin(0.733)) + " " + f1(880 - 50 * Math.cos(0.733)), INK, 8)) + ci(108, 880, 9, RD, INK, 4);
    // dvere: ram, svetla chodba, kridlo
    s += cut(rr(312, 386, 456, 690, 14), CREAM, CRD, 9) + '<clipPath id="pz_do"><path d="M352 426 H728 V1066 H352 Z"/></clipPath><g clip-path="url(#pz_do)">' + re(340, 410, 400, 670, "#ffcf52") + pa("M340 410 H740 L640 520 H440 Z", "#ffe08a") + pa("M340 1080 H740 L640 960 H440 Z", "#e3a43a") + pa("M740 410 V1080 L640 960 V520 Z", "#f5bf45") + re(440, 520, 200, 440, "#ffeaa8") + '<circle cx="540" cy="620" r="330" fill="url(#pz_gl)"/>' + ln("M540 410 V470", INK, 6) + pa("M500 500 Q540 450 580 500 Z", RD, RDD, 6) + el(540, 504, 30, 12, "#fffdf0") + "</g>";
    s += '<defs><radialGradient id="pz_gl"><stop offset="0" stop-color="#fffbe0" stop-opacity=".95"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient><pattern id="pz_slp" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><rect width="56" height="56" fill="' + BLU + '"/><rect width="22" height="56" fill="#dcebfb"/></pattern></defs>';
    s += cut("M352 426 L262 392 V1106 L352 1066 Z", "#2a938b", PIND, 9) + ln("M286 440 L330 456 V700 L286 702 Z M286 760 L330 756 V1010 L286 1034 Z", PIND, 7) + ci(332, 734, 12, YEL, "#c98f1f", 5);
    // zrkadlo: vidno v nom dvere - ale prazdne
    s += ln("M846 960 L814 1076 M1020 1000 L1056 1122", "#c5831a", 21) + sh(MO, 14, 0.3, 8) + '<g transform="translate(-15 5)">' + pa(MO, "#c5831a", "#a5690f", 10) + "</g>" + pa(MO, "#f2b134", "#c5831a", 10) + '<clipPath id="pz_mi"><path d="' + MI + '"/></clipPath><g clip-path="url(#pz_mi)">' + re(840, 440, 200, 600, "#9be3cf"); for (i = 0; i < 4; i++) s += re(846 + i * 48, 440, 24, 520, "#a9ecd9"); s += re(840, 964, 200, 100, "#3b8388") + re(840, 940, 200, 26, "#e9faf2");
    s += pa(rr(872, 566, 128, 400, 6), CREAM, CRD, 6) + re(886, 582, 100, 384, "#ffcf52") + pa("M886 966 H986 L960 930 H912 Z", "#e3a43a") + re(912, 640, 48, 290, "#ffeaa8") + pa("M886 582 H986 L960 640 H912 Z", "#ffe08a") + pa("M1000 566 L1018 552 V990 L1000 966 Z", "#2a938b", PIND, 5) + pa("M886 966 H986 L1010 1030 H860 Z", "#ffe28a", null, 0, 'opacity="0.6"') + pa("M850 640 L960 440 H1000 L850 720 Z M850 760 L1018 470 V500 L850 800 Z", "#ffffff", null, 0, 'opacity="0.28"') + "</g>" + ln("M1028 552 V950", "#ffe08a", 6, 'opacity="0.9"') + ln(MI, "#c5831a", 6);
    var gd = "M-12 4 H-110 Q-128 -20 -92 -26 V-86 L-164 -92 L-124 -360 Q-118 -412 -60 -436 Q-34 -446 -34 -462 Q-58 -490 -60 -532 Q-128 -532 -140 -552 Q-130 -572 -82 -576 L-74 -650 Q-66 -678 -34 -668 Q0 -652 34 -668 Q66 -678 74 -650 L82 -576 Q130 -572 140 -552 Q128 -532 60 -532 Q58 -490 34 -462 Q34 -446 60 -436 Q118 -412 124 -360 L164 -92 L92 -86 V-26 Q128 -20 110 4 H12 V-80 H-12 Z";
    s += g("pz_gho", '<g transform="translate(934 962) scale(.4 .54)">' + pa(gd, "#ffffff", null, 0, 'opacity="0.42"') + ln(gd, RD, 17, 'stroke-dasharray="30 21"') + "</g>", 0);
    // stolicka s hodenou mikinou (vyzera ako clovek)
    var pl = "#8a5bb5", pd = "#5f3a86", pq = "#a77fd0";
    s += el(1240, 1112, 170, 22, "#1c1030", null, 0, 'opacity="0.3"') + ln("M1130 640 V1110 M1356 640 V1110", WODD, 36) + ln("M1130 640 V1110 M1356 640 V1110", WOOD, 22) + ci(1130, 622, 25, "#eda463", WODD, 8) + ci(1356, 622, 25, "#eda463", WODD, 8) + ln("M1130 1034 H1356", WODD, 28) + ln("M1130 1034 H1356", WOOD, 14) + cut(rr(1084, 918, 318, 50, 18), "#eda463", WODD, 8);
    s += cut("M1180 648 Q1190 566 1244 562 Q1300 566 1310 648 Q1384 676 1392 760 L1412 950 Q1398 982 1360 974 L1346 860 L1340 930 H1150 L1144 860 L1130 974 Q1092 982 1078 950 L1098 760 Q1106 676 1180 648 Z", pl, pd, 9) + pa("M1200 652 Q1202 592 1244 588 Q1288 592 1290 652 Q1280 706 1245 708 Q1210 706 1200 652 Z", "#2c1a48", pd, 7) + ln("M1226 716 V790 M1264 716 V790", CREAM, 8) + ci(1226, 796, 8, CREAM) + ci(1264, 796, 8, CREAM) + pa("M1186 830 H1304 L1318 906 H1172 Z", pq, pd, 6) + ln("M1144 860 L1136 770 M1346 860 L1354 770", pd, 7) + ln("M1092 940 Q1108 950 1126 944 M1364 944 Q1382 950 1398 940", pq, 9);
    s += cut("M1140 928 H1350 L1362 1040 Q1330 1052 1306 1040 L1290 966 H1200 L1186 1040 Q1160 1052 1130 1040 Z", "#4a74c4", "#2f4f94", 7) + ln("M1150 1026 h36 M1308 1026 h40", "#8fb0ea", 8);
    // plagat nad stolickou
    s += poster();
    // muz vo dverach
    s += g("pz_mw", '<g transform="translate(540 1074) scale(.97)">' + man("pz_m") + "</g>") + g("pz_du", [[380, 1120, 34], [440, 1150, 26], [660, 1150, 28], [716, 1118, 36], [540, 1160, 24]].map(function (q) { return ci(q[0], q[1], q[2], "#dff5ea"); }).join(""), 0);
    // cislovky, kruh
    var tag = function (id, x, y, n) { return at(x, y, 0, 1, g(id, '<g id="' + id + 'i">' + ci(0, 9, 62, "#1c1030").replace("/>", ' opacity="0.3"/>') + ci(0, 0, 60, RD, CREAM, 10) + tx(0, 32, 92, CREAM, n) + "</g>", 0)); };
    s += '<path id="pz_ring" d="' + wob(540, 736, 262, 392, 18, 0.03, 5) + '" fill="none" stroke="' + RD + '" stroke-width="24" stroke-linecap="round" opacity="0"/>';
    // mozog s nitkami nad dverami
    var st0 = '<line class="pz_n0" x1="352" y1="330" x2="392" y2="930"/><line class="pz_n1" x1="728" y1="330" x2="688" y2="930"/><line class="pz_n2" x1="540" y1="330" x2="540" y2="424"/>';
    s += g("pz_Kb", '<g stroke="#5a3a78" stroke-width="13" stroke-linecap="round">' + st0 + '</g><g stroke="' + CREAM + '" stroke-width="6" stroke-linecap="round">' + st0 + "</g>" + g("pz_Kbb", cut(rr(330, 308, 420, 40, 14), WOOD, WODD, 8) + cut(rr(518, 262, 44, 128, 14), "#eda463", WODD, 8) + ln("M356 170 Q300 230 372 316 M724 170 Q780 230 708 316", "#b8506e", 34) + ln("M356 170 Q300 230 372 316 M724 170 Q780 230 708 316", "#f78fab", 22) + '<g transform="translate(540 112)">' + brain("pz_kb", 2.15) + "</g>" + [[374, 326], [706, 326]].map(function (q) { var o = cut(rr(q[0] - 46, q[1] - 34, 92, 66, 30), CREAM, "#b9a88a", 7); for (var z = 0; z < 3; z++) o += ln("M" + (q[0] - 22 + z * 22) + " " + (q[1] - 6) + " v28", "#b9a88a", 6); return o; }).join("")), 0);
    s += tag("pz_q1", 236, 812, "?") + tag("pz_q2", 1372, 560, "?") + tag("pz_q3", 742, 520, "?");
    // popredie: vlastne telo pod dekou, ruky, pasky
    f += sh(CV + " V3000 H-1000 Z", -14, 0.3) + pa(CV + " V3000 H-1000 Z", RD, RDD, 10); [[72, 26], [168, 38], [300, 54], [470, 72], [680, 90], [930, 110]].forEach(function (q) { f += '<g transform="translate(0 ' + q[0] + ')">' + ln(CV, CREAM, q[1]) + "</g>"; });
    f += ln("M430 1118 Q420 1300 380 1560 M650 1118 Q664 1300 700 1560", RDD, 8, 'opacity="0.55"') + ln("M300 1190 Q290 1260 262 1330 M782 1190 Q794 1260 820 1330", RDD, 7, 'opacity="0.5"');
    f += g("pz_tcw", tape("pz_tc", 540, 1262, 700, 86, -3));
    var arm = function (n) { var sl = "M-120 2250 L48 1590 Q58 1546 104 1536 L238 1552 Q272 1560 268 1600 L196 2250 Z"; return g("pz_a" + n + "w", g("pz_a" + n, at(166, 1540, 4, 1, hand()) + cut(sl, "url(#pz_slp)", BLD, 9) + pa("M46 1596 Q52 1534 104 1526 L242 1542 Q278 1552 270 1612 Q160 1566 46 1596 Z", CREAM, "#b9cbe6", 7))); };
    f += arm("l") + mir(arm("r")) + g("pz_tlw", tape("pz_tl", 160, 1452, 430, 80, -9)) + g("pz_trw", tape("pz_tr", 920, 1452, 430, 80, 9));
    svgScene("K", g("pz_Kr", s) + g("pz_Kf", f) + g("pz_Kt", at(500, 316, -2, 1, g("pz_kq", sh(rr(-400, -84, 800, 164, 26), 14, 0.36) + pa(rr(-400, -84, 800, 164, 26), CREAM, RD, 10) + tx(0, 42, 122, INK, 'ONE IS <tspan style="fill:' + RD + '">FAKE</tspan>'))), 0) + g("pz_Ke", at(500, 330, -4, 1, g("pz_kei", sh(rr(-270, -88, 540, 172, 26), 14, 0.36) + pa(rr(-270, -88, 540, 172, 26), RD, CREAM, 11) + tx(0, 46, 132, CREAM, "EMPTY"))), 0) + g("pz_Kn", at(500, 296, -2, 1, g("pz_kni", sh(rr(-424, -78, 848, 152, 26), 14, 0.36) + pa(rr(-424, -78, 848, 152, 26), YEL, INK, 11) + ln("M-392 -58 H392", YELL, 6) + tx(0, 30, 89, INK, "SLEEP PARALYSIS"))), 0));
    ["pz_Kr", "pz_Kf"].forEach(function (k) { P(k, 540, 960); }); P("pz_ckm", 108, 880); pMan("pz_m"); P("pz_Kb", 540, 300, { ty: -1100 }); P("pz_Kbb", 540, 330); P("pz_kb_pu", 540, 712); P("pz_al", 166, 1700); P("pz_ar", 166, 1700); ["pz_tl", "pz_tr", "pz_tc"].forEach(function (k) { P(k, 0, 0); });
    k0(0);
  }
  function k0(t) {                                         // vychodzi stav izby (snimka 0 a tesne pred slucku)
    X("pz_Kr", { s: 1.0, tx: 0, ty: 34 }, t, 0); X("pz_Kf", { s: 1, tx: 0, ty: 30 }, t, 0); X("pz_ckm", { r: 0 }, t, 0); X("pz_m", { tx: 0, ty: 0, r: 0 }, t, 0); X("pz_m_h", { r: 0, ty: 0 }, t, 0); arms("pz_m", 0, 0, t); X("pz_Kb", { ty: -1100 }, t, 0); X("pz_al", { r: 0, ty: 0 }, t, 0); X("pz_ar", { r: 0, ty: 0 }, t, 0);
    S("#pz_mw", { scaleY: 1, svgOrigin: "540 1074", opacity: 1 }, t); S("#pz_q1,#pz_q2,#pz_q3,#pz_ring,#pz_gho,#pz_Kt,#pz_Ke,#pz_Kn,#pz_du,#pz_m_mo,#pz_ck0,#pz_ck1,#pz_ck2,#pz_ck3,#pz_ck4", { opacity: 0 }, t); S("#pz_m_e", { opacity: 1 }, t);
  }
  function cam(t, d, wx, wy, s, sx, sy, e) { X("pz_Kr", { tx: sx - 540 - s * (wx - 540), ty: sy - 960 - s * (wy - 960), s: s }, t, d, e || "power2.inOut"); }
  function fg(t, d, tx0, ty0, s, e) { X("pz_Kf", { tx: tx0, ty: ty0, s: s }, t, d, e || "power2.inOut"); }

  // =====================================================================  E: tvar na vankusi, prepinace
  function tog(id, cx, cy, label, on) {
    var w = 460, h = 372, q = rr(-w / 2, -h / 2, w, h, 40);
    return g(id, at(cx, cy, 0, 1, g(id + "_i", sh(q, 16, 0.4) + pa(q, CREAM, INK, 11) + tx(0, -76, 84, INK, label) + sh(rr(-176, -32, 352, 166, 83), 6, 0.2) + '<path id="' + id + '_p" d="' + rr(-176, -34, 352, 166, 83) + '" fill="' + (on ? GRN : RD) + '" stroke="' + INK + '" stroke-width="10"/>' +
      g(id + "_on", tx(-62, 84, 100, CREAM, "ON"), on ? 1 : 0) + g(id + "_off", tx(66, 84, 100, CREAM, "OFF"), on ? 0 : 1) + g(id + "_k", ci(-94, 56, 66, "#1c1030").replace("/>", ' opacity="0.28"/>') + ci(-94, 49, 66, CREAM, INK, 9) + ci(-94, 49, 40, "#efe4cf")))), 0);
  }
  function pTog(id, on) { P(id + "_k", 0, 0, { tx: on ? 188 : 0 }); }
  function buildE() {
    var s = re(-1200, -1200, 3600, 4600, "#2a9d95"), i; for (i = 0; i < 9; i++) s += ln("M-900 " + (-600 + i * 330) + " Q200 " + (-700 + i * 330) + " 700 " + (-560 + i * 330) + " T2000 " + (-620 + i * 330), "#23877f", 12);
    var pw = "M70 330 Q540 250 1010 330 Q1092 336 1072 420 Q1026 760 1072 1120 Q1086 1200 1004 1204 Q540 1270 76 1204 Q-6 1200 8 1120 Q54 760 8 420 Q-12 336 70 330 Z";
    s += sh(pw, 26, 0.34) + pa(pw, CREAM, CRD, 11) + '<clipPath id="pz_pc"><path d="' + pw + '"/></clipPath><g clip-path="url(#pz_pc)">'; for (i = 0; i < 9; i++) s += ln("M" + (60 + i * 120) + " 240 Q" + (100 + i * 110) + " 760 " + (60 + i * 120) + " 1280", "#bfe9da", 26); s += "</g>" + ln(pw, CRD, 11) + ln("M60 380 Q150 420 190 500 M1020 380 Q930 420 890 500 M60 1160 Q150 1110 190 1040 M1020 1160 Q930 1110 890 1040", "#e0cfab", 10) + el(540, 800, 420, 400, "#d8c8a4", null, 0, 'opacity="0.55"');
    s += '<g id="pz_Eh"></g>';
    var bc = "M-900 1330 Q100 1236 540 1246 Q980 1236 1980 1330", bl = sh(bc + " V3200 H-900 Z", -16, 0.32) + pa(bc + " V3200 H-900 Z", RD, RDD, 11); [[230, 60], [420, 78], [640, 96], [900, 110]].forEach(function (q) { bl += '<g transform="translate(0 ' + q[0] + ')">' + ln(bc, CREAM, q[1]) + "</g>"; });
    bl += '<g transform="translate(0 46)">' + ln(bc, "#cdbb96", 104) + ln(bc, CREAM, 90) + ln("M-900 1362 Q100 1268 540 1278 Q980 1268 1980 1362", "#bfe9da", 9, 'stroke-dasharray="26 18"') + "</g>";
    var fist = function (x) { var o = "", z; for (z = 0; z < 4; z++) o += cut(rr(x + z * 46 - 92, 1240 + (z === 0 || z === 3 ? 10 : 0), 50, 104, 25), SK, SKD, 7, 7) + pa(rr(x + z * 46 - 80, 1312 + (z === 0 || z === 3 ? 10 : 0), 26, 22, 10), SKL, "#e3ab8a", 4); return o; };
    s += g("pz_Eb", bl + fist(196) + fist(884) + g("pz_etw", tape("pz_et", 540, 1390, 1500, 104, -2.5)));
    s += g("pz_puf", uni([capc(0, 0, 40), capc(50, -26, 52), capc(108, -2, 40), capc(56, 20, 40)], "#f4fffb", "#7fcfbf", 7) + ln("M-96 6 q22 -18 44 0 M-120 -34 q24 -18 48 0", "#7fcfbf", 9), 0);
    svgScene("E", g("pz_Er", s) + g("pz_nw", at(1010, 1500, -13, 1.02, man("pz_n"))) + tog("pz_t1", 285, 430, "MUSCLES", false) + tog("pz_t2", 775, 430, "DREAM", true) + g("pz_zz", '<g fill="none" stroke="' + INK + '" stroke-width="42" stroke-linejoin="round" stroke-linecap="round">' + ZZ + "</g>" + '<g fill="none" stroke="' + CREAM + '" stroke-width="22" stroke-linejoin="round" stroke-linecap="round">' + ZZ + "</g>", 0) + g("pz_bst", (function () { var o = "", k; for (k = 0; k < 9; k++) { var a = Math.PI + 0.12 + k * (Math.PI - 0.24) / 8; o += ln("M" + f1(540 + 392 * Math.cos(a)) + " " + f1(960 + 392 * Math.sin(a)) + " L" + f1(540 + (k % 2 ? 520 : 480) * Math.cos(a)) + " " + f1(960 + (k % 2 ? 520 : 480) * Math.sin(a)), k % 2 ? CREAM : YEL, 24); } return o; })(), 0));
    P("pz_Er", 540, 960); P("pz_Eb", 540, 1300); P("pz_nw", 0, 0, { tx: 520 }); pMan("pz_n"); pTog("pz_t1", false); pTog("pz_t2", true); P("pz_et", 0, 0); P("pz_puf", 0, 0, { tx: 610, ty: 1030, s: 0.25 });
    B.a = mk("pza", "pz_Eh"); X("pza_float", { s: 2.25, ty: 508 }, 0, 0); S("#pza_legs,#pza_armL,#pza_armR", { opacity: 0 }, 0);
  }
  var ZZ = '<path d="M770 560 h64 l-64 78 h64"/><path d="M868 430 h84 l-84 100 h84"/>';

  // =====================================================================  S: mozog zatiahne paku MUSCLES
  function buildS() {
    var s = re(-1200, -1200, 3600, 4600, "#2f3f94") + g("pz_Sr", rays(540, 560, "#384aa6", 13)), i, r = PF.rnd(21);
    for (i = 0; i < 26; i++) s += star(-60 + r() * 1200, 20 + r() * 1100, 0.35 + r() * 0.6, i % 3 ? "#ffe9a6" : "#8fe0c8");
    // panel
    s += '<g id="pz_pan">' + cut(rr(84, 246, 912, 720, 56), "#3bb8a8", PIND, 13, 20) + ln(rr(112, 274, 856, 664, 40), "#7adccb", 9) + [[144, 303], [936, 303], [144, 909], [936, 909]].map(function (q) { return ci(q[0], q[1], 13, YEL, PIND, 5); }).join("");
    s += tx(752, 394, 84, INK, "MUSCLES");
    var lamp = function (id, y, t, c0, c1) { return pa(rr(570, y, 364, 206, 48), "#1f6a62", PIND, 9) + tx(752, y + 150, 134, "#2f8d80", t) + g(id, pa(rr(570, y, 364, 206, 48), c0, INK, 10) + ln("M" + "616 " + (y + 30) + " H888", c1, 11) + tx(752, y + 150, 134, CREAM, t), 0); };
    s += lamp("pz_lon", 424, "ON", GRN, "#7fe0a8") + lamp("pz_lof", 676, "OFF", RD, "#ff9a8c");
    s += pa(rr(300, 400, 64, 506, 32), INK, PIND, 9); for (i = 0; i < 7; i++) s += ln("M244 " + (446 + i * 70) + " h30 M390 " + (446 + i * 70) + " h30", "#7adccb", 8);
    // paka s mozgom
    s += g("pz_lv", cut(rr(150, 452, 364, 60, 30), RD, RDD, 9) + ln("M182 470 H480", RDL, 9) + ci(332, 482, 30, YEL, "#c98f1f", 8) +
      g("pz_sbw", ln("M250 400 Q214 430 218 470 M414 400 Q450 430 446 470", "#b8506e", 30) + ln("M250 400 Q214 430 218 470 M414 400 Q450 430 446 470", "#f78fab", 18) + g("pz_slg", ln("M296 430 Q286 520 262 566 M368 430 Q380 520 402 566", "#b8506e", 28) + ln("M296 430 Q286 520 262 566 M368 430 Q380 520 402 566", "#f78fab", 17) + pa("M282 554 q-54 -14 -62 26 h66 Z M384 554 q54 -14 62 26 h-66 Z", RD, RDD, 6)) + '<g transform="translate(332 346)">' + brain("pz_sb", 1.52, true) + "</g>" + [[218, 480], [446, 480]].map(function (q) { var o = cut(rr(q[0] - 38, q[1] - 32, 76, 62, 26), CREAM, "#b9a88a", 7); for (var z = 0; z < 3; z++) o += ln("M" + (q[0] - 18 + z * 18) + " " + (q[1] - 8) + " v26", "#b9a88a", 5); return o; }).join(""))) + "</g>";
    // koberec, papuce, postel zhora
    s += el(540, 1700, 520, 190, "#1c1030", null, 0, 'opacity="0.3"') + el(540, 1684, 520, 190, "#3bb8a8", PIND, 10) + el(540, 1684, 440, 152, CREAM) + el(540, 1684, 372, 122, "#f2b134") + el(540, 1684, 290, 90, "#3bb8a8") + el(540, 1684, 200, 56, CREAM);
    s += [[410, -10], [590, 8]].map(function (q) { return at(q[0], 1640, q[1], 1, cut("M-52 88 Q-66 -20 -46 -66 Q-24 -104 14 -100 Q54 -92 58 -40 Q62 30 46 88 Q0 116 -52 88 Z", RDL, RDD, 9) + cut("M-60 8 Q-66 -50 -44 -74 Q-20 -106 14 -102 Q56 -94 60 -40 L58 10 Q0 -22 -60 8 Z", RD, RDD, 8, 6) + ci(0, -30, 17, CREAM)); }).join("");
    s += sh(rr(-160, 1030, 1420, 420, 50), 20, 0.4) + pa(rr(-160, 1030, 1420, 420, 50), "#dff5ea", "#9ccfba", 11) + pa(rr(-150, 1002, 90, 470, 30), WOOD, WODD, 10) + cut("M20 1062 Q190 1040 360 1062 Q392 1070 384 1110 Q366 1240 384 1368 Q392 1410 360 1416 Q190 1438 20 1416 Q-14 1410 -4 1368 Q14 1240 -4 1110 Q-14 1070 20 1062 Z", CREAM, CRD, 9);
    s += g("pz_kick", at(860, 1140, 0, 1, g("pz_kickr", cut("M-74 60 L-56 -170 H56 L74 60 Z", "url(#pz_slp)", BLD, 9) + uni(["M-42 -170 Q-60 -236 -64 -290 Q-64 -352 0 -356 Q66 -352 62 -290 Q56 -236 42 -170 Z", capc(-44, -366, 27), capc(-4, -384, 21), capc(28, -376, 19), capc(52, -358, 17), capc(70, -334, 15)], SK, SKD, 7, 9) + el(0, -306, 42, 28, "#f3b594") + el(2, -212, 28, 26, "#f3b594") + cut(rr(-68, -196, 136, 46, 18), CREAM, "#b9cbe6", 7))), 1);
    s += '<g id="pz_Sh"></g>';
    s += '<clipPath id="pz_sbc"><path d="' + rr(420, 1016, 900, 448, 40) + '"/></clipPath>' + sh(rr(420, 1016, 900, 448, 40), 12, 0.3, -8) + '<g clip-path="url(#pz_sbc)">' + re(400, 1000, 900, 500, RD); for (i = 0; i < 6; i++) s += pa("M" + (560 + i * 130) + " 1000 Q" + (590 + i * 130) + " 1240 " + (560 + i * 130) + " 1480 h52 Q" + (642 + i * 130) + " 1240 " + (612 + i * 130) + " 1000 Z", CREAM); s += "</g>" + ln(rr(420, 1016, 900, 448, 40), RDD, 10) + pa(rr(404, 1010, 92, 460, 30), CREAM, "#cdbb96", 8) + ln("M450 1040 V1440", "#bfe9da", 9, 'stroke-dasharray="26 18"');
    // snova bublina: boxuje s kuratom
    var bu = "M210 900 Q90 890 96 780 Q10 720 60 610 Q10 480 130 430 Q140 300 280 300 Q350 200 480 246 Q580 170 690 244 Q830 210 880 330 Q1010 360 990 490 Q1064 590 990 690 Q1020 820 890 860 Q820 960 700 912 Q600 980 500 916 Q350 980 210 900 Z";
    var ck = '<g transform="translate(790 650)">' + g("pz_chi", el(0, 168, 120, 16, "#1c1030", null, 0, 'opacity="0.25"') + ln("M-34 110 V160 M34 110 V160 M-58 164 H-14 M12 164 H58", "#ff9a3c", 14) + cut("M-118 20 Q-126 -84 -50 -112 Q-58 -206 14 -212 Q86 -206 84 -118 Q140 -80 168 -134 Q190 -40 150 40 Q120 124 10 126 Q-104 124 -118 20 Z", "#fffdf6", "#cbb98f", 9) + pa("M-30 -200 Q-42 -250 -8 -244 Q0 -276 28 -248 Q62 -264 54 -210 Q20 -224 -30 -200 Z", RD, RDD, 7) + pa("M-52 -160 L-112 -138 L-50 -122 Z", "#ff9a3c", "#c96a1c", 6) + pa("M-46 -120 Q-66 -86 -42 -76 Q-22 -84 -30 -118 Z", RD, RDD, 5) + ci(-14, -160, 20, "#fff", INK, 5) + ci(-20, -158, 9, INK) + ln("M-44 -190 L2 -176", INK, 9) + pa("M40 -30 Q110 -50 124 20 Q90 70 34 44 Z", "#f1e3c4", "#cbb98f", 7) + g("pz_chg", cut("M-150 -52 Q-206 -60 -204 -10 Q-200 36 -150 30 Q-110 26 -112 -12 Q-116 -48 -150 -52 Z", "#5a7de0", "#33509e", 8) + pa(rr(-126, -36, 34, 56, 10), CREAM, "#33509e", 6))) + "</g>";
    s += g("pz_bub", g("pz_bubi", [[250, 1010, 26], [226, 958, 38]].map(function (q) { return ci(q[0], q[1] + 8, q[2], "#1c1030").replace("/>", ' opacity="0.3"/>') + ci(q[0], q[1], q[2], "#ffe3ee", "#e58fb0", 7); }).join("") + sh(bu, 20, 0.36) + pa(bu, "#ffd3e3", "#e58fb0", 12) + '<clipPath id="pz_buc"><path d="' + bu + '"/></clipPath><g clip-path="url(#pz_buc)">' + rays(560, 560, "#ffe3ee", 12, 900) + pa("M-100 800 Q540 740 1200 800 V1100 H-100 Z", "#8fe0c8") + ln("M-100 420 H1200 M-100 520 H1200 M-100 620 H1200", "#ffffff", 12, 'opacity="0.75"') + el(292, 870, 112, 15, "#1c1030", null, 0, 'opacity="0.25"') + '<g id="pz_Sd"></g>' + ck + g("pz_pow", pa(burst(566, 398, 168, 118, 12), "#ffffff", RDD, 7) + pa(burst(566, 398, 142, 104, 12), YEL) + tx(566, 429, 88, RD, "POW"), 0) + "</g>" + ln(bu, "#e58fb0", 12)), 0);
    svgScene("S", g("pz_Sc", s));
    P("pz_Sc", 540, 960); P("pz_pan", 540, 600); P("pz_lv", 332, 482); P("pz_sbw", 332, 470, { ty: -900 }); P("pz_slg", 332, 430); P("pz_sb_pu", 540, 712); P("pz_kickr", 0, 40); P("pz_chi", 0, 160); P("pz_chg", -100, 0);
    B.b = mk("pzb", "pz_Sh"); X("pzb_float", { r: -90, s: 0.86, tx: -24, ty: 138 }, 0, 0); S("#pzb_legs", { opacity: 0 }, 0); face(B.b, 0, "eyesCl", "mO", 0, 0, 0, 0);
    B.c = mk("pzc", "pz_Sd", { lift: 0 }); X("pzc_float", { s: 0.56, tx: -248, ty: -428 }, 0, 0); face(B.c, 0, "eyesN", "mSmile", 0, 16, -16, 6);
    ["armL", "armR"].forEach(function (k, z) { document.getElementById("pzc_" + k).insertAdjacentHTML("beforeend", at(z ? 652 : 428, 1168, 0, 1, cut("M-64 -30 Q-70 -76 0 -78 Q72 -76 72 -10 Q70 66 0 66 Q-66 62 -64 -30 Z", RD, RDD, 9) + pa("M-60 -20 Q-96 -16 -88 24 Q-70 44 -46 30 Z", RD, RDD, 8) + pa(rr(-52, -112, 104, 44, 14), CREAM, RDD, 7))); });
    loopTo("#pz_Sr", { rotation: 0, svgOrigin: "540 560" }, { rotation: 55.3846, svgOrigin: "540 560" }, 9);
  }

  // =====================================================================  F: obria ruka pod paskou
  var FG = [[504, 890, 474, 112, -1], [622, 902, 432, 108, 6], [728, 956, 338, 96, 15], [338, 1150, 318, 122, -48]], IDX = [388, 916, 424, 110, -8];
  function buildF() {
    var s = re(-1200, -1200, 3600, 4600, RD), i; for (i = 0; i < 9; i++) s += pa("M" + (-1000 + i * 330) + " -900 L" + (-840 + i * 330) + " -900 L" + (160 + i * 330) + " 2900 L" + (0 + i * 330) + " 2900 Z", CREAM);
    s += ln("M-100 420 Q240 520 420 360 M1180 300 Q960 460 760 380 M-60 1540 Q200 1420 300 1500", RDD, 10, 'opacity="0.35"');
    s += g("pz_Fy", re(-1200, -1200, 3600, 4600, "#ffd23f") + g("pz_Fr", rays(540, 960, "#ffe27a", 14)), 0);
    var fin = FG.map(function (q) { return cap(q[0], q[1], q[2], q[3], q[4]); }), palm = "M318 1420 C286 1290 292 1080 330 960 Q360 860 470 852 Q640 840 756 930 C792 1080 776 1290 742 1420 Z";
    var det = function (q) { var a = q[4] * Math.PI / 180, o = ""; [0.40, 0.68].forEach(function (k) { var x = q[0] + Math.sin(a) * q[2] * k, y = q[1] - Math.cos(a) * q[2] * k, w = q[3] * 0.24; o += ln("M" + f1(x - w) + " " + f1(y - 6) + " q" + f1(w) + " -13 " + f1(2 * w) + " 0 M" + f1(x - w * 0.8) + " " + f1(y + 9) + " q" + f1(w * 0.8) + " -11 " + f1(1.6 * w) + " 0", SKD, 6); }); return o; };
    var h = sh("M350 1240 C300 1180 300 1000 330 940 L300 520 Q340 440 400 500 L460 400 Q520 370 560 420 L640 480 Q720 480 700 560 L760 640 Q860 640 820 760 L770 1300 Z", 26, 0.3, 14);
    h += g("pz_fo", uni(fin, SK, SKD, 9) + FG.map(function (q) { return nail(q[0], q[1], q[2], q[3], q[4], 66); }).join("") + FG.slice(0, 3).map(det).join(""));
    h += g("pz_fi", uni([cap(IDX[0], IDX[1], IDX[2], IDX[3], IDX[4])], SK, SKD, 9, 12) + nail(IDX[0], IDX[1], IDX[2], IDX[3], IDX[4], 66) + det(IDX));
    h += pa(palm, SKD, SKD, 18) + pa(palm, SK) + FG.slice(0, 3).concat([IDX]).map(function (q) { return el(q[0], q[1] - 6, q[3] / 2 - 1, 46, SK); }).join("") + el(338, 1130, 60, 62, SK) + ln("M352 926 q34 -30 70 -6 M470 896 q34 -26 70 -2 M588 906 q34 -24 66 2 M694 950 q28 -18 52 6", SKD, 8) + ln("M400 1010 Q396 1120 420 1240 M520 990 Q522 1110 520 1240 M636 1006 Q632 1120 616 1240", "#dfa67c", 8);
    h += cut("M250 1980 L296 1400 Q300 1350 350 1346 H716 Q766 1350 770 1400 L830 1980 Z", "url(#pz_slp2)", BLD, 11) + pa("M284 1436 Q286 1344 344 1338 H724 Q782 1344 782 1436 Q540 1400 284 1436 Z", CREAM, "#b9cbe6", 9);
    s += '<defs><pattern id="pz_slp2" width="96" height="96" patternUnits="userSpaceOnUse"><rect width="96" height="96" fill="' + BLU + '"/><rect width="38" height="96" fill="#dcebfb"/></pattern></defs>' + g("pz_Fh", h);
    s += g("pz_fw", ln("M238 560 Q202 494 222 424 M172 596 Q122 500 152 392", INK, 30) + ln("M238 560 Q202 494 222 424 M172 596 Q122 500 152 392", CREAM, 16), 0);
    [[500, 640, -5], [540, 1010, 6], [540, 1290, -4]].forEach(function (q, k) { s += '<g transform="translate(' + q[0] + " " + q[1] + ") rotate(" + q[2] + ')">' + g("pz_fl" + k, '<g transform="translate(-330 0)">' + tape("pz_fla" + k, 0, 0, 690, 118, 0) + "</g>") + g("pz_fr" + k, '<g transform="translate(330 0)">' + tape("pz_fra" + k, 0, 0, 690, 118, 0) + "</g>") + "</g>"; });
    s += g("pz_fc", (function () { var o = "", r = PF.rnd(4), k; for (k = 0; k < 16; k++) o += g("pz_fc" + k, at(540, 900, 0, 1, k % 2 ? pa("M-20 -14 L18 -20 L24 12 L-14 20 Z", "#ffcf33", "#c98f1f", 5) : pa("M-22 -10 L14 -22 L20 16 Z", INK))); return o; })(), 0);
    svgScene("F", g("pz_Fc", s));
    P("pz_Fc", 540, 960); P("pz_fi", IDX[0], IDX[1]); P("pz_fo", 560, 1000); P("pz_Fh", 540, 1500);
    loopTo("#pz_Fr", { rotation: 0, svgOrigin: "540 960" }, { rotation: 51.4286, svgOrigin: "540 960" }, 6);
  }

  // =====================================================================  M: rano
  function buildM() {
    var s = re(-900, -900, 2900, 2600, "#7fcdea"), i; for (i = 0; i < 20; i++) s += re(-900 + i * 140, -900, 70, 2600, "#8cd6f0");
    s += re(-900, 1300, 2900, 1400, "#d99a6a") + re(-900, 1270, 2900, 44, CREAM);
    // okno so slnkom
    var wn = cut(rr(40, 560, 330, 470, 18), CREAM, CRD, 9) + '<clipPath id="pz_mw1"><path d="' + rr(66, 586, 278, 418, 8) + '"/></clipPath><g clip-path="url(#pz_mw1)">' + re(60, 580, 290, 430, "#ffe9a6") + '<g id="pz_day">' + ci(205, 730, 120, "#fff6cf").replace("/>", ' opacity="0.5"/>') + ci(205, 730, 78, "#ffd23f", "#ffb52e", 8) + pa("M60 900 Q140 830 230 880 T360 850 V1010 H60 Z", "#5bb57d") + pa("M60 950 Q160 900 360 950 V1010 H60 Z", "#3d8f64") + "</g>" + g("pz_ngt", re(60, 580, 290, 430, "#2b3a86") + ci(205, 730, 74, "#fff6cf", "#ffe08a", 7) + star(110, 650, 0.6, "#ffe9a6") + star(310, 830, 0.5, "#ffe9a6") + pa("M60 900 Q140 830 230 880 T360 850 V1010 H60 Z", "#1b2559"), 0) + "</g>" + ln("M205 586 V1004 M66 796 H344", CREAM, 16) + cut("M14 540 H60 Q90 780 34 1050 H-40 V540 Z", RD, RDD, 7) + cut("M352 540 H410 Q420 780 440 1050 H372 Q320 780 352 540 Z", RD, RDD, 7);
    wn = g("pz_sun", pa("M66 586 H344 L1397 2100 H586 Z", "#fff6cf", null, 0, 'opacity="0.35"')) + wn; s += '<g transform="translate(-1052 372)">' + poster() + "</g>" + mir(wn);
    // postel spredu
    s += '<g transform="translate(124 126) scale(.9)">' + cut(rr(150, 830, 780, 700, 90), WOOD, WODD, 12, 16) + ln(rr(196, 876, 688, 600, 60), "#eda463", 10) + cut("M250 960 Q540 910 830 960 Q880 968 872 1020 Q850 1120 872 1220 L208 1220 Q230 1120 208 1020 Q200 968 250 960 Z", CREAM, CRD, 10) + '<g id="pz_Mh"></g>';
    var bc = "M84 1336 Q200 1270 340 1292 Q446 1196 540 1264 Q634 1196 740 1292 Q880 1270 996 1336", bd = bc + " L1040 2300 H40 Z", bl = '<clipPath id="pz_mbc"><path d="' + bd + '"/></clipPath>' + sh(bd, 0, 0.3, 16) + pa(bd, RD) + '<g clip-path="url(#pz_mbc)">'; [[90, 40], [220, 56], [380, 74], [580, 92]].forEach(function (q) { bl += '<g transform="translate(0 ' + q[0] + ')">' + ln("M-200 1400 L" + bc.slice(1) + " L1300 1400", CREAM, q[1]) + "</g>"; });
    s += bl + "</g>" + ln(bd, RDD, 11) + ln("M340 1292 Q336 1420 300 1600 M740 1292 Q744 1420 780 1600", RDD, 8, 'opacity="0.5"') + "</g>";
    // kos s poskladanym panom
    s += g("pz_bin", '<g transform="translate(126 1286) scale(-.88 .88)">' + el(0, 138, 110, 18, "#1c1030", null, 0, 'opacity="0.35"') + '<clipPath id="pz_oc"><path d="M-400 -700 H400 V-76 H-400 Z"/></clipPath><g clip-path="url(#pz_oc)">' + g("pz_op", '<g transform="rotate(-7) scale(.6) translate(0 300)">' + man("pz_o") + "</g>") + "</g>" + cut("M-96 -70 H96 L74 130 Q0 150 -74 130 Z", "#f2b134", "#c5831a", 10) + ln("M-52 -56 L-40 118 M0 -56 V126 M52 -56 L40 118", "#c5831a", 8) + pa(rr(-108, -92, 216, 34, 14), "#ffcf62", "#c5831a", 9) + "</g>");
    s += tog("pz_t3", 285, 380, "MUSCLES", false) + tog("pz_t4", 775, 380, "DREAM", true);
    s += g("pz_Mn", re(-900, -900, 2900, 3800, "#1b2559"), 0);
    svgScene("M", g("pz_Mc", s)); P("pz_Mc", 540, 960); P("pz_bin", 126, 1408); P("pz_op", 0, -80); pMan("pz_o"); pTog("pz_t3", false); pTog("pz_t4", true);
    B.d = mk("pzd", "pz_Mh"); X("pzd_float", { s: 1.08, ty: 150 }, 0, 0); S("#pzd_legs", { opacity: 0 }, 0); face(B.d, 0, "eyesCl", "mSmile", 0, 0, 0, 0); X("pz_o_h", { r: -14 }, 0, 0); arms("pz_o", 152, 168, 0); X("pz_op", { ty: 34 }, 0, 0);
  }

  function build() { if (B) return B; B = {}; ["#layB", "#layM", "#layF"].forEach(function (s) { document.querySelector(s).style.opacity = 0; }); buildK(); buildE(); buildS(); buildF(); buildM(); return B; }
  function flip(id, on, t) {                               // prepinac prejde na ON / OFF
    X(id + "_k", { tx: on ? 188 : 0 }, t, 0.16, "back.out(1.6)"); PF.F("#" + id + "_p", on ? RD : GRN, on ? GRN : RD, t, 0.12); S("#" + id + "_on", { opacity: on ? 1 : 0 }, t + 0.06); S("#" + id + "_off", { opacity: on ? 0 : 1 }, t + 0.06);
  }
  function card(id, t, r) { S("#" + id, { opacity: 1 }, t); tl.fromTo("#" + id + "_i", { scale: 0.2, rotation: r * 5, svgOrigin: "0 0" }, { scale: 1, rotation: r, svgOrigin: "0 0", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t); }

  // =====================================================================  akcie
  var A = {
    open: function () { X("pz_Kr", { s: 1.1, ty: 40 }, 0.02, 2.0, "sine.inOut"); X("pz_Kf", { s: 1.05, ty: 40 }, 0.02, 2.0, "sine.inOut"); X("pz_m_h", { r: 9 }, 0.35, 1.2, "sine.inOut"); },
    strain: function (t) { ["l", "r"].forEach(function (k) { X("pz_a" + k, { r: k === "l" ? 3 : 3, ty: -20 }, t - 0.02, 0.14, "power2.out"); X("pz_a" + k, { r: 0, ty: 0 }, t + 0.5, 0.22, "power2.in"); }); trem("#pz_alw", t, 0.5, 4); trem("#pz_arw", t + 0.01, 0.5, 4); ["pz_tl", "pz_tr", "pz_tc"].forEach(function (k) { X(k, { sx: 1.03, sy: 1.1, ty: -9 }, t, 0.12, "power2.out"); X(k, { sx: 1, sy: 1, ty: 0 }, t + 0.5, 0.18, "power2.in"); }); },
    eyes: function (t) { go(t - 0.04, "E", "cut"); face(B.a, t - 0.05, "eyesN", "mWob", 0, -12, 12, -4, 0.02); B.a.look(0, 0, t - 0.05, 0); X("pz_Er", { s: 1.02, tx: 0, ty: 0 }, t - 0.05, 0); X("pz_Er", { s: 1.1, ty: 20 }, t, 1.6, "sine.inOut"); B.a.look(-18, 2, t + 0.08, 0.1); X("pz_nw", { tx: 520 }, t - 0.05, 0); },
    dart: function (t) { B.a.look(18, 2, t, 0.1); B.a.look(16, -14, t + 0.34, 0.09); B.a.look(-18, 4, t + 0.62, 0.1); X("pza_sweat", { ty: 0 }, t, 0); O("#pza_sweat", 0, 1, t + 0.1, 0.05); X("pza_sweat", { ty: 60 }, t + 0.12, 0.9, "power1.in"); O("#pza_sweat", 1, 0, t + 0.95, 0.06); },
    look: function (t) { go(t - 0.05, "K", "iris", 540, 820); cam(t - 0.05, 0, 540, 900, 1.15, 540, 900); fg(t - 0.05, 0, 0, 40, 1.05); X("pz_m_h", { r: 0 }, t - 0.05, 0); cam(t + 0.05, 0.36, 190, 780, 1.3, 540, 880); fg(t + 0.05, 0.36, 230, 60, 1.05); },
    around: function (t) { cam(t - 0.04, 0.5, 950, 780, 1.3, 540, 880); fg(t - 0.04, 0.5, -230, 60, 1.05); },
    quiz: function (t) { cam(t - 0.12, 0.42, 718, 830, 0.7, 540, 900); fg(t - 0.12, 0.42, 0, 70, 0.92); S("#pz_Kt", { opacity: 1 }, t); tl.fromTo("#pz_kq", { scale: 0.2, rotation: -10, svgOrigin: "0 0" }, { scale: 1, rotation: 0, svgOrigin: "0 0", duration: 0.32, ease: "back.out(2)", immediateRender: false }, t); X("pz_m_h", { r: -8 }, t + 0.5, 0.9, "sine.inOut"); },
    real: function (t) { ["pz_q1", "pz_q3", "pz_q2"].forEach(function (k, z) { S("#" + k, { opacity: 1 }, t - 0.3 + z * 0.14); tl.fromTo("#" + k + "i", { scale: 0.2, svgOrigin: "0 0" }, { scale: 1.25, svgOrigin: "0 0", duration: 0.28, ease: "back.out(2.4)", immediateRender: false }, t - 0.3 + z * 0.14); }); },
    clock: function (t) { O("#pz_Kt", 1, 0, t - 0.2, 0.12); cam(t - 0.16, 0.3, 118, 880, 2.0, 500, 830); fg(t - 0.16, 0.3, 420, 470, 1.25); S("#pz_q1i", { scale: 0.62, svgOrigin: "0 0" }, t - 0.02); tl.fromTo("#pz_ckb", { rotation: -5, svgOrigin: "108 880" }, { rotation: 5, svgOrigin: "108 880", duration: 0.05, yoyo: true, repeat: 9, ease: "none", immediateRender: false }, t + 0.05); S("#pz_ckb", { rotation: 0, svgOrigin: "108 880" }, t + 0.62); },
    chair: function (t) { cam(t - 0.16, 0.34, 1240, 800, 1.5, 520, 820); fg(t - 0.16, 0.34, -420, 400, 1.2); S("#pz_q2i", { scale: 0.8, svgOrigin: "0 0" }, t - 0.02); },
    man: function (t) { cam(t - 0.22, 0.42, 540, 740, 1.42, 540, 850); fg(t - 0.22, 0.42, 0, 260, 1.15); S("#pz_q3i", { scale: 0.85, svgOrigin: "0 0" }, t - 0.02); cam(t + 0.24, 1.3, 540, 730, 1.56, 540, 850, "sine.inOut"); X("pz_m_h", { r: 13 }, t + 0.1, 1.0, "sine.inOut"); },
    found: function (t) { S("#pz_q1,#pz_q2,#pz_q3", { opacity: 0 }, t); S("#pz_ring", { opacity: 1 }, t - 0.02); PF.draw("pz_ring", t - 0.02, 0.32, "power2.out"); PF.punch(t + 0.05, 1.05); cam(t - 0.1, 0.25, 540, 736, 1.4, 540, 850); X("pz_m_h", { r: 0 }, t, 0.15); },
    mirror: function (t) { cam(t - 0.12, 0.4, 932, 740, 1.68, 540, 880); fg(t - 0.12, 0.4, -330, 420, 1.25); [0.3, 0.62, 0.94].forEach(function (k, z) { S("#pz_gho", { opacity: 1 }, t + k); if (z < 2) S("#pz_gho", { opacity: 0 }, t + k + 0.2); }); S("#pz_Ke", { opacity: 1 }, t + 0.32); tl.fromTo("#pz_kei", { scale: 2.0, svgOrigin: "0 0" }, { scale: 1, svgOrigin: "0 0", duration: 0.18, ease: "power3.in", immediateRender: false }, t + 0.32); PF.punch(t + 0.48, 1.03); },
    brain: function (t) { S("#pz_Ke,#pz_ring", { opacity: 0 }, t - 0.02); S("#pz_gho", { opacity: 0 }, t + 0.2); S("#pz_Kb", { opacity: 1 }, t - 0.05); cam(t - 0.12, 0.34, 540, 700, 0.98, 540, 1010); fg(t - 0.12, 0.34, 0, 330, 1.05); X("pz_Kb", { ty: 0 }, t + 0.02, 0.4, "back.out(1.3)"); X("pz_kb_pu", { ty: 7 }, t + 0.3, 0.15); },
    puppet: function (t) {
      var up = function (a, d, l, r) { arms("pz_m", l, r, a, d, "back.out(1.6)"); };
      S("#pz_m_mo", { opacity: 1 }, t); [[-0.05, 0.18, 424, 366], [0.15, 0.18, 366, 424], [0.38, 0.16, 424, 380], [0.56, 0.18, 380, 424]].forEach(function (q) { PF.AT(".pz_n2", { y2: q[2] }, { y2: q[3] }, t + q[0], q[1], q[3] < q[2] ? "power2.out" : "power2.in"); }); X("pz_Kbb", { r: 6 }, t - 0.05, 0.2); X("pz_Kbb", { r: -6 }, t + 0.3, 0.3); X("pz_Kbb", { r: 0 }, t + 0.7, 0.25); X("pz_m", { ty: -60, r: -5 }, t - 0.05, 0.18, "power2.out"); X("pz_m", { ty: 0, r: 0 }, t + 0.15, 0.18, "power2.in"); X("pz_m", { ty: -46, r: 5 }, t + 0.38, 0.16, "power2.out"); X("pz_m", { ty: 0, r: 0 }, t + 0.56, 0.18, "power2.in");
      up(t - 0.05, 0.22, 74, 20); up(t + 0.34, 0.22, 20, 74); up(t + 0.72, 0.22, 48, 48); str(t - 0.05, 74, 20, 0.22); str(t + 0.34, 20, 74, 0.22); str(t + 0.72, 48, 48, 0.22);
    },
    night: function (t) {
      go(t - 0.06, "S", "iris", 540, 1100); S("#pz_lon", { opacity: 1 }, t - 0.06); var e = PF.at("b5", "off");
      X("pz_sbw", { ty: -900 }, t - 0.06, 0); X("pz_sbw", { ty: 0 }, PF.at("b5", "your") - 0.1, 0.32, "back.out(1.4)");
      for (var k = t - 0.05, z = 0; k < e - 0.3; k += 0.34, z++) { B.b.arm("R", z % 2 ? -70 : -150, k, 0.17, "power2.inOut"); B.b.arm("R", -112, k + 0.17, 0.17, "power2.inOut"); X("pz_kickr", { r: z % 2 ? 26 : -8 }, k, 0.17); X("pz_kickr", { r: 10 }, k + 0.17, 0.17); X("pzb_head", { r: z % 2 ? 5 : -5 }, k, 0.3); }
    },
    reach: function (t) { X("pz_lv", { ty: 40 }, t - 0.02, 0.16, "power2.out"); X("pz_lv", { ty: 12 }, t + 0.2, 0.14); X("pz_lv", { ty: 60 }, t + 0.36, 0.18, "power2.out"); X("pz_sbw", { sy: 0.92 }, t, 0.16); X("pz_sbw", { sy: 1.06 }, t + 0.2, 0.14); S("#pz_sb_ms", { opacity: 0 }, t); S("#pz_sb_mg,#pz_sb_br", { opacity: 1 }, t); trem("#pz_slg", t + 0.1, 0.5, 5); },
    off: function (t) {
      X("pz_lv", { ty: 392 }, t - 0.12, 0.17, "power3.in"); X("pz_sbw", { sy: 0.86 }, t + 0.05, 0.06); X("pz_sbw", { sy: 1 }, t + 0.12, 0.24, "back.out(2.4)"); S("#pz_lon", { opacity: 0 }, t + 0.05); S("#pz_lof", { opacity: 1 }, t + 0.05); shake(t + 0.05, 0.28, 12); PF.punch(t + 0.05, 1.04);
      B.b.arm("R", -4, t + 0.05, 0.26, "bounce.out"); X("pz_kickr", { r: 128 }, t + 0.05, 0.26, "power2.in"); S("#pz_kick", { opacity: 0 }, t + 0.32); X("pzb_head", { r: 0 }, t + 0.1, 0.2); S("#pz_sb_ms", { opacity: 1 }, t + 0.25); S("#pz_sb_mg,#pz_sb_br", { opacity: 0 }, t + 0.25); B.b.mouth("mSmile", t + 0.35);
    },
    still: function (t) {
      S("#pz_bub", { opacity: 1 }, t - 0.12); tl.fromTo("#pz_bubi", { scale: 0.1, svgOrigin: "236 1010" }, { scale: 1, svgOrigin: "236 1010", duration: 0.32, ease: "back.out(1.3)", immediateRender: false }, t - 0.12); X("pz_pan", { ty: -1150, r: -7 }, t - 0.2, 0.34, "power2.in"); var e = PF.seg("b6")[0];
      for (var k = t + 0.12, z = 0; k < e - 0.05; k += 0.36, z++) { var L = z % 2; B.c.arm(L ? "L" : "R", L ? -96 : -104, k, 0.1, "power2.out"); B.c.arm(L ? "L" : "R", L ? 30 : -40, k + 0.13, 0.18, "power2.inOut"); X("pzc_up", { r: L ? 7 : -3, tx: 40 }, k, 0.1, "power2.out"); X("pzc_up", { r: 0, tx: 0 }, k + 0.13, 0.18); X("pz_chi", { r: 14, tx: 30 }, k + 0.06, 0.1, "power2.out"); X("pz_chi", { r: 0, tx: 0 }, k + 0.18, 0.16); S("#pz_pow", { opacity: 1 }, k + 0.06); S("#pz_pow", { opacity: 0 }, k + 0.24); }
    },
    woke: function (t) { go(t - 0.05, "E", "cut"); X("pz_Er", { s: 0.8, tx: 0, ty: 180 }, t - 0.05, 0); face(B.a, t - 0.05, "eyesCl", "mSmile", 0, 0, 0, 0, 0.02); B.a.look(0, 0, t - 0.05, 0); S("#pz_zz", { opacity: 1 }, t - 0.05); },
    early: function (t) { S("#pz_zz", { opacity: 0 }, t); B.a.eyes("eyesN", t); B.a.mouth("mO", t); B.a.brows(-4, 4, -18, t, 0.08); X("pz_Er", { s: 0.86, ty: 170 }, t, 0.12, "back.out(2)"); X("pz_Er", { s: 0.8, ty: 180 }, t + 0.16, 0.3); S("#pz_bst", { opacity: 1 }, t); tl.fromTo("#pz_bst", { scale: 0.8, svgOrigin: "540 980" }, { scale: 1.15, svgOrigin: "540 980", duration: 0.4, ease: "power2.out", immediateRender: false }, t); O("#pz_bst", 1, 0, t + 0.28, 0.14); B.a.look(-14, 0, t + 0.6, 0.1); B.a.look(14, 0, t + 0.9, 0.1); },
    moff: function (t) { card("pz_t1", t - 0.06, -3); B.a.look(-14, -14, t + 0.05, 0.12); B.a.mouth("mWob", t + 0.1); B.a.brows(-12, 12, -6, t + 0.1, 0.12); PF.punch(t + 0.1, 1.03); },
    don: function (t) { card("pz_t2", t - 0.06, 3); B.a.look(14, -14, t + 0.05, 0.12); X("pz_nw", { tx: 0 }, t + 0.25, 0.7, "power2.out"); X("pz_n_h", { r: -16 }, t + 0.3, 0.8, "sine.inOut"); arms("pz_n", 40, 10, t + 0.3, 0.7, "sine.inOut"); B.a.look(18, 4, t + 0.55, 0.12); },
    named: function (t) {
      go(t - 0.06, "K", "iris", 540, 860); S("#pz_m_mo", { opacity: 0 }, t - 0.06); S("#pz_Kb", { opacity: 0 }, t - 0.06); X("pz_Kb", { ty: -1100 }, t - 0.06, 0); X("pz_m", { ty: 0, r: 0 }, t - 0.06, 0); arms("pz_m", 0, 0, t - 0.06); cam(t - 0.06, 0, 540, 740, 1.3, 540, 930); fg(t - 0.06, 0, 0, 262, 1.12); cam(t, 1.1, 540, 740, 1.37, 540, 945, "sine.inOut");
      S("#pz_Kn", { opacity: 1 }, t + 0.06); tl.fromTo("#pz_kni", { scale: 0.2, rotation: 9, svgOrigin: "0 0" }, { scale: 1, rotation: 0, svgOrigin: "0 0", duration: 0.32, ease: "back.out(2)", immediateRender: false }, t + 0.06);
      X("pz_m", { r: -3.5 }, t + 0.1, 0.45, "sine.inOut"); X("pz_m_h", { r: 11 }, t + 0.1, 0.45, "sine.inOut"); X("pz_m", { r: 2 }, t + 0.56, 0.45, "sine.inOut"); X("pz_m_h", { r: -9 }, t + 0.56, 0.45, "sine.inOut");
    },
    scary: function (t) {
      var u = PF.at("b7", "usually") - 0.14, k, z; X("pz_m", { r: 0, ty: -22 }, t - 0.08, 0.14, "power2.out"); X("pz_m", { ty: 0 }, t + 0.08, 0.16, "power2.in"); arms("pz_m", 146, 146, t - 0.08, 0.4, "back.out(1.7)"); cam(t - 0.08, 0.26, 540, 740, 1.44, 540, 988, "back.out(1.6)"); shake(t + 0.02, 0.2, 7);
      for (k = t + 0.1, z = 0; k < u - 0.1; k += 0.3, z++) X("pz_m_h", { r: z % 2 ? 9 : -9 }, k, Math.min(0.28, u - k), "sine.inOut");
    },
    flat: function (t) {
      arms("pz_m", 8, 8, t - 0.1, 0.16, "power2.in"); X("pz_m", { r: 5 }, t - 0.1, 0.08); X("pz_m", { r: -4 }, t - 0.02, 0.08); X("pz_m", { r: 0 }, t + 0.06, 0.06);
      tl.fromTo("#pz_mw", { scaleY: 1, svgOrigin: "540 1074" }, { scaleY: -0.27, svgOrigin: "540 1074", duration: 0.34, ease: "power3.in", immediateRender: false }, t + 0.12); tl.fromTo("#pz_mw", { scaleY: -0.27, svgOrigin: "540 1074" }, { scaleY: -0.2, svgOrigin: "540 1074", duration: 0.09, yoyo: true, repeat: 1, ease: "sine.out", immediateRender: false }, t + 0.46);
      shake(t + 0.46, 0.22, 9); S("#pz_du", { opacity: 0.9 }, t + 0.44); tl.fromTo("#pz_du", { scale: 0.6, svgOrigin: "540 1130" }, { scale: 1.5, svgOrigin: "540 1130", duration: 0.45, ease: "power2.out", immediateRender: false }, t + 0.44); O("#pz_du", 0.9, 0, t + 0.6, 0.3); cam(t + 0.3, 0.4, 540, 800, 1.24, 540, 700); fg(t + 0.3, 0.4, 0, 300, 1.12);
    },
    minutes: function (t) { O("#pz_Kn", 1, 0, t - 0.2, 0.12); cam(t - 0.14, 0.36, 112, 878, 2.35, 520, 850); fg(t - 0.14, 0.36, 480, 560, 1.3); for (var k = 0; k < 5; k++) { X("pz_ckm", { r: 6 * (k + 1) }, t + 0.2 + k * 0.11, 0.06, "power2.out"); S("#pz_ck" + k, { opacity: 1 }, t + 0.24 + k * 0.11); } },
    calm: function (t) { go(t - 0.06, "E", "iris", 540, 800); S("#pz_t1,#pz_t2", { opacity: 0 }, t - 0.06); X("pz_nw", { tx: 700 }, t - 0.06, 0); X("pz_Er", { s: 1.02, tx: 0, ty: 0 }, t - 0.06, 0); face(B.a, t - 0.06, "eyesN", "mWob", 0, -10, 10, -4, 0.02); B.a.look(0, 0, t - 0.06, 0); B.a.lids(0.22, t + 0.25, 0.35); B.a.mouth("mSmile", t + 0.4); B.a.brows(0, 0, 0, t + 0.25, 0.3); },
    breathe: function (t) { B.a.eyes("eyesCl", t - 0.05); X("pz_Eb", { ty: -46, sy: 1.02 }, t - 0.1, 0.55, "sine.inOut"); X("pza_float", { s: 2.3, ty: 496 }, t - 0.1, 0.55, "sine.inOut"); X("pz_Eb", { ty: 0, sy: 1 }, t + 0.5, 0.75, "sine.inOut"); X("pza_float", { s: 2.25, ty: 508 }, t + 0.5, 0.75, "sine.inOut"); B.a.mouth("mO", t + 0.45); S("#pz_puf", { opacity: 1 }, t + 0.46); X("pz_puf", { tx: 800, ty: 1078, s: 1.15 }, t + 0.46, 0.75, "power2.out"); O("#pz_puf", 1, 0, t + 0.96, 0.28); },
    finger: function (t) { go(t - 0.14, "F", "iris", 540, 900); X("pz_Fc", { s: 1.0 }, t - 0.14, 0); X("pz_Fc", { s: 1.06, ty: 20 }, t - 0.1, 1.0, "sine.inOut"); for (var k = 0; k < 3; k++) { X("pz_fi", { r: -5 }, t + 0.02 + k * 0.2, 0.1); X("pz_fi", { r: 4 }, t + 0.12 + k * 0.2, 0.1); } S("#pz_fw", { opacity: 1 }, t + 0.05); trem("#pz_fl0", t + 0.05, 0.55, 5); trem("#pz_fr0", t + 0.06, 0.55, 5); },
    rip: function (t) {
      [0, 1, 2].forEach(function (k) { var a = t + 0.1 + k * 0.13; tl.fromTo("#pz_fl" + k, { x: 0, y: 0, rotation: 0, svgOrigin: "-660 0" }, { x: -760, y: -120 + k * 200, rotation: -46, svgOrigin: "-660 0", duration: 0.42, ease: "power2.out", immediateRender: false }, a); tl.fromTo("#pz_fr" + k, { x: 0, y: 0, rotation: 0, svgOrigin: "660 0" }, { x: 760, y: -60 + k * 160, rotation: 48, svgOrigin: "660 0", duration: 0.42, ease: "power2.out", immediateRender: false }, a); shake(a, 0.12, 8); });
      S("#pz_Fy", { opacity: 1 }, t + 0.12); tl.fromTo("#pz_Fy", { clipPath: "circle(0px at 540px 960px)" }, { clipPath: "circle(1500px at 540px 960px)", duration: 0.36, ease: "power2.in", immediateRender: false }, t + 0.12); S("#pz_Fy", { clipPath: "none" }, t + 0.5);
      S("#pz_fc", { opacity: 1 }, t + 0.12); var r = PF.rnd(9); for (var k = 0; k < 16; k++) { var a = k * 0.3927 + r(), R = 480 + r() * 460; tl.fromTo("#pz_fc" + k, { x: 0, y: 0, rotation: 0, svgOrigin: "540 900" }, { x: R * Math.cos(a), y: R * Math.sin(a) + 160, rotation: 260 * (r() - 0.5), duration: 0.75, ease: "power2.out", immediateRender: false }, t + 0.14 + (k % 3) * 0.08); }
      for (k = 0; k < 4; k++) { X("pz_fi", { r: -17 }, t + 0.16 + k * 0.2, 0.1); X("pz_fi", { r: 9 }, t + 0.26 + k * 0.2, 0.1); } X("pz_Fh", { s: 1.05, ty: -20 }, t + 0.2, 0.2, "back.out(2)"); PF.punch(t + 0.2, 1.04);
    },
    morning: function (t) { go(t - 0.14, "M", "iris", 610, 900); S("#pz_t3,#pz_t4", { opacity: 1 }, t - 0.14); S("#pz_t3_i", { rotation: -3, svgOrigin: "0 0" }, t - 0.14); S("#pz_t4_i", { rotation: 3, svgOrigin: "0 0" }, t - 0.14); B.d.arm("L", 40, t - 0.14, 0); B.d.arm("R", -40, t - 0.14, 0); B.d.arm("L", 152, t + 0.02, 0.4, "back.out(1.4)"); B.d.arm("R", -152, t + 0.02, 0.4, "back.out(1.4)"); X("pzd_up", { sy: 1.05 }, t + 0.02, 0.35, "back.out(2)"); B.d.eyes("eyesHap", t + 0.1); B.d.mouth("mBig", t + 0.1); },
    free: function (t) { flip("pz_t3", true, t - 0.05); flip("pz_t4", false, t + 0.2); X("pzd_float", { ty: 124 }, t, 0.16, "power2.out"); X("pzd_float", { ty: 150 }, t + 0.18, 0.2, "power2.in"); X("pz_o_h", { r: 12 }, t + 0.1, 0.3); X("pz_bin", { r: -4 }, t + 0.1, 0.1); X("pz_bin", { r: 4 }, t + 0.22, 0.12); X("pz_bin", { r: 0 }, t + 0.36, 0.12); },
    loop: function (t) {
      var e = TOT - 0.36, z = e - 0.1; O("#pz_Mn", 0, 0.45, t - 0.05, 0.35); X("pz_op", { ty: -26 }, t + 0.18, 0.4, "back.out(1.6)"); X("pz_o_h", { r: -10 }, t + 0.18, 0.4); S("#pz_ngt", { opacity: 1 }, t + 0.1); O("#pz_sun", 1, 0, t - 0.05, 0.25); B.d.eyes("eyesN", t); B.d.lids(0, t, 0); B.d.lids(0.6, t + 0.15, 0.4); B.d.mouth("mO", t + 0.05); B.d.arm("L", 20, t + 0.1, 0.4); B.d.arm("R", -20, t + 0.1, 0.4); X("pzd_up", { sy: 1 }, t + 0.1, 0.3);
      k0(z); cur = "M"; go(e, "K", "iris", 540, 860);
      tl.fromTo("#hook", { clipPath: "circle(0px at 480px 740px)" }, { clipPath: "circle(1500px at 480px 740px)", duration: 0.26, ease: "power2.in", immediateRender: false }, e); S("#hook", { clipPath: "none" }, e + 0.28);
    }
  };
  function str(t, l, r, d) {                               // nitky idu za rukami
    var pt = function (a, m) { var q = a * Math.PI / 180, x = -59 * Math.cos(q) - 250 * Math.sin(q) - 96, y = -59 * Math.sin(q) + 250 * Math.cos(q) - 396; return [540 + m * 0.97 * x, 1074 + 0.97 * y]; }, a = pt(l, 1), b = pt(r, -1);
    PF.AT(".pz_n0", { x2: str.a ? str.a[0] : 392, y2: str.a ? str.a[1] : 930 }, { x2: a[0], y2: a[1] }, t, d, "back.out(1.6)"); PF.AT(".pz_n1", { x2: str.b ? str.b[0] : 688, y2: str.b ? str.b[1] : 930 }, { x2: b[0], y2: b[1] }, t, d, "back.out(1.6)"); str.a = a; str.b = b;
  }
  M.paral = function (t, mode, t1, o) { build(); if (A[mode]) A[mode](t, t1 || t + 2, o || {}); return null; };
})();
