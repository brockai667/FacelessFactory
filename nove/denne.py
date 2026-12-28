# -*- coding: utf-8 -*-
"""Nove 9:16 formaty (od 29. 12. 2026): kazdy den 1 hotove video zo zasoby -> telefon (TikTok) + Buffer (YouTube, Instagram).
Ten isty subor je vo vsetkych fabrikach; lisi sa len nove/kanal.json. Bezi v GitHub Actions (nove-video.yml), bez PC.

  zasoba  = GitHub Release 'zasoba': <slug>.mp4, <slug>.txt (1. riadok = titulok, zvysok = popis), <slug>.jpg (obal)
  poradie = nove/stav.json {"fronta": [slug...], "vydane": [{slug, den, due, sluzby{}, chyby{}, pokusy}], "vyradene": [slug...]}
            Do fronty sa same zaradia vsetky uplne videa zo zasoby, podla abecedy (cislo v slugu). Netreba nic zapisovat:
            staci nahrat tri subory. Video, ktore vyjst nema, zapis do "vyradene".

    python nove/denne.py video [--hodina 18]   # dnesny beh: video na ZAJTRA (po 4:00) alebo na dnes (pred 4:00)
    python nove/denne.py kontrola              # nic nepublikuje: token, kanaly, fronta Buffera, zasoba
    python nove/denne.py doplnit               # len skusi znova siete, ktore pri starsich videach zlyhali

Poradie krokov je umyselne: najprv telefon (ten Buffer nepotrebuje), potom Buffer. Prepadnuty token (90 dni) tak
zastavi len YouTube a Instagram a beh je cerveny. Prazdna zasoba = nevyjde nic (stary format sa nikdy neprimiesa).
YouTube: Buffer ma pre vsetkych spolocny denny strop, vynuluje sa o 9:00 (polnoc v Kalifornii). Preto vychadza hned po
9:00, spusta sa viac behov denne a co strop odmietne, dalsi beh doplni sam (28. 12. 2026 stal cely YouTube).
Ked ma repozitar tajomstva YOUTUBE_*, ide YouTube priamo (nove/youtube.py) a Buffer ostava len ako zaloha.
Videa sa nikde nemazu. Token sa nikdy nevypisuje."""
import argparse
import datetime as dt
import json
import os
import random
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import requests

TU = Path(__file__).resolve().parent
sys.path.insert(0, str(TU))
import youtube
KOREN = TU.parent
STAV = TU / "stav.json"
API = "https://api.buffer.com"
REPO = os.environ.get("GITHUB_REPOSITORY", "")
KANAL = json.loads((TU / "kanal.json").read_text(encoding="utf-8"))
MIN_ZASOBA = 3                      # pri tolkych a menej hotovych videach varovanie
STROP = "maximum number of posts"    # hlaska Buffera pri dennom strope: nie je to chyba videa, skusa sa znova


def tz():
    from zoneinfo import ZoneInfo
    return ZoneInfo("Europe/Bratislava")


def teraz():
    return dt.datetime.now(tz())


def nacitaj(p):
    return json.loads(p.read_text(encoding="utf-8"))


def uloz(p, d):
    p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")


def varuj(text):
    print(f"::warning::{text}", flush=True)


# ------------------------------------------------------------------ GitHub Release
def gh(*args, tichy=False):
    r = subprocess.run(["gh", *[str(a) for a in args], "-R", REPO], capture_output=True, text=True, encoding="utf-8")
    if r.returncode and not tichy:
        print("gh", args[0], args[1], "->", (r.stderr or r.stdout).strip()[:300])
    return r


def do_release(tag, subory, nazov=None, popis=""):
    """Nahra subory do release (ak treba, zalozi ho). Znova nahraty subor ma novy cas = appka ho vidi ako najnovsi."""
    if gh("release", "view", tag, tichy=True).returncode:
        r = gh("release", "create", tag, "--title", nazov or tag, "--notes", popis or "auto", "--prerelease")
        if r.returncode:
            raise RuntimeError(f"release {tag} sa nepodarilo zalozit")
    if gh("release", "upload", tag, *subory, "--clobber").returncode:
        raise RuntimeError(f"nahratie do release {tag} zlyhalo")


def link(tag, meno):
    return f"https://github.com/{REPO}/releases/download/{tag}/{meno}"


def stiahni_zo_zasoby(slug, kam):
    r = gh("release", "download", "zasoba", "--dir", kam, "--pattern", f"{slug}.mp4", "--pattern", f"{slug}.txt",
           "--pattern", f"{slug}.jpg", "--clobber")
    mp4, txt, jpg = (Path(kam) / f"{slug}.{x}" for x in ("mp4", "txt", "jpg"))
    if r.returncode or not mp4.exists() or mp4.stat().st_size < 500_000 or not txt.exists():
        raise RuntimeError(f"v zasobe chyba {slug}.mp4 alebo {slug}.txt")
    riadky = txt.read_text(encoding="utf-8").replace("\r\n", "\n").split("\n", 1)
    titulok, popis = riadky[0].strip(), (riadky[1].strip() if len(riadky) > 1 else "")
    if not titulok or not popis:          # bez popisu by appka pridala staru priponu s cudzou hudbou
        raise RuntimeError(f"{slug}.txt nema titulok alebo popis")
    return mp4, txt, (jpg if jpg.exists() else None), titulok, popis


def zo_zasoby():
    """Slugy, ktore maju v Release 'zasoba' mp4, txt aj jpg. None = zasobu sa nepodarilo precitat (fronta ostane, aka bola)."""
    r = gh("release", "view", "zasoba", "--json", "assets", tichy=True)
    try:
        mena = {a["name"] for a in json.loads(r.stdout)["assets"]}
    except (ValueError, KeyError, TypeError):
        return None
    return sorted(m[:-4] for m in mena if m.endswith(".mp4") and {m[:-4] + ".txt", m[:-4] + ".jpg"} <= mena)


def zorad_frontu(st):
    """Nove hotove videa zo zasoby na koniec fronty; vydane a vyradene sa nevracaju. Vrati, ci sa fronta zmenila."""
    mam = zo_zasoby()
    if mam is None:
        varuj(f"{KANAL['meno']}: zasobu sa nepodarilo precitat, idem podla stareho poradia")
        return False
    vyradene = set(st.get("vyradene", []))
    pozna = set(st["fronta"]) | {v["slug"] for v in st["vydane"]} | vyradene
    nove = [s for s in mam if s not in pozna]
    fronta = [s for s in st["fronta"] if s not in vyradene] + nove
    if nove:
        print(f"nove v zasobe: {', '.join(nove)}")
    zmena, st["fronta"] = fronta != st["fronta"], fronta
    return zmena


# ------------------------------------------------------------------ telefon (TikTok cez appku Nahravac)
def telefon_drop(slug, mp4, txt, jpg):
    """MindBlown, ColdCase, BrainHeist: release 'media' + 'captions' + 'thumbs' (cita ich repo tiktok-drop)."""
    do_release("captions", [txt])
    if jpg:
        do_release("thumbs", [jpg])
    do_release("media", [mp4])            # video posledne: ked sa objavi, popis uz existuje
    return link("media", mp4.name)


def telefon_stav(slug, mp4, txt, jpg, titulok, popis, due):
    """Plain Sight: appka cita priamo state.json (diel = Release ep-NNN)."""
    p = KOREN / "state.json"
    st = nacitaj(p)
    n = st["next_ep"]
    tag, meno = f"ep-{n:03d}", f"{n:03d}-{slug}"
    subory = []
    for s, pripona in ((mp4, ".mp4"), (txt, ".txt"), (jpg, "-cover.jpg")):
        if s:
            novy = s.with_name(meno + pripona)
            s.replace(novy)
            subory.append(novy)
    do_release(tag, subory, f"PLAIN SIGHT · {titulok}", f"Popisok:\n\n```\n{popis}\n```")
    url = link(tag, meno + ".mp4")
    st["episodes"][str(n)] = {"id": slug, "title": titulok, "posted_at": teraz().isoformat(timespec="seconds"), "release": tag,
                              "author": "nove-video", "text": popis, "video": url, "buffer": [], "buffer_tries": 1,
                              "due": due.astimezone(dt.timezone.utc).isoformat(timespec="seconds")}
    st["next_ep"] = n + 1
    st["buffer_last_due"] = st["episodes"][str(n)]["due"]
    uloz(p, st)
    return url


# ------------------------------------------------------------------ Buffer
def gql(q, v=None):
    token = os.environ.get("BUFFER_TOKEN", "").strip()
    if not token:
        raise RuntimeError("BUFFER_TOKEN chyba")
    r = requests.post(API, json={"query": q, "variables": v or {}}, timeout=(10, 90),
                      headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
    if r.status_code in (401, 403):
        raise RuntimeError(f"Buffer odmietol token (HTTP {r.status_code}): treba novy BUFFER_TOKEN")
    try:
        d = r.json()
    except ValueError:
        raise RuntimeError(f"Buffer HTTP {r.status_code}")
    if d.get("errors"):
        raise RuntimeError("Buffer: " + "; ".join(str(e.get("message", e)) for e in d["errors"])[:300])
    return d.get("data") or {}


def polia(typ):
    """Mena vstupnych poli typu v API (napr. ci YouTube uz pozna isAiGenerated)."""
    if not typ:
        return {}
    try:
        t = gql("query($n:String!){__type(name:$n){inputFields{name type{name ofType{name}}}}}", {"n": typ}).get("__type") or {}
        return {f["name"]: (f["type"].get("name") or (f["type"].get("ofType") or {}).get("name")) for f in t.get("inputFields") or []}
    except Exception as e:
        print(f"  (schema {typ}: {str(e)[:120]})")
        return {}


def polia_siete(sluzba):
    """Polia metadat jednej siete podla schemy API (CreatePostInput -> metadata -> youtube / instagram)."""
    meta = polia("CreatePostInput").get("metadata")
    return polia(polia(meta).get(sluzba) or "") if meta else {}


def metadata(sluzba):
    """Metadata prispevku; oznacenie pocitacom vyrobeneho obrazu sa prida, len ak ho kanal chce a API pozna."""
    m = {"instagram": "type: reel, shouldShareToFeed: true",
         "youtube": f'title: $title, categoryId: "{KANAL.get("yt_kategoria", "24")}", privacy: public'}[sluzba]
    if KANAL.get("oznacit_ai"):
        if "isAiGenerated" in polia_siete(sluzba):
            m += ", isAiGenerated: true"
        else:
            print(f"  [{sluzba}] API nepozna isAiGenerated, oznacenie je len v popise")
    return f"{{ {sluzba}: {{ {m} }} }}"


def naplanuj(sluzba, url, titulok, popis, due):
    """1 prispevok na 1 siet. Neopakuje sa: post mohol vzniknut aj pri chybe spojenia."""
    yt = sluzba == "youtube"
    q = f"""mutation($channelId: ChannelId!, $text: String!, $url: String!, $dueAt: DateTime!{", $title: String!" if yt else ""}) {{
  createPost(input: {{ channelId: $channelId, text: $text, schedulingType: automatic, mode: customScheduled,
    dueAt: $dueAt, assets: [{{ video: {{ url: $url }} }}], metadata: {metadata(sluzba)} }}) {{
    ... on PostActionSuccess {{ post {{ id }} }}
    ... on MutationError {{ message }}
  }}
}}"""
    v = {"channelId": KANAL["kanaly"][sluzba], "text": popis[:2000], "url": url,
         "dueAt": due.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")}
    if yt:
        v["title"] = titulok[:100]
    res = gql(q, v).get("createPost") or {}
    if not res.get("post"):
        raise RuntimeError(res.get("message") or str(res)[:200])
    return res["post"]["id"]


def priamo_na_youtube(z, due):
    """Nahra video zo zasoby rovno na YouTube (bez Buffera) a vrati jeho ID."""
    with tempfile.TemporaryDirectory() as tmp:
        mp4 = stiahni_zo_zasoby(z["slug"], tmp)[0]
        return youtube.nahraj(mp4, z["titulok"], z["popis"], due, KANAL.get("yt_id"), KANAL.get("yt_kategoria", "24"), KANAL.get("oznacit_ai"))


def chyba_siete(z):
    return [s for s in KANAL["kanaly"] if s not in z["sluzby"]]


def do_buffera(z, due):
    """Naplanuje chybajuce siete videa z (zaznam vo vydane). Vrati False len pri skutocnej chybe, nie pri dennom strope."""
    ok = True
    for s in chyba_siete(z):
        if s == "youtube" and youtube.zapnute():
            try:
                z["sluzby"][s] = "yt:" + priamo_na_youtube(z, due)
                z.get("chyby", {}).pop(s, None)
                print(f"  [youtube] nahrate priamo, vyjde {due:%d. %m. %H:%M}")
                continue
            except youtube.Odmietnute as e:
                if z.get("yt_nejasne"):      # skorsi pokus mohol video nahrat a teraz sa to neda overit: Buffer by ho zdvojil
                    z.setdefault("chyby", {})[s] = str(e)[:200]
                    varuj(f"{KANAL['meno']}: YouTube nevie overit nedobehnute nahratie ({str(e)[:160]}), skusi dalsi beh")
                    ok = False
                    continue
                varuj(f"{KANAL['meno']}: YouTube priame nahratie odmietol ({str(e)[:160]}), skusam Buffer")
            except Exception as e:           # vysledok je nejasny: Buffer by mohol video zdvojit, dalsi beh zisti podla titulku, ci tam je
                z["yt_nejasne"] = True
                z.setdefault("chyby", {})[s] = str(e)[:200]
                varuj(f"{KANAL['meno']}: YouTube priame nahratie nedobehlo ({str(e)[:160]}), skusi dalsi beh")
                ok = False
                continue
        if z["pokusy"].get(s, 0) >= 3:       # pocitadlo plati len pre Buffer, priame nahratie sa skusa vzdy
            continue
        try:
            z["sluzby"][s] = naplanuj(s, z["video"], z["titulok"], z["popis"], due)
            z.get("chyby", {}).pop(s, None)
            print(f"  [{s}] naplanovane {due:%d. %m. %H:%M}")
        except Exception as e:
            z.setdefault("chyby", {})[s] = str(e)[:200]
            if STROP in str(e):
                varuj(f"{KANAL['meno']}: {s} ma denny strop Buffera, {z['slug']} doplni dalsi beh")
                continue
            if "BUFFER_TOKEN chyba" in str(e) or "Buffer odmietol token" in str(e):   # token plati pre vsetky videa: nie je to pokus
                varuj(f"{KANAL['meno']}: {s} caka na novy BUFFER_TOKEN, {z['slug']} doplni beh po jeho obnove")
                ok = False
                continue
            z["pokusy"][s] = z["pokusy"].get(s, 0) + 1
            ok = False
            print(f"  [{s}] CHYBA: {str(e)[:200]}")
    return ok


def prispevky(stav, pocet=50):
    """Prispevky organizacie v danom stave (scheduled, sending, error, sent), najnovsie prve."""
    org = gql("query{account{organizations{id name}}}")["account"]["organizations"][0]["id"]
    q = ('query($o:OrganizationId!,$s:[PostStatus!],$n:Int){posts(first:$n, input:{organizationId:$o, filter:{status:$s}, '
         'sort:[{field:dueAt,direction:desc}]}){edges{node{id status dueAt channelId text error{message}}}}}')
    return [e["node"] for e in (gql(q, {"o": org, "s": [stav], "n": pocet}).get("posts") or {}).get("edges") or []]


def vrat_zlyhane(st):
    """Buffer prispevok prijal, ale siet ho v case zverejnenia odmietla (stav error): zaznam ide spat medzi chybajuce."""
    if not any(z["sluzby"] for z in st["vydane"][-7:]):
        return
    try:
        zle = {p["id"]: (p.get("error") or {}).get("message") or "neznama chyba" for p in prispevky("error")}
    except Exception as e:
        print("  stav prispevkov sa nepodarilo precitat:", str(e)[:200])
        return
    for z in st["vydane"][-7:]:
        for s, pid in list(z["sluzby"].items()):
            if pid in zle:
                z["sluzby"].pop(s)
                z.setdefault("chyby", {})[s] = zle[pid][:200]
                if "limit" not in zle[pid].lower():      # strop sa skusa stale, skutocna chyba najviac 3x
                    z["pokusy"][s] = z["pokusy"].get(s, 0) + 1
                varuj(f"{KANAL['meno']}: {z['slug']} na {s} zlyhal pri zverejneni: {zle[pid][:160]}")


# ------------------------------------------------------------------ rezimy
def cielovy_den(now):
    """Beh po 4:00 pripravuje zajtrajsi den (telefon nahrava o 4:00), beh po polnoci este dnesny."""
    return (now - dt.timedelta(hours=4)).date() + dt.timedelta(days=1)


def termin(den, hodina, now):
    due = dt.datetime.combine(den, dt.time(hodina, random.randint(6, 40)), tzinfo=tz())
    return due if due >= now + dt.timedelta(minutes=30) else now + dt.timedelta(minutes=40)


def video(st, hodina):
    now = teraz()
    den = cielovy_den(now)
    posledny = max((v["den"] for v in st["vydane"]), default="")
    if posledny >= den.isoformat():
        print(f"video na {den:%d. %m.} uz je pripravene ({st['vydane'][-1]['slug']}) - nic nerobim")
        return True
    if not st["fronta"]:
        varuj(f"{KANAL['meno']}: zasoba je prazdna - na {den:%d. %m.} nevyjde nic")
        return False
    slug = st["fronta"][0]
    due = termin(den, hodina, now)
    print(f"{KANAL['meno']}: {slug} -> telefon {den:%d. %m.} o 4:00, YouTube a Instagram {due:%d. %m. %H:%M}")
    with tempfile.TemporaryDirectory() as tmp:
        mp4, txt, jpg, titulok, popis = stiahni_zo_zasoby(slug, tmp)
        if KANAL["telefon"] == "stav":
            url = telefon_stav(slug, mp4, txt, jpg, titulok, popis, due)
        else:
            url = telefon_drop(slug, mp4, txt, jpg)
    z = {"slug": slug, "den": den.isoformat(), "due": due.isoformat(timespec="seconds"), "titulok": titulok, "popis": popis,
         "video": url, "sluzby": {}, "chyby": {}, "pokusy": {}}
    st["fronta"].pop(0)
    st["vydane"].append(z)
    uloz(STAV, st)                       # telefon uz video ma; keby Buffer spadol, nevyda sa druhykrat
    ok = do_buffera(z, due)
    if KANAL["telefon"] == "stav":
        p = KOREN / "state.json"
        s = nacitaj(p)
        s["episodes"][str(s["next_ep"] - 1)]["buffer"] = sorted(z["sluzby"])
        uloz(p, s)
    uloz(STAV, st)
    if len(st["fronta"]) <= MIN_ZASOBA:
        varuj(f"{KANAL['meno']}: v zasobe zostava {len(st['fronta'])} videi")
    return ok


def doplnit(st):
    """Siete, ktore nevysli (denny strop Buffera, chyba pri zverejneni): co najskor znova, najdlhsie tyzden spatne."""
    now, ok, n = teraz(), True, 0
    vrat_zlyhane(st)
    for z in st["vydane"][-7:]:
        if not chyba_siete(z):
            continue
        due = dt.datetime.fromisoformat(z["due"])
        if due < now + dt.timedelta(minutes=30):     # uz malo vyjst: hned po 9:00, inak o chvilu; viac videi po hodine
            rano = dt.datetime.combine(now.date(), dt.time(9, random.randint(6, 25)), tzinfo=tz())
            due = max(rano, now + dt.timedelta(minutes=12)) + dt.timedelta(hours=n)
            n += 1
        print(f"doplnam {z['slug']}: {', '.join(chyba_siete(z))}")
        ok &= do_buffera(z, due)
        uloz(STAV, st)
    return ok


def kontrola(st):
    ok = True
    print(f"== {KANAL['meno']} | zasoba {len(st['fronta'])}: {', '.join(st['fronta'])}")
    r = gh("release", "view", "zasoba", "--json", "assets", tichy=True)
    mena = {a["name"] for a in json.loads(r.stdout)["assets"]} if not r.returncode else set()
    for slug in st["fronta"]:
        chyba = [x for x in ("mp4", "txt", "jpg") if f"{slug}.{x}" not in mena]
        if chyba:
            ok = False
            print(f"   CHYBA v zasobe: {slug} nema {', '.join(chyba)}")
    ok &= youtube.kontrola(KANAL.get("yt_id"))
    try:
        gql("query{account{id}}")
        print("== Buffer token OK")
        for s in KANAL["kanaly"]:
            print(f"   polia {s}:", ", ".join(sorted(polia_siete(s))) or "schema nedostupna")
        meno = {v: k for k, v in KANAL["kanaly"].items()}
        for stav in ("scheduled", "sending", "error"):
            uzly = prispevky(stav)
            print(f"== {stav}: {len(uzly)}")
            for p in uzly[:14]:
                print(f"   {p['dueAt']} {meno.get(p['channelId'], '?'):9} {re.sub(chr(10), ' ', p.get('text') or '')[:60]}"
                      + (f" | {p['error'].get('message')}" if p.get("error") else ""))
    except Exception as e:
        ok = False
        print("== Buffer CHYBA:", str(e)[:300])
    return ok


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("rezim", choices=["video", "kontrola", "doplnit"])
    ap.add_argument("--hodina", type=int, default=None, help="hodina zverejnenia YouTube a Instagram (Bratislava)")
    a = ap.parse_args()
    st = nacitaj(STAV)
    if zorad_frontu(st) and a.rezim != "kontrola":
        uloz(STAV, st)
    if a.rezim == "kontrola":
        ok = kontrola(st)
    elif a.rezim == "doplnit":
        ok = doplnit(st)
    else:
        ok = doplnit(st)                  # najprv dlhy zo starsich dni, potom dnesne video
        ok = video(st, a.hodina if a.hodina is not None else KANAL["hodina"]) and ok
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
