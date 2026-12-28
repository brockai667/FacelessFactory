# -*- coding: utf-8 -*-
"""Kontrola otvorenia hotoveho videa (pravidla z 20. 12. 2026, V2.md §4b):
    python -X utf8 engine/opening.py out/<slug>.mp4 [--spec specs/v2/NNN-slug.json]

Meria 0-8 s pri 10 fps (pas titulkov y > 1500 sa nepocita, obraz zmenseny na 54x96, aby padajuce listy a zrno nevadili).
Udalost = rozdiel dvoch susednych snimok > 8 (priemer abs. rozdielu sedej, 0-255) = nieco nove (karta, strih, skok kamery, chodza).
Hlasi:  prva udalost neskor ako 0,5 s  -> CHYBA (na zaciatku sa nic nehybe)
        medzera bez udalosti > 1,2 s, ktora zacina pred 8 s (meria sa az do 10 s) -> CHYBA (staticky usek)
So --spec pri teste choice_ab overi, ze hook_do ma akciu v case "@0.0" okrem pozadia (volba ma byt na obraze uz v snimku 0);
ci je volba naozaj citatelna, treba aj tak pozriet snimku 0.
Nic nemeni, len cita. Navratovy kod 1 = chyba.
"""
import json
import subprocess
import sys

import numpy as np

THR, FIRST_MAX, GAP_MAX, END, LOOK = 8.0, 0.5, 1.2, 8.0, 10.0


def events(path):
    w, h = 54, 96
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-t", str(LOOK), "-vf",
                          f"fps=10,crop=iw:ih*1500/1920:0:0,scale={w}:{h}:flags=area,format=gray", "-f", "rawvideo", "-"],
                         capture_output=True, check=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.float32)
    d = [float(np.abs(fr[i] - fr[i - 1]).mean()) for i in range(1, len(fr))]
    return [(i + 1) / 10 for i, x in enumerate(d) if x > THR], len(fr) / 10


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        return 2
    err = []
    ev, tot = events(a[0])
    first = ev[0] if ev else tot
    pts = [0.0] + ev + [tot]
    gaps = [(pts[i], pts[i + 1]) for i in range(len(pts) - 1) if pts[i] < END]
    g = max(gaps, key=lambda r: r[1] - r[0])
    print(f"prva udalost: {first:.1f} s | najdlhsi staticky usek (zacina pred {END:g} s): {g[1] - g[0]:.1f} s ({g[0]:.1f}-{g[1]:.1f})")
    print("udalosti 0-8 s:", " ".join(f"{t:.1f}" for t in ev if t < END))
    if first > FIRST_MAX:
        err.append(f"prvy pohyb az v {first:.1f} s (max {FIRST_MAX})")
    for x, y in gaps:
        if y - x > GAP_MAX + 1e-6:
            err.append(f"staticky usek {x:.1f}-{y:.1f} s ({y - x:.1f} s > {GAP_MAX})")
    if "--spec" in a:
        s = json.load(open(a[a.index("--spec") + 1], encoding="utf-8"))
        if s.get("test", {}).get("engage") == "choice_ab":
            at0 = [x for x in s.get("hook_do", []) if str(x.get("at", "")).startswith("@0.0") and x.get("r") not in ("woods",)]
            if not any(x.get("r") in ("choice", "wopen") or "choice" in json.dumps(x.get("o", {})) or x.get("r", "").endswith("open") for x in at0):
                err.append("choice_ab: volba A/B nie je v hook_do na \"@0.0\" (ma byt na obraze uz v snimku 0)")
    print("otvorenie: " + ("OK" if not err else "CHYBA\n  - " + "\n  - ".join(err)))
    return 1 if err else 0


if __name__ == "__main__":
    sys.exit(main())
