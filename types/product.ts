export type ProductId = "single" | "bundle";

export interface Product {
  id: ProductId;
  name: string;
  tagline: string;
  /** Preço em centavos, para evitar erros de ponto flutuante. */
  priceCents: number;
  /** Quantidade de vídeos incluídos. */
  videoCount: number;
  features: string[];
  highlighted: boolean;
}
