# Créer un nouveau composant

Crée un composant React dans `components/$ARGUMENTS.tsx` en respectant le pattern du projet :

```tsx
import { type FC } from 'react'

interface Props {
  // définir les props ici
}

export const ComponentName: FC<Props> = ({ ...props }) => {
  return (
    // JSX ici
  )
}
```

Règles :
- Named export (pas de default export)
- PascalCase pour le nom du fichier et du composant
- Utiliser les composants shadcn/ui depuis `components/ui/`
- 'use client' uniquement si le composant utilise des hooks ou des événements browser
