import type { Product, ProductId } from "@/types";

export const products: Record<ProductId, Product> = {
  bundle: {
    id: "bundle",
    name: "Três vídeos",
    tagline: "A noite inteira: a entrega, o panetone e o flagra.",
    priceCents: 4990,
    videoCount: 3,
    features: [
      "As três cenas na mesma sala",
      "8 segundos cada, prontos para baixar",
      "Uma nova tentativa grátis por vídeo",
    ],
    highlighted: true,
  },
  single: {
    id: "single",
    name: "Um vídeo",
    tagline: "Você escolhe qual das três cenas.",
    priceCents: 2990,
    videoCount: 1,
    features: [
      "Uma cena na sua sala",
      "8 segundos, pronto para baixar",
      "Uma nova tentativa grátis",
    ],
    highlighted: false,
  },
};

export const productList: Product[] = [products.bundle, products.single];

/** Quanto se economiza no pacote em relação a comprar os vídeos separados. */
export const bundleSavingsCents =
  products.single.priceCents * products.bundle.videoCount -
  products.bundle.priceCents;

export function isProductId(value: unknown): value is ProductId {
  return value === "single" || value === "bundle";
}
