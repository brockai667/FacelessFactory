// AUTO z compose.py: You Just Fell Through Ice  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "meadow" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "suit", "hairStyle": "cap", "hair": "#4a3226", "suit": "#2e8a57", "suitDark": "#1f6640", "patch": "#f6c343", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#b97a4d", "skinDark": "#9a603a", "blush": "#d9737a", "capColor": "#f08a2b"});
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

PF.M.ice((s0("hook") + 0.0), "", T.b1, {});
PF.M.ice((s0("hook") + 0.0), "open", T.b1, {});
PF.M.iface((s0("hook") + 0.9), "shocked", T.b1, {});
PF.M.ice((s0("hook") + 0.9), "crack", T.b1, {});
PF.M.ice((s0("hook") + 1.69), "cam", T.b1, {"s": 1.22, "x": 540, "y": 880, "d": 0.5});
PF.M.ice((s0("hook") + 2.04), "dunk", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : Every way out looks the same, but only one has ice that already held you.
F("body", T.b1 + 0.1);
F(PF.M.clear(at("b1", "every"), "face", s0("b2"), {}), at("b1", "every"));
F(PF.M.imap(at("b1", "every"), "", s0("b2"), {}), at("b1", "every"));
F(PF.M.imap(at("b1", "way"), "arrows", s0("b2"), {}), at("b1", "way"));
F(PF.M.imap(at("b1", "same"), "same", s0("b2"), {}), at("b1", "same"));
F(PF.M.imap(at("b1", "but"), "tease", s0("b2"), {}), at("b1", "but"));
F(PF.M.imap(at("b1", "already"), "trail", s0("b2"), {}), at("b1", "already"));
hero.blink(T.b1 + 1.2); if (s0("b2") - T.b1 > 3.2) hero.blink(T.b1 + 2.9);

// ===== : Do this with me, right where you're sitting.
F("body", T.b2 + 0.1);
F(PF.M.clear(at("b2", "do"), "imap", s0("b3"), {}), at("b2", "do"));
F(PF.M.icouch(at("b2", "do"), "", s0("b3"), {}), at("b2", "do"));
F(PF.M.ice(at("b2", "right"), "cam", s0("b3"), {"s": 1.4, "x": 548, "y": 800, "d": 0.25}), at("b2", "right"));
F(PF.M.icouch(at("b2", "sitting"), "sit", s0("b3"), {}), at("b2", "sitting"));

// ===== : One, point behind you. Turn back the way you came, that ice is likely the strongest.
F("body", T.b3 + 0.1);
F(PF.M.icouch(at("b3", "one"), "1", s0("b4"), {}), at("b3", "one"));
F(PF.M.icouch(at("b3", "point"), "point", s0("b4"), {}), at("b3", "point"));
F(PF.M.ice(at("b3", "behind"), "turn", s0("b4"), {}), at("b3", "behind"));
F(PF.M.ice(at("b3", "came"), "steps", s0("b4"), {}), at("b3", "came"));
F(PF.M.ice(at("b3", "strongest"), "strong", s0("b4"), {}), at("b3", "strongest"));

// ===== : Two, hands flat in front of you, like on solid ice.
F("body", T.b4 + 0.1);
F(PF.M.icouch(at("b4", "two"), "2", s0("b5"), {}), at("b4", "two"));
F(PF.M.icouch(at("b4", "hands"), "flat", s0("b5"), {}), at("b4", "hands"));
F(PF.M.ice(at("b4", "flat"), "hands", s0("b5"), {}), at("b4", "flat"));
F(PF.M.ice(at("b4", "solid"), "solid", s0("b5"), {}), at("b4", "solid"));

// ===== : Three, wiggle your feet. In the water, you kick to get flat and onto the ice.
F("body", T.b5 + 0.1);
F(PF.M.icouch(at("b5", "three"), "3", s0("b6"), {}), at("b5", "three"));
F(PF.M.icouch(at("b5", "wiggle"), "feet", s0("b6"), {}), at("b5", "wiggle"));
F(PF.M.ice(at("b5", "kick"), "kick", s0("b6"), {}), at("b5", "kick"));
F(PF.M.ice(at("b5", "flat"), "out", s0("b6"), {}), at("b5", "flat"));

// ===== : Four, don't stand up yet. Lie flat and roll away from the hole.
F("body", T.b6 + 0.1);
F(PF.M.icouch(at("b6", "four"), "4", s0("b7"), {}), at("b6", "four"));
F(PF.M.ice(at("b6", "dont"), "ghost", s0("b7"), {}), at("b6", "dont"));
F(PF.M.imap(at("b6", "lie"), "", s0("b7"), {"str": 0.3}), at("b6", "lie"));
F(PF.M.imap(at("b6", "flat"), "lie", s0("b7"), {}), at("b6", "flat"));
F(PF.M.clear(at("b6", "and"), "ipose,iturn,isteps,istrong", s0("b7"), {}), at("b6", "and"));
F(PF.M.imap(at("b6", "roll"), "roll", s0("b7"), {}), at("b6", "roll"));

// ===== : Then get somewhere warm and dry, fast.
F("body", T.b7 + 0.1);
F(PF.M.clear(at("b7", "then"), "icouch", s0("b8"), {}), at("b7", "then"));
F(PF.M.imap(at("b7", "warm"), "warm", s0("b8"), {}), at("b7", "warm"));
F(PF.M.imap(at("b7", "dry"), "dry", s0("b8"), {}), at("b7", "dry"));
hero.blink(T.b7 + 1.2); if (s0("b8") - T.b7 > 3.2) hero.blink(T.b7 + 2.9);

// ===== : And next time, stay off clear ice thinner than four inches.
F("body", T.b8 + 0.1);
F(PF.M.iruler(at("b8", "next"), "", s0("end"), {}), at("b8", "next"));
F(PF.M.iruler(at("b8", "thinner"), "thin", s0("end"), {}), at("b8", "thinner"));
F(PF.M.iruler(at("b8", "four"), "four", s0("end"), {}), at("b8", "four"));
hero.blink(T.b8 + 1.2); if (s0("end") - T.b8 > 3.2) hero.blink(T.b8 + 2.9);

// ===== KONIEC: The ice just cracked, and now you know the way out. Comment the first move.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "the"), "imap,iruler,icouch,face,ipose,iturn,isteps,istrong", T.tot, {}), at("end", "the"));
F(PF.M.ice(at("end", "way"), "gold", T.tot, {}), at("end", "way"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|THE FIRST MOVE", T.tot, {"y": 190, "size": 84, "hold": 1.6}), at("end", "comment"));
F(PF.M.clear(at("end", "move"), "igold", T.tot, {}), at("end", "move"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
