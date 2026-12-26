// AUTO z compose.py: Your Heart Never Stops  (env room, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envRoom({ calLabel: "DAY", scene: "couch" });
document.getElementById("rm_gauges").style.display = "none";
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "tshirt", "hairStyle": "cap", "hair": "#4a3226", "suit": "#6a4fb0", "suitDark": "#4f3a8a", "patch": "#6a4fb0", "pants": "#3a3f4a", "pantsDark": "#2a2e36", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#e3ae82", "skinDark": "#c68b5e", "blush": "#e98f86", "capColor": "#2f9e8f"});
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

PF.M.hbus((s0("hook") + 0.0), null, T.b1, {});
PF.M.hopen((s0("hook") + 0.0), null, T.b1, {});
PF.M.hopen(at("hook", "heart"), "pulse", T.b1, {});
PF.M.hopen(at("hook", "today"), "pulse", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : Put two fingers on the inside of your wrist, below your thumb.
F("body", T.b1 + 0.1);
F(PF.M.hwrist((s0("b1") + 0.0), null, s0("b2"), {"turn": 0.25, "end": 12.0}), (s0("b1") + 0.0));
F(PF.M.clear((s0("b1") + 0.4), "htoday,hchest", s0("b2"), {}), (s0("b1") + 0.4));
F(PF.M.hwrist(at("b1", "two"), "fingers", s0("b2"), {}), at("b1", "two"));
F(PF.M.hwrist(at("b1", "the"), "tag", s0("b2"), {"text": "INSIDE", "hold": 0.7, "zoom": 1.22}), at("b1", "the"));
F(PF.M.hwrist(at("b1", "wrist"), "tag", s0("b2"), {"text": "WRIST", "hold": 0.55, "zoom": 1.0}), at("b1", "wrist"));
F(PF.M.hwrist(at("b1", "below"), "tag", s0("b2"), {"text": "BELOW THUMB", "glow": 0.42, "size": 68, "zoom": 1.28}), at("b1", "below"));

// ===== : Not your thumb. Press until you feel it. What's your number?
F("body", T.b2 + 0.1);
F(PF.M.hwrist(at("b2", "not"), "thumb", s0("b3"), {"hold": 1.5}), at("b2", "not"));
F(PF.M.hwrist(at("b2", "press"), "press", s0("b3"), {}), at("b2", "press"));
F(PF.M.hwrist(at("b2", "press"), "tag", s0("b3"), {"text": "PRESS", "hold": 0.6, "zoom": 1.22}), at("b2", "press"));
F(PF.M.hwrist(at("b2", "feel"), "tag", s0("b3"), {"text": "FEEL IT", "hold": 0.7, "zoom": 1}), at("b2", "feel"));
F(PF.M.hwrist(at("b2", "whats"), "num", s0("b3"), {"z": 1.14}), at("b2", "whats"));

// ===== : Now count the beats for fifteen seconds. Go.
F("body", T.b3 + 0.1);
F(PF.M.hwrist(at("b3", "now"), "tag", s0("b4"), {"text": "COUNT", "hold": 0.62, "zoom": 1}), at("b3", "now"));
F(PF.M.hmath(at("b3", "beats"), "tally", s0("b4"), {"until": 2.3}), at("b3", "beats"));
F(PF.M.htimer(at("b3", "fifteen"), null, s0("b4"), {}), at("b3", "fifteen"));
F(PF.M.htimer(at("b3", "go"), "go", s0("b4"), {}), at("b3", "go"));

// ===== : Times four, and that's your beats per minute.
F("body", T.b4 + 0.1);
F(PF.M.hmath(at("b4", "times"), "q", s0("b5"), {}), at("b4", "times"));
F(PF.M.hmath(at("b4", "four"), "x4", s0("b5"), {}), at("b4", "four"));
F(PF.M.hmath(at("b4", "beats"), "bpm", s0("b5"), {}), at("b4", "beats"));

// ===== : Most adults land between sixty and a hundred at rest.
F("body", T.b5 + 0.1);
F(PF.M.hwrist((s0("b5") + 0.0), "off", s0("b6"), {}), (s0("b5") + 0.0));
F(PF.M.hgauge(at("b5", "adults"), null, s0("b6"), {}), at("b5", "adults"));
F(PF.M.hgauge(at("b5", "sixty"), "band", s0("b6"), {}), at("b5", "sixty"));
F(PF.M.hgauge(at("b5", "rest"), "rest", s0("b6"), {}), at("b5", "rest"));

// ===== : At that pace, your heart beats about a hundred thousand times a day.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "at"), "hgauge,hface", s0("b7"), {}), at("b6", "at"));
F(PF.M.hday(at("b6", "pace"), null, s0("b7"), {"dur": 1.9}), at("b6", "pace"));
F(PF.M.hchest(at("b6", "heart"), null, s0("b7"), {"until": 5.45}), at("b6", "heart"));
hero.blink(T.b6 + 1.2); if (s0("b7") - T.b6 > 3.2) hero.blink(T.b6 + 2.9);

// ===== : Each minute it pushes almost one and a half gallons of blood.
F("body", T.b7 + 0.1);
F(PF.M.clear((s0("b7") + 0.0), "hday", s0("b8"), {}), (s0("b7") + 0.0));
F(PF.M.hjug(at("b7", "minute"), null, s0("b8"), {"fill": 1.7, "mark": 2.1}), at("b7", "minute"));
hero.blink(T.b7 + 1.2); if (s0("b8") - T.b7 > 3.2) hero.blink(T.b7 + 2.9);

// ===== : Through about sixty thousand miles of blood vessels, more than twice around the Earth.
F("body", T.b8 + 0.1);
F(PF.M.hglobe((s0("b8") + 0.0), null, s0("b9"), {"line": 0.72, "label": 0.85}), (s0("b8") + 0.0));
F(PF.M.clear((s0("b8") + 0.3), "hjug,hchest", s0("b9"), {}), (s0("b8") + 0.3));
F(PF.M.hglobe(at("b8", "more"), "wrap", s0("b9"), {"wrap": 0.1}), at("b8", "more"));

// ===== : Over a lifetime, that's more than two point six billion beats.
F("body", T.b9 + 0.1);
F(PF.M.clear((s0("b9") + 0.0), "hglobe", s0("end"), {}), (s0("b9") + 0.0));
F(PF.M.hlife(at("b9", "over"), null, s0("end"), {"dur": 2.74}), at("b9", "over"));
hero.blink(T.b9 + 1.2); if (s0("end") - T.b9 > 3.2) hero.blink(T.b9 + 2.9);

// ===== KONIEC: Comment the number you counted. And by midnight, your heart will hit about a hundred thousand.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "comment"), "hlife,htimer,hface", T.tot, {}), at("end", "comment"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|YOUR COUNT", T.tot, {"y": 150, "hold": 1.6, "size": 84}), at("end", "comment"));
F(PF.M.htoday(at("end", "midnight"), "count", T.tot, {"dur": 2.1}), at("end", "midnight"));
F(PF.M.hchest(at("end", "heart"), null, T.tot, {"keep": true}), at("end", "heart"));
hero.blink(T.end + 1.2); if (T.tot - T.end > 3.2) hero.blink(T.end + 2.9);

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
env.metric("–", tc + 0.15);
