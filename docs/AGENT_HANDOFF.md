# Pi Pita (pipita.ca) — passation / état vérifié

Dernière mise à jour : 2026-12-06 — Taktak.

## Méthode (ordre de Matt, 2026-12-05)
Clone complet de la base `takatakca/pppmtl` (commit de référence `db018e1`), puis changement du logo, du nom (PPP → Pi Pita), des textes de marque, du menu et des données. Rien d'autre n'est réinventé.

## Fait et vérifié (exécuté sur cette branche)
- Copie de l'app : `src/`, `public/`, `db/`, `scripts/`, configs, CI. Marque unique `pipita`, par défaut pour tout hôte.
- Données canoniques : 450-999-4999 ; NDG 6280 av. Somerled H3X 2B6 ; Saint-Léonard 5839 rue Jean-Talon E H1S 1M4 ; heures 11 h–23 h aux deux emplacements ; Hochelaga et Léger retirés.
- Identifiants renommés : `pita*`, préfixe de commande `PITA-`, variables d'environnement `PIPITA_*`, secrets CI `PIPITA_*`.
- `bun install --frozen-lockfile` ; `tsc --noEmit` : 0 erreur ; `eslint` : 0 erreur (21 avertissements hérités) ; `vitest` : 286 réussis, 14 ignorés (tests PostgreSQL sans `DATABASE_URL`) ; `vite build` (preset node-server) : réussi.

## Non repris de pppmtl (volontairement)
`QUADRO-HOLDINGS/` (factures), `mobile/` (app mobile PPP), documents marketing/SOCIO propres à PPP, `docs/agent-notes/`.

## Blocages / à décider (Matt)
1. **Logo officiel** : aucun fichier de logo Pi Pita trouvé (Drive : « logo texte, pastille P »). Le logo actuel est la marque texte générée par le système de marques (`brand-mark.ts`). Fournir le fichier officiel (Canva) pour le remplacer dans `public/brand/` et `public/icons/`.
2. **Heures NDG** : la directive de Matt (2026-12-05) dit 11 h–23 h partout sauf PPP NDG (16 h–3 h). La fiche maître Drive (règle clone de Pierre, 2026-11-05) et Google/Apple Maps affichent 16 h–3 h pour Pi Pita NDG. Appliqué : 11 h–23 h (directive la plus récente). À confirmer.
3. **Menu et prix v3** : le site utilise le catalogue Clover partagé (`src/data/clover/inventory.snapshot.json`, instantané du 2026-10-29) ; prix = prix en succursale Clover. Le flux Drive `flux-google-merchant-pipita.csv` (198 produits) est à rapprocher de ce catalogue ; les photos « À HÉBERGER » ne sont pas incluses.
4. **Réseaux sociaux** : seul TikTok @pipita.ca est confirmé. Facebook, Instagram, X : masqués tant que les URL ne sont pas confirmées.
5. **DoorDash / Skip** : non liés (statut Inactif / non vérifié en direct). Uber Eats NDG lié (visible).
6. **Dépôt public** : `COMPANY-INFORMATION.md` contient les numéros TPS/TVQ dans un dépôt public (déjà signalé pour QUADROHOLDING par Codex, 2026-12-05). Décision de Matt requise ; rien retiré sans son accord.
7. **Déploiement** : non fait (aucun achat, rien d'envoyé). Coolify + PostgreSQL + secrets Clover restent à configurer par Matt.
8. **Textes de marque** : voir la PR pour ce qui est réécrit ; reste à relire les textes longs (à propos, aide, FAQ) pour le ton de la marque.

## Mise à jour Taktak — 2026-12-06 (après PR #1)
- Retiré: histoire PPP non vérifiée pour Pi Pita (Montréal-Nord, Sainte-Catherine, Hochelaga) dans story-band, about, around-the-web, locations (méta), support (FAQ), careers; « boisson » → « breuvage » (libellés Clover FR + feed).
- Heures: Drive (FICHE MAÎTRE, addendum 2026-11-05, règle clone de Pierre) = NDG 16 h–3 h, Saint-Léonard 11 h–23 h. L'ordre de Matt du 2026-12-05/06 = 11 h–23 h pour Pi Pita (16 h–3 h = PPP NDG seulement). Le code applique l'ordre de Matt; **conflit de sources à confirmer par Matt** (Google/Apple Maps affichent 16 h–3 h).
- Menu: la règle clone du Drive dit « même menu partout »; les termes pizza/poulet/poutine restent donc dans le menu issu du catalogue Clover maître v3 (non modifié ici). Les prix v3 doivent être vérifiés par Matt contre Clover (snapshot 2026-10-29).
- Vérifié localement: typecheck, eslint 0 erreur, vitest 286 OK, build OK. **Rien de vérifié en direct** (déploiement Coolify/PostgreSQL/Clover = infrastructure de Matt).
— Taktak
