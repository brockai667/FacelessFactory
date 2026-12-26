// AUTO z compose.py: The Coldest Body That Came Back  (env room, kit stamp/circle/full/dynamic)
var at = PF.at, s0 = function (k) { return PF.seg(k)[0]; }, TT = PF.VO.total, R = PF.R, F = R.focus;
var env = PF.envRoom({ calLabel: "DAY", scene: "couch" });
document.getElementById("rm_gauges").style.display = "none";
var hero = PF.charBiped({"id": "hero", "look": "clothed", "outfit": "hoodie", "hairStyle": "cap", "hair": "#4a3226", "suit": "#d23b34", "suitDark": "#a52a25", "patch": "#f6c343", "pants": "#34466a", "pantsDark": "#26344f", "boots": "#3a3f4a", "armL": 18, "armR": -18, "skin": "#e3ae82", "skinDark": "#c68b5e", "blush": "#e98f86", "capColor": "#f4f4f2"});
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

PF.M.zrav((s0("hook") + 0.0), null, T.b1, {});
PF.M.ztherm((s0("hook") + 0.0), null, T.b1, {});
PF.M.zrav((s0("hook") + 0.2), "gust", T.b1, {});
PF.M.ztherm(at("hook", "human"), "frost", T.b1, {});
PF.M.zrav(at("hook", "get"), "gust", T.b1, {});
PF.M.ztherm(at("hook", "back"), "frost", T.b1, {});
PF.O("#hook", 1, 0, T.b1 - 0.25, 0.22);

// ===== : Guess how cold her body got, and she still survived.
F("body", T.b1 + 0.1);
F(PF.M.ztherm(at("b1", "guess"), "pulse", s0("b2"), {}), at("b1", "guess"));
F(PF.M.ztherm(at("b1", "how"), "scan", s0("b2"), {}), at("b1", "how"));
F(PF.M.zrav(at("b1", "how"), "cam", s0("b2"), {"s": 1.2, "x": 560, "y": 880, "d": 0.4}), at("b1", "how"));
F(PF.M.ztherm(at("b1", "body"), "frost", s0("b2"), {}), at("b1", "body"));
F(PF.M.zface(at("b1", "still"), "worried", s0("b2"), {"look": [12, -4]}), at("b1", "still"));
F(PF.M.zrav(at("b1", "survived"), "cam", s0("b2"), {"s": 1.06, "x": 528, "y": 980, "d": 0.3}), at("b1", "survived"));

// ===== : Her heart had stopped, and doctors didn't give up.
F("body", T.b2 + 0.1);
F(PF.M.zmon(at("b2", "her"), null, s0("b3"), {}), at("b2", "her"));
F(PF.M.zmon(at("b2", "stopped"), "flat", s0("b3"), {}), at("b2", "stopped"));
F(PF.M.zface(at("b2", "stopped"), "shocked", s0("b3"), {"look": [0, 8]}), at("b2", "stopped"));
F(PF.M.zrav(at("b2", "and"), "cam", s0("b3"), {"s": 1.16, "x": 540, "y": 860, "d": 0.35}), at("b2", "and"));
F(PF.M.zmon(at("b2", "doctors"), "team", s0("b3"), {}), at("b2", "doctors"));
F(PF.M.zrav(at("b2", "up"), "cam", s0("b3"), {"s": 1.06, "x": 528, "y": 980, "d": 0.25}), at("b2", "up"));

// ===== : Hint: hypothermia starts below ninety five degrees Fahrenheit.
F("body", T.b3 + 0.1);
F(PF.M.clear(at("b3", "hint"), "zmon,face,zlook", s0("b4"), {}), at("b3", "hint"));
F(PF.M.zrav(at("b3", "hint"), "gust", s0("b4"), {"big": false}), at("b3", "hint"));
F(PF.M.ztherm(at("b3", "hypothermia"), "band", s0("b4"), {}), at("b3", "hypothermia"));
F(R.shiver(at("b3", "starts"), 1.3), at("b3", "starts"));
F(PF.M.ztherm(at("b3", "ninety"), "mark95", s0("b4"), {}), at("b3", "ninety"));
F(PF.M.ztherm(at("b3", "fahrenheit"), "pulse", s0("b4"), {"s": 1.12}), at("b3", "fahrenheit"));

// ===== : In nineteen ninety nine, skier Anna Bagenholm fell into a frozen stream in Norway.
F("body", T.b4 + 0.1);
F(PF.M.zstream(at("b4", "in"), null, s0("b5"), {}), at("b4", "in"));
F(PF.M.zstream(at("b4", "nineteen"), "pin", s0("b5"), {}), at("b4", "nineteen"));
F(PF.M.zstream(at("b4", "skier"), "ski", s0("b5"), {}), at("b4", "skier"));
F(PF.M.zstream(at("b4", "fell"), "fall", s0("b5"), {}), at("b4", "fell"));
F(PF.M.zstream(at("b4", "norway"), "pin", s0("b5"), {}), at("b4", "norway"));

// ===== : She was trapped under the ice for about eighty minutes.
F("body", T.b5 + 0.1);
F(PF.M.zrav(at("b5", "she"), "jolt", s0("b6"), {"amp": 6}), at("b5", "she"));
F(PF.M.zstream(at("b5", "trapped"), "under", s0("b6"), {}), at("b5", "trapped"));
F(PF.M.zstream(at("b5", "ice"), "pull", s0("b6"), {}), at("b5", "ice"));
F(PF.M.zstream(at("b5", "about"), "clock", s0("b6"), {"dur": 0.7}), at("b5", "about"));

// ===== : At the hospital, her body was fifty six point seven degrees, about fourteen Celsius.
F("body", T.b6 + 0.1);
F(PF.M.clear(at("b6", "at"), "zstream", s0("b7"), {}), at("b6", "at"));
F(PF.M.zhosp(at("b6", "hospital"), null, s0("b7"), {}), at("b6", "hospital"));
F(PF.M.ztherm(at("b6", "fifty"), "answer", s0("b7"), {}), at("b6", "fifty"));
F(PF.M.stamp(at("b6", "degrees"), "56.7°F", s0("b7"), {"y": 205, "size": 110, "hold": 1.0}), at("b6", "degrees"));
F(PF.M.ztherm(at("b6", "fourteen"), "c", s0("b7"), {}), at("b6", "fourteen"));
F(PF.M.zrav(at("b6", "celsius"), "jolt", s0("b7"), {"amp": 6}), at("b6", "celsius"));

// ===== : Doctors slowly rewarmed her, refusing to call her dead until warm and dead.
F("body", T.b7 + 0.1);
F(PF.M.zhosp(at("b7", "slowly"), "tubes", s0("b8"), {"dur": 2.4}), at("b7", "slowly"));
F(PF.M.ztherm(at("b7", "rewarmed"), "rise", s0("b8"), {"dur": 2.9, "to": 72}), at("b7", "rewarmed"));
F(PF.M.zhosp(at("b7", "until"), "quote", s0("b8"), {}), at("b7", "until"));

// ===== : Her heart started again, and she later went back to work.
F("body", T.b8 + 0.1);
F(PF.M.zrav(at("b8", "heart"), "jolt", s0("b9"), {"amp": 6}), at("b8", "heart"));
F(PF.M.zhosp(at("b8", "started"), "beat", s0("b9"), {}), at("b8", "started"));
F(PF.M.zhosp(at("b8", "went"), "work", s0("b9"), {}), at("b8", "went"));

// ===== : So if a frozen person seems dead, get help and start CPR.
F("body", T.b9 + 0.1);
F(PF.M.clear(at("b9", "so"), "zhosp", s0("end"), {}), at("b9", "so"));
F(PF.M.zcpr(at("b9", "frozen"), null, s0("end"), {}), at("b9", "frozen"));
F(PF.M.zcpr(at("b9", "help"), "phone", s0("end"), {}), at("b9", "help"));
F(PF.M.zcpr(at("b9", "start"), "cpr", s0("end"), {}), at("b9", "start"));

// ===== KONIEC: Comment your guess. How cold can a body get, and still come back?
F("body", T.end + 0.1);
F(PF.M.clear(at("end", "comment"), "zcpr,zans,zband,face,zlook", T.tot, {}), at("end", "comment"));
F(PF.M.stamp(at("end", "comment"), "COMMENT|YOUR GUESS", T.tot, {"y": 90, "size": 74, "hold": 1.4}), at("end", "comment"));
F(PF.M.ztherm(at("end", "how"), "pulse", T.tot, {}), at("end", "how"));
F(PF.M.ztherm(at("end", "body"), "frost", T.tot, {}), at("end", "body"));

// ===== SLUCKA (plynuly navrat, ziadne zakrytie)
var tc = T.tot - 0.62;
PF.WORLD(true, tc); R.settle(tc, T.tot, { fast: true, day: false });
env.metric("–", tc + 0.15);
