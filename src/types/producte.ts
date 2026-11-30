export interface ProducteCistella {
  id: string;
  codi: string;
  nom: string;
  marca: string;
  quantitat: string;
  imatge: string;
  unitats: number;
}

export interface ProducteComprat extends ProducteCistella {
  compratEl: string;
}

export type ProducteNou = Omit<ProducteCistella, 'id'>;
