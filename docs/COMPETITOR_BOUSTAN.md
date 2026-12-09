# Analyse concurrent direct — Boustan (shawarma libanais, NDG)
Taktak, 2026-12-06. Source: WebFetch de https://boustan.ca (copie en cache, date de récupération inconnue — **non vérifié en direct**) + recherche web (Boustan NDG listé comme libanais/shawarma).

## Ce que boustan.ca affiche (selon la copie lue)
- Promotion « Tonight's On Us! » (sans détails), cartes-cadeaux en magasin, traiteur « Party Paks », ouvertures de franchises (Pie-IX, Parc-Ex), mention d'ingrédients sans OGM.
- Rien sur commande en ligne, fidélité, app, livraison ou allergènes sur cette page.

## Pi Pita a déjà (clone pppmtl)
Commande en ligne, /rewards, /offers, cartes-cadeaux, franchise, FAQ, suivi de commande, locations NDG + Saint-Léonard.

## Écarts / idées (aucune implémentée — contenu à valider par Matt)
1. Offre traiteur / commandes de groupe (équivalent « Party Paks ») : page + formulaire de contact; format et prix = décision Matt, aucun prix inventé.
2. Allergènes / ingrédients (page d'info) : nécessite données réelles de cuisine.


## Vérification directe — 2026-12-08

Sources officielles consultées : https://www.eatboustan.com/fr et https://www.eatboustan.com/faq (pages officielles consultées en ligne le 2026-12-08).

- Boustan met maintenant en avant le menu en ligne, un constructeur « build your own » (bol, pita au four, Saj), l'application et la fidélité : points par dollar, échange contre récompenses, bonus d'inscription, favoris, commande planifiée et offres flash.
- Le site met en avant le traiteur/créateur de commandes de groupe. Les Party Pak observés sur une page de commande incluent des plateaux conçus pour groupes; ne pas reprendre leurs prix ou portions sans comparaison locale et validation des coûts.
- Boustan communique sur les choix végétariens/végans, halal et sans gluten sur sa page menu; sa FAQ répond toutefois qu'il n'offre pas actuellement d'options sans gluten. Cette incohérence illustre pourquoi Pi Pita doit faire valider toute affirmation allergène/régime avec les données réelles de cuisine.
- Différenciation Pi Pita déjà en place selon le handoff : commande web, rewards, offers, cartes-cadeaux, suivi, personnalisation Clover et intégration commande. L'avantage concurrentiel à consolider est l'expérience transactionnelle et la clarté des données, non une copie du contenu Boustan.

## Recommandations classées (non implémentées — validation Matt / données requises)

1. Traiteur / commandes de groupe : page dédiée + formulaire de demande sans prix ni promesse de quantité inventés; envoyer la demande à l'équipe seulement après accord du propriétaire sur le flux.
2. Fidélité : rendre visibles les points, les conditions et les récompenses déjà réels; ne pas promettre de points/dollars ou bonus si le programme Pi Pita n'est pas configuré et testé.
3. Constructeur de repas : améliorer la découverte des options et suppléments à partir du catalogue Clover réel (prix et disponibilité dynamiques), sans dupliquer un menu parallèle.
4. Allergènes et régimes : fiche transparente uniquement après validation écrite de la cuisine; inclure avertissement de contamination croisée si fourni par l'équipe.
5. Conversion : mettre les commandes, ramassage/livraison et les offres actives au premier plan; mesurer les conversions avant de copier une promotion concurrente.


## Actualisation officielle — 2026-12-09

Page FR officielle consultée : https://www.eatboustan.com/fr.

- Boustan met en avant le mode « humeur » qui oriente le visiteur selon son occasion (repas de gym, fin de soirée, etc.), le menu et la commande en ligne.
- Le contenu met en avant des bols personnalisables, l'application de fidélité, des points, récompenses, favoris, commandes planifiées et offres flash.
- Le parcours traiteur/créateur de commande de groupe est toujours mis en évidence.
- Pi Pita possède déjà un menu web, le ramassage Clover, les liens de livraison, les pages Récompenses/Offres et les cartes-cadeaux (selon la base actuelle). L'opportunité sûre est d'améliorer la découverte des catégories/occasions et la visibilité des récompenses déjà configurées.
- Un service traiteur Pi Pita n'est pas confirmé par les notes canoniques. Ne pas annoncer de Party Pak, quantité, prix ou formulaire qui transmet des données sans validation explicite de Matt.
- Aucun changement de code concurrentiel appliqué dans cette passe : les améliorations fonctionnelles exigent les données canoniques et, pour le traiteur, l'approbation du flux de demandes.


## Écart fidélité constaté dans le code Pi Pita — 2026-12-09

La page Pi Pita `/rewards` n'est pas un programme actif : elle annonce clairement que les points ne sont pas accumulés/comptabilisés et que l'inscription n'est pas disponible. Boustan met, lui, en avant une application active, des points, des récompenses et des offres flash. Il s'agit donc d'un écart concurrentiel réel, et non d'un simple manque de visibilité.

À ne pas implémenter sans décision de Matt : taux d'accumulation, seuils d'échange, bonus d'inscription, exclusions, fonctionnement des retours/remboursements, identité TAKATAK, synchronisation Clover et politique de données. La page actuelle est honnête; la conserver plutôt que d'afficher des avantages inexistants.

## Écart traiteur

Boustan offre un créateur de demandes traiteur/commandes de groupe. Aucune offre traiteur Pi Pita n'est confirmée dans les notes de référence. Ne pas annoncer de Party Pak, portions, prix ou formulaire d'envoi externe sans validation de l'offre et du destinataire.
