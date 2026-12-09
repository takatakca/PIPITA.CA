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
