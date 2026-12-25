import { z } from "zod";

export const MAX_PHOTO_BYTES = 12 * 1024 * 1024;
export const MIN_PHOTO_SIDE = 480;
export const ACCEPTED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Validação do arquivo antes de abrir a imagem. */
export const photoFileSchema = z.object({
  type: z
    .string()
    .refine((type) => ACCEPTED_PHOTO_TYPES.includes(type), {
      message: "Use uma foto em JPG, PNG ou WebP.",
    }),
  size: z
    .number()
    .min(1, "O arquivo está vazio. Escolha outra foto.")
    .max(MAX_PHOTO_BYTES, "A foto passa de 12 MB. Escolha uma menor."),
});

/** Validação feita depois de abrir a imagem. */
export const photoDimensionsSchema = z
  .object({ width: z.number(), height: z.number() })
  .refine(({ width, height }) => Math.min(width, height) >= MIN_PHOTO_SIDE, {
    message: `A foto é pequena demais. O menor lado precisa ter ao menos ${MIN_PHOTO_SIDE} pixels.`,
  });

export const checkoutSchema = z.object({
  productId: z.enum(["single", "bundle"]),
  sceneId: z.enum(["entrega", "panetone", "flagra"]),
  email: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail.")
    .pipe(z.email("Confira o e-mail. Exemplo: nome@email.com")),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;
