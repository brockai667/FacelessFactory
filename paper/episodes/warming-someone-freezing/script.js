// AUTO z compose.py: Warming Someone Who's Freezing  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "road" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "hoodie", "hairStyle": "short", "hair": "#cfcac4", "suit": "#8c3a4b", "suitDark": "#6b2a38", "patch": "#f6c343", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#e3ae82", "skinDark": "#c68b5e", "blush": "#e98f86", "glasses": true});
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
T.b10 = s0("b10");

// ===== HOOK (prvy snimok = posledny)
PF.M.handheld();
R.camSet("wide", 0); PF.CAM(1.05, 560, 920, 0, T.b1 - 0.05, "sine.inOut"); R.camHold(T.b1 - 0.05);
R.setFace(0, "worried", 0); hero.look(0, 0, 0, 0);

PF.M.wmscene((s0("hook") + 0.0), null, T.b1, {});
PF.M.wmopen((s0("hook") + 0.0), "", T.b1, {});
R.shiver(at("hook", "freezing"), 1.0);
PF.M.wmscene(at("hook", "and"), "gust", T.b1, {});
PF.M.wmopen(at("hook", "confused"), "q", T.b1, {});
PF.M.wmscene(at("hook", "what"), "gust", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : A hot bath seems obvious, but it's on the don't list.
F("body", T.b1 + 0.1);
F(PF.M.wmbath(at("b1", "hot"), "", s0("b2"), {}), at("b1", "hot"));
F(PF.M.wmscene(at("b1", "obvious"), "cam", s0("b2"), {"s": 1.4, "x": 548, "y": 860}), at("b1", "obvious"));
F(PF.M.wmbath(at("b1", "but"), "but", s0("b2"), {}), at("b1", "but"));
F(PF.M.wmscene(at("b1", "but"), "cam", s0("b2"), {"s": 1.06, "x": 528, "y": 980}), at("b1", "but"));
F(PF.M.wmbath(at("b1", "dont"), "x", s0("b2"), {}), at("b1", "dont"));

// ===== : Save these four steps.
F("body", T.b2 + 0.1);
F(PF.M.clear(at("b2", "save"), "wmbath,face", s0("b3"), {}), at("b2", "save"));
F(PF.M.wmslots(at("b2", "save"), "", s0("b3"), {}), at("b2", "save"));
F(PF.M.wmscene(at("b2", "these"), "cam", s0("b3"), {"s": 1.25, "x": 540, "y": 930}), at("b2", "these"));
F(PF.M.wmslots(at("b2", "steps"), "all", s0("b3"), {}), at("b2", "steps"));

// ===== : Shivering, fumbling hands, slurred words, sleepy. That can be hypothermia, an emergency.
F("body", T.b3 + 0.1);
F(PF.M.wmsigns(at("b3", "shivering"), "shiver", s0("b4"), {}), at("b3", "shivering"));
F(PF.M.wmsigns(at("b3", "fumbling"), "hands", s0("b4"), {}), at("b3", "fumbling"));
F(PF.M.wmsigns(at("b3", "slurred"), "words", s0("b4"), {}), at("b3", "slurred"));
F(PF.M.wmsigns(at("b3", "sleepy"), "sleepy", s0("b4"), {}), at("b3", "sleepy"));
F(PF.M.wmsigns(at("b3", "hypothermia"), "hypo", s0("b4"), {}), at("b3", "hypothermia"));
F(PF.M.wmsigns(at("b3", "emergency"), "emerg", s0("b4"), {}), at("b3", "emergency"));

// ===== : One, get them into a warm room, and call for help.
F("body", T.b4 + 0.1);
F(PF.M.clear(at("b4", "one"), "wmsigns,face", s0("b5"), {}), at("b4", "one"));
F(PF.M.step(at("b4", "one"), 1, s0("b5"), {"text": "WARM ROOM + CALL", "y": 112}), at("b4", "one"));
F(PF.M.wmslots(at("b4", "one"), "1", s0("b5"), {}), at("b4", "one"));
F(PF.M.wmscene(at("b4", "warm"), "room", s0("b5"), {}), at("b4", "warm"));
F(PF.M.wmhelp(at("b4", "room"), "", s0("b5"), {}), at("b4", "room"));
F(PF.M.wmhelp(at("b4", "call"), "call", s0("b5"), {}), at("b4", "call"));

// ===== : Two, peel off anything wet.
F("body", T.b5 + 0.1);
F(PF.M.step(at("b5", "two"), 2, s0("b6"), {"text": "OFF WITH WET", "y": 112}), at("b5", "two"));
F(PF.M.wmslots(at("b5", "two"), "2", s0("b6"), {}), at("b5", "two"));
F(PF.M.wmcoat(at("b5", "peel"), "", s0("b6"), {}), at("b5", "peel"));
F(PF.M.wmcoat(at("b5", "wet"), "wet", s0("b6"), {}), at("b5", "wet"));

// ===== : Three, warm the center first: chest, neck, head and groin.
F("body", T.b6 + 0.1);
F(PF.M.step(at("b6", "three"), 3, s0("b7"), {"text": "CENTER FIRST", "y": 112}), at("b6", "three"));
F(PF.M.wmslots(at("b6", "three"), "3", s0("b7"), {}), at("b6", "three"));
F(PF.M.wmcore(at("b6", "center"), "", s0("b7"), {}), at("b6", "center"));
F(PF.M.wmcore(at("b6", "chest"), "chest", s0("b7"), {}), at("b6", "chest"));
F(PF.M.wmcore(at("b6", "neck"), "neck", s0("b7"), {}), at("b6", "neck"));
F(PF.M.wmcore(at("b6", "head"), "head", s0("b7"), {}), at("b6", "head"));

// ===== : Use blankets, or skin to skin under dry layers.
F("body", T.b7 + 0.1);
F(PF.M.clear(at("b7", "use"), "wmcore", s0("b8"), {}), at("b7", "use"));
F(PF.M.wmwrap(at("b7", "blankets"), "", s0("b8"), {}), at("b7", "blankets"));
F(PF.M.wmwrap(at("b7", "skin"), "skin", s0("b8"), {}), at("b7", "skin"));
F(PF.M.wmwrap(at("b7", "dry"), "dry", s0("b8"), {}), at("b7", "dry"));

// ===== : Four, if they're awake, a warm drink helps. No alcohol.
F("body", T.b8 + 0.1);
F(PF.M.clear(at("b8", "four"), "wmchip", s0("b9"), {}), at("b8", "four"));
F(PF.M.step(at("b8", "four"), 4, s0("b9"), {"text": "WARM DRINK", "y": 112}), at("b8", "four"));
F(PF.M.wmslots(at("b8", "four"), "4", s0("b9"), {}), at("b8", "four"));
F(PF.M.wmdrink(at("b8", "awake"), "awake", s0("b9"), {}), at("b8", "awake"));
F(PF.M.wmdrink(at("b8", "drink"), "mug", s0("b9"), {}), at("b8", "drink"));
F(PF.M.wmdrink(at("b8", "no"), "no", s0("b9"), {}), at("b8", "no"));

// ===== : And skip hot water, heating pads and heat lamps on their skin.
F("body", T.b9 + 0.1);
F(PF.M.clear(at("b9", "and"), "step,wmdrink,face", s0("b10"), {}), at("b9", "and"));
F(PF.M.wmheat(at("b9", "skip"), "", s0("b10"), {}), at("b9", "skip"));
F(PF.M.wmheat(at("b9", "water"), "x1", s0("b10"), {}), at("b9", "water"));
F(PF.M.wmheat(at("b9", "pads"), "x2", s0("b10"), {}), at("b9", "pads"));
F(PF.M.wmheat(at("b9", "lamps"), "x3", s0("b10"), {}), at("b9", "lamps"));

// ===== : It can even happen above forty degrees, if someone gets wet.
F("body", T.b10 + 0.1);
F(PF.M.clear(at("b10", "it"), "wmroom,wmwrap,wmheat,wmhelp,wmslots,wmcoat", s0("end"), {}), at("b10", "it"));
F(PF.M.wmscene(at("b10", "happen"), "rain", s0("end"), {}), at("b10", "happen"));
F(PF.M.wmtherm(at("b10", "forty"), "", s0("end"), {}), at("b10", "forty"));
F(PF.M.wmscene(at("b10", "wet"), "wet", s0("end"), {}), at("b10", "wet"));

// ===== KONIEC: Someone's freezing and confused? Warm the center first. Comment the step you'd have skipped.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "someones"), "wmrain,wmwet,wmtherm,face,look", T.tot, {}), at("end", "someones"));
F(PF.M.wmopen(at("end", "someones"), "back", T.tot, {}), at("end", "someones"));
F(PF.M.wmopen(at("end", "center"), "ans", T.tot, {}), at("end", "center"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|1, 2, 3 OR 4", T.tot, {"y": 1040, "size": 84, "hold": 1.0}), at("end", "comment"));
F(PF.M.clear(at("end", "skipped"), "wmans", T.tot, {}), at("end", "skipped"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
