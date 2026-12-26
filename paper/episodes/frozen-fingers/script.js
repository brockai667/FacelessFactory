// AUTO z compose.py: Frozen Fingers On The Mountain  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "mountain" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "hoodie", "hairStyle": "bun", "hair": "#2a1a14", "suit": "#d6336c", "suitDark": "#a61e4d", "patch": "#f2c94c", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#b97a4d", "skinDark": "#9a603a", "blush": "#d9737a"});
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

PF.M.frslope((s0("hook") + 0.0), null, T.b1, {});
PF.M.fropen((s0("hook") + 0.0), null, T.b1, {});
R.shiver((s0("hook") + 0.1), 1.2);
R.puff((s0("hook") + 0.5));
PF.M.fropen(at("hook", "warm"), "A", T.b1, {});
PF.M.fropen(at("hook", "rub"), "B", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : Two fingers went numb and pale on the slopes, and one pick makes the damage worse.
F("body", T.b1 + 0.1);
F(PF.M.choice((s0("b1") + 0.0), "A", s0("b2"), {"text": "<span style=\"font-size:56px\">WARM WATER</span>"}), (s0("b1") + 0.0));
F(PF.M.choice((s0("b1") + 0.12), "B", s0("b2"), {"text": "<span style=\"font-size:56px\">RUB SNOW</span>"}), (s0("b1") + 0.12));
F(PF.M.frhand(at("b1", "two"), "glove", s0("b2"), {}), at("b1", "two"));
F(PF.M.frhand(at("b1", "numb"), "pale", s0("b2"), {}), at("b1", "numb"));
F(PF.M.frhand(at("b1", "on"), "off", s0("b2"), {}), at("b1", "on"));
F(PF.M.frtease(at("b1", "one"), 1.3, s0("b2"), {}), at("b1", "one"));

// ===== : Rubbing with snow sounds old-school tough, but it leads to more tissue damage.
F("body", T.b2 + 0.1);
F(PF.M.choice((s0("b2") + 0.0), "small", s0("b3"), {}), (s0("b2") + 0.0));
F(PF.M.frhand(at("b2", "rubbing"), "rub", s0("b3"), {}), at("b2", "rubbing"));
F(PF.M.pick(at("b2", "damage"), "B", s0("b3"), {"mark": "x"}), at("b2", "damage"));
F(PF.M.frhand(at("b2", "damage"), "crack", s0("b3"), {}), at("b2", "damage"));

// ===== : In fact, don't rub frostbite at all.
F("body", T.b3 + 0.1);
F(PF.M.frhand(at("b3", "fact"), "two", s0("b4"), {}), at("b3", "fact"));
F(PF.M.frhand(at("b3", "rub"), "no", s0("b4"), {}), at("b3", "rub"));
F(PF.M.stamp(at("b3", "frostbite"), "DON'T RUB", s0("b4"), {"y": 1185, "size": 84, "hold": 1.2}), at("b3", "frostbite"));
F(PF.M.frhand(at("b3", "all"), "off", s0("b4"), {}), at("b3", "all"));

// ===== : The answer is A: get indoors, then soak in warm, not hot, water.
F("body", T.b4 + 0.1);
F(PF.M.choice(at("b4", "answer"), "big", s0("b5"), {}), at("b4", "answer"));
F(PF.M.pick(at("b4", "a"), "A", s0("b5"), {"mark": "ok"}), at("b4", "a"));
F(PF.M.frslope(at("b4", "indoors"), "lodge", s0("b5"), {}), at("b4", "indoors"));
F(PF.M.frbowl(at("b4", "soak"), null, s0("b5"), {}), at("b4", "soak"));
F(PF.M.frtherm(at("b4", "warm"), null, s0("b5"), {}), at("b4", "warm"));
F(PF.M.frtherm(at("b4", "hot"), "hot", s0("b5"), {}), at("b4", "hot"));

// ===== : Full rewarming takes about fifteen to thirty minutes.
F("body", T.b5 + 0.1);
F(PF.M.clear(at("b5", "full"), "frtherm", s0("b6"), {}), at("b5", "full"));
F(PF.M.choice(at("b5", "full"), "small", s0("b6"), {}), at("b5", "full"));
F(PF.M.frtimer(at("b5", "fifteen"), null, s0("b6"), {}), at("b5", "fifteen"));
F(PF.M.frtimer(at("b5", "thirty"), "full", s0("b6"), {}), at("b5", "thirty"));
hero.blink(T.b5 + 1.2); if (s0("b6") - T.b5 > 3.2) hero.blink(T.b5 + 2.9);

// ===== : Skip the fire, the radiator and the heating pad.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "skip"), "frtimer", s0("b7"), {}), at("b6", "skip"));
F(PF.M.frheat(at("b6", "fire"), "fire", s0("b7"), {}), at("b6", "fire"));
F(PF.M.frheat(at("b6", "radiator"), "radiator", s0("b7"), {}), at("b6", "radiator"));
F(PF.M.frheat(at("b6", "pad"), "pad", s0("b7"), {}), at("b6", "pad"));
hero.blink(T.b6 + 1.2); if (s0("b7") - T.b6 > 3.2) hero.blink(T.b6 + 2.9);

// ===== : And if it could freeze again before you reach shelter, wait, because thawing and refreezing does more damage.
F("body", T.b7 + 0.1);
F(PF.M.clear(at("b7", "and"), "frheat,frbowl,frlodge,face", s0("b8"), {}), at("b7", "and"));
F(PF.M.frloop(at("b7", "freeze"), null, s0("b8"), {}), at("b7", "freeze"));
F(PF.M.frloop(at("b7", "wait"), "wait", s0("b8"), {}), at("b7", "wait"));
F(PF.M.frloop(at("b7", "refreezing"), "red", s0("b8"), {}), at("b7", "refreezing"));

// ===== : Hard, white or blue skin needs medical help.
F("body", T.b8 + 0.1);
F(PF.M.clear(at("b8", "hard"), "frloop,face", s0("end"), {}), at("b8", "hard"));
F(PF.M.frhand(at("b8", "hard"), "hard", s0("end"), {}), at("b8", "hard"));
F(PF.M.frhand(at("b8", "blue"), "blue", s0("end"), {}), at("b8", "blue"));
F(PF.M.frhand(at("b8", "medical"), "med", s0("end"), {}), at("b8", "medical"));

// ===== KONIEC: Frozen fingers? Skip the snow, pick warm water. Comment A or B.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "frozen"), "frhand,face,look", T.tot, {}), at("end", "frozen"));
F(PF.M.choice(at("end", "frozen"), "big", T.tot, {}), at("end", "frozen"));
F(PF.M.pick(at("end", "snow"), "B", T.tot, {}), at("end", "snow"));
F(PF.M.pick(at("end", "warm"), "A", T.tot, {}), at("end", "warm"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|A OR B", T.tot, {"y": 1030, "hold": 1.5, "size": 84}), at("end", "comment"));
hero.blink(T.end + 1.2); if (T.tot - T.end > 3.2) hero.blink(T.end + 2.9);

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
