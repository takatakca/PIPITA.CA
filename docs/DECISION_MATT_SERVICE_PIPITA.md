# Décision requise de Matt — quel code sert pipita.ca

*Fiche du 2026-12-16, signée Taktak (Claude Sonnet 5.5). Trace `PIPITA-20261216-TAKTAK-CLAUDE`.*
*Cette fiche ne tranche rien et ne recommande rien : elle réunit les faits vérifiés pour qu'une phrase écrite de Matt (GitHub ou Drive) suffise. Sans cette phrase, rien n'est fusionné, déployé ni redirigé.*

## Pourquoi il faut décider

Trois chemins existent pour Pi Pita. Ils ne peuvent pas tous devenir `main`, et le site public actuel suit déjà le troisième.

L'ordre du 2026-12-14 n'est connu que par un document d'agent : `takatakca/pppmtl`, `docs/CLONE-72-2026-12-14.md` (commit `cc5814f`, 2026-12-14 18:34 EST). Il rapporte : « Ordre de Matt (2026-12-14 18:22 EST) : cloner pppmtl dans chaque dépôt de marque, même exact sauf logo/texte, + les 72 adresses de centres d'achat. » Aucun message de Matt lui-même n'a été trouvé dans les PR n° 1 et n° 2 ni dans Drive.

## Modèle A — PR n° 1 (candidat actuel)

- **État** : brouillon, ouverte, non fusionnée, tête `b22d558`, 69 commits, état propre. CI « PIPITA CI » run 55 : succès, 2 jobs, 15 étapes sur 15.
- **Code** : clone de pppmtl `db018e1` (2026-12-05) rebrandé Pi Pita. Retard sur pppmtl `a3fbf33e` : 307 commits et 185 fichiers, dont les 4 fichiers `locations-72`.
- **Contenu** : `/locations` = 2 emplacements (NDG `H3X 2B6`, Saint-Léonard `H1S 1M4`). Aucun texte BMBD ; `/marques/bmbd` → 404. Catalogue : snapshot Clover du 2026-10-29, 173 articles.
- **Pas en ligne.** Pour l'être : application Coolify distincte (mapping, sauvegarde et retour arrière prouvés), PostgreSQL et migrations 0001 à 0004, secrets Clover, snapshot Clover rafraîchi.

## Modèle B — PR n° 2 (bootstrap « clone pppmtl a3fbf33e + locations-72 »)

- **État** : brouillon, ouverte le 2026-12-15 07:11 UTC par takatakca, tête `306a297`, 1 commit, 5 fichiers, aucun commentaire. Elle écrit « approuvé Matt ». Aucune CI : ni `main` ni sa branche n'ont de dossier `.github/workflows`.
- **Contenu après exécution** : clone exact de pppmtl `a3fbf33e` + recette BMBD.CA `f3d61954`, marque par défaut `pipita`, 72 emplacements (67 affichés, 5 « à venir » sans adresse), livraison 5,00 $, téléphone canonique ; `README.md` et `COMPANY-INFORMATION.md` conservés. CI prévue : jobs `quality` et `database-isolation` (PostgreSQL).
- **Bloquée** : la création de `.github/workflows/ci.yml` et `clone-bootstrap.yml` par l'app GitHub est refusée (403). Geste de la session GitHub de Matt (2 fichiers) ou permission « Workflows: Read and write » donnée à l'app.
- **Exclusive avec A** : `apply_clone.py` efface tout l'arbre de sa branche, sauf `.git` et `.clone-bootstrap`, puis recopie pppmtl.
- **Hébergement après le bootstrap** : non évalué ici (même famille de code que A).

## Modèle C — hôte BMBD multimarque (déjà en ligne)

- **État** : `/healthz` = `service=bmbd`, commit `fea42c0d65ad962fe8734bd994b183201f8bbcb3`, réponse identique à celle de `bmbd.ca` ; `pipita.ca`, `www.pipita.ca` et `bmbd.ca` → `209.145.49.63`. Relevé GET du 2026-12-16 09:31 UTC : 20 réponses 200 sur 24.
- **Conforme à l'ordre du 12-14** : `/locations` affiche les 72 emplacements (67 avec adresse, 5 « à venir ») et les 2 adresses de Pi Pita.
- **Écarts de texte de marque à arbitrer** (le dépôt BMBD n'est pas celui-ci) : `/account` « Mon BMBD » ; `/franchise` et `/careers` « Écrire à bmbd.ca@gmail.com » ; `/marques` avec 15 pages d'autres marques et `/marques/ppp` → 301 vers pppmtl.com ; pages légales aux textes BMBD / MontrealHub.
- **Catalogue** : 193 articles du catalogue Clover partagé, dont « service traiteur NOEL ».
- **Toujours bloqué** : commande en ligne, carte et Interac = false ; `/api/public/clover-menu` 503 ; `/terms` 404.

## Ce qui reste bloqué quel que soit le modèle

Textes légaux de marque et `/terms` ; configuration marchande Clover (avant toute commande en ligne) ; décisions de Matt : fiches anciennes aux heures contradictoires (le site applique 11 h–23 h, décision du 2026-12-09), porte 6280/6284, prix de la Poutine Steak, feta, six photos, rabais de bienvenue, « menu propre à Pi Pita », traiteur, courriel hérité de `/contact` (candidat) ; Merchant Center 5881714542 et Search Console (gestes du propriétaire).

## Réponse attendue (une phrase écrite suffit)

> « PIPITA : modèle A », ou « modèle B », ou « modèle C » — et, pour A ou B, la ressource Coolify qui fait autorité.

Ensuite seulement : sauvegarde et retour arrière prouvés, déploiement, preuve LIVE complète, puis avis de fin.

## Addendum du 2026-12-16 08:35 HNE — faits nouveaux (sans recommandation)

*Signé : Claude (Opus 5.5), trace `PIPITA-20261216-CLAUDE-OPUS`. Rien n'est tranché ici.*

- **Approbation relayée** (Drive takatak.ca, `note-approbations-2026-12-15-0205EST.md`, signée Taktak) : « clones 5 dépôts contenu préparé oui, workflow clones permission oui ». Elle couvre la préparation du clone (PR #2) et la permission « Workflows », toujours non effective (403). Elle ne dit pas quel code sert pipita.ca.
- **Modèle B vérifié en local** : le bootstrap actuel de la PR #2 échoue au build (deux défauts du script, détaillés en commentaire de la PR #2 avec un correctif testé). Corrigé, il donne une CI verte en local, mais le site servi comme pipita.ca affiche PPP sur 15 chemins sur 16, sans bulle d'aide : une mise à la marque Pi Pita reste à faire avant toute mise en ligne de B.
- **Comparaison des fuites de marque** (17 chemins, texte visible) : A = aucune hors « MontrealHub » des pages légales ; B = PPP sur 15 chemins ; C (en ligne) = « BMBD » sur `/account`, `/careers`, `/franchise`, pages légales BMBD. Détail : `docs/AGENT_HANDOFF.md`, section `PIPITA-20261216-CLAUDE-OPUS`.
