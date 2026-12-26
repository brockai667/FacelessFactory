// pack_pupil.js - momenty pre video 060 Watch Your Own Eye Change (vsetky id zacinaju mo_pu)
// puroom  spalna v noci od snimku 0: okno s mesiacom, lampa na nocnom stolku svieti, celo postele, perina cez nohy (bez dirty)
//         "off" = lampa zhasne, izba stmavne, zrenicky hrdinu sa zvacsia (dirty "pulamp", "puhero"); "on" = lampa zas svieti
// puopen  "" (hook "@0.0") = telefon so selfie okom dole pri hrdinovi + "?" od snimku 0, nadpis buchne, zrenicka pulzuje
//         "pulse" = telefon pulzne, hrdina sa pozrie; "change" = zrenicka sa stiahne a roztiahne, "?" poskoci
//         "home" = kamera spat na hrdinu (koniec); "back" = telefon sa vrati; "squeeze" = zrenicka sa stiahne + fajka (bez undo, slucka)
// pucam   celoplosna selfie kamera s tvarou (dirty "pucam"): "" = otvori sa z telefonu; "look" = strih blizsie; "one" = najazd na jedno oko;
//         "ring" = kruh okolo zrenicky; "tag" = stitok (o.text); "about" = strih; "move" = zrenicka sa rozkmita + "?" (druhy hak);
//         "both" = strih na obe oci; "palm" = dlan zakryje druhe oko, prve oko sa pomaly roztvori; "dots" = 5 bodiek odpocet do konca vety;
//         "uncover" = dlan odide; "watch" = najazd na prve oko; "close" = este blizsie; "shrink" = zrenicka sa stiahne + sipky;
//         "light" = strih na obe oci, svetlo do druheho oka; "link" = obluk z druheho oka do prveho, obe zrenicky sa stiahnu, "BOTH!";
//         "off" = zaber sa zatvori, kamera "side" (hrdina vlavo, karty vpravo)
// puruler karta vpravo "PUPIL SIZE" (dirty "puruler"): "" = karta so slnkom; "band" = pasmo 2-4 MM; "moon" = mesiac; "eight" = zrenicka na 8 MM;
//         "reset" = slnko, zrenicka spat na 3 mm; "bolt" = blesk ADRENALINE, hrdina sa zlakne (dirty "puface"); "widen" = zrenicka sirsia + sipky von
// pudoc   karta vpravo "EYE DOCTOR" (dirty "pudoc"): "" = lekar s baterkou a dve oci; "beam" = luc; "both" = obe zrenicky sa stiahnu; "ok" = fajka
(function () {
  var M = PF.M, H = M._h, tl = PF.tl, R = PF.R, C = H.C, UI = H.UI, st = H.st, shake = H.shake;
  var INK = "#2b2320", RED = "#d9483b", GRN = "#2f9e5a", YEL = "#ffd34d";
  var SKIN = "#f1c9a5", SKD = "#dca87f", HAIR = "#3a2a20", IRIS = "#5f8f3e", IRISD = "#3d6526";
  var SIDE = [1.0, 760, 990];
  function TOT() { return PF.VO.total || 30; }
  function hero() { return C().hero; }
  function txt(x, y, s, size, col, extra) {
    return '<text x="' + x + '" y="' + y + '" style="font-family:Pop;font-weight:600;font-size:' + size + 'px;text-anchor:middle;fill:' + col + ';' + (extra || "") + '">' + s + '</text>';
  }
  function card(id, x, y, w, h, z, inner) {
    return '<div id="' + id + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;opacity:0;z-index:' + z + '">' +
      '<div class="mo-paper" id="' + id + 'In" style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;box-sizing:border-box">' + inner + '</div></div>';
  }
  function popIn(id, t, rot) {
    PF.S("#" + id, { opacity: 1 }, t);
    tl.fromTo("#" + id + "In", { scale: 0.4, rotation: rot || 6 }, { scale: 1, rotation: (rot || 6) > 0 ? 1.5 : -1.5, duration: 0.35, ease: "back.out(2)", immediateRender: false }, t);
  }
  // zrenicka: tween atributu r so zapamatanou hodnotou (st.pr[id])
  function pup(id, t, r, dur, ease) {
    st.pr = st.pr || {};
    var r0 = st.pr[id] === undefined ? r : st.pr[id];
    if (!dur) PF.S("#" + id, { attr: { r: r } }, t);
    else tl.fromTo("#" + id, { attr: { r: r0 } }, { attr: { r: r }, duration: dur, ease: ease || "power2.out", immediateRender: false }, t);
    st.pr[id] = r;
  }
  function pupInit(id, r) { st.pr = st.pr || {}; if (st.pr[id] === undefined) st.pr[id] = r; }
  // oko: mandla so stredom (cx, cy), polsirka w, polvyska h, duhovka ri, zrenicka id/rp
  function eye(pre, cx, cy, w, h, ri, rp, sw) {
    var d = "M" + (cx - w) + " " + cy + " Q" + cx + " " + (cy - h * 2) + " " + (cx + w) + " " + cy + " Q" + cx + " " + (cy + h * 2) + " " + (cx - w) + " " + cy + " Z", i, rays = "";
    for (i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      rays += '<path d="M' + (cx + ri * 0.45 * Math.cos(a)).toFixed(1) + ' ' + (cy + ri * 0.45 * Math.sin(a)).toFixed(1) + ' L' + (cx + ri * 0.92 * Math.cos(a)).toFixed(1) + ' ' + (cy + ri * 0.92 * Math.sin(a)).toFixed(1) + '" stroke="' + IRISD + '" stroke-width="' + (ri * 0.06).toFixed(1) + '" opacity="0.55"/>';
    }
    return '<clipPath id="' + pre + 'C"><path d="' + d + '"/></clipPath>' +
      '<path d="' + d + '" fill="#fff"/>' +
      '<g clip-path="url(#' + pre + 'C)"><circle cx="' + cx + '" cy="' + cy + '" r="' + ri + '" fill="' + IRIS + '" stroke="' + IRISD + '" stroke-width="' + (ri * 0.08).toFixed(1) + '"/>' + rays +
      '<circle id="' + pre + 'P" cx="' + cx + '" cy="' + cy + '" r="' + rp + '" fill="#141018"/>' +
      '<circle cx="' + (cx + ri * 0.32).toFixed(1) + '" cy="' + (cy - ri * 0.36).toFixed(1) + '" r="' + (ri * 0.16).toFixed(1) + '" fill="#fff" opacity="0.92"/></g>' +
      '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + sw + '"/>' +
      '<path d="M' + (cx - w) + ' ' + cy + ' Q' + cx + ' ' + (cy - h * 2) + ' ' + (cx + w) + ' ' + cy + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw * 2.2) + '" stroke-linecap="round"/>';
  }

  // ================= SPALNA (od snimku 0)
  function buildRoom() {
    if (st.puroom) return;
    st.puroom = 1;
    var Hh = hero(), p = Hh.p, m = "", f = "", i, rnd = PF.rnd(7), stars = "";
    document.getElementById("defs").insertAdjacentHTML("beforeend",
      '<radialGradient id="mo_puGl"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.85"/><stop offset="0.45" stop-color="#ffc062" stop-opacity="0.35"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="mo_puSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141b3d"/><stop offset="1" stop-color="#2c3a6e"/></linearGradient>' +
      '<pattern id="mo_puQu" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#d9a441"/><rect x="6" y="6" width="108" height="108" rx="10" fill="none" stroke="#b9852c" stroke-width="5" stroke-dasharray="12 9"/><circle cx="60" cy="60" r="10" fill="#e9c46a"/></pattern>' +
      '<pattern id="mo_puWp" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#33406e"/><circle cx="45" cy="45" r="5" fill="#3e4c80"/><circle cx="0" cy="0" r="5" fill="#3e4c80"/><circle cx="90" cy="90" r="5" fill="#3e4c80"/></pattern>');
    m += '<rect x="-800" y="-800" width="2800" height="3600" fill="url(#mo_puWp)"/>';
    // okno s mesiacom
    for (i = 0; i < 14; i++) stars += '<circle cx="' + (70 + Math.floor(rnd() * 300)) + '" cy="' + (330 + Math.floor(rnd() * 320)) + '" r="' + (3 + Math.floor(rnd() * 3)) + '" fill="#fff6d0" opacity="0.85"/>';
    m += '<rect x="40" y="300" width="380" height="410" rx="16" fill="url(#mo_puSky)"/>' + stars +
      '<path d="M330 360 a52 52 0 1 0 22 92 a42 42 0 1 1 -22 -92 Z" fill="#fff3c4"/>' +
      '<rect x="40" y="300" width="380" height="410" rx="16" fill="none" stroke="#6e4a32" stroke-width="18"/>' +
      '<path d="M230 300 V710 M40 505 H420" stroke="#6e4a32" stroke-width="12"/>' +
      '<rect x="20" y="704" width="420" height="26" rx="8" fill="#8a5d40"/>';
    // obraz vpravo
    m += '<rect x="760" y="420" width="220" height="170" rx="10" fill="#f4e3c1" stroke="#8a5d40" stroke-width="14"/><path d="M780 570 L840 480 L890 540 L920 505 L962 570 Z" fill="#6fa58a"/><circle cx="930" cy="470" r="18" fill="#f6c343"/>';
    // svetlo lampy (pod vsetkym)
    m += '<ellipse id="mo_puGlow" cx="250" cy="1010" rx="560" ry="520" fill="url(#mo_puGl)"/>';
    // celo postele
    m += '<rect x="230" y="830" width="620" height="460" rx="70" fill="#8a5d40" stroke="#5e3d28" stroke-width="12"/><rect x="290" y="890" width="500" height="300" rx="40" fill="#a87553"/>';
    m += '<ellipse cx="380" cy="1180" rx="140" ry="70" fill="#f4efe2" stroke="#d9d0bd" stroke-width="8"/><ellipse cx="700" cy="1180" rx="140" ry="70" fill="#f4efe2" stroke="#d9d0bd" stroke-width="8"/>';
    // nocny stolik + lampa
    m += '<rect x="90" y="1150" width="300" height="420" rx="14" fill="#7a5038" stroke="#523523" stroke-width="10"/><rect x="90" y="1140" width="300" height="34" rx="10" fill="#94664a"/>' +
      '<rect x="120" y="1240" width="240" height="20" rx="8" fill="#523523"/><circle cx="240" cy="1300" r="12" fill="#e9c46a"/>' +
      '<rect x="232" y="1040" width="16" height="104" fill="#3a2f2a"/><ellipse cx="240" cy="1142" rx="56" ry="14" fill="#3a2f2a"/>' +
      '<path id="mo_puShade" d="M180 1050 L300 1050 L272 950 L208 950 Z" fill="#ffe3a0" stroke="#c98f3e" stroke-width="8" stroke-linejoin="round"/>' +
      '<rect id="mo_puBulb" x="226" y="1050" width="28" height="18" rx="8" fill="#fff6c8"/>';
    document.getElementById(p + "float").insertAdjacentHTML("beforebegin", '<g id="mo_puRoom">' + m + '</g>');
    // popredie: perina cez nohy (hrdina sedi v posteli) + tmava vrstva na "dim light"
    f += '<path d="M-800 1290 Q100 1240 540 1262 Q980 1240 1900 1290 L1900 2800 L-800 2800 Z" fill="url(#mo_puQu)" stroke="#a8772a" stroke-width="10"/>' +
      '<path d="M-800 1290 Q100 1240 540 1262 Q980 1240 1900 1290 L1900 1330 Q980 1290 540 1310 Q100 1290 -800 1330 Z" fill="#f4efe2"/>';
    document.getElementById(p + "float").insertAdjacentHTML("afterend",
      '<g id="mo_puFront">' + f + '</g><rect id="mo_puDark" x="-800" y="-800" width="2800" height="3600" fill="#0b1030" opacity="0"/>');
    Hh.shadow(false, 0);
  }
  function lampOff(t) {
    tl.to("#mo_puGlow", { opacity: 0, duration: 0.08 }, t);
    PF.F("#mo_puShade", "#ffe3a0", "#8c7a5c", t, 0.08); PF.F("#mo_puBulb", "#fff6c8", "#6d6048", t, 0.08);
    PF.O("#mo_puDark", 0, 0.5, t, 0.12);
    tl.to("#hero_pupils circle:nth-child(-n+2)", { attr: { r: 23 }, duration: 0.7, ease: "power2.out" }, t + 0.25);
  }
  function lampOn(t, d) {
    d = d || 0.08;
    tl.to("#mo_puGlow", { opacity: 1, duration: d }, t);
    PF.F("#mo_puShade", "#8c7a5c", "#ffe3a0", t, d); PF.F("#mo_puBulb", "#6d6048", "#fff6c8", t, d);
    PF.O("#mo_puDark", 0.5, 0, t, d + 0.04);
    tl.to("#hero_pupils circle:nth-child(-n+2)", { attr: { r: 16 }, duration: Math.max(0.2, d * 3), ease: "power2.out" }, t + 0.05);
  }
  M.puroom = function (t, mode, t1, o) {
    o = o || {}; buildRoom();
    if (mode === "off") {
      lampOff(t); st.puDark = 1;
      tl.fromTo("#mo_puShade", { scale: 1, svgOrigin: "240 1000" }, { scale: 0.92, svgOrigin: "240 1000", duration: 0.08, yoyo: true, repeat: 1, immediateRender: false }, t);
      PF.punch(t + 0.05, 1.03);
      R.dirty("pulamp", function (tt, d) { if (st.puDark) lampOn(tt, d ? 0.2 : 0.01); st.puDark = 0; });
      return null;
    }
    if (mode === "flick") {                                       // lampa blikne o.n-krat (konci rozsvietena, bez undo)
      var n = o.n || 1, k;
      for (k = 0; k < n; k++) {
        var a = t + k * 0.3;
        PF.S("#mo_puGlow", { opacity: 0.1 }, a); PF.S("#mo_puDark", { opacity: 0.42 }, a); PF.S("#mo_puShade", { fill: "#8c7a5c" }, a);
        PF.S("#mo_puGlow", { opacity: 1 }, a + 0.15); PF.S("#mo_puDark", { opacity: 0 }, a + 0.15); PF.S("#mo_puShade", { fill: "#ffe3a0" }, a + 0.15);
      }
      return null;
    }
    if (mode === "on") {
      if (st.puDark) lampOn(t, 0.08);
      st.puDark = 0;
      R.dirty("pulamp", function () {});
      return null;
    }
    return null;
  };

  // ================= TELEFON V HAKU (snimok 0 = posledny snimok)
  var OX = 540, OY = 1330;                                       // stred oka na telefone (obrazovka)
  function buildOpen() {
    if (st.puop) return;
    st.puop = 1;
    pupInit("mo_puOEP", 30);
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_puO" style="position:absolute;left:150px;top:1168px;width:780px;height:324px;opacity:0;z-index:0">' +
      '<div id="mo_puOIn" style="position:absolute;left:0;top:0;width:780px;height:324px;border-radius:56px;background:#17191f;box-shadow:0 10px 0 rgba(20,14,30,.35)">' +
      '<svg viewBox="0 0 780 324" width="780" height="324" style="position:absolute;left:0;top:0;width:780px;height:324px;overflow:visible">' +
      '<rect x="44" y="22" width="692" height="280" rx="30" fill="' + SKIN + '"/>' +
      '<path d="M44 52 Q390 0 736 52 L736 22 L44 22 Z" fill="' + HAIR + '"/>' +
      '<path d="M180 92 Q390 40 600 92" fill="none" stroke="' + HAIR + '" stroke-width="18" stroke-linecap="round"/>' +
      eye("mo_puOE", 390, 182, 190, 52, 74, 30, 7) +
      '<circle cx="18" cy="162" r="9" fill="#3a3d46"/><rect x="752" y="122" width="10" height="80" rx="5" fill="#3a3d46"/>' +
      '<g id="mo_puORec"><circle cx="84" cy="56" r="11" fill="' + RED + '"/></g>' + txt(152, 66, "REC", 30, INK, "letter-spacing:2px") +
      '<g id="mo_puOTk" opacity="0"><circle cx="640" cy="230" r="44" fill="' + GRN + '" stroke="#fff" stroke-width="7"/><path d="M618 230 L635 248 L664 212" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '</svg></div>' +
      '<div id="mo_puOQ" style="position:absolute;left:640px;top:-92px;width:170px;height:170px;border-radius:50%;background:' + RED + ';border:8px solid #fbf5ea;box-sizing:border-box;' +
      'font-family:Pop;font-weight:600;font-size:118px;line-height:150px;text-align:center;color:#fbf5ea">?</div>' +
      '</div>');
  }
  function openPulse(t0, t1, per) {                               // zrenicka na telefone pulzuje (konci v 30)
    var n = Math.max(1, Math.floor((t1 - t0) / per));
    tl.fromTo("#mo_puOEP", { attr: { r: 30 } }, { attr: { r: 44 }, duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: 2 * n - 1, immediateRender: false }, t0);
  }
  M.puopen = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); buildOpen(); var Hh = hero(), TT = TOT();
    if (mode === "pulse") {
      tl.fromTo("#mo_puOIn", { scale: 1 }, { scale: 1.08, duration: 0.12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      Hh.look(0, 12, t, 0.15); Hh.look(0, 0, t + 0.55, 0.2);
      PF.punch(t + 0.05, 1.03);
      return null;
    }
    if (mode === "change") {
      tl.fromTo("#mo_puOEP", { attr: { r: 30 } }, { attr: { r: 14 }, duration: 0.14, ease: "power3.out", immediateRender: false }, t);
      tl.fromTo("#mo_puOEP", { attr: { r: 14 } }, { attr: { r: 30 }, duration: 0.35, ease: "back.out(2)", immediateRender: false }, t + 0.36);
      tl.fromTo("#mo_puOQ", { scale: 1, rotation: 0 }, { scale: 1.35, rotation: 12, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      tl.fromTo("#mo_puOIn", { scale: 1 }, { scale: 1.12, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t);
      PF.punch(t + 0.05, 1.035);
      return null;
    }
    if (mode === "home") {                                        // koniec: kamera spat na hrdinu
      R.camTo(t, 1.06, 528, 980, 0.35, "power2.inOut");
      return null;
    }
    if (mode === "back") {
      popIn("mo_puO", t, -6);
      PF.S("#mo_puOEP", { attr: { r: 30 } }, t);
      PF.S("#mo_puOTk", { opacity: 0 }, t);
      PF.S("#mo_puOQ", { opacity: 1 }, t);
      tl.fromTo("#mo_puOQ", { scale: 0.2 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 0.15);
      Hh.look(0, 12, t + 0.1, 0.15);
      R.dirty("puopen", function () {});
      return null;
    }
    if (mode === "squeeze") {                                     // zrenicka sa stiahne, fajka; pred koncom spat (= snimok 0)
      var e = Math.min(TT - 0.35, t + 1.6);
      tl.fromTo("#mo_puOEP", { attr: { r: 30 } }, { attr: { r: 15 }, duration: 0.18, ease: "power3.out", immediateRender: false }, t);
      PF.O("#mo_puOQ", 1, 0, t, 0.1);
      PF.S("#mo_puOTk", { opacity: 1 }, t + 0.2);
      tl.fromTo("#mo_puOTk", { scale: 0.2, svgOrigin: "640 230" }, { scale: 1, svgOrigin: "640 230", duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 0.2);
      PF.punch(t + 0.1, 1.03);
      tl.fromTo("#mo_puOEP", { attr: { r: 15 } }, { attr: { r: 30 }, duration: 0.3, ease: "power2.inOut", immediateRender: false }, e - 0.3);
      PF.O("#mo_puOTk", 1, 0, e - 0.3, 0.2);
      PF.O("#mo_puOQ", 0, 1, e - 0.3, 0.2);
      Hh.look(0, 0, e - 0.3, 0.2);
      return null;
    }
    // snimok 0: telefon aj "?" su na obraze, nadpis buchne, zrenicka pulzuje do konca haku
    var T1 = t1 || 2.4;
    PF.S("#mo_puO", { opacity: 1 }, 0);
    tl.fromTo("#mo_puOIn", { scale: 1.2, rotation: -4 }, { scale: 1, rotation: -1.5, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, 0);
    tl.fromTo("#hookIn", { scale: 1.25 }, { scale: 1, duration: 0.32, ease: "back.out(2.4)", immediateRender: false }, 0);
    tl.fromTo("#mo_puOQ", { scale: 1.5, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, 0.12);
    PF.punch(0.05, 1.03);
    openPulse(0.35, Math.min(T1 - 0.1, 0.35 + 0.7 * 1), 0.7);
    if (TT > 3) {                                                 // REC bodka blika cele video (perioda deli dlzku)
      var pr = PF.loopPeriod(1.0), nn = Math.max(1, Math.round(TT / pr));
      tl.fromTo("#mo_puORec", { opacity: 1 }, { opacity: 0.15, duration: pr / 2, ease: "steps(1)", yoyo: true, repeat: 2 * nn - 1, immediateRender: false }, 0);
    }
    R.dirty("puopen", function () {});
    return null;
  };

  // ================= SELFIE KAMERA (celoplosne)
  var EA = [300, 860], EB = [780, 860], ORG = "300 860";
  var VIEWS = { both: { s: 1, x: 0, y: 0 }, near: { s: 1.3, x: 72, y: 40 }, A: { s: 2.1, x: 240, y: 0 }, A2: { s: 2.55, x: 240, y: 10 }, A3: { s: 3.0, x: 240, y: 20 } };
  function view(t, name, dur) {
    var a = st.puZ || VIEWS.both, b = VIEWS[name];
    tl.fromTo("#mo_puZ", { scale: a.s, x: a.x, y: a.y, svgOrigin: ORG }, { scale: b.s, x: b.x, y: b.y, svgOrigin: ORG, duration: dur || 0.14, ease: "power3.out", immediateRender: false }, t);
    st.puZ = b; st.puV = name;
  }
  function buildCam() {
    if (st.puc) return;
    st.puc = 1;
    pupInit("mo_puEAP", 40); pupInit("mo_puEBP", 40);
    var dots = "", i;
    for (i = 0; i < 5; i++) dots += '<g id="mo_puD' + i + '"><circle cx="' + (340 + i * 100) + '" cy="1400" r="40" fill="#fbf5ea" stroke="' + INK + '" stroke-width="7"/>' +
      '<circle id="mo_puDF' + i + '" cx="' + (340 + i * 100) + '" cy="1400" r="40" fill="' + RED + '" opacity="0"/>' + txt(340 + i * 100, 1420, String(i + 1), 52, INK) + '</g>';
    var face =
      '<rect x="-1200" y="-1200" width="3480" height="4320" fill="' + SKIN + '"/>' +
      '<path d="M-1200 -1200 H2280 V360 Q1600 300 1080 330 Q540 240 0 330 Q-500 300 -1200 360 Z" fill="' + HAIR + '"/>' +
      '<path d="M120 330 l40 -70 l40 70 l40 -80 l40 80 l40 -70 l40 70 l40 -80 l40 80 l40 -70 l40 70 l40 -80 l40 80 l40 -70 l40 70 l40 -80 l40 80 l40 -70 l40 70 l40 -80 l40 80 l40 -70 l40 70 Z" fill="' + HAIR + '"/>' +
      '<path d="M150 660 Q300 580 450 650" fill="none" stroke="' + HAIR + '" stroke-width="34" stroke-linecap="round"/>' +
      '<path d="M630 650 Q780 580 930 660" fill="none" stroke="' + HAIR + '" stroke-width="34" stroke-linecap="round"/>' +
      '<path d="M540 800 Q520 1060 470 1180 Q540 1230 610 1180" fill="none" stroke="' + SKD + '" stroke-width="16" stroke-linecap="round"/>' +
      '<ellipse cx="170" cy="1130" rx="90" ry="50" fill="#f2a0a0" opacity="0.5"/><ellipse cx="910" cy="1130" rx="90" ry="50" fill="#f2a0a0" opacity="0.5"/>' +
      eye("mo_puEA", EA[0], EA[1], 200, 74, 100, 40, 9) + eye("mo_puEB", EB[0], EB[1], 200, 74, 100, 40, 9) +
      '<path d="M100 860 Q300 1010 500 860" fill="none" stroke="' + SKD + '" stroke-width="6" opacity="0.6"/><path d="M580 860 Q780 1010 980 860" fill="none" stroke="' + SKD + '" stroke-width="6" opacity="0.6"/>';
    var palm =
      '<g id="mo_puPalm" opacity="0"><g transform="translate(780 900)">' +
      '<rect x="-230" y="-200" width="460" height="560" rx="150" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="10"/>' +
      '<rect x="-214" y="-470" width="96" height="330" rx="48" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="10"/>' +
      '<rect x="-104" y="-540" width="100" height="400" rx="50" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="10"/>' +
      '<rect x="10" y="-520" width="100" height="380" rx="50" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="10"/>' +
      '<rect x="124" y="-440" width="92" height="320" rx="46" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="10"/>' +
      '<rect x="-330" y="-40" width="120" height="290" rx="60" transform="rotate(-35 -270 100)" fill="' + SKIN + '" stroke="' + SKD + '" stroke-width="10"/>' +
      '<path d="M-150 40 Q0 120 150 30 M-120 200 Q0 250 130 180" fill="none" stroke="' + SKD + '" stroke-width="9" stroke-linecap="round"/>' +
      '<rect x="-230" y="300" width="460" height="400" fill="' + SKIN + '"/></g></g>';
    UI().insertAdjacentHTML("beforeend",
      '<div id="mo_puC" style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0;z-index:1;overflow:hidden;background:#17191f">' +
      '<svg id="mo_puCS" viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">' +
      '<defs><linearGradient id="mo_puBm" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0" stop-opacity="0.95"/><stop offset="1" stop-color="#ffd34d" stop-opacity="0.55"/></linearGradient></defs>' +
      '<g id="mo_puZ">' + face +
      '<g id="mo_puRing" opacity="0"><circle cx="300" cy="860" r="72" fill="none" stroke="' + RED + '" stroke-width="7" stroke-dasharray="16 10"/></g>' +
      '<g id="mo_puArr" opacity="0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M300 762 V800 M288 788 L300 802 L312 788"/><path d="M300 958 V920 M288 932 L300 918 L312 932"/>' +
      '<path d="M202 860 H240 M228 848 L242 860 L228 872"/><path d="M398 860 H360 M372 848 L358 860 L372 872"/></g>' +
      '</g>' +
      palm +
      // svetlo do oka B + obluk B -> A
      '<g id="mo_puBeam" opacity="0"><path d="M1180 120 L1180 330 L840 900 L720 820 Z" fill="url(#mo_puBm)"/>' +
      '<path d="M1080 230 L860 760 M1130 300 L900 800" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.8"/></g>' +
      '<path id="mo_puLink" d="M780 760 Q540 420 300 760" fill="none" stroke="' + YEL + '" stroke-width="22" stroke-linecap="round" stroke-dasharray="40 26" opacity="0"/>' +
      '<g id="mo_puLinkH" opacity="0"><path d="M300 760 l-34 -64 l72 6 Z" fill="' + YEL + '"/></g>' +
      '<g id="mo_puQs" opacity="0">' + txt(250, 640, "?", 150, "#fbf5ea", "stroke:" + INK + ";stroke-width:8px;paint-order:stroke") +
      txt(840, 620, "?", 170, "#fbf5ea", "stroke:" + INK + ";stroke-width:8px;paint-order:stroke") + txt(860, 1150, "?", 130, "#fbf5ea", "stroke:" + INK + ";stroke-width:8px;paint-order:stroke") + '</g>' +
      '<g id="mo_puDots" opacity="0">' + dots + '</g>' +
      // telefonne UI hore
      '<rect x="0" y="0" width="1080" height="130" fill="#17191f" opacity="0.88"/><rect x="430" y="34" width="220" height="56" rx="28" fill="#000"/>' +
      '<g id="mo_puRec"><circle cx="80" cy="66" r="16" fill="' + RED + '"/></g>' + txt(170, 80, "REC", 40, "#fff", "letter-spacing:3px") + txt(900, 80, "SELFIE", 40, "#fff", "letter-spacing:3px") +
      '<rect x="0" y="0" width="1080" height="1920" fill="none" stroke="#17191f" stroke-width="40"/>' +
      '</svg></div>');
  }
  function tag(t, text, x, y, hold, t1, col) {                   // papierovy stitok (HTML) v celoplosnom zabere
    var id = H.uid("mo_puK"), te = Math.min((t1 || t + 2) - 0.1, t + (hold || 9));
    document.getElementById("mo_puC").insertAdjacentHTML("beforeend",
      '<div id="' + id + '" style="position:absolute;left:0;right:0;top:' + y + 'px;display:flex;justify-content:center;opacity:0">' +
      '<div class="mo-paper" id="' + id + 'In" style="padding:18px 44px;font-size:84px;line-height:1;white-space:nowrap;color:' + (col || INK) + '">' + text + '</div></div>');
    PF.S("#" + id, { opacity: 1 }, t);
    tl.fromTo("#" + id + "In", { scale: 0.3, rotation: -12 }, { scale: 1, rotation: -3, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
    PF.O("#" + id, 1, 0, te - 0.1, 0.1);
    return id;
  }
  M.pucam = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); buildOpen(); buildCam();
    var e = (t1 || t + 2) - 0.12;
    if (mode === "look") { view(t, "near", 0.14); PF.punch(t + 0.05, 1.02); return null; }
    if (mode === "one") {
      view(t, "A", 0.2);
      PF.punch(t + 0.2, 1.03);
      pup("mo_puEAP", t + 0.25, 46, 0.25, "sine.inOut"); pup("mo_puEAP", t + 0.55, 40, 0.3, "sine.inOut");
      return null;
    }
    if (mode === "ring") {                                        // kruh okolo zrenicky (v tvari, ide so zaberom); o.view = strih
      if (o.view) { view(t, o.view, 0.14); PF.punch(t + 0.05, 1.02); }
      PF.S("#mo_puRing", { opacity: 1 }, t);
      tl.fromTo("#mo_puRing", { scale: 0.2, rotation: -90, svgOrigin: "300 860" }, { scale: 1, rotation: 0, svgOrigin: "300 860", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t);
      var re = Math.min(e, t + (o.hold || 1.2));
      tl.fromTo("#mo_puRing", { rotation: 0, svgOrigin: "300 860" }, { rotation: 60, svgOrigin: "300 860", duration: Math.max(0.3, re - t - 0.3), ease: "none", immediateRender: false }, t + 0.3);
      PF.O("#mo_puRing", 1, 0, re, 0.1);
      return null;
    }
    if (mode === "tag") { if (o.view) view(t, o.view, 0.14); tag(t, o.text || "PUPIL", 0, o.y || 1150, o.hold || 1.6, t1, o.col); PF.punch(t + 0.1, 1.02); return null; }
    if (mode === "cut") { view(t, o.view || "A2", 0.14); PF.punch(t + 0.05, 1.02); return null; }
    if (mode === "move") {                                        // druhy hak: zrenicka sa rozkmita, otazniky
      view(t, "A3", 0.14);
      pup("mo_puEAP", t, 58, 0.16); pup("mo_puEAP", t + 0.18, 30, 0.16); pup("mo_puEAP", t + 0.36, 52, 0.16); pup("mo_puEAP", t + 0.54, 40, 0.2);
      PF.S("#mo_puQs", { opacity: 1 }, t + 0.1);
      tl.fromTo("#mo_puQs", { scale: 0.3, svgOrigin: "540 860" }, { scale: 1, svgOrigin: "540 860", duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 0.1);
      PF.O("#mo_puQs", 1, 0, e, 0.1);
      PF.punch(t + 0.1, 1.04); shake(t + 0.1, 0.25, 7);
      return null;
    }
    if (mode === "both") { view(t, "both", 0.16); PF.punch(t + 0.05, 1.02); return null; }
    if (mode === "palm") {                                        // dlan zakryje oko B, oko A sa pomaly roztvori
      PF.S("#mo_puPalm", { opacity: 1 }, t);
      tl.fromTo("#mo_puPalm", { x: 640, y: 260, rotation: 14, svgOrigin: "780 900" }, { x: 0, y: 0, rotation: 0, svgOrigin: "780 900", duration: 0.3, ease: "power3.out", immediateRender: false }, t);
      PF.punch(t + 0.3, 1.03); shake(t + 0.3, 0.2, 6);
      pup("mo_puEBP", t + 0.4, 56, 0);
      st.puPalmT = t;
      return null;
    }
    if (mode === "dots") {                                        // odpocet 1..5 do konca vety, oko A sa medzitym pomaly roztvori
      PF.S("#mo_puDots", { opacity: 1 }, t);
      tl.fromTo("#mo_puDots", { y: 140 }, { y: 0, duration: 0.25, ease: "power3.out", immediateRender: false }, t);
      var step = Math.max(0.22, (e - t - 0.15) / 5), i;
      for (i = 0; i < 5; i++) {
        PF.S("#mo_puDF" + i, { opacity: 1 }, t + 0.15 + i * step);
        tl.fromTo("#mo_puD" + i, { scale: 1.4, svgOrigin: (340 + i * 100) + " 1400" }, { scale: 1, svgOrigin: (340 + i * 100) + " 1400", duration: 0.2, ease: "back.out(2)", immediateRender: false }, t + 0.15 + i * step);
      }
      pup("mo_puEAP", t, 48, Math.max(0.6, e - t), "sine.inOut");
      return null;
    }
    if (mode === "uncover") {
      tl.fromTo("#mo_puPalm", { x: 0, y: 0, rotation: 0, svgOrigin: "780 900" }, { x: 700, y: 300, rotation: 18, svgOrigin: "780 900", duration: 0.3, ease: "power2.in", immediateRender: false }, t);
      PF.S("#mo_puPalm", { opacity: 0 }, t + 0.32);
      PF.O("#mo_puDots", 1, 0, t, 0.15);
      return null;
    }
    if (mode === "watch") {
      view(t, "A", 0.2); PF.punch(t + 0.2, 1.03);
      PF.S("#mo_puRing", { opacity: 1 }, t + 0.21);
      tl.fromTo("#mo_puRing", { scale: 1.4, rotation: 0, svgOrigin: "300 860" }, { scale: 1, rotation: 20, svgOrigin: "300 860", duration: 0.3, ease: "power2.out", immediateRender: false }, t + 0.21);
      return null;
    }
    if (mode === "close") {
      view(t, "A2", 0.3);
      PF.O("#mo_puRing", 1, 0, e, 0.1);
      return null;
    }
    if (mode === "shrink") {
      pup("mo_puEAP", t, 34, 0.3, "power3.out");
      PF.S("#mo_puArr", { opacity: 1 }, t);
      tl.fromTo("#mo_puArr", { scale: 1.35, svgOrigin: "300 860" }, { scale: 1, svgOrigin: "300 860", duration: 0.25, ease: "power2.out", immediateRender: false }, t);
      PF.O("#mo_puArr", 1, 0, Math.min(e, t + 1.0), 0.1);
      tag(t + 0.2, "SMALLER?", 0, 1240, 1.2, t1, RED);
      PF.punch(t + 0.1, 1.03);
      return null;
    }
    if (mode === "light") {                                       // strih na obe oci, svetlo do oka B
      view(t, "both", 0.16);
      PF.S("#mo_puBeam", { opacity: 1 }, t + 0.1);
      tl.fromTo("#mo_puBeam", { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, t + 0.1);
      pup("mo_puEBP", t + 0.3, 34, 0.3, "power3.out");
      PF.punch(t + 0.2, 1.03);
      return null;
    }
    if (mode === "link") {                                        // obluk B -> A, obe zrenicky sa stiahnu, BOTH!
      PF.S("#mo_puLink", { opacity: 1 }, t);
      PF.draw("mo_puLink", t, 0.3, "power2.out");
      tl.set("#mo_puLink", { attr: { "stroke-dasharray": "40 26" } }, t + 0.32);
      PF.S("#mo_puLinkH", { opacity: 1 }, t + 0.28);
      pup("mo_puEAP", t + 0.32, 26, 0.25, "power3.out"); pup("mo_puEBP", t + 0.32, 26, 0.25, "power3.out");
      tag(t + 0.3, "BOTH!", 0, 400, 9, t1, "#1f7a43");
      PF.punch(t + 0.35, 1.035); shake(t + 0.35, 0.2, 6);
      return null;
    }
    if (mode === "off") {                                         // zatvorenie zaberu, kamera "side" (hrdina vlavo, karty vpravo)
      tl.fromTo("#mo_puC", { clipPath: "circle(1300px at 540px 900px)" }, { clipPath: "circle(0px at 540px 900px)", duration: 0.34, ease: "power2.in", immediateRender: false }, t);
      PF.S("#mo_puC", { opacity: 0, clipPath: "none" }, t + 0.36);
      R.dirty("pucam", function () {});
      R.camSet("body", t); PF.CAM(SIDE[0], SIDE[1], SIDE[2], t, 0);
      return null;
    }
    // otvorenie z telefonu: celoplosna kamera, obe oci
    PF.S("#mo_puC", { opacity: 1 }, t);
    tl.fromTo("#mo_puC", { clipPath: "circle(0px at " + OX + "px " + OY + "px)" }, { clipPath: "circle(2300px at " + OX + "px " + OY + "px)", duration: 0.36, ease: "power1.in", immediateRender: false }, t);
    PF.S("#mo_puC", { clipPath: "none" }, t + 0.38);
    PF.S("#mo_puO", { opacity: 0 }, t + 0.38);
    view(t, "both", 0);
    if (PF.VO.total > 0) {
      var pr = PF.loopPeriod(1.0), nn = Math.max(1, Math.round((e - t) / pr));
      tl.fromTo("#mo_puRec", { opacity: 1 }, { opacity: 0.15, duration: pr / 2, ease: "steps(1)", yoyo: true, repeat: 2 * nn - 1, immediateRender: false }, t);
    }
    R.dirty("pucam", function (tt, d) { PF.O("#mo_puC", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= KARTA PUPIL SIZE (vpravo)
  var KX = 560, KY = 420, KW = 480, KH = 600, PXM = 40, RX0 = 80;   // pravitko: 0 mm na x=80, 40 px na mm
  function pr_mm(mm) { return mm * 6.6; }                       // polomer zrenicky v karte pre dany priemer v mm
  function buildRuler() {
    if (st.pur) return;
    st.pur = 1;
    pupInit("mo_puREP", pr_mm(3));
    var ticks = "", i;
    for (i = 0; i <= 8; i++) ticks += '<path d="M' + (RX0 + i * PXM) + ' 400 V' + (i % 2 ? 424 : 440) + '" stroke="' + INK + '" stroke-width="' + (i % 2 ? 4 : 6) + '"/>' + (i % 2 ? '' : txt(RX0 + i * PXM, 482, String(i), 34, INK));
    UI().insertAdjacentHTML("beforeend", card("mo_puR", KX, KY, KW, KH, 2,
      '<span class="mo-lbl" style="position:absolute;left:0;right:0;top:22px">PUPIL SIZE</span>' +
      '<svg viewBox="0 0 480 600" width="480" height="600" style="position:absolute;left:0;top:0;width:480px;height:600px;overflow:visible">' +
      '<rect x="40" y="90" width="400" height="250" rx="24" fill="' + SKIN + '"/>' +
      eye("mo_puRE", 240, 215, 170, 50, 78, pr_mm(3), 7) +
      '<g id="mo_puRSun"><circle cx="420" cy="96" r="34" fill="#f6c343" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M420 46 V36 M420 146 V156 M370 96 H360 M470 96 H480 M385 61 l-8 -8 M455 131 l8 8 M455 61 l8 -8 M385 131 l-8 8" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/></g>' +
      '<g id="mo_puRMoon" opacity="0"><circle cx="420" cy="96" r="40" fill="#2c3a6e" stroke="' + INK + '" stroke-width="5"/><path d="M432 70 a28 28 0 1 0 8 50 a22 22 0 1 1 -8 -50 Z" fill="#fff3c4"/></g>' +
      '<g id="mo_puRBolt" opacity="0"><path d="M440 40 L372 150 L414 150 L384 240 L470 118 L426 118 L456 40 Z" fill="' + YEL + '" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/></g>' +
      '<g id="mo_puROut" opacity="0">' +
      '<path d="M240 136 V92 M222 108 L240 90 L258 108" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M240 294 V338 M222 322 L240 340 L258 322" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M156 215 H112 M128 197 L110 215 L128 233" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M324 215 H368 M352 197 L370 215 L352 233" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<rect id="mo_puRBand" x="' + (RX0 + 2 * PXM) + '" y="376" width="' + (2 * PXM) + '" height="48" rx="10" fill="' + GRN + '" opacity="0"/>' +
      '<path d="M' + RX0 + ' 400 H' + (RX0 + 8 * PXM) + '" stroke="' + INK + '" stroke-width="6"/>' + ticks +
      txt(RX0 + 8 * PXM + 40, 412, "mm", 28, INK) +
      '</svg>' +
      '<div id="mo_puRT1" style="position:absolute;left:0;right:0;top:516px;font-size:66px;line-height:1;color:' + GRN + ';white-space:nowrap;opacity:0">2–4 MM</div>' +
      '<div id="mo_puRT2" style="position:absolute;left:0;right:0;top:516px;font-size:66px;line-height:1;color:#2c3a6e;white-space:nowrap;opacity:0">UP TO 8 MM</div>' +
      '<div id="mo_puRT3" style="position:absolute;left:0;right:0;top:520px;font-size:56px;line-height:1;color:' + RED + ';white-space:nowrap;opacity:0">ADRENALINE</div>'));
  }
  function band(t, a, b, dur) {
    tl.to("#mo_puRBand", { attr: { x: RX0 + a * PXM, width: (b - a) * PXM }, duration: dur || 0.4, ease: "power2.inOut" }, t);
  }
  M.puruler = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); buildRuler(); var Hh = hero();
    if (mode === "band") {
      PF.S("#mo_puRBand", { opacity: 1 }, t);
      tl.fromTo("#mo_puRBand", { scaleX: 0, svgOrigin: (RX0 + 3 * PXM) + " 400" }, { scaleX: 1, svgOrigin: (RX0 + 3 * PXM) + " 400", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t);
      PF.S("#mo_puRT1", { opacity: 1 }, t + 0.25);
      tl.fromTo("#mo_puRT1", { scale: 0.3 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 0.25);
      pup("mo_puREP", t + 0.1, pr_mm(2), 0.25); pup("mo_puREP", t + 0.4, pr_mm(4), 0.3); pup("mo_puREP", t + 0.75, pr_mm(3), 0.3);
      PF.punch(t + 0.3, 1.02);
      return null;
    }
    if (mode === "moon") {
      PF.O("#mo_puRSun", 1, 0, t, 0.1);
      PF.S("#mo_puRMoon", { opacity: 1 }, t);
      tl.fromTo("#mo_puRMoon", { scale: 0.2, rotation: -40, svgOrigin: "420 96" }, { scale: 1, rotation: 0, svgOrigin: "420 96", duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
      PF.O("#mo_puRT1", 1, 0, t, 0.12);
      pup("mo_puREP", t + 0.1, pr_mm(4.5), 0.4);
      band(t + 0.1, 4, 5, 0.3);
      return null;
    }
    if (mode === "eight") {
      pup("mo_puREP", t, pr_mm(8), 0.7, "power2.out");
      band(t, 4, 8, 0.7);
      PF.S("#mo_puRT2", { opacity: 1 }, t + 0.45);
      tl.fromTo("#mo_puRT2", { scale: 0.3 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 0.45);
      PF.punch(t + 0.6, 1.03);
      return null;
    }
    if (mode === "reset") {                                       // svetlo zas svieti: slnko, zrenicka spat
      PF.O("#mo_puRMoon", 1, 0, t, 0.1); PF.O("#mo_puRSun", 0, 1, t, 0.1);
      PF.O("#mo_puRBand", 1, 0, t, 0.12); PF.O("#mo_puRT2", 1, 0, t, 0.12);
      pup("mo_puREP", t + 0.05, pr_mm(3), 0.3);
      return null;
    }
    if (mode === "bolt") {                                        // adrenalin: blesk, hrdina sa zlakne
      PF.S("#mo_puRBolt", { opacity: 1 }, t);
      tl.fromTo("#mo_puRBolt", { scale: 2.6, rotation: 25, svgOrigin: "420 140" }, { scale: 1, rotation: 0, svgOrigin: "420 140", duration: 0.22, ease: "power3.in", immediateRender: false }, t);
      PF.O("#mo_puRSun", 1, 0, t + 0.2, 0.05);
      PF.S("#mo_puRT3", { opacity: 1 }, t + 0.2);
      tl.fromTo("#mo_puRT3", { scale: 2 }, { scale: 1, duration: 0.22, ease: "power3.in", immediateRender: false }, t + 0.2);
      PF.punch(t + 0.22, 1.04); shake(t + 0.22, 0.3, 10);
      R.setFace(t + 0.22, "shocked", 0.1); Hh.sweat(t + 0.3, t + 1.3);
      PF.XY(Hh.p + "up", { ty: -18 }, t + 0.22, 0.1, "power2.out", 1);
      R.dirty("puface", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); });
      return null;
    }
    if (mode === "widen") {
      pup("mo_puREP", t, pr_mm(6), 0.35, "back.out(1.6)");
      PF.S("#mo_puROut", { opacity: 1 }, t + 0.1);
      tl.fromTo("#mo_puROut", { scale: 0.6, svgOrigin: "240 215" }, { scale: 1, svgOrigin: "240 215", duration: 0.3, ease: "back.out(2)", immediateRender: false }, t + 0.1);
      tl.to("#hero_pupils circle:nth-child(-n+2)", { attr: { r: 21 }, duration: 0.3, ease: "power2.out" }, t);
      R.dirty("puhero", function (tt, d) { tl.to("#hero_pupils circle:nth-child(-n+2)", { attr: { r: 16 }, duration: d ? 0.2 : 0.01 }, tt); });
      PF.punch(t + 0.2, 1.025);
      return null;
    }
    popIn("mo_puR", t, 5);
    Hh.look(10, 0, t + 0.1, 0.2);
    R.dirty("puruler", function (tt, d) { PF.O("#mo_puR", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };

  // ================= KARTA EYE DOCTOR (vpravo)
  function buildDoc() {
    if (st.pud) return;
    st.pud = 1;
    pupInit("mo_puDAP", 26); pupInit("mo_puDBP", 26);
    UI().insertAdjacentHTML("beforeend", card("mo_puX", KX, KY, KW, KH, 2,
      '<span id="mo_puXL" class="mo-lbl" style="position:absolute;left:0;right:0;top:22px">EYE DOCTOR</span>' +
      '<svg viewBox="0 0 480 600" width="480" height="600" style="position:absolute;left:0;top:0;width:480px;height:600px;overflow:visible">' +
      '<rect x="30" y="86" width="420" height="190" rx="24" fill="' + SKIN + '"/>' +
      eye("mo_puDA", 135, 182, 88, 30, 48, 26, 5) + eye("mo_puDB", 345, 182, 88, 30, 48, 26, 5) +
      // lekar vlavo dole: hlava, celove zrkadlo, plast, ruka s baterkou
      '<path d="M30 600 Q30 450 150 440 Q270 450 270 600 Z" fill="#fbfbfb" stroke="' + INK + '" stroke-width="6"/>' +
      '<path d="M150 440 L120 600 M150 440 L180 600" stroke="#c9d6e0" stroke-width="6"/>' +
      '<circle cx="150" cy="380" r="62" fill="#c68b5e" stroke="' + INK + '" stroke-width="6"/>' +
      '<path d="M92 360 Q150 300 208 360" fill="none" stroke="#2b2320" stroke-width="16"/><circle cx="150" cy="322" r="24" fill="#d8e4ee" stroke="' + INK + '" stroke-width="5"/>' +
      '<circle cx="130" cy="384" r="7" fill="' + INK + '"/><circle cx="170" cy="384" r="7" fill="' + INK + '"/><path d="M135 410 Q150 420 165 410" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<g id="mo_puXPen"><rect x="250" y="430" width="92" height="22" rx="10" transform="rotate(-38 250 441)" fill="#3a3f4a"/><circle cx="252" cy="452" r="26" fill="#c68b5e" stroke="' + INK + '" stroke-width="5"/></g>' +
      '<g id="mo_puXBeam" opacity="0"><path d="M318 384 L300 236 L392 236 Z" fill="' + YEL + '" opacity="0.75"/></g>' +
      '<g id="mo_puXOk" opacity="0"><circle cx="390" cy="480" r="62" fill="' + GRN + '" stroke="#fff" stroke-width="8"/><path d="M358 480 L382 506 L424 454" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '</svg>' +
      '<div id="mo_puXT" style="position:absolute;left:0;right:0;top:18px;font-size:50px;line-height:1;color:' + GRN + ';white-space:nowrap;opacity:0">BOTH SHRINK</div>'));
  }
  M.pudoc = function (t, mode, t1, o) {
    o = o || {}; buildRoom(); buildDoc(); var Hh = hero();
    if (mode === "beam") {
      PF.S("#mo_puXBeam", { opacity: 1 }, t);
      tl.fromTo("#mo_puXBeam", { scaleY: 0, svgOrigin: "318 384" }, { scaleY: 1, svgOrigin: "318 384", duration: 0.2, ease: "power2.out", immediateRender: false }, t);
      tl.fromTo("#mo_puXPen", { rotation: 0, svgOrigin: "252 452" }, { rotation: -8, svgOrigin: "252 452", duration: 0.2, ease: "power2.out", immediateRender: false }, t);
      PF.punch(t + 0.1, 1.02);
      return null;
    }
    if (mode === "both") {
      pup("mo_puDAP", t, 13, 0.25, "power3.out"); pup("mo_puDBP", t, 13, 0.25, "power3.out");
      PF.S("#mo_puXL", { opacity: 0 }, t + 0.2); PF.S("#mo_puXT", { opacity: 1 }, t + 0.2);
      tl.fromTo("#mo_puXT", { scale: 0.3 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t + 0.2);
      PF.punch(t + 0.2, 1.03);
      return null;
    }
    if (mode === "ok") {
      PF.S("#mo_puXOk", { opacity: 1 }, t);
      tl.fromTo("#mo_puXOk", { scale: 0.2, svgOrigin: "390 480" }, { scale: 1, svgOrigin: "390 480", duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, t);
      R.setFace(t + 0.1, "happy", 0.15);
      R.dirty("puface", function (tt, d) { R.setFace(tt, C().face0, d ? 0.2 : 0); });
      PF.punch(t + 0.2, 1.03);
      return null;
    }
    popIn("mo_puX", t, -5);
    Hh.look(10, 0, t + 0.1, 0.2);
    R.dirty("pudoc", function (tt, d) { PF.O("#mo_puX", 1, 0, tt, d ? 0.2 : 0.01); });
    return null;
  };
})();
