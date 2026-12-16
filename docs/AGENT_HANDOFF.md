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


## Reprise de finalisation — 2026-12-09 (Montréal)

### Vérifications nouvelles
- GitHub Actions run `48167614010` (`PIPITA CI`) terminé avec succès sur le HEAD source de la PR avant cette mise à jour documentaire. Les deux jobs sont `success` :
  - `Typecheck, lint, tests and server build` : tous les steps terminés avec succès.
  - `PostgreSQL schema and tenant isolation` : migrations SQL et tests d'isolation, paiements atomiques, leasing/fulfillment exécutés sur PostgreSQL 16 éphémère; tous les steps réussis.
- Cette CI valide le code et les tests dans un environnement jetable; elle ne prouve PAS qu'une base PostgreSQL de production existe, que 0001–0003 y sont appliquées, ni que le runtime Coolify utilise `DATABASE_URL`.
- Revue source actuelle : `database.server.ts` crée le pool à partir de `DATABASE_URL`; `durable-orders.server.ts` persiste les commandes Clover et exécute l'outbox; `src/server.ts` démarre le worker si `DATABASE_URL` est présent. `cloverCheckoutConfigured` refuse la production sans PostgreSQL configuré, token REST Clover et identifiants Hosted Checkout/webhook. Les valeurs runtime Coolify n'ont pas été lues; aucune preuve de configuration réelle.
- `docs/DB_ROLLOUT.md` continue d'indiquer que les migrations ne sont pas confirmées appliquées sur une base LIVE. Les tests CI ne lèvent pas ce blocage.
- Audit concurrent Boustan rafraîchi sur la page officielle FR (crawl récent consulté le 2026-12-09) : mode « humeur » qui segmente les occasions, commande en ligne, bols personnalisables, app/fidélité avec points et offres flash, créateur de traiteur. Pi Pita a déjà commande en ligne, récompenses/offres et cartes-cadeaux selon la base du projet; aucun service traiteur Pi Pita n'est confirmé. Ne pas publier de promesse traiteur ni collecter/transmettre des demandes sans validation du propriétaire. Source : https://www.eatboustan.com/fr.
- Audit public : la page d'accueil pipita.ca est accessible via index web et présente le menu, Clover pickup et liens Uber Eats/DoorDash pour NDG et Saint-Léonard. La copie indexée indique NDG H4B 2V5 et contact +1 514-458-4587, WhatsApp +1 450-999-4999. Le fichier maître `COMPANY-INFORMATION.md` donne NDG H3X 2B6 et téléphone +1 450-999-4999. Le code maître impose l'arrêt en cas de conflit : aucune donnée publique modifiée.
- Les endpoints `/healthz`, `/menu`, `/robots.txt` et `/llms.txt` n'ont pas pu être récupérés par les outils de vérification externes; le runtime isolé ne résout pas pipita.ca. Ce n'est pas une preuve que le site est hors ligne. Le SHA actuellement servi et le déploiement Coolify restent inconnus.
- Google Drive : plugin `google-drive` retourné `DISABLED_BY_ADMIN`, installation `NOT_AVAILABLE`. Impossible de relire ou modifier le miroir Drive. La tentative d'accès au navigateur connecté a échoué (session indisponible). Le document maître cité dans les notes : https://docs.google.com/document/d/1M9aEd9S-IN-oH_ZcMB5i5cCFgd5Q2CFCXzACnQxP83k/edit.
- Coolify : aucun connecteur Coolify disponible; aucune session navigateur exploitable. Le site historique décrit dans les notes est associé à l'application Coolify `pipita`, mais son état actuel, les variables runtime et le SHA déployé ne sont pas vérifiables depuis cette session.
- Les issues #5/#6/#13 citées par l'ancien runbook pointent vers `takatakca/pipita`, dépôt non accessible par l'installation GitHub connectée (seul `takatakca/PIPITA.CA` est disponible). Leur état actuel ne peut pas être affirmé.
- PR #1 reste ouverte et brouillon. Le run CI vert autorise le contrôle qualité source, mais ne résout pas les données commerciales contradictoires, les accès infrastructure, les migrations LIVE et le test transactionnel.
- Aucun merge, déploiement, paiement, changement de données publiques ni message externe effectué. Le paiement live doit rester fermé jusqu'à preuve du DB/runtime/merchant et aux tests de bout en bout.


## Vérification supplémentaire — 2026-12-09

- Correctif utile de contenu/SEO appliqué dans `src/routes/offers.tsx` (commit `d900042da4aff30a382952b61a80ebe1a0ce34af`) : les métadonnées et le texte de la page Offres ne prétendent plus que les rabais ne concernent que NDG/Somerled; le composant calcule déjà les rabais selon l'emplacement sélectionné. Les libellés sont maintenant génériques et cohérents avec le sélecteur.
- CI complète du HEAD de ce correctif : run `48250188010`, conclusion `success`, les deux jobs réussis. Le job PostgreSQL a exécuté les migrations 0001–0004 et les probes tenant/payment/fulfillment plus les tests d'intégration persistante comme rôle limité. Cela reste un PostgreSQL éphémère CI, pas la DB de production.
- Audit concurrence : `src/routes/rewards.tsx` est explicitement un écran d'attente; le texte dit qu'aucun point n'est accumulé/comptabilisé et que l'inscription n'est pas disponible. Boustan a une fidélité opérationnelle (points/récompenses). Pi Pita ne peut pas être présenté comme égal sur ce point tant que Matt n'a pas validé le programme, ses règles et son intégration au backend/point de vente.
- Routes SEO déjà présentes dans le code source : `src/routes/llms[.]txt.ts` et `src/routes/robots[.]txt.ts`; la route par emplacement `locations.$slug.tsx` génère déjà un `Restaurant` JSON-LD. L'accès public à ces endpoints n'a pas été vérifié par les outils externes; la tâche n'est donc pas « créer llms.txt », mais confirmer le rendu du build déployé.
- Écart de disponibilité entre source PR et page publique indexée : `src/config/locations.ts` configure Saint-Léonard avec `ordering: emptyOrdering` et `menuScope: "not-published"`, alors que le crawl public antérieur affiche Uber Eats et DoorDash pour Saint-Léonard. Confirmer les vrais liens et le menu avant de les activer dans la branche; ne pas inventer des destinations.
- Contenu long : `about.tsx` conserve du code conditionnel pour l'histoire Montréal-Nord, mais la liste de lieux courants de cette branche ne contient que NDG et Saint-Léonard; vérifier que la section ne s'affiche pas à tort. Les récompenses inactives et le service traiteur non confirmé doivent rester transparents.
- Blocage release inchangé : Coolify/DB production/secret runtime et SHA déployé non accessibles; Google Drive désactivé administrativement; données de contact/adresse publiques divergentes; parcours réel de paiement, webhook, cuisine, remboursement et reprise après redémarrage non testé. Aucun merge/deploy/paiement/message externe.


## Vérification de reprise — 2026-12-09 (données publiques et accès)

- Relecture de ce handoff, de WORKLOG.md, de COMPANY-INFORMATION.md v3, de src/config/locations.ts et de docs/DB_ROLLOUT.md sur la branche de la PR avant cette intervention.
- GitHub PR #1 : toujours ouverte, brouillon, non fusionnée; HEAD observé avant ces notes : 489827b931132452d969448e4273b8c8a7525fe3. Workflow PIPITA CI run 48250368420 : completed/success sur ce HEAD (jobs Node et PostgreSQL). Cette CI reste une preuve sur PostgreSQL 16 éphémère, pas sur la DB LIVE.
- Nouvelle vérification web des faits NDG : le Business/Places index renvoie 6280 Avenue Somerled, Montréal QC H3X 2B6, téléphone +1 450-999-4999; PagesJaunes consulté récemment donne aussi H3X 2B6, +1 450-999-4999 et 11:00–23:00. ON2GO donne H3X 2B6 mais des heures 16:30–03:15. D'autres listings indexés affichent H3X 2B6 et 16:30–03:00.
- Écart site/fiche : les captures indexées du site pipita.ca précédemment consultées montrent H4B 2V5 et +1 514-458-4587, tandis que COMPANY-INFORMATION.md v3 et plusieurs fiches récentes concordent sur H3X 2B6 et +1 450-999-4999. Le code postal H3X est fortement corroboré; toutefois, la règle maîtresse « lire la donnée réelle de l'emplacement et, en cas de conflit, STOP et demander à Matt » empêche de modifier la source de vérité ou d'affirmer une résolution commerciale sans validation du propriétaire. Téléphone : même règle, car le site live est en désaccord.
- Heures : conflit non résolu. COMPANY-INFORMATION.md v3 contient une exception PPP NDG 16:00–03:00; le handoff précédent documente un ordre plus récent de Matt du 2026-12-05/06 demandant 11:00–23:00 pour Pi Pita; des listings actuels sont contradictoires (11:00–23:00, 16:00–03:00, 16:30–03:15). Il faut une confirmation explicite de Matt pour NDG. La configuration de la branche suit pour l'instant l'ordre le plus récent déjà consigné; aucun changement d'heures fait dans cette reprise.
- src/config/locations.ts sur la branche confirme NDG piloté par pitaBusiness; Saint-Léonard est ordering: emptyOrdering et menuScope: not-published. Ne pas réactiver les canaux SL à partir d'un crawl public seul.
- docs/DB_ROLLOUT.md confirme explicitement que les migrations LIVE ne sont pas appliquées/vérifiées par cet agent. Le code/CI ne suffit pas pour déclarer la DB ou les paiements prêts.
- Accès manquants, confirmés à cette reprise : Google Drive renvoie DISABLED_BY_ADMIN / NOT_AVAILABLE (impossible de relire/écrire les notes maîtres); aucun connecteur/session Coolify; aucun accès direct ou identifiant de connexion à la base PostgreSQL de production; aucun accès Clover merchant/sandbox/API/webhook permettant de confirmer merchant, inventaire ou commandes réelles. Aucune valeur secrète n'a été demandée ni copiée.
- Aucune donnée commerciale changée, aucun merge/deploy, aucune transaction/paiement, aucun email envoyé. Prochaines actions bloquées : accès Coolify + DB + Clover et confirmation écrite Matt du téléphone NDG, du code postal, et surtout de l'horaire NDG. Les notes Drive restent à synchroniser dès réactivation par l'administrateur.


## Résultat CI de la reprise — 2026-12-09

- Commit code `d70693c1810b6d3fa133a2ab9445e3a64ca5ae7d` : correction du commentaire de `src/config/business.ts` pour clarifier que l'exception horaire 16:00–03:00 concerne PPP NDG et non Pi Pita. Les valeurs fonctionnelles de Pi Pita n'ont pas été modifiées : téléphone +1 450-999-4999, adresse 6280 Av. Somerled, Montréal QC H3X 2B6, heures 11:00–23:00 selon l'ordre Pi Pita du 2026-12-05.
- CI `48316847836` / run #15 : SUCCESS sur le HEAD code ci-dessus. Les deux jobs ont réussi : TypeScript/lint/tests/build; migrations 0001–0004, isolation multi-tenant, paiements atomiques et leasing/fulfillment sur PostgreSQL 16 éphémère avec rôle applicatif limité. Cette validation n'est pas une preuve de la DB LIVE ni de Clover merchant.
- Vérification directe de `https://pipita.ca/` (crawl du 2026-12-05 consulté le 2026-12-09) : la page publique affiche encore NDG H4B 2V5 et téléphone +1 514-458-4587, alors que la branche source contient H3X 2B6 et +1 450-999-4999. Le site public présente les liens de livraison NDG et Saint-Léonard; la branche conserve volontairement Saint-Léonard non publié côté commande jusqu'à confirmation.
- PR #1 reste draft/open/unmerged. Aucun accès Coolify/DB LIVE/Clover et Drive toujours désactivé administrativement. Pas de merge, déploiement, paiement ou email externe.


## Vérification de suivi — 2026-12-09 16:37 HNE

- Notes maîtres GitHub relues sur la branche `taktak/clone-pppmtl-pipita` avant cette mise à jour. Google Drive a été re-vérifié via la recherche de connecteurs : `google-drive` est toujours `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed:false`; le document maître Drive n'a donc pas pu être relu ni modifié dans cette session. Ne pas prétendre que les notes Drive sont synchronisées.
- PR #1 : `open`, `draft:true`, `merged:false`, `mergeable:true`; HEAD `c3ecdd9ec6526b2f11ccabf072bab31e7044e18a`; 22 commits, 759 fichiers modifiés. Aucun merge ni déploiement effectué.
- CI run #16 `48317079760` pour le HEAD `c3ecdd9ec6526b2f11ccabf072bab31e7044e18a` : `completed / success`. Les deux jobs (`Typecheck, lint, tests and server build`; `PostgreSQL schema and tenant isolation`) sont `completed / success`. Ceci valide le build/tests et les migrations/tests sur PostgreSQL 16 éphémère uniquement; aucune preuve sur la base LIVE.
- Relecture du site public `https://pipita.ca/` le 2026-12-09 via la page live récupérée (crawl indiqué comme datant de 4 jours). La section Emplacements affiche toujours Pi Pita NDG au 6280 av. Somerled, Montréal QC **H4B 2V5**; section Contact affiche toujours **+1 514-458-4587** comme téléphone et **+1 450-999-4999** comme WhatsApp. Références de page : lignes 1188–1210. Donc l'écart avec la fiche maître / code (`H3X 2B6`, téléphone `+1 450-999-4999`) est toujours présent sur le site public. Le site n'affiche pas le 450 comme téléphone principal dans ce bloc; il est identifié comme WhatsApp.
- Aucune correction de téléphone, code postal, heures ou autre donnée commerciale effectuée, conformément à la consigne de ne rien modifier sans confirmation. Les heures ne sont pas la cible de cette étape et restent non résolues selon le handoff précédent.
- État vérifié : CI #16 verte; site public encore en divergence NAP; PR toujours draft/unmerged; Drive inaccessible administrativement; Coolify, DB PostgreSQL LIVE et Clover merchant/API/webhook toujours non accessibles depuis cette session. Aucun paiement, aucune transaction, aucun déploiement, aucun email externe.
- Reste : réactiver Google Drive pour relire et écrire les notes maîtres; fournir accès autorisé Coolify, DB LIVE et Clover; obtenir la confirmation Matt sur le téléphone/code postal/heures NDG; corriger seulement après confirmation, puis certifier le SHA réellement déployé et les parcours LIVE. Ne pas envoyer le courriel `TERMINÉ — Pi Pita` avant certification LIVE.


## Reprise — décision Matt et CI #17 — 2026-12-09 (20:06 HNE)

- Décision explicite de Matt, reçue le 2026-12-09 à 17:37 (mot pour mot) : « (a) Pi Pita NDG : heures confirmées 11h00–23h00 ; corriger les anciennes données (ancien code postal H4B 2V5, ancien numéro) vers 6280 Somerled, Montréal, 450-999-4999. » Cette décision clôt le point de confirmation : heures quotidiennes NDG 11:00–23:00; adresse publique 6280 av. Somerled, Montréal, QC H3X 2B6; téléphone principal (450) 999-4999 / +1 450-999-4999. Remplacer H4B 2V5 et +1 514-458-4587; WhatsApp doit également rester au numéro confirmé.
- CI #17, run GitHub Actions 48411436093, sur HEAD af5470750bccc1d97b34c263b00466df47ba6ece : completed / success. Les deux jobs ont réussi : « Typecheck, lint, tests and server build » et « PostgreSQL schema and tenant isolation ». Le second a appliqué le schéma et testé isolation multi-tenant, paiements atomiques, leases de workers et commandes Clover durables sur PostgreSQL éphémère. Cela ne certifie ni PostgreSQL LIVE, ni secrets/runtime Coolify, ni compte marchand Clover, ni le site LIVE.
- Relecture de src/config/business.ts et src/config/locations.ts sur la branche : la configuration Pi Pita NDG est déjà conforme à la décision : 6280 Av. Somerled, Montréal, QC H3X 2B6; téléphone +1 450-999-4999; horaires quotidiens 11:00–23:00. Aucune modification de valeurs dans ces fichiers n'est nécessaire. Les notes/config de branche sont déjà conformes; le défaut constaté est dans le contenu actuellement servi par le site public.
- Relecture de https://pipita.ca/ le 2026-12-09 : page accessible en HTTPS, mais l'extraction publique consultée est datée/crawlée de 4 jours auparavant. Dans Emplacements, NDG affiche encore H4B 2V5 (lignes 1188–1196); Contact affiche encore +1 514-458-4587 comme téléphone principal et +1 450-999-4999 comme WhatsApp (lignes 1206–1210). Le site servi n'est donc PAS corrigé/certifié à cette vérification. La page n'expose pas d'horaire dans ce bloc. Cette lecture publique est un instantané crawl, pas un accès à l'origine/à Coolify.
- Sources publiques complémentaires consultées : la fiche PagesJaunes Pi Pita NDG reprend 6280 av. Somerled, Montréal QC H3X 2B6, 450-999-4999 et 11:00–23:00; Uber Eats affiche encore l'ancien code postal H4B 2V5 mais les heures 11:00–23:00. Ces annuaires corroborent les faits confirmés, mais ne remplacent pas la page officielle.
- Coolify : recherche d'intégration disponible, aucun connecteur Coolify correspondant trouvé; aucun accès de session/identifiants dans les outils disponibles. Impossible de lire l'application, les variables, le déploiement actif ou le SHA servi. PostgreSQL LIVE : aucun accès direct/URL/identifiant autorisé ni connecteur correspondant identifié; ne pas tenter de deviner les secrets ou de connecter une base tierce. Clover : aucun connecteur marchand Clover trouvé et aucun accès marchand/sandbox/API/webhook; les tests CI ne sont pas un test du marchand.
- Google Drive : plugin Google Drive vérifié de nouveau et toujours DISABLED_BY_ADMIN / NOT_AVAILABLE / installed:false. Impossible de relire ou d'écrire les notes Drive. Ne pas prétendre que le miroir Drive a été mis à jour; synchronisation requise quand l'administrateur réactive le connecteur.
- PR #1 revérifiée : ouverte, brouillon, non fusionnée; HEAD af5470750bccc1d97b34c263b00466df47ba6ece. Ne pas fusionner. Aucun déploiement déclenché ici, aucun paiement ni transaction, aucun changement de données hors confirmation ci-dessus, aucun email envoyé.
- Gate de certification LIVE toujours bloquée : déploiement/sha Coolify non vérifié; DB LIVE et migrations/sauvegardes/rôle/worker non vérifiés; secrets runtime et configuration Clover marchand/webhooks non vérifiés; parcours commande, paiement autorisé sans capture de test réelle, webhook, cuisine/impression, remboursements et reprise non testés en LIVE. Le site n'est pas certifié LIVE. Ne pas envoyer « TERMINÉ — Pi Pita » à takatak@muse.ai avant levée de ces contrôles.
- Prochaines étapes : obtenir une session/autorisation Coolify en lecture pour confirmer l'app et son état, accès de lecture/validation à la DB de production et aux migrations, accès Clover merchant/sandbox/API/webhooks; ensuite planifier l'application du build approuvé dans le cadre de la procédure autorisée, vérifier publiquement H3X 2B6 / +1 450-999-4999 / 11:00–23:00 et certifier le SHA déployé. Ne rien payer et ne pas fusionner PR #1.


## Passe Taktak — 2026-12-09 (finalisation hors décisions de Matt)
- Branche réconciliée avec les commits d'un autre agent (notes CI #15–#17, correctif offers.tsx, commentaire heures). Décision de Matt (2026-12-09 17:37) intégrée: NDG 11 h–23 h, 6280 Somerled H3X 2B6, 450-999-4999 — code déjà conforme.
- Textes PPP retirés: hero, recherche, bloc cartes-cadeaux, titres/méta (accueil, menu, commande, __root), careers, franchise, offers, base de connaissances (en/fr/es), page À propos (bloc « origine » supprimé, images pita), blurbs présence (TikTok/X), llms hub (une seule marque).
- Vérifié localement: typecheck, eslint 0 erreur, vitest 286 OK, build OK. CI GitHub à relire sur le nouveau HEAD.
- RESTE BLOQUÉ (Matt / admin): (1) déploiement Coolify + DATABASE_URL PostgreSQL + migrations 0001–0004 LIVE + secrets Clover + webhook; (2) site LIVE pipita.ca affiche encore H4B 2V5 / +1 514-458-4587 (ancien déploiement) — redéployer cette branche après merge; (3) réconciliation menu/prix v3 vs Clover (menu = catalogue maître partagé); (4) logo officiel (marque générée); (5) photos réelles Pi Pita (assets actuels = banque du clone, non confirmés réels) et fil social (social-feed.ts) à remplacer; (6) Saint-Léonard: commande/menu non publiés tant que liens non confirmés; (7) Drive: connecteur désactivé/expiré — notes Drive à resynchroniser; (8) traiteur et fidélité: décision de Matt (rewards = écran d'attente).
— Taktak


## Relance finale — vérification PR #1 / CI #19 / état public — 2026-12-10 01:42 HNE

- Relecture préalable effectuée de ce fichier, de WORKLOG.md, de src/config/business.ts et src/config/locations.ts sur la branche `taktak/clone-pppmtl-pipita`. La source Pi Pita NDG est déjà exactement conforme à la décision Matt : 6280 Av. Somerled, Montréal, QC H3X 2B6; +1 450-999-4999; tous les jours 11:00–23:00. Aucun autre fait commercial modifié.
- PR #1 revérifiée via GitHub : ouverte, brouillon=true, merged=false; branche `taktak/clone-pppmtl-pipita`; HEAD `1e784051e08297309fce8421a877621d94af2d58`. PR laissée en brouillon/non fusionnée conformément à Matt.
- CI du HEAD courant : run #19, ID `48447960198`, completed/success, sur `1e784051e08297309fce8421a877621d94af2d58`. Les deux jobs sont SUCCESS : Typecheck/lint/tests/server build; PostgreSQL schema and tenant isolation. Run #18 `48445831093` était également SUCCESS sur l'ancien HEAD `c95c32a75b70a653f37180a67ef4e7c131893258`. PostgreSQL CI reste un service éphémère et ne valide pas la base de production.
- Vérification publique de `https://pipita.ca/` (crawl consulté le 2026-12-10, contenu indiqué comme crawlé 5 jours auparavant) : les lignes 1188–1196 affichent encore l'adresse NDG avec ancien code postal H4B 2V5; les lignes 1206–1210 affichent encore +1 514-458-4587 comme téléphone et +1 450-999-4999 comme WhatsApp. La page ne publie pas d'heures quotidiennes visibles dans ce bloc. Donc la correction n'est PAS démontrée sur le site public et la page n'est PAS certifiée LIVE. Références publiques: https://pipita.ca/ (lignes 1188–1210) et https://www.pagesjaunes.ca/bus/Quebec/Montreal/Pi-Pita-NDG/104502788.html (adresse H3X 2B6, téléphone 450-999-4999, heures 11–23). Une ancienne page PPP/ON2GO a des heures tardives contradictoires; l'ordre explicite de Matt du 2026-12-09 est l'autorité Pi Pita à appliquer.
- Drive relu/recherché à nouveau : plugin Google Drive = DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Aucun moyen de lire ou d'écrire les notes Drive. Le miroir Drive demeure NON mis à jour; ne pas affirmer le contraire.
- Accès d'exécution : tentative de lecture du navigateur connecté refusée par l'hôte (approbation/login refusé); ne pas réessayer cette voie. Recherche plugins Coolify et Clover ne retourne aucun connecteur correspondant. Aucun accès Coolify, PostgreSQL production ou compte Clover marchand/API/webhook utilisable. Aucun accès direct d'origine/serveur pour changer le contenu public.
- Actions non faites : aucun merge, aucun déploiement, aucune transaction/paiement, aucune signature, aucun changement des autres données commerciales, aucun courriel. Impossible de pousser en LIVE sans accès explicite et preuve de cible/déploiement; la directive « ne pas fusionner ni déployer sans preuve LIVE » est respectée.
- Pour Matt afin de débloquer : (1) demander à l'administrateur de réactiver Google Drive ou fournir les notes Drive via un accès autorisé; (2) fournir une session Coolify valide avec accès au projet/service pipita.ca et autorisation de déploiement; (3) fournir accès de lecture/contrôle à la DB PostgreSQL LIVE et aux logs/health runtime; (4) fournir accès Clover marchand/sandbox et configuration webhook, sans partager de secrets dans GitHub/chat. Après cela, déployer le SHA approuvé selon procédure, vérifier le SHA servi, le rendu public (adresse/téléphone/heures) et les contrôles DB/Clover. Envoyer « TERMINÉ — Pi Pita » uniquement après preuves LIVE complètes.

## Passe Taktak — 2026-12-10
- Relu: PR #1 ouverte/brouillon, CI #19 verte sur 1e78405; notes de l'autre agent intégrées (d5069b2).
- Retiré de `social-feed.ts` 4 cartes « Pi Pita » à images/légendes PPP (pizza, poulet frit, poutine, rôtisserie) aux dates inventées. Reste à remplacer par de vraies publications Pi Pita (photos réelles, sans prix).
- Vérifié localement: typecheck, eslint 0 erreur, vitest 286 OK, build OK. Blocages inchangés (Coolify/PostgreSQL/Clover LIVE, prix v3, logo officiel, photos réelles, SL, traiteur/fidélité). Site live non certifié.
— Taktak

## Passe Taktak — 2026-12-10 06:00 HNE
- CI GitHub: run 48492196435 = SUCCESS sur 7ca1951 (HEAD de la PR #1, brouillon, non fusionnée).
- pipita.ca LIVE (HTTP 200, vérifié par requête directe): affiche encore H4B 2V5 (×2) et 514-458-4587 (×2); 450-999-4999 ×1 seulement. Ancien déploiement — non remplacé; accès Coolify absent.
- Boustan relu en direct (voir docs/COMPETITOR_BOUSTAN.md): analyse complète.
- Blocages inchangés: Coolify/PostgreSQL/Clover LIVE, prix v3, logo officiel, photos réelles, Saint-Léonard, traiteur/fidélité.
— Taktak


## CONTINUE — contrôle des accès et revalidation LIVE — 2026-12-10 11:10 HNE

- Notes GitHub relues avant action : docs/AGENT_HANDOFF.md, WORKLOG.md, src/config/locations.ts et src/config/business.ts. La source maître NDG reste conforme à l'instruction Matt : 6280 av. Somerled, Montréal, QC H3X 2B6; +1 450-999-4999; 11:00–23:00 tous les jours. Le registre openingHours est alimenté via pitaBusiness.hours.weekly (7 jours). Aucun autre fait commercial modifié.
- PR #1 revérifiée : ouverte, brouillon, non fusionnée; HEAD `00d47c20b3785df4d01427b04ee4d12c96af1302`; updated 2026-12-10 11:05 UTC. Respect de l'ordre : aucun merge ni déploiement.
- CI du HEAD courant : run #22, ID `48531739862`, completed/success sur le même HEAD `00d47c20b3785df4d01427b04ee4d12c96af1302`, 2026-12-10 11:05 UTC. Jobs « Typecheck, lint, tests and server build » et « PostgreSQL schema and tenant isolation » SUCCESS. CI PostgreSQL éphémère uniquement; aucune preuve de migrations/sauvegardes en production.
- Contrôle en ligne `https://pipita.ca/` : page HTTPS consultée, mais le contenu retourné est signalé « Crawled: 5 days ago »; l'extraction publique (lignes 1188–1210) présente toujours Montréal QC H4B 2V5 pour NDG et +1 514-458-4587 comme téléphone; +1 450-999-4999 n'est affiché que comme WhatsApp. Les heures NDG ne sont pas affichées dans ce bloc. Résultat: données publiques confirmées par Matt NON vérifiées / NON conformes dans le contenu observé; pas de preuve fraîche du serveur d'origine ni du SHA déployé. Citations consultées: turn701191view0, turn786278view0–2.
- Accès re-testés : Google Drive toujours DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false. Plugin discovery pour Coolify ne retourne aucun connecteur Coolify. Recherche PostgreSQL renvoie Supabase/Neon, mais aucun lien établi avec l'instance de production Pi Pita; ne pas connecter une base non identifiée. Recherche Clover ne retourne aucun connecteur marchand Clover. Inventaire des outils connectés ne révèle aucune action Coolify/Clover/PostgreSQL LIVE. Le navigateur connecté n'est pas réessayé, car la tentative précédente a été refusée par l'hôte. Aucun accès session valide confirmé.
- Par conséquent impossible de vérifier SHA réellement servi, migration LIVE, sauvegardes/restauration, variables runtime, webhook Clover ou parcours commande simulé de bout en bout. Aucun paiement réel ni test de capture n'a été lancé.
- Notes Drive : impossible de les relire ou d'écrire, connecteur désactivé par l'administrateur. Aucune note Drive n'a été inventée ou considérée à jour.
- Actions non faites : aucun merge PR #1, aucun déploiement, aucun achat/paiement, aucune signature, aucune opération Clover, aucun email externe. Pas d'action sur Délices d'Aden.
- Blocages/action requise de Matt/admin : réactiver Google Drive; fournir accès Coolify authentifié au projet/service pipita.ca; fournir un accès explicitement autorisé à la DB PostgreSQL LIVE (lecture des migrations, health, backup/restauration et logs); fournir accès Clover marchand ou sandbox avec webhooks configurés et un moyen de test sans paiement réel. Puis demander séparément l'approbation explicite de Matt avant toute fusion/déploiement ou envoi externe. Après autorisation, prouver SHA déployé, santé et migration/backup DB, scénario Clover sandbox sans capture, puis recontrôler en ligne les trois données NDG. Courriel de fin seulement lorsque les preuves de complétion sont réunies et l'envoi autorisé.

## Audit Taktak — 2026-12-10 (lecture seule du site + code)
- PR #1: brouillon, non fusionnée; CI SUCCESS sur ba1b27d (run précédent 00d47c2 aussi). pipita.ca LIVE (HTTP 200): toujours H4B 2V5 ×2, 514-458-4587 ×2 → ancien déploiement, non touché.
- Audit src: aucun « halal », « traiteur/catering » ni « Party Pak »; /rewards dit honnêtement que les points ne sont pas actifs (aucune promesse de fidélité non autorisée). Aucun lorem/TODO/lien « # ». Textes « bientôt/coming soon » = états honnêtes (comptes, rappels, vérification téléphone, commande SL) — à lever seulement après décision/accès de Matt.
- Corrigé: commentaires/exemples d'une autre marque (ooeuf) dans site.ts, brands.ts, facts.ts; mot-clé « shawarma ouvert tard » (faux: fermeture 23 h) → « shawarma ndg »; « late-night specials » retiré de follow-pita.
- Vérifié localement: typecheck, eslint 0 erreur, vitest 286 OK, build OK. Aucun déploiement, aucun secret, aucune fusion.
— Taktak

## Taktak (Claude) — relecture + audit du site construit — 2026-12-11 01:30 HNE
- Notes relues avant action: GitHub (AGENT_HANDOFF, WORKLOG, DEPLOYMENT.md réécrit par TAKATAK MARKETING) et Drive (notes Pi Pita; passes « COOLIFY MIGRATION » du 12-10/12-11 = projet FLEXS, aucune décision de Matt pour Pi Pita). Le connecteur Drive de cette session est sur le compte promohavana.ca@gmail.com: mes notes Drive s'y trouvent; à copier dans le compte takatak.ca si besoin.
- Décisions de Matt documentées et appliquées: NDG 6280 Somerled H3X 2B6, 450-999-4999, 11 h–23 h (2026-12-09). Aucune autre décision nouvelle trouvée (Coolify/PostgreSQL/Clover, prix v3, logo, photos, Saint-Léonard, traiteur/fidélité/halal, fusion): rien appliqué.
- PR #1: ouverte, brouillon, non fusionnée, HEAD 7569e1b; CI SUCCESS (7569e1b, 78da402, ace9fa2).
- LIVE (lecture seule, 2026-12-11 06:11 UTC): https://pipita.ca/ = site STATIQUE (nginx, Last-Modified 2026-11-25, 68 428 octets, SHA-256 e600beec…, identique au relevé du 12-10), pas l'application Node de la PR: /healthz = 404. Affiche encore H4B 2V5 (×2) et +1 514-458-4587 (×2); 450-999-4999 ×1. www.pipita.ca = 200. Le correctif de Matt n'est donc PAS en ligne; il exige la publication du paquet statique/du build via Coolify (service « static-sites ») — aucun accès ici.
- Build local du HEAD 7569e1b: typecheck OK; eslint 0 erreur (21 avertissements); vitest 292 réussis/14 ignorés; build node-server OK; `verify-release.mjs --local` = « Pi Pita 7569e1b… verified ».
- Audit du site construit (serveur local sans identifiants): 21 pages explorées par liens + 20 routes testées (sitemap, robots, llms.txt, offers, rewards, menu, order, contact, about, franchise, careers, gift-cards, locations/ndg, locations/saint-leonard, privacy, data-deletion, manifest, healthz) = HTTP 200; 255 actifs référencés = 0 manquant; 0 lien interne cassé; aucun des termes recherchés dans le texte visible ni les méta (boisson, Montréal-Nord, Sainte-Catherine, Hochelaga, PPP, MontrealHub, O'Crêpe, ooeuf, halal, traiteur/catering, H4B 2V5, 514-458, 16 h–3 h, TAKATAK10, pppmtl, Po Poulet). Aucun défaut à corriger côté code.
- À signaler à Matt (non modifié): (a) public/privacy.html, data-deletion.html et app-return.html parlent de « l'application MontrealHub » et de points de récompense — texte juridique et existence de l'app pour Pi Pita à décider; (b) prix du menu et de llms.txt = snapshot Clover du 2026-10-29, v3 non réconcilié; (c) fidélité inactive (/rewards honnête).
- Aucun déploiement, aucun secret, aucune fusion, aucun achat, aucun courriel, aucune déconnexion.
— Taktak

## Taktak (Claude) — reprise 2026-12-11 11:30 HNE (rotation, sans courriel)
- AVANT: relu PR #1 (+ 9 commentaires de l'agent GitHub, dernier = relève du 12-10 20 h 13), AGENT_HANDOFF, WORKLOG; Drive (compte promohavana.ca: les relèves Drive de l'autre agent sont dans un autre compte, « Requested entity was not found »). Aucune nouvelle décision de Matt pour Pi Pita; ne pas réappliquer le bundle déjà intégré.
- ÉTAT VÉRIFIÉ: PR #1 brouillon/non fusionnée, HEAD 5f88852, CI SUCCESS; main 32bcdaa inchangé. pipita.ca (06 h UTC → relu à nouveau 11 h HNE): ancien site statique, Last-Modified 2026-11-25, 68 428 octets, empreinte e600beec…, H4B 2V5 ×2, +1 514-458-4587 ×2, /healthz 404 — inchangé.
- NOUVEAU (hors ligne): contrôle des groupes d'options requis. Snapshot Clover (178 articles, 226 groupes) et catalogue généré (175 articles, 84 groupes requis): 0 groupe requis sans choix suffisant, 0 groupe manquant. Les « 25 fiches Clover à groupe requis vide » de la relève du 12-10 ne viennent donc PAS du dépôt: elles viennent des données Clover en direct (lecture marchande requise) — reste à investiguer côté compte Clover, sans panier ni paiement.
- Preuve externe de blocage: aucun accès Coolify/service static-sites, PostgreSQL LIVE ni Clover marchand depuis cette session; la console authentifiée relève de Taktak. Étapes de reprise inchangées (voir relève du 12-10 20 h 13): identifier le service attaché aux deux hôtes, sauvegarder, publier les 9 fichiers vérifiés ou déployer Node en préproduction, puis comparer avec `scripts/verify-static.py` et `verify-release.mjs --public`.
- Aucun déploiement, secret, fusion, achat, courriel, reset ni déconnexion. Statut « TERMINÉ — Pi Pita » NON ENVOYÉ (ordre de Matt: aucun courriel de session).
— Taktak


## Relève Taktak — 2026-12-12, fin d'après-midi HNE — paiement retour sécurisé, CI nº 41

**NON FINALISÉ EN PRODUCTION — PAS DE CERTIFICATION 100 % LIVE.** 
**Signé : Taktak, assistant opérationnel ChatGPT (12 décembre 2026).**

### AVANT — preuves relues
- Projet limité à **Pi Pita**. Interdictions respectées : aucun RESET, aucun courriel, achat, paiement, signature, code/mot de passe/secret ou déconnexion; **aucune intervention sur inntime.ca ni Délices d'Aden**.
- Sources relues : PR nº 1, ses commentaires, ce fichier, WORKLOG.md, docs/DEPLOYMENT.md et note Google Drive « Pi Pita — relève de continuation — 2026-12-10 20h13 HNE ».
- Dernière preuve avant reprise : PR brouillon `adb44107`; [CI nº 37](https://github.com/takatakca/PIPITA.CA/actions/runs/49018740595) verte pour les deux jobs; archives statiques approuvées **9 + 155 fichiers** contrôlées **164/164 seulement en staging**. Aucune preuve de diffusion réelle par le serveur.
- Web public [pipita.ca](https://pipita.ca/) retourne une page indexée « yesterday » affichant encore l'ancienne vitrine (logo P, liens de livraison hérités). `www`, `/healthz`, `/robots.txt`, `/sitemap.xml` inaccessibles via l'outil HTTP utilisé dans cette reprise : **pas de code HTTP observé et pas de nouvelle empreinte LIVE**.

### PENDANT — modifications distinctes, sans doublon
- [abe29efc](https://github.com/takatakca/PIPITA.CA/commit/abe29efc67ba93d41f423277c9799c179250ea58) : `public/app-return.html` ne déduit plus « paiement reçu », absence de prélèvement ni envoi cuisine des paramètres non authentifiés `?paid=1`/`?payment=...`. Le deep-link MontrealHub transmet seulement une référence `ord_...` au format validé; la vérité du paiement dépend du service de commandes et du webhook signé.
- [0d96ecd2](https://github.com/takatakca/PIPITA.CA/commit/0d96ecd22701d7dd7fb86997e597ce808e345a72) : six tests Node hermétiques `scripts/test-app-return.mjs`, sans réseau ni paiement; [e5ced944](https://github.com/takatakca/PIPITA.CA/commit/e5ced9447be5262f62a6dc3f15158daf1130e29c) : étape correspondante en CI.
- [CI nº 40](https://github.com/takatakca/PIPITA.CA/actions/runs/49026212115) : tests nouveaux, compilation, typecheck et PostgreSQL éphémère réussis; lint en échec sur dix erreurs Prettier du fichier de tests. [f371ae7f](https://github.com/takatakca/PIPITA.CA/commit/f371ae7f8e2b94b5cb70b307a9f45ff17009f85a) corrige **seulement la mise en forme**, sans changement fonctionnel.
- [CI nº 41](https://github.com/takatakca/PIPITA.CA/actions/runs/49026370072) : **COMPLETED / SUCCESS**, **deux jobs SUCCESS**, y compris étape anti-usurpation, garde-fous statiques, build Nitro, santé de la révision locale, TypeScript, lint, tests applicatifs et PostgreSQL 16 éphémère. Le SHA du build CI peut être une fusion temporaire et **n'est pas une preuve de SHA servi publiquement**.

### DNS et plateforme — lecture seule
- Une lecture de configuration DNS via Vercel révèle des serveurs de noms **externes** `ns1` à `ns4.mysecurecloudhost.com`, un A de `pipita.ca` à **209.145.49.63** et un CNAME `www.pipita.ca` → `pipita.ca.` (même IP). Cette IP appartient au réseau **Contabo AS40021**. Le libellé `misconfigured` chez Vercel est relatif à Vercel, qui **n'est pas le DNS hôte attesté**; **ne modifier aucun enregistrement Vercel**.
- `curl --resolve` avec cette IP ne peut pas établir la connexion depuis le conteneur isolé; cela **n'établit ni HTTP 000 réel ni une panne publique**. Le navigateur connecté ne fournit pas de session Coolify authentifiée (erreurs d'initialisation/session MCP). Le projet/ressource Coolify, origine/racine Pi Pita, image active, journaux, sauvegarde exploitable et rollback n'ont **pas** été lus.

### APRÈS — limites de la certification
- **Code revu, pas de déploiement**. PR nº 1 maintenue **OPEN/DRAFT**; `main` toujours `32bcdaa9dad7fff7b8e5af17aa933c87200bf9d2` au dernier contrôle. Ne pas confondre une CI verte et des migrations, webhooks, réservations ou commandes réellement activés.
- Les écarts commerciaux connus restent fermés à l'écriture : retrait On2GO 6284 vs Pi Pita 6280, Poutine Steak mini 9,00 $ Clover vs ancienne vitrine 7,56 $, plages horaires contradictoires sur fiches anciennes, six associations de photos suspendues, choix Clover en flux marchand non éprouvés. Ne pas fixer des prix ou une promesse d'ouverture sans décision et preuve.
- **Geste technique suivant précis, dès accès opérateur authentifié** : chercher exactement `pipita.ca` et `www.pipita.ca` dans Coolify; relever nom de ressource, liste complète de domaines, source et racine Pi Pita, version/dernier déploiement, volumes, journaux, sauvegarde et retour sûr; sauvegarder la seule origine Pi Pita sans toucher aux autres marques du miroir partagé. Si la source est statique, publier le ZIP approuvé neuf fichiers par la procédure de miroir existante; restaurer uniquement les photos vérifiées si leur attribution est validée. Vérifier avec `scripts/verify-static.py --public` et contrôles mobilité/liens/SEO, images, retrait et routes d'autres marques non touchées. Si la source est Node, d'abord certifier en préprod puis PROD PostgreSQL, sauvegarde/restauration, worker, flux Clover sans paiement ni impression réelle, SHA réellement servi et toutes les routes.
- **Statut de fin : NON FINALISÉ ; « TERMINÉ — Pi Pita » NON ENVOYÉ.** Journal de cette reprise relu et synchronisé : [Google Drive](https://docs.google.com/document/d/1YISUjIgApmXWoHDMNgQDHBxwS5ALHndJOPnDnY6aj-A/edit), [commentaire AVANT](https://github.com/takatakca/PIPITA.CA/pull/1#issuecomment-7659828670) et [PENDANT](https://github.com/takatakca/PIPITA.CA/pull/1#issuecomment-7659867320).

## Reprise signée — 13 décembre 2026 après 00:36 EST — preuve LIVE étendue, correctif BMBD brouillon
Garde d'unicité : `PI-PITA-HANDOFF-2026-12-13-0040-EXTENDED-LIVE`
*Signé : Taktak — assistant opérationnel ChatGPT. Signature de suivi textuelle.*

### AVANT et PENDANT
- Relu l'intégralité du journal GitHub PR nº 1, ce handoff, WORKLOG.md, DEPLOYMENT.md, notes BMBD.CA et journal Google Drive Pi Pita AVANT opération. Pas de patch dupliqué.
- PIPITA.CA PR nº 1 toujours **OPEN/DRAFT** ; HEAD code de cette reprise `ebb16c644fcb4c827c9d0acf81071ae3c44560c8`, base `32bcdaa9dad7fff7b8e5af17aa933c87200bf9d2` ; [CI nº 47 / 49072409236](https://github.com/takatakca/PIPITA.CA/actions/runs/49072409236) **COMPLETED SUCCESS 2/2**.
- Sonde GET-only élargie à 12 routes par hôte (24 GET, HTTPS vérifié, sans cookie/commande/secret) à **2026-12-13 05:36:00 UTC = 00:36 EST** : **20/24 réponses HTTP 200**, deux `/terms` **404**, deux `/api/public/clover-menu` **503**. `/`, `/menu`, `/healthz`, `/robots.txt`, `/sitemap.xml`, `/order`, `/checkout`, `/privacy.html`, `/data-deletion.html`, `/api/mobile/v1/catalog` **HTTP 200 chacun** sur apex `pipita.ca` et `www.pipita.ca`.
- Les deux `/healthz` servent **`service=bmbd` + SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`** ; il s'agit de BMBD.CA, non du HEAD candidat PIPITA. Accueil/menu avec `H3X 2B6` et `450-999-4999` (pas H4B 2V5/514-458-4587), titre Pi Pita ; HTML généré avec différences de SHA entre apex et www, ne pas dire identique octet pour octet.
- `/api/mobile/v1/catalog` (public, version BMBD) renvoie **193 articles, 17 catégories, 1 emplacement**, `checkout.onlineOrdering=false, card=false, interac=false`, sur les deux hôtes. **Pages /order et /checkout accessibles ≠ commande/paiement opérationnels.**
- Fuites de marque côté serveur réellement servies : `/` texte **« Appeler BMBD »** dans un `<a href="tel:+14509994999">` ; `/menu` texte **« Prix avant taxes. Appelez BMBD NDG pour commander et confirmer le lieu de ramassage. »** (paragraphe). Correctifs DÉJÀ fusionnés en `BMBD.CA/main` (`2e79aba656`, `7595a978d3`), mais SHA prod toujours ancien.
- Nouveaux défauts vérifiés : `/checkout` titre **« Checkout | Bin Molle & Bin Dure NDG »** et description/Open Graph BMBD ; `/privacy.html` titre et texte juridique renvoient `bmbd.ca / Bin Molle & Bin Dure` (18 nœuds de texte BMBD) ; `/data-deletion.html` idem (7 nœuds). **Le juridique doit être examiné et validé officiellement avant toute correction des obligations légales.** Ne pas inventer ni publier de nouvelles conditions pour réparer /terms 404.

### Travail technique autonome additionnel, sans toucher au site LIVE
- [BMBD.CA PR brouillon nº 53](https://github.com/takatakca/BMBD.CA/pull/53), tête `e8eb09e703b5d4905371bd6b572328a657da4ba7` : helper métadonnées checkout par marque demandée, conserve les titres/description BMBD d'origine, affiche Pi Pita et les autres marques correctement ; trois tests de non-contamination des marques. Diff **trois fichiers seulement** : `src/lib/brand/checkout-seo.ts`, `src/lib/brand/__tests__/checkout-seo.test.ts`, `src/routes/checkout.tsx`. **Pas de logique panier, paiement, webhook, données clients ou mode de livraison modifiée.**
- [BMBD CI nº 291 / run 49072653056](https://github.com/takatakca/BMBD.CA/actions/runs/49072653056) **COMPLETED SUCCESS 2/2**, compilation, TypeScript, lint, tests applicatifs et PostgreSQL CI éphémère. PR nº 53 conservée **OPEN/DRAFT, NON fusionnée, NON déployée**. `BMBD.CA/main` `440cf61de609b0ad0f5ce587106cfeba29f19b75` ; prod `2d547be0...` ; écart 13 commits au contrôle.
- [Workflow CD BMBD nº 207 / run 49013767695](https://github.com/takatakca/BMBD.CA/actions/runs/49013767695) **FAILURE** au contrôle des credentials : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Étapes de patch/queue Coolify sautées. Les runs CD récents `workflow_run` du main documentaire ont été `skipped`; aucun nouveau déploiement attesté.

### Coolify et conditions de terminaison
- Cette session Chat a retrouvé un **onglet Coolify authentifié de Facturations**, lecture seule via `Browser.list_tabs`/`get_tab_context`. Interface `v4.7.10`, projet PPPMTL `plxfcfatxd3xclskbfvingdk` listé, avertissement `Cannot connect to real-time service`. L'onglet n'est **pas** la ressource BMBD; le connecteur Chat **ne sait pas naviguer ni contrôler les pages**, seulement lire les onglets ouverts. Ne pas exécuter dans le terminal d'une autre application ni cliquer d'approbation.
- Coolify cible présumée depuis notes historiques : BMBD app `td7hwku7bjyfq5gb82fotapc` sur VPS2, origine ancien `static-sites` `g3v2a2r0xohtcpsdnmkjk4ip`. **Mapping actuel de pipita.ca + www, image/volumes, snapshot restaurable et rollback jamais contrôlés directement**. Le ZIP statique Drive/commit Git sont des candidats de code, **pas une sauvegarde/restauration certifiée du service/volumes**.
- **NO-GO fusion/déploiement** : application BMBD est multimarque (risque sur les autres boutiques) et le jeton de CD BMBD manque au dernier run applicatif. Une session Coolify opérateur navigable doit relever domaines, SHA/image active, volumes et autres sites, réaliser puis vérifier une sauvegarde réellement restaurable et un rollback de ce service partagé avant publication contrôlée. Ensuite retester apex+www, code exact, résidus marque, conditions/politiques validées, 503 Clover et `checkout` métier sur vraies connexions sans commande ni paiement réel.
- Aucun RESET/réinitialisation d'usage, paiement, achat, déconnexion, courriel, approbation Coolify/BesoinAvocat, changement DNS, fusion ni déploiement. Aucune intervention sur inntime.ca ou Délices d'Aden. **Finalisation 100 % LIVE NON CERTIFIÉE ; courriel « TERMINÉ — Pi Pita » NON ENVOYÉ.**

## Pi Pita — AVANT — reprise de la passe demandée 13 décembre 2026 02:15 EST, exécutée 2026-12-13 02 h 52 min 30 s EST
Identifiant unique : `PIPITA-2026-12-13-0215-CHECKPOINT`
*Signé : Taktak — assistant technique ChatGPT, signature textuelle uniquement.*

### Relecture préalable exacte (aucune action commerciale)
- Références relues en lecture seule : PR PIPITA.CA nº 1 et commentaires, `docs/AGENT_HANDOFF.md`, `WORKLOG.md` au SHA `47032ca81fed43782b67e8aa47171f6b306b0cc0`, note Drive existante `1YISUjIgApmXWoHDMNgQDHBxwS5ALHndJOPnDnY6aj-A`, PR BMBD.CA nº 53 et `BMBD.CA/main`.
- **Aucune modification vérifiée depuis la passe 01:45 EST** : Pi Pita PR nº 1 OPEN/DRAFT HEAD `47032ca81fed43782b67e8aa47171f6b306b0cc0`, CI nº 49 run `49072814488` completed/success ; BMBD PR nº 53 OPEN/DRAFT HEAD `e8eb09e703b5d4905371bd6b572328a657da4ba7`, CI nº 291 run `49072653056` completed/success ; `BMBD.CA/main` `230531df132cf5aec0dad768a5dfc06f22b3b585` unchanged, sans fusion de PR nº 53. Les deux commits BMBD de correction des résidus de marque sont déjà inclus dans main, pas de patch doublon.
- Nouvelle lecture HTTP par l'outil Web : `pipita.ca/healthz`, `www.pipita.ca/healthz`, `pipita.ca/terms`, `www.pipita.ca/api/public/clover-menu`, `pipita.ca/api/mobile/v1/catalog` retournent **« URL ... is not accessible via this tool »**, **pas** un statut HTTP 404/503 ni une preuve de panne. Le navigateur connecté retourne exactement `Browser access requires the originating browser context. Open ChatGPT in the browser with the connected extension and try again.` ; aucune preuve nouvelle d'UUID, backup, volumes ou rollback.
- Dernière preuve publique indépendante CONSERVÉE : CI PIPITA nº 49 mesurée **00:41:26 EST le 13 décembre** = 20/24 GET 200, `/terms` 404 ×2, `/api/public/clover-menu` 503 ×2, `checkout.onlineOrdering/card/interac=false`, `service=bmbd` au SHA `2d547be0f50e200a4da926d0d208ee5696ef772a`. Ce n'est pas une mesure fraîche de la passe 02:15.
- Dernier déploiement BMBD automatique connu : CD nº 230 `49073132949` terminé en échec du contrôle `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`, avant changement de service.

### PENDANT — opération permise uniquement pour vérification
- La présente mise à jour de ce fichier de **notes exclusivement** déclenche automatiquement une CI PR Pi Pita et sa sonde GET-only de 24 URL publiques sur les deux domaines, **sans fusion, écriture DNS, mutation Coolify, commande, paiement, email, secret ou session de connexion**. Relire son nouveau run, chaque résultat HTTP et le SHA, puis enregistrer exactement ce qui a changé.
- Ne PAS contourner la barrière de production : l'app candidate Coolify multimarque `td7hwku7bjyfq5gb82fotapc` n'a ni mapping actuel des deux domaines ni sauvegarde restaurable/rollback certifiés depuis cette session ; aucun déploiement.
- **RESET INTERDIT** : aucune réinitialisation de compte ou d'usage, achat, déconnexion, courrier/envoi externe autre que notes GitHub+Drive demandées, fusion, déploiement, intervention sur inntime.ca ni Délices d'Aden.
- Limites : Firecrawl a affiché lors d'une reprise antérieure `Insufficient credits for this connected-app request`, retour déclaré `2026-12-13T15:05:12.807Z` = **10:05:12.807 EST** ; cet outil n'est pas retenté avant ce retour. Aucun avis `max-length` affiché dans les sources inspectables jusqu'ici ; impossibilité de voir toute l'UI personnelle.

### APRÈS
- **À compléter uniquement après lecture de la nouvelle CI et des logs GET**, dans commentaire GitHub et journal Google Drive. Statut actuel : **NON FINALISÉ 100 % LIVE ; aucune sauvegarde/rollback ni commande réelle certifiés ; aucun courriel de fin.**

## Pi Pita — PENDANT — contrôle différentiel GET-only 2026-12-13 03 h 28 min 45 s EST
Trace `PIPITA-20261213-0315-EST-CI-PROBE` — *signé Taktak, assistant technique ChatGPT.*

- Une lecture AVANT signée de la reprise 03:15 a déjà été consignée dans commentaire GitHub #7668962773 et Google Drive Pi Pita. État code : PR Pi Pita #1 OPEN/DRAFT HEAD `9cc94f45a933fb570b16dfeb80c3f48fa0ca777a`, BMBD PR #53 OPEN/DRAFT non fusionnée ; aucune action Coolify.
- **Seule mutation prévue** : cette note de passation dans `docs/AGENT_HANDOFF.md`. Elle provoque une nouvelle CI sur PR brouillon et sa sonde `scripts/probe_public_pipita.py` qui fait **24 GET TLS publics sans authentification ni écriture** : accueil, healthz, menu, robots, sitemap, order, checkout, terms, privacy, data-deletion, Clover public menu et catalogue mobile sur apex/www. Le script signale statuts HTTP, service/commit réellement exposés et indicateurs publics de commande ; aucune requête de paiement/commande/administration.
- Comparer le nouveau runner au précédent `2026-12-13T07:52:45.455243Z` (02:52:45 EST) sans confondre le SHA des pages HTML dynamiques avec un nouveau déploiement. Ne pas attribuer les HTTP/versions à Pi Pita tant que le job n'a pas été lu.
- Ne faire **aucune** modification sur la ressource Coolify multimarque avant preuve opérateur du mapping exact des deux domaines, image, volumes, sauvegarde restaurable et rollback. Les correctifs BMBD de copie de marque existent déjà en main; la PR BMBD #53 pour checkout reste brouillon; la carte/Interac/onlineOrdering sont historiquement désactivés, Clover 503 et /terms 404 à refaire vérifier.
- **RESET INTERDIT**, aucun achat, upgrade, paiement, commande, email, déconnexion, secret, clic d'approbation, fusion/déploiement, changement DNS ou intervention sur inntime.ca/Délices d'Aden. La note APRÈS doit citer le nouveau run GitHub et être écrite aussi sur Drive. Aucun travail futur implicite ni statut 100 % LIVE fabriqué.



## Pi Pita — AVANT / reprise demandée 2026-12-13 20:13 EST
Trace : `PIPITA-20261213-2013-AVANT`
*Signé : ChatGPT — note opérationnelle, signature textuelle uniquement.*

### Sources relues avant toute écriture
- Dépôt `takatakca/PIPITA.CA`, PR #1 et ses commentaires, `docs/AGENT_HANDOFF.md`, `WORKLOG.md`, `docs/DEPLOYMENT.md`, `COMPANY-INFORMATION.md`.
- Google Drive : « Pi Pita — relève de continuation — 2026-12-10 20h13 HNE » (dernière modification 2026-12-13 08:30 UTC), « 00 — FICHE MAÎTRE — Pi Pita », « README — Déploiement.md » et « Pi-Pita-releve-2026-12-10-1911-HNE.md ».
- Aucune archive ni correctif antérieur réappliqué.

### État GitHub avant contrôle
- PR Pi Pita #1 : OPEN / DRAFT / UNMERGED ; HEAD `577008c9492903391a6344430677f7f9e8a2fb68`, base `main=32bcdaa9dad7fff7b8e5af17aa933c87200bf9d2`.
- Dernière CI connue #51 / run `49087269842` : SUCCESS 2/2, sonde datée 2026-12-13 03:29:04 EST. Aucun run ultérieur trouvé dans les 12 exécutions récentes; 51 runs au total. `main` n'est pas protégé (GitHub `protected=false`).
- La CI PostgreSQL reste une base éphémère; elle n'atteste pas la DB de production.

### État public indépendant — lecture Web (page indexée/crawl de 3 jours, pas une nouvelle sonde HTTP)
- `pipita.ca` présente une vitrine Pi Pita, un menu long et deux fiches de succursale.
- NDG est encore affiché avec H4B 2V5 (au lieu de H3X 2B6) et le téléphone de contact +1 514-458-4587 ; +1 450-999-4999 apparaît seulement comme WhatsApp.
- Les deux liens « Ramassage (Clover) » de NDG et Saint-Léonard pointent au même catalogue Clover `/online-ordering/6280`.
- DoorDash NDG `27986352` affiche « Pi Pita is not active ». Uber Eats NDG affiche « Delivery unavailable » avant la saisie d'une adresse; le sélecteur Pickup existe, mais aucune adresse ni commande n'a été saisie. DoorDash Saint-Léonard `33598679` présente un menu et Pickup, sans certification de disponibilité. Le lien Uber Saint-Léonard `order.store` n'a pas été lisible par l'outil Web; ce n'est pas une preuve HTTP d'échec.
- Sources consultées : https://pipita.ca/ ; https://www.ubereats.com/ca/store/pi-pita-ndg/yDkBKRwYXFGADtm-Mqhlow ; https://www.doordash.com/en-CA/store/27986352/ ; https://www.doordash.com/en-CA/store/33598679/ .

### Concurrent direct — Boustan
- Site officiel consulté : https://www.eatboustan.com/fr ; menu : https://www.eatboustan.com/fr/menu ; FAQ : https://www.eatboustan.com/faq .
- Avantages vérifiés : commande en ligne, bols/pitas/saj personnalisables, application mobile de fidélité (500 points à l'inscription, points par commande, favoris et planification), parcours traiteur.
- Opportunités Pi Pita : fiabiliser d'abord les commandes par succursale et les données NAP; ensuite fidélité/commande planifiée/traiteur, seulement après validation commerciale et opérationnelle. Aucune fonctionnalité de concurrent copiée ou activée.

### Dernière preuve HTTP automatisée disponible avant cette reprise
CI #51 / `49087269842` à 03:29:04 EST : 24 GET HTTPS (12 par hôte), 20 HTTP 200, `/terms` 404 x2, `/api/public/clover-menu` 503 x2. `/api/mobile/v1/catalog` : 193 articles, 17 catégories, 1 emplacement; `checkout.onlineOrdering=false`, `card=false`, `interac=false`. `/healthz` annonçait `service=bmbd`, commit `2d547be0f50e200a4da926d0d208ee5696ef772a`, pas la PR Pi Pita. Ce relevé est historique et sera recontrôlé par le déclenchement CI documentaire de cette reprise.

### Garde-fous / gates non levés
- Coolify : attribution actuelle de pipita.ca + www, image active, volumes, sauvegarde restaurable et rollback non prouvés pour l'application multimarque historiquement associée à `td7hwku7bjyfq5gb82fotapc`. Pas de session opérateur native dans cette reprise. **NO-GO merge/deploy** tant que le périmètre partagé et le backup/restore/rollback ne sont pas prouvés.
- PostgreSQL production, migrations 0001–0004, rôle limité/RLS, backup/restore, commandes/paiements Clover durables, webhook HMAC/idempotence, remboursements, worker/outbox, impression physique et reçu SMTP : non certifiés en production.
- `/terms` 404; `/privacy.html` et `/data-deletion.html` ont historiquement servi le texte juridique BMBD. Toute correction juridique requiert validation officielle.
- Décisions commerciales non autorisées à deviner : prix Poutine Steak (vitrine 7,56 $ vs Clover 9,00 $ mini), prix feta, porte de ramassage 6280 vs 6284, six photos contestées; conflit d'heures NDG entre directive Matt du 5 décembre (11:00–23:00) et fiche maître/exception PPP NDG (16:00–03:00). Ne rien changer sans arbitrage.
- **RESET INTERDIT**; aucun achat, paiement, commande, remboursement, upgrade, email, déconnexion, secret, clic d'approbation, écriture DNS, fusion, déploiement, ni action sur inntime.ca / Délices d'Aden.

### PENDANT
Seule action prévue : ajouter une relève documentaire sur la branche PR pour déclencher la sonde GET-only existante; lire le run exact et ses logs avant toute conclusion. Aucune mutation de code, de service, de DNS, de compte marchand ou de données commerciales.

## Pi Pita — reprise Claude 2026-12-14 (09:00 → 15:20 HNE, relancée après la limite d'usage)
Trace : `PIPITA-20261214-CLAUDE`
*Signé : Claude (Opus 5.5), fil « PIPITA finalisation » du 2026-12-14.*

### Verrous et sources relus avant toute écriture (09:00, puis de nouveau à 15:05)
- PR #1 : OPEN / DRAFT / UNMERGED, tête `c3291139552f8d53eebfed98af68a728c3f16054` inchangée depuis 2026-12-14 01:18 UTC ; aucun commentaire depuis 01:21 UTC ; aucune CI après #52 (SUCCESS).
- Drive : « Pi Pita — relève de continuation » (dernière modification 01:23 UTC), « 00 — FICHE MAÎTRE — Pi Pita », journal « 00 — JOURNAL — État en direct » (relu à 09:00, puis écart relu à 15:05), « 00 — FICHIER MAÎTRE » de coordination, inventaire DNS du 2026-10-30 : **aucun verrou ni CLAIM sur PIPITA**.
- Sessions parallèles du jour (BIZDEV, OOEUF, POPOULET, OCREPE, ON2GO, PPPMTL, R2NETTE…) : aucune ne travaille `PIPITA.CA`. Tableau `foodhubca` #105 non lisible par l'API dans cette session (dépôt non attaché) : non consulté.

### Delta-check (lecture seule)
- **LIVE** — sonde GET-only `scripts/probe_public_pipita.py` lancée depuis l'environnement Claude, 2 passes (2026-12-14 09:00:34 et 15:15:46 HNE), identiques entre elles et à CI #52 : 24 GET, 20× HTTP 200, `/terms` 404 ×2, `/api/public/clover-menu` 503 ×2 ; `/healthz` = `service=bmbd`, commit `2d547be0f50e200a4da926d0d208ee5696ef772a` ; catalogue mobile 193 articles / 17 catégories / 1 emplacement, `onlineOrdering`, `card`, `interac` = false ; NAP H3X 2B6 + 450-999-4999 affichés ; résidus BMBD inchangés (« Appeler BMBD » sur `/`, « Appelez BMBD » sur `/menu`, `privacy.html` et `data-deletion.html` aux textes BMBD). Les empreintes qui changent entre passes viennent seulement d'horodatages par requête (`generatedAt` du catalogue, `u:` de la déshydratation SSR) — vérifié par deux GET consécutifs.
- **BMBD.CA** (lecture git publique) : `main` = `2059c6b8…` (encore en mouvement aujourd'hui), PR #53 tête `e8eb09e7…` inchangée ; pipita.ca sert toujours `2d547be0` → les correctifs BMBD restent non déployés.
- **TXT Merchant Center** : `pipita.ca TXT "google-site-verification=epkEIeKBQfJm2qVJKZYO-zmQPhiPLJpGVL01YGuqeUM"` présent sur dns.google et Cloudflare (09:00 et 15:15 HNE) = exactement le jeton posé le 2026-10-30 (inventaire Drive, cPanel « bolonca »). Le claim du site dans Merchant Center (compte 5881714542) et le bouton VÉRIFIER de Search Console restent des gestes propriétaire, non confirmés dans les notes.

### Corrigé sur cette branche (candidat uniquement — rien fusionné, publié ni déployé)
1. `public/privacy.html` — directive Loi 25 de Matt : la politique nomme le responsable de la protection des renseignements personnels, **Pierre Lévesque**, en FR et en EN (section « Privacy officer ») ; date « 14 décembre 2026 ». Le reste du texte juridique est inchangé ; la validation juridique officielle reste requise avant toute mise en ligne.
2. **Bulle d'aide discrète en bas à droite** (directive) : `src/components/support/support-bubble.tsx`, porté de pppmtl `main` (lien `/support`, libellés EN/FR/ES, au-dessus de la barre de commande mobile et du bouton de commande bureau), monté une seule fois dans `src/routes/__root.tsx`.
3. **Plantage SSR du centre d'aide `/support`** (« Cannot read properties of undefined (reading 'supportUrl') ») : `src/data/support.ts` affirmait (`!`) l'existence des canaux DoorDash et Skip, que Pi Pita ne lie pas → le module levait une erreur au chargement. Recherche désormais facultative.
4. **Même plantage sur `/track`** (`trackingUrl`) : `src/routes/track.tsx` ; un canal non lié affiche une consigne (« ouvrez la commande dans l'application utilisée ») au lieu d'un lien.
- Tests ajoutés, chacun constaté en échec sur l'ancien code puis au vert : `src/lib/brand/__tests__/legal-pages.test.ts`, `src/components/support/__tests__/support-bubble.test.ts`, `src/data/__tests__/support-data.test.ts`, `src/config/__tests__/unlinked-channels.test.ts` (garde : aucune assertion d'un canal non lié nulle part dans `src/`).

### Vérifié localement (Node 22, bun, `bun install --frozen-lockfile`)
- vitest : 300 réussis, 14 ignorés (tests PostgreSQL sans `DATABASE_URL`) ; `tsc --noEmit` : 0 erreur ; eslint : 0 erreur (21 avertissements hérités) ; build `NITRO_PRESET=node-server` : réussi.
- Serveur local du build : 25 routes (sitemap + `/`, `/support`, `/track`, `/help`, `/privacy.html`, `/data-deletion.html`, `/terms`, `/healthz`…) → 24× 200 et `/terms` 404 (attendu, aucun texte inventé) ; **0 erreur SSR** (avant correctif : 2 plantages, `/support` 6,6 ko et `/track` 5,2 ko d'erreur) ; bulle présente sur `/`, `/support`, `/track`, `/menu`, `/locations/ndg` ; politique servie avec les deux mentions du responsable.
- Résultat CI de cette tête : voir le commentaire PR « APRÈS » du 2026-12-14 (rédigé après lecture du run).

### Restant exact (gestes propriétaire / décisions — inchangés)
1. **Coolify** : décider quel code sert pipita.ca (app BMBD multimarque ou ce candidat), prouver sauvegarde/restauration/rollback, puis déployer — NO-GO maintenu, aucune session opérateur ici.
2. **BMBD** : déployer `main` pour retirer les résidus « BMBD » de pipita.ca ; pages juridiques de marque sur pipita.ca (aujourd'hui textes BMBD) — validation juridique requise.
3. **`/terms` 404** : texte juridique à fournir et valider (rien inventé).
4. **Clover** : `/api/public/clover-menu` 503 et paiement en ligne désactivé — configuration marchand (Matt).
5. **Merchant Center 5881714542** : réclamer le site (TXT prêt) ; **Search Console** : VÉRIFIER (compte www.pipita.ca@gmail.com).
6. **Pop-up d'inscription** : aucun montant de rabais nouveau client dans les notes (le code « TAKATAK10 » vu dans des réponses Google n'a ni montant ni règle) → aucun rabais affiché ni inventé ; décision de Matt.
7. Décisions commerciales déjà listées (heures NDG, prix Poutine Steak/feta, porte 6280/6284, photos) et `COMPANY-INFORMATION.md` public (TPS/TVQ) : inchangées.

Aucun courriel, reset, achat, déconnexion, DNS, fusion ni déploiement.

## Taktak (Claude) — reprise 2026-12-15 23:15 HNE (rotation, sans courriel)
Trace : `PIPITA-20261215-TAKTAK-CLAUDE`
*Signé : Taktak (Claude Sonnet 5.5), session du 2026-12-15. Ordre : aucun courriel, aucun achat, RESET INTERDIT, aucune déconnexion, aucun envoi externe.*

### AVANT — relu avant toute écriture
- PR #1 : OPEN / DRAFT / UNMERGED, tête `4fe3c282f2ed36030959fc27640bda13106d3fa2` (67 commits), base `main` = `32bcdaa9dad7fff7b8e5af17aa933c87200bf9d2` inchangée, fusionnable (état propre). CI « PIPITA CI » #53 (run 49383187866) sur `4fe3c28` : completed / success, deux jobs verts (qualité + PostgreSQL), relu par l'API Actions. Branche locale avancée sans conflit de `73664b5` à `4fe3c28` (23 commits d'autres agents).
- Sources relues : 30 commentaires de la PR (dernier : 2026-12-14 20:20 UTC), ce handoff (356 lignes), WORKLOG.md, Drive visible depuis le compte promohavana.ca (aucune note Pi Pita plus récente que la mienne du 2026-12-11 11 h 30 ; les relèves Drive de l'autre agent sont dans un autre compte, non lisibles ici). **Aucune décision nouvelle de Matt n'est documentée depuis le 2026-12-11.**
- LIVE, sonde `scripts/probe_public_pipita.py` (GET seul, 2026-12-16 04:14 UTC = 23 h 14 HNE) : apex et www identiques ; 20/24 HTTP 200 ; `/terms` 404 ×2 ; `/api/public/clover-menu` 503 ×2 ; `/healthz` = `service=bmbd`, commit `fea42c0d65ad962fe8734bd994b183201f8bbcb3`, réponse identique à celle de `bmbd.ca` ; DNS (dns.google) : `pipita.ca`, `www.pipita.ca` (CNAME vers l'apex) et `bmbd.ca` → `209.145.49.63`.
- **Changement depuis le 2026-12-14** : le commit servi est passé de `2d547be0` à `fea42c0d` ; `/`, `/menu`, `/order` et `/checkout` ne contiennent plus aucune mention BMBD (le 12-14 : « Appeler BMBD » sur `/`, « Appelez BMBD » sur `/menu`, titre BMBD sur `/checkout`) ; NDG `H3X 2B6` et téléphone `450-999-4999` présents, aucune trace de `H4B 2V5` ni de `514-458-4587`.
- Toujours en l'état : `/privacy.html` (18 nœuds de texte BMBD) et `/data-deletion.html` (7) servent les textes MontrealHub / Bin Molle & Bin Dure ; commande en ligne, carte et Interac = false ; catalogue public : 193 articles, 17 catégories, 1 emplacement.
- Plan : contrôles locaux de la tête `4fe3c28` ; exploration LIVE en lecture seule ; notes PENDANT et APRÈS ; rien déployé, fusionné ni modifié côté plateforme (NO-GO maintenu : mapping Coolify, sauvegarde et rollback non prouvés).
