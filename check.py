"""Shared gate for all four formats. Exit 0 = PASS, 1 = FAIL.
python -X utf8 check.py video.mp4 --kind trance|wakeup --min 24 --max 34 [--layout layout.json] [--loop 6] [--still 1.2] [--accent 0.35]
layout.json (optional) = [{"text":"...","t0":0.0,"t1":3.0,"x":84,"y":250,"w":820,"h":210,"size":96}, ...]   pixels at 1080x1920
"""
import sys, json, re, subprocess, argparse
import numpy as np
A = argparse.ArgumentParser(); A.add_argument("video"); A.add_argument("--kind", default="trance")
A.add_argument("--min", type=float, default=10); A.add_argument("--max", type=float, default=60)
A.add_argument("--layout"); A.add_argument("--loop", type=float); A.add_argument("--still", type=float, default=1.2)
A.add_argument("--dark", type=float, default=18.0, help="lowest allowed mean luma of frame 0 (0-255)")
a = A.parse_args(); bad = []; info = {}
def ok(name, val, cond, want):
    info[name] = val; print(("ok   " if cond else "FAIL ") + f"{name}: {val}   (want {want})")
    if not cond: bad.append(name)
def run(*c): return subprocess.run(c, capture_output=True)
p = json.loads(run("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt:format=duration", "-of", "json", a.video).stdout)
v = next(s for s in p["streams"] if s["codec_type"] == "video"); au = [s for s in p["streams"] if s["codec_type"] == "audio"]
dur = float(p["format"]["duration"]); n, d = map(int, v["r_frame_rate"].split("/")); fps = n / d
ok("size", f'{v["width"]}x{v["height"]}', (v["width"], v["height"]) == (1080, 1920), "1080x1920")
ok("codec", f'{v["codec_name"]}/{v["pix_fmt"]}', v["codec_name"] == "h264" and v["pix_fmt"] == "yuv420p", "h264/yuv420p")
ok("length_s", round(dur, 2), a.min <= dur <= a.max, f"{a.min}-{a.max}")
W, H, F = 135, 240, 15.0
raw = run("ffmpeg", "-nostdin", "-v", "error", "-i", a.video, "-vf", f"fps={F},scale={W}:{H}:flags=area,format=gray", "-f", "rawvideo", "-").stdout
g = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
ok("frame0_luma", round(float(g[0].mean()), 1), g[0].mean() >= a.dark, f">= {a.dark}")
ok("frame0_contrast", round(float(np.percentile(g[0], 99) - np.percentile(g[0], 5)), 1), np.percentile(g[0], 99) - np.percentile(g[0], 5) >= 70, ">= 70 (p99-p5)")
# motion = share of pixels that changed by more than 8 levels between samples 1/15 s apart (ignores grain)
mv = (np.abs(np.diff(g, axis=0)) > 8).mean(axis=(1, 2)) * 100
ok("motion_first_0.5s_%", round(float(mv[:7].mean()), 2), mv[:7].mean() >= (1.5 if a.kind == "wakeup" else 0.4), ">= 1.5 wakeup, >= 0.4 trance")
st = cur = 0
for m in mv: cur = cur + 1 if m < 0.10 else 0; st = max(st, cur)
ok("longest_still_s", round(st / F, 2), st / F <= a.still, f"<= {a.still}")
bl = g.mean(axis=(1, 2)) < 6; cur = mx = 0
for b in bl: cur = cur + 1 if b else 0; mx = max(mx, cur)
ok("longest_black_s", round(mx / F, 2), mx / F <= 0.2, "<= 0.2")
if a.loop is not None: x = float(np.abs(g[0] - g[-1]).mean()); ok("loop_diff", round(x, 2), x <= a.loop, f"<= {a.loop} (mean luma levels, frame 0 vs last)")
ok("has_audio", bool(au), bool(au), "yes")
if au:
    t = run("ffmpeg", "-nostdin", "-i", a.video, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-").stderr.decode("utf-8", "ignore").split("Summary:")[-1]
    I = float(re.search(r"I:\s+(-?[\d.]+|-inf)", t)[1]); P = float(re.search(r"Peak:\s+(-?[\d.]+|-inf)", t)[1])
    ok("loudness_LUFS", I, -16.5 <= I <= -13.5, "-16.5 to -13.5"); ok("true_peak_dB", P, P <= -1.0, "<= -1.0")
    s = run("ffmpeg", "-nostdin", "-i", a.video, "-vn", "-af", "silencedetect=n=-50dB:d=0.8", "-f", "null", "-").stderr.decode("utf-8", "ignore")
    q = [float(x) for x in re.findall(r"silence_duration: ([\d.]+)", s)]; ok("longest_silence_s", max(q, default=0), max(q, default=0) <= 1.2, "<= 1.2")
if a.layout:
    L = json.load(open(a.layout, encoding="utf-8")); X0, X1, Y0, Y1 = 60, 930, 220, 1400   # safe zone is our working rule, not a platform document
    for i, b in enumerate(L):
        nm = f'text[{i}] "{b["text"][:28]}"'; w = len(b["text"].split()); t = b["t1"] - b["t0"]
        ok(nm + " in safe zone", [b["x"], b["y"], b["w"], b["h"]], b["x"] >= X0 and b["x"] + b["w"] <= X1 and b["y"] >= Y0 and b["y"] + b["h"] <= Y1, f"x {X0}-{X1}, y {Y0}-{Y1}")
        ok(nm + " size", b["size"], b["size"] >= 56, ">= 56 px"); ok(nm + " words/s", round(w / max(t, .01), 2), w / max(t, .01) <= 3.6, "<= 3.6")
        for c in L[i + 1:]:
            if b["t0"] < c["t1"] and c["t0"] < b["t1"] and b["x"] < c["x"] + c["w"] and c["x"] < b["x"] + b["w"] and b["y"] < c["y"] + c["h"] and c["y"] < b["y"] + b["h"]:
                ok(nm + " overlap", c["text"][:28], False, "no two texts overlap")
print("RESULT", "FAIL " + ", ".join(bad) if bad else "PASS"); sys.exit(1 if bad else 0)
