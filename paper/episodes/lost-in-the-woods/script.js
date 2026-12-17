// AUTO z compose.py: Lost In The Woods  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "meadow" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "hoodie", "hairStyle": "long", "hair": "#4a3226", "suit": "#c9652b", "suitDark": "#9c4b1e", "patch": "#f6c343", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#e3ae82", "skinDark": "#c68b5e", "blush": "#e98f86"});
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

// ===== HOOK (prvy snimok = posledny)
PF.M.handheld();
R.camSet("wide", 0); PF.CAM(1.05, 560, 920, 0, T.b1 - 0.05, "sine.inOut"); R.camHold(T.b1 - 0.05);
R.setFace(0, "worried", 0); hero.look(0, 0, 0, 0);

PF.M.woods((s0("hook") + 0.0), null, T.b1, {});
PF.M.wlost((s0("hook") + 0.3), null, T.b1, {});
PF.M.choice(at("hook", "stay"), "A", T.b1, {"text": "STAY"});
PF.M.choice(at("hook", "walking"), "B", T.b1, {"text": "WALK"});
PF.O("#hook", 1, 0, at("hook", "stay") - 0.22, 0.18);

// ===== : Walking feels like the smart move, so lock in your pick.
F("body", T.b1 + 0.1);
F(PF.M.pick(at("b1", "walking"), "B", s0("b2"), {}), at("b1", "walking"));
F(PF.M.wwalk(at("b1", "walking"), 1.85, s0("b2"), {}), at("b1", "walking"));
F(PF.M.wlock(at("b1", "lock"), null, s0("b2"), {}), at("b1", "lock"));
F(R.look(at("b1", "pick"), "cam"), at("b1", "pick"));
hero.blink(T.b1 + 1.2); if (s0("b2") - T.b1 > 3.2) hero.blink(T.b1 + 2.9);

// ===== : In a forest study, people walked in circles once clouds hid the sun.
F("body", T.b2 + 0.1);
F(PF.M.choice((s0("b2") + 0.0), "small", s0("b3"), {}), (s0("b2") + 0.0));
F(PF.M.clear((s0("b2") + 0.0), "wlock,look", s0("b3"), {}), (s0("b2") + 0.0));
F(PF.M.wmap(at("b2", "forest"), null, s0("b3"), {}), at("b2", "forest"));
F(PF.M.wmap(at("b2", "walked"), "cloud", s0("b3"), {}), at("b2", "walked"));
F(PF.M.wmap(at("b2", "circles"), "loop", s0("b3"), {}), at("b2", "circles"));
F(PF.M.wmap(at("b2", "sun"), "hide", s0("b3"), {}), at("b2", "sun"));
hero.blink(T.b2 + 1.2); if (s0("b3") - T.b2 > 3.2) hero.blink(T.b2 + 2.9);

// ===== : Blindfolded, some walked loops less than twenty meters wide.
F("body", T.b3 + 0.1);
F(PF.M.clear(at("b3", "blindfolded"), "wmap", s0("b4"), {}), at("b3", "blindfolded"));
F(PF.M.wblind(at("b3", "blindfolded"), null, s0("b4"), {}), at("b3", "blindfolded"));
F(PF.M.wblind(at("b3", "walked"), "loop", s0("b4"), {}), at("b3", "walked"));
F(PF.M.wblind(at("b3", "twenty"), "ruler", s0("b4"), {}), at("b3", "twenty"));
hero.blink(T.b3 + 1.2); if (s0("b4") - T.b3 > 3.2) hero.blink(T.b3 + 2.9);

// ===== : It's A, stay put.
F("body", T.b4 + 0.1);
F(PF.M.clear(at("b4", "its"), "wblind", s0("b5"), {}), at("b4", "its"));
F(PF.M.choice(at("b4", "its"), "big", s0("b5"), {}), at("b4", "its"));
F(PF.M.pick(at("b4", "a"), "A", s0("b5"), {"mark": "ok"}), at("b4", "a"));
F(PF.M.pick(at("b4", "stay"), "B", s0("b5"), {"mark": "x"}), at("b4", "stay"));
hero.blink(T.b4 + 1.2); if (s0("b5") - T.b4 > 3.2) hero.blink(T.b4 + 2.9);

// ===== : Park rangers say moving makes it harder for searchers to find you.
F("body", T.b5 + 0.1);
F(PF.M.choice((s0("b5") + 0.0), "small", s0("b6"), {}), (s0("b5") + 0.0));
F(PF.M.wmap(at("b5", "park"), "last", s0("b6"), {}), at("b5", "park"));
F(PF.M.wmap(at("b5", "moving"), "wander", s0("b6"), {}), at("b5", "moving"));
F(PF.M.wmap(at("b5", "searchers"), "beams", s0("b6"), {}), at("b5", "searchers"));
F(PF.M.wmap(at("b5", "find"), "snap", s0("b6"), {}), at("b5", "find"));
hero.blink(T.b5 + 1.2); if (s0("b6") - T.b5 > 3.2) hero.blink(T.b5 + 2.9);

// ===== : First, find a tree, hug it, and stay there.
F("body", T.b6 + 0.1);
F(PF.M.choice((s0("b6") + 0.0), "off", s0("b7"), {}), (s0("b6") + 0.0));
F(PF.M.clear(at("b6", "first"), "wmap", s0("b7"), {}), at("b6", "first"));
F(PF.M.step(at("b6", "first"), 1, s0("b7"), {"text": "HUG A TREE", "y": 112}), at("b6", "first"));
F(PF.M.wtree(at("b6", "tree"), null, s0("b7"), {}), at("b6", "tree"));
F(PF.M.wtree(at("b6", "hug"), "hug", s0("b7"), {}), at("b6", "hug"));
F(PF.M.wtree(at("b6", "stay"), "pin", s0("b7"), {}), at("b6", "stay"));
hero.blink(T.b6 + 1.2); if (s0("b7") - T.b6 > 3.2) hero.blink(T.b6 + 2.9);

// ===== : Then blow a whistle instead of yelling, to save your energy.
F("body", T.b7 + 0.1);
F(PF.M.clear(at("b7", "then"), "whug,wpin", s0("b8"), {}), at("b7", "then"));
F(PF.M.step(at("b7", "then"), 2, s0("b8"), {"text": "WHISTLE", "y": 112}), at("b7", "then"));
F(PF.M.wgear(at("b7", "whistle"), "whistle", s0("b8"), {}), at("b7", "whistle"));
F(PF.M.wgear(at("b7", "yelling"), "yell", s0("b8"), {}), at("b7", "yelling"));
F(PF.M.wgear(at("b7", "energy"), "energy", s0("b8"), {}), at("b7", "energy"));
hero.blink(T.b7 + 1.2); if (s0("b8") - T.b7 > 3.2) hero.blink(T.b7 + 2.9);

// ===== : At night, flash a light three fast, three slow, three fast.
F("body", T.b8 + 0.1);
F(PF.M.clear(at("b8", "at"), "wyell,wwhis", s0("end"), {}), at("b8", "at"));
F(PF.M.step(at("b8", "at"), 3, s0("end"), {"text": "SOS", "y": 112}), at("b8", "at"));
F(PF.M.woods(at("b8", "night"), "dark", s0("end"), {}), at("b8", "night"));
F(PF.M.wgear(at("b8", "flash"), "light", s0("end"), {}), at("b8", "flash"));
F(PF.M.wgear(at("b8", "three"), "sos", s0("end"), {}), at("b8", "three"));

// ===== KONIEC: So if you're ever lost in the woods, pick A and let them find you.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "so"), "step,wtree,whug,wpin,wlight,wsos,wwhis,wyell,look,face", T.tot, {}), at("end", "so"));
F(PF.M.choice(at("end", "so"), "big", T.tot, {}), at("end", "so"));
F(PF.M.wend(at("end", "woods"), "heli", T.tot, {"find": "find"}), at("end", "woods"));
F(PF.M.pick(at("end", "pick"), "A", T.tot, {}), at("end", "pick"));
F(PF.M.clear(at("end", "find"), "wdark", T.tot, {}), at("end", "find"));
hero.blink(T.end + 1.2); if (T.tot - T.end > 3.2) hero.blink(T.end + 2.9);

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
