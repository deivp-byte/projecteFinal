import { createContext, useContext } from 'react';

import type { ProducteCistella, ProducteComprat, ProducteNou } from '../types/producte';

export interface CistellaContextValue {
  productes: ProducteCistella[];
  historial: ProducteComprat[];
  connectat: boolean | null;
  afegirProducte: (producte: ProducteNou) => void;
  marcarComprat: (id: string) => void;
  eliminarProducte: (id: string) => void;
  tornarAfegir: (producte: ProducteComprat) => void;
  eliminarDeHistorial: (id: string) => void;
}

export const CistellaContext = createContext<CistellaContextValue | undefined>(undefined);

export function useCistella(): CistellaContextValue {
  const context = useContext(CistellaContext);

  if (!context) {
    throw new Error('useCistella s’ha d’utilitzar dins de CistellaProvider.');
  }

  return context;
}
