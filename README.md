# Blond — Entretien technique

Blond est un SaaS de gestion d'accréditations pour les clubs de sport. Pendant les jours de match, des centaines de personnes (médias, restauration, sécurité…) travaillent dans le stade pour des prestataires externes. Ce repo contient un squelette minimal : ton objectif est d'afficher les demandes d'accréditation pour un événement et de permettre à l'admin du club d'approuver une demande en un clic.

## Démarrage

Ouvre deux terminaux.

**Backend :**

```bash
cd backend
npm install
npm run start:dev
```

**Frontend :**

```bash
cd frontend
npm install
npm run dev
```

- Frontend : [http://localhost:3000](http://localhost:3000)
- Backend : [http://localhost:3001](http://localhost:3001)

## Ce que tu vois au lancement

En ouvrant [http://localhost:3000](http://localhost:3000), tu es redirigé vers `/events/event-1`. La page est vide (header « Blond » uniquement) — c'est normal, c'est là que tu travailles.

## Ce que tu dois implémenter

1. Afficher la liste des demandes d'accréditation pour l'événement courant
2. Permettre à l'admin d'approuver une demande en attente en un clic
3. Mettre à jour la liste immédiatement après approbation

## Fichiers fournis

- `frontend/src/components/ui/` — composants UI prêts à l'emploi (`Badge`, `Button`, `AccreditationRow`)
- `frontend/src/lib/api-client.ts` — fonctions pour appeler le backend
- `frontend/src/lib/types.ts` — types TypeScript

Tu travailles principalement dans `frontend/src/app/events/[eventId]/page.tsx`.

## API backend

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/events/:id` | Détail de l'événement |
| GET | `/accreditations?eventId=xxx` | Liste des demandes |
| PATCH | `/accreditations/:id/approve` | Approuver une demande |

## Note

Les données sont mockées en mémoire côté backend. Si tu redémarres le serveur backend, les approbations sont réinitialisées.
