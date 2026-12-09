# WORKLOG

Format : `YYYY-MM-DD | agent | branche → PR | statut | quoi | prochaine étape`

2026-12-06 | Taktak (Claude) | taktak/clone-pppmtl-pipita → PR brouillon | active | Clone de pppmtl + rebranding Pi Pita (données, logo, tests au vert) | relire/finir les textes de marque, logo officiel, décisions de Matt (voir docs/AGENT_HANDOFF.md)

2026-12-08 | ChatGPT | taktak/clone-pppmtl-pipita → PR #1 brouillon | en attente CI et décisions Matt | Reprise; correction de l'assertion du test titre Clover (PITA-); analyse Boustan actualisée; blocages consignés dans AGENT_HANDOFF.md | relancer/obtenir CI vert, accès Drive, confirmer heures/menu/logo/secrets et déploiement LIVE avant fusion
2026-12-08 | ChatGPT | taktak/clone-pppmtl-pipita → PR #1 brouillon | CI run 48167533039 pending | Lecture HTTPS pipita.ca : page répond, liens Clover/Uber/DoorDash présents; divergences publiques téléphone et code postal NDG documentées sans modification live | résoudre les données contradictoires, obtenir CI verte et vérification Coolify/PostgreSQL/Clover LIVE
2026-12-09 | ChatGPT | taktak/clone-pppmtl-pipita → PR #1 brouillon | CI 48167614010 SUCCESS (Node + PostgreSQL CI) ; LIVE non vérifié | Confirmé les deux jobs CI, inspecté le pool PostgreSQL et le worker Clover dans le code, vérifié le menu et les divergences de contact/adresse visibles sur le site; ajouté les blocages précis dans AGENT_HANDOFF.md | accès Drive/Coolify, confirmation Matt des données conflictuelles, DB/migrations/secrets LIVE et test paiement/commande/impression/remboursement
