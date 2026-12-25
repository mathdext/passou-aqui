import { Check } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";
import { getScene, sceneIds } from "@/data/scenes";
import { formatBRL } from "@/lib/format";
import type { ProductId, SceneId } from "@/types";

interface Props {
  imageUrl: string;
  imageAlt: string;
  productId: ProductId;
  sceneId: SceneId;
}

export function OrderSummary({ imageUrl, imageAlt, productId, sceneId }: Props) {
  const product = products[productId];
  const chosen = productId === "bundle" ? sceneIds : [sceneId];
  return (
    <aside
      aria-labelledby="resumo"
      className="overflow-hidden rounded-2xl bg-white lg:sticky lg:top-24"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- data URL local */}
      <img
        src={imageUrl}
        alt={imageAlt}
        className="max-h-80 w-full bg-noite-funda object-cover object-[50%_65%]"
      />
      <div className="p-6 sm:p-7">
        <h2 id="resumo" className="font-display text-subtitulo">
          Resumo do pedido
        </h2>
        <dl className="mt-4 space-y-3">
          <div className="flex justify-between gap-4">
            <dt className="text-tinta-suave">Pacote</dt>
            <dd className="font-semibold">{product.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-tinta-suave">
              {chosen.length > 1 ? "Cenas" : "Cena"}
            </dt>
            <dd className="text-right font-semibold">
              {chosen.map((id) => (
                <span key={id} className="block">
                  {getScene(id).title}
                </span>
              ))}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-tinta/15 pt-4">
            <dt className="text-lg font-semibold">Total</dt>
            <dd className="font-display text-3xl" aria-live="polite">
              {formatBRL(product.priceCents)}
            </dd>
          </div>
        </dl>
        <ul className="mt-6 space-y-2 border-t border-tinta/15 pt-5 text-[0.95rem]">
          {product.features.map((feature) => (
            <li key={feature} className="flex gap-2.5">
              <Check className="mt-0.5 size-4.5 shrink-0 text-gorro" aria-hidden="true" />
              {feature}
            </li>
          ))}
          <li className="flex gap-2.5">
            <Check className="mt-0.5 size-4.5 shrink-0 text-gorro" aria-hidden="true" />
            Valor devolvido se o vídeo não puder ser gerado
          </li>
        </ul>
        <Link
          href="/criar"
          className="mt-5 inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4 hover:decoration-panetone"
        >
          Mudar a foto ou a prévia
        </Link>
      </div>
    </aside>
  );
}
