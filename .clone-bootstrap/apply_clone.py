#!/usr/bin/env python3
"""Clone pppmtl (exact site tree) into a brand repo, BMBD recipe.
Usage: apply_clone.py --src <pppmtl> --bmbd <BMBD.CA> --target <repo>
  --brand-id pipita --repo PIPITA.CA --brand-name "Pi Pita"
  [--domain dejeunermontreal.ca] --locations <sanitized locations-72.json>
Exclusions (documented in docs/CLONE-PPPMTL-2026-12-14.md):
  QUADRO-HOLDINGS/ (invoices .eml, not site code; BMBD recipe excludes it),
  mobile/ + ppp-only workflows (deploy/diagnostic/proof/format/mobile).
Preserves target README.md + COMPANY-INFORMATION.md byte-identical.
"""
import argparse, json, os, re, shutil, sys

p = argparse.ArgumentParser()
for a in ("src", "bmbd", "target", "brand-id", "repo", "brand-name", "locations"):
    p.add_argument("--" + a, required=True)
p.add_argument("--domain", default="")
args = p.parse_args()
SRC, BMBD, TGT = args.src, args.bmbd, args.target
BID, REPO, BNAME = args.brand_id, args.repo, args.brand_name

preserved = {}
for name in ("README.md", "COMPANY-INFORMATION.md"):
    path = os.path.join(TGT, name)
    assert os.path.isfile(path), f"missing preserved {name}"
    preserved[name] = open(path, "rb").read()

# The pinned source already ships these public locations, their config, and one rendered section.
location_data = "src/data/locations-72.json"
location_files = (
    location_data,
    "src/config/locations-72.ts",
    "src/config/locations-72.test.ts",
    "src/components/locations/locations-72-section.tsx",
    "src/routes/locations.index.tsx",
)
for rel in location_files:
    assert os.path.isfile(os.path.join(SRC, rel)), f"missing pinned locations component {rel}"

expected_counts = {"total": 72, "confirmed": 67, "pending": 5}


def public_locations(path):
    with open(path, encoding="utf-8") as source:
        payload = json.load(source)
    rows = payload["locations"]
    assert payload["meta"]["counts"] == expected_counts
    assert len(rows) == expected_counts["total"] and len({row["id"] for row in rows}) == len(rows)
    confirmed = [row for row in rows if row["status"] == "confirmed"]
    pending = [row for row in rows if row["status"] == "pending"]
    assert len(confirmed) == expected_counts["confirmed"] and len(pending) == expected_counts["pending"]
    address_fields = ("address", "city", "postal_code")
    identity_fields = ("id", "name", "region", "status")
    public_fields = set(identity_fields + address_fields + ("province",))
    assert all(row.keys() <= public_fields for row in rows)
    assert all(all(row.get(field) for field in address_fields + ("province",)) for row in confirmed)
    assert all(all(not row.get(field) for field in address_fields) for row in pending)
    normalized_rows = []
    for row in rows:
        fields = identity_fields
        if row["status"] == "confirmed":
            fields += address_fields + ("province",)
        normalized_rows.append(tuple(row.get(field) for field in fields))
    return normalized_rows


assert public_locations(os.path.join(SRC, location_data)) == public_locations(args.locations), (
    "pinned locations do not match the sanitized bootstrap payload"
)

# Wipe target working tree except .git and bootstrap payload.
for entry in os.listdir(TGT):
    if entry in (".git", ".clone-bootstrap"):
        continue
    path = os.path.join(TGT, entry)
    if entry == ".github":
        # keep only the bootstrap workflow, removed again below
        for root, dirs, files in os.walk(path):
            for f in files:
                fp = os.path.join(root, f)
                if f != "clone-bootstrap.yml":
                    os.remove(fp)
        continue
    shutil.rmtree(path) if os.path.isdir(path) else os.remove(path)

# Exclude the separate mobile app, not the public mobile API and server library.
EXCLUDE_DIRS = {"QUADRO-HOLDINGS", "mobile"}
KEEP_WORKFLOWS = {"ci.yml"}
copied = 0
for root, dirs, files in os.walk(SRC):
    rel = os.path.relpath(root, SRC)
    dirs[:] = [d for d in dirs if d != ".git" and not (rel == "." and d in EXCLUDE_DIRS)]
    for f in files:
        r = os.path.join(rel, f) if rel != "." else f
        if r.startswith(".github/workflows/") and f not in KEEP_WORKFLOWS:
            continue
        dst = os.path.join(TGT, r)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(os.path.join(root, f), dst)
        copied += 1

for name, data in preserved.items():
    open(os.path.join(TGT, name), "wb").write(data)

def edit(rel, fn):
    path = os.path.join(TGT, rel)
    s = open(path, encoding="utf-8").read()
    s2 = fn(s)
    assert s2 != s, f"no change in {rel}"
    open(path, "w", encoding="utf-8").write(s2)

# Dockerfile + .dockerignore from BMBD recipe, pointed at this repo.
docker = open(os.path.join(BMBD, "Dockerfile"), encoding="utf-8").read()
docker = docker.replace("https://github.com/takatakca/BMBD.CA.git",
                        f"https://github.com/takatakca/{REPO}.git")
docker = docker.replace("# BMBD — image Docker", f"# {REPO} ({BNAME}) — image Docker")
docker = docker.replace("printf 'BMBD source commit:", f"printf '{REPO} source commit:")
assert REPO in docker and "BMBD.CA.git" not in docker
open(os.path.join(TGT, "Dockerfile"), "w", encoding="utf-8").write(docker)
shutil.copy2(os.path.join(BMBD, ".dockerignore"), os.path.join(TGT, ".dockerignore"))

# CI: drop mobile steps (mobile/ excluded, BMBD recipe).
def fix_ci(s):
    s = re.sub(r"      - name: Set up Node for mobile ordering logic tests\n"
               r"        uses: actions/setup-node@v4\n"
               r"        with:\n"
               r"          node-version: 22\n"
               r"      - name: Test mobile ordering logic\n"
               r"        run: node --experimental-strip-types --test mobile/test/logic\.check\.mjs\n",
               "", s)
    assert "mobile/test" not in s
    return s
edit(".github/workflows/ci.yml", fix_ci)

# brands.ts: default brand = this brand; optional canonical domain override.
def fix_brands(s):
    s, n = re.subn(r'export const DEFAULT_BRAND_ID: BrandId = "ppp";',
                   f'export const DEFAULT_BRAND_ID: BrandId = "{BID}";', s)
    assert n == 1
    s = s.replace("Anything else is PPP.", f"Anything else is {BNAME} (this repo's brand).")
    if args.domain:
        pat = re.compile(r'(id: "' + BID + r'",\n    domain: ")[^"]+(",\n)'
                         r'(    publicListingUrl: "[^"]+",\n)?')
        s, n = pat.subn(r"\g<1>" + args.domain + r"\g<2>", s)
        assert n == 1, f"domain override failed for {BID}"
    return s
edit("src/config/brands.ts", fix_brands)

# The fallback brand owns this domain, but PPP's external channels belong only to PPP.
def fix_ordering_channels(s):
    original = "if (brand.id === DEFAULT_BRAND_ID) return orderingChannels;"
    assert s.count(original) == 1, "unexpected source ordering channel guard"
    return s.replace(original, 'if (brand.id === "ppp") return orderingChannels;')

edit("src/context/brand.tsx", fix_ordering_channels)

# brands.test.ts: fallback + domain expectations follow the brand.
def fix_brands_test(s):
    s = s.replace('it("falls back to PPP for any other host"',
                  f'it("falls back to {BNAME} for any other host"')
    for host in ('""', '"evil.example.com"', '"ooeuf.ca.evil.example.com"'):
        old = f'expect(resolveBrandId({host})).toBe("ppp");'
        assert old in s, old
        s = s.replace(old, f'expect(resolveBrandId({host})).toBe("{BID}");')
    if args.domain:
        s = s.replace('expect(resolveBrandId("dejeuner.ooeuf.ca")).toBe("dejeuner");',
                      'expect(resolveBrandId("dejeunermontreal.ca")).toBe("dejeuner");')
        s = s.replace('expect(resolveBrandId("placeafrique.bolon.ca")).toBe("placeafrique");',
                      'expect(resolveBrandId("placeafrique.ca")).toBe("placeafrique");')
    return s
edit("src/lib/brand/__tests__/brands.test.ts", fix_brands_test)

# Clone note, signed.
os.makedirs(os.path.join(TGT, "docs"), exist_ok=True)
domain_line = f"\n- Domaine canonique de la marque réglé à `{args.domain}` dans `src/config/brands.ts`." if args.domain else ""
open(os.path.join(TGT, "docs/CLONE-PPPMTL-2026-12-14.md"), "w", encoding="utf-8").write(f'''# Clone pppmtl → {REPO} ({BNAME}) — 2026-12-14 — Taktak

Ordre de Matt 2026-12-14 18:22 EST : cloner pppmtl dans chaque dépôt de marque, même exact sauf logo/texte, + les 72 adresses centres d'achat.

## Source et recette
- Source : `takatakca/pppmtl` main `a3fbf33ece369690876ec3c7f129208b0a2b6404` (cloné de GitHub, pas le local périmé).
- Recette BMBD.CA prouvée : arbre pppmtl + `Dockerfile`/`.dockerignore` de BMBD.CA (pointés sur {REPO}) + `src/config/brands.ts` réglé sur la marque (`DEFAULT_BRAND_ID = "{BID}"`{domain_line}).
- Logo/texte/nom : la config de marque existante de {BNAME} (icône, couleurs, textes, plats) devient la marque par défaut; aucun visuel nouveau créé.
- Canoniques déjà dans la source, vérifiés : téléphone 450-999-4999 (`GROUP_PHONE`), frais de livraison 5,00 $ (`DELIVERY_FEE_CENTS = 500`), menu catalogue v3 partagé, Clover On2GO.CA unique.
- Préservés byte-identiques du dépôt d'origine : `README.md`, `COMPANY-INFORMATION.md`.

## Exclusions documentées (pas du code de site)
- `QUADRO-HOLDINGS/` : factures .eml de pppmtl, pas le site; recette BMBD exclue aussi. Ne pas répandre les factures dans chaque dépôt de marque.
- `mobile/` + workflows ppp seulement (deploy-coolify, format-once, mobile, ppp-*) : app mobile du groupe et déploiements pppmtl; seul `ci.yml` est conservé (étapes mobile retirées, comme BMBD).
- Aucun domaine Coolify déplacé : l'app unique `bmbd` reste en production; ce dépôt est le clone de code, déploiement par marque = décision séparée.

## 72 emplacements
- La source épinglée fournit déjà `src/data/locations-72.json`, la configuration, le test et une section sur `/locations`. Les données publiques sont comparées au payload assaini avant leur copie.
- 67 confirmés affichés avec adresse; 5 en attente marqués « à venir » sans adresse (adresse non établie, jamais inventée). Références fiscales et adresses candidates retirées de la copie publique.

— Taktak
''')

# Remove bootstrap payload + workflow.
shutil.rmtree(os.path.join(TGT, ".clone-bootstrap"), ignore_errors=True)
bw = os.path.join(TGT, ".github/workflows/clone-bootstrap.yml")
if os.path.exists(bw):
    os.remove(bw)

# Asserts canoniques.
brands = open(os.path.join(TGT, "src/config/brands.ts"), encoding="utf-8").read()
assert f'DEFAULT_BRAND_ID: BrandId = "{BID}"' in brands
assert '"(450) 999-4999"' in brands
delivery = open(os.path.join(TGT, "src/config/delivery.ts"), encoding="utf-8").read()
assert "DELIVERY_FEE_CENTS = 500" in delivery
print(f"OK {REPO} brand={BID} copied={copied}")
