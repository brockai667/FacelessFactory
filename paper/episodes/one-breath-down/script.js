// AUTO z compose.py: One Breath Down  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "meadow" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "suit", "hairStyle": "bald", "hair": "#4a3226", "suit": "#2a2f3a", "suitDark": "#1c2029", "patch": "#2bc4d8", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#b97a4d", "skinDark": "#9a603a", "blush": "#d9737a"});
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

// ===== HOOK (prvy snimok = posledny)
PF.M.handheld();
R.camSet("wide", 0); PF.CAM(1.05, 560, 920, 0, T.b1 - 0.05, "sine.inOut"); R.camHold(T.b1 - 0.05);
R.setFace(0, "smile", 0); hero.look(0, 0, 0, 0);

PF.M.fdsea((s0("hook") + 0.0), null, T.b1, {});
PF.M.fdsea((s0("hook") + 0.0), "arrow", T.b1, {"pre": 1, "big": 1.45});
PF.M.fdsea(at("hook", "deep"), "rock", T.b1, {"zoom": 1.25, "hold": 0.95});
PF.M.fdsea(at("hook", "one"), "rock", T.b1, {"short": 1});
PF.M.breath(at("hook", "breath"), "hold", T.b1, {"ring": false});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : Lock in your guess, in meters.
F("body", T.b1 + 0.1);
F(PF.M.fddive((s0("b1") + 0.0), "in", s0("b2"), {}), (s0("b1") + 0.0));
F(PF.M.fdguess(at("b1", "guess"), "", s0("b2"), {}), at("b1", "guess"));
F(PF.M.fdguess(at("b1", "meters"), "lock", s0("b2"), {}), at("b1", "meters"));
F(PF.M.fddive(at("b1", "meters"), "jolt", s0("b2"), {"s": 1.15}), at("b1", "meters"));

// ===== : Every ten meters down, the water squeezes you with another atmosphere of pressure.
F("body", T.b2 + 0.1);
F(PF.M.fddive(at("b2", "every"), "to", s0("b3"), {"d": 5, "dur": 0.3, "jolt": 1.15}), at("b2", "every"));
F(PF.M.fdpress(at("b2", "ten"), "1", s0("b3"), {"d": 10, "jolt": 1.12}), at("b2", "ten"));
F(PF.M.fdguess(at("b2", "water"), "small", s0("b3"), {}), at("b2", "water"));
F(PF.M.fddive(at("b2", "squeezes"), "jolt", s0("b3"), {"s": 1.15}), at("b2", "squeezes"));
F(PF.M.fdpress(at("b2", "atmosphere"), "2", s0("b3"), {"d": 20, "jolt": 1.12}), at("b2", "atmosphere"));
F(PF.M.fdpress(at("b2", "pressure"), "3", s0("b3"), {"d": 30}), at("b2", "pressure"));

// ===== : So your lungs shrink as the dive goes deeper.
F("body", T.b3 + 0.1);
F(PF.M.clear(at("b3", "so"), "fdpress", s0("b4"), {}), at("b3", "so"));
F(PF.M.fdbody(at("b3", "lungs"), "lungs", s0("b4"), {}), at("b3", "lungs"));
F(PF.M.fdbody(at("b3", "shrink"), "squeeze", s0("b4"), {"d": 40}), at("b3", "shrink"));
F(PF.M.fdbody(at("b3", "deeper"), "squeeze2", s0("b4"), {"d": 50}), at("b3", "deeper"));
hero.blink(T.b3 + 1.2); if (s0("b4") - T.b3 > 3.2) hero.blink(T.b3 + 2.9);

// ===== : Your heart slows down, in some divers to just twenty or thirty beats a minute.
F("body", T.b4 + 0.1);
F(PF.M.fdbody(at("b4", "heart"), "heart", s0("b5"), {}), at("b4", "heart"));
F(PF.M.fdbody(at("b4", "slows"), "slow", s0("b5"), {"d": 60}), at("b4", "slows"));
F(PF.M.fdbody(at("b4", "twenty"), "bpm", s0("b5"), {}), at("b4", "twenty"));
hero.blink(T.b4 + 1.2); if (s0("b5") - T.b4 > 3.2) hero.blink(T.b4 + 2.9);

// ===== : And blood shifts from your arms and legs into your chest.
F("body", T.b5 + 0.1);
F(PF.M.fdbody(at("b5", "blood"), "blood", s0("b6"), {}), at("b5", "blood"));
F(PF.M.fdbody(at("b5", "shifts"), "shift", s0("b6"), {"d": 70}), at("b5", "shifts"));
F(PF.M.fdbody(at("b5", "chest"), "glow", s0("b6"), {}), at("b5", "chest"));
hero.blink(T.b5 + 1.2); if (s0("b6") - T.b5 > 3.2) hero.blink(T.b5 + 2.9);

// ===== : The answer: two hundred fourteen meters, Herbert Nitsch's AIDA world record from two thousand seven.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "answer"), "fdbody", s0("b7"), {}), at("b6", "answer"));
F(PF.M.fddive(at("b6", "answer"), "plunge", s0("b7"), {"d": 214, "dur": 1.21}), at("b6", "answer"));
F(PF.M.fdguess(at("b6", "fourteen"), "land", s0("b7"), {}), at("b6", "fourteen"));
F(PF.M.fdtag(at("b6", "nitschs"), "name", s0("b7"), {}), at("b6", "nitschs"));
F(PF.M.fdtag(at("b6", "record"), "medal", s0("b7"), {}), at("b6", "record"));
F(PF.M.fdtag(at("b6", "seven"), "x22", s0("b7"), {}), at("b6", "seven"));

// ===== : Five years later he went deeper, and surfaced with severe decompression sickness.
F("body", T.b7 + 0.1);
F(PF.M.clear(at("b7", "five"), "fd_name,fd_medal,fd_x22", s0("b8"), {}), at("b7", "five"));
F(PF.M.fdguess(at("b7", "five"), "small2", s0("b8"), {}), at("b7", "five"));
F(PF.M.fddive(at("b7", "deeper"), "to", s0("b8"), {"d": 253, "dur": 0.6, "hideFlags": 1}), at("b7", "deeper"));
F(PF.M.fdtag(at("b7", "deeper"), "guin", s0("b8"), {}), at("b7", "deeper"));
F(PF.M.fddive(at("b7", "surfaced"), "surface", s0("b8"), {}), at("b7", "surfaced"));
F(PF.M.fdtag(at("b7", "decompression"), "warn", s0("b8"), {}), at("b7", "decompression"));

// ===== : Trained freedivers never dive alone.
F("body", T.b8 + 0.1);
F(PF.M.clear(at("b8", "trained"), "fd_guin,fd_warn", s0("end"), {}), at("b8", "trained"));
F(PF.M.fddive(at("b8", "trained"), "buddy", s0("end"), {}), at("b8", "trained"));
F(PF.M.fdtag(at("b8", "alone"), "alone", s0("end"), {}), at("b8", "alone"));

// ===== KONIEC: Was your guess close? Comment your number. One single breath can take a human two hundred fourteen meters down.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "was"), "fddive,fdguess,fd_alone,breath,face", T.tot, {}), at("end", "was"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|YOUR NUMBER", T.tot, {"y": 1000, "hold": 1.3, "size": 80}), at("end", "comment"));
F(PF.M.breath(at("end", "breath"), "hold", T.tot, {"ring": false}), at("end", "breath"));
F(PF.M.fdguess(at("end", "fourteen"), "show", T.tot, {}), at("end", "fourteen"));
F(PF.M.fdsea(at("end", "down"), "rock", T.tot, {"short": 1}), at("end", "down"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
