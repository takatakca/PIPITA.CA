# Pi Pita — pipita.ca

Code source de **[pipita.ca](https://pipita.ca)**, clone fidèle de la base de code de `takatakca/pppmtl` (TanStack Start / React 19 / Vite / Tailwind / Nitro) : même structure, mêmes pages (accueil, menu, `/offers`, `/rewards`, commande, paiement, contact, aide, suivi, cartes-cadeaux, emplacements…), mêmes fonctions. Seuls changent le logo, le nom, les textes et les données de la marque.

| Élément | Information |
|---|---|
| Marque | Pi Pita (cuisine de rue libanaise) |
| Domaine | pipita.ca |
| Courriel de marque | www.pipita.ca@gmail.com |
| Téléphone | +1 450-999-4999 |
| Heures | 11 h – 23 h, tous les jours (NDG et Saint-Léonard) |
| NDG | 6280 av. Somerled, Montréal QC H3X 2B6 |
| Saint-Léonard | 5839 rue Jean-Talon E, Montréal QC H1S 1M4 |
| Nom public | Groupe TAKATAK |

L'adresse 3583 rue Sainte-Catherine E (Hochelaga) est fermée : ne jamais l'utiliser.

> Information légale : Quadro Holdings Ltée, NEQ 1176760537. Voir [COMPANY-INFORMATION.md](COMPANY-INFORMATION.md).

## Développement

Node.js 22 et Bun (le fichier `bun.lock` fait foi).

```bash
bun install --frozen-lockfile
bun run dev
bun run typecheck && bun run lint && bun run test && NITRO_PRESET=node-server bun run build
```

Base de données : **PostgreSQL seulement** (`DATABASE_URL`, migrations `db/migrations/0001`–`0004`), hébergée sur Coolify. Aucun MongoDB, aucun WordPress. Paiement : Clover Hosted Checkout, mode LIVE seulement. Voir `docs/DEPLOYMENT.md`, `docs/DB_ROLLOUT.md`, `docs/integrations/clover.md` et `.env.example` (noms de variables seulement, aucun secret).

## État et suivi

Voir [docs/AGENT_HANDOFF.md](docs/AGENT_HANDOFF.md) (état vérifié, blocages, prochaines actions) et [WORKLOG.md](WORKLOG.md).

Signé : Taktak.
