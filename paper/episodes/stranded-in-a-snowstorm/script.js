// AUTO z compose.py: Stranded In A Snowstorm  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "road" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "hoodie", "hairStyle": "curly", "hair": "#16100c", "suit": "#d9a21e", "suitDark": "#a87a10", "patch": "#f6c343", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#7f5033", "skinDark": "#653d24", "blush": "#c0626a"});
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
R.camSet("wide", 0); R.camHold(0.3);
PF.tl.fromTo("#hookIn", { scale: 1.55 }, { scale: 1, duration: 0.3, ease: "back.out(2.4)", immediateRender: false }, 0);
R.setFace(0, "worried", 0); hero.look(0, 0, 0, 0);

PF.M.snowcar((s0("hook") + 0.0), null, T.b1, {});
PF.M.snowcar((s0("hook") + 0.0), "open", T.b1, {});
PF.M.snowcar(at("hook", "just"), "cam", T.b1, {"s": 1.22, "x": 330, "y": 1230});
PF.M.snowcar(at("hook", "stuck"), "spin", T.b1, {});
PF.M.sface(at("hook", "stuck"), "shocked", T.b1, {});
PF.M.snowcar(at("hook", "snowstorm"), "gust", T.b1, {"out": true});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : Snow keeps piling up, and walking for help feels smart.
F("body", T.b1 + 0.1);
F(PF.M.snowcar(at("b1", "snow"), "cam", s0("b2"), {"s": 1.25, "x": 700, "y": 1180}), at("b1", "snow"));
F(PF.M.snowcar(at("b1", "keeps"), "pile", s0("b2"), {}), at("b1", "keeps"));
F(PF.M.snowcar(at("b1", "piling"), "cam", s0("b2"), {"s": 1.0, "x": 540, "y": 960, "d": 0.3}), at("b1", "piling"));
F(PF.M.snowcar(at("b1", "walking"), "door", s0("b2"), {}), at("b1", "walking"));
F(PF.M.snowcar(at("b1", "feels"), "cam", s0("b2"), {"s": 1.4, "x": 200, "y": 1080}), at("b1", "feels"));
F(PF.M.sface(at("b1", "smart"), "smile", s0("b2"), {}), at("b1", "smart"));

// ===== : Don't, save these four steps instead.
F("body", T.b2 + 0.1);
F(PF.M.snowcar(at("b2", "dont"), "x", s0("b3"), {}), at("b2", "dont"));
F(PF.M.sface(at("b2", "dont"), "shocked", s0("b3"), {}), at("b2", "dont"));
F(PF.M.sslots(at("b2", "save"), "", s0("b3"), {}), at("b2", "save"));
F(PF.M.snowcar(at("b2", "these"), "cam", s0("b3"), {"s": 1.3, "x": 540, "y": 980}), at("b2", "these"));
F(PF.M.sslots(at("b2", "instead"), "all", s0("b3"), {}), at("b2", "instead"));
F(PF.M.snowcar(at("b2", "instead"), "cam", s0("b3"), {"s": 1.0, "x": 540, "y": 960, "d": 0.3}), at("b2", "instead"));

// ===== : One, stay in the car. Out in wind-driven snow, you get lost fast.
F("body", T.b3 + 0.1);
F(PF.M.step(at("b3", "one"), 1, s0("b4"), {"text": "STAY IN THE CAR", "y": 112}), at("b3", "one"));
F(PF.M.sslots(at("b3", "one"), "1", s0("b4"), {}), at("b3", "one"));
F(PF.M.swhite(at("b3", "out"), null, s0("b4"), {}), at("b3", "out"));
F(PF.M.swhite(at("b3", "lost"), "lost", s0("b4"), {}), at("b3", "lost"));
hero.blink(T.b3 + 1.2); if (s0("b4") - T.b3 > 3.2) hero.blink(T.b3 + 2.9);

// ===== : Two, clear the snow from your exhaust pipe, so poison gas can't build up inside.
F("body", T.b4 + 0.1);
F(PF.M.step(at("b4", "two"), 2, s0("b5"), {"text": "CLEAR THE PIPE", "y": 112}), at("b4", "two"));
F(PF.M.sslots(at("b4", "two"), "2", s0("b5"), {}), at("b4", "two"));
F(PF.M.spipe(at("b4", "clear"), null, s0("b5"), {}), at("b4", "clear"));
F(PF.M.spipe(at("b4", "exhaust"), "dig", s0("b5"), {}), at("b4", "exhaust"));
F(PF.M.spipe(at("b4", "poison"), "gas", s0("b5"), {}), at("b4", "poison"));
F(PF.M.spipe(at("b4", "cant"), "x", s0("b5"), {}), at("b4", "cant"));
hero.blink(T.b4 + 1.2); if (s0("b5") - T.b4 > 3.2) hero.blink(T.b4 + 2.9);

// ===== : Three, run the engine about ten minutes each hour for heat, with a window open a little.
F("body", T.b5 + 0.1);
F(PF.M.step(at("b5", "three"), 3, s0("b6"), {"text": "10 MIN / HOUR", "y": 112}), at("b5", "three"));
F(PF.M.sslots(at("b5", "three"), "3", s0("b6"), {}), at("b5", "three"));
F(PF.M.snowcar(at("b5", "engine"), "heat", s0("b6"), {}), at("b5", "engine"));
F(PF.M.sclock(at("b5", "engine"), null, s0("b6"), {}), at("b5", "engine"));
F(PF.M.sclock(at("b5", "ten"), "fill", s0("b6"), {}), at("b5", "ten"));
F(PF.M.snowcar(at("b5", "window"), "window", s0("b6"), {}), at("b5", "window"));

// ===== : Four, make yourself easy to find.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "four"), "sclock,swin,swarm,face", s0("b7"), {}), at("b6", "four"));
F(PF.M.step(at("b6", "four"), 4, s0("b7"), {"text": "BE SEEN", "y": 112}), at("b6", "four"));
F(PF.M.sslots(at("b6", "four"), "4", s0("b7"), {}), at("b6", "four"));
F(PF.M.saerial(at("b6", "make"), null, s0("b7"), {}), at("b6", "make"));
F(PF.M.saerial(at("b6", "easy"), "find", s0("b7"), {}), at("b6", "easy"));
hero.blink(T.b6 + 1.2); if (s0("b7") - T.b6 > 3.2) hero.blink(T.b6 + 2.9);

// ===== : Tie a bright cloth to the antenna, and turn on the dome light at night while the engine runs.
F("body", T.b7 + 0.1);
F(PF.M.clear(at("b7", "tie"), "saerial", s0("b8"), {}), at("b7", "tie"));
F(PF.M.snowcar(at("b7", "bright"), "cloth", s0("b8"), {}), at("b7", "bright"));
F(PF.M.snowcar(at("b7", "dome"), "dome", s0("b8"), {}), at("b7", "dome"));
F(PF.M.sface(at("b7", "night"), "smile", s0("b8"), {}), at("b7", "night"));
F(PF.M.snowcar(at("b7", "engine"), "runs", s0("b8"), {}), at("b7", "engine"));

// ===== : When the snow stops, raise the hood.
F("body", T.b8 + 0.1);
F(PF.M.snowcar(at("b8", "snow"), "stop", s0("end"), {}), at("b8", "snow"));
F(PF.M.snowcar(at("b8", "raise"), "hood", s0("end"), {}), at("b8", "raise"));
F(PF.M.snowcar(at("b8", "hood"), "plow", s0("end"), {}), at("b8", "hood"));

// ===== KONIEC: Comment the step you'd forget. Your car just got stuck in a snowstorm. Stay in it, and make it easy to spot.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "comment"), "step,face,look", T.tot, {}), at("end", "comment"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|1, 2, 3 OR 4", T.tot, {"y": 300, "size": 84, "hold": 1.6}), at("end", "comment"));
F(PF.M.sslots(at("end", "forget"), "all", T.tot, {}), at("end", "forget"));
F(PF.M.clear(at("end", "snowstorm"), "sstop", T.tot, {}), at("end", "snowstorm"));
F(PF.M.sslots(at("end", "stay"), "p1", T.tot, {}), at("end", "stay"));
F(PF.M.sslots(at("end", "spot"), "p4", T.tot, {}), at("end", "spot"));
hero.blink(T.end + 1.2); if (T.tot - T.end > 3.2) hero.blink(T.end + 2.9);

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
