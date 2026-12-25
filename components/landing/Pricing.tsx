"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { button } from "@/components/ui/button";
import { bundleSavingsCents, products } from "@/data/products";
import { scenes } from "@/data/scenes";
import { cn } from "@/lib/cn";
import { updateDraft } from "@/lib/draft-store";
import { formatBRL } from "@/lib/format";
import type { Product } from "@/types";

function Features({ product, night }: { product: Product; night?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {product.features.map((feature) => (
        <li key={feature} className="flex gap-3">
          <Check
            className={cn(
              "mt-0.5 size-5 shrink-0",
              night ? "text-panetone" : "text-gorro",
            )}
            aria-hidden="true"
          />
          {feature}
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  const router = useRouter();
  const { bundle, single } = products;

  function choose(product: Product) {
    updateDraft({ productId: product.id });
    router.push("/criar");
  }

  return (
    <section id="precos" className="secao bg-white">
      <div className="conteudo">
        <h2 className="max-w-2xl font-display text-titulo">
          Primeiro você vê. Depois decide se compra.
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-tinta-suave">
          Nos dois pacotes, a prévia vem antes e é grátis.
        </p>
        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[1.75fr_1fr] lg:gap-6">
          <article className="sobre-noite grid overflow-hidden rounded-2xl bg-noite text-white md:grid-cols-[1.15fr_1fr]">
            <div className="flex flex-col p-7 sm:p-9">
              <h3 className="font-display text-subtitulo">{bundle.name}</h3>
              <p className="mt-1.5 text-white/80">{bundle.tagline}</p>
              <p className="mt-6 font-display text-6xl leading-none text-panetone sm:text-7xl">
                {formatBRL(bundle.priceCents)}
              </p>
              <p className="mt-3 font-medium">
                Você economiza {formatBRL(bundleSavingsCents)} em relação a três
                vídeos avulsos.
              </p>
              <div className="mt-6 mb-8 text-white/90">
                <Features product={bundle} night />
              </div>
              <button
                type="button"
                onClick={() => choose(bundle)}
                className={button("primary", "lg", "mt-auto")}
              >
                Começar com três vídeos
              </button>
            </div>
            <div className="order-first grid h-56 grid-cols-3 gap-[3px] md:order-none md:h-auto">
              {scenes.map((scene) => (
                <div key={scene.id} className="relative">
                  <Image
                    src={scene.media.poster}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 140px, 33vw"
                    className="object-cover object-[50%_60%]"
                  />
                </div>
              ))}
            </div>
          </article>
          <article className="flex flex-col rounded-2xl border-2 border-tinta/15 p-7 sm:p-9">
            <h3 className="font-display text-subtitulo">{single.name}</h3>
            <p className="mt-1.5 text-tinta-suave">{single.tagline}</p>
            <p className="mt-6 font-display text-5xl leading-none">
              {formatBRL(single.priceCents)}
            </p>
            <div className="mt-6 mb-8">
              <Features product={single} />
            </div>
            <button
              type="button"
              onClick={() => choose(single)}
              className={button("outline", "lg", "mt-auto")}
            >
              Começar com um vídeo
            </button>
          </article>
        </div>
        <p className="mt-6 max-w-2xl text-tinta-suave">
          Pagamento único, sem assinatura. Nesta versão de demonstração nenhum
          valor é cobrado.
        </p>
      </div>
    </section>
  );
}
