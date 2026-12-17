// AUTO z compose.py: Your Tree Is On Fire  (env room, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envRoom({ calLabel: "DAY", scene: "couch" });
document.getElementById("rm_gauges").style.display = "none";
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "tshirt", "hairStyle": "curly", "hair": "#7a4a26", "suit": "#b3262e", "suitDark": "#8a1c23", "patch": "#f6c343", "pants": "#2f3b5a", "pantsDark": "#222b44", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#f1c9a5", "skinDark": "#dca87f", "blush": "#f2a0a0"});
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

// ===== HOOK (prvy snimok = posledny)
PF.M.handheld();
R.camSet("wide", 0); PF.CAM(1.05, 560, 920, 0, T.b1 - 0.05, "sine.inOut"); R.camHold(T.b1 - 0.05);
R.setFace(0, "smile", 0); hero.look(0, 0, 0, 0);

PF.M.xfroom((s0("hook") + 0.0), null, T.b1, {});
PF.M.xfroom(at("hook", "catches"), "spark", T.b1, {});
PF.M.xfhero(at("hook", "fire"), "look", T.b1, {});
PF.M.xfhero(at("hook", "burns"), "shock", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : Pick one. A, under one minute. B, about ten minutes.
F("body", T.b1 + 0.1);
F(PF.M.choice(at("b1", "a"), "A", s0("b2"), {"text": "<span style=\"font-size:62px\">UNDER 1 MIN</span>"}), at("b1", "a"));
F(PF.M.choice(at("b1", "b"), "B", s0("b2"), {"text": "<span style=\"font-size:62px\">10 MINUTES</span>"}), at("b1", "b"));
hero.blink(T.b1 + 1.2); if (s0("b2") - T.b1 > 3.2) hero.blink(T.b1 + 2.9);

// ===== : It's A. A dry tree bursts into flames in under seven seconds.
F("body", T.b2 + 0.1);
F(PF.M.pick(at("b2", "its"), "A", s0("b3"), {"mark": "ok"}), at("b2", "its"));
F(PF.M.choice(at("b2", "dry"), "small", s0("b3"), {}), at("b2", "dry"));
F(PF.M.xfroom(at("b2", "bursts"), "burst", s0("b3"), {}), at("b2", "bursts"));
F(PF.M.stamp(at("b2", "seven"), "7 SECONDS", s0("b3"), {"y": 1180, "size": 96, "hold": 0.9}), at("b2", "seven"));

// ===== : Flames hit the ceiling, and hot smoke rolls across the room.
F("body", T.b3 + 0.1);
F(PF.M.choice(at("b3", "flames"), "off", s0("b4"), {}), at("b3", "flames"));
F(PF.M.xfhero(at("b3", "ceiling"), "look", s0("b4"), {"face": "shocked"}), at("b3", "ceiling"));
F(PF.M.xfroom(at("b3", "smoke"), "ceil", s0("b4"), {}), at("b3", "smoke"));

// ===== : In one test, the whole room was ablaze in under a minute.
F("body", T.b4 + 0.1);
F(PF.M.xfhero(at("b4", "whole"), "shock", s0("b5"), {}), at("b4", "whole"));
F(PF.M.xfroom(at("b4", "ablaze"), "blaze", s0("b5"), {}), at("b4", "ablaze"));
F(PF.M.stamp(at("b4", "under"), "UNDER 1 MINUTE", s0("b5"), {"y": 1180, "size": 88, "hold": 1.0}), at("b4", "under"));

// ===== : At eye level, the air can reach six hundred degrees.
F("body", T.b5 + 0.1);
F(PF.M.xfhero(at("b5", "eye"), "look", s0("b6"), {}), at("b5", "eye"));
F(PF.M.xfheat(at("b5", "eye"), null, s0("b6"), {}), at("b5", "eye"));

// ===== : So don't fight it. Get out, and close the door behind you.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "so"), "xfheat", s0("b7"), {}), at("b6", "so"));
F(PF.M.stamp(at("b6", "fight"), "DON'T FIGHT IT", s0("b7"), {"y": 1180, "size": 88, "hold": 0.7}), at("b6", "fight"));
F(PF.M.xfhero(at("b6", "get"), "run", s0("b7"), {}), at("b6", "get"));
F(PF.M.xfdoor(at("b6", "close"), null, s0("b7"), {}), at("b6", "close"));

// ===== : Then call nine one one from outside, and stay out.
F("body", T.b7 + 0.1);
F(PF.M.xfout(at("b7", "then"), null, s0("end"), {}), at("b7", "then"));
F(PF.M.clear(at("b7", "then"), "xfdoor,xfpose", s0("end"), {}), at("b7", "then"));
F(PF.M.xfout(at("b7", "call"), "call", s0("end"), {}), at("b7", "call"));
F(PF.M.stamp(at("b7", "stay"), "STAY OUT", s0("end"), {"y": 1180, "size": 96, "hold": 0.8}), at("b7", "stay"));

// ===== KONIEC: Under a minute. So water your tree every day, before it catches.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "under"), "xfcall,xfout,xfface,xfdoor,xfpose,xfsmoke,xffire,xfheat", T.tot, {}), at("end", "under"));
F(PF.M.xfwater(at("end", "water"), null, T.tot, {}), at("end", "water"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
env.metric("–", tc + 0.15);
