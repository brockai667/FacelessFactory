// AUTO z compose.py: Someone Just Collapsed  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "road" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "hoodie", "hairStyle": "short", "hair": "#3a2a1e", "suit": "#2f9e6a", "suitDark": "#237a51", "patch": "#f6c343", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#f1c9a5", "skinDark": "#dca87f", "blush": "#f2a0a0", "glasses": true});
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

PF.M.cprst((s0("hook") + 0.0), null, T.b1, {"open": 1});
PF.M.cprst(at("hook", "stranger"), "sway", T.b1, {});
PF.M.cprst(at("hook", "you"), "fall", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : First, call nine one one, or make someone else call.
F("body", T.b1 + 0.1);
F(PF.M.step(at("b1", "first"), 1, s0("b2"), {"text": "CALL 911", "y": 112}), at("b1", "first"));
F(PF.M.cprst(at("b1", "first"), "move", s0("b2"), {"wide": 1}), at("b1", "first"));
F(PF.M.cprst(at("b1", "call"), "phone", s0("b2"), {}), at("b1", "call"));
F(PF.M.cprst(at("b1", "nine"), "cam", s0("b2"), {"s": 1.2, "x": 560, "y": 1100, "dur": 0.25}), at("b1", "nine"));
F(PF.M.cprst(at("b1", "or"), "back", s0("b2"), {}), at("b1", "or"));
F(PF.M.cprst(at("b1", "make"), "point", s0("b2"), {}), at("b1", "make"));

// ===== : Your hands can double their chance. Put them on a table and tap the beat with me.
F("body", T.b2 + 0.1);
F(PF.M.cprst(at("b2", "hands"), "hands", s0("b3"), {"key": "b2", "back": "chance"}), at("b2", "hands"));
F(PF.M.stamp(at("b2", "double"), "x2 CHANCE", s0("b3"), {"hold": 1.0}), at("b2", "double"));
F(PF.M.cprtab(at("b2", "put"), null, s0("b3"), {}), at("b2", "put"));
F(PF.M.cprtab(at("b2", "table"), "hands", s0("b3"), {}), at("b2", "table"));
F(PF.M.cprtab(at("b2", "tap"), "tap", s0("b3"), {"jolt": 1}), at("b2", "tap"));
F(PF.M.cprtab(at("b2", "beat"), "metro", s0("b3"), {}), at("b2", "beat"));

// ===== : One, two, three, four, five, six, seven, eight.
F("body", T.b3 + 0.1);
F(PF.M.cprtab(at("b3", "one"), "count", s0("b4"), {"key": "b3"}), at("b3", "one"));

// ===== : That's the speed: a hundred to a hundred twenty pushes a minute.
F("body", T.b4 + 0.1);
F(PF.M.cprtab((s0("b4") + 0.0), "tempo", s0("b5"), {}), (s0("b4") + 0.0));
F(PF.M.cprtab(at("b4", "speed"), "dial", s0("b5"), {}), at("b4", "speed"));
F(PF.M.cprtab(at("b4", "hundred"), "lo", s0("b5"), {}), at("b4", "hundred"));
F(PF.M.cprtab(at("b4", "twenty"), "hi", s0("b5"), {}), at("b4", "twenty"));
F(PF.M.cprtab(at("b4", "minute"), "min", s0("b5"), {}), at("b4", "minute"));

// ===== : On a real person, push hard and fast in the center of the chest.
F("body", T.b5 + 0.1);
F(PF.M.cprch(at("b5", "on"), null, s0("b6"), {}), at("b5", "on"));
F(PF.M.cprch(at("b5", "real"), "tag", s0("b6"), {}), at("b5", "real"));
F(PF.M.cprch(at("b5", "push"), "press", s0("b6"), {}), at("b5", "push"));
F(PF.M.cprch(at("b5", "fast"), "chip", s0("b6"), {}), at("b5", "fast"));
F(PF.M.cprch(at("b5", "center"), "target", s0("b6"), {}), at("b5", "center"));

// ===== : At least two inches deep, then let it come back up.
F("body", T.b6 + 0.1);
F(PF.M.cprch((s0("b6") + 0.0), "push", s0("b7"), {"clean": "cprtag,cprtgt"}), (s0("b6") + 0.0));
F(PF.M.cprch(at("b6", "at"), "inset", s0("b7"), {}), at("b6", "at"));
F(PF.M.cprch(at("b6", "two"), "deep", s0("b7"), {}), at("b6", "two"));
F(PF.M.cprch(at("b6", "back"), "back", s0("b7"), {}), at("b6", "back"));

// ===== : No mouth to mouth needed, just your hands.
F("body", T.b7 + 0.1);
F(PF.M.cprch((s0("b7") + 0.0), "push", s0("b8"), {}), (s0("b7") + 0.0));
F(PF.M.clear(at("b7", "no"), "cprin", s0("b8"), {}), at("b7", "no"));
F(PF.M.cprch(at("b7", "no"), "lips", s0("b8"), {}), at("b7", "no"));
F(PF.M.cprch(at("b7", "mouth"), "x", s0("b8"), {}), at("b7", "mouth"));
F(PF.M.cprch(at("b7", "needed"), "lipsoff", s0("b8"), {}), at("b7", "needed"));
F(PF.M.cprch(at("b7", "hands"), "glow", s0("b8"), {}), at("b7", "hands"));

// ===== : Starting right away can double or triple the chance of survival.
F("body", T.b8 + 0.1);
F(PF.M.cprsv(at("b8", "starting"), null, s0("end"), {}), at("b8", "starting"));
F(PF.M.cprsv(at("b8", "right"), "now", s0("end"), {}), at("b8", "right"));
F(PF.M.cprsv(at("b8", "double"), "x2", s0("end"), {}), at("b8", "double"));
F(PF.M.cprsv(at("b8", "triple"), "x3", s0("end"), {}), at("b8", "triple"));
F(PF.M.cprsv(at("b8", "survival"), "glow", s0("end"), {}), at("b8", "survival"));

// ===== KONIEC: Tapped along? Comment DONE. And if a stranger collapses next to you, call, then push to the beat.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "tapped"), "cprsv,cprglow,cprlip,cprin,cprch,cprtab,cprsign,face,look,cprhd", T.tot, {}), at("end", "tapped"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|DONE", T.tot, {"y": 1000, "hold": 1.3, "size": 84}), at("end", "comment"));
F(PF.M.cprst(at("end", "call"), "ephone", T.tot, {}), at("end", "call"));
F(PF.M.cprst(at("end", "push"), "ering", T.tot, {}), at("end", "push"));
F(PF.M.cprst(at("end", "beat"), "emetro", T.tot, {}), at("end", "beat"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
