// AUTO z compose.py: Flood On The Road  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "road" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "suit", "hairStyle": "bun", "hair": "#1b1210", "suit": "#e8b82e", "suitDark": "#c4961c", "patch": "#f6c343", "pants": "#3b4a5e", "pantsDark": "#2b384a", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#7f5033", "skinDark": "#653d24", "blush": "#c0626a"});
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

PF.M.fdroad((s0("hook") + 0.0), null, T.b1, {"zoom": 1.2, "zdel": 0.45, "hold": 0.6});
PF.M.fdnum((s0("hook") + 0.0), "guess", T.b1, {"hideHook": 1});
PF.M.fdroad(at("hook", "road"), "surge", T.b1, {});
PF.M.fdroad(at("hook", "disappears"), "flash", T.b1, {});
PF.M.fdroad(at("hook", "rushing"), "brake", T.b1, {"zoom": 1.25, "hold": 0.55});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : It looks shallow, so guess how many inches of moving water can carry your car away.
F("body", T.b1 + 0.1);
F(PF.M.fdroad(at("b1", "shallow"), "shallow", s0("b2"), {"zoom": 1.18, "hold": 1.05, "zx": 1080, "zy": 900}), at("b1", "shallow"));
F(PF.M.fdnum(at("b1", "guess"), "guess", s0("b2"), {}), at("b1", "guess"));
F(PF.M.fdroad(at("b1", "how"), "slider", s0("b2"), {}), at("b1", "how"));
F(PF.M.fdroad(at("b1", "inches"), "ticks", s0("b2"), {"zoom": 1.18, "hold": 1.0, "zx": 1080, "zy": 900}), at("b1", "inches"));
F(PF.M.fdroad(at("b1", "carry"), "rock", s0("b2"), {}), at("b1", "carry"));

// ===== : Six inches of fast water can knock an adult off their feet.
F("body", T.b2 + 0.1);
F(PF.M.clear(at("b2", "six"), "fdsh,fdgs,fdsurge", s0("b3"), {}), at("b2", "six"));
F(PF.M.fdwade(at("b2", "six"), null, s0("b3"), {}), at("b2", "six"));
F(PF.M.fdnum(at("b2", "six"), 6, s0("b3"), {}), at("b2", "six"));
F(PF.M.fdwade(at("b2", "fast"), "fast", s0("b3"), {}), at("b2", "fast"));
F(PF.M.fdwade(at("b2", "knock"), "knock", s0("b3"), {}), at("b2", "knock"));

// ===== : Just twelve inches of rushing water can carry away most cars.
F("body", T.b3 + 0.1);
F(PF.M.fddepth(at("b3", "just"), null, s0("b4"), {}), at("b3", "just"));
F(PF.M.fddepth(at("b3", "twelve"), "rise", s0("b4"), {}), at("b3", "twelve"));
F(PF.M.fdnum(at("b3", "twelve"), 12, s0("b4"), {}), at("b3", "twelve"));
F(PF.M.fddepth(at("b3", "carry"), "lift", s0("b4"), {}), at("b3", "carry"));
F(PF.M.fddepth(at("b3", "most"), "drift", s0("b4"), {}), at("b3", "most"));

// ===== : Twelve inches, about the length of a ruler.
F("body", T.b4 + 0.1);
F(PF.M.fdnum(at("b4", "twelve"), "pulse", s0("b5"), {}), at("b4", "twelve"));
F(PF.M.fddepth(at("b4", "length"), "ruler", s0("b5"), {}), at("b4", "length"));
F(PF.M.fddepth(at("b4", "ruler"), "measure", s0("b5"), {}), at("b4", "ruler"));

// ===== : Two feet can carry away SUVs and trucks.
F("body", T.b5 + 0.1);
F(PF.M.fddepth(at("b5", "two"), "two", s0("b6"), {}), at("b5", "two"));
F(PF.M.fdnum(at("b5", "two"), "2ft", s0("b6"), {}), at("b5", "two"));
F(PF.M.fddepth(at("b5", "suvs"), "suv", s0("b6"), {}), at("b5", "suvs"));
F(PF.M.fddepth(at("b5", "trucks"), "truck", s0("b6"), {}), at("b5", "trucks"));

// ===== : And the road under that water may have already collapsed.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "and"), "fdnum,fdhook", s0("b7"), {}), at("b6", "and"));
F(PF.M.fddepth(at("b6", "road"), "pan", s0("b7"), {}), at("b6", "road"));
F(PF.M.fddepth(at("b6", "under"), "xray", s0("b7"), {}), at("b6", "under"));
F(PF.M.fddepth(at("b6", "already"), "crack", s0("b7"), {}), at("b6", "already"));
F(PF.M.fddepth(at("b6", "collapsed"), "collapse", s0("b7"), {}), at("b6", "collapsed"));

// ===== : Over half of flood drownings happen when someone drives into flood water.
F("body", T.b7 + 0.1);
F(PF.M.fdbar(at("b7", "over"), null, s0("b8"), {}), at("b7", "over"));
F(PF.M.fdbar(at("b7", "half"), "half", s0("b8"), {}), at("b7", "half"));
F(PF.M.fdbar(at("b7", "drives"), "car", s0("b8"), {}), at("b7", "drives"));
F(PF.M.fdbar(at("b7", "water"), "wave", s0("b8"), {}), at("b7", "water"));

// ===== : So turn around, and never drive around the barriers.
F("body", T.b8 + 0.1);
F(PF.M.fdtop(at("b8", "so"), null, s0("end"), {}), at("b8", "so"));
F(PF.M.fdtop(at("b8", "turn"), "uturn", s0("end"), {}), at("b8", "turn"));
F(PF.M.fdtop(at("b8", "never"), "barrier", s0("end"), {}), at("b8", "never"));
F(PF.M.fdtop(at("b8", "drive"), "path", s0("end"), {}), at("b8", "drive"));
F(PF.M.fdtop(at("b8", "barriers"), "x", s0("end"), {}), at("b8", "barriers"));

// ===== KONIEC: Guessed close? Comment your number. And when the road disappears under water, turn around, don't drown.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "guessed"), "fdnum,fdtop,fdbar,fddp,wade,fdsh,fdgs,look,face", T.tot, {}), at("end", "guessed"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|YOUR NUMBER", T.tot, {"y": 1000, "hold": 1.3, "size": 80}), at("end", "comment"));
F(PF.M.fdroad(at("end", "road"), "surge", T.tot, {}), at("end", "road"));
F(PF.M.fdroad(at("end", "turn"), "uturn", T.tot, {}), at("end", "turn"));
F(PF.M.stamp(at("end", "around"), "TURN AROUND|DON'T DROWN", T.tot, {"y": 250, "size": 80, "hold": 1.2}), at("end", "around"));
F(PF.M.fdroad(at("end", "drown"), "go", T.tot, {}), at("end", "drown"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
