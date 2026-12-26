// pack_ice.js - momenty pre video 061 You Just Fell Through Ice (zamrznuty rybnik za sumraku, hrdina v diere v lade)
// ice    ""      = scena od snimku 0: sumrak, breh s chatkou, ladova plocha, diera, hrdina vo vode po hrud, rez ladom a vodou (bez dirty)
//        "open"  = naraz od snimku 0: sprska, lad sa zatrasie, hrdina sa ponori a vyskoci
//        "crack" = biele praskliny prebehnu po lade (samy zmiznu)
//        "dunk"  = hrdina sa znova ponori, sprska
//        "cam"   = pohyb kamery (o: s, x, y, d)
//        "turn"  = otoci sa spat: hlava a trup dolava, prerusovana sipka k vlastnym stopam (dirty "iturn" + "ipose")
//        "steps" = stopy na lade zasvietia od diery spat (dirty "isteps")
//        "strong"= lavy lad zasvieti nazeleno + stitok LIKELY STRONGEST (dirty "istrong")
//        "hands" = ruky na lad pred sebou, iskricky (dirty "ipose")
//        "solid" = lad pod rukami sa zaleskne (bez dirty)
//        "kick"  = nohy kopu pod vodou, bubliny (dirty "ipose")
//        "out"   = telo sa naklopi do vodorovna a vysunie na lad, kamera ide s nim (dirty "ipose")
//        "ghost" = prerusovana stojaca postava, lad pod nou praska, cervene X (samo zmizne)
//        "gold"  = zlata sipka spat po stopach (dirty "igold")
// iface  = vyraz tvare bez pohybu kamery (dirty "face")
// icouch "" = karta hore: divak na gauci + DO THIS WITH ME; "sit" = usadi sa; "1".."4" = cislo a text kroku; "point" / "flat" / "feet" = gesto divaka (dirty "icouch")
// imap   pohlad zhora (celoplosny panel): "" = rybnik, diera, hrdina; "arrows" = 4 sive sipky; "same" = pulz + otazniky; "tease" = kruh skace medzi sipkami;
//        "trail" = stopy spat k chatke; "lie" = vysunie sa na lad a lezi; "roll" = kotula sa od diery; "warm" = vstane, ide do chatky, svetlo a dym;
//        "dry" = uterak + fajka; "off" (dirty "imap")
// iruler karta CLEAR ICE: "" = pravitko sa zapichne do tenkeho ladu; "thin" = lad cerveny + STAY OFF; "four" = ciara 4 IN (dirty "iruler")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake, uid = H.uid;
  var INK = "#2b2320", RED = "#d9483b", PAPER = "#fbf5ea", GRN = "#3aa45c", GOLD = "#f6c343";
  var SUIT = "#2e8a57", SUITD = "#1f6640", SKIN = "#b97a4d", SKIND = "#9a603a", CAP = "#f08a2b";
  var WL = 992, IT = 976, IB = 1064, HL = 322, HR = 758, HOR = 868;   // hladina v diere, vrch a spodok ladu, okraje diery, horizont (svet)
  function TOT() { return PF.VO.total || 30; }
  function yoyoY(sel, a, b, per) {          // kmitanie cele video, konci v pociatocnom stave
    if (!(PF.VO.total > 0)) return; var p = PF.loopPeriod(per), n = Math.max(1, Math.round(TOT() / p));
    tl.fromTo(sel, { y: a }, { y: b, duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, 0);
  }
  function yoyoUntil(sel, from, to, per, t0, t1) {
    var n = Math.max(1, Math.floor((t1 - t0) / per));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), t0);
  }
  function wave(y, a, s, x0, x1) { var d = "M" + x0 + " " + y; for (var x = x0; x < x1; x += 2 * s) d += " q" + s / 2 + " " + (-a) + " " + s + " 0 q" + s / 2 + " " + a + " " + s + " 0"; return d; }
  function faceBack() { R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function pop(sel, t, s0) {
    PF.O(sel, 0, 1, t, 0.05);
    tl.fromTo(sel, { scale: s0 || 2.2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.16, ease: "power3.in", immediateRender: false }, t);
  }
  function pose(Hh) {                       // navrat do diery: vzpriamene, ruky a nohy v pokoji, pohlad rovno
    var p = Hh.p, a0 = C().arms0;
    R.dirty("ipose", function (tt, d) { var q = d || 0.01; Hh.move(0, 0, 0, tt, d || 0); PF.X(p + "up", { r: 0 }, tt, d || 0); PF.X(p + "head", { r: 0 }, tt, d || 0);
      Hh.arm("L", a0[0], tt, q); Hh.arm("R", a0[1], tt, q); Hh.leg("L", 0, tt, q); Hh.leg("R", 0, tt, q); Hh.look(0, 0, tt, q); });
  }

  // ================= SCENA zboku (stavia sa raz, je tam od snimku 0 po posledny)
  var slabL = "M-900 " + IT + " H" + (HL - 22) + " L" + (HL - 6) + " " + (IT + 12) + " L" + (HL - 18) + " " + (IT + 30) + " L" + (HL + 4) + " " + (IT + 52) + " L" + (HL - 10) + " " + IB + " H-900 Z";
  var slabR = "M1980 " + IT + " H" + (HR + 22) + " L" + (HR + 6) + " " + (IT + 14) + " L" + (HR + 20) + " " + (IT + 34) + " L" + (HR - 4) + " " + (IT + 56) + " L" + (HR + 12) + " " + IB + " H1980 Z";
  function build() {
    if (st.ice) return st.ice;
    var Hh = C().hero, p = Hh.p, m = "", f = "", i, rr = PF.rnd(6101);
    ["fd_B", "fd_M", "fd_F"].forEach(function (id) { var e = document.getElementById(id); if (e) e.style.display = "none"; });
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_icSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2150"/><stop offset="0.5" stop-color="#4a3a78"/><stop offset="0.82" stop-color="#c9707a"/><stop offset="1" stop-color="#f4b27e"/></linearGradient>' +
      '<linearGradient id="mo_icPl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b4d6"/><stop offset="1" stop-color="#dfe7f4"/></linearGradient>' +
      '<linearGradient id="mo_icSl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef8ff"/><stop offset="1" stop-color="#9fcbea"/></linearGradient>' +
      '<linearGradient id="mo_icDp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6a9e"/><stop offset="0.5" stop-color="#173f66"/><stop offset="1" stop-color="#0b2240"/></linearGradient>' +
      '<radialGradient id="mo_icSunG"><stop offset="0" stop-color="#ffd59a" stop-opacity="0.85"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient>');
    m += '<rect x="-900" y="-1000" width="2880" height="' + (HOR + 1040) + '" fill="url(#mo_icSky)"/>';
    for (i = 0; i < 16; i++) m += '<circle cx="' + (-300 + rr() * 1700).toFixed(0) + '" cy="' + (-300 + rr() * 640).toFixed(0) + '" r="' + (2 + rr() * 3).toFixed(1) + '" fill="#ffffff" opacity="' + (0.4 + rr() * 0.5).toFixed(2) + '"/>';
    m += '<circle cx="880" cy="' + (HOR - 34) + '" r="230" fill="url(#mo_icSunG)"/><circle cx="880" cy="' + (HOR - 30) + '" r="62" fill="#ffd08a"/>';
    // daleky breh: kopce, smreky, chatka s rozsvietenym oknom vlavo
    m += '<path d="M-900 ' + (HOR + 6) + ' V' + (HOR - 40) + ' C -500 ' + (HOR - 90) + ' -200 ' + (HOR - 50) + ' 200 ' + (HOR - 64) + ' C 600 ' + (HOR - 80) + ' 900 ' + (HOR - 40) + ' 1980 ' + (HOR - 60) + ' V' + (HOR + 6) + ' Z" fill="#3a3262"/>';
    var pines = "";
    [[-520, 1.0], [-430, 0.8], [-160, 1.1], [-90, 0.8], [260, 0.9], [330, 1.2], [420, 0.8], [640, 1.0], [1100, 1.1], [1190, 0.8], [1300, 1.0]].forEach(function (q) {
      var x = q[0], s = q[1], b = HOR - 30; pines += '<path d="M' + x + ' ' + (b - 120 * s).toFixed(0) + ' L' + (x + 36 * s).toFixed(0) + ' ' + b + ' L' + (x - 36 * s).toFixed(0) + ' ' + b + ' Z"/>'; });
    m += '<g fill="#272149">' + pines + '</g>';
    m += '<g transform="translate(60 ' + (HOR - 34) + ')"><rect x="-46" y="-50" width="92" height="56" fill="#4b3a4f"/><path d="M-58 -46 L0 -92 L58 -46 Z" fill="#33283a"/>' +
      '<rect x="-30" y="-36" width="22" height="20" fill="#ffd27a"/><rect x="10" y="-36" width="22" height="20" fill="#ffd27a"/><rect x="18" y="-100" width="12" height="30" fill="#33283a"/></g>';
    // ladova plocha (za postavou)
    m += '<rect x="-900" y="' + HOR + '" width="2880" height="' + (IT - HOR + 40) + '" fill="url(#mo_icPl)"/>';
    m += '<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.55"><path d="M-300 ' + (HOR + 20) + ' h260 M500 ' + (HOR + 14) + ' h180 M900 ' + (HOR + 30) + ' h300 M-100 ' + (HOR + 62) + ' h220" stroke-width="5"/></g>';
    m += '<g fill="none" stroke="#7f91b8" stroke-width="5" stroke-linecap="round" opacity="0.8"><path d="M' + (HL + 10) + ' ' + (IT - 6) + ' L 230 ' + (IT - 22) + ' L 150 ' + (IT - 30) + ' M' + (HL + 20) + ' ' + (IT - 10) + ' L 300 ' + (HOR + 60) + ' L 250 ' + (HOR + 34) +
      ' M' + (HR - 10) + ' ' + (IT - 8) + ' L 860 ' + (IT - 26) + ' L 990 ' + (IT - 30) + ' M' + (HR - 20) + ' ' + (IT - 12) + ' L 790 ' + (HOR + 50) + '"/></g>';
    // stopy vlavo: od diery spat k brehu (perspektiva)
    var fp = "", fg = "";
    for (i = 0; i < 8; i++) { var q = i / 7, x = 286 - q * 560, y = IT - 16 - q * (IT - HOR - 34) + (i % 2 ? 6 : -6), rx = 18 - q * 9, ry = 7 - q * 3;
      fp += '<ellipse cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="#8494b8" opacity="0.7"/>';
      fg += '<ellipse id="mo_icFg' + i + '" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="' + (rx + 4).toFixed(1) + '" ry="' + (ry + 3).toFixed(1) + '" fill="#fff3b0" stroke="' + GOLD + '" stroke-width="3" opacity="0"/>'; }
    m += '<g>' + fp + '</g><g>' + fg + '</g>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_icBg">' + m + '</g>');
    // pred postavou: voda v diere, lad v reze, voda pod ladom (postava je za nou)
    f += '<rect x="-900" y="' + (IB - 4) + '" width="2880" height="1900" fill="url(#mo_icDp)" opacity="0.74"/>';
    f += '<g opacity="0.09" fill="#ffffff"><path d="M120 ' + IB + ' L 240 ' + IB + ' L 60 1900 L -160 1900 Z"/><path d="M880 ' + IB + ' L 960 ' + IB + ' L 1180 1900 L 1000 1900 Z"/></g>';
    f += '<g id="mo_icHw"><path d="' + wave(WL, 7, 34, HL - 20, HR + 20) + ' V' + (IB + 4) + ' H' + (HL - 20) + ' Z" fill="#3f8cc6" fill-opacity="0.66"/>' +
      '<path d="' + wave(WL, 7, 34, HL - 20, HR + 20) + '" fill="none" stroke="#e8f7ff" stroke-width="7" stroke-linecap="round"/></g>';
    f += '<g id="mo_icShA"><path d="M' + (HL + 6) + ' ' + (WL - 6) + ' l40 -10 l30 14 l-26 14 z" fill="#e6f4ff" stroke="#9fcbea" stroke-width="3"/></g>' +
      '<g id="mo_icShB"><path d="M' + (HR - 70) + ' ' + (WL - 4) + ' l34 -12 l26 10 l-20 16 z" fill="#e6f4ff" stroke="#9fcbea" stroke-width="3"/></g>';
    f += '<g filter="url(#cut)"><path d="' + slabL + '" fill="url(#mo_icSl)" stroke="#ffffff" stroke-width="5"/><path d="' + slabR + '" fill="url(#mo_icSl)" stroke="#ffffff" stroke-width="5"/></g>';
    f += '<path id="mo_icStr" d="' + slabL + '" fill="#8ff0b0" opacity="0"/>';
    f += '<g fill="none" stroke="#b5d5ee" stroke-width="4" stroke-linecap="round"><path d="M-200 ' + (IT + 30) + ' l90 14 l60 -10 M120 ' + (IT + 50) + ' l70 -16 M900 ' + (IT + 36) + ' l80 12 l70 -14"/></g>';
    f += '<path d="M-900 ' + (IT - 4) + ' H' + (HL - 20) + ' M' + (HR + 20) + ' ' + (IT - 4) + ' H1980" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>';
    document.getElementById(p + "float").insertAdjacentHTML("afterend", '<g id="mo_icFront">' + f + '</g><g id="mo_icFx"></g>');
    yoyoY("#mo_icHw", -5, 5, 2.4); yoyoY("#mo_icShA", -6, 4, 1.9); yoyoY("#mo_icShB", 5, -5, 2.2);
    Hh.shadow(false, 0);
    UI();
    st.ice = { on: true };
    return st.ice;
  }
  function splash(x, t, big) {
    var id = uid("mo_icS"), g = document.getElementById("mo_icFx"), h = "", k = big ? 1.6 : 1, dd = [[-40, -54, 12], [0, -84, 15], [40, -58, 11], [-70, -30, 9], [70, -34, 9]];
    dd.forEach(function (q, i) { h += '<circle id="' + id + 'd' + i + '" cx="' + x + '" cy="' + WL + '" r="' + (q[2] * k).toFixed(0) + '" fill="#ffffff"/>'; });
    g.insertAdjacentHTML("beforeend", '<g id="' + id + '" opacity="0"><ellipse id="' + id + 'r" cx="' + x + '" cy="' + (WL + 4) + '" rx="40" ry="10" fill="none" stroke="#ffffff" stroke-width="6"/>' + h + '</g>');
    PF.O("#" + id, 0, 1, t, 0.03);
    dd.forEach(function (q, i) { tl.fromTo("#" + id + "d" + i, { x: 0, y: 0 }, { x: q[0] * k, y: q[1] * k, duration: 0.32, ease: "power2.out", immediateRender: false }, t); });
    tl.fromTo("#" + id + "r", { attr: { rx: 30, ry: 8 } }, { attr: { rx: 90 * k, ry: 20 * k }, duration: 0.42, ease: "power1.out", immediateRender: false }, t);
    PF.O("#" + id, 1, 0, t + 0.28, 0.2);
  }
  function sparks(x, y, t, n, col) {        // ladove iskricky (svet)
    var g = document.getElementById("mo_icFx"), id = uid("mo_icK"), i;
    for (i = 0; i < (n || 6); i++) {
      var a = i / (n || 6) * Math.PI * 2 + 0.3, sid = id + "s" + i;
      g.insertAdjacentHTML("beforeend", '<g id="' + sid + '" opacity="0"><path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill="' + (col || "#ffffff") + '" stroke="#9fcbea" stroke-width="2"/></g>');
      PF.S("#" + sid, { opacity: 1 }, t);
      tl.fromTo("#" + sid, { x: x, y: y, scale: 0.4 }, { x: x + Math.cos(a) * 70, y: y + Math.sin(a) * 50 - 20, scale: 1.2, duration: 0.35, ease: "power2.out", immediateRender: false }, t);
      PF.O("#" + sid, 1, 0, t + 0.25, 0.15);
    }
  }
  function bubbles(x, y, t, n) {
    var g = document.getElementById("mo_icFx"), id = uid("mo_icB"), i, rr = PF.rnd(Math.round(t * 100));
    for (i = 0; i < n; i++) {
      var sid = id + "b" + i, tt = t + i * 0.09, dx = (rr() - 0.5) * 80;
      PF.el("circle", { id: sid, cx: 0, cy: 0, r: (6 + rr() * 8).toFixed(1), fill: "none", stroke: "#cfeaff", "stroke-width": 4, opacity: 0 }, g);
      PF.S("#" + sid, { opacity: 0.9 }, tt);
      tl.fromTo("#" + sid, { x: x + dx, y: y }, { x: x + dx * 1.4, y: IB + 20, duration: 0.6, ease: "power1.in", immediateRender: false }, tt);
      PF.O("#" + sid, 0.9, 0, tt + 0.45, 0.15);
    }
  }

  M.ice = function (t, mode, t1, o) {
    o = o || {}; build();
    var Hh = C().hero, p = Hh.p, a0 = C().arms0, T1 = t1 || t + 2, g = document.getElementById("mo_icFx"), i;
    if (!mode) return null;
    if (mode === "open") {                    // naraz od snimku 0
      splash(540, t, true); splash(420, t + 0.06); splash(660, t + 0.1);
      PF.XY(p + "float", { ty: 34 }, t, 0.16, "power2.out", 1);
      PF.punch(t + 0.04, 1.04); shake(t + 0.02, 0.35, 12);
      return null;
    }
    if (mode === "crack") {                   // biele praskliny prebehnu po lade
      var id = uid("mo_icCr"), paths = ["M" + (HL - 10) + " " + (IT + 2) + " L 200 " + (IT + 8) + " L 120 " + (IT - 6) + " L -40 " + (IT + 4) + " L -200 " + (IT - 2),
        "M" + (HR + 10) + " " + (IT + 2) + " L 860 " + (IT - 6) + " L 960 " + (IT + 8) + " L 1100 " + (IT - 2) + " L 1260 " + (IT + 6),
        "M" + (HL + 30) + " " + (IT - 8) + " L 280 " + (HOR + 70) + " L 330 " + (HOR + 40) + " L 300 " + (HOR + 14),
        "M" + (HR - 30) + " " + (IT - 8) + " L 820 " + (HOR + 64) + " L 760 " + (HOR + 36) + " L 800 " + (HOR + 12)];
      var h = ""; paths.forEach(function (d, k) { h += '<path id="' + id + 'p' + k + '" d="' + d + '" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'; });
      g.insertAdjacentHTML("beforeend", '<g id="' + id + '">' + h + '</g>');
      paths.forEach(function (d, k) { PF.draw(id + "p" + k, t + k * 0.05, 0.3, "power2.out"); });
      PF.O("#" + id, 1, 0, Math.min(t + 1.0, T1 - 0.2), 0.3);
      tl.fromTo("#mo_flash", { opacity: 0.55 }, { opacity: 0, duration: 0.3, ease: "power1.out", immediateRender: false }, t);
      PF.punch(t + 0.05, 1.03); shake(t, 0.3, 9);
      return null;
    }
    if (mode === "dunk") {
      PF.XY(p + "float", { ty: 26 }, t, 0.15, "power2.out", 1);
      splash(470, t + 0.08); splash(610, t + 0.12);
      shake(t + 0.05, 0.2, 6);
      return null;
    }
    if (mode === "cam") { R.camTo(t, o.s || 1.2, o.x == null ? 540 : o.x, o.y == null ? 960 : o.y, o.d || 0.35, "power2.inOut"); return null; }
    if (mode === "turn") {                    // otoci sa spat k vlastnym stopam
      PF.X(p + "up", { r: -7 }, t, 0.35, "power2.out"); PF.X(p + "head", { r: -9 }, t, 0.3, "power2.out");
      Hh.look(-12, 2, t, 0.15); splash(440, t + 0.1);
      R.camTo(t, o.s || 1.15, o.x == null ? 420 : o.x, o.y == null ? 880 : o.y, 0.3, "power2.out");
      pose(Hh);
      if (!document.getElementById("mo_icTurn")) {
        g.insertAdjacentHTML("beforeend", '<g id="mo_icTurn" opacity="0"><path id="mo_icTurnP" d="M520 560 C 380 470 170 540 110 790" fill="none" stroke="' + GOLD + '" stroke-width="20" stroke-linecap="round" stroke-dasharray="34 22"/>' +
          '<path d="M66 734 L108 812 L170 748" fill="none" stroke="' + GOLD + '" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></g>');
      }
      PF.O("#mo_icTurn", 0, 1, t + 0.1, 0.12);
      tl.fromTo("#mo_icTurnP", { attr: { "stroke-dashoffset": 0 } }, { attr: { "stroke-dashoffset": -224 }, duration: 1.2, ease: "none", repeat: Math.max(0, Math.floor((T1 - t - 0.3) / 1.2) - 1), immediateRender: false }, t + 0.1);
      R.dirty("iturn", function (tt, d) { PF.O("#mo_icTurn", 1, 0, tt, d ? 0.15 : 0.01); });
      return "body";
    }
    if (mode === "steps") {
      for (i = 0; i < 8; i++) { PF.O("#mo_icFg" + i, 0, 1, t + i * 0.08, 0.08); tl.fromTo("#mo_icFg" + i, { scale: 1.8, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, t + i * 0.08); }
      R.dirty("isteps", function (tt, d) { for (var j = 0; j < 8; j++) PF.O("#mo_icFg" + j, 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "strong") {                  // lavy lad zasvieti + stitok
      if (!document.getElementById("mo_icTag")) {
        g.insertAdjacentHTML("beforeend", '<g id="mo_icTag" opacity="0"><g id="mo_icTagIn"><path d="M240 ' + (IB + 6) + ' l-22 30 h44 z" fill="' + PAPER + '"/>' +
          '<rect x="40" y="' + (IB + 34) + '" width="400" height="84" rx="16" fill="' + PAPER + '" stroke="' + GRN + '" stroke-width="7"/>' +
          '<text x="240" y="' + (IB + 91) + '" style="font-family:Pop;font-weight:600;font-size:40px;text-anchor:middle;fill:#23703c">LIKELY STRONGEST</text></g></g>');
        PF.P("mo_icTagIn", 240, IB + 40, {});
      }
      PF.O("#mo_icStr", 0, 0.6, t, 0.2);
      tl.fromTo("#mo_icStr", { opacity: 0.6 }, { opacity: 0.3, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 2 * Math.max(1, Math.floor((T1 - t - 0.5) / 0.6)) - 1, immediateRender: false }, t + 0.2);
      PF.O("#mo_icTag", 0, 1, t + 0.1, 0.05);
      PF.X("mo_icTagIn", { s: 0.3 }, t + 0.1, 0); PF.X("mo_icTagIn", { s: 1 }, t + 0.11, 0.3, "back.out(2.4)");
      sparks(150, IT, t + 0.1, 6); PF.punch(t + 0.1, 1.02);
      R.dirty("istrong", function (tt, d) { var q = d ? 0.15 : 0.01; PF.O("#mo_icStr", 0.6, 0, tt, q); PF.O("#mo_icTag", 1, 0, tt, q); });
      return null;
    }
    if (mode === "hands") {                   // ruky na lad pred sebou
      PF.X(p + "up", { r: -15 }, t, 0.3, "power2.out"); PF.X(p + "head", { r: -6 }, t, 0.3);
      Hh.arm("L", o.al || 84, t, 0.28, "power2.out"); Hh.arm("R", o.ar || 58, t + 0.04, 0.28, "power2.out");
      Hh.look(-12, 6, t, 0.15);
      var hl = H.handPt("L", 428, 1160), hr = H.handPt("R", 652, 1160);
      sparks(hl[0], hl[1] + 20, t + 0.3, 6); sparks(hr[0], hr[1] + 20, t + 0.34, 5);
      PF.punch(t + 0.3, 1.03); shake(t + 0.3, 0.18, 6);
      pose(Hh);
      return null;
    }
    if (mode === "solid") {
      PF.O("#mo_icStr", 0, 0.5, t, 0.1); PF.O("#mo_icStr", 0.5, 0, t + 0.25, 0.3);
      sparks(120, IT - 6, t, 5); sparks(260, IT - 10, t + 0.1, 5);
      return null;
    }
    if (mode === "kick") {                    // nohy kopu pod vodou
      var dk = Math.min(o.dur || 1.0, T1 - t - 0.2), per = 0.2, n = Math.max(2, Math.floor(dk / per));
      for (i = 0; i < n; i++) { var tt = t + i * per, sg = i % 2 ? 1 : -1;
        Hh.leg("L", 24 * sg, tt, per * 0.9, "sine.inOut"); Hh.leg("R", -24 * sg, tt, per * 0.9, "sine.inOut"); }
      Hh.leg("L", 0, t + n * per, 0.12); Hh.leg("R", 0, t + n * per, 0.12);
      var fl = H.pt(494, 1440), fr = H.pt(586, 1440);
      bubbles(fl[0], fl[1], t + 0.1, 5); bubbles(fr[0], fr[1], t + 0.2, 5);
      pose(Hh);
      return null;
    }
    if (mode === "out") {                     // do vodorovna a von na lad (hlava dolava)
      PF.X(p + "up", { r: 0 }, t, 0.3); PF.X(p + "head", { r: 0 }, t, 0.3);
      Hh.move(-70, -70, -42, t, 0.42, "power2.inOut");
      Hh.arm("L", 120, t, 0.35); Hh.arm("R", -40, t, 0.35); Hh.leg("L", 8, t, 0.3); Hh.leg("R", -8, t, 0.3);
      Hh.move(o.tx || -330, o.ty || -236, -80, t + 0.44, 0.62, "power2.out");
      Hh.arm("L", 60, t + 0.5, 0.4);
      splash(420, t + 0.4, true); sparks(200, IT - 10, t + 0.9, 6);
      if (document.getElementById("mo_icTurn")) PF.O("#mo_icTurn", 1, 0, t, 0.15);
      R.camTo(t + 0.4, o.s || 1.0, o.cx || 150, o.cy || 880, 0.6, "power2.inOut");
      pose(Hh);
      return null;
    }
    if (mode === "ghost") {                   // stojaca postava = lad pod nou praska
      var gx = o.x || 230, id2 = uid("mo_icG");
      g.insertAdjacentHTML("beforeend", '<g id="' + id2 + '" opacity="0"><g id="' + id2 + 'In"><g fill="#ffffff" fill-opacity="0.35" stroke="#ffffff" stroke-width="9" stroke-dasharray="20 12" stroke-linejoin="round">' +
        '<circle cx="' + gx + '" cy="' + (IT - 560) + '" r="105"/><path d="M' + (gx - 110) + ' ' + (IT - 440) + ' Q ' + gx + ' ' + (IT - 470) + ' ' + (gx + 110) + ' ' + (IT - 440) + ' L ' + (gx + 120) + ' ' + (IT - 190) + ' L ' + (gx - 120) + ' ' + (IT - 190) + ' Z"/>' +
        '<path d="M' + (gx - 50) + ' ' + (IT - 190) + ' V' + (IT - 6) + ' M' + (gx + 50) + ' ' + (IT - 190) + ' V' + (IT - 6) + '" stroke-linecap="round"/></g></g>' +
        '<g id="' + id2 + 'c" fill="none" stroke="#2a5d8f" stroke-width="7" stroke-linecap="round"><path id="' + id2 + 'c0" d="M' + gx + ' ' + IT + ' l-70 20 l-50 -8 l-60 24"/><path id="' + id2 + 'c1" d="M' + gx + ' ' + IT + ' l80 18 l40 -10 l70 22"/>' +
        '<path id="' + id2 + 'c2" d="M' + gx + ' ' + IT + ' l10 40 l-20 30"/></g>' +
        '<g id="' + id2 + 'x" opacity="0"><path d="M' + (gx - 150) + ' ' + (IT - 680) + ' L' + (gx + 150) + ' ' + (IT - 40) + ' M' + (gx + 150) + ' ' + (IT - 680) + ' L' + (gx - 150) + ' ' + (IT - 40) + '" stroke="' + PAPER + '" stroke-width="64" stroke-linecap="round"/>' +
        '<path d="M' + (gx - 150) + ' ' + (IT - 680) + ' L' + (gx + 150) + ' ' + (IT - 40) + ' M' + (gx + 150) + ' ' + (IT - 680) + ' L' + (gx - 150) + ' ' + (IT - 40) + '" stroke="' + RED + '" stroke-width="40" stroke-linecap="round"/></g></g>');
      PF.P(id2 + "In", gx, IT, { sx: 0.82, sy: 0.5 });
      PF.O("#" + id2, 0, 1, t, 0.1); PF.X(id2 + "In", { sy: 0.82 }, t, 0.3, "back.out(2)");
      for (i = 0; i < 3; i++) PF.draw(id2 + "c" + i, t + 0.25 + i * 0.05, 0.25, "power2.out");
      var tx2 = t + (o.xdelay || 0.3);
      PF.O("#" + id2 + "x", 0, 1, tx2, 0.04);
      tl.fromTo("#" + id2 + "x", { scale: 2.2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.15, ease: "power3.in", immediateRender: false }, tx2);
      PF.punch(tx2 + 0.15, 1.04); shake(tx2 + 0.15, 0.25, 10);
      PF.O("#" + id2, 1, 0, Math.max(tx2 + 0.5, Math.min(t + (o.hold || 1.4), T1 - 0.2)), 0.2);
      return null;
    }
    if (mode === "gold") {                    // zlata sipka spat po stopach
      if (!document.getElementById("mo_icGd")) {
        g.insertAdjacentHTML("beforeend", '<g id="mo_icGd" opacity="0"><path id="mo_icGdP" d="M300 ' + (IT - 40) + ' Q 190 ' + (IT - 110) + ' 70 ' + (IT - 74) + '" fill="none" stroke="' + GOLD + '" stroke-width="22" stroke-linecap="round" stroke-dasharray="36 22"/>' +
          '<path d="M112 ' + (IT - 112) + ' L62 ' + (IT - 74) + ' L114 ' + (IT - 40) + '" fill="none" stroke="' + GOLD + '" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></g>');
      }
      PF.O("#mo_icGd", 0, 1, t, 0.12);
      tl.fromTo("#mo_icGdP", { attr: { "stroke-dashoffset": 0 } }, { attr: { "stroke-dashoffset": -232 }, duration: 0.8, ease: "none", repeat: Math.max(0, Math.floor((T1 - t - 0.3) / 0.8) - 1), immediateRender: false }, t);
      for (i = 0; i < 8; i++) PF.O("#mo_icFg" + i, 0, 1, t + i * 0.06, 0.08);
      Hh.look(-12, 0, t, 0.15);
      sparks(HL - 40, IT - 30, t, 6, GOLD); PF.punch(t + 0.05, 1.025);
      R.dirty("igold", function (tt, d) { var q = d ? 0.15 : 0.01; PF.O("#mo_icGd", 1, 0, tt, q); for (var j = 0; j < 8; j++) PF.O("#mo_icFg" + j, 1, 0, tt, q); C().hero.look(0, 0, tt, q); });
      return null;
    }
    return null;
  };

  M.iface = function (t, name, t1, o) { R.setFace(t, name || "worried"); faceBack(); return null; };

  // ================= karta divaka na gauci (hore)
  var STEPS = { "1": ["TURN BACK", "YOU: POINT BEHIND YOU"], "2": ["HANDS FLAT", "YOU: HANDS ON YOUR KNEES"], "3": ["KICK", "YOU: WIGGLE YOUR FEET"], "4": ["ROLL AWAY", "LIE FLAT, DON'T STAND"] };
  function couch() {
    if (st.icc) return st.icc;
    var V = "#5d6f94", VD = "#46557a", VS = "#e3ae82", VSD = "#c68b5e", J = "#34466a";
    var sv = '<rect x="20" y="70" width="380" height="170" rx="30" fill="#b5523b" stroke="#8a3a28" stroke-width="6"/>' +
      '<rect x="10" y="206" width="400" height="74" rx="22" fill="#c7634a" stroke="#8a3a28" stroke-width="6"/>' +
      '<rect x="0" y="148" width="62" height="140" rx="26" fill="#a9492f" stroke="#8a3a28" stroke-width="6"/><rect x="358" y="148" width="62" height="140" rx="26" fill="#a9492f" stroke="#8a3a28" stroke-width="6"/>' +
      '<rect x="30" y="284" width="20" height="22" rx="4" fill="#5a3a2c"/><rect x="370" y="284" width="20" height="22" rx="4" fill="#5a3a2c"/>' +
      '<g id="mo_icV"><g id="mo_icVb">' +
      '<rect x="180" y="226" width="40" height="44" rx="14" fill="' + J + '"/><rect x="230" y="226" width="40" height="44" rx="14" fill="' + J + '"/>' +
      '<rect x="182" y="258" width="36" height="48" rx="12" fill="' + J + '"/><rect x="232" y="258" width="36" height="48" rx="12" fill="' + J + '"/>' +
      '<g id="mo_icVfL"><ellipse cx="196" cy="310" rx="26" ry="13" fill="#ffffff" stroke="#c9ced6" stroke-width="3"/><path d="M178 306 h34" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/></g>' +
      '<g id="mo_icVfR"><ellipse cx="254" cy="310" rx="26" ry="13" fill="#ffffff" stroke="#c9ced6" stroke-width="3"/><path d="M238 306 h34" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/></g>' +
      '<rect x="166" y="138" width="118" height="102" rx="34" fill="' + V + '" stroke="' + VD + '" stroke-width="5"/>' +
      '<g id="mo_icVh"><circle cx="225" cy="96" r="46" fill="' + VS + '" stroke="' + VSD + '" stroke-width="4"/><path d="M181 88 C 182 50 268 46 270 90 C 250 70 200 72 181 88 Z" fill="#3a2a20"/>' +
      '<circle cx="209" cy="100" r="6" fill="' + INK + '"/><circle cx="241" cy="100" r="6" fill="' + INK + '"/><path d="M211 118 q14 10 28 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></g>' +
      '<g id="mo_icVaL"><rect x="154" y="146" width="26" height="92" rx="13" fill="' + V + '" stroke="' + VD + '" stroke-width="4"/><g id="mo_icVhL"><ellipse cx="167" cy="244" rx="15" ry="15" fill="' + VS + '" stroke="' + VSD + '" stroke-width="3"/></g></g>' +
      '<g id="mo_icVaR"><rect x="270" y="146" width="26" height="92" rx="13" fill="' + V + '" stroke="' + VD + '" stroke-width="4"/><g id="mo_icVhR"><ellipse cx="283" cy="244" rx="15" ry="15" fill="' + VS + '" stroke="' + VSD + '" stroke-width="3"/></g></g>' +
      '</g></g>' +
      '<g id="mo_icVp" opacity="0"><path id="mo_icVpP" d="M318 54 C 330 6 210 0 120 46" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round" stroke-dasharray="18 12"/><path d="M134 24 L114 50 L146 60" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<g id="mo_icVm" opacity="0" stroke="' + RED + '" stroke-width="6" stroke-linecap="round"><path d="M140 236 l-16 -6 M140 252 l-18 4 M312 236 l16 -6 M312 252 l18 4"/></g>' +
      '<g id="mo_icVw" opacity="0" stroke="' + RED + '" stroke-width="6" stroke-linecap="round" fill="none"><path d="M160 300 q-10 10 0 20 M290 300 q10 10 0 20"/></g>';
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_icC" style="position:absolute;left:60px;top:126px;width:960px;opacity:0">' +
      '<div id="mo_icCIn" style="background:' + PAPER + ';border-radius:20px;box-shadow:0 10px 0 rgba(43,35,32,.35);display:flex;align-items:center;padding:14px 22px 14px 16px;box-sizing:border-box;width:960px;height:362px;transform-origin:50% 50%">' +
      '<svg viewBox="0 0 420 330" style="position:static;display:block;width:420px;height:330px;flex:none;overflow:visible">' + sv + '</svg>' +
      '<div style="flex:1;padding-left:22px">' +
      '<div style="display:flex;align-items:center;gap:16px"><div id="mo_icCN" style="flex:none;width:100px;height:100px;border-radius:50px;background:' + RED + ';color:#ffffff;font-family:Pop;font-weight:600;font-size:64px;line-height:100px;text-align:center;display:none">1</div>' +
      '<div id="mo_icCT" style="font-family:Pop;font-weight:600;font-size:58px;line-height:1.05;color:' + INK + '">DO THIS<br>WITH ME</div></div>' +
      '<div id="mo_icCS" style="font-family:Hand;font-weight:700;font-size:36px;letter-spacing:.06em;line-height:1.2;color:' + RED + ';margin-top:16px">STAY SEATED</div>' +
      '</div></div></div>');
    PF.P("mo_icV", 225, 300, {}); PF.P("mo_icVb", 225, 300, {}); PF.P("mo_icVh", 225, 130, {});
    PF.P("mo_icVaL", 167, 152, { r: 8 }); PF.P("mo_icVaR", 283, 152, { r: -8 });
    PF.P("mo_icVhL", 167, 244, {}); PF.P("mo_icVhR", 283, 244, {});
    PF.P("mo_icVfL", 180, 312, {}); PF.P("mo_icVfR", 270, 312, {});
    st.icc = { on: false };
    return st.icc;
  }
  function couchRest(tt, d) {
    var q = d || 0;
    PF.X("mo_icVaL", { r: 8 }, tt, q); PF.X("mo_icVaR", { r: -8 }, tt, q);
    PF.X("mo_icVhL", { sx: 1, sy: 1 }, tt, q); PF.X("mo_icVhR", { sx: 1, sy: 1 }, tt, q);
    PF.X("mo_icVh", { r: 0 }, tt, q);
  }
  M.icouch = function (t, mode, t1, o) {
    o = o || {}; var S = couch(), T1 = t1 || t + 2, i;
    if (!mode) {
      PF.S("#mo_icCT", { innerHTML: "DO THIS<br>WITH ME" }, t - 0.01); PF.S("#mo_icCS", { innerHTML: "STAY SEATED" }, t - 0.01); PF.S("#mo_icCN", { display: "none" }, t - 0.01);
      PF.O("#mo_icC", 0, 1, t, 0.08);
      tl.fromTo("#mo_icCIn", { scale: 0.4, rotation: -7 }, { scale: 1, rotation: -1.2, duration: 0.36, ease: "back.out(2)", immediateRender: false }, t);
      PF.punch(t + 0.2, 1.02);
      S.on = true;
      R.dirty("icouch", function (tt, d) { var q = d ? 0.18 : 0.01; PF.O("#mo_icC", 1, 0, tt, q); couchRest(tt + q + 0.01, 0); PF.S("#mo_icVp,#mo_icVm,#mo_icVw", { opacity: 0 }, tt + q + 0.01); S.on = false; });
      return null;
    }
    if (mode === "sit") {                     // divak sa usadi (gauc pruzi)
      PF.XY("mo_icVb", { ty: 10, sy: 0.97 }, t, 0.12, "power2.out", 3);
      PF.XY("mo_icVh", { r: 8 }, t + 0.1, 0.15, "sine.inOut", 1);
      tl.fromTo("#mo_icCIn", { scale: 1 }, { scale: 1.04, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      return null;
    }
    if (STEPS[mode]) {                        // novy krok: cislo + text
      var s2 = STEPS[mode];
      PF.S("#mo_icCN", { display: "block", innerHTML: mode }, t);
      PF.S("#mo_icCT", { innerHTML: s2[0] }, t); PF.S("#mo_icCS", { innerHTML: s2[1] }, t);
      couchRest(t, 0.2); PF.O("#mo_icVp,#mo_icVm,#mo_icVw", 1, 0, t, 0.1);
      tl.fromTo("#mo_icCIn", { scale: 1.12, rotation: 2 }, { scale: 1, rotation: -1.2, duration: 0.3, ease: "back.out(2)", immediateRender: false }, t);
      tl.fromTo("#mo_icCN", { scale: 2, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.25, ease: "back.out(2.4)", immediateRender: false }, t);
      return null;
    }
    if (mode === "point") {                   // ukaz za seba (cez rameno)
      PF.X("mo_icVaR", { r: -160 }, t, 0.25, "back.out(1.6)");
      PF.X("mo_icVh", { r: -10 }, t, 0.25);
      PF.O("#mo_icVp", 0, 1, t + 0.2, 0.1);
      tl.fromTo("#mo_icVpP", { attr: { "stroke-dashoffset": 0 } }, { attr: { "stroke-dashoffset": 120 }, duration: 0.6, ease: "none", repeat: Math.max(0, Math.floor((T1 - t - 0.4) / 0.6) - 1), immediateRender: false }, t + 0.2);
      PF.XY("mo_icVaR", { r: -150 }, t + 0.3, 0.15, "sine.inOut", 3);
      return null;
    }
    if (mode === "flat") {                    // dlane na kolena
      PF.X("mo_icVaL", { r: -14 }, t, 0.2, "power2.in"); PF.X("mo_icVaR", { r: 14 }, t, 0.2, "power2.in");
      PF.X("mo_icVhL", { sx: 1.35, sy: 0.55 }, t + 0.18, 0.06); PF.X("mo_icVhR", { sx: 1.35, sy: 0.55 }, t + 0.18, 0.06);
      PF.O("#mo_icVm", 0, 1, t + 0.18, 0.04); PF.O("#mo_icVm", 1, 0, t + 0.4, 0.1);
      PF.O("#mo_icVm", 0, 1, t + 0.68, 0.04); PF.O("#mo_icVm", 1, 0, t + 0.9, 0.1);
      PF.XY("mo_icVaL", { r: -4 }, t + 0.45, 0.12, "power2.out", 1); PF.XY("mo_icVaR", { r: 4 }, t + 0.45, 0.12, "power2.out", 1);
      tl.fromTo("#mo_icCIn", { y: 0 }, { y: 6, duration: 0.06, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + 0.18);
      return null;
    }
    if (mode === "feet") {                    // vrtenie chodidlami
      var df = Math.min(o.dur || 1.4, T1 - t - 0.2), n = 2 * Math.max(2, Math.floor(df / 0.24)) - 1;
      PF.XY("mo_icVfL", { r: -20 }, t, 0.12, "sine.inOut", n); PF.XY("mo_icVfR", { r: 20 }, t + 0.06, 0.12, "sine.inOut", n);
      PF.O("#mo_icVw", 0, 1, t, 0.05); PF.O("#mo_icVw", 1, 0, t + df, 0.12);
      return null;
    }
    return null;
  };

  // ================= pohlad zhora (celoplosny panel, suradnice obrazovky)
  var HX = 610, HY = 800, DX = -0.7071, DY = 0.7071;   // diera; smer spat k chatke (dolava dole)
  var ANG = [135, 45, -45, -135];
  function map() {
    if (st.icm) return st.icm;
    var s = PF.panel("mo_icMap", 4, true), m = "", i, rr = PF.rnd(6151);
    m += '<rect x="-20" y="-20" width="1120" height="1960" fill="#d3e2f2"/>';
    m += '<g id="mo_imW">';
    m += '<rect x="-200" y="-200" width="1480" height="2320" fill="#d3e2f2"/>';
    for (i = 0; i < 26; i++) m += '<ellipse cx="' + (rr() * 1080).toFixed(0) + '" cy="' + (rr() * 1920).toFixed(0) + '" rx="' + (60 + rr() * 120).toFixed(0) + '" ry="' + (14 + rr() * 22).toFixed(0) + '" fill="#e8f1fa" opacity="0.8" transform="rotate(-18)"/>';
    for (i = 0; i < 9; i++) { var lx = rr() * 1000, ly = 200 + rr() * 1500; m += '<path d="M' + lx.toFixed(0) + ' ' + ly.toFixed(0) + ' q60 -14 130 4" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.7"/>'; }
    // breh vlavo dole: sneh, smreky, chatka
    m += '<path d="M-20 1030 C 140 1050 280 1150 350 1300 C 410 1440 380 1640 430 1940 L -20 1940 Z" fill="#f7fafd" stroke="#b4c9e0" stroke-width="12"/>';
    [[60, 1110, 1], [40, 1440, 1.2], [230, 1620, 1.1], [320, 1820, 1], [90, 1700, 0.9]].forEach(function (q) {
      m += '<g transform="translate(' + q[0] + ' ' + q[1] + ') scale(' + q[2] + ')"><circle r="62" fill="#2f6b4a"/><circle r="42" fill="#3d8a5e"/><circle r="20" fill="#56a876"/></g>'; });
    m += '<g transform="translate(175 1262) rotate(-12)"><g id="mo_imGlow" opacity="0"><circle r="190" fill="#ffd27a" opacity="0.45"/><circle r="130" fill="#ffe3a0" opacity="0.5"/></g>' +
      '<rect x="-96" y="-70" width="192" height="140" fill="#8a4b36" stroke="#6a3826" stroke-width="6"/><rect x="-96" y="-70" width="96" height="140" fill="#a65a40"/>' +
      '<path d="M0 -70 V70" stroke="#5a2e20" stroke-width="8"/><rect x="34" y="-58" width="34" height="34" fill="#4a3a3a"/>' +
      '<g id="mo_imWin" opacity="0"><rect x="96" y="-30" width="18" height="60" fill="#ffd27a"/></g>' +
      '<g id="mo_imSmk" opacity="0"><circle cx="51" cy="-60" r="18" fill="#c9d0db"/><circle cx="74" cy="-96" r="24" fill="#c9d0db" opacity="0.8"/><circle cx="104" cy="-130" r="30" fill="#c9d0db" opacity="0.6"/></g></g>';
    // trasa spat (stopy), sipky, diera, hrdina
    var bx = HX + DX * 170, by = HY + DY * 170, ex = 285, ey = 1150;
    m += '<path id="mo_imTr" d="M' + bx.toFixed(0) + ' ' + by.toFixed(0) + ' L' + ex + ' ' + ey + '" stroke="#fff3b0" stroke-width="90" stroke-linecap="round" opacity="0"/>';
    var fp = "";
    for (i = 0; i < 8; i++) { var q = i / 7, x = bx + (ex - bx) * q + (i % 2 ? 18 : -18) * 0.7071, y = by + (ey - by) * q + (i % 2 ? 18 : -18) * 0.7071;
      fp += '<ellipse id="mo_imFp' + i + '" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="22" ry="11" fill="#7f8fb2" transform="rotate(135 ' + x.toFixed(0) + ' ' + y.toFixed(0) + ')" opacity="0"/>'; }
    m += '<g>' + fp + '</g>';
    m += '<g stroke="#9db3cf" stroke-width="7" stroke-linecap="round" fill="none"><path d="M' + (HX + 120) + ' ' + (HY - 60) + ' l90 -40 l60 10 M' + (HX - 130) + ' ' + (HY - 40) + ' l-80 -50 l-50 10 M' + (HX + 110) + ' ' + (HY + 80) + ' l60 70 l70 -10 M' + (HX - 20) + ' ' + (HY - 140) + ' l-20 -80"/></g>';
    m += '<g id="mo_imHole"><path d="M' + (HX - 140) + ' ' + HY + ' L' + (HX - 110) + ' ' + (HY - 90) + ' L' + (HX - 20) + ' ' + (HY - 140) + ' L' + (HX + 90) + ' ' + (HY - 118) + ' L' + (HX + 146) + ' ' + (HY - 20) + ' L' + (HX + 120) + ' ' + (HY + 96) + ' L' + (HX + 10) + ' ' + (HY + 140) + ' L' + (HX - 100) + ' ' + (HY + 110) + ' Z" fill="#1e4e7c" stroke="#ffffff" stroke-width="14" stroke-linejoin="round"/>' +
      '<g id="mo_imRip" fill="none" stroke="#5f9fd0" stroke-width="6"><circle id="mo_imR0" cx="' + HX + '" cy="' + HY + '" r="70"/><circle id="mo_imR1" cx="' + HX + '" cy="' + HY + '" r="100" opacity="0.6"/></g>' +
      '<path d="M' + (HX + 70) + ' ' + (HY + 60) + ' l26 -8 l10 18 l-24 8 z M' + (HX - 90) + ' ' + (HY - 40) + ' l22 -12 l14 16 l-22 10 z" fill="#e6f4ff"/></g>';
    var ar = "", qm = "";
    ANG.forEach(function (a, k) { var rad = a * Math.PI / 180, c = Math.cos(rad), sn = Math.sin(rad), x0 = HX + c * 175, y0 = HY + sn * 175, x1 = HX + c * 330, y1 = HY + sn * 330,
        hx = HX + c * 360, hy = HY + sn * 360, px = -sn, py = c;
      ar += '<g id="mo_imA' + k + '"><path d="M' + x0.toFixed(0) + ' ' + y0.toFixed(0) + ' L' + x1.toFixed(0) + ' ' + y1.toFixed(0) + '" stroke="#ffffff" stroke-width="56" stroke-linecap="round"/>' +
        '<path d="M' + (x1 + px * 52).toFixed(0) + ' ' + (y1 + py * 52).toFixed(0) + ' L' + hx.toFixed(0) + ' ' + hy.toFixed(0) + ' L' + (x1 - px * 52).toFixed(0) + ' ' + (y1 - py * 52).toFixed(0) + ' Z" fill="#ffffff" stroke="#ffffff" stroke-width="18" stroke-linejoin="round"/>' +
        '<path d="M' + x0.toFixed(0) + ' ' + y0.toFixed(0) + ' L' + x1.toFixed(0) + ' ' + y1.toFixed(0) + '" stroke="#8592a6" stroke-width="34" stroke-linecap="round"/>' +
        '<path d="M' + (x1 + px * 44).toFixed(0) + ' ' + (y1 + py * 44).toFixed(0) + ' L' + hx.toFixed(0) + ' ' + hy.toFixed(0) + ' L' + (x1 - px * 44).toFixed(0) + ' ' + (y1 - py * 44).toFixed(0) + ' Z" fill="#8592a6"/></g>';
      var qx = HX + c * 450, qy = HY + sn * 450 + 30;
      qm += '<text id="mo_imQ' + k + '" x="' + qx.toFixed(0) + '" y="' + qy.toFixed(0) + '" opacity="0" style="font-family:Pop;font-weight:600;font-size:96px;text-anchor:middle;fill:' + RED + '">?</text>'; });
    m += '<g>' + ar + '</g><g>' + qm + '</g>';
    m += '<g id="mo_imRing" opacity="0"><circle cx="0" cy="0" r="92" fill="none" stroke="' + RED + '" stroke-width="12" stroke-dasharray="30 16"/></g>';
    // hrdina zhora v diere
    m += '<g id="mo_imHero"><g filter="url(#cut)">' +
      '<g id="mo_imAL"><rect x="-74" y="-86" width="28" height="96" rx="14" fill="' + SUIT + '" stroke="' + SUITD + '" stroke-width="4"/><circle cx="-60" cy="-88" r="15" fill="' + SKIN + '"/></g>' +
      '<g id="mo_imAR"><rect x="46" y="-86" width="28" height="96" rx="14" fill="' + SUIT + '" stroke="' + SUITD + '" stroke-width="4"/><circle cx="60" cy="-88" r="15" fill="' + SKIN + '"/></g>' +
      '<ellipse cx="0" cy="22" rx="66" ry="44" fill="' + SUIT + '" stroke="' + SUITD + '" stroke-width="5"/><circle cx="0" cy="-6" r="42" fill="' + CAP + '" stroke="#c76f1c" stroke-width="5"/><circle cx="0" cy="-8" r="13" fill="#ffd9a8"/></g></g>';
    // hrdina lezi (os tela kolmo na smer kotulania)
    m += '<g id="mo_imLie" opacity="0"><g id="mo_imLieIn"><g filter="url(#cut)">' +
      '<rect x="40" y="-38" width="120" height="30" rx="15" fill="' + SUITD + '"/><rect x="40" y="8" width="120" height="30" rx="15" fill="' + SUITD + '"/>' +
      '<rect x="-70" y="-66" width="130" height="24" rx="12" fill="' + SUIT + '" stroke="' + SUITD + '" stroke-width="3"/><rect x="-70" y="42" width="130" height="24" rx="12" fill="' + SUIT + '" stroke="' + SUITD + '" stroke-width="3"/>' +
      '<ellipse cx="0" cy="0" rx="86" ry="52" fill="' + SUIT + '" stroke="' + SUITD + '" stroke-width="5"/><path d="M-30 -48 V48" stroke="' + SUITD + '" stroke-width="5"/>' +
      '<circle cx="-118" cy="0" r="44" fill="' + CAP + '" stroke="#c76f1c" stroke-width="5"/><circle cx="-150" cy="0" r="13" fill="#ffd9a8"/></g></g></g>';
    m += '<g id="mo_imLines" opacity="0" stroke="#ffffff" stroke-width="10" stroke-linecap="round"><path id="mo_imL0" d="M0 0 l60 -60 M40 40 l60 -60 M-40 -40 l60 -60"/></g>';
    // hrdina stoji (zhora) a ide do chatky
    m += '<g id="mo_imSt" opacity="0"><g filter="url(#cut)"><ellipse cx="0" cy="10" rx="58" ry="38" fill="' + SUIT + '" stroke="' + SUITD + '" stroke-width="5"/>' +
      '<circle cx="0" cy="0" r="36" fill="' + CAP + '" stroke="#c76f1c" stroke-width="5"/><circle cx="0" cy="0" r="11" fill="#ffd9a8"/></g></g>';
    // uterak
    m += '<g id="mo_imTw" opacity="0"><g id="mo_imTwIn"><circle cx="470" cy="1250" r="92" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="6"/>' +
      '<path d="M420 1206 h100 v84 h-100 z" fill="#5fb0e8" stroke="#3a7fb0" stroke-width="5"/><path d="M420 1270 h100 M420 1282 h100" stroke="#ffffff" stroke-width="6"/>' +
      '<path d="M404 1206 h132" stroke="#8a5a3c" stroke-width="10" stroke-linecap="round"/>' +
      '<circle cx="540" cy="1180" r="34" fill="' + GRN + '" stroke="#ffffff" stroke-width="6"/><path d="M524 1180 l12 12 l22 -24" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g></g>';
    m += '</g>';
    m += '<rect id="mo_imDim" x="-20" y="-20" width="1120" height="1960" fill="#1e2a52" opacity="0"/><rect id="mo_imFl" x="-20" y="-20" width="1120" height="1960" fill="#fff6d8" opacity="0"/>';
    s.insertAdjacentHTML("beforeend", m);
    PF.P("mo_imW", HX, HY, {});
    PF.P("mo_imHero", 0, 0, { tx: HX, ty: HY, s: 1.25 });
    PF.P("mo_imAL", -60, 0); PF.P("mo_imAR", 60, 0);
    PF.P("mo_imLie", 0, 0, { tx: HX, ty: HY, r: 45, s: 1.15 });
    PF.P("mo_imLieIn", 0, 0, {});
    PF.P("mo_imSt", 0, 0, { tx: 300, ty: 1135, s: 1.1 });
    PF.P("mo_imTwIn", 470, 1250, {});
    for (var k = 0; k < 4; k++) PF.P("mo_imA" + k, HX, HY, { s: 0.01 });
    if (PF.VO.total > 0) {
      var rp = PF.loopPeriod(1.2), rn = Math.round(TOT() / rp);
      tl.fromTo("#mo_imR0", { attr: { r: 60 }, opacity: 1 }, { attr: { r: 130 }, opacity: 0.1, duration: rp, ease: "none", repeat: rn - 1, immediateRender: false }, 0);
      tl.fromTo("#mo_imR1", { attr: { r: 95 }, opacity: 0.6 }, { attr: { r: 140 }, opacity: 0, duration: rp, ease: "none", repeat: rn - 1, immediateRender: false }, 0);
    }
    st.icm = { on: false };
    return st.icm;
  }
  function strokes(t0, t1, per) {
    var n = Math.max(1, Math.floor((t1 - t0) / per)) * 2 - 1;
    PF.XY("mo_imAL", { r: -50 }, t0, per / 2, "sine.inOut", n); PF.XY("mo_imAR", { r: 50 }, t0 + per / 4, per / 2, "sine.inOut", n);
  }
  M.imap = function (t, mode, t1, o) {
    o = o || {}; var S = map(), T1 = t1 || t + 2, i;
    if (mode === "off") { R.clean("imap", t, 0.3); return null; }
    if (!mode) {
      PF.S("#mo_icMap", { opacity: 1, clipPath: "circle(0% at 56% 42%)" }, t - 0.2);
      tl.fromTo("#mo_icMap", { clipPath: "circle(0% at 56% 42%)" }, { clipPath: "circle(80% at 56% 42%)", duration: 0.4, ease: "power2.in", immediateRender: false }, t - 0.2);
      PF.S("#mo_icMap", { clipPath: "none" }, t + 0.22);
      PF.X("mo_imW", { s: 1.45 }, t - 0.2, 0); PF.X("mo_imW", { s: 1 }, t, 0.8, "power2.inOut");
      PF.S("#mo_imHero", { opacity: 1 }, t - 0.2);
      strokes(t, Math.min(T1, t + (o.str || 9)), 0.42);
      S.on = true;
      R.dirty("imap", function (tt, d) {
        var q = d ? 0.25 : 0.01;
        PF.O("#mo_icMap", 1, 0, tt, q);
        var z = tt + q + 0.02;
        PF.S("#mo_imDim,#mo_imFl,#mo_imTr,#mo_imRing,#mo_imLie,#mo_imSt,#mo_imTw,#mo_imGlow,#mo_imSmk,#mo_imWin,#mo_imLines,#mo_imQ0,#mo_imQ1,#mo_imQ2,#mo_imQ3", { opacity: 0 }, z);
        for (var j = 0; j < 8; j++) PF.S("#mo_imFp" + j, { opacity: 0 }, z);
        for (j = 0; j < 4; j++) { PF.X("mo_imA" + j, { s: 0.01 }, z, 0); PF.S("#mo_imA" + j, { opacity: 1 }, z); }
        PF.X("mo_imLie", { tx: HX, ty: HY, r: 45, s: 1.15 }, z, 0); PF.X("mo_imSt", { tx: 300, ty: 1135, s: 1.1 }, z, 0);
        PF.X("mo_imW", { s: 1 }, z, 0); PF.S("#mo_imHero", { opacity: 1 }, z); PF.S("#mo_imHole", { opacity: 1 }, z);
        S.on = false;
      });
      return null;
    }
    if (mode === "arrows") {
      for (i = 0; i < 4; i++) { var ta = t + [0, 0.14, 0.28, 0.42][i]; PF.X("mo_imA" + i, { s: 1 }, ta, 0.3, "back.out(2)"); }
      PF.punch(t + 0.45, 1.02);
      return null;
    }
    if (mode === "same") {
      PF.O("#mo_imDim", 0, 0.32, t, 0.06);
      for (i = 0; i < 4; i++) {
        PF.XY("mo_imA" + i, { s: 1.12 }, t + i * 0.06, 0.12, "power2.out", 1);
        PF.O("#mo_imQ" + i, 0, 1, t + i * 0.08, 0.05);
        tl.fromTo("#mo_imQ" + i, { scale: 2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.18, ease: "power3.in", immediateRender: false }, t + i * 0.08);
      }
      return null;
    }
    if (mode === "tease") {                   // kruh skace medzi sipkami, nikde neostane
      var ord = [2, 1, 3, 0, 2, 1], dd = Math.max(0.18, Math.min(0.26, (T1 - t - 0.3) / ord.length));
      PF.O("#mo_imRing", 0, 1, t, 0.06); PF.O("#mo_imDim", 0.32, 0, t, 0.06);
      ord.forEach(function (k, j) { var rad = ANG[k] * Math.PI / 180, x = HX + Math.cos(rad) * 300, y = HY + Math.sin(rad) * 300;
        PF.S("#mo_imRing", { x: x, y: y }, t + j * dd); PF.XY("mo_imA" + k, { s: 1.1 }, t + j * dd, 0.08, "power2.out", 1); });
      PF.O("#mo_imRing", 1, 0, t + ord.length * dd, 0.1);
      for (i = 0; i < 4; i++) PF.O("#mo_imQ" + i, 1, 0, t + ord.length * dd, 0.15);
      return null;
    }
    if (mode === "trail") {                   // stopy spat (slabo zasvietia)
      PF.O("#mo_imTr", 0, 0.5, t, 0.3); tl.fromTo("#mo_imFl", { opacity: 0.7 }, { opacity: 0, duration: 0.35, ease: "power1.out", immediateRender: false }, t);
      for (i = 0; i < 8; i++) PF.O("#mo_imFp" + i, 0, 0.9, t + i * 0.06, 0.1);
      tl.fromTo("#mo_imTr", { opacity: 0.5 }, { opacity: 0.25, duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, t + 0.35);
      return null;
    }
    if (mode === "lie") {                     // von z diery, lezi na lade
      for (i = 0; i < 4; i++) PF.O("#mo_imA" + i, 1, 0, t, 0.15);
      PF.O("#mo_imTr", 0, 0.4, t, 0.2);
      for (i = 0; i < 8; i++) PF.O("#mo_imFp" + i, 0, 0.9, t, 0.15);
      PF.O("#mo_imHero", 1, 0, t + 0.05, 0.12);
      PF.O("#mo_imLie", 0, 1, t + 0.05, 0.1);
      PF.X("mo_imLie", { tx: HX + DX * 200, ty: HY + DY * 200 }, t + 0.05, 0.45, "power2.out");
      return null;
    }
    if (mode === "roll") {                    // kotula sa od diery (3 otocky)
      var dr = Math.min(o.dur || 1.1, T1 - t - 0.15), d0 = 200, d1 = 470;
      PF.X("mo_imLie", { tx: HX + DX * d1, ty: HY + DY * d1 }, t, dr, "power1.inOut");
      PF.XY("mo_imLieIn", { sy: -1 }, t, dr / 6, "sine.inOut", 5);
      PF.S("#mo_imLines", { opacity: 0 }, t);
      tl.fromTo("#mo_imLines", { x: HX + DX * (d0 + 60), y: HY + DY * (d0 + 60), opacity: 0.8 }, { x: HX + DX * (d1 + 60), y: HY + DY * (d1 + 60), opacity: 0.8, duration: dr, ease: "power1.inOut", immediateRender: false }, t);
      PF.O("#mo_imLines", 0.8, 0, t + dr, 0.15);
      return null;
    }
    if (mode === "warm") {                    // vstane, ide do chatky, svetlo a dym
      var lx = HX + DX * 470, ly = HY + DY * 470;
      PF.O("#mo_imLie", 1, 0, t, 0.12);
      PF.X("mo_imSt", { tx: lx, ty: ly }, t, 0);
      PF.O("#mo_imSt", 0, 1, t, 0.12);
      PF.X("mo_imSt", { tx: 250, ty: 1235, s: 0.9 }, t + 0.1, 0.55, "power1.inOut");
      PF.XY("mo_imSt", { r: 8 }, t + 0.1, 0.11, "sine.inOut", 3);
      PF.O("#mo_imSt", 1, 0, t + 0.6, 0.1);
      PF.O("#mo_imGlow", 0, 1, t + 0.55, 0.25); PF.O("#mo_imWin", 0, 1, t + 0.55, 0.1);
      PF.O("#mo_imSmk", 0, 1, t + 0.6, 0.2);
      yoyoUntil("#mo_imSmk", { y: 0 }, { y: -18 }, 0.8, t + 0.6, Math.max(t + 1.4, TOT() - 6));
      PF.punch(t + 0.6, 1.02);
      return null;
    }
    if (mode === "dry") {
      PF.O("#mo_imTw", 0, 1, t, 0.05);
      PF.X("mo_imTwIn", { s: 0.3, r: -20 }, t, 0); PF.X("mo_imTwIn", { s: 1, r: 0 }, t + 0.01, 0.3, "back.out(2.4)");
      return null;
    }
    return null;
  };

  // ================= karta CLEAR ICE s pravitkom
  M.iruler = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2, i;
    if (!st.icr) {
      var ticks = "";
      for (i = 0; i <= 8; i++) ticks += '<path d="M' + 380 + ' ' + (150 + i * 40) + ' h' + (i % 4 ? 22 : 38) + '" stroke="' + INK + '" stroke-width="5"/>';
      var sv = '<rect x="0" y="0" width="900" height="150" fill="#3e3566"/><circle cx="760" cy="150" r="70" fill="#f4b27e" opacity="0.6"/>' +
        '<rect x="0" y="220" width="900" height="260" fill="#1d4f7e"/>' +
        '<rect x="0" y="150" width="900" height="70" fill="#d5ecfb"/><rect id="mo_irRed" x="0" y="150" width="900" height="70" fill="#ef6f60" opacity="0"/>' +
        '<path d="M0 150 H900" stroke="#ffffff" stroke-width="8"/><path d="M0 220 H900" stroke="#9cc9e8" stroke-width="4"/>' +
        '<g id="mo_ir4" opacity="0"><path d="M0 310 H900" stroke="#ffe27a" stroke-width="7" stroke-dasharray="26 16"/>' +
        '<path d="M520 152 V308 M500 152 H540 M500 308 H540" stroke="#ffe27a" stroke-width="7" stroke-linecap="round"/>' +
        '<g id="mo_ir4In"><rect x="560" y="268" width="210" height="84" rx="14" fill="' + PAPER + '" stroke="' + RED + '" stroke-width="6"/>' +
        '<text x="665" y="331" style="font-family:Pop;font-weight:600;font-size:60px;text-anchor:middle;fill:' + RED + '">4 IN</text></g></g>' +
        '<g id="mo_irR"><rect x="380" y="-30" width="74" height="500" rx="8" fill="' + GOLD + '" stroke="#c9961f" stroke-width="5"/>' + ticks + '</g>' +
        '<g id="mo_irS" opacity="0"><g id="mo_irSIn"><path d="M770 132 V60" stroke="#7a5a3c" stroke-width="10"/><rect x="640" y="12" width="250" height="78" rx="12" fill="' + RED + '" stroke="#ffffff" stroke-width="6"/>' +
        '<text x="765" y="68" style="font-family:Pop;font-weight:600;font-size:46px;text-anchor:middle;fill:#ffffff">STAY OFF</text></g></g>' +
        '<g id="mo_irCr" opacity="0" fill="none" stroke="#a8322a" stroke-width="5" stroke-linecap="round"><path d="M120 150 l30 30 l-20 40 M260 150 l-24 36 l30 34 M640 150 l20 28 l-14 42"/></g>';
      UI().insertAdjacentHTML("beforeend",
        '<div id="mo_irC" style="position:absolute;left:70px;top:420px;width:940px;opacity:0">' +
        '<div id="mo_irCIn" style="background:' + PAPER + ';border-radius:20px;box-shadow:0 10px 0 rgba(43,35,32,.35);padding:12px 14px 14px;box-sizing:border-box;width:940px;transform-origin:50% 50%">' +
        '<div style="font-family:Hand;font-weight:700;font-size:42px;letter-spacing:.12em;color:' + RED + ';line-height:1.15;text-align:center;margin-bottom:8px">CLEAR ICE</div>' +
        '<svg viewBox="0 0 900 470" style="position:static;display:block;overflow:hidden;width:912px;height:476px;border-radius:12px">' + sv + '</svg></div></div>');
      PF.P("mo_irR", 417, 150, { ty: -520 }); PF.P("mo_irSIn", 765, 130, {}); PF.P("mo_ir4In", 665, 310, {});
      st.icr = true;
    }
    if (!mode) {
      PF.O("#mo_irC", 0, 1, t, 0.08);
      tl.fromTo("#mo_irCIn", { scale: 0.4, rotation: 7 }, { scale: 1, rotation: 1.2, duration: 0.36, ease: "back.out(2)", immediateRender: false }, t);
      PF.X("mo_irR", { ty: 0 }, t + 0.28, 0.18, "power3.in");
      tl.fromTo("#mo_irCIn", { y: 0 }, { y: 10, duration: 0.06, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + 0.46);
      PF.punch(t + 0.46, 1.03); shake(t + 0.46, 0.2, 8);
      R.dirty("iruler", function (tt, d) { var q = d ? 0.18 : 0.01; PF.O("#mo_irC", 1, 0, tt, q);
        PF.S("#mo_irRed,#mo_irS,#mo_ir4,#mo_irCr", { opacity: 0 }, tt + q + 0.01); PF.X("mo_irR", { ty: -520 }, tt + q + 0.01, 0); });
      return null;
    }
    if (mode === "thin") {
      PF.O("#mo_irRed", 0, 0.85, t, 0.2); PF.O("#mo_irCr", 0, 1, t, 0.1);
      PF.O("#mo_irS", 0, 1, t + 0.1, 0.04);
      PF.X("mo_irSIn", { s: 2.2, r: -10 }, t + 0.1, 0); PF.X("mo_irSIn", { s: 1, r: 0 }, t + 0.11, 0.16, "power3.in");
      PF.punch(t + 0.27, 1.035); shake(t + 0.27, 0.22, 9);
      return null;
    }
    if (mode === "four") {
      PF.O("#mo_ir4", 0, 1, t, 0.06);
      PF.X("mo_ir4In", { s: 2, r: 8 }, t, 0); PF.X("mo_ir4In", { s: 1, r: 0 }, t + 0.01, 0.18, "power3.in");
      PF.punch(t + 0.2, 1.03);
      return null;
    }
    return null;
  };
})();
