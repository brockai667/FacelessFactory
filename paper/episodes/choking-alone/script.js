// AUTO z compose.py: Choking With Nobody Around  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "road" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "hoodie", "hairStyle": "curly", "hair": "#b5532a", "suit": "#c8323a", "suitDark": "#9e2229", "patch": "#f6c343", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#f1c9a5", "skinDark": "#dca87f", "blush": "#f2a0a0"});
R.init({"face0": "worried", "arms0": [18, -18], "look0": [0, 0], "level0": 60, "accent": "#2a74b3", hero: hero, env: env });
PF.fx.dust(20, 314);
hero.shadow(true, 0);
var P = {};
var T = {};
T.tot = TT; T.b1 = s0("b1"); T.end = s0("end");
T.b1 = s0("b1");
T.b2 = s0("b2");
T.b3 = s0("b3");
T.b4 = s0("b4");
T.b5 = s0("b5");
T.b6 = s0("b6");
T.b7 = s0("b7");
T.b8 = s0("b8");
T.b9 = s0("b9");

// ===== HOOK (prvy snimok = posledny)
PF.M.handheld();
R.camSet("wide", 0); R.camHold(0.3);
PF.tl.fromTo("#hookIn", { scale: 1.55 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, 0);
R.setFace(0, "worried", 0); hero.look(0, 0, 0, 0);

PF.M.chkroom((s0("hook") + 0.0), null, T.b1, {});
PF.M.chkroom(at("hook", "choking"), "gag", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : First, call nine one one right away, if you can.
F("body", T.b1 + 0.1);
F(PF.M.chkroom(at("b1", "call"), "phone", s0("b2"), {}), at("b1", "call"));

// ===== : Now find the spot with me: make a fist.
F("body", T.b2 + 0.1);
F(PF.M.chkspot(at("b2", "now"), null, s0("b3"), {}), at("b2", "now"));
F(PF.M.chkspot(at("b2", "spot"), "hand", s0("b3"), {}), at("b2", "spot"));
F(PF.M.chkspot(at("b2", "fist"), "fist", s0("b3"), {}), at("b2", "fist"));

// ===== : Rest it just above your belly button, below your ribs.
F("body", T.b3 + 0.1);
F(PF.M.chkspot(at("b3", "rest"), "rest", s0("b4"), {}), at("b3", "rest"));
F(PF.M.chkspot(at("b3", "ribs"), "ribs", s0("b4"), {}), at("b3", "ribs"));

// ===== : Only find it for now, don't push.
F("body", T.b4 + 0.1);
F(PF.M.chkspot(at("b4", "push"), "nopush", s0("b5"), {}), at("b4", "push"));

// ===== : Grab that fist with your other hand.
F("body", T.b5 + 0.1);
F(PF.M.chkspot(at("b5", "grab"), "wrap", s0("b6"), {}), at("b5", "grab"));

// ===== : Then bend over the back of a chair, or the counter.
F("body", T.b6 + 0.1);
F(PF.M.chkcut(at("b6", "then"), null, s0("b7"), {}), at("b6", "then"));
F(PF.M.chkcut(at("b6", "bend"), "bend", s0("b7"), {}), at("b6", "bend"));

// ===== : Thrust your upper belly into the edge, inward and upward, fast.
F("body", T.b7 + 0.1);
F(PF.M.chkcut(at("b7", "thrust"), "thrust", s0("b8"), {}), at("b7", "thrust"));

// ===== : Repeat until it comes out.
F("body", T.b8 + 0.1);
F(PF.M.chkcut(at("b8", "repeat"), "repeat", s0("b9"), {}), at("b8", "repeat"));
F(PF.M.chkcut(at("b8", "comes"), "out", s0("b9"), {}), at("b8", "comes"));

// ===== : Once it's out, still get checked by a doctor.
F("body", T.b9 + 0.1);
F(PF.M.clear(at("b9", "once"), "chkcut", s0("end"), {}), at("b9", "once"));
F(PF.M.chkroom(at("b9", "checked"), "doc", s0("end"), {}), at("b9", "checked"));

// ===== KONIEC: So if you choke alone this Christmas, you already know the exact spot.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "so"), "chkdoc,chkcut,chkspot,chkph,chkgag,face", T.tot, {}), at("end", "so"));
F(PF.M.chkroom(at("end", "know"), "edot", T.tot, {}), at("end", "know"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
