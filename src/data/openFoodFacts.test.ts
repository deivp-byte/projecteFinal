import { CapacitorHttp } from '@capacitor/core';
import { beforeEach, expect, test, vi } from 'vitest';

import { cercarProductesAPI } from './openFoodFacts';

vi.mock('@capacitor/core', () => ({
  CapacitorHttp: {
    get: vi.fn(),
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

test('cerca i converteix els productes retornats per l’API', async () => {
  vi.mocked(CapacitorHttp.get).mockResolvedValue({
    data: {
      products: [
        {
          code: '123',
          product_name: 'Llet sencera',
          brands: 'Marca local',
          quantity: '1 l',
          image_front_small_url: 'https://exemple.cat/llet.jpg',
        },
        { code: '456', product_name: '' },
      ],
    },
    status: 200,
    headers: {},
    url: 'https://world.openfoodfacts.net/cgi/search.pl',
  });

  await expect(cercarProductesAPI(' llet ')).resolves.toEqual([
    {
      codi: '123',
      nom: 'Llet sencera',
      marca: 'Marca local',
      quantitat: '1 l',
      imatge: 'https://exemple.cat/llet.jpg',
      unitats: 1,
    },
  ]);
  expect(CapacitorHttp.get).toHaveBeenCalledWith(
    expect.objectContaining({
      params: expect.objectContaining({
        search_terms: 'llet',
        page_size: '8',
      }),
    }),
  );
});

test('informa si el servidor no accepta la cerca', async () => {
  vi.mocked(CapacitorHttp.get).mockResolvedValue({
    data: {},
    status: 503,
    headers: {},
    url: 'https://world.openfoodfacts.net/cgi/search.pl',
  });

  await expect(cercarProductesAPI('pa')).rejects.toThrow("Open Food Facts ha respost amb l'estat 503.");
});

test('explica quan staging rebutja l’autenticació', async () => {
  vi.mocked(CapacitorHttp.get).mockResolvedValue({
    data: {},
    status: 401,
    headers: {},
    url: 'https://world.openfoodfacts.net/cgi/search.pl',
  });

  await expect(cercarProductesAPI('pa')).rejects.toThrow('Revisa l’autenticació de staging.');
});

test('limita la cerca quan l’API respon 429', async () => {
  vi.mocked(CapacitorHttp.get).mockResolvedValue({
    data: {},
    status: 429,
    headers: {},
    url: 'https://world.openfoodfacts.org/cgi/search.pl',
  });

  await expect(cercarProductesAPI('pa')).rejects.toThrow('límit temporal de cerques');
});
