// AUTO z compose.py: Why Your Fingers Freeze First  (env room, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envRoom({ calLabel: "DAY", scene: "couch" });
document.getElementById("rm_gauges").style.display = "none";
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "hoodie", "hairStyle": "long", "hair": "#1a1210", "suit": "#2a9d8f", "suitDark": "#1d7469", "patch": "#f6c343", "pants": "#3a3f4a", "pantsDark": "#2a2e36", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#7f5033", "skinDark": "#653d24", "blush": "#c0626a", "lashes": true});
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

PF.M.fikitchen((s0("hook") + 0.0), null, T.b1, {});
PF.M.fiopen((s0("hook") + 0.0), null, T.b1, {});
PF.M.fiopen(at("hook", "fingers"), "frost", T.b1, {});
R.shiver(at("hook", "cold"), 1.0);
PF.M.fiopen(at("hook", "first"), "q", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : Try this with me. Gently press your thumbnail until it turns white.
F("body", T.b1 + 0.1);
F(PF.M.finail(at("b1", "try"), null, s0("b2"), {}), at("b1", "try"));
F(PF.M.stamp(at("b1", "with"), "DO THIS|WITH ME", s0("b2"), {"y": 230, "size": 84, "hold": 1.3}), at("b1", "with"));
F(PF.M.finail(at("b1", "gently"), "press", s0("b2"), {}), at("b1", "gently"));
F(PF.M.finail(at("b1", "thumbnail"), "thumb", s0("b2"), {}), at("b1", "thumbnail"));
F(PF.M.finail(at("b1", "white"), "white", s0("b2"), {}), at("b1", "white"));

// ===== : Now let go and watch. Doctors use this exact test.
F("body", T.b2 + 0.1);
F(PF.M.finail(at("b2", "let"), "lift", s0("b3"), {}), at("b2", "let"));
F(PF.M.finail(at("b2", "watch"), "watch", s0("b3"), {}), at("b2", "watch"));
F(PF.M.finail(at("b2", "doctors"), "doc", s0("b3"), {}), at("b2", "doctors"));
F(PF.M.finail(at("b2", "test"), "test", s0("b3"), {}), at("b2", "test"));

// ===== : Pink again? That's blood flowing back into your fingertip.
F("body", T.b3 + 0.1);
F(PF.M.finail(at("b3", "pink"), "pink", s0("b4"), {}), at("b3", "pink"));
F(PF.M.finail(at("b3", "thats"), "cut", s0("b4"), {}), at("b3", "thats"));
F(PF.M.finail(at("b3", "blood"), "flow", s0("b4"), {}), at("b3", "blood"));
F(PF.M.finail(at("b3", "fingertip"), "tip", s0("b4"), {}), at("b3", "fingertip"));

// ===== : It checks blood flow to your hands and feet, farthest from your heart.
F("body", T.b4 + 0.1);
F(PF.M.finail(at("b4", "it"), "off", s0("b5"), {}), at("b4", "it"));
F(PF.M.fimap(at("b4", "it"), null, s0("b5"), {}), at("b4", "it"));
F(PF.M.fimap(at("b4", "hands"), "arrows", s0("b5"), {}), at("b4", "hands"));
F(PF.M.fimap(at("b4", "farthest"), "far", s0("b5"), {}), at("b4", "farthest"));
F(PF.M.fimap(at("b4", "heart"), "beat", s0("b5"), {}), at("b4", "heart"));

// ===== : Now touch your fingertips to your cheek. Colder?
F("body", T.b5 + 0.1);
F(PF.M.fimap(at("b5", "now"), "off", s0("b6"), {}), at("b5", "now"));
F(PF.M.fitouch(at("b5", "touch"), null, s0("b6"), {}), at("b5", "touch"));
F(PF.M.fitouch(at("b5", "cheek"), "temp", s0("b6"), {}), at("b5", "cheek"));
F(PF.M.fitouch(at("b5", "colder"), "q", s0("b6"), {}), at("b5", "colder"));

// ===== : In the cold, blood vessels in your hands and feet narrow on purpose.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "in"), "fitouch,fiface", s0("b7"), {}), at("b6", "in"));
F(PF.M.fikitchen(at("b6", "cold"), "snow", s0("b7"), {}), at("b6", "cold"));
F(PF.M.fimap(at("b6", "vessels"), null, s0("b7"), {"snow": true}), at("b6", "vessels"));
F(PF.M.fimap(at("b6", "narrow"), "narrow", s0("b7"), {}), at("b6", "narrow"));
F(PF.M.fimap(at("b6", "purpose"), "purpose", s0("b7"), {}), at("b6", "purpose"));

// ===== : More blood stays around your core, to keep your heart and organs warm.
F("body", T.b7 + 0.1);
F(PF.M.fimap(at("b7", "more"), "stream", s0("b8"), {}), at("b7", "more"));
F(PF.M.fimap(at("b7", "core"), "core", s0("b8"), {}), at("b7", "core"));
F(PF.M.fimap(at("b7", "heart"), "shield", s0("b8"), {}), at("b7", "heart"));
F(PF.M.fimap(at("b7", "warm"), "warm", s0("b8"), {}), at("b7", "warm"));

// ===== : So your fingers get less warm blood, and cool first.
F("body", T.b8 + 0.1);
F(PF.M.fimap(at("b8", "fingers"), "zoom", s0("b9"), {}), at("b8", "fingers"));
F(PF.M.fimap(at("b8", "less"), "less", s0("b9"), {}), at("b8", "less"));
F(PF.M.fimap(at("b8", "cool"), "cool", s0("b9"), {}), at("b8", "cool"));

// ===== : Shivering is another way your body makes heat.
F("body", T.b9 + 0.1);
F(PF.M.fimap(at("b9", "shivering"), "shiver", s0("end"), {}), at("b9", "shivering"));
F(PF.M.fimap(at("b9", "heat"), "heat", s0("end"), {}), at("b9", "heat"));

// ===== KONIEC: So why do fingers get cold first? To guard your core. Comment cold or warm hands.
F("body", T.end + 0.1);
F(PF.M.fimap(at("end", "so"), "off", T.tot, {}), at("end", "so"));
F(PF.M.clear(at("end", "so"), "fisnow,fitouch,fiface,face", T.tot, {}), at("end", "so"));
F(PF.M.fiopen(at("end", "fingers"), "back", T.tot, {}), at("end", "fingers"));
F(PF.M.fiopen(at("end", "guard"), "shield", T.tot, {}), at("end", "guard"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|COLD OR WARM HANDS", T.tot, {"y": 230, "size": 72, "hold": 1.6}), at("end", "comment"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
env.metric("–", tc + 0.15);
