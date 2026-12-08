import { CapacitorHttp } from '@capacitor/core';

import type { ProducteNou } from '../types/producte';

interface ProducteAPI {
  code?: string;
  product_name?: string;
  brands?: string;
  quantity?: string;
  image_front_small_url?: string;
}

interface RespostaAPI {
  products: ProducteAPI[];
}

const AUTORITZACIO_STAGING = `Basic ${btoa('off:off')}`;

function esRespostaAPI(valor: unknown): valor is RespostaAPI {
  return typeof valor === 'object' && valor !== null && 'products' in valor && Array.isArray(valor.products);
}

function llegirTextProducte(producte: ProducteAPI, camp: keyof ProducteAPI): string {
  const valor = producte[camp];
  return typeof valor === 'string' ? valor.trim() : '';
}

export async function cercarProductesAPI(consulta: string): Promise<ProducteNou[]> {
  const urlBase = import.meta.env.VITE_API_URL || 'https://world.openfoodfacts.org';

  if (!urlBase) {
    throw new Error('Falta configurar VITE_API_URL al fitxer .env.');
  }

  const capcaleres: Record<string, string> = {
    'User-Agent': 'Cistella/1.0 (projecte educatiu)',
  };

  if (new URL(urlBase).hostname === 'world.openfoodfacts.net') {
    capcaleres.Authorization = AUTORITZACIO_STAGING;
  }

  const resposta = await CapacitorHttp.get({
    url: `${urlBase.replace(/\/$/, '')}/cgi/search.pl`,
    params: {
      search_terms: consulta.trim(),
      search_simple: '1',
      action: 'process',
      json: '1',
      page_size: '8',
      fields: 'code,product_name,brands,quantity,image_front_small_url',
    },
    headers: capcaleres,
    responseType: 'json',
    connectTimeout: 15000,
    readTimeout: 15000,
  });

  if (resposta.status < 200 || resposta.status >= 300) {
    const missatge =
      resposta.status === 401 || resposta.status === 403
        ? 'L’API ha rebutjat la petició. Revisa l’autenticació de staging.'
        : resposta.status === 429
          ? 'S’ha assolit el límit temporal de cerques. Torna-ho a provar més tard.'
          : `Open Food Facts ha respost amb l'estat ${resposta.status}.`;
    throw new Error(missatge);
  }

  if (!esRespostaAPI(resposta.data)) {
    throw new Error('Open Food Facts ha retornat una resposta no vàlida.');
  }

  return resposta.data.products
    .map((producte): ProducteNou => ({
      codi: llegirTextProducte(producte, 'code'),
      nom: llegirTextProducte(producte, 'product_name'),
      marca: llegirTextProducte(producte, 'brands'),
      quantitat: llegirTextProducte(producte, 'quantity'),
      imatge: llegirTextProducte(producte, 'image_front_small_url'),
      unitats: 1,
    }))
    .filter((producte) => producte.nom.length > 0);
}
