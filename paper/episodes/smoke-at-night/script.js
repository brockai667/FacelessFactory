// AUTO z compose.py: Smoke In Your House  (env room, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envRoom({ calLabel: "DAY", scene: "bed" });
document.getElementById("rm_gauges").style.display = "none";
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "pajamas", "hairStyle": "long", "hair": "#2b1a12", "suit": "#c0504d", "suitDark": "#9a3b39", "patch": "#f6c343", "pants": "#c0504d", "pantsDark": "#9a3b39", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#b97a4d", "skinDark": "#9a603a", "blush": "#d9737a"});
R.init({"face0": "sleepy", "arms0": [18, -18], "look0": [0, 0], "level0": 60, "accent": "#2a74b3", hero: hero, env: env });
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

// ===== HOOK (prvy snimok = posledny)
PF.M.handheld();
R.camSet("wide", 0); R.camHold(0.3);
PF.tl.fromTo("#hookIn", { scale: 1.55 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, 0);
R.setFace(0, "sleepy", 0); hero.look(0, 0, 0, 0);

PF.M.smroom((s0("hook") + 0.0), null, T.b1, {});
PF.M.smroom((s0("hook") + 0.15), "blare", T.b1, {});
PF.M.smroom(at("hook", "alarm"), "bolt", T.b1, {});
PF.M.smroom(at("hook", "screaming"), "blare", T.b1, {});
PF.M.smroom(at("hook", "air"), "smoke", T.b1, {});
PF.M.smroom(at("hook", "burnt"), "sniff", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : You could have less than two minutes, so here are four moves.
F("body", T.b1 + 0.1);
F(PF.M.smface(at("b1", "you"), "worried", s0("b2"), {}), at("b1", "you"));
F(PF.M.smtimer(at("b1", "less"), null, s0("b2"), {}), at("b1", "less"));
F(PF.M.smhero(at("b1", "minutes"), "lookup", s0("b2"), {}), at("b1", "minutes"));
F(PF.M.smslots(at("b1", "four"), null, s0("b2"), {}), at("b1", "four"));
F(PF.M.smhero(at("b1", "moves"), "nod", s0("b2"), {}), at("b1", "moves"));

// ===== : First, roll out of bed and crawl low, under the smoke.
F("body", T.b2 + 0.1);
F(PF.M.clear(at("b2", "first"), "smslots,look", s0("b3"), {}), at("b2", "first"));
F(PF.M.step(at("b2", "first"), 1, s0("b3"), {"text": "GET LOW"}), at("b2", "first"));
F(PF.M.smtimer(at("b2", "first"), "mini", s0("b3"), {}), at("b2", "first"));
F(PF.M.smroom(at("b2", "roll"), "roll", s0("b3"), {}), at("b2", "roll"));
F(PF.M.smcrawl(at("b2", "crawl"), null, s0("b3"), {}), at("b2", "crawl"));
F(PF.M.smcrawl(at("b2", "smoke"), "sink", s0("b3"), {}), at("b2", "smoke"));

// ===== : Second, touch the door with the back of your hand.
F("body", T.b3 + 0.1);
F(PF.M.step(at("b3", "second"), 2, s0("b4"), {"text": "BACK OF HAND"}), at("b3", "second"));
F(PF.M.smdoor(at("b3", "second"), null, s0("b4"), {}), at("b3", "second"));
F(PF.M.smdoor(at("b3", "touch"), "palm", s0("b4"), {}), at("b3", "touch"));
F(PF.M.smdoor(at("b3", "back"), "back", s0("b4"), {}), at("b3", "back"));
F(PF.M.smdoor(at("b3", "hand"), "touch", s0("b4"), {}), at("b3", "hand"));

// ===== : If it's hot, fire is behind it, so use your other way out.
F("body", T.b4 + 0.1);
F(PF.M.smdoor(at("b4", "hot"), "hot", s0("b5"), {}), at("b4", "hot"));
F(PF.M.smdoor(at("b4", "fire"), "fire", s0("b5"), {}), at("b4", "fire"));
F(PF.M.smdoor(at("b4", "so"), "x", s0("b5"), {}), at("b4", "so"));
F(PF.M.smroom(at("b4", "other"), "window", s0("b5"), {}), at("b4", "other"));

// ===== : Third, the move most people skip: close doors behind you.
F("body", T.b5 + 0.1);
F(PF.M.clear(at("b5", "third"), "smtimer", s0("b6"), {}), at("b5", "third"));
F(PF.M.step(at("b5", "third"), 3, s0("b6"), {"text": "CLOSE DOORS"}), at("b5", "third"));
F(PF.M.smplan(at("b5", "third"), null, s0("b6"), {}), at("b5", "third"));
F(PF.M.stamp(at("b5", "skip"), "MOST SKIP THIS", s0("b6"), {"y": 830, "size": 80, "hold": 0.8}), at("b5", "skip"));
F(PF.M.smplan(at("b5", "close"), "run", s0("b6"), {}), at("b5", "close"));

// ===== : In fire tests, a room behind a closed door stayed under one hundred degrees Fahrenheit, while open rooms passed one thousand.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "in"), "step", s0("b7"), {}), at("b6", "in"));
F(PF.M.smtest(at("b6", "in"), null, s0("b7"), {}), at("b6", "in"));
F(PF.M.smtest(at("b6", "closed"), "close", s0("b7"), {}), at("b6", "closed"));
F(PF.M.smtest(at("b6", "hundred"), "cool", s0("b7"), {}), at("b6", "hundred"));
F(PF.M.smtest(at("b6", "while"), "open", s0("b7"), {}), at("b6", "while"));
F(PF.M.smtest(at("b6", "passed"), "hot", s0("b7"), {"d": 0.3}), at("b6", "passed"));

// ===== : Fourth, once you're out, stay out.
F("body", T.b7 + 0.1);
F(PF.M.step(at("b7", "fourth"), 4, s0("end"), {"text": "STAY OUT"}), at("b7", "fourth"));
F(PF.M.smtest(at("b7", "fourth"), "four", s0("end"), {}), at("b7", "fourth"));
F(PF.M.smlawn(at("b7", "once"), null, s0("end"), {}), at("b7", "once"));
F(PF.M.smlawn(at("b7", "stay"), "stop", s0("end"), {}), at("b7", "stay"));

// ===== KONIEC: Now let that alarm scream, because you know the four moves.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "now"), "smlawn,step,smsmoke,smtest,smdoor,smwin,look", T.tot, {}), at("end", "now"));
F(PF.M.smroom(at("end", "now"), "back", T.tot, {}), at("end", "now"));
F(PF.M.smroom(at("end", "scream"), "blare", T.tot, {}), at("end", "scream"));
F(PF.M.smhero(at("end", "know"), "nod", T.tot, {}), at("end", "know"));
F(PF.M.smdeck(at("end", "four"), null, T.tot, {}), at("end", "four"));
F(PF.M.smroom(at("end", "moves"), "outro", T.tot, {}), at("end", "moves"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
env.metric("–", tc + 0.15);
