# Clone pppmtl → PIPITA.CA (Pi Pita) — 2026-12-14 — Taktak

Ordre de Matt 2026-12-14 18:22 EST : cloner pppmtl dans chaque dépôt de marque, même exact sauf logo/texte, + les 72 adresses centres d'achat.

## Source et recette
- Source : `takatakca/pppmtl` main `a3fbf33ece369690876ec3c7f129208b0a2b6404` (cloné de GitHub, pas le local périmé).
- Recette BMBD.CA prouvée : arbre pppmtl + `Dockerfile`/`.dockerignore` de BMBD.CA (pointés sur PIPITA.CA) + `src/config/brands.ts` réglé sur la marque (`DEFAULT_BRAND_ID = "pipita"`).
- Logo/texte/nom : la config de marque existante de Pi Pita (icône, couleurs, textes, plats) devient la marque par défaut; aucun visuel nouveau créé.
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
