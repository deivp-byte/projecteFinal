import { Network } from '@capacitor/network';
import { type PropsWithChildren, type ReactElement, useEffect, useState } from 'react';

import type { ProducteCistella, ProducteComprat } from '../types/producte';

import { CistellaContext, type CistellaContextValue } from './cistellaContext';

const CLAU_LLISTA = 'cistella-productes';
const CLAU_HISTORIAL = 'cistella-historial';

function esProducteCistella(valor: unknown): valor is ProducteCistella {
  return (
    typeof valor === 'object' &&
    valor !== null &&
    'id' in valor &&
    typeof valor.id === 'string' &&
    'codi' in valor &&
    typeof valor.codi === 'string' &&
    'nom' in valor &&
    typeof valor.nom === 'string' &&
    'marca' in valor &&
    typeof valor.marca === 'string' &&
    'quantitat' in valor &&
    typeof valor.quantitat === 'string' &&
    'imatge' in valor &&
    typeof valor.imatge === 'string' &&
    'unitats' in valor &&
    typeof valor.unitats === 'number'
  );
}

function esProducteComprat(valor: unknown): valor is ProducteComprat {
  return esProducteCistella(valor) && 'compratEl' in valor && typeof valor.compratEl === 'string';
}

function llegirEmmagatzemat<T>(clau: string, comprovacio: (valor: unknown) => valor is T): T[] {
  try {
    const contingut = localStorage.getItem(clau);

    if (!contingut) {
      return [];
    }

    const dades: unknown = JSON.parse(contingut);

    if (Array.isArray(dades) && dades.every(comprovacio)) {
      return dades;
    }

    console.error(`Les dades guardades a ${clau} no tenen el format esperat.`);
  } catch (error) {
    console.error(`No s'han pogut llegir les dades de ${clau}.`, error);
  }

  return [];
}

function desarEmmagatzemat<T>(clau: string, dades: T[]): void {
  try {
    localStorage.setItem(clau, JSON.stringify(dades));
  } catch (error) {
    console.error(`No s'han pogut desar les dades de ${clau}.`, error);
  }
}

export function CistellaProvider({ children }: PropsWithChildren): ReactElement {
  const [productes, setProductes] = useState<ProducteCistella[]>(() =>
    llegirEmmagatzemat(CLAU_LLISTA, esProducteCistella),
  );
  const [historial, setHistorial] = useState<ProducteComprat[]>(() =>
    llegirEmmagatzemat(CLAU_HISTORIAL, esProducteComprat),
  );
  const [connectat, setConnectat] = useState<boolean | null>(null);

  useEffect(() => {
    let actiu = true;
    let eliminarListener: (() => void) | undefined;

    void Network.getStatus()
      .then((estat) => {
        if (actiu) {
          setConnectat(estat.connected);
        }
      })
      .catch((error: unknown) => {
        console.error('No s’ha pogut consultar l’estat de la connexió.', error);
      });

    void Network.addListener('networkStatusChange', (estat) => {
      if (actiu) {
        setConnectat(estat.connected);
      }
    })
      .then((listener) => {
        if (actiu) {
          eliminarListener = () => {
            void listener.remove();
          };
        } else {
          void listener.remove();
        }
      })
      .catch((error: unknown) => {
        console.error('No s’ha pogut escoltar els canvis de connexió.', error);
      });

    return () => {
      actiu = false;
      eliminarListener?.();
    };
  }, []);

  useEffect(() => {
    desarEmmagatzemat(CLAU_LLISTA, productes);
  }, [productes]);

  useEffect(() => {
    desarEmmagatzemat(CLAU_HISTORIAL, historial);
  }, [historial]);

  const afegirProducte: CistellaContextValue['afegirProducte'] = (producteNou) => {
    const nomNormalitzat = producteNou.nom.trim().toLocaleLowerCase();
    const existent = productes.find((producte) =>
      producteNou.codi
        ? producte.codi === producteNou.codi
        : producte.nom.trim().toLocaleLowerCase() === nomNormalitzat,
    );

    if (existent) {
      setProductes((actuals) =>
        actuals.map((producte) =>
          producte.id === existent.id ? { ...producte, unitats: producte.unitats + producteNou.unitats } : producte,
        ),
      );
      return;
    }

    setProductes((actuals) => [...actuals, { ...producteNou, id: crypto.randomUUID() }]);
  };

  const marcarComprat: CistellaContextValue['marcarComprat'] = (id) => {
    const producte = productes.find((element) => element.id === id);

    if (!producte) {
      return;
    }

    setProductes((actuals) => actuals.filter((element) => element.id !== id));
    setHistorial((actuals) => [{ ...producte, compratEl: new Date().toISOString() }, ...actuals]);
  };

  const eliminarProducte: CistellaContextValue['eliminarProducte'] = (id) => {
    setProductes((actuals) => actuals.filter((producte) => producte.id !== id));
  };

  const tornarAfegir: CistellaContextValue['tornarAfegir'] = (producte) => {
    afegirProducte({
      codi: producte.codi,
      nom: producte.nom,
      marca: producte.marca,
      quantitat: producte.quantitat,
      imatge: producte.imatge,
      unitats: producte.unitats,
    });
  };

  const eliminarDeHistorial: CistellaContextValue['eliminarDeHistorial'] = (id) => {
    setHistorial((actuals) => actuals.filter((producte) => producte.id !== id));
  };

  const valor: CistellaContextValue = {
    productes,
    historial,
    connectat,
    afegirProducte,
    marcarComprat,
    eliminarProducte,
    tornarAfegir,
    eliminarDeHistorial,
  };

  return <CistellaContext.Provider value={valor}>{children}</CistellaContext.Provider>;
}
