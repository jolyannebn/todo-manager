# Todo Dashboard — Conventions projet

## Stack

- **React 19** + **TypeScript** (strict)
- **Vite 8** — bundler et dev server
- **Tailwind CSS 3** — styles utilitaires uniquement, pas de CSS custom
- Pas de librairie UI externe — tous les composants sont faits maison

## Commandes

```bash
npm run dev       # dev server sur http://localhost:5173
npm run build     # tsc -b && vite build (vérifie les types + bundle)
npm run lint      # ESLint
npm run preview   # prévisualise le build de production
```

## Structure

```
src/
├── types.ts                    # Types partagés (Task, FilterStatus)
├── hooks/
│   └── useLocalStorage.ts      # Hook générique de persistance
├── components/
│   ├── AddTaskForm.tsx
│   ├── FilterBar.tsx
│   ├── TaskItem.tsx
│   └── TaskList.tsx
└── App.tsx                     # Racine — état global et logique métier
```

## Conventions

### Composants
- Un composant par fichier, nommé en PascalCase
- Props définies avec une interface locale (`interface XxxProps`)
- Pas de `React.FC` — fonctions fléchées ou déclarées classiquement

### État
- État global dans `App.tsx`, passé en props
- `useLocalStorage` pour tout ce qui doit persister entre sessions
- Pas de bibliothèque de state management externe

### Types
- Types partagés dans `src/types.ts`
- Préférer `interface` pour les shapes d'objets, `type` pour les unions

### Styles
- Classes Tailwind uniquement — pas de fichiers CSS custom ni de `style={}`
- Pas de classes dynamiques construites par concaténation de chaînes partielles (Tailwind Purge)

### localStorage
- Clé unique : `"todo-dashboard-tasks"`
- Serialisation/désérialisation gérée exclusivement par `useLocalStorage`

## Périmètre fonctionnel

- Ajouter / supprimer des tâches
- Marquer une tâche comme terminée
- Filtrer par statut : Toutes / Actives / Terminées
- Persistance automatique dans le localStorage du navigateur
