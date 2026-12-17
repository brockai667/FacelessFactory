// AUTO z compose.py: Stung By A Jellyfish  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "meadow" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "tshirt", "hairStyle": "spiky", "hair": "#1f1611", "suit": "#19a3a3", "suitDark": "#127a7a", "patch": "#f6c343", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#7f5033", "skinDark": "#653d24", "blush": "#c0626a"});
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

PF.M.jsea((s0("hook") + 0.0), null, T.b1, {});
PF.M.jsea(at("hook", "jellyfish"), "pulse", T.b1, {});
PF.M.jsea(at("hook", "stung"), "sting", T.b1, {});
PF.M.choice(at("hook", "pee"), "A", T.b1, {"text": "PEE"});
PF.M.choice(at("hook", "hot"), "B", T.b1, {"text": "<span style=\"font-size:62px\">HOT WATER</span>"});
PF.O("#hook", 1, 0, at("hook", "pee") - 0.22, 0.18);

// ===== : Tentacle bits stick to your skin, with stingers still loaded.
F("body", T.b1 + 0.1);
F(PF.M.choice((s0("b1") + 0.0), "small", s0("b2"), {}), (s0("b1") + 0.0));
F(PF.M.jlab(at("b1", "tentacle"), null, s0("b2"), {}), at("b1", "tentacle"));
F(PF.M.jlab(at("b1", "stingers"), "cells", s0("b2"), {}), at("b1", "stingers"));
F(PF.M.jlab(at("b1", "loaded"), "loaded", s0("b2"), {}), at("b1", "loaded"));
hero.blink(T.b1 + 1.2); if (s0("b2") - T.b1 > 3.2) hero.blink(T.b1 + 2.9);

// ===== : In lab tests, pee made those cells fire.
F("body", T.b2 + 0.1);
F(PF.M.jlab(at("b2", "lab"), "lab", s0("b3"), {}), at("b2", "lab"));
F(PF.M.jlab(at("b2", "pee"), "pee", s0("b3"), {}), at("b2", "pee"));
F(PF.M.jlab(at("b2", "fire"), "fire", s0("b3"), {}), at("b2", "fire"));
F(PF.M.pick(at("b2", "fire"), "A", s0("b3"), {"mark": "x"}), at("b2", "fire"));
hero.blink(T.b2 + 1.2); if (s0("b3") - T.b2 > 3.2) hero.blink(T.b2 + 2.9);

// ===== : Fresh water did the same.
F("body", T.b3 + 0.1);
F(PF.M.jlab(at("b3", "fresh"), "fresh", s0("b4"), {}), at("b3", "fresh"));
F(PF.M.jlab(at("b3", "same"), "same", s0("b4"), {}), at("b3", "same"));
hero.blink(T.b3 + 1.2); if (s0("b4") - T.b3 > 3.2) hero.blink(T.b3 + 2.9);

// ===== : Hot water is the answer. It eases the pain better than ice.
F("body", T.b4 + 0.1);
F(PF.M.jlab(at("b4", "hot"), "off", s0("b5"), {}), at("b4", "hot"));
F(PF.M.pick(at("b4", "hot"), "B", s0("b5"), {"mark": "ok"}), at("b4", "hot"));
F(PF.M.jcare(at("b4", "hot"), "burst", s0("b5"), {}), at("b4", "hot"));
F(PF.M.jsea(at("b4", "answer"), "away", s0("b5"), {}), at("b4", "answer"));
F(PF.M.jpain(at("b4", "pain"), null, s0("b5"), {}), at("b4", "pain"));
F(PF.M.jpain(at("b4", "better"), "drop", s0("b5"), {}), at("b4", "better"));

// ===== : One. Rinse with sea water, not fresh.
F("body", T.b5 + 0.1);
F(PF.M.choice((s0("b5") + 0.0), "off", s0("b6"), {}), (s0("b5") + 0.0));
F(PF.M.step(at("b5", "one"), 1, s0("b6"), {"text": "SEA WATER", "y": 112}), at("b5", "one"));
F(PF.M.jshin(at("b5", "one"), null, s0("b6"), {}), at("b5", "one"));
F(PF.M.jcare(at("b5", "rinse"), "pour", s0("b6"), {}), at("b5", "rinse"));
F(PF.M.jshin(at("b5", "rinse"), "wash", s0("b6"), {}), at("b5", "rinse"));
F(PF.M.jcard(at("b5", "fresh"), "tap", s0("b6"), {}), at("b5", "fresh"));
hero.blink(T.b5 + 1.2); if (s0("b6") - T.b5 > 3.2) hero.blink(T.b5 + 2.9);

// ===== : Two. Lift the tentacles off, but never with bare fingers.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "two"), "jc_tap", s0("b7"), {}), at("b6", "two"));
F(PF.M.step(at("b6", "two"), 2, s0("b7"), {"text": "LIFT OFF", "y": 112}), at("b6", "two"));
F(PF.M.jshin(at("b6", "lift"), "peel", s0("b7"), {}), at("b6", "lift"));
F(PF.M.jcard(at("b6", "bare"), "hand", s0("b7"), {}), at("b6", "bare"));
hero.blink(T.b6 + 1.2); if (s0("b7") - T.b6 > 3.2) hero.blink(T.b6 + 2.9);

// ===== : Three. Hot water, about one hundred thirteen degrees, for about twenty minutes.
F("body", T.b7 + 0.1);
F(PF.M.clear(at("b7", "three"), "jc_hand,jshin", s0("b8"), {}), at("b7", "three"));
F(PF.M.step(at("b7", "three"), 3, s0("b8"), {"text": "HOT WATER", "y": 112}), at("b7", "three"));
F(PF.M.jcare(at("b7", "hot"), "tub", s0("b8"), {}), at("b7", "hot"));
F(PF.M.jcare(at("b7", "thirteen"), "therm", s0("b8"), {}), at("b7", "thirteen"));
F(PF.M.jcard(at("b7", "twenty"), "clock", s0("b8"), {"side": "left", "y": 980}), at("b7", "twenty"));
hero.blink(T.b7 + 1.2); if (s0("b8") - T.b7 > 3.2) hero.blink(T.b7 + 2.9);

// ===== : In the tropics, call for help. A box jellyfish can kill in minutes.
F("body", T.b8 + 0.1);
F(PF.M.clear(at("b8", "in"), "step,jtub,jc_clock,face", s0("end"), {}), at("b8", "in"));
F(PF.M.jsea(at("b8", "tropics"), "tropic", s0("end"), {}), at("b8", "tropics"));
F(PF.M.jcard(at("b8", "call"), "phone", s0("end"), {}), at("b8", "call"));
F(PF.M.jsea(at("b8", "box"), "box", s0("end"), {}), at("b8", "box"));
F(PF.M.jsea(at("b8", "kill"), "warn", s0("end"), {}), at("b8", "kill"));

// ===== KONIEC: Pee stays in the toilet. Hot water goes on the sting.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "pee"), "jaway,jtrop,jbox,jwarn,jc_phone,face", T.tot, {}), at("end", "pee"));
F(PF.M.choice(at("end", "pee"), "big", T.tot, {}), at("end", "pee"));
F(PF.M.jcare(at("end", "toilet"), "toilet", T.tot, {}), at("end", "toilet"));
F(PF.M.pick(at("end", "toilet"), "A", T.tot, {}), at("end", "toilet"));
F(PF.M.pick(at("end", "hot"), "B", T.tot, {}), at("end", "hot"));
F(PF.M.jsea(at("end", "sting"), "heal", T.tot, {}), at("end", "sting"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
