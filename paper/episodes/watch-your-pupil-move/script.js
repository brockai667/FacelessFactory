// AUTO z compose.py: Watch Your Own Eye Change  (env room, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envRoom({ calLabel: "DAY", scene: "couch" });
document.getElementById("rm_gauges").style.display = "none";
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "pajamas", "hairStyle": "spiky", "hair": "#3a2a20", "suit": "#e06a55", "suitDark": "#b84c3a", "patch": "#f6c343", "pants": "#e06a55", "pantsDark": "#b84c3a", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#f1c9a5", "skinDark": "#dca87f", "blush": "#f2a0a0"});
R.init({"face0": "smile", "arms0": [18, -18], "look0": [0, 0], "level0": 60, "accent": "#2a74b3", hero: hero, env: env });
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
R.camSet("wide", 0); PF.CAM(1.05, 560, 920, 0, T.b1 - 0.05, "sine.inOut"); R.camHold(T.b1 - 0.05);
R.setFace(0, "smile", 0); hero.look(0, 0, 0, 0);

PF.M.puroom((s0("hook") + 0.0), null, T.b1, {});
PF.M.puopen((s0("hook") + 0.0), null, T.b1, {});
PF.M.puopen(at("hook", "watch"), "pulse", T.b1, {});
PF.M.puroom(at("hook", "watch"), "flick", T.b1, {});
PF.M.puopen(at("hook", "change"), "change", T.b1, {});
PF.M.puroom(at("hook", "size"), "flick", T.b1, {"n": 2});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : Open your selfie camera and look close at one eye.
F("body", T.b1 + 0.1);
F(PF.M.pucam(at("b1", "selfie"), null, s0("b2"), {}), at("b1", "selfie"));
F(PF.M.pucam(at("b1", "look"), "look", s0("b2"), {}), at("b1", "look"));
F(PF.M.pucam(at("b1", "one"), "one", s0("b2"), {}), at("b1", "one"));

// ===== : See the black circle? That's your pupil, and you're about to make it move.
F("body", T.b2 + 0.1);
F(PF.M.pucam(at("b2", "black"), "ring", s0("b3"), {"view": "A2", "hold": 1.8}), at("b2", "black"));
F(PF.M.pucam(at("b2", "thats"), "tag", s0("b3"), {"text": "PUPIL", "view": "A", "hold": 1.0}), at("b2", "thats"));
F(PF.M.pucam(at("b2", "and"), "cut", s0("b3"), {"view": "A2"}), at("b2", "and"));
F(PF.M.pucam(at("b2", "move"), "move", s0("b3"), {}), at("b2", "move"));

// ===== : Cover your other eye with your palm, and count to five.
F("body", T.b3 + 0.1);
F(PF.M.pucam(at("b3", "cover"), "both", s0("b4"), {}), at("b3", "cover"));
F(PF.M.pucam(at("b3", "palm"), "palm", s0("b4"), {}), at("b3", "palm"));
F(PF.M.pucam(at("b3", "count"), "dots", s0("b4"), {}), at("b3", "count"));

// ===== : Uncover it, and watch the first eye closely.
F("body", T.b4 + 0.1);
F(PF.M.pucam(at("b4", "uncover"), "uncover", s0("b5"), {}), at("b4", "uncover"));
F(PF.M.pucam(at("b4", "watch"), "watch", s0("b5"), {}), at("b4", "watch"));
F(PF.M.pucam(at("b4", "closely"), "close", s0("b5"), {}), at("b4", "closely"));

// ===== : Did it shrink a little? Light hit the other eye, but both pupils reacted.
F("body", T.b5 + 0.1);
F(PF.M.pucam(at("b5", "shrink"), "shrink", s0("b6"), {}), at("b5", "shrink"));
F(PF.M.pucam(at("b5", "light"), "light", s0("b6"), {}), at("b5", "light"));
F(PF.M.pucam(at("b5", "both"), "link", s0("b6"), {}), at("b5", "both"));

// ===== : In bright light, it's about two to four millimeters wide.
F("body", T.b6 + 0.1);
F(PF.M.pucam((s0("b6") + 0.0), "off", s0("b7"), {}), (s0("b6") + 0.0));
F(PF.M.puruler(at("b6", "bright"), null, s0("b7"), {}), at("b6", "bright"));
F(PF.M.puruler(at("b6", "two"), "band", s0("b7"), {}), at("b6", "two"));

// ===== : In dim light, it can open up to eight.
F("body", T.b7 + 0.1);
F(PF.M.puroom(at("b7", "dim"), "off", s0("b8"), {}), at("b7", "dim"));
F(PF.M.puruler(at("b7", "light"), "moon", s0("b8"), {}), at("b7", "light"));
F(PF.M.puruler(at("b7", "open"), "eight", s0("b8"), {}), at("b7", "open"));

// ===== : Stress and adrenaline can widen it too.
F("body", T.b8 + 0.1);
F(PF.M.puroom(at("b8", "stress"), "on", s0("b9"), {}), at("b8", "stress"));
F(PF.M.puruler(at("b8", "stress"), "reset", s0("b9"), {}), at("b8", "stress"));
F(PF.M.puruler(at("b8", "adrenaline"), "bolt", s0("b9"), {}), at("b8", "adrenaline"));
F(PF.M.puruler(at("b8", "widen"), "widen", s0("b9"), {}), at("b8", "widen"));

// ===== : Eye doctors shine a light in your eyes to check that both pupils shrink.
F("body", T.b9 + 0.1);
F(PF.M.clear((s0("b9") + 0.0), "puruler,puface", s0("end"), {}), (s0("b9") + 0.0));
F(PF.M.pudoc(at("b9", "doctors"), null, s0("end"), {}), at("b9", "doctors"));
F(PF.M.pudoc(at("b9", "shine"), "beam", s0("end"), {}), at("b9", "shine"));
F(PF.M.pudoc(at("b9", "both"), "both", s0("end"), {}), at("b9", "both"));
F(PF.M.pudoc(at("b9", "shrink"), "ok", s0("end"), {}), at("b9", "shrink"));
hero.blink(T.b9 + 1.2); if (s0("end") - T.b9 > 3.2) hero.blink(T.b9 + 2.9);

// ===== KONIEC: Did yours move? Comment yes or no. You just watched your own eye change size.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "did"), "pudoc,puface,pulamp,puhero,face,look", T.tot, {}), at("end", "did"));
F(PF.M.puopen(at("end", "did"), "home", T.tot, {}), at("end", "did"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|YES OR NO", T.tot, {"y": 300, "hold": 1.7, "size": 84}), at("end", "comment"));
F(PF.M.puopen(at("end", "watched"), "back", T.tot, {}), at("end", "watched"));
F(PF.M.puopen(at("end", "change"), "squeeze", T.tot, {}), at("end", "change"));
hero.blink(T.end + 1.2); if (T.tot - T.end > 3.2) hero.blink(T.end + 2.9);

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
env.metric("–", tc + 0.15);
