# Písanie scenárov do fronty (MindBlownDaily, papierová fabrika)

Fabrika berie hotové scenáre z `factory/queue/*.json` (abecedne, `001-…`, `002-…`). Každý deň:
`python engine/factory.py` → vizuálna réžia (chrome, prechod, karta, kamera, postava, paleta, slučka, hudba — bez opakovania
voči `factory/history.json`) → `compose.py` → render → `out/<slug>.mp4` + `_qc.jpg` + `.txt` (popis + kredit hudby) → scenár ide do `factory/done/`.

Scenáre píše Claude v dávkach (napr. 10–20 naraz, „zásoba dopredu“). Bezplatný Groq (`--groq`) je len záloha:
v teste 26.9. písal kostrbato a s chybnými faktami („bone cells soften after 7 days“, „immune cells shrink“).

## Formát jedného scenára
```json
{
 "topic": "What happens if ...?",
 "title": "max 6 slov, bez čísel, pomlčiek a slova you",
 "hook": "hovorená otázka, max 9 slov",
 "banner": ["RIADOK 1 max 16 znakov", "RIADOK 2 max 12"],
 "format": "timeline | countdown | gauge",
 "env": "room | space | field",  "scene": "úvodná scéna (nepovinné)",
 "outfit": "tshirt | hoodie | pajamas | labcoat | suit",
 "mood_music": "tense | playful | wonder | calm",
 "face0": "smile | neutral | excited",
 "beats": [{"label": "24 HOURS", "line": "After twenty-four hours, ...", "shots": [ ... ]}],
 "end": {"line": "krátka otázka divákovi (komentáre)", "do": [{"r": "recover", "at": "slovo"}, {"r": "wave", "at": "slovo"}]},
 "description": "1 veta", "tags": ["#..."],
 "facts": [{"claim": "...", "source": "NIH / NASA / CDC / FDA / Mayo Clinic ..."}]
}
```
- 4–6 beatov, vety 6–14 slov, spolu ~60–90 slov (video 25–35 s). Nadpisy: timeline `24 HOURS`, `3 DAYS`, `1 WEEK`,
  `6 MONTHS` (rastú); countdown `#5` … `#1`; gauge `1 CUP`, `4 CUPS`, `40°C`, `10 KM` (max 7 znakov).
- Čas sa hovorí PRIRODZENE (user 26.9.: „nie hour 24, ale after 24 hours“): „After twenty-four hours, …“, „By day three, …“,
  „After a week, …“, „Six months in, …“. Nikdy robotické „Hour twenty-four.“ / „Day three.“ na začiatku vety.
- Fakty: len dobre doložené, konzervatívne formulácie („can“, „about“), žiadne rady lekára, zdroj do `facts`.
- Koniec: otázka divákovi; vizuál napr. `recover` / `wave`. Slučku rieši automat: po dobehnutí pohybov sa všetko plynulo
  vráti do prvého snímku (žiadne zatmenie ani prázdna karta — user 26.9.: „každé má divný koniec“).

## Otvorenie – prvých 8 s (platí pre všetky videá od 20. 12. 2026, podrobne V2.md §4b)
- Snímka 0: situácia aj stávka/voľba sú na obraze, veľké a čitateľné; do 0,5 s sa niečo jasne pohne.
- 0–8 s: niečo nové aspoň každých ~1,2 s (prvok, kamera, strih, veľká zmena); nič nestojí dlhšie.
- 4.–8. s: druhý hák = nová vizuálna udalosť + nové napätie v texte (so zdrojom, bez prezradenia odpovede).
- Koniec: konkrétna výzva na komentár („Comment A or B“ / „your number“) aj na obraze; slučka ostáva.
- Kontrola: `python -X utf8 engine/opening.py out/<slug>.mp4 --spec <spec>` → `otvorenie: OK`.

## Prostredie a scény (user: „keď je to o nejakom prostredí, tak si v tom prostredí“)
Prostredie a scénu vyber **podľa témy**, nie automaticky obývačku. Scéna sa môže **meniť s dejom**: beat dostane
`"scene": "..."` a platí od neho ďalej (prechod a zvuk rieši automat, slučka sa vráti do úvodnej scény). Max 2–3 zmeny na video.
- room: `couch` (obývačka, gauč), `desk` (pracovný stôl so zapnutým počítačom – obrazovky, sedenie, práca z domu),
  `bed` (spálňa s posteľou – spánok, noc; kombinuj s `mood night`).
- field: `meadow` (lúka, strom), `mountain` (hory, skaly, štíty so snehom), `summit` (vrchol – oblaky pod tebou, vlajky),
  `road` (cesta s cieľovou bránou a mestom v pozadí – beh, chôdza, doprava).
- space: `station` (stanica s obrazovkou misie), `mars` (povrch Marsu – červené skaly, kupola, rover).
Príklady: Everest = `mountain` → posledný beat `summit`; Mars = `station` → beat „on Mars“ `mars`; obrazovky = `desk` celé;
málo spánku = `bed` + `mood night`, potom `couch`.

## Postava
Réžia strieda človeka (šatník, účes, pleť) a zvieratá – tá istá postava s ušami, ňufákom a chvostom: `cat`, `dog`, `bear`
(cca každé tretie video). Scenár môže druh určiť: `"hero": {"species": "cat", "fur": "gray"}` (fur: orange gray brown dark black white cream golden tan).

## Výzva na konci (CTA)
Automat pridá na koniec (počas záverečnej otázky) malú nálepku pod nadpis: COMMENT BELOW / FOLLOW FOR MORE / SAVE THIS ONE /
SHARE WITH A FRIEND – strieda ju réžia bez opakovania. V spec ju možno určiť `"cta": "COMMENT BELOW"` alebo vypnúť `"cta": false`.
Banka tém: `python engine/topics.py --top-up 40` (Groq navrhne nové „What happens if…?“ témy, `--prune` vyhodí jednotvárne).

## Slovník vizuálov
Svet (`{"type": "world", "do": [{"r": ..., "arg"?: ..., "at": "slovo z vety"}]}`):
`face` (neutral smile happy worried shocked tired sleepy angry pain pant dry sick dizzy excited), `puffy`, `skinny_legs`,
`thin_arms`, `bigger`, `taller`, `slump`, `yawn`, `nod`, `sweat`, `steam`, `puff`, `shiver` (arg s), `zzz`, `stars`, `pain`,
`heartbeat` (arg počet), `hallucinate`, `thumbs_up`, `wave`, `recover`, `jog` / `walk` (beh / chôdza na mieste, arg s), `mood` (night hot cold normal), `badge` (len room).
Panely (`{"type": "panel", "panel": ..., "do": [{"a": ..., "at": ...}]}`, každý max raz, okrem stat):
heart `beat|fast|slow` · brain `pulse|wobble|shrink` · blood `flow|thick|toxins` · kidneys `flow|save|fail` · ear `confused` ·
spine `stretch` (+`badge`: [hore, veľké, dole]) · bone `weaken` (+`badge`: [veľké, malé]) · eye `flatten|blur` ·
stat (`big` ≤9 znakov, `small` ≤18, `icon`: clock calendar drop heart brain bolt flame snow moon bone cup bed sun phone rocket
lungs muscle apple up down eye).
Pravidlá: beat 1 = svet; nikdy 3 panely za sebou; druhý záber v beate potrebuje `"from": "slovo"`; `at`/`from` = presné slovo z vety.

## Kontrola pred zaradením
`python engine/compose.py specs/<slug>.json --snap 1,4,8,12,16,20` (alebo `factory.py --snap`) a pozrieť kontaktný hárok:
nič sa neprekrýva, vizuál sedí na slová, slučka (prvý = posledný snímok).
Nové recepty/panely/prostredia pridávať do `lib/` + do slovníka v `engine/compose.py` a tu.

## Kontrola faktov (groq scenare)
Groq si vymýšľa detaily, preto každý nový groq scenár z `engine/refill.py` prejde `engine/factcheck.py`: Wikipedia (1-2 články, ~3500 znakov)
+ Groq vypíše tvrdenia (supported / unsupported / contradicted). Contradicted (alebo >2 nepodložené konkrétne mená/čísla) = jedno prepísanie
len chybných riadkov a opakovaná kontrola; stále zlé = presun do `factory/queue_rejected/` (nikdy sa nemaže, téma ostane použitá).
Výsledok je v scenári: `"factcheck": {"ok": true|false|null, "checked_at", "source": [url], "fixed": n}`; `ok: null` = Wikipedia/Groq nebola dostupná,
scenár sa nezablokuje, ale render ho zaradí až za overené (Claude-písané 001-899 sa nekontrolujú, idú prvé).
`python engine/factcheck.py --queue [--max N]` skontroluje celú frontu (alebo workflow „Factcheck queue (MindBlown)“); offline test: `python engine/test_factcheck.py`.
Hranica: model nezachytí všetko (napr. spúšťač mechanizmu), takže kontrola znižuje chyby, nie je zárukou.

## Samoučenie (týždenný experiment, `engine/learn.py`)
Denný workflow spustí `python engine/learn.py daily`: (1) `record` stiahne verejný `videos.json` z dashboardu, spáruje videá so
scenármi v `factory/done` (YouTube podľa názvu, TikTok/IG podľa popisu) a do `factory/perf.json` zapíše pozretia vo veku ~48 h
(`v48` = prvé pozorovanie vo veku 2–4 dni; ak prvé prišlo neskôr = `late`, neporovnáva sa – staršie videá majú viac pozretí).
(2) `weekly`: keď experiment beží ≥ 7 dní, porovná medián `v48` videí s jeho tagom (`"exp"` v scenári) s ostatnými videami
z posledných 14 dní, po platformách, potom medián pomerov. ≥ +15 % a ≥ 3 videá = `kept` (pokyn ide natrvalo do `rules`),
inak `reverted` (6 týždňov sa neopakuje); kým nie sú 3 videá s `v48`, čaká max 14 dní.
Ďalší experiment: najprv „skopíruj víťaza“ (video ≥ 2× medián susedných videí ±3 dni, geometrický priemer platforiem; Groq z neho
spraví jednu prenositeľnú inštrukciu), inak ďalšia páčka zo zoznamu `PROFILES` v `learn.py` (titulok ≤ 4 slová, hook ako tvrdenie,
„you“ POV, krátky prvý riadok, countdown, mýtus, extrémne prostredia, „follow for part two“).
Stav: `factory/experiments.json` {current, rules, history}; verejné zhrnutie pre dashboard `factory/experiment_status.json`.
Groq scenarista dostane `rules` + pokyn experimentu na koniec promptu (max 700 znakov) a nový scenár tag `"exp"`; render berie
v rámci rovnakej priority faktov najprv scenáre aktuálneho experimentu (overené vždy pred neoverenými). Claude-písané dávky
môžu dostať `"exp"` ručne. Ručne: `python engine/learn.py status`, `weekly --force` (vyhodnotí hneď), test `python engine/test_learn.py`.
