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


## Reprise de finalisation — 2026-12-08

- Dépôt confirmé : `takatakca/PIPITA.CA`, branche `taktak/clone-pppmtl-pipita`, PR brouillon #1 vers `main`. La PR reste ouverte et non fusionnée.
- Reprise exacte du HEAD précédent `bf52a0d34cba6cbac64a23df6d9b7fd43be2f11f`. CI du 2026-12-07 : job Typecheck/lint/tests/build réussi, job PostgreSQL échoué sur une seule assertion de format du titre Clover dans `durable-orders.pg.test.ts:205`; le code exécutait bien le titre, mais le test attendait `Pi Pita-` alors que le contrat et la séquence de commande utilisent `PITA-`.
- Correctif ciblé appliqué sur la même branche : assertion attend maintenant `🌐 Site web · PITA-`. Commit `6c6b8d5a7733bdcd8a56bf89b7448e6bc2e2519f`. Aucun code de production ni secret modifié. À la dernière vérification, aucun nouveau run CI/status associé au nouveau SHA n'était visible; correctif NON encore validé par CI.
- Google Drive n'est pas accessible dans cette session : le connecteur Google Drive est désactivé par l'administrateur (DISABLED_BY_ADMIN / NOT_AVAILABLE). Les notes Drive n'ont donc pas pu être relues ni mises à jour. Ne pas prétendre le contraire.
- Analyse concurrent mise à jour le 2026-12-08 à partir du site officiel Boustan : commande en ligne, application de fidélité (points, récompenses, favoris, commandes planifiées, deals flash), constructeur de repas, traiteur/Party Pak, communication des options halal/végétariennes/véganes/sans gluten (FAQ en contradiction à contrôler pour le sans gluten). Références: https://www.eatboustan.com/fr et https://www.eatboustan.com/faq. Recommandations pour Pi Pita : renforcer visibilité des récompenses et des offres; envisager une page/formulaire traiteur et commandes de groupe sans inventer prix; ne publier allergènes/certifications qu'après validation cuisine.
- Bloqueurs inchangés : confirmation Matt des heures NDG (11–23 h ordre du 05/12 contre fiche maître Google Drive et Google/Apple Maps 16–3 h); validation menu/prix v3 versus Clover; logo officiel; confirmation des profils sociaux et plateformes (TikTok seul confirmé; Uber Eats NDG lié; DoorDash/Skip non confirmés); secrets Clover et DATABASE_URL/Coolify; vérification en direct du déploiement et du flux paiement/commande/print; textes longs de marque.
- Le workflow de déploiement GitHub Actions est opt-in et ne doit pas être activé en parallèle du déploiement natif Coolify. Aucun déploiement déclenché ici. Aucune charge réelle, aucun paiement, aucune communication externe effectuée.
- Domaine pipita.ca est mentionné comme existant dans les notes de déploiement, mais le déploiement actif doit être confirmé dans Coolify; l'ancien état de la production ne vaut pas preuve du SHA actuel.

- Contrôle de visibilité publique (index tiers, scan du 2026-11-18 retrouvé le 2026-12-08) : le site pipita.ca était lisible avec 198 prix et un lien de commande Clover, mais l'index attribue des données erronées/historiques (nom « PI-PITA Libanais », 24/7, téléphone 450-999-3999, adresse 6241 boul. Léger) et note l'absence de données structurées complètes et de llms.txt. Ne pas reprendre ces données. Actions SEO techniques proposées après validation des faits : JSON-LD LocalBusiness/Restaurant avec les deux adresses/heures/téléphone canoniques, corriger toute donnée historique exposée, ajouter llms.txt et vérifier HTTPS/canonical. Le scan tiers signale HTTPS non fonctionnel à sa date de mesure; état actuel non vérifié depuis l'origine.
- Vérification directe de `https://pipita.ca/` le 2026-12-08 (page indexée/crawlée 3 jours auparavant) : site public répond et affiche la marque Pi Pita, menu complet, lien Clover et liens Uber Eats/DoorDash pour les deux emplacements. Écarts LIVE visibles à corriger après validation canonique : NDG affiche H4B 2V5 alors que COMPANY-INFORMATION.md v3 donne H3X 2B6; téléphone Contact affiche +1 514-458-4587 alors que la donnée groupe/restaurants canonique donne +1 450-999-4999 (le WhatsApp utilise le numéro canonique). Les heures ne sont pas affichées dans le contenu extrait. Le lien Facebook en tête ne peut pas être validé depuis la page. Ne pas éditer ces faits sans résolution selon l'ordre « lire la donnée vivante et demander à Matt en cas de conflit ».
- Cette lecture directe contredit le rapport de scan tiers du 18 novembre concernant HTTPS non fonctionnel : le site a été ouvert en HTTPS aujourd'hui. HTTPS répond donc à l'instant de la consultation; l'ancien signal du scan est historique.
- CI déclenchée pour HEAD `7c464b871c7c87d62b3fdda0a0ba811b37dacbf7` (run 48167533039) était en attente au dernier contrôle; aucune validation verte encore. PR #1 reste brouillon.
