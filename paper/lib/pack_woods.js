// pack_woods.js - momenty pre video 050 Lost In The Woods (hustý les, mapa GPS stopy, kruh so zaviazanymi ocami, hladaci, objatie stromu, pistalka, SOS baterkou)
// woods  "" = husty les od snimku 0 (hmla, kmene v troch hlbkach, koruny, chodnik, padajuce listy, luce svetla, vtaky v haku); bez dirty
//        "dark" = noc: tmave modre prekrytie, mesiac, svetlusky, hrdina stmavne (wdark)
// wlock  zamok medzi kartami A/B, okovy zacvaknu (wlock)
// wmap   velka karta zhora (wmap): "" = GPS stopa ide rovno, slnko svieti; "cloud" = mrak zakryje slnko; "loop" = stopa sa stoci do kruhu + "?";
//        "hide" = slnko zmizne; "last" = mapa hladania: X LAST SEEN + stitok PARK RANGERS; "wander" = bodka odide prec;
//        "beams" = hladaci svietia na X (prazdne); "snap" = bodka skoci spat na X, luce na nej, FOUND; "off"
// wblind "" = paska cez oci + chodza naslepo s rukami pred sebou (wblind); "loop" = vyrez vpravo: pohlad zhora, figurka chodi tesny kruh,
//        stopy sa prekryvaju (sam zmizne na konci vety); "ruler" = meter cez kruh + stitok "< 20 m"
// wtree  "" = hruby kmen vpravo pri hrdinovi (wtree); "hug" = objatie stromu (whug); "pin" = spendlik mapy padne k nohe (wpin)
// wgear  "whistle" = pistalka v ustach + 3 zvukove kruhy (wwhis); "yell" = karta: krik preskrtnuty + ENERGY plna (wyell); "energy" = pruh zablikne zeleno;
//        "light" = baterka v lavej ruke hore (wlight); "sos" = blikanie presne 3 kratke, 3 dlhe, 3 kratke + pas s bodkami a ciarkami (wsos)
// wend   "heli" = vrtulnik prileti, reflektor najde hrdinu, potom odleti (wheli, face)
// wface  vyraz tvare bez pohybu kamery (face)
// wlost  o.turns = pocet otociek hlavy (inak 4), o.qpos = polohy otaznikov [[x, y, rot], ...]
// wopen  "" = karty A/B pri hrdinovi od snimku 0 + naraz nadpisu (hook_do "@0.0"); "A"/"B" = karta pulzne, hrdina sa pozrie
// wtease arg = s; druhy hak: cervene X skace medzi kartami A/B, hrdina sa zlakne
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake, uid = H.uid, headPt = H.headPt;
  var INK = "#2b2320", RED = "#d9483b", GREEN = "#3fa35b", PAPER = "#fbf5ea";
  var SUIT = "#c9652b", SUITD = "#9c4b1e", SKIN = "#caa079", SKIND = "#a87f58", HAIR = "#3a2418";
  var NIGHT = "#0d1830";
  function TOT() { return PF.VO.total || 30; }
  function yoyoA(sel, a, b, per) {          // kmitanie atributu transform tam a spat cele video (perioda deli dlzku -> slucka)
    if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, { attr: { transform: a } }, { attr: { transform: b }, duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, 0);
  }
  function yoyoO(sel, a, b, per) {
    if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, { opacity: a }, { opacity: b, duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, 0);
  }
  function popIn(sel, t, r0, r1) { tl.fromTo(sel, { scale: 0.4, rotation: r0 || -8 }, { scale: 1, rotation: r1 === undefined ? -2 : r1, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t); }
  function slam(sel, t, org) { PF.O(sel, 0, 1, t, 0.04); tl.fromTo(sel, { scale: 2.4, svgOrigin: org }, { scale: 1, svgOrigin: org, duration: 0.15, ease: "power3.in", immediateRender: false }, t); }
  function faceSet(t, name) { R.setFace(t, name); R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function moveAlong(sel, pts, t0, dur, rot) {  // bodka ide po lomenej ciare rovnomernou rychlostou (retaz kratkych tweenov)
    var L = [0], i, tot;
    for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    tot = L[L.length - 1] || 1;
    var tr = function (k) { var s = "translate(" + pts[k][0].toFixed(1) + " " + pts[k][1].toFixed(1) + ")";
      if (rot) { var a = k < pts.length - 1 ? k : k - 1, ang = Math.atan2(pts[a + 1][1] - pts[a][1], pts[a + 1][0] - pts[a][0]) * 180 / Math.PI + 90; s += " rotate(" + ang.toFixed(1) + ")"; }
      return s; };
    PF.S(sel, { attr: { transform: tr(0) } }, t0);
    for (i = 1; i < pts.length; i++) {
      var ta = t0 + dur * L[i - 1] / tot, d = Math.max(0.001, dur * (L[i] - L[i - 1]) / tot);
      tl.fromTo(sel, { attr: { transform: tr(i - 1) } }, { attr: { transform: tr(i) }, duration: d, ease: "none", immediateRender: false }, ta);
    }
    return L.map(function (q) { return q / tot; });
  }
  function dpath(pts) { return "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L"); }
  function bez(p0, p1, p2, p3, n) { var out = [], i; for (i = 0; i <= n; i++) { var u = i / n, v = 1 - u;
    out.push([v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]); } return out; }

  // ================= LES (pozadie od snimku 0)
  function trunk(x, w, y0, y1, col, hi, bark, seed) {
    var l = x - w / 2, r = x + w / 2, s = "", i, rr = PF.rnd(seed || Math.round(x * 7 + w));
    s += '<path d="M' + (l + w * 0.08).toFixed(1) + ' ' + y0 + ' L' + l.toFixed(1) + ' ' + (y1 - w * 0.55).toFixed(1) + ' Q' + (l - w * 0.2).toFixed(1) + ' ' + (y1 - w * 0.1).toFixed(1) + ' ' + (l - w * 0.62).toFixed(1) + ' ' + (y1 + 4) +
      ' L' + (r + w * 0.62).toFixed(1) + ' ' + (y1 + 4) + ' Q' + (r + w * 0.2).toFixed(1) + ' ' + (y1 - w * 0.1).toFixed(1) + ' ' + r.toFixed(1) + ' ' + (y1 - w * 0.55).toFixed(1) + ' L' + (r - w * 0.08).toFixed(1) + ' ' + y0 + ' Z" fill="' + col + '"/>';
    if (hi) s += '<path d="M' + (l + w * 0.14).toFixed(1) + ' ' + y0 + ' L' + (l + w * 0.1).toFixed(1) + ' ' + (y1 - w * 0.6).toFixed(1) + ' L' + (l + w * 0.32).toFixed(1) + ' ' + (y1 - w * 0.6).toFixed(1) + ' L' + (l + w * 0.34).toFixed(1) + ' ' + y0 + ' Z" fill="' + hi + '" opacity="0.45"/>';
    if (bark) { var b = ""; for (i = 0; i < Math.round((y1 - y0) / 70); i++) { var bx = l + w * (0.25 + rr() * 0.55), by = y0 + 40 + rr() * (y1 - y0 - 120), bl = 40 + rr() * 70;
        b += "M" + bx.toFixed(0) + " " + by.toFixed(0) + " q" + (w * 0.06).toFixed(0) + " " + (bl / 2).toFixed(0) + " 0 " + bl.toFixed(0) + " "; }
      s += '<path d="' + b + '" fill="none" stroke="' + bark + '" stroke-width="' + Math.max(3, w * 0.05).toFixed(1) + '" stroke-linecap="round" opacity="0.7"/>'; }
    return s;
  }
  function crown(x, y, r, col, hi) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/><circle cx="' + (x - r * 0.55) + '" cy="' + (y + r * 0.25) + '" r="' + (r * 0.72) + '" fill="' + col + '"/>' +
      '<circle cx="' + (x + r * 0.6) + '" cy="' + (y + r * 0.2) + '" r="' + (r * 0.7) + '" fill="' + col + '"/>' + (hi ? '<circle cx="' + (x - r * 0.2) + '" cy="' + (y - r * 0.3) + '" r="' + (r * 0.45) + '" fill="' + hi + '" opacity="0.5"/>' : "");
  }
  function fern(x, y, k, col, flip) {
    var f = flip ? -1 : 1, s = "", i;
    for (i = 0; i < 5; i++) { var a = (-70 + i * 32) * Math.PI / 180, L = (110 + (i % 2) * 30) * k, ex = x + f * Math.sin(a) * L, ey = y - Math.cos(a) * L * 0.9;
      s += '<path d="M' + x + ' ' + y + ' Q' + ((x + ex) / 2 + f * 10 * k).toFixed(0) + ' ' + ((y + ey) / 2 - 30 * k).toFixed(0) + ' ' + ex.toFixed(0) + ' ' + ey.toFixed(0) + '" fill="none" stroke="' + col + '" stroke-width="' + (16 * k).toFixed(1) + '" stroke-linecap="round"/>'; }
    return s;
  }
  function buildWoods() {
    if (st.wd) return st.wd;
    var Hh = C().hero, p = Hh.p, m = "", i, rr = PF.rnd(5001);
    UI();
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_woodsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cba4"/><stop offset="0.6" stop-color="#d6e6c8"/><stop offset="1" stop-color="#e8efd8"/></linearGradient>' +
      '<linearGradient id="mo_woodsGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7e8f52"/><stop offset="0.35" stop-color="#5f6e3a"/><stop offset="1" stop-color="#2f3a20"/></linearGradient>' +
      '<linearGradient id="mo_woodsSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0" stop-opacity="0.55"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="mo_woodsNg" gradientUnits="userSpaceOnUse" x1="0" y1="-700" x2="0" y2="2600"><stop offset="0" stop-color="' + NIGHT + '" stop-opacity="0.82"/><stop offset="0.6" stop-color="' + NIGHT + '" stop-opacity="0.8"/><stop offset="0.72" stop-color="' + NIGHT + '" stop-opacity="0.42"/><stop offset="1" stop-color="' + NIGHT + '" stop-opacity="0.3"/></linearGradient>' +
      '<linearGradient id="mo_woodsBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7b8" stop-opacity="0.95"/><stop offset="1" stop-color="#fff7b8" stop-opacity="0"/></linearGradient>');
    m += '<rect x="-600" y="-700" width="2280" height="2100" fill="url(#mo_woodsSky)"/>';
    // vzdialene kmene (bledé v hmle)
    var far = "";
    for (i = 0; i < 18; i++) { var fx = -300 + i * 95 + rr() * 50, fw = 22 + rr() * 22; far += trunk(fx, fw, -400, 1290, "#a3bb9c", null, null); }
    m += '<g>' + far + '</g>';
    m += '<g fill="#9cba90">' + [[-200, 60], [80, -20], [330, 40], [600, -30], [860, 30], [1120, -10], [1360, 50]].map(function (q) { return crown(q[0], q[1], 150, "#9cba90"); }).join("") + '</g>';
    // luce svetla
    m += '<g id="mo_woodsSh">' + [[640, 220], [860, 160], [1040, 200]].map(function (q) { return '<path d="M' + q[0] + ' -200 L' + (q[0] + q[1]) + ' -200 L' + (q[0] - 380 + q[1] * 0.5) + ' 1420 L' + (q[0] - 520) + ' 1420 Z" fill="url(#mo_woodsSh)"/>'; }).join("") + '</g>';
    // stredne kmene
    var mid = "";
    [[-120, 70], [170, 64], [330, 52], [700, 58], [760, 74], [1000, 66], [1240, 80]].forEach(function (q, k) { mid += trunk(q[0], q[1], -400, 1330, "#7c6a52", "#a08a6c", "#5e4f3c", 300 + k); });
    m += '<g>' + mid + '</g>';
    m += '<g>' + [[-150, -40], [150, -90], [420, -60], [700, -100], [960, -50], [1230, -80]].map(function (q) { return crown(q[0], q[1], 190, "#6f9a5c", "#8fbb73"); }).join("") + '</g>';
    // zem, chodnik, kamene, kriky
    m += '<path d="M-600 1300 C -200 1270 300 1282 540 1290 C 800 1282 1300 1270 1680 1300 V2600 H-600 Z" fill="url(#mo_woodsGr)"/>';
    m += '<path d="M330 2100 C 420 1760 520 1460 560 1300 L 600 1300 C 650 1460 760 1760 880 2100 Z" fill="#a98d5f" opacity="0.75"/>';
    m += '<path d="M470 2100 C 520 1760 560 1460 572 1300" fill="none" stroke="#c3a774" stroke-width="10" opacity="0.5"/>';
    var lit = ""; for (i = 0; i < 60; i++) { var lx = -300 + rr() * 1680, ly = 1310 + rr() * 260, lc = ["#b8742c", "#d49a3a", "#8a5a2a", "#9aa64a"][i % 4];
      lit += '<ellipse cx="' + lx.toFixed(0) + '" cy="' + ly.toFixed(0) + '" rx="' + (6 + rr() * 6).toFixed(1) + '" ry="' + (3 + rr() * 3).toFixed(1) + '" fill="' + lc + '" opacity="0.8"/>'; }
    m += '<g>' + lit + '</g>';
    m += '<g filter="url(#cut)">' + fern(240, 1340, 0.9, "#4f7d3a") + fern(320, 1330, 0.7, "#5f8f45", true) + fern(820, 1338, 0.95, "#4f7d3a", true) + fern(740, 1325, 0.7, "#5f8f45") +
      '<ellipse cx="150" cy="1380" rx="60" ry="30" fill="#8d8a80"/><ellipse cx="140" cy="1370" rx="40" ry="16" fill="#a9a69b"/>' +
      '<path d="M936 1392 q0 -40 26 -44 q26 4 26 44 z" fill="#d9483b"/><circle cx="952" cy="1362" r="5" fill="#fbf5ea"/><circle cx="970" cy="1372" r="4" fill="#fbf5ea"/><rect x="954" y="1390" width="16" height="22" rx="6" fill="#efe3c8"/></g>';
    // blizke kmene za hrdinom (velke)
    m += '<g filter="url(#cut)"><g id="mo_woodsNrL">' + trunk(110, 190, -500, 1462, "#5b4331", "#7d5f45", "#3f2e21", 901) + '</g><g id="mo_woodsNrR">' + trunk(960, 200, -500, 1462, "#56402f", "#7a5c42", "#3d2c20", 902) + '</g></g>';
    // vrchne koruny (tmave, kyvaju sa)
    var cn = "";
    [[-160, -120, 260], [140, -170, 250], [420, -210, 230], [660, -190, 240], [900, -150, 260], [1180, -130, 250], [30, 120, 150], [1010, 110, 160]].forEach(function (q) { cn += crown(q[0], q[1], q[2], "#3f6b3a", "#5a8a4a"); });
    m += '<g id="mo_woodsCn">' + cn + '</g>';
    // padajuce listy (za postavou)
    var lf = "", L = [];
    for (i = 0; i < 16; i++) { var x0 = -80 + rr() * 1240, dr = (rr() - 0.5) * 260, q0 = rr(), r0 = rr() * 360, P = PF.loopPeriod(5.5 + rr() * 3.5), col = ["#e0892c", "#f2b632", "#c9652b", "#8fae3f"][i % 4];
      L.push([x0, dr, q0, r0, P]);
      lf += '<g id="mo_woodsLf' + i + '"><path d="M0 -14 C 12 -8 12 8 0 14 C -12 8 -12 -8 0 -14 Z" fill="' + col + '"/><path d="M0 -12 V12" stroke="#7a4a1a" stroke-width="2"/></g>'; }
    m += '<g>' + lf + '</g>';
    // vtaky (preletia v haku)
    m += '<g id="mo_woodsBd" opacity="0" fill="none" stroke="#2f3a2c" stroke-width="7" stroke-linecap="round">' +
      '<path id="mo_woodsBd0" d="M-30 0 Q -15 -18 0 0 Q 15 -18 30 0"/><path id="mo_woodsBd1" transform="translate(70 34) scale(0.8)" d="M-30 0 Q -15 -18 0 0 Q 15 -18 30 0"/></g>';
    // noc (skryta)
    var ff = ""; for (i = 0; i < 9; i++) ff += '<circle id="mo_woodsFf' + i + '" cx="' + (40 + rr() * 1000).toFixed(0) + '" cy="' + (700 + rr() * 650).toFixed(0) + '" r="7" fill="#f6f08a"/>';
    m += '<g id="mo_woodsNt" opacity="0"><rect x="-600" y="-700" width="2280" height="3300" fill="url(#mo_woodsNg)"/>' +
      '<circle cx="800" cy="300" r="120" fill="url(#gSun)" opacity="0.45"/><circle cx="800" cy="300" r="52" fill="#f6f1dc"/><circle cx="782" cy="286" r="10" fill="#dcd4b8"/><circle cx="816" cy="318" r="7" fill="#dcd4b8"/>' +
      '<g opacity="0.9">' + ff + '</g></g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_woodsBack">' + m + '</g>');
    // popredie: obrie rozmazane kmene na krajoch + paprade v dolnych rohoch
    var F = trunk(-30, 170, -700, 2300, "#3b2c22", null, null) + trunk(1120, 180, -700, 2300, "#37291f", null, null) + fern(60, 1990, 1.6, "#2f5a2c") + fern(1030, 1990, 1.5, "#2f5a2c", true);
    PF.add("F", '<g id="mo_woodsF" filter="url(#dof)">' + F + '<g id="mo_woodsFn" opacity="0">' + F.replace(/fill="#[0-9a-f]{6}"/g, 'fill="' + NIGHT + '"').replace(/stroke="#[0-9a-f]{6}"/g, 'stroke="' + NIGHT + '"') + '</g></g>');
    // pohyb
    yoyoA("#mo_woodsCn", "translate(-12 0)", "translate(12 4)", 7);
    yoyoO("#mo_woodsSh", 1, 0.35, 4.4);
    for (i = 0; i < 9; i++) yoyoO("#mo_woodsFf" + i, 1, 0.1, 1.2 + (i % 4) * 0.35);
    var T = PF.VO.total;
    L.forEach(function (q, j) {             // tri useky: zo startu dole, cele kola, zhora do startu -> posledny snimok = prvy
      var sel = "#mo_woodsLf" + j, P = q[4], k = Math.max(0, Math.round(T / P) - 1),
        pos = function (y) { return "translate(" + (q[0] + q[1] * (y + 80) / 1700).toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (q[3] + (y + 80) * 0.4).toFixed(1) + ")"; },
        y0 = -80 + q[2] * 1700, a = P * (1 - q[2]);
      tl.set(sel, { attr: { transform: pos(y0) } }, 0);
      if (!(T > 0)) return;
      tl.fromTo(sel, { attr: { transform: pos(y0) } }, { attr: { transform: pos(1620) }, duration: Math.max(0.01, a), ease: "none", immediateRender: false }, 0);
      if (k > 0) tl.fromTo(sel, { attr: { transform: pos(-80) } }, { attr: { transform: pos(1620) }, duration: P, ease: "none", repeat: k - 1, immediateRender: false }, a);
      tl.fromTo(sel, { attr: { transform: pos(-80) } }, { attr: { transform: pos(y0) }, duration: Math.max(0.01, P * q[2]), ease: "none", immediateRender: false }, a + k * P);
    });
    if (T > 0) {                             // vtaky preletia cez medzeru v korunach (0.3 - 3.3 s), mimo obraz na zaciatku aj na konci
      PF.S("#mo_woodsBd", { opacity: 1 }, 0.3);
      tl.fromTo("#mo_woodsBd", { attr: { transform: "translate(-160 470)" } }, { attr: { transform: "translate(1260 380)" }, duration: 3.0, ease: "none", immediateRender: false }, 0.3);
      tl.fromTo("#mo_woodsBd0,#mo_woodsBd1", { attr: { d: "M-30 0 Q -15 -18 0 0 Q 15 -18 30 0" } }, { attr: { d: "M-30 -6 Q -15 14 0 0 Q 15 14 30 -6" }, duration: 0.14, ease: "sine.inOut", yoyo: true, repeat: 19, immediateRender: false }, 0.3);
      PF.S("#mo_woodsBd", { opacity: 0 }, 3.3);
    }
    st.wd = { dark: false };
    return st.wd;
  }
  M.woods = function (t, mode, t1, o) {
    o = o || {}; var S = buildWoods(), Hh = C().hero;
    if (mode === "dark") {
      if (S.dark) return null;
      PF.O("#mo_woodsNt", 0, 1, t, 0.6); PF.O("#mo_woodsFn", 0, 0.8, t, 0.6);
      Hh.tint("#3b4a7a", 0, 0.3, t, 0.6);
      if (st.wtk) PF.O("#mo_woodsTkN", 0, 0.62, t, 0.6);
      S.dark = true;
      R.dirty("wdark", function (tt, d) { var q = d ? 0.4 : 0.01; if (!S.dark) return;
        PF.O("#mo_woodsNt", 1, 0, tt, q); PF.O("#mo_woodsFn", 0.8, 0, tt, q); Hh.tint("#3b4a7a", 0.3, 0, tt, q);
        if (st.wtk) PF.O("#mo_woodsTkN", 0.62, 0, tt, q); S.dark = false; });
      return null;
    }
    return null;                            // "" = postavit od snimku 0
  };
  // ================= HAK: stratil sa (otaca sa, otazniky, kmene sa zatvaraju) - vsetko sa vrati do konca haku
  M.wlost = function (t, arg, t1, o) {
    o = o || {}; buildWoods(); var Hh = C().hero, p = Hh.p, u = UI(), T1 = t1 || 3.2, i;
    var dC = Math.max(0.6, (T1 - t - 0.2) / 2);
    tl.fromTo("#mo_woodsNrL", { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(80 0)" }, duration: dC, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t);
    tl.fromTo("#mo_woodsNrR", { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(-80 0)" }, duration: dC, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t);
    var seq = [[-1, 0], [1, 0.55], [-1, 1.1], [1, 1.65], [0, 2.25]];
    if (o.turns) seq = seq.slice(0, o.turns).concat([[0, seq[o.turns][1]]]);   // otvorenie 20.12.: menej otociek, pohlady na karty riesi wopen
    seq.forEach(function (q) { var s = q[0], tt = t + q[1]; if (tt > T1 - 0.3) return;
      Hh.look(s * 16, -3, tt, 0.15); PF.X(p + "head", { r: s * 8 }, tt, 0.22, "power2.out"); Hh.move(s * -22, 0, s * -3, tt, 0.28, "power2.inOut"); });
    if (!st.wq) {
      var html = "";
      (o.qpos || [[70, 560, -14], [860, 640, 12], [130, 930, -8], [840, 1010, 10]]).forEach(function (q, k) {
        html += '<div id="mo_woodsQ' + k + '" style="position:absolute;left:' + q[0] + 'px;top:' + q[1] + 'px;width:170px;height:200px;opacity:0">' +
          '<svg viewBox="0 0 170 200" style="position:absolute;left:0;top:0;width:170px;height:200px;overflow:visible"><g id="mo_woodsQ' + k + 'In"><text x="85" y="170" style="font-family:Pop;font-weight:600;font-size:190px;text-anchor:middle;fill:' + RED + ';stroke:' + PAPER + ';stroke-width:16px;paint-order:stroke">?</text></g></svg></div>'; });
      u.insertAdjacentHTML("beforeend", html); st.wq = true;
    }
    for (i = 0; i < 4; i++) {
      var tq = t + 0.1 + i * 0.45, rot = [-14, 12, -8, 10][i], tout = T1 - 0.5;
      PF.O("#mo_woodsQ" + i, 0, 1, tq, 0.05);
      tl.fromTo("#mo_woodsQ" + i + "In", { scale: 0.2, rotation: rot * 2, svgOrigin: "85 120" }, { scale: 1, rotation: rot, svgOrigin: "85 120", duration: 0.3, ease: "back.out(2.6)", immediateRender: false }, tq);
      var nw = Math.max(1, Math.floor((tout - tq - 0.35) / 0.4));
      tl.fromTo("#mo_woodsQ" + i + "In", { rotation: rot, svgOrigin: "85 120" }, { rotation: -rot, svgOrigin: "85 120", duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 2 * nw - 1, immediateRender: false }, tq + 0.32);
      PF.O("#mo_woodsQ" + i, 1, 0, tout, 0.2);
    }
    PF.punch(t + 1.0, 1.03);
    return null;
  };

  // ================= CHODZA: hrdina kraca, kmene a listie ubiehaju dozadu, karta B sa trasie
  M.wwalk = function (t, arg, t1, o) {
    o = o || {}; buildWoods(); var Hh = C().hero, p = Hh.p, a0 = C().arms0, i;
    var te = Math.min(t + (+arg || 1.8), (t1 || t + 3) - 0.3), dur = te - t;
    var tr = Hh.run(t, te, 0.5, 30, -30, 0.24);
    Hh.arm("L", a0[0], tr, 0.2); Hh.arm("R", a0[1], tr, 0.2);
    if (st.ww === undefined) { document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_woodsWk"></g>'); st.ww = 0; }
    var box = document.getElementById("mo_woodsWk"), N = Math.max(2, Math.floor((dur - 0.5) / 0.38) + 1);
    var pos = function (x, x0, sc) { return "translate(" + x.toFixed(1) + " 1462) scale(" + sc.toFixed(3) + ") translate(" + (-x0) + " -1462)"; };
    for (i = 0; i < N; i++) {
      var side = i % 2 ? 1 : -1, x0 = side > 0 ? 700 : 380, x1 = side > 0 ? 1180 : -100, id = "mo_woodsWt" + (st.ww++), tk = t + i * 0.38, dd = Math.min(0.9, te + 0.25 - tk);
      if (dd < 0.3) break;
      box.insertAdjacentHTML("beforeend", '<g id="' + id + '" opacity="0" filter="url(#cut)" transform="' + pos(x0, x0, 0.35) + '">' + trunk(x0, 260, -900, 1462, "#7a5638", "#9c7450", "#4a3424", 960 + i) + '</g>');
      PF.O("#" + id, 0, 1, tk, 0.08);
      tl.fromTo("#" + id, { attr: { transform: pos(x0, x0, 0.35) } }, { attr: { transform: pos(x1, x0, 1.7) }, duration: dd, ease: "power2.in", immediateRender: false }, tk);
      PF.O("#" + id, 1, 0, tk + dd - 0.2, 0.2);
    }
    for (i = 0; i < 8; i++) {               // listie na chodniku ubieha k horizontu
      var lid = "mo_woodsWl" + (st.ww++), lx = 470 + (i % 4) * 45 - 70, tl0 = t + i * 0.09, rep = Math.max(1, Math.floor((te - tl0) / 0.6));
      box.insertAdjacentHTML("beforeend", '<ellipse id="' + lid + '" cx="0" cy="0" rx="22" ry="9" fill="' + ["#b8742c", "#d49a3a", "#8a5a2a", "#9aa64a"][i % 4] + '" opacity="0"/>');
      PF.S("#" + lid, { opacity: 0.95 }, tl0);
      tl.fromTo("#" + lid, { attr: { transform: "translate(" + (lx + (lx - 540) * 1.2).toFixed(0) + " 1960) scale(2.2)" } }, { attr: { transform: "translate(" + lx + " 1330) scale(0.5)" }, duration: 0.6, ease: "power1.in", repeat: rep - 1, immediateRender: false }, tl0);
      PF.S("#" + lid, { opacity: 0 }, tl0 + rep * 0.6);
    }
    var tw = t + Math.min(0.75, dur * 0.4);
    tl.fromTo("#mo_chB", { rotation: 3, scale: 1 }, { rotation: -10, scale: 1.14, duration: 0.09, ease: "sine.inOut", yoyo: true, repeat: 5, immediateRender: false }, tw);
    return "body";
  };

  M.wface = function (t, name, t1, o) { faceSet(t, name || "smile"); return null; };

  // ================= ZAMOK medzi kartami
  M.wlock = function (t, mode, t1, o) {
    o = o || {}; var u = UI();
    if (!st.wl) {
      u.insertAdjacentHTML("beforeend", '<div id="mo_woodsLk" style="position:absolute;left:440px;top:' + (o.y || 214) + 'px;width:200px;height:220px;opacity:0">' +
        '<svg viewBox="0 0 200 220" style="position:absolute;left:0;top:0;width:200px;height:220px;overflow:visible"><g id="mo_woodsLkIn">' +
        '<g id="mo_woodsLkS"><path d="M58 112 V70 a42 42 0 0 1 84 0 V112" fill="none" stroke="#5a6470" stroke-width="22" stroke-linecap="round"/><path d="M58 112 V70 a42 42 0 0 1 84 0 V112" fill="none" stroke="#aab4bf" stroke-width="9" stroke-linecap="round"/></g>' +
        '<rect x="30" y="100" width="140" height="108" rx="20" fill="#f2b632" stroke="' + INK + '" stroke-width="8"/><rect x="44" y="110" width="20" height="88" rx="8" fill="#ffffff" opacity="0.4"/>' +
        '<circle cx="100" cy="146" r="15" fill="' + INK + '"/><path d="M100 150 V180" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/></g></svg></div>');
      st.wl = { on: false };
    }
    PF.S("#mo_woodsLkS", { attr: { transform: "translate(0 -46)" } }, t - 0.01);
    PF.O("#mo_woodsLk", 0, 1, t, 0.05);
    tl.fromTo("#mo_woodsLkIn", { scale: 0.3, rotation: -14, svgOrigin: "100 150" }, { scale: 1, rotation: 0, svgOrigin: "100 150", duration: 0.28, ease: "back.out(2.2)", immediateRender: false }, t);
    tl.fromTo("#mo_woodsLkS", { attr: { transform: "translate(0 -46)" } }, { attr: { transform: "translate(0 0)" }, duration: 0.1, ease: "power3.in", immediateRender: false }, t + 0.32);
    tl.fromTo("#mo_woodsLkIn", { rotation: 0, svgOrigin: "100 150" }, { rotation: 7, svgOrigin: "100 150", duration: 0.06, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 0.42);
    PF.punch(t + 0.42, 1.03); shake(t + 0.42, 0.18, 7);
    // potom jemne kyvanie (obmedzene do konca zaberu)
    var te = Math.min((t1 || t + 3) - 0.2, t + 3), n = Math.max(1, Math.floor((te - t - 0.8) / 0.5));
    if (te - t > 1.2) tl.fromTo("#mo_woodsLkIn", { rotation: 0, svgOrigin: "100 20" }, { rotation: 4, svgOrigin: "100 20", duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t + 0.7);
    st.wl.on = true;
    R.dirty("wlock", function (tt, d) { if (st.wl.on) PF.O("#mo_woodsLk", 1, 0, Math.max(tt, t + 0.1), d ? 0.15 : 0.01); st.wl.on = false; });
    return null;
  };

  // ================= MAPA ZHORA (velka karta)
  function crowns(seed, cols, n, W, Hh) {
    var rr = PF.rnd(seed), a = [], i;
    for (i = 0; i < n; i++) a.push([rr() * (W + 80) - 40, rr() * (Hh + 80) - 40, 38 + rr() * 42, cols[i % cols.length]]);
    a.sort(function (x, y) { return x[1] - y[1]; });
    return a.map(function (q) { return '<circle cx="' + q[0].toFixed(0) + '" cy="' + q[1].toFixed(0) + '" r="' + q[2].toFixed(0) + '" fill="' + q[3] + '"/><circle cx="' + (q[0] - q[2] * 0.25).toFixed(0) + '" cy="' + (q[1] - q[2] * 0.25).toFixed(0) + '" r="' + (q[2] * 0.45).toFixed(0) + '" fill="#ffffff" opacity="0.12"/>'; }).join("");
  }
  var GPS = (function () {                  // stopa: rovno hore, potom spirala (1.6 kola, polomer klesa)
    var pts = [], i, c = [585, 575], r0 = 125, a0 = Math.atan2(640 - c[1], 470 - c[0]);
    for (i = 0; i <= 8; i++) pts.push([470, 960 - i * 40]);
    var ns = pts.length - 1;
    for (i = 1; i <= 80; i++) { var u = i / 80, a = a0 + u * Math.PI * 2 * 1.6, r = r0 - 30 * u; pts.push([c[0] + 18 * u + r * Math.cos(a), c[1] - 10 * u + r * Math.sin(a)]); }
    var L = [0]; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts: pts, ns: ns, f: L[ns] / L[L.length - 1] };
  })();
  var XS = [470, 520];                      // X LAST SEEN
  var WANDER = bez(XS, [560, 430], [520, 330], [640, 300], 14).concat(bez([640, 300], [740, 270], [700, 180], [820, 170], 12).slice(1));
  var SEEK = [[150, 900, 0], [470, 965, 0], [790, 900, 0]];
  SEEK.forEach(function (q) { q[2] = Math.atan2(XS[0] - q[0], q[1] - XS[1]) * 180 / Math.PI; });
  function mapBuild() {
    if (st.wm) return st.wm;
    var u = UI(), s = "", i, W = 940, Hh = 1020;
    s += '<defs><clipPath id="mo_woodsMc"><rect x="0" y="0" width="' + W + '" height="' + Hh + '" rx="20"/></clipPath></defs><g clip-path="url(#mo_woodsMc)">';
    // --- GPS mapa
    var rays = ""; for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; rays += "M" + (820 + 66 * Math.cos(a)).toFixed(1) + " " + (120 + 66 * Math.sin(a)).toFixed(1) + " L" + (820 + 96 * Math.cos(a)).toFixed(1) + " " + (120 + 96 * Math.sin(a)).toFixed(1) + " "; }
    var gd = dpath(GPS.pts);
    s += '<g id="mo_woodsMg"><rect width="' + W + '" height="' + Hh + '" fill="#4c7a40"/>' + crowns(711, ["#3f6b3a", "#5d8f4c", "#6fa257", "#2f5a33", "#4f8444"], 120, W, Hh) +
      '<g id="mo_woodsMdm" opacity="0"><rect width="' + W + '" height="' + Hh + '" fill="#1d2a33" opacity="0.4"/></g>' +
      '<path id="mo_woodsMtO" d="' + gd + '" fill="none" stroke="' + INK + '" stroke-opacity="0.45" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="100"/>' +
      '<path id="mo_woodsMtW" d="' + gd + '" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="100"/>' +
      '<circle cx="470" cy="960" r="18" fill="' + GREEN + '" stroke="#ffffff" stroke-width="6"/>' +
      '<g id="mo_woodsMd" transform="translate(470 960)"><circle r="36" fill="' + SUIT + '" stroke="#ffffff" stroke-width="7"/><circle cy="-2" r="22" fill="' + HAIR + '"/></g>' +
      '<text id="mo_woodsMq" x="600" y="610" style="font-family:Pop;font-weight:600;font-size:120px;text-anchor:middle;fill:' + RED + ';stroke:' + PAPER + ';stroke-width:14px;paint-order:stroke" opacity="0">?</text>' +
      '<g id="mo_woodsMs"><circle cx="820" cy="120" r="120" fill="url(#gSun)"/><g id="mo_woodsMr"><path d="' + rays + '" stroke="#ffd54a" stroke-width="12" stroke-linecap="round"/></g>' +
      '<circle cx="820" cy="120" r="54" fill="#ffd54a" stroke="#f2a93b" stroke-width="7"/></g>' +
      '<g id="mo_woodsMcl"><g id="mo_woodsMclIn"><path d="M690 168 c-46 0 -56 -58 -10 -70 c0 -50 66 -66 92 -30 c22 -44 104 -36 108 20 c46 -4 60 66 10 80 Z" fill="#eef2f6" stroke="#9aa7b4" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M716 130 c10 -18 34 -22 48 -10" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/></g></g>' +
      '<g><rect x="26" y="26" width="276" height="70" rx="12" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<text x="164" y="74" style="font-family:Hand;font-weight:700;font-size:40px;letter-spacing:3px;text-anchor:middle;fill:' + INK + '">GPS TRACK</text></g></g>';
    // --- mapa hladania
    var wd = dpath(WANDER), beams = "", seekers = "";
    SEEK.forEach(function (q, k) {
      var L = k === 1 ? 470 : 520;
      beams += '<path id="mo_woodsSb' + k + '" d="M' + q[0] + ' ' + (q[1] - 20) + ' L' + (q[0] - 95) + ' ' + (q[1] - L) + ' Q' + q[0] + ' ' + (q[1] - L - 34) + ' ' + (q[0] + 95) + ' ' + (q[1] - L) + ' Z" fill="#fff3a0" opacity="0"/>';
      seekers += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="30" fill="#f2c21b" stroke="' + INK + '" stroke-width="6"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="13" fill="#d99a00"/>';
    });
    s += '<g id="mo_woodsSg" opacity="0"><rect width="' + W + '" height="' + Hh + '" fill="#2c4a33"/>' + crowns(733, ["#2f5a33", "#3f6b3a", "#25472b", "#4a7a44"], 120, W, Hh) +
      '<rect width="' + W + '" height="' + Hh + '" fill="#0e1a2b" opacity="0.35"/>' +
      '<path id="mo_woodsSt" d="' + wd + '" fill="none" stroke="#fbf5ea" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="100" opacity="0.9"/>' +
      '<g style="mix-blend-mode:screen">' + beams + '</g>' +
      '<g id="mo_woodsSx"><path d="M412 462 L528 578 M528 462 L412 578" stroke="' + PAPER + '" stroke-width="44" stroke-linecap="round"/><path d="M412 462 L528 578 M528 462 L412 578" stroke="' + RED + '" stroke-width="26" stroke-linecap="round"/></g>' +
      '<g><rect x="320" y="612" width="300" height="70" rx="12" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="6"/>' +
      '<text x="470" y="662" style="font-family:Pop;font-weight:600;font-size:44px;text-anchor:middle;fill:' + RED + '">LAST SEEN</text></g>' +
      '<g id="mo_woodsSf" opacity="0"><circle id="mo_woodsSfR" cx="470" cy="520" r="96" fill="none" stroke="' + GREEN + '" stroke-width="16"/></g>' +
      seekers +
      '<g id="mo_woodsSd" transform="translate(470 520)"><circle r="36" fill="' + SUIT + '" stroke="#ffffff" stroke-width="7"/><circle cy="-2" r="22" fill="' + HAIR + '"/></g>' +
      '<text id="mo_woodsSq" x="470" y="800" style="font-family:Pop;font-weight:600;font-size:110px;text-anchor:middle;fill:#fff3a0;stroke:' + INK + ';stroke-width:12px;paint-order:stroke" opacity="0">?</text>' +
      '<g id="mo_woodsSk" opacity="0"><rect x="590" y="432" width="250" height="84" rx="14" fill="' + GREEN + '" stroke="#ffffff" stroke-width="6"/>' +
      '<text x="715" y="492" style="font-family:Pop;font-weight:600;font-size:54px;text-anchor:middle;fill:#ffffff">FOUND</text></g>' +
      '<g id="mo_woodsSr" opacity="0"><rect x="26" y="26" width="400" height="82" rx="12" fill="' + PAPER + '" stroke="#2f6b3a" stroke-width="6"/>' +
      '<path d="M48 82 Q 84 68 120 82 L 112 74 Q 104 44 84 44 Q 64 44 56 74 Z" fill="#a8743a" stroke="#6b4626" stroke-width="5" stroke-linejoin="round"/><path d="M60 72 H108" stroke="#2f6b3a" stroke-width="7"/>' +
      '<text x="270" y="82" style="font-family:Hand;font-weight:700;font-size:42px;letter-spacing:2px;text-anchor:middle;fill:#2f6b3a">PARK RANGERS</text></g></g>';
    s += '</g>';
    u.insertAdjacentHTML("beforeend", '<div class="mo" id="mo_woodsMp" style="top:' + 396 + 'px"><div class="mo-paper" id="mo_woodsMpIn" style="padding:12px;width:' + W + 'px">' +
      '<svg viewBox="0 0 ' + W + ' ' + Hh + '" style="position:static;display:block;width:' + W + 'px;height:' + Hh + 'px">' + s + '</svg></div></div>');
    PF.P("mo_woodsMcl", 820, 120, { tx: -760 });
    PF.P("mo_woodsMclIn", 800, 130, {});
    st.wm = { on: false, busy: 0 };
    return st.wm;
  }
  M.wmap = function (t, mode, t1, o) {
    o = o || {}; var S = mapBuild(), end = t1 || t + 3, i;
    function open(grp) {
      if (!S.on) {
        PF.S("#mo_woodsMg,#mo_woodsSg", { opacity: 0 }, t - 0.02); PF.S(grp, { opacity: 1 }, t - 0.02);
        PF.O("#mo_woodsMp", 0, 1, t, 0.06); popIn("#mo_woodsMpIn", t, -5, -1); S.on = true; S.busy = t + 0.1;
      }
      R.dirty("wmap", function (tt, d) { if (S.on) PF.O("#mo_woodsMp", 1, 0, Math.max(tt, S.busy), d ? 0.2 : 0.01); S.on = false; });
    }
    if (mode === "off") { R.clean("wmap", t, 0.2); return null; }
    if (!mode) {                            // GPS stopa ide rovno, slnko svieti
      open("#mo_woodsMg");
      var d1 = Math.max(0.6, Math.min(1.1, end - t - 0.4));
      tl.fromTo("#mo_woodsMtO,#mo_woodsMtW", { attr: { "stroke-dashoffset": 100 } }, { attr: { "stroke-dashoffset": 100 - GPS.f * 100 }, duration: d1, ease: "none", immediateRender: false }, t + 0.2);
      moveAlong("#mo_woodsMd", GPS.pts.slice(0, GPS.ns + 1), t + 0.2, d1);
      tl.fromTo("#mo_woodsMr", { rotation: 0, svgOrigin: "820 120" }, { rotation: 45, svgOrigin: "820 120", duration: Math.max(0.5, Math.min(4, end - t)), ease: "none", immediateRender: false }, t);
      return null;
    }
    if (mode === "cloud") {
      PF.X("mo_woodsMcl", { tx: 0 }, t, 0.8, "power2.inOut");
      PF.O("#mo_woodsMdm", 0, 1, t + 0.4, 0.5);
      return null;
    }
    if (mode === "loop") {                  // stopa sa stoci do kruhu
      var d2 = Math.max(1.0, Math.min(o.dur || 1.7, end - t - 0.35));
      tl.fromTo("#mo_woodsMtO,#mo_woodsMtW", { attr: { "stroke-dashoffset": 100 - GPS.f * 100 } }, { attr: { "stroke-dashoffset": 0 }, duration: d2, ease: "none", immediateRender: false }, t);
      moveAlong("#mo_woodsMd", GPS.pts.slice(GPS.ns), t, d2);
      PF.O("#mo_woodsMq", 0, 1, t + d2 * 0.55, 0.05);
      tl.fromTo("#mo_woodsMq", { scale: 0.2, svgOrigin: "600 570" }, { scale: 1, svgOrigin: "600 570", duration: 0.3, ease: "back.out(2.6)", immediateRender: false }, t + d2 * 0.55);
      return null;
    }
    if (mode === "hide") {                  // slnko je prec: mrak sa nafukne, slnko zhasne
      PF.XY("mo_woodsMclIn", { s: 1.14 }, t, 0.12, "sine.inOut", 1);
      PF.O("#mo_woodsMs", 1, 0, t, 0.3);
      tl.fromTo("#mo_woodsMq", { rotation: 0, svgOrigin: "600 570" }, { rotation: 12, svgOrigin: "600 570", duration: 0.1, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 0.1);
      shake(t, 0.2, 6);
      return null;
    }
    if (mode === "last") {                  // mapa hladania: X LAST SEEN, PARK RANGERS
      open("#mo_woodsSg");
      slam("#mo_woodsSx", t + 0.15, "470 520"); PF.punch(t + 0.3, 1.025);
      PF.O("#mo_woodsSr", 0, 1, t + 0.35, 0.06);
      tl.fromTo("#mo_woodsSr", { scale: 0.3, svgOrigin: "226 67" }, { scale: 1, svgOrigin: "226 67", duration: 0.3, ease: "back.out(2.2)", immediateRender: false }, t + 0.35);
      return null;
    }
    if (mode === "wander") {                // bodka odide prec od X
      var d3 = Math.max(0.8, Math.min(1.5, end - t - 0.3));
      tl.fromTo("#mo_woodsSt", { attr: { "stroke-dashoffset": 100 } }, { attr: { "stroke-dashoffset": 0 }, duration: d3, ease: "none", immediateRender: false }, t);
      moveAlong("#mo_woodsSd", WANDER, t, d3);
      S.wd = t + d3;
      return null;
    }
    if (mode === "beams") {                 // hladaci svietia na X, ale tam nikto nie je
      var d4 = Math.max(0.5, Math.min(0.75, (end - t - 0.3) / 2));
      SEEK.forEach(function (q, k) {
        var sel = "#mo_woodsSb" + k, org = q[0] + " " + (q[1] - 20), a0 = q[2] + (k === 1 ? -30 : k === 0 ? -34 : 34), a1 = q[2] + (k === 1 ? 30 : k === 0 ? 22 : -22);
        PF.S(sel, { rotation: a0, svgOrigin: org }, t - 0.01);
        PF.O(sel, 0, 0.6, t, 0.12);
        tl.fromTo(sel, { rotation: a0, svgOrigin: org }, { rotation: a1, svgOrigin: org, duration: d4, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t);
        q[3] = a0;
      });
      PF.O("#mo_woodsSq", 0, 1, t + d4, 0.05);
      tl.fromTo("#mo_woodsSq", { scale: 0.3, svgOrigin: "470 770" }, { scale: 1, svgOrigin: "470 770", duration: 0.25, ease: "back.out(2.6)", immediateRender: false }, t + d4);
      S.bm = t + 2 * d4;
      return null;
    }
    if (mode === "snap") {                  // bodka skoci spat na X, luce sa stretnu na nej, FOUND
      var ts = t;
      var last = WANDER[WANDER.length - 1];
      tl.fromTo("#mo_woodsSd", { attr: { transform: "translate(" + last[0] + " " + last[1] + ")" } }, { attr: { transform: "translate(" + XS[0] + " " + XS[1] + ")" }, duration: 0.28, ease: "back.out(1.6)", immediateRender: false }, t);
      PF.O("#mo_woodsSt", 0.9, 0, t, 0.2); PF.O("#mo_woodsSq", 1, 0, t, 0.1);
      SEEK.forEach(function (q, k) {
        var sel = "#mo_woodsSb" + k, org = q[0] + " " + (q[1] - 20);
        tl.fromTo(sel, { rotation: q[3] === undefined ? q[2] : q[3], svgOrigin: org }, { rotation: q[2], svgOrigin: org, duration: 0.3, ease: "power2.out", immediateRender: false }, ts + 0.05);
        PF.S(sel, { opacity: 0.85 }, ts + 0.3);
      });
      PF.O("#mo_woodsSf", 0, 1, t + 0.15, 0.05);
      tl.fromTo("#mo_woodsSfR", { attr: { r: 40 } }, { attr: { r: 96 }, duration: 0.35, ease: "back.out(2)", immediateRender: false }, t + 0.15);
      slam("#mo_woodsSk", t + 0.2, "715 474"); PF.punch(t + 0.35, 1.03);
      return null;
    }
    return null;
  };

  // ================= ZAVIAZANE OCI + vyrez s kruhom
  function blindBuild() {
    if (st.wb) return st.wb;
    var p = C().hero.p;
    document.getElementById(p + "head").insertAdjacentHTML("beforeend", '<g id="mo_woodsBf" opacity="0"><g id="mo_woodsBfM">' +
      '<g id="mo_woodsBfT"><path d="M706 836 Q 760 850 786 900 M706 840 Q 748 870 752 924" fill="none" stroke="#2d2a3e" stroke-width="20" stroke-linecap="round"/></g>' +
      '<path d="M364 800 Q 540 778 716 800 L 718 872 Q 540 852 362 872 Z" fill="#2d2a3e" stroke="#1a1826" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M380 812 Q 540 794 700 812" fill="none" stroke="#5a5672" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="710" cy="836" r="20" fill="#2d2a3e" stroke="#1a1826" stroke-width="5"/></g></g>');
    PF.P("mo_woodsBfM", 540, 836, { ty: -110 });
    PF.P("mo_woodsBfT", 710, 836, {});
    // vyrez: pohlad zhora na cistinu
    var u = UI(), s = "", i, W = 480, Hh = 660, rr = PF.rnd(808), cx = 240, cy = 330;
    s += '<defs><clipPath id="mo_woodsBc"><rect x="0" y="0" width="' + W + '" height="' + Hh + '" rx="18"/></clipPath></defs><g clip-path="url(#mo_woodsBc)">';
    s += '<rect width="' + W + '" height="' + Hh + '" fill="#5d8f4c"/>';
    var cr = []; for (i = 0; i < 40; i++) { var a = rr() * Math.PI * 2, rad = 250 + rr() * 140; cr.push([cx + Math.cos(a) * rad * 0.95, cy + Math.sin(a) * rad * 1.15, 40 + rr() * 30]); }
    cr.sort(function (x, y) { return x[1] - y[1]; });
    s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="225" ry="245" fill="#9ccc72"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="190" ry="205" fill="#acd884"/>';
    s += cr.map(function (q, k) { return '<circle cx="' + q[0].toFixed(0) + '" cy="' + q[1].toFixed(0) + '" r="' + q[2].toFixed(0) + '" fill="' + ["#3f6b3a", "#4f8444", "#2f5a33"][k % 3] + '"/>'; }).join("");
    // cesta figurky: 1.7 kola, stred sa mierne posuva -> stopy sa prekryvaju
    var pts = [], fp = "";
    for (i = 0; i <= 90; i++) { var u2 = i / 90, an = Math.PI / 2 + u2 * Math.PI * 2 * 1.7, r = 112 + 6 * Math.sin(u2 * 9); pts.push([cx + 10 * u2 + r * Math.cos(an), cy - 8 * u2 + r * Math.sin(an)]); }
    var NF = 30, fps = [];
    for (i = 0; i < NF; i++) { var k = Math.round((i + 0.5) / NF * 89), q = pts[k], q2 = pts[k + 1], hd = Math.atan2(q2[1] - q[1], q2[0] - q[0]), sd = i % 2 ? 1 : -1;
      var fx = q[0] + Math.cos(hd + Math.PI / 2) * 11 * sd, fy = q[1] + Math.sin(hd + Math.PI / 2) * 11 * sd;
      fps.push(k / 90);
      fp += '<ellipse id="mo_woodsBp' + i + '" cx="' + fx.toFixed(1) + '" cy="' + fy.toFixed(1) + '" rx="8" ry="13" fill="#4a3826" opacity="0" transform="rotate(' + (hd * 180 / Math.PI + 90).toFixed(0) + ' ' + fx.toFixed(1) + ' ' + fy.toFixed(1) + ')"/>'; }
    s += '<g>' + fp + '</g>';
    // meter cez kruh
    s += '<g id="mo_woodsBr" opacity="0"><g id="mo_woodsBrIn"><rect x="118" y="' + (cy - 20) + '" width="252" height="40" rx="6" fill="#f2c94c" stroke="' + INK + '" stroke-width="5"/>';
    for (i = 0; i <= 12; i++) s += '<path d="M' + (124 + i * 20) + ' ' + (cy - 20) + ' v' + (i % 2 ? 12 : 22) + '" stroke="' + INK + '" stroke-width="4"/>';
    s += '<path d="M100 ' + (cy - 34) + ' v68 M388 ' + (cy - 34) + ' v68" stroke="' + RED + '" stroke-width="8" stroke-linecap="round"/></g></g>';
    // figurka zhora so zaviazanymi ocami
    s += '<g id="mo_woodsBw" transform="translate(' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1) + ')"><circle r="30" fill="' + SUIT + '" stroke="#ffffff" stroke-width="6"/><circle cy="2" r="19" fill="' + HAIR + '"/>' +
      '<rect x="-22" y="-12" width="44" height="12" rx="5" fill="#2d2a3e"/><path d="M20 -6 l14 10" stroke="#2d2a3e" stroke-width="6" stroke-linecap="round"/></g>';
    s += '<g><rect x="80" y="18" width="320" height="64" rx="12" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="5"/>' +
      '<text x="240" y="64" style="font-family:Hand;font-weight:700;font-size:38px;letter-spacing:3px;text-anchor:middle;fill:' + INK + '">BLINDFOLDED</text></g>';
    s += '<g id="mo_woodsBt" opacity="0"><rect x="96" y="556" width="288" height="88" rx="16" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="7"/>' +
      '<text x="240" y="622" style="font-family:Pop;font-weight:600;font-size:64px;text-anchor:middle;fill:' + RED + '">&lt; 20 m</text></g>';
    s += '</g>';
    u.insertAdjacentHTML("beforeend", '<div class="mo mo-right" id="mo_woodsBk" style="top:470px"><div class="mo-paper" id="mo_woodsBkIn" style="padding:12px;width:' + W + 'px">' +
      '<svg viewBox="0 0 ' + W + ' ' + Hh + '" style="position:static;display:block;width:' + W + 'px;height:' + Hh + 'px">' + s + '</svg></div></div>');
    st.wb = { on: false, card: false, pts: pts, fps: fps, mv: false };
    return st.wb;
  }
  M.wblind = function (t, mode, t1, o) {
    o = o || {}; var S = blindBuild(), Hh = C().hero, p = Hh.p, a0 = C().arms0, end = t1 || t + 3, i;
    if (!mode) {                            // paska cez oci, chodza naslepo s rukami pred sebou
      PF.O("#mo_woodsBf", 0, 1, t, 0.08); PF.X("mo_woodsBfM", { ty: 0 }, t, 0.25, "back.out(1.8)");
      var te = Math.max(t + 1.2, end - 0.45);
      PF.XY("mo_woodsBfT", { r: 12 }, t + 0.3, 0.18, "sine.inOut", Math.max(1, Math.floor((te - t - 0.4) / 0.36)) * 2 - 1);
      R.setFace(t + 0.1, "worried");
      var tr = Hh.run(t + 0.3, te, 0.7, 62, -62, 0.15);
      Hh.arm("L", a0[0], tr, 0.25); Hh.arm("R", a0[1], tr, 0.25);
      PF.XY(p + "head", { r: -5 }, t + 0.35, 0.35, "sine.inOut", Math.max(1, Math.floor((te - t - 0.4) / 0.7)) * 2 - 1);
      S.on = true;
      R.dirty("wblind", function (tt, d) { if (S.on) { PF.O("#mo_woodsBf", 1, 0, tt, d ? 0.15 : 0.01); PF.X("mo_woodsBfM", { ty: -110 }, tt + (d ? 0.17 : 0.02), 0); } S.on = false;
        R.setFace(tt, C().face0, d ? 0.2 : 0); });
      return "body";
    }
    if (mode === "loop") {                  // vyrez vpravo, hrdina ustupi dolava; na konci vety sa vsetko vrati samo
      var tb = end - 0.42, dW = Math.max(1.2, Math.min(2.6, tb - t - 0.15));
      PF.O("#mo_woodsBk", 0, 1, t, 0.06); popIn("#mo_woodsBkIn", t, 6, 1);
      Hh.move(-250, 0, 0, t, 0.4, "power2.inOut"); Hh.move(0, 0, 0, tb, 0.3, "power2.inOut");
      var fr = moveAlong("#mo_woodsBw", S.pts, t + 0.15, dW, true);
      S.fps.forEach(function (f, k) { PF.O("#mo_woodsBp" + k, 0, 0.75, t + 0.15 + dW * f, 0.06); });
      PF.O("#mo_woodsBk", 1, 0, tb + 0.12, 0.15);
      return null;
    }
    if (mode === "ruler") {
      PF.O("#mo_woodsBr", 0, 1, t, 0.04);
      tl.fromTo("#mo_woodsBrIn", { scaleX: 0, svgOrigin: "100 330" }, { scaleX: 1, svgOrigin: "100 330", duration: 0.3, ease: "power2.out", immediateRender: false }, t);
      slam("#mo_woodsBt", t + 0.3, "240 600"); PF.punch(t + 0.45, 1.03); shake(t + 0.45, 0.16, 6);
      return null;
    }
    return null;
  };

  // ================= STROM: kmen, objatie, spendlik
  function treeBuild() {
    if (st.wtk) return st.wtk;
    var p = C().hero.p, X = 650, w = 220;
    var tk = trunk(X, w, -700, 1468, "#8a6040", "#b08458", "#553a24", 950) +
      '<ellipse cx="' + (X + 20) + '" cy="980" rx="18" ry="26" fill="#3a2718"/><path d="M' + (X - 60) + ' 640 q30 -20 60 0" fill="none" stroke="#43301f" stroke-width="8" stroke-linecap="round"/>';
    var sil = trunk(X, w, -700, 1468, NIGHT, null, null);
    // objatie: prava ruka pred kmenom, lava dlan vykukne spoza kmena
    var hug = '<path d="M368 905 C 450 992 580 1002 690 980" fill="none" stroke="' + SUITD + '" stroke-width="64" stroke-linecap="round"/>' +
      '<path d="M368 905 C 450 992 580 1002 690 980" fill="none" stroke="' + SUIT + '" stroke-width="50" stroke-linecap="round"/>' +
      '<circle cx="704" cy="976" r="31" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="5"/><path d="M698 952 q24 4 28 26" fill="none" stroke="' + SKIND + '" stroke-width="4"/>' +
      '<circle cx="760" cy="1046" r="28" fill="' + SKIN + '" stroke="' + SKIND + '" stroke-width="5"/><path d="M744 1030 q-14 14 -4 32" fill="none" stroke="' + SKIND + '" stroke-width="4"/>';
    var pin = '<g id="mo_woodsPnM"><path d="M330 1466 C 310 1430 278 1404 278 1362 A52 52 0 0 1 382 1362 C 382 1404 350 1430 330 1466 Z" fill="' + RED + '" stroke="#ffffff" stroke-width="7"/>' +
      '<circle cx="330" cy="1362" r="20" fill="#ffffff"/></g>';
    document.getElementById(p + "float").insertAdjacentHTML("afterend",
      '<g id="mo_woodsTk" opacity="0"><g filter="url(#cut)">' + tk + '</g><g id="mo_woodsTkN" opacity="0">' + sil + '</g></g>' +
      '<g id="mo_woodsHg" opacity="0"><g id="mo_woodsHgIn">' + hug + '</g></g>' +
      '<g id="mo_woodsPn" opacity="0"><ellipse id="mo_woodsPr" cx="330" cy="1466" rx="30" ry="9" fill="none" stroke="#ffffff" stroke-width="7"/>' + pin + '</g>');
    PF.P("mo_woodsTk", X, 1460, { tx: 760 });
    PF.P("mo_woodsHgIn", 600, 980, {});
    PF.P("mo_woodsPnM", 330, 1466, { ty: -1000 });
    st.wtk = { on: false, hug: false, pin: false };
    return st.wtk;
  }
  M.wtree = function (t, mode, t1, o) {
    o = o || {}; var S = treeBuild(), Hh = C().hero, p = Hh.p, end = t1 || t + 3;
    if (!mode) {                            // hruby kmen sa vysunie sprava a zastane hned pri hrdinovi
      PF.O("#mo_woodsTk", 0, 1, t, 0.02); PF.X("mo_woodsTk", { tx: 0 }, t, 0.42, "power3.out"); Hh.move(-150, 0, 0, t, 0.4, "power2.out");
      shake(t + 0.38, 0.18, 7); PF.punch(t + 0.4, 1.02);
      Hh.look(10, 0, t + 0.2, 0.2);
      S.on = true;
      R.dirty("wtree", function (tt, d) { if (!S.on) return; PF.X("mo_woodsTk", { tx: 760 }, tt, d ? 0.35 : 0, "power2.in"); Hh.move(0, 0, 0, tt, d ? 0.35 : 0.01, "power2.inOut"); PF.O("#mo_woodsTk", 1, 0, tt + (d ? 0.36 : 0.01), 0.02); S.on = false; });
      return null;
    }
    if (mode === "hug") {                   // objatie: ruky okolo kmena, hlava sa oprie, oci zavrete
      PF.O("#" + p + "armL", 1, 0, t, 0.08); PF.O("#" + p + "armR", 1, 0, t, 0.08);
      PF.O("#mo_woodsHg", 0, 1, t, 0.08);
      tl.fromTo("#mo_woodsHgIn", { attr: { transform: "translate(-40 -20)" } }, { attr: { transform: "translate(0 0)" }, duration: 0.25, ease: "back.out(2)", immediateRender: false }, t);
      PF.X(p + "head", { r: 9 }, t, 0.3, "power2.out"); Hh.move(-60, 0, 0, t - 0.05, 0.25, "power2.out");
      PF.XY(p + "up", { sx: 1.04, sy: 0.97 }, t + 0.3, 0.16, "sine.inOut", 3);
      R.setFace(t + 0.1, "happy"); Hh.look(0, 0, t, 0.1);
      S.hug = true;
      R.dirty("whug", function (tt, d) { if (!S.hug) return; var q = d ? 0.15 : 0.01;
        PF.O("#mo_woodsHg", 1, 0, tt, q); PF.O("#" + p + "armL", 0, 1, tt, q); PF.O("#" + p + "armR", 0, 1, tt, q);
        PF.X(p + "head", { r: 0 }, tt, d ? 0.2 : 0); Hh.move(-150, 0, 0, tt, d ? 0.25 : 0.01, "power2.inOut"); R.setFace(tt, C().face0, d ? 0.2 : 0); S.hug = false; });
      return null;
    }
    if (mode === "pin") {                   // spendlik mapy padne k nohe: tu zostan
      PF.O("#mo_woodsPn", 0, 1, t, 0.02);
      PF.X("mo_woodsPnM", { ty: 0 }, t, 0.3, "power2.in");
      PF.XY("mo_woodsPnM", { sy: 0.82, sx: 1.12 }, t + 0.3, 0.08, "sine.out", 1);
      var np = Math.max(1, Math.min(2, Math.floor((end - t - 0.4) / 0.6)));
      tl.fromTo("#mo_woodsPr", { attr: { rx: 30, ry: 9 }, opacity: 1 }, { attr: { rx: 120, ry: 30 }, opacity: 0, duration: 0.6, ease: "power1.out", repeat: np - 1, immediateRender: false }, t + 0.32);
      shake(t + 0.3, 0.15, 6);
      S.pin = true;
      R.dirty("wpin", function (tt, d) { if (!S.pin) return; PF.O("#mo_woodsPn", 1, 0, tt, d ? 0.15 : 0.01); PF.X("mo_woodsPnM", { ty: -1000 }, tt + (d ? 0.17 : 0.02), 0); S.pin = false; });
      return null;
    }
    return null;
  };

  // ================= VYBAVA: pistalka, karta krik/energia, baterka, SOS
  function gearBuild() {
    if (st.wg) return st.wg;
    var p = C().hero.p;
    // pistalka v ustach (v hlave, vycnieva dolava)
    document.getElementById(p + "head").insertAdjacentHTML("beforeend", '<g id="mo_woodsWh" opacity="0"><g filter="url(#cut)">' +
      '<path d="M556 890 L512 892 L512 930 L556 928 Z" fill="#e0a21b" stroke="#9a6a0a" stroke-width="5" stroke-linejoin="round"/>' +
      '<rect x="402" y="880" width="118" height="62" rx="28" fill="#f6c343" stroke="#9a6a0a" stroke-width="6"/><rect x="430" y="886" width="34" height="14" rx="6" fill="#9a6a0a"/>' +
      '<circle cx="424" cy="911" r="10" fill="#ffffff" opacity="0.5"/></g></g>');
    // baterka v lavej ruke (smeruje po ruke) + luc
    document.getElementById(p + "armL").insertAdjacentHTML("beforeend", '<g id="mo_woodsFl" opacity="0">' +
      '<path id="mo_woodsFb" d="M398 1290 L458 1290 L1280 3300 L-424 3300 Z" transform="rotate(78 428 1290)" fill="url(#mo_woodsBeam)" opacity="0"/>' +
      '<circle id="mo_woodsFg" cx="428" cy="1290" r="330" fill="url(#gSun)" opacity="0"/>' +
      '<circle id="mo_woodsFw" cx="428" cy="1290" r="95" fill="#ffffff" opacity="0"/>' +
      '<g filter="url(#cut)"><rect x="408" y="1116" width="40" height="124" rx="10" fill="#3d4654" stroke="#22282f" stroke-width="5"/><rect x="414" y="1150" width="28" height="16" rx="4" fill="#d9483b"/>' +
      '<path d="M404 1236 L452 1236 L462 1284 L394 1284 Z" fill="#59636f" stroke="#22282f" stroke-width="5" stroke-linejoin="round"/>' +
      '<ellipse id="mo_woodsFe" cx="428" cy="1284" rx="34" ry="9" fill="#cfd6dd" stroke="#22282f" stroke-width="4"/></g></g>');
    st.wg = { wh: false, card: false, fl: false, sos: false };
    return st.wg;
  }
  var SOS = (function () {                  // presny rytmus: 3 kratke, 3 dlhe, 3 kratke (zaciatok, dlzka svietenia)
    var out = [], t = 0, i, sh = 0.12, sg = 0.10, lo = 0.32, lg = 0.12, gap = 0.22;
    for (i = 0; i < 3; i++) { out.push([t, sh, 0]); t += sh + (i < 2 ? sg : 0); }
    t += gap;
    for (i = 0; i < 3; i++) { out.push([t, lo, 1]); t += lo + (i < 2 ? lg : 0); }
    t += gap;
    for (i = 0; i < 3; i++) { out.push([t, sh, 0]); t += sh + (i < 2 ? sg : 0); }
    return { seq: out, len: t };
  })();
  M.wgear = function (t, mode, t1, o) {
    o = o || {}; var S = gearBuild(), Hh = C().hero, p = Hh.p, a0 = C().arms0, end = t1 || t + 3, u = UI(), i;
    if (mode === "whistle") {               // pistalka v ustach, tri piskanie = tri zvukove kruhy
      PF.O("#mo_woodsWh", 0, 1, t - 0.12, 0.06);
      Hh.mouth("none", t - 0.12);
      tl.fromTo("#mo_woodsWh", { scale: 0.4, svgOrigin: "530 910" }, { scale: 1, svgOrigin: "530 910", duration: 0.2, ease: "back.out(2.4)", immediateRender: false }, t - 0.12);
      var mp = headPt(404, 911), id = uid("mo_woodsRg");
      for (i = 0; i < 3; i++) {
        var gid = id + "b" + i, tb = t + i * 0.4, arcs = "";
        [60, 105, 150].forEach(function (r) { var a1 = 140 * Math.PI / 180, a2 = 220 * Math.PI / 180;
          arcs += '<path d="M' + (mp[0] + r * Math.cos(a1)).toFixed(1) + ' ' + (mp[1] + r * Math.sin(a1)).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + (mp[0] + r * Math.cos(a2)).toFixed(1) + ' ' + (mp[1] + r * Math.sin(a2)).toFixed(1) + '"/>'; });
        PF.add("M", '<g id="' + gid + '" opacity="0" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round">' + arcs + '</g>');
        tl.fromTo("#" + gid, { scale: 0.45, opacity: 1, svgOrigin: mp[0].toFixed(1) + " " + mp[1].toFixed(1) }, { scale: 1.5, opacity: 0, svgOrigin: mp[0].toFixed(1) + " " + mp[1].toFixed(1), duration: 0.5, ease: "power1.out", immediateRender: false }, tb);
        PF.XY(p + "head", { ty: -6 }, tb, 0.08, "sine.inOut", 1);
      }
      PF.XY(p + "up", { sy: 1.03 }, t, 0.2, "sine.inOut", 1);
      S.wh = true;
      R.dirty("wwhis", function (tt, d) { if (!S.wh) return; PF.O("#mo_woodsWh", 1, 0, tt, d ? 0.12 : 0.01); R.setFace(tt + (d ? 0.12 : 0.01), C().face0, 0); S.wh = false; });
      return null;
    }
    if (mode === "yell" || mode === "energy") {
      if (!st.wy) {
        u.insertAdjacentHTML("beforeend", '<div class="mo mo-right" id="mo_woodsYc" style="top:' + (o.y || 1034) + 'px"><div class="mo-paper" id="mo_woodsYcIn" style="padding:14px 18px 14px;width:440px">' +
          '<svg viewBox="0 0 440 340" style="position:static;display:block;width:440px;height:340px">' +
          '<g><path d="M40 70 Q 110 40 180 70 Q 190 140 110 170 Q 30 140 40 70 Z" fill="#7a1f1f" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
          '<path d="M52 74 Q 110 54 168 74 L 162 92 Q 110 76 58 92 Z" fill="#ffffff"/><path d="M80 146 Q 110 128 140 146 Q 110 162 80 146 Z" fill="#e8737a"/>' +
          '<path d="M196 70 l26 -14 M200 104 h30 M196 138 l26 14" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/></g>' +
          '<text x="334" y="122" style="font-family:Pop;font-weight:600;font-size:40px;text-anchor:middle;fill:' + INK + '">YELLING</text>' +
          '<g id="mo_woodsYx" opacity="0"><path d="M30 30 L190 190 M190 30 L30 190" stroke="' + PAPER + '" stroke-width="34" stroke-linecap="round"/><path d="M30 30 L190 190 M190 30 L30 190" stroke="' + RED + '" stroke-width="20" stroke-linecap="round"/></g>' +
          '<path d="M44 236 L20 280 H38 L30 318 L62 268 H44 L54 236 Z" fill="#f6c343" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
          '<text x="80" y="256" style="font-family:Hand;font-weight:700;font-size:34px;letter-spacing:3px;fill:' + INK + '">ENERGY</text>' +
          '<rect x="80" y="272" width="340" height="46" rx="23" fill="#efe6d6" stroke="' + INK + '" stroke-width="6"/>' +
          '<rect id="mo_woodsYb" x="86" y="278" width="328" height="34" rx="17" fill="' + GREEN + '"/>' +
          '<g id="mo_woodsYk" opacity="0"><circle cx="396" cy="244" r="26" fill="' + GREEN + '" stroke="#ffffff" stroke-width="5"/><path d="M383 245 L393 255 L410 234" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>' +
          '</svg></div></div>');
        st.wy = true;
      }
      if (mode === "yell") {
        PF.O("#mo_woodsYc", 0, 1, t, 0.06); popIn("#mo_woodsYcIn", t, 6, 1);
        slam("#mo_woodsYx", t + 0.32, "110 110"); shake(t + 0.47, 0.16, 6);
        S.card = true;
        R.dirty("wyell", function (tt, d) { if (S.card) PF.O("#mo_woodsYc", 1, 0, Math.max(tt, t + 0.1), d ? 0.15 : 0.01); S.card = false; });
        return null;
      }
      // energy: pruh zostava plny, zablikne a dostane fajku
      tl.fromTo("#mo_woodsYb", { fill: GREEN }, { fill: "#7be08a", duration: 0.15, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t);
      tl.fromTo("#mo_woodsYcIn", { scale: 1 }, { scale: 1.06, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      PF.O("#mo_woodsYk", 0, 1, t + 0.15, 0.04);
      tl.fromTo("#mo_woodsYk", { scale: 0.2, svgOrigin: "396 244" }, { scale: 1, svgOrigin: "396 244", duration: 0.3, ease: "back.out(2.6)", immediateRender: false }, t + 0.15);
      return null;
    }
    if (mode === "light") {                 // baterka v lavej ruke, ruka hore dolava
      PF.O("#mo_woodsFl", 0, 1, t, 0.05);
      Hh.arm("L", 125, t, 0.3, "back.out(1.4)");
      Hh.look(-12, -10, t + 0.1, 0.2);
      tl.fromTo("#mo_woodsFe", { attr: { fill: "#cfd6dd" } }, { attr: { fill: "#fff6b0" }, duration: 0.1, ease: "none", immediateRender: false }, t + 0.3);
      S.fl = true;
      R.dirty("wlight", function (tt, d) { if (!S.fl) return; var q = d ? 0.25 : 0.01;
        Hh.arm("L", a0[0], tt, q); PF.O("#mo_woodsFl", 1, 0, tt, d ? 0.15 : 0.01); PF.S("#mo_woodsFb,#mo_woodsFg", { opacity: 0 }, tt);
        PF.S("#mo_woodsFe", { attr: { fill: "#cfd6dd" } }, tt + 0.16); Hh.look(0, 0, tt, 0.15); S.fl = false; });
      return "body";
    }
    if (mode === "sos") {                   // presne 3 kratke, 3 dlhe, 3 kratke; bodky a ciarky sa rozsvecuju v paske hore
      if (!st.ws) {
        var sym = "", x = 40, k = 0;
        SOS.seq.forEach(function (q, j) {
          if (j === 3 || j === 6) x += 46;
          if (q[2]) { sym += '<rect id="mo_woodsSy' + j + '" x="' + x + '" y="34" width="62" height="24" rx="12" fill="' + INK + '" opacity="0.2"/>'; x += 86; }
          else { sym += '<circle id="mo_woodsSy' + j + '" cx="' + (x + 12) + '" cy="46" r="13" fill="' + INK + '" opacity="0.2"/>'; x += 46; }
        });
        var Wd = x + 24;
        u.insertAdjacentHTML("beforeend", '<div class="mo" id="mo_woodsSo" style="top:' + (o.y || 278) + 'px"><div class="mo-paper" id="mo_woodsSoIn" style="padding:10px 20px 8px">' +
          '<svg viewBox="0 0 ' + Wd + ' 92" style="position:static;display:block;width:' + Wd + 'px;height:92px">' + sym + '</svg></div></div>');
        st.ws = true;
      }
      var t0 = t - 0.1, room = end - t0 - 0.04, kk = Math.min(1, room / SOS.len);
      PF.O("#mo_woodsSo", 0, 1, t - 0.45, 0.06); popIn("#mo_woodsSoIn", t - 0.45, -5, -1);
      SOS.seq.forEach(function (q, j) {
        var ton = t0 + q[0] * kk, toff = ton + q[1] * kk;
        PF.S("#mo_woodsFb", { opacity: 1 }, ton); PF.S("#mo_woodsFw", { opacity: 0.95 }, ton); PF.S("#mo_woodsFw", { opacity: 0 }, toff); PF.S("#mo_woodsNt", { opacity: 0.7 }, ton); PF.S("#mo_woodsNt", { opacity: 1 }, toff); PF.S("#mo_woodsFb", { opacity: 0 }, toff);
        PF.S("#mo_woodsFg", { opacity: 1 }, ton); PF.S("#mo_woodsFg", { opacity: 0 }, toff);
        PF.S("#mo_woodsSy" + j, { opacity: 1, fill: q[2] ? RED : "#e0a21b" }, ton);
        PF.S("#mo_woodsSy" + j, { fill: INK }, toff);
      });
      S.sos = true;
      R.dirty("wsos", function (tt, d) { if (!S.sos) return; PF.O("#mo_woodsSo", 1, 0, tt, d ? 0.15 : 0.01);
        SOS.seq.forEach(function (q, j) { PF.S("#mo_woodsSy" + j, { opacity: 0.2, fill: INK }, tt + 0.17); }); S.sos = false; });
      return null;
    }
    return null;
  };

  // ================= KONIEC: vrtulnik s reflektorom
  M.wend = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero, end = t1 || t + 3;
    if (!st.we) {
      u.insertAdjacentHTML("beforeend", '<div id="mo_woodsHe" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0">' +
        '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px">' +
        '<g id="mo_woodsHbG" opacity="0"><path id="mo_woodsHb" d="M860 560 L338 1460 Q 553 1510 768 1460 L900 560 Z" fill="url(#mo_woodsBeam)" opacity="0.75"/>' +
        '<ellipse cx="553" cy="1462" rx="225" ry="38" fill="#fff6c0" opacity="0.45"/></g>' +
        '<g id="mo_woodsHh"><g id="mo_woodsHhIn">' +
        '<path d="M950 512 L1110 500 L1110 522 L950 538 Z" fill="#2f3a48"/><circle cx="1104" cy="508" r="22" fill="none" stroke="#2f3a48" stroke-width="6"/>' +
        '<ellipse cx="880" cy="520" rx="98" ry="52" fill="#3b4757" stroke="#1f2630" stroke-width="6"/><path d="M800 506 Q 812 474 860 472 L 876 520 L 800 522 Z" fill="#9fd0f0" stroke="#1f2630" stroke-width="5"/>' +
        '<path d="M820 590 H950 M840 572 V590 M930 572 V590" stroke="#1f2630" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="872" y="456" width="14" height="22" fill="#1f2630"/><g id="mo_woodsHr"><rect x="740" y="446" width="280" height="12" rx="6" fill="#1f2630"/></g>' +
        '<circle cx="880" cy="566" r="14" fill="#fff6b0" stroke="#1f2630" stroke-width="4"/></g></g></svg></div>');
      PF.P("mo_woodsHh", 880, 520, { tx: 520, ty: -60 });
      PF.P("mo_woodsHr", 880, 452, {});
      PF.P("mo_woodsHhIn", 880, 520, {});
      st.we = { on: false };
    }
    var tf = o.find ? Math.max(t, PF.at(o.key || "end", o.find, o.nth || 0)) : t;
    var ta = Math.max(t - 0.7, (o.t0 || 0)), te = Math.max(tf + 0.55, Math.min(tf + 1.6, end - 0.72));
    PF.S("#mo_woodsHe", { opacity: 1 }, ta);
    PF.X("mo_woodsHh", { tx: 0, ty: 0 }, ta, 0.6, "power2.out");
    PF.XY("mo_woodsHr", { sx: 0.25 }, ta, 0.05, "none", Math.max(3, Math.floor((te + 0.45 - ta) / 0.05)) | 1);
    PF.XY("mo_woodsHhIn", { ty: -6 }, ta + 0.6, 0.3, "sine.inOut", Math.max(1, Math.floor((te - ta - 0.6) / 0.6)) * 2 - 1);
    PF.S("#mo_woodsHbG ellipse", { opacity: 0 }, t - 0.01);
    PF.S("#mo_woodsHbG", { opacity: 1 }, t);
    var sw = Math.max(0.2, (tf - t - 0.3) / 2);
    if (tf - t > 0.7) tl.fromTo("#mo_woodsHb", { rotation: -34, svgOrigin: "880 560" }, { rotation: 22, svgOrigin: "880 560", duration: sw, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t);
    tl.fromTo("#mo_woodsHb", { rotation: -34, svgOrigin: "880 560" }, { rotation: 0, svgOrigin: "880 560", duration: 0.3, ease: "power2.out", immediateRender: false }, Math.max(t, tf - 0.3));
    tl.fromTo("#mo_woodsHbG ellipse", { opacity: 0 }, { opacity: 0.45, duration: 0.2, ease: "none", immediateRender: false }, tf);
    faceSet(tf, "excited"); Hh.look(10, -10, tf, 0.2);
    PF.punch(tf, 1.025);
    PF.O("#mo_woodsHbG", 1, 0, te, 0.15);
    PF.X("mo_woodsHh", { tx: -260, ty: -520 }, te, 0.45, "power2.in");
    PF.S("#mo_woodsHe", { opacity: 0 }, te + 0.46);
    PF.X("mo_woodsHh", { tx: 520, ty: -60 }, te + 0.47, 0);
    Hh.look(0, 0, te, 0.2);
    st.we.on = true;
    R.dirty("wheli", function (tt, d) { if (!st.we.on) return; tt = Math.max(tt, te + 0.48); PF.S("#mo_woodsHe", { opacity: 0 }, tt); st.we.on = false; });
    return null;
  };

  // ================= OTVORENIE (20.12.): volba A/B je na obraze uz v snimku 0, nadpis buchne, karty pri hrdinovi
  // wopen ""  = (len v hook_do "@0.0") karty A/B vlavo a vpravo pri hrdinovi od snimku 0 + naraz nadpisu; na konci haku
  //             vyletia hore (tam vyskocia bezne karty `choice`), pred koncom videa sa vratia (slucka = snimok 0); bez dirty
  // wopen "A" / "B" = karta pri slove pulzne a zasvieti, hrdina sa na nu pozrie
  var OPN = { A: { x: 20, c: "#c96a12", to: [133, -790] }, B: { x: 760, c: "#3f7fbf", to: [-133, -790] } };
  M.wopen = function (t, mode, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero;
    if (mode === "A" || mode === "B") {
      if (!st.wo) return null;
      tl.fromTo("#mo_woodsO" + mode + "In", { scale: 1 }, { scale: 1.22, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 3, immediateRender: false }, t);
      tl.fromTo("#mo_woodsO" + mode + "G", { opacity: 0 }, { opacity: 0.9, duration: 0.12, ease: "none", yoyo: true, repeat: 3, immediateRender: false }, t);
      Hh.look(mode === "A" ? 16 : -16, 4, t, 0.15);
      PF.X(Hh.p + "head", { r: mode === "A" ? 7 : -7 }, t, 0.2, "power2.out");
      PF.punch(t + 0.05, 1.025);
      Hh.move(mode === "A" ? -26 : 26, 0, mode === "A" ? -3 : 3, t, 0.25, "power2.out");
      if (mode === "B" || o.back) { Hh.move(0, 0, 0, Math.max(t + 0.35, (t1 || t + 1) - 0.25), 0.2, "power2.inOut"); var tb = Math.max(t + 0.35, (t1 || t + 1) - 0.25); Hh.look(0, 0, tb, 0.2); PF.X(Hh.p + "head", { r: 0 }, tb, 0.2, "power2.inOut"); }
      return null;
    }
    if (st.wo) return null;
    var html = "";
    ["A", "B"].forEach(function (L) {
      var q = OPN[L];
      html += '<div id="mo_woodsO' + L + '" style="position:absolute;left:' + q.x + 'px;top:' + (o.y || 1010) + 'px;width:300px;opacity:0">' +
        '<div id="mo_woodsO' + L + 'In" style="position:relative;transform-origin:50% 50%">' +
        '<div id="mo_woodsO' + L + 'G" style="position:absolute;left:-14px;top:-14px;right:-14px;bottom:-14px;border-radius:26px;background:#fff3a0;opacity:0"></div>' +
        '<div class="mo-ch" style="position:relative;width:300px;opacity:1;font-size:72px;padding:66px 6px 16px"><em style="background:' + q.c + '">' + L + '</em>' +
        (L === "A" ? (o.a || "STAY") : (o.b || "WALK")) + '</div></div></div>';
    });
    u.insertAdjacentHTML("beforeend", html);
    st.wo = true;
    var T1 = t1 || 3, TT = TOT(), ty = o.y || 1010;
    ["A", "B"].forEach(function (L, k) {
      var s = "#mo_woodsO" + L, si = s + "In", q = OPN[L], r = L === "A" ? -4 : 4;
      PF.S(s, { opacity: 1 }, 0);
      tl.set(si, { rotation: r }, 0);
      // kyvanie, kym je karta na obraze (hak)
      var n = Math.max(1, Math.floor((T1 - 0.5) / 0.9));
      tl.fromTo(si, { rotation: r }, { rotation: -r * 0.5, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, 0.05 + k * 0.2);
      // koniec haku: vyletia hore k beznym kartam a zmiznu
      tl.fromTo(s, { x: 0, y: 0, scale: 1 }, { x: q.to[0], y: q.to[1] + (1010 - ty), scale: 1.35, duration: 0.3, ease: "power2.in", immediateRender: false }, T1 - 0.34);
      PF.O(s, 1, 0, T1 - 0.12, 0.1);
      // slucka: pred koncom videa sa vratia na miesto snimku 0
      if (TT > T1 + 2) {
        tl.set(s, { x: 0, y: 0, scale: 1 }, TT - 0.5);
        tl.set(si, { rotation: r }, TT - 0.5);
        PF.O(s, 0, 1, TT - 0.4, 0.28);
      }
    });
    // naraz od snimku 0: nadpis buchne, kamera trhne
    tl.fromTo("#hookIn", { scale: 1.22 }, { scale: 1, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, 0);
    PF.punch(0.05, 1.03);
    return null;
  };

  // ================= DRUHY HAK (20.12.): "jedna z volieb je zla" - cervene X skace medzi kartami A a B, hrdina zastane a zlakne sa
  // wtease arg = dlzka skakania v s (1.3); X ide A, B, A, B ... kazdych 0,3 s, na konci obe karty pulznu; bez dirty (samo zmizne)
  M.wtease = function (t, arg, t1, o) {
    o = o || {}; var u = UI(), Hh = C().hero, dur = Math.min(+arg || 1.3, (t1 || t + 3) - t - 0.3), i;
    if (!st.wt) {
      u.insertAdjacentHTML("beforeend", '<div id="mo_woodsTx" style="position:absolute;left:0;top:0;width:220px;height:220px;opacity:0">' +
        '<svg viewBox="0 0 100 100" style="position:absolute;left:0;top:0;width:220px;height:220px;overflow:visible"><g id="mo_woodsTxIn">' +
        '<path d="M16 16 L84 84 M84 16 L16 84" fill="none" stroke="' + PAPER + '" stroke-width="30" stroke-linecap="round"/>' +
        '<path d="M16 16 L84 84 M84 16 L16 84" fill="none" stroke="' + RED + '" stroke-width="18" stroke-linecap="round"/></g></svg></div>');
      st.wt = true;
    }
    var XA = [193, (o.y || 196) - 24], XB = [667, (o.y || 196) - 24];
    shake(t, 0.25, 10);
    R.camTo(t + 0.05, 1.3, 545, 850, 0.22, "power3.out");               // zastane: kamera skoci blizsie
    R.setFace(t, "shocked"); Hh.look(0, -6, t, 0.12);
    var n = Math.max(2, Math.floor(dur / 0.3));
    for (i = 0; i < n; i++) {
      var tt = t + 0.15 + i * 0.3, P = i % 2 ? XB : XA;
      tl.set("#mo_woodsTx", { x: P[0], y: P[1] }, tt);
      if (i === 0) PF.S("#mo_woodsTx", { opacity: 1 }, tt);
      tl.fromTo("#mo_woodsTxIn", { scale: 1.8, rotation: -18, svgOrigin: "50 50" }, { scale: 1, rotation: i % 2 ? 6 : -6, svgOrigin: "50 50", duration: 0.13, ease: "power3.in", immediateRender: false }, tt);
      tl.fromTo("#mo_ch" + (i % 2 ? "B" : "A"), { y: 0 }, { y: 10, duration: 0.07, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, tt + 0.13);
      PF.punch(tt + 0.13, 1.035);
    }
    var te = t + 0.15 + n * 0.3;
    PF.O("#mo_woodsTx", 1, 0, te - 0.1, 0.12);
    tl.fromTo("#mo_chA,#mo_chB", { scale: 1 }, { scale: 1.12, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, te);
    R.setFace(te + 0.2, C().face0); Hh.look(0, 0, te + 0.2, 0.2);
    R.camTo(te + 0.1, 1.6, 548, 800, 0.25, "power3.out");               // "harder to find": este blizsie na tvar
    var tb = o.back ? PF.at(o.key || "b1", o.back, 0) : te + 0.9;      // spat na celok (napr. na "Lock")
    R.camTo(tb + 0.2, 1.0, 540, 960, 0.3, "power2.inOut");
    return null;
  };
})();
