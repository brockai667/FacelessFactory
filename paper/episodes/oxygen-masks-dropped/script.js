// AUTO z compose.py: The Oxygen Masks Just Dropped  (env room, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envRoom({ calLabel: "DAY", scene: "couch" });
document.getElementById("rm_gauges").style.display = "none";
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "suit", "hairStyle": "long", "hair": "#8a3b1e", "suit": "#6a3d8f", "suitDark": "#4f2c6c", "patch": "#f6c343", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#f1c9a5", "skinDark": "#dca87f", "blush": "#f2a0a0", "lashes": true});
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

PF.M.cabin((s0("hook") + 0.0), "drop", T.b1, {});
PF.M.cguess((s0("hook") + 0.0), null, T.b1, {});
PF.M.cface((s0("hook") + 0.15), "shocked", T.b1, {"look": [10, -12]});
PF.M.cabin(at("hook", "masks"), "cam", T.b1, {"s": 1.12, "x": 560, "y": 990, "d": 0.45});
PF.M.cabin(at("hook", "dropped"), "swing", T.b1, {"amp": 14});
PF.M.cabin(at("hook", "front"), "cam", T.b1, {"s": 1.2, "x": 600, "y": 1000});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : You're at thirty five thousand feet, and the cabin just lost pressure.
F("body", T.b1 + 0.1);
F(PF.M.cabin(at("b1", "thirty"), "alt", s0("b2"), {}), at("b1", "thirty"));
F(PF.M.cabin(at("b1", "thousand"), "cam", s0("b2"), {"s": 1.14, "x": 560, "y": 1000, "d": 0.6}), at("b1", "thousand"));
F(PF.M.cabin(at("b1", "feet"), "flicker", s0("b2"), {"n": 2}), at("b1", "feet"));
F(PF.M.cabin(at("b1", "cabin"), "flicker", s0("b2"), {}), at("b1", "cabin"));
F(PF.M.cabin(at("b1", "lost"), "fog", s0("b2"), {}), at("b1", "lost"));
F(PF.M.cabin(at("b1", "pressure"), "cam", s0("b2"), {"s": 1.06, "x": 528, "y": 980, "d": 0.3}), at("b1", "pressure"));

// ===== : Guess how many seconds you have before you can't help yourself anymore.
F("body", T.b2 + 0.1);
F(PF.M.cguess(at("b2", "guess"), "pulse", s0("b3"), {}), at("b2", "guess"));
F(PF.M.cguess(at("b2", "seconds"), "run", s0("b3"), {}), at("b2", "seconds"));
F(PF.M.cabin(at("b2", "before"), "cam", s0("b3"), {"s": 1.3, "x": 545, "y": 990}), at("b2", "before"));
F(PF.M.cabin(at("b2", "help"), "dim", s0("b3"), {}), at("b2", "help"));
F(PF.M.cface(at("b2", "anymore"), "tired", s0("b3"), {"look": [0, 0]}), at("b2", "anymore"));

// ===== : Normally, at this height, it's about thirty seconds to a minute.
F("body", T.b3 + 0.1);
F(PF.M.clear(at("b3", "normally"), "cdim,face", s0("b4"), {}), at("b3", "normally"));
F(PF.M.cabin(at("b3", "height"), "swing", s0("b4"), {"amp": 6}), at("b3", "height"));
F(PF.M.cguess(at("b3", "thirty"), "avg", s0("b4"), {}), at("b3", "thirty"));
F(PF.M.cguess(at("b3", "minute"), "pulse", s0("b4"), {}), at("b3", "minute"));

// ===== : But after a sudden loss of pressure, it can drop to fifteen to thirty seconds.
F("body", T.b4 + 0.1);
F(PF.M.clear(at("b4", "but"), "calt", s0("b5"), {}), at("b4", "but"));
F(PF.M.cguess(at("b4", "sudden"), "snap", s0("b5"), {}), at("b4", "sudden"));
F(PF.M.cabin(at("b4", "pressure"), "flicker", s0("b5"), {}), at("b4", "pressure"));
F(PF.M.cface(at("b4", "drop"), "shocked", s0("b5"), {}), at("b4", "drop"));
F(PF.M.stamp(at("b4", "fifteen"), "15–30|SECONDS", s0("b5"), {"y": 250, "size": 92, "hold": 1.4}), at("b4", "fifteen"));
F(PF.M.cabin(at("b4", "fifteen"), "cam", s0("b5"), {"s": 1.16, "x": 540, "y": 1000}), at("b4", "fifteen"));

// ===== : The scary part: you might feel fine.
F("body", T.b5 + 0.1);
F(PF.M.cabin(at("b5", "scary"), "warn", s0("b6"), {}), at("b5", "scary"));
F(PF.M.cabin(at("b5", "might"), "cam", s0("b6"), {"s": 1.3, "x": 545, "y": 990}), at("b5", "might"));
F(PF.M.cface(at("b5", "feel"), "smile", s0("b6"), {}), at("b5", "feel"));
F(PF.M.cface(at("b5", "fine"), "happy", s0("b6"), {}), at("b5", "fine"));

// ===== : In altitude chamber tests, some people felt great but couldn't write their own name.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "in"), "cwarn,face", s0("b7"), {}), at("b6", "in"));
F(PF.M.cguess(at("b6", "in"), "hide", s0("b7"), {}), at("b6", "in"));
F(PF.M.ccham(at("b6", "altitude"), null, s0("b7"), {}), at("b6", "altitude"));
F(PF.M.ccham(at("b6", "great"), "great", s0("b7"), {}), at("b6", "great"));
F(PF.M.ccham(at("b6", "write"), "write", s0("b7"), {}), at("b6", "write"));
F(PF.M.ccham(at("b6", "name"), "name", s0("b7"), {}), at("b6", "name"));

// ===== : That's hypoxia, and the brain is the first part to show it, usually as bad judgment.
F("body", T.b7 + 0.1);
F(PF.M.chypo(at("b7", "hypoxia"), null, s0("b8"), {}), at("b7", "hypoxia"));
F(PF.M.chypo(at("b7", "brain"), "brain", s0("b8"), {}), at("b7", "brain"));
F(PF.M.chypo(at("b7", "first"), "first", s0("b8"), {}), at("b7", "first"));
F(PF.M.chypo(at("b7", "bad"), "scale", s0("b8"), {}), at("b7", "bad"));

// ===== : So don't wait to see how you feel. Pull the mask on right away.
F("body", T.b8 + 0.1);
F(PF.M.clear(at("b8", "so"), "chypo", s0("end"), {}), at("b8", "so"));
F(PF.M.cguess(at("b8", "so"), "show", s0("end"), {}), at("b8", "so"));
F(PF.M.stamp(at("b8", "dont"), "DON'T WAIT", s0("end"), {"y": 250, "size": 96, "hold": 1.0}), at("b8", "dont"));
F(PF.M.cguess(at("b8", "wait"), "run", s0("end"), {}), at("b8", "wait"));
F(PF.M.cwear(at("b8", "pull"), null, s0("end"), {}), at("b8", "pull"));
F(PF.M.cguess(at("b8", "right"), "freeze", s0("end"), {}), at("b8", "right"));

// ===== KONIEC: Comment your guess. The masks just dropped. You have seconds. Mask first.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "comment"), "face,clook,cwarn,cdim", T.tot, {}), at("end", "comment"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|YOUR GUESS", T.tot, {"y": 250, "size": 84, "hold": 1.6}), at("end", "comment"));
F(PF.M.cabin(at("end", "dropped"), "swing", T.tot, {"amp": 10}), at("end", "dropped"));
F(PF.M.cguess(at("end", "seconds"), "pulse", T.tot, {}), at("end", "seconds"));
F(PF.M.cwear(at("end", "mask"), "pulse", T.tot, {}), at("end", "mask"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
env.metric("–", tc + 0.15);
