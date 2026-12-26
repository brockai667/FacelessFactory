// pack_cabin.js - momenty pre video 059 The Oxygen Masks Just Dropped
// cabin  "drop"   = kabina lietadla od snimku 0 (batozinove schranky, panel nad sedadlami, okna s oblakmi, sedadla, rad pred nami);
//                   dvierka sa otvoria, 4 kyslikove masky padnu a hojdaju sa, svieti znak pripasania (dirty "cmask")
//        "swing"  = masky sa znova rozhojdaju (o.amp)
//        "cam"    = pohyb kamery (o: s, x, y, d)
//        "alt"    = navigacny stitok 35,000 FT hore (dirty "calt")
//        "flicker"= svetla v kabine zablikaju
//        "fog"    = dekompresia: biela hmla, letiace papiere, otras (sama zmizne)
//        "dim"    = okraje obrazu stmavnu, hrdinovi klesnu viecka (dirty "cdim")
//        "warn"   = vystrazny trojuholnik nad hlavou blika (dirty "cwarn")
// cguess ""       = velka karta HOW MANY SECONDS? so stopkami a "?" od snimku 0 (bez dirty)
//        "pulse" / "run" / "avg" (30 s-1 min) / "snap" (15-30 s) / "hide" / "show" / "freeze" (dirty "cguess", "cghide")
// cface  = vyraz tvare bez pohybu kamery, o.look = [x, y] zrenicky (dirty "face", "clook")
// cwear  ""  = hrdina chyti masku a natiahne si ju na tvar (dirty "cwear"); "pulse" = maska pulzne
// ccham  "" / "great" / "write" / "name" = karta ALTITUDE CHAMBER TEST (dirty "ccham")
// chypo  "" / "brain" / "first" / "scale" = karta HYPOXIA: mozog zhasne prvy, vaha usudku sa nakloni na WAIT (dirty "chypo")
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake, uid = H.uid;
  var INK = "#2b2320", RED = "#d9483b", PAPER = "#fbf5ea", GRN = "#3aa45c", BLUE = "#3f6fc9", NAVY = "#26324f";
  var YEL = "#ffd23f", YELD = "#d19a12", SEAT = "#2f4f86", SEATD = "#223a66", FSEAT = "#294675";
  var HS = 0.8;                                    // mierka hrdinu v sedadle
  var MX = [200, 330, 750, 880], HM = 2;           // x masiek, maska hrdinu
  var MUP = -330;                                  // masky schovane v paneli
  function flash(t, a) { tl.fromTo("#mo_flash", { opacity: a || 0.6 }, { opacity: 0, duration: 0.25, ease: "power1.out", immediateRender: false }, t); }
  function faceBack() { R.dirty("face", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); }); }
  function yoyoUntil(sel, from, to, per, t0, t1) {
    var n = Math.max(1, Math.floor((t1 - t0) / per));
    tl.fromTo(sel, from, Object.assign({}, to, { duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }), t0);
  }

  // ================= KABINA
  function seatBack(x0, x1, y0, col, colD) {
    return '<path d="M' + x0 + ' 2300 V' + (y0 + 80) + ' Q' + x0 + ' ' + y0 + ' ' + (x0 + 90) + ' ' + y0 + ' H' + (x1 - 90) + ' Q' + x1 + ' ' + y0 + ' ' + x1 + ' ' + (y0 + 80) + ' V2300 Z" fill="' + col + '" stroke="' + colD + '" stroke-width="7"/>';
  }
  function windowAt(x0, j) {                       // okno s oblakmi (slucka bez skoku)
    var w = '<rect x="' + x0 + '" y="452" width="132" height="200" rx="58" fill="#d6ccb9" stroke="#b9ad97" stroke-width="5"/>';
    var cl = "", k, xs = [10, 80, 150, 205];
    for (k = -1; k < 2; k++) xs.forEach(function (cx, q) {
      var X = x0 + 20 + cx + k * 240, Y = 600 + (q % 2) * 22;
      cl += '<ellipse cx="' + X + '" cy="' + Y + '" rx="' + (44 + q * 6) + '" ry="20"/><ellipse cx="' + (X + 22) + '" cy="' + (Y - 14) + '" rx="26" ry="18"/>';
    });
    w += '<g clip-path="url(#mo_cbWc' + j + ')"><rect x="' + x0 + '" y="452" width="132" height="200" fill="url(#mo_cbSky)"/>' +
      '<g id="mo_cbCl' + j + '" transform="translate(0 0)" fill="#ffffff" opacity="0.95">' + cl + '</g>' +
      '<rect x="' + x0 + '" y="452" width="132" height="58" fill="#efe8da"/><rect x="' + (x0 + 52) + '" y="500" width="28" height="10" rx="4" fill="#b9ad97"/></g>';
    return w;
  }
  function buildCab() {
    if (st.cb) return st.cb;
    var Hh = C().hero, p = Hh.p, i, m = "", T = PF.VO.total;
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<linearGradient id="mo_cbWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2ebdd"/><stop offset="1" stop-color="#ddd1bc"/></linearGradient>' +
      '<linearGradient id="mo_cbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7fd0"/><stop offset="1" stop-color="#a9d2fb"/></linearGradient>' +
      '<clipPath id="mo_cbWc0"><rect x="44" y="472" width="92" height="160" rx="40"/></clipPath>' +
      '<clipPath id="mo_cbWc1"><rect x="944" y="472" width="92" height="160" rx="40"/></clipPath>' +
      '<clipPath id="mo_cbMc"><rect x="-500" y="458" width="2080" height="2000"/></clipPath>');
    m += '<rect x="-500" y="-500" width="2080" height="2900" fill="url(#mo_cbWall)"/>';
    // batozinove schranky + strop
    m += '<path d="M-500 -500 H1580 V318 Q540 402 -500 318 Z" fill="#dcd5c8" stroke="#bfb6a6" stroke-width="6"/>';
    m += '<g stroke="#c4bbab" stroke-width="5"><path d="M200 -100 V350 M540 -100 V372 M880 -100 V350"/></g>';
    m += '<g fill="#a89f8f"><rect x="340" y="300" width="80" height="18" rx="8"/><rect x="660" y="300" width="80" height="18" rx="8"/></g>';
    m += '<path d="M-500 330 Q540 414 1580 330" fill="none" stroke="#fff6dc" stroke-width="10" opacity="0.8"/>';
    // panel nad sedadlami (svetla, znak, dvierka masiek)
    m += '<rect x="160" y="396" width="760" height="62" rx="16" fill="#cfc7b8" stroke="#a99f8f" stroke-width="5"/>';
    m += '<g fill="#fff4c9" stroke="#a99f8f" stroke-width="3"><circle cx="420" cy="414" r="11"/><circle cx="660" cy="414" r="11"/></g>';
    m += '<rect x="500" y="404" width="80" height="34" rx="8" fill="#3a352f"/><g id="mo_cbSg" opacity="0"><rect x="500" y="404" width="80" height="34" rx="8" fill="#ffb627"/></g>' +
      '<path d="M522 431 v-12 q0 -8 8 -8 h20 q8 0 8 8 v12 M515 424 h50" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>';
    m += '<rect x="175" y="432" width="195" height="26" fill="#3d362e"/><rect x="710" y="432" width="195" height="26" fill="#3d362e"/>';
    m += windowAt(24, 0) + windowAt(924, 1);
    // sedadla
    m += seatBack(-90, 300, 660, SEAT, SEATD) + '<rect x="-50" y="684" width="300" height="100" rx="26" fill="#f1ede3"/>';
    m += seatBack(780, 1170, 660, SEAT, SEATD) + '<rect x="830" y="684" width="300" height="100" rx="26" fill="#f1ede3"/>';
    m += seatBack(345, 735, 570, SEAT, SEATD) + '<rect x="385" y="594" width="310" height="104" rx="28" fill="#f1ede3"/>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_cbBg">' + m + '</g>');
    // pred hrdinom: masky, rad sedadiel pred nami, efekty
    var mk = "";
    MX.forEach(function (x, j) {
      var tube = '<path d="M' + x + ' 452 C ' + (x + 12) + ' 520 ' + (x - 12) + ' 590 ' + x + ' 640" fill="none" stroke="#d8d2c4" stroke-width="7" stroke-linecap="round"/>';
      var cup = '<g id="mo_cbM' + j + 'c"><ellipse cx="' + x + '" cy="668" rx="56" ry="22" fill="none" stroke="#c9b98a" stroke-width="4"/>' +
        '<path d="M' + (x - 18) + ' 700 h36 v40 q0 16 -18 16 q-18 0 -18 -16 Z" fill="#f3eac4" stroke="#d8c88f" stroke-width="4"/>' +
        '<ellipse cx="' + x + '" cy="676" rx="46" ry="36" fill="' + YEL + '" stroke="' + YELD + '" stroke-width="6"/>' +
        '<ellipse cx="' + x + '" cy="672" rx="29" ry="19" fill="none" stroke="#f5b800" stroke-width="5"/></g>';
      var inner = j === HM ? '<g id="mo_cbM2i"><g id="mo_cbM2t">' + tube + '</g>' + cup + '</g>' : tube + cup;
      mk += '<g id="mo_cbM' + j + 'S"><g id="mo_cbM' + j + 'F">' + inner + '</g></g>';
    });
    var dr = '<g id="mo_cbD0"><rect x="175" y="432" width="195" height="26" rx="4" fill="#d8d0c1" stroke="#a99f8f" stroke-width="4"/></g>' +
      '<g id="mo_cbD1"><rect x="710" y="432" width="195" height="26" rx="4" fill="#d8d0c1" stroke="#a99f8f" stroke-width="4"/></g>';
    var fr = '<rect x="-500" y="1250" width="2080" height="1100" fill="#1b2640"/>' +
      seatBack(-90, 320, 1180, FSEAT, SEATD) + seatBack(760, 1170, 1180, FSEAT, SEATD) + seatBack(345, 735, 1152, FSEAT, SEATD) +
      '<rect x="440" y="1214" width="200" height="124" rx="12" fill="#141b2b" stroke="#3b4a66" stroke-width="6"/>' +
      '<rect x="20" y="1240" width="190" height="110" rx="12" fill="#141b2b" stroke="#3b4a66" stroke-width="6"/>' +
      '<rect x="870" y="1240" width="190" height="110" rx="12" fill="#141b2b" stroke="#3b4a66" stroke-width="6"/>' +
      '<g fill="#7f8ca6"><rect x="520" y="1180" width="40" height="14" rx="6"/><rect x="95" y="1206" width="40" height="14" rx="6"/><rect x="945" y="1206" width="40" height="14" rx="6"/></g>';
    document.getElementById(p + "float").insertAdjacentHTML("afterend",
      '<g clip-path="url(#mo_cbMc)"><g id="mo_cbMs">' + mk + '</g></g>' + dr + '<g id="mo_cbFr">' + fr + '</g><g id="mo_cbFx"></g>' +
      '<rect id="mo_cbDk" x="-500" y="-500" width="2080" height="2900" fill="#15121f" opacity="0"/>');
    for (i = 0; i < MX.length; i++) { PF.P("mo_cbM" + i + "S", MX[i], 452, {}); PF.P("mo_cbM" + i + "F", MX[i], 452, { ty: MUP }); }
    PF.P("mo_cbM2c", MX[HM], 676, {});
    PF.P("mo_cbD0", 175, 445, {}); PF.P("mo_cbD1", 905, 445, {});
    // oblaky za oknami
    if (T > 0) {
      [0, 1].forEach(function (j) {
        var P = PF.loopPeriod(5.5 + j), k = Math.max(1, Math.round(T / P)), a = j ? "translate(240 0)" : "translate(-240 0)";
        tl.set("#mo_cbCl" + j, { attr: { transform: "translate(0 0)" } }, 0);
        tl.fromTo("#mo_cbCl" + j, { attr: { transform: "translate(0 0)" } }, { attr: { transform: a }, duration: P, ease: "none", repeat: k - 1, immediateRender: false }, 0);
      });
    }
    // hrdina sedi (mensi, bez noh a tiena)
    PF.X(p + "float", { sx: HS, sy: HS }, 0, 0);
    PF.S("#" + p + "legs", { opacity: 0 }, 0);
    Hh.shadow(false, 0);
    // vinetu pre "dim" (pod kartami)
    UI().insertAdjacentHTML("beforeend", '<div id="mo_cbV" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;background:radial-gradient(ellipse 62% 48% at 50% 42%, rgba(20,16,30,0) 45%, rgba(20,16,30,.85) 100%)"></div>');
    st.cb = { down: false };
    return st.cb;
  }
  function swing(t, amp) {
    var a = [1, -0.7, 0.45, -0.25];
    MX.forEach(function (x, j) {
      a.forEach(function (f, q) { PF.XY("mo_cbM" + j + "S", { r: amp * f * (j % 2 ? -1 : 1) * (1 - j * 0.08) }, t + j * 0.04 + q * 0.4, 0.2, "sine.inOut", 1); });
    });
  }
  function fog(t, big) {
    var g = document.getElementById("mo_cbFx"), id = uid("mo_cbFg"), rr = PF.rnd(5901 + Math.round(t * 10)), i, n = big ? 9 : 5;
    for (i = 0; i < n; i++) {
      var sid = id + "f" + i, cx = 80 + rr() * 920, cy = 420 + rr() * 760, r = 160 + rr() * 200;
      PF.el("circle", { id: sid, cx: cx.toFixed(0), cy: cy.toFixed(0), r: r.toFixed(0), fill: "#f6f8fb", opacity: 0 }, g);
      PF.S("#" + sid, { opacity: big ? 0.62 : 0.4 }, t + i * 0.03);
      tl.fromTo("#" + sid, { scale: 0.25, transformOrigin: "50% 50%" }, { scale: 1.5, duration: 0.6, ease: "power2.out", immediateRender: false }, t + i * 0.03);
      PF.O("#" + sid, big ? 0.62 : 0.4, 0, t + 0.3 + i * 0.03, 0.45);
    }
    if (!big) return;
    for (i = 0; i < 6; i++) {                       // papiere a obrusky letia prievanom
      var pid = id + "p" + i, x0 = 200 + rr() * 680, y0 = 1120 + rr() * 60, tt = t + 0.05 + i * 0.05;
      PF.el("rect", { id: pid, x: -34, y: -24, width: 68, height: 48, rx: 4, fill: i % 2 ? "#ffffff" : "#e9f1fb", stroke: "#b9c4d4", "stroke-width": 3, opacity: 0 }, g);
      PF.S("#" + pid, { opacity: 1 }, tt);
      tl.fromTo("#" + pid, { x: x0, y: y0, rotation: 0, transformOrigin: "50% 50%" }, { x: x0 - 260 + rr() * 520, y: 420 + rr() * 200, rotation: (rr() > 0.5 ? 1 : -1) * (300 + rr() * 300), duration: 0.9, ease: "power2.out", immediateRender: false }, tt);
      PF.O("#" + pid, 1, 0, tt + 0.7, 0.2);
    }
  }
  function flicker(t, n) {
    tl.fromTo("#mo_cbDk", { opacity: 0 }, { opacity: 0.42, duration: 0.06, ease: "none", yoyo: true, repeat: 2 * (n || 3) - 1, immediateRender: false }, t);
  }

  M.cabin = function (t, mode, t1, o) {
    o = o || {}; var S = buildCab(), Hh = C().hero, T1 = t1 || t + 2;
    if (!mode) return null;
    if (mode === "drop") {                           // dvierka sa otvoria, masky padnu
      PF.X("mo_cbD0", { r: 74 }, t, 0.16, "power2.in"); PF.X("mo_cbD1", { r: -74 }, t, 0.16, "power2.in");
      MX.forEach(function (x, j) { PF.X("mo_cbM" + j + "F", { ty: 0 }, t + 0.03 + j * 0.03, 0.42, "bounce.out"); });
      swing(t + 0.42, o.amp || 14);
      PF.O("#mo_cbSg", 0, 1, t + 0.05, 0.05);
      flicker(t + 0.02, 2);
      shake(t, 0.3, 10); PF.punch(t + 0.04, 1.03);
      S.down = true;
      R.dirty("cmask", function (tt, d) {
        var q = d ? 0.25 : 0.01;
        MX.forEach(function (x, j) { PF.X("mo_cbM" + j + "F", { ty: MUP }, tt, q, "power2.in"); });
        PF.X("mo_cbD0", { r: 0 }, tt + q, d ? 0.08 : 0); PF.X("mo_cbD1", { r: 0 }, tt + q, d ? 0.08 : 0);
        PF.O("#mo_cbSg", 1, 0, tt, q);
        S.down = false;
      });
      return null;
    }
    if (mode === "swing") { swing(t, o.amp || 10); shake(t, 0.25, 5); return null; }
    if (mode === "cam") { R.camTo(t, o.s || 1.2, o.x == null ? 540 : o.x, o.y == null ? 960 : o.y, o.d || 0.35, "power2.inOut"); return null; }
    if (mode === "flicker") { flicker(t, o.n || 3); shake(t, 0.2, 4); return null; }
    if (mode === "fog") {
      fog(t, true); flash(t, 0.55);
      shake(t, 0.55, 16); PF.punch(t + 0.05, 1.05);
      swing(t + 0.1, 16);
      return null;
    }
    if (mode === "alt") {                            // stitok vysky
      if (!st.cba) {
        UI().insertAdjacentHTML("beforeend",
          '<div id="mo_cbA" style="position:absolute;left:220px;top:168px;width:640px;height:150px;opacity:0">' +
          '<div id="mo_cbAIn" style="position:absolute;left:0;top:0;width:640px;height:150px;background:' + NAVY + ';border:8px solid ' + PAPER + ';border-radius:24px;box-sizing:border-box;box-shadow:0 10px 0 rgba(20,26,44,.4);transform-origin:50% 50%">' +
          '<svg viewBox="0 0 120 120" style="position:absolute;left:22px;top:16px;width:104px;height:104px;overflow:visible"><g fill="#ffffff">' +
          '<path d="M60 8 Q68 8 68 22 L68 48 L112 72 L112 84 L68 70 L68 96 L82 106 L82 114 L60 108 L38 114 L38 106 L52 96 L52 70 L8 84 L8 72 L52 48 L52 22 Q52 8 60 8 Z"/></g></svg>' +
          '<div style="position:absolute;left:136px;top:0;width:480px;height:134px;font-family:Pop;font-weight:600;font-size:84px;line-height:134px;text-align:center;color:#ffffff">35,000 FT</div></div></div>');
        st.cba = true;
      }
      PF.O("#mo_cbA", 0, 1, t, 0.06);
      tl.fromTo("#mo_cbAIn", { scale: 2, rotation: -8 }, { scale: 1, rotation: -2, duration: 0.24, ease: "power3.in", immediateRender: false }, t);
      PF.punch(t + 0.24, 1.03); shake(t + 0.24, 0.2, 6);
      R.dirty("calt", function (tt, d) { PF.O("#mo_cbA", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "dim") {                            // mozog spomaluje: tma po krajoch, tazke viecka
      PF.O("#mo_cbV", 0, 0.9, t, 0.5);
      Hh.lids(0.4, t + 0.1, 0.35);
      R.dirty("cdim", function (tt, d) { PF.O("#mo_cbV", 0.9, 0, tt, d ? 0.25 : 0.01); C().hero.lids(0, tt, d ? 0.2 : 0.01); });
      return null;
    }
    if (mode === "warn") {                           // vystraha, ktoru hrdina nevidi
      if (!st.cbw) {
        UI().insertAdjacentHTML("beforeend",
          '<div id="mo_cbW" style="position:absolute;left:456px;top:360px;width:168px;height:150px;opacity:0">' +
          '<svg viewBox="0 0 168 150" style="position:absolute;left:0;top:0;width:168px;height:150px;overflow:visible"><g id="mo_cbWIn">' +
          '<path d="M84 8 L160 140 L8 140 Z" fill="#ffcf3a" stroke="' + INK + '" stroke-width="10" stroke-linejoin="round"/>' +
          '<rect x="76" y="52" width="16" height="50" rx="8" fill="' + INK + '"/><circle cx="84" cy="120" r="10" fill="' + INK + '"/></g></svg></div>');
        PF.P("mo_cbWIn", 84, 90, {});
        st.cbw = true;
      }
      PF.O("#mo_cbW", 0, 1, t, 0.05);
      PF.X("mo_cbWIn", { s: 0.3 }, t, 0); PF.X("mo_cbWIn", { s: 1 }, t + 0.01, 0.25, "back.out(2.5)");
      var te = Math.max(t + 0.6, T1 - 0.2);
      tl.fromTo("#mo_cbW", { opacity: 1 }, { opacity: 0.25, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: 2 * Math.max(1, Math.floor((te - t - 0.3) / 0.36)) - 1, immediateRender: false }, t + 0.3);
      R.dirty("cwarn", function (tt, d) { PF.O("#mo_cbW", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    return null;
  };

  M.cface = function (t, name, t1, o) {
    o = o || {}; var Hh = C().hero;
    R.setFace(t, name || "worried"); faceBack();
    if (o.look) {
      Hh.look(o.look[0], o.look[1], t, 0.2);
      R.dirty("clook", function (tt, d) { var l = C().look0; C().hero.look(l[0], l[1], tt, d ? 0.2 : 0.01); });
    }
    return null;
  };

  // ================= KARTA: kolko sekund? (od snimku 0)
  function buildGuess() {
    if (st.cbg) return st.cbg;
    var ticks = "", i;
    for (i = 0; i < 12; i++) {
      var a = i * Math.PI / 6, r0 = i % 3 ? 114 : 100;
      ticks += '<line x1="' + (150 + Math.sin(a) * r0).toFixed(1) + '" y1="' + (190 - Math.cos(a) * r0).toFixed(1) + '" x2="' + (150 + Math.sin(a) * 128).toFixed(1) + '" y2="' + (190 - Math.cos(a) * 128).toFixed(1) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 5 : 10) + '" stroke-linecap="round"/>';
    }
    var sw = '<svg viewBox="0 0 300 340" style="position:absolute;left:26px;top:80px;width:300px;height:340px;overflow:visible">' +
      '<rect x="128" y="12" width="44" height="34" rx="8" fill="' + INK + '"/><rect x="110" y="0" width="80" height="22" rx="10" fill="' + INK + '"/>' +
      '<path d="M246 78 L268 56" stroke="' + INK + '" stroke-width="18" stroke-linecap="round"/>' +
      '<circle cx="150" cy="190" r="138" fill="#ffffff" stroke="' + INK + '" stroke-width="12"/>' + ticks +
      '<g id="mo_cbGh"><line x1="150" y1="190" x2="150" y2="78" stroke="' + RED + '" stroke-width="11" stroke-linecap="round"/></g><circle cx="150" cy="190" r="14" fill="' + INK + '"/>' +
      '<g id="mo_cbGk" opacity="0"><g id="mo_cbGkIn"><circle cx="238" cy="282" r="48" fill="' + GRN + '" stroke="' + PAPER + '" stroke-width="8"/>' +
      '<path d="M214 284 L232 302 L264 262" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>';
    var bar = '<svg viewBox="0 0 580 130" style="position:absolute;left:350px;top:300px;width:580px;height:130px;overflow:visible">' +
      '<rect x="20" y="12" width="540" height="46" rx="23" fill="#e9dfcd" stroke="#cbbda4" stroke-width="4"/>' +
      '<rect id="mo_cbGb" x="290" y="12" width="0" height="46" rx="14" fill="' + BLUE + '"/>' +
      '<g stroke="' + INK + '" stroke-width="5" stroke-linecap="round"><path d="M20 6 V64 M155 6 V64 M290 6 V64 M560 6 V64"/></g>' +
      '<g style="font-family:Pop;font-weight:600;font-size:36px;fill:' + INK + '"><text x="20" y="110" text-anchor="middle">0</text><text x="155" y="110" text-anchor="middle">15</text>' +
      '<text x="290" y="110" text-anchor="middle">30</text><text x="548" y="110" text-anchor="middle">60 s</text></g></svg>';
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_cbG" style="position:absolute;left:60px;top:1004px;width:960px;height:440px">' +
      '<div id="mo_cbGIn" style="position:absolute;left:0;top:0;width:960px;height:440px;background:' + PAPER + ';border-radius:24px;box-shadow:0 12px 0 rgba(43,35,32,.35);transform-origin:50% 50%">' +
      '<div style="position:absolute;left:0;top:10px;width:960px;height:58px;font-family:Hand;font-weight:700;font-size:48px;letter-spacing:.12em;line-height:58px;text-align:center;color:' + RED + '">HOW MANY SECONDS?</div>' +
      sw +
      '<div id="mo_cbGr" style="position:absolute;left:340px;top:76px;width:600px;height:176px;font-family:Pop;font-weight:600;font-size:150px;line-height:176px;text-align:center;color:' + INK + '">' + R0 + '</div>' +
      ['AVERAGE, AT REST', 'SUDDEN LOSS', 'MASK ON'].map(function (s, k) { return '<div id="mo_cbGs' + k + '" style="position:absolute;left:340px;top:262px;width:600px;height:40px;opacity:0;font-family:Hand;font-weight:700;font-size:40px;letter-spacing:.1em;line-height:40px;text-align:center;color:' + (k === 2 ? '#1f7a3a' : RED) + '">' + s + '</div>'; }).join('') +
      bar + '</div></div>');
    PF.P("mo_cbGh", 150, 190, {}); PF.P("mo_cbGkIn", 238, 282, {});
    st.cbg = { ang: 0, band: [290, 0], k: false, reg: false, sub: -1 };
    return st.cbg;
  }
  var R0 = '<span style="display:inline-block;line-height:1;font-size:150px">?</span>', R1 = '<span style="display:inline-block;line-height:1;font-size:100px">30 s–1 min</span>', R2 = '<span style="display:inline-block;line-height:1;font-size:140px;color:' + RED + '">15–30 s</span>';
  function gReg() {
    var G = st.cbg; if (G.reg) return; G.reg = true;
    R.dirty("cguess", function (tt, d) {
      var q = d ? 0.2 : 0.01;
      tl.set("#mo_cbGr", { innerHTML: R0 }, tt + q * 0.5); subTo(-1, tt + q * 0.5);
      PF.AT("#mo_cbGb", { x: G.band[0], width: G.band[1] }, { x: 290, width: 0 }, tt, q); G.band = [290, 0];
      PF.S("#mo_cbGb", { attr: { fill: BLUE } }, tt + q);
      PF.X("mo_cbGh", { r: 0 }, tt, q); G.ang = 0;
      if (G.k) { PF.O("#mo_cbGk", 1, 0, tt, q); G.k = false; }
      G.reg = false;
    });
  }
  function subTo(k, t) { var G = st.cbg; if (G.sub === k) return; if (G.sub >= 0) PF.S("#mo_cbGs" + G.sub, { opacity: 0 }, t); if (k >= 0) PF.S("#mo_cbGs" + k, { opacity: 1 }, t); G.sub = k; }
  function gPulse(t, sel, s) { tl.fromTo(sel || "#mo_cbGr", { scale: 1 }, { scale: s || 1.22, duration: 0.13, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t); }
  function band(t, x, w, dur, ease) { var G = st.cbg; PF.AT("#mo_cbGb", { x: G.band[0], width: G.band[1] }, { x: x, width: w }, t, dur, ease); G.band = [x, w]; }
  M.cguess = function (t, mode, t1, o) {
    o = o || {}; var G = buildGuess(), T1 = t1 || t + 2;
    if (!mode) {                                     // od snimku 0: "?" pulzuje, rucicka tika
      gPulse(t + 0.7); gPulse(t + 1.9);
      PF.XY("mo_cbGh", { r: 14 }, t + 0.25, 0.1, "power2.out", 1); PF.XY("mo_cbGh", { r: 14 }, t + 1.3, 0.1, "power2.out", 1); PF.XY("mo_cbGh", { r: 14 }, t + 2.5, 0.1, "power2.out", 1);
      return null;
    }
    if (mode === "pulse") { gPulse(t, null, o.s || 1.12); tl.fromTo("#mo_cbGIn", { scale: 1 }, { scale: 1.04, duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, t); return null; }
    gReg();
    if (mode === "run") {                            // stopky bezia
      var dd = Math.max(0.4, Math.min(o.dur || 9, T1 - t - 0.15));
      G.ang += 300 * dd; PF.X("mo_cbGh", { r: G.ang }, t, dd, "none");
      return null;
    }
    if (mode === "avg") {                            // priemer: 30 s az minuta
      tl.set("#mo_cbGr", { innerHTML: R1 }, t); subTo(0, t);
      gPulse(t, null, 1.12);
      band(t + 0.01, 290, 270, 0.7, "power2.out");
      return null;
    }
    if (mode === "snap") {                           // po nahlej dekompresii: polovica
      tl.set("#mo_cbGr", { innerHTML: R2 }, t + 0.12); subTo(1, t + 0.12);
      PF.S("#mo_cbGb", { attr: { fill: RED } }, t + 0.12);
      band(t + 0.12, 155, 135, 0.25, "back.out(2)");
      tl.fromTo("#mo_cbGIn", { rotation: 0 }, { rotation: 2.5, duration: 0.05, ease: "none", yoyo: true, repeat: 5, immediateRender: false }, t);
      gPulse(t + 0.12, null, 1.15); flash(t + 0.12, 0.35);
      shake(t + 0.12, 0.3, 10);
      return null;
    }
    if (mode === "hide") {
      PF.O("#mo_cbG", 1, 0, t, 0.15);
      R.dirty("cghide", function (tt, d) { PF.O("#mo_cbG", 0, 1, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "show") {
      R.clean("cghide", t, 0.15);
      tl.fromTo("#mo_cbGIn", { scale: 0.5, rotation: -6 }, { scale: 1, rotation: 0, duration: 0.32, ease: "back.out(2)", immediateRender: false }, t);
      return null;
    }
    if (mode === "freeze") {                         // maska je na tvari: stopky stoja, fajka
      PF.O("#mo_cbGk", 0, 1, t, 0.04); G.k = true;
      PF.X("mo_cbGkIn", { s: 2 }, t, 0); PF.X("mo_cbGkIn", { s: 1 }, t + 0.01, 0.2, "back.out(2.5)");
      subTo(2, t);
      tl.fromTo("#mo_cbGIn", { scale: 1 }, { scale: 1.05, duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, t);
      PF.punch(t + 0.1, 1.025);
      return null;
    }
    return null;
  };

  // ================= HRDINA SI NASADI MASKU
  function buildWear() {
    if (st.cbm) return;
    var p = C().hero.p, X = 540 + (MX[HM] - 540) / HS, Y = 1100 + (452 - 1100) / HS + 60;   // strop v suradniciach hlavy
    document.getElementById(p + "head").insertAdjacentHTML("beforeend",
      '<g id="mo_cbFm" opacity="0"><g id="mo_cbFmIn">' +
      '<path d="M568 952 C 700 1000 790 860 ' + X.toFixed(0) + ' ' + Y.toFixed(0) + '" fill="none" stroke="#d8d2c4" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M470 892 L 396 836 M610 892 L 684 836" stroke="#c9b98a" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="540" cy="902" rx="80" ry="62" fill="' + YEL + '" stroke="' + YELD + '" stroke-width="8"/>' +
      '<ellipse cx="540" cy="896" rx="56" ry="38" fill="none" stroke="#f5b800" stroke-width="7"/>' +
      '<path d="M528 962 h24 v34 q0 14 -12 14 q-12 0 -12 -14 Z" fill="#f3eac4" stroke="#d8c88f" stroke-width="4"/></g></g>');
    PF.P("mo_cbFmIn", 540, 902, {});
    st.cbm = true;
  }
  M.cwear = function (t, mode, t1, o) {
    o = o || {}; buildCab(); buildWear(); var Hh = C().hero, a0 = C().arms0;
    if (mode === "pulse") {
      PF.XY("mo_cbFmIn", { s: 1.12 }, t, 0.13, "power2.out", 1);
      PF.punch(t + 0.05, 1.02);
      return null;
    }
    Hh.arm("R", -150, t, 0.2, "back.out(2)");                      // natiahne sa po maske
    var dx = (540 - MX[HM]), dy = (900 - 676);
    PF.X("mo_cbM2c", { tx: dx * 0.45, ty: dy * 0.45 }, t + 0.16, 0.12, "power2.in");
    PF.X("mo_cbM2c", { tx: dx, ty: dy, s: 1.3 }, t + 0.28, 0.16, "power2.out");
    PF.O("#mo_cbM2i", 1, 0, t + 0.42, 0.04);
    PF.O("#mo_cbFm", 0, 1, t + 0.4, 0.05);
    PF.XY("mo_cbFmIn", { s: 1.1 }, t + 0.45, 0.1, "power2.out", 1);
    Hh.arm("R", -125, t + 0.3, 0.16);                            // natiahne gumicku
    Hh.arm("R", a0[1], t + 0.75, 0.3, "power2.inOut");
    R.setFace(t + 0.45, "smile"); faceBack();
    Hh.lids(0, t + 0.3, 0.1);
    PF.punch(t + 0.45, 1.03); shake(t + 0.45, 0.15, 5);
    R.dirty("cwear", function (tt, d) {
      var q = d ? 0.25 : 0.01;
      PF.O("#mo_cbFm", 1, 0, tt, q);
      PF.X("mo_cbM2c", { tx: 0, ty: 0, s: 1 }, tt + q + 0.02, 0);
      PF.S("#mo_cbM2i", { opacity: 1 }, tt + q + 0.03);
      C().hero.arm("R", C().arms0[1], tt, d ? 0.2 : 0.01);
    });
    return null;
  };

  // ================= karty (HTML) - vystrizky
  function card(id, top, w, label, vw, vh, inner) {
    var left = Math.round((1080 - w) / 2), sw = w - 28, sh = Math.round(sw * vh / vw);
    UI().insertAdjacentHTML("beforeend",
      '<div id="' + id + '" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;opacity:0">' +
      '<div id="' + id + 'In" style="background:' + PAPER + ';border-radius:22px;box-shadow:0 12px 0 rgba(43,35,32,.35);padding:10px 14px 14px;box-sizing:border-box;width:' + w + 'px;transform-origin:50% 50%">' +
      '<div style="font-family:Hand;font-weight:700;font-size:46px;letter-spacing:.12em;color:' + RED + ';line-height:1.15;text-align:center;margin-bottom:8px">' + label + '</div>' +
      '<svg viewBox="0 0 ' + vw + ' ' + vh + '" style="position:static;display:block;overflow:hidden;width:' + sw + 'px;height:' + sh + 'px;border-radius:14px">' + inner + '</svg></div></div>');
  }
  function cardIn(id, t) {
    PF.O("#" + id, 0, 1, t, 0.08);
    tl.fromTo("#" + id + "In", { scale: 0.4, rotation: -7 }, { scale: 1, rotation: -1.5, duration: 0.36, ease: "back.out(2)", immediateRender: false }, t);
  }
  function cardOff(key, id) { R.dirty(key, function (tt, d) { PF.O("#" + id, 1, 0, tt, d ? 0.15 : 0.01); }); }

  // ccham: test v nizkotlakovej komore
  M.ccham = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2, i;
    if (!st.cbc) {
      var SK = "#e3ae82", SH = "#4c8f8a", riv = "";
      for (i = 0; i < 10; i++) riv += '<circle cx="' + (90 + i * 84) + '" cy="20" r="7"/><circle cx="' + (90 + i * 84) + '" cy="620" r="7"/>';
      for (i = 0; i < 6; i++) riv += '<circle cx="20" cy="' + (90 + i * 92) + '" r="7"/><circle cx="920" cy="' + (90 + i * 92) + '" r="7"/>';
      var inner = '<defs><clipPath id="mo_cbChC"><rect x="44" y="40" width="852" height="560" rx="60"/></clipPath></defs>' +
        '<rect x="0" y="0" width="940" height="640" fill="#7f8b99"/>' +
        '<g clip-path="url(#mo_cbChC)"><rect x="40" y="36" width="860" height="570" fill="#f1ebdd"/><rect x="40" y="410" width="860" height="40" fill="#dcd2bf"/>' +
        // budik vysky
        '<circle cx="820" cy="150" r="62" fill="#ffffff" stroke="' + INK + '" stroke-width="8"/><path d="M820 150 m-46 22 a50 50 0 0 1 20 -66" fill="none" stroke="' + GRN + '" stroke-width="10"/>' +
        '<path d="M820 150 m22 -46 a50 50 0 0 1 26 66" fill="none" stroke="' + RED + '" stroke-width="10"/>' +
        '<g id="mo_cbChN"><line x1="820" y1="150" x2="856" y2="112" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/></g><circle cx="820" cy="150" r="9" fill="' + INK + '"/>' +
        // clovek
        '<g id="mo_cbChA"><rect x="194" y="356" width="46" height="150" rx="22" fill="' + SH + '" stroke="#356b67" stroke-width="5"/>' +
        '<circle cx="217" cy="512" r="30" fill="' + SK + '" stroke="#c68b5e" stroke-width="5"/><rect x="207" y="530" width="20" height="40" rx="10" fill="' + SK + '" stroke="#c68b5e" stroke-width="4"/></g>' +
        '<path d="M200 600 L210 400 Q216 340 300 336 Q384 340 392 400 L402 600 Z" fill="' + SH + '" stroke="#356b67" stroke-width="6"/>' +
        '<circle cx="300" cy="250" r="82" fill="' + SK + '" stroke="#c68b5e" stroke-width="6"/>' +
        '<path d="M220 236 Q226 160 300 164 Q376 160 382 236 Q350 196 300 200 Q250 196 220 236 Z" fill="#3b2a1e"/>' +
        '<g fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"><path d="M256 252 q16 -18 32 0"/><path d="M312 252 q16 -18 32 0"/></g>' +
        '<g id="mo_cbChG"><path d="M258 282 Q300 336 342 282 Z" fill="#8a2f2f" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/></g>' +
        '<g id="mo_cbChK" opacity="0" fill="#ffcf3a" stroke="' + YELD + '" stroke-width="3"><path d="M180 170 l8 18 18 8 -18 8 -8 18 -8 -18 -18 -8 18 -8 Z"/><path d="M420 200 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6 Z"/><path d="M400 110 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5 Z"/></g>' +
        // stol, papier, ruka s perom
        '<rect x="40" y="470" width="860" height="140" fill="#b98d5e" stroke="#8f6a43" stroke-width="6"/>' +
        '<path d="M452 500 L862 490 L874 604 L440 612 Z" fill="#ffffff" stroke="#d8d0c0" stroke-width="4"/>' +
        '<text x="470" y="566" style="font-family:Pop;font-weight:600;font-size:42px;fill:' + INK + '">NAME:</text>' +
        '<path id="mo_cbChS" d="M630 560 q12 -44 24 0 q12 40 26 -6 q10 -36 24 4 q12 34 28 -16 q10 -24 22 14 q12 30 26 -20 q8 -18 20 10 q8 18 22 -6" fill="none" stroke="#2b48a8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="520" stroke-dashoffset="520"/>' +
        '<path d="M382 372 Q470 450 600 560" fill="none" stroke="' + SH + '" stroke-width="44" stroke-linecap="round"/>' +
        '<g id="mo_cbChP"><circle cx="0" cy="0" r="26" fill="' + SK + '" stroke="#c68b5e" stroke-width="5"/><path d="M-6 10 L20 -64" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/></g>' +
        '<g id="mo_cbChR" opacity="0"><g id="mo_cbChRIn"><ellipse cx="745" cy="556" rx="150" ry="60" fill="none" stroke="' + RED + '" stroke-width="10" stroke-dasharray="24 12"/>' +
        '<text x="850" y="470" style="font-family:Pop;font-weight:600;font-size:96px;text-anchor:middle;fill:' + RED + '">?!</text></g></g>' +
        '<g id="mo_cbChB" opacity="0"><g id="mo_cbChBIn"><path d="M392 214 L430 176 L450 196 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
        '<rect x="420" y="74" width="330" height="108" rx="40" fill="#ffffff" stroke="' + INK + '" stroke-width="6"/>' +
        '<text x="585" y="144" style="font-family:Pop;font-weight:600;font-size:44px;text-anchor:middle;fill:' + INK + '">I FEEL GREAT!</text></g></g>' +
        '</g>' +
        '<rect x="44" y="40" width="852" height="560" rx="60" fill="none" stroke="#5f6a77" stroke-width="22"/>' +
        '<g fill="#5f6a77">' + riv + '</g>';
      card("mo_cbC", 330, 980, "ALTITUDE CHAMBER TEST", 940, 640, inner);
      PF.P("mo_cbChA", 217, 360, {}); PF.P("mo_cbChG", 300, 282, {}); PF.P("mo_cbChP", 0, 0, { tx: 612, ty: 566 });
      PF.P("mo_cbChRIn", 745, 556, {}); PF.P("mo_cbChBIn", 420, 200, {}); PF.P("mo_cbChN", 820, 150, {});
      st.cbc = true;
    }
    if (!mode) {
      cardIn("mo_cbC", t);
      PF.XY("mo_cbChN", { r: 18 }, t + 0.3, 0.12, "sine.inOut", 5);
      cardOff("ccham", "mo_cbC");
      return null;
    }
    if (mode === "great") {                          // euforia: palec hore, usmev, bublina
      PF.X("mo_cbChA", { r: 150 }, t, 0.25, "back.out(2)");
      PF.X("mo_cbChG", { sy: 1.35, sx: 1.12 }, t, 0.2, "back.out(2)");
      PF.O("#mo_cbChK", 0, 1, t + 0.1, 0.1);
      tl.fromTo("#mo_cbChK", { scale: 0.6, svgOrigin: "300 180" }, { scale: 1.1, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, t + 0.1);
      PF.O("#mo_cbChB", 0, 1, t + 0.15, 0.05);
      PF.X("mo_cbChBIn", { s: 0.3 }, t + 0.15, 0); PF.X("mo_cbChBIn", { s: 1 }, t + 0.16, 0.25, "back.out(2.5)");
      return null;
    }
    if (mode === "write") {                          // pero cmara po papieri
      var dw = Math.max(0.6, Math.min(1.1, T1 - t - 0.5));
      PF.AT("#mo_cbChS", { "stroke-dashoffset": 520 }, { "stroke-dashoffset": 0 }, t, dw, "none");
      var pts = [[650, 556], [690, 586], [720, 548], [760, 572], [800, 548], [838, 566], [860, 558]];
      pts.forEach(function (q, k) { PF.X("mo_cbChP", { tx: q[0] - 10, ty: q[1] + 6 }, t + k * dw / pts.length, dw / pts.length, "sine.inOut"); });
      return null;
    }
    if (mode === "name") {                           // meno sa neda precitat
      PF.O("#mo_cbChR", 0, 1, t, 0.04);
      PF.X("mo_cbChRIn", { s: 1.8 }, t, 0); PF.X("mo_cbChRIn", { s: 1 }, t + 0.01, 0.2, "power3.in");
      tl.fromTo("#mo_cbCIn", { rotation: -1.5 }, { rotation: 1, duration: 0.06, yoyo: true, repeat: 5, ease: "none", immediateRender: false }, t + 0.2);
      PF.punch(t + 0.2, 1.03);
      return null;
    }
    return null;
  };

  // chypo: hypoxia - mozog zhasne prvy, usudok sa nakloni zle
  M.chypo = function (t, mode, t1, o) {
    o = o || {}; var T1 = t1 || t + 2;
    if (!st.cbh) {
      var BL = "#8ccaf5";
      var inner = '<rect x="0" y="0" width="940" height="640" fill="#eaf2f8"/>' +
        '<rect x="215" y="330" width="74" height="96" fill="' + BL + '" stroke="' + INK + '" stroke-width="6"/>' +
        '<path d="M100 650 L124 480 Q136 412 222 404 L290 404 Q376 412 388 480 L412 650 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="6"/>' +
        '<path d="M150 236 Q150 112 262 106 Q372 104 384 214 L412 258 L388 272 Q394 298 382 316 Q374 338 332 340 L282 348 Q170 348 150 236 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
        '<ellipse id="mo_cbHg" cx="268" cy="200" rx="130" ry="96" fill="#bfe4ff" opacity="0.8"/>' +
        '<path id="mo_cbHb" d="M188 206 Q186 146 246 146 Q288 122 330 152 Q374 164 364 210 Q372 250 330 260 Q300 282 258 266 Q208 278 194 244 Q172 230 188 206 Z" fill="#2f86e0" stroke="#1d5fa8" stroke-width="6"/>' +
        '<g fill="none" stroke="#1d5fa8" stroke-width="5" stroke-linecap="round"><path d="M230 180 q20 -14 40 0"/><path d="M280 214 q24 -16 48 2"/><path d="M216 228 q18 10 36 -2"/></g>' +
        '<text x="256" y="560" style="font-family:Pop;font-weight:600;font-size:52px;text-anchor:middle;fill:#1d4f8f">O2</text>' +
        '<g id="mo_cbHf" opacity="0"><g id="mo_cbHfIn"><path d="M190 140 L150 92" stroke="' + RED + '" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="30" y="26" width="214" height="74" rx="16" fill="#a82a22"/><text x="137" y="80" style="font-family:Pop;font-weight:600;font-size:48px;text-anchor:middle;fill:#ffffff">FIRST</text></g></g>' +
        '<path d="M480 30 V610" stroke="#b9c8d8" stroke-width="5" stroke-dasharray="16 12"/>' +
        '<text x="710" y="80" style="font-family:Hand;font-weight:700;font-size:48px;letter-spacing:4px;text-anchor:middle;fill:' + RED + '">JUDGMENT</text>' +
        '<rect x="700" y="160" width="20" height="420" rx="8" fill="' + INK + '"/><rect x="610" y="572" width="200" height="34" rx="12" fill="' + INK + '"/>' +
        '<g id="mo_cbHl"><path d="M540 170 L498 312 M540 170 L582 312" stroke="#5d646b" stroke-width="5"/>' +
        '<path d="M478 312 h124 q-10 44 -62 44 q-52 0 -62 -44 Z" fill="#c9a24a" stroke="#8f7230" stroke-width="5"/>' +
        '<text x="540" y="412" style="font-family:Pop;font-weight:600;font-size:46px;text-anchor:middle;fill:#1f7a3a">MASK</text></g>' +
        '<g id="mo_cbHr"><path d="M880 170 L838 312 M880 170 L922 312" stroke="#5d646b" stroke-width="5"/>' +
        '<path d="M818 312 h124 q-10 44 -62 44 q-52 0 -62 -44 Z" fill="#c9a24a" stroke="#8f7230" stroke-width="5"/>' +
        '<text x="880" y="412" style="font-family:Pop;font-weight:600;font-size:46px;text-anchor:middle;fill:' + RED + '">WAIT</text></g>' +
        '<g id="mo_cbHs"><rect x="520" y="150" width="380" height="22" rx="11" fill="#5d646b"/></g><circle cx="710" cy="161" r="16" fill="' + INK + '"/>';
      card("mo_cbH", 330, 980, "HYPOXIA", 940, 640, inner);
      PF.P("mo_cbHs", 710, 161, {}); PF.P("mo_cbHl", 540, 170, {}); PF.P("mo_cbHr", 880, 170, {}); PF.P("mo_cbHfIn", 137, 63, {});
      st.cbh = true;
    }
    if (!mode) {
      R.clean("ccham", t, 0.12);
      cardIn("mo_cbH", t);
      tl.fromTo("#mo_cbHg", { opacity: 0.8 }, { opacity: 0.35, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t + 0.3);
      R.dirty("chypo", function (tt, d) { PF.O("#mo_cbH", 1, 0, tt, d ? 0.15 : 0.01); });
      return null;
    }
    if (mode === "brain") {                          // mozog zhasne, telo ostane modre
      tl.fromTo("#mo_cbHb", { opacity: 1 }, { opacity: 0.4, duration: 0.06, yoyo: true, repeat: 5, ease: "none", immediateRender: false }, t);
      PF.S("#mo_cbHb", { attr: { fill: "#a3a7ad", stroke: "#6f747b" } }, t + 0.36);
      PF.O("#mo_cbHg", 0.8, 0, t + 0.3, 0.2);
      PF.punch(t + 0.36, 1.02);
      return null;
    }
    if (mode === "first") {
      PF.O("#mo_cbHf", 0, 1, t, 0.04);
      PF.X("mo_cbHfIn", { s: 2 }, t, 0); PF.X("mo_cbHfIn", { s: 1 }, t + 0.01, 0.2, "power3.in");
      shake(t + 0.2, 0.2, 6);
      return null;
    }
    if (mode === "scale") {                          // zly usudok: WAIT pretazi MASK
      PF.X("mo_cbHs", { r: 20 }, t, 0.35, "back.out(3)");
      PF.X("mo_cbHl", { tx: 6, ty: -60 }, t, 0.35, "back.out(3)");
      PF.X("mo_cbHr", { tx: -6, ty: 62 }, t, 0.35, "back.out(3)");
      PF.punch(t + 0.3, 1.03); shake(t + 0.3, 0.2, 7);
      return null;
    }
    return null;
  };
})();
