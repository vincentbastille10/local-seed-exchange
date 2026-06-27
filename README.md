# Local Seed Exchange

Une application simple pour faciliter l'échange de graines et de jeunes plants entre jardiniers locaux. L'objectif est de créer une communauté de partage et de favoriser la biodiversité. La monétisation est basée sur un abonnement premium pour accéder à des fonctionnalités avancées et un catalogue de graines rares.

Landing page premium (template `premium_green`) — Next.js 15 · TypeScript · Tailwind.

## Contenu dynamique (JSON-driven)

Tout le contenu métier vit dans `generated/` — jamais en dur dans le React :

- `generated/content.generated.json` — textes (hero, features, pricing, FAQ…)
- `generated/images.generated.json` — chemins + prompts d'images
- `generated/seo.generated.json` — métadonnées SEO
- `generated/app.meta.json` — nom, slug, lien de paiement

Les composants lisent ces données via `lib/content.ts`.

## Design lock

Après validation utilisateur, `generated/build.lock.json` gèle l'UI (`app/`,
`components/`, `styles/`, config). Seuls `generated/*.json` et `public/generated/`
restent modifiables — aucun LLM ne peut réécrire le design validé.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```
