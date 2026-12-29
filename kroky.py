# -*- coding: utf-8 -*-
"""MindBlown in the cloud, the part that runs on GitHub (paper-render.yml). Everything about this one episode is in job.json, written by posli.py.
compose + build + render with the format's own engine -> final encode -> gate on the final file -> cover + contact sheet.  Exit 1 = gate failed."""
import glob, json, os, re, shlex, shutil, subprocess, sys, time

H = os.path.dirname(os.path.abspath(__file__)); os.chdir(H)
J = json.load(open("job.json", encoding="utf-8")); SLUG = J["slug"]
OUT = os.path.join(H, "hotove"); P = os.path.join(H, "paper"); os.makedirs(OUT, exist_ok=True)
final = os.path.join(OUT, SLUG + ".mp4"); log = []


def say(s):
    print(s, flush=True); log.append(s)


def end(bad):
    say("GATE FAIL: " + bad if bad else "GATE PASS")
    open(os.path.join(OUT, SLUG + "-gate.txt"), "w", encoding="utf-8").write("\n".join(log) + "\n")
    sys.exit(1 if bad else 0)


def run(*c, **k):
    return subprocess.run([str(x) for x in c], capture_output=True, text=True, encoding="utf-8", errors="replace", **k)


shutil.copy(J["txt"], os.path.join(OUT, SLUG + ".txt"))
S = json.load(open(J["spec"], encoding="utf-8"))
for attempt in range(4):
    r = run(sys.executable, "-X", "utf8", "engine/compose.py", os.path.join(H, J["spec"]), "--render", cwd=P)
    for l in (r.stdout + r.stderr).strip().splitlines():
        say(l)
    if "edge-tts nevratil" not in r.stdout + r.stderr or attempt == 3:
        break
    say("the voice service gave nothing, again in 90 s (lines already spoken are kept)")      # seen 28.12.: 6x NoAudioReceived for one line
    time.sleep(90)
ep = os.path.join(P, "episodes", S["slug"]); B = os.path.join(ep, "build")
renders = sorted(glob.glob(os.path.join(B, "renders", "*.mp4")), key=os.path.getmtime)
mix = os.path.join(B, "assets", "audio", "mix.wav")
if not os.path.exists(os.path.join(P, "out", S["slug"] + ".mp4")) or not renders:
    if os.path.exists(os.path.join(B, "index.html")):           # build.py hides the renderer's output: run it again to show why
        x = run(*shlex.split(os.environ.get("HF_CLI", "npx hyperframes")), "render", ".", "--workers", "2", cwd=B)
        say((x.stdout + x.stderr)[-4000:])
    end("render failed (see the log above)")
if "nezname" in r.stdout:
    end("the spec uses a moment/scene the engine does not know (see 'varovania' above)")

# --- final encode, straight from the render and the clean mix (one video generation): limits of SPOLOCNE.md
pan = "aresample=48000,pan=stereo|c0=c0|c1=c0," if run("ffprobe", "-v", "error", "-show_entries", "stream=channels", "-of", "csv=p=0", mix).stdout.strip() == "1" else ""
ln = "loudnorm=I=-15:TP=-2:LRA=11"
m = run("ffmpeg", "-nostdin", "-hide_banner", "-i", mix, "-af", pan + ln + ":print_format=json", "-f", "null", "-").stderr
m = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
ln += f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
dur = float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(P, "out", S["slug"] + ".mp4")).stdout)
# the renderer on ubuntu-24.04 makes YUV with the BT.601 matrix but tags the file bt709 (reds came out orange, teal darker than on the PC): convert for real
matrix = "scale=in_color_matrix=bt601:out_color_matrix=bt709"
r = run("ffmpeg", "-nostdin", "-v", "error", "-y", "-i", renders[-1], "-i", mix, "-map", "0:v", "-map", "1:a", "-t", f"{dur:.3f}", "-vf", matrix, "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
        "-r", "30", "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-profile:v", "high", "-level", "4.2", "-maxrate", "18M", "-bufsize", "24M",
        "-g", "30", "-pix_fmt", "yuv420p", "-af", pan + ln + ",aresample=48000", "-ac", "2", "-ar", "48000", "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart", final)
if r.returncode:
    end("final encode failed: " + r.stderr[-500:])

# --- cover, contact sheet (also when the gate fails)
cover = float(J.get("cover", 0))
run("ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", f"{cover:.3f}", "-i", final, "-frames:v", "1", "-vf", "scale=out_color_matrix=bt601:out_range=pc", "-q:v", "2", os.path.join(OUT, SLUG + ".jpg"))
from PIL import Image, ImageDraw, ImageFont
W, Hh, N, COLS = 360, 640, 24, 6
sheet = Image.new("RGB", (COLS * W + (COLS - 1) * 6, 4 * Hh + 3 * 6), "black")
font = ImageFont.truetype(os.path.join(P, "assets", "fonts", "Poppins-SemiBold.ttf"), 26)
for i in range(N):
    t = (dur - 0.08) * i / (N - 1)
    f = os.path.join(H, "frame.png")
    run("ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", final, "-frames:v", "1", "-vf", f"scale={W}:{Hh}", f)
    if not os.path.exists(f):
        continue
    im = Image.open(f).convert("RGB"); os.remove(f)
    d = ImageDraw.Draw(im); d.rectangle([0, 0, 108, 34], fill="black"); d.text((8, 0), f"{t:5.1f} s", font=font, fill="white")
    sheet.paste(im, ((i % COLS) * (W + 6), (i // COLS) * (Hh + 6)))
sheet.save(os.path.join(OUT, SLUG + "-prehlad.jpg"), quality=86)

# --- the gate on the final file: the format's check.py + the limits of SPOLOCNE.md that check.py does not cover
r = run(sys.executable, "-X", "utf8", "check.py", final, *J["gate"])
say((r.stdout + r.stderr).strip())
bad = [] if r.returncode == 0 else ["check.py"]
q = json.loads(run("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,r_frame_rate,sample_rate,channels:format=duration,bit_rate", "-of", "json", final).stdout)
v = next(s for s in q["streams"] if s["codec_type"] == "video"); a = next(s for s in q["streams"] if s["codec_type"] == "audio")
t = run("ffmpeg", "-nostdin", "-i", final, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-").stderr.split("Summary:")[-1]
I = float(re.search(r"I:\s+(-?[\d.]+)", t)[1]); TP = float(re.search(r"Peak:\s+(-?[\d.]+)", t)[1])
head = open(final, "rb").read()
for name, val, good in (("fps", v["r_frame_rate"], v["r_frame_rate"] == "30/1"),
                        ("audio", f"{a['codec_name']} {a['sample_rate']} Hz {a['channels']} ch", (a["codec_name"], a["sample_rate"], a["channels"]) == ("aac", "48000", 2)),
                        ("Mbit/s", round(int(q["format"]["bit_rate"]) / 1e6, 2), int(q["format"]["bit_rate"]) <= 20e6),
                        ("LUFS", I, -16 <= I <= -14), ("true peak dB", TP, TP <= -1.5),
                        ("faststart", "moov first", 0 <= head.find(b"moov") < head.find(b"mdat"))):
    say(("ok   " if good else "FAIL ") + f"limit {name}: {val}")
    if not good:
        bad.append(name)
end(", ".join(bad))
