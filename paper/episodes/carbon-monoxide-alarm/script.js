// AUTO z compose.py: Your Carbon Monoxide Alarm Screams  (env field, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envField({ scene: "meadow" });
env.show(true, 0);
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "tshirt", "hairStyle": "bald", "hair": "#4a3226", "suit": "#2f6fb5", "suitDark": "#24528a", "patch": "#f2c94c", "pants": "#4a4f5c", "pantsDark": "#363a44", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#7f5033", "skinDark": "#653d24", "blush": "#c0626a", "glasses": true});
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

PF.M.cmhall((s0("hook") + 0.0), null, T.b1, {});
PF.M.cmopen((s0("hook") + 0.0), null, T.b1, {});
PF.M.cmhall((s0("hook") + 0.1), "siren", T.b1, {});
PF.M.cmhall(at("hook", "screaming"), "jolt", T.b1, {});
PF.M.cmopen(at("hook", "a"), "A", T.b1, {});
PF.M.cmopen(at("hook", "b"), "B", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : A, get out now. B, find the leak.
F("body", T.b1 + 0.1);
F(PF.M.choice((s0("b1") + 0.0), "A", s0("b2"), {"text": "<span style=\"font-size:56px\">GET OUT NOW</span>"}), (s0("b1") + 0.0));
F(PF.M.choice((s0("b1") + 0.12), "B", s0("b2"), {"text": "<span style=\"font-size:56px\">FIND THE LEAK</span>"}), (s0("b1") + 0.12));
F(PF.M.pick(at("b1", "get"), "A", s0("b2"), {}), at("b1", "get"));
F(PF.M.cmhall(at("b1", "out"), "door", s0("b2"), {}), at("b1", "out"));
F(PF.M.pick(at("b1", "b"), "B", s0("b2"), {}), at("b1", "b"));
F(PF.M.cmhall(at("b1", "leak"), "leak", s0("b2"), {}), at("b1", "leak"));

// ===== : B feels smart, but this gas can mess with your judgment before you notice.
F("body", T.b2 + 0.1);
F(PF.M.pick(at("b2", "b"), "B", s0("b3"), {}), at("b2", "b"));
F(PF.M.cmhero(at("b2", "b"), "torch", s0("b3"), {}), at("b2", "b"));
F(PF.M.cmtease(at("b2", "smart"), 0.9, s0("b3"), {}), at("b2", "smart"));
F(PF.M.cmhaze(at("b2", "gas"), null, s0("b3"), {}), at("b2", "gas"));
F(PF.M.cmhaze(at("b2", "judgment"), "head", s0("b3"), {}), at("b2", "judgment"));
F(PF.M.cmhaze(at("b2", "notice"), "tri", s0("b3"), {}), at("b2", "notice"));

// ===== : You can't see it, smell it or taste it.
F("body", T.b3 + 0.1);
F(PF.M.choice((s0("b3") + 0.0), "small", s0("b4"), {}), (s0("b3") + 0.0));
F(PF.M.cmsense(at("b3", "see"), "see", s0("b4"), {}), at("b3", "see"));
F(PF.M.cmsense(at("b3", "smell"), "smell", s0("b4"), {}), at("b3", "smell"));
F(PF.M.cmsense(at("b3", "taste"), "taste", s0("b4"), {}), at("b3", "taste"));
hero.blink(T.b3 + 1.2); if (s0("b4") - T.b3 > 3.2) hero.blink(T.b3 + 2.9);

// ===== : Early on, it feels like the flu, without the fever.
F("body", T.b4 + 0.1);
F(PF.M.clear(at("b4", "early"), "cmsense", s0("b5"), {}), at("b4", "early"));
F(R.pain(at("b4", "feels")), at("b4", "feels"));
F(PF.M.cmflu(at("b4", "flu"), null, s0("b5"), {}), at("b4", "flu"));
F(PF.M.cmflu(at("b4", "fever"), "fever", s0("b5"), {}), at("b4", "fever"));
hero.blink(T.b4 + 1.2); if (s0("b5") - T.b4 > 3.2) hero.blink(T.b4 + 2.9);

// ===== : The answer is A. Get everyone out into fresh air, then call nine one one from outside.
F("body", T.b5 + 0.1);
F(PF.M.clear(at("b5", "the"), "cmhaze,cmflu,cmtorch,face", s0("b6"), {}), at("b5", "the"));
F(PF.M.choice(at("b5", "answer"), "big", s0("b6"), {}), at("b5", "answer"));
F(PF.M.pick(at("b5", "a"), "A", s0("b6"), {"mark": "ok"}), at("b5", "a"));
F(PF.M.pick(at("b5", "everyone"), "B", s0("b6"), {"mark": "x"}), at("b5", "everyone"));
F(PF.M.cmout(at("b5", "out"), null, s0("b6"), {}), at("b5", "out"));
F(PF.M.cmout(at("b5", "nine"), "phone", s0("b6"), {}), at("b5", "nine"));

// ===== : Don't go back in for pets or stuff, and don't wait for symptoms.
F("body", T.b6 + 0.1);
F(PF.M.choice((s0("b6") + 0.0), "small", s0("b7"), {}), (s0("b6") + 0.0));
F(PF.M.clear(at("b6", "dont"), "cmphone", s0("b7"), {}), at("b6", "dont"));
F(PF.M.cmno(at("b6", "back"), "door", s0("b7"), {}), at("b6", "back"));
F(PF.M.cmno(at("b6", "pets"), "pets", s0("b7"), {}), at("b6", "pets"));
F(PF.M.cmno(at("b6", "wait"), "wait", s0("b7"), {}), at("b6", "wait"));

// ===== : Stay out until responders say it's safe.
F("body", T.b7 + 0.1);
F(PF.M.clear(at("b7", "stay"), "cmno", s0("b8"), {}), at("b7", "stay"));
F(R.shiver(at("b7", "stay"), 1.0), at("b7", "stay"));
F(PF.M.cmsafe(at("b7", "responders"), null, s0("b8"), {}), at("b7", "responders"));
F(R.thumbs_up(at("b7", "say")), at("b7", "say"));
F(PF.M.cmsafe(at("b7", "safe"), "ok", s0("b8"), {}), at("b7", "safe"));

// ===== : Asleep, people can die from it before any symptoms, so keep alarms outside sleeping areas.
F("body", T.b8 + 0.1);
F(PF.M.clear(at("b8", "asleep"), "cmsafe,face", s0("end"), {}), at("b8", "asleep"));
F(PF.M.cmhouse(at("b8", "asleep"), null, s0("end"), {}), at("b8", "asleep"));
F(PF.M.cmhouse(at("b8", "die"), "haze", s0("end"), {}), at("b8", "die"));
F(PF.M.cmhouse(at("b8", "alarms"), "alarms", s0("end"), {}), at("b8", "alarms"));
F(PF.M.cmhouse(at("b8", "sleeping"), "ok", s0("end"), {}), at("b8", "sleeping"));
hero.blink(T.b8 + 1.2); if (s0("end") - T.b8 > 3.2) hero.blink(T.b8 + 2.9);

// ===== KONIEC: Your carbon monoxide alarm is screaming. Comment A or B, then check yours tonight.
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "your"), "cmhouse,cmsafe,cmno,cmout,cmphone,face,look", T.tot, {}), at("end", "your"));
F(PF.M.choice(at("end", "your"), "big", T.tot, {}), at("end", "your"));
F(PF.M.cmhall(at("end", "screaming"), "blare", T.tot, {}), at("end", "screaming"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|A OR B", T.tot, {"y": 1030, "hold": 1.5, "size": 84}), at("end", "comment"));
F(PF.M.pick(at("end", "a"), "A", T.tot, {}), at("end", "a"));
F(PF.M.cmhall(at("end", "check"), "test", T.tot, {}), at("end", "check"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
