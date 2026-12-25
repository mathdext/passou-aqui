"use client";

import Link from "next/link";
import { useState } from "react";
import { button } from "@/components/ui/button";
import { products } from "@/data/products";
import { getScene } from "@/data/scenes";
import { cn } from "@/lib/cn";
import { formatBRL } from "@/lib/format";
import { DemoControls } from "./DemoControls";
import { statusCopy } from "./status";
import { Timeline } from "./Timeline";
import { useOrder } from "./use-order";
import { VideoPanel } from "./VideoPanel";

export function OrderTracker({ id }: { id: string }) {
  const { phase, order, setOrder } = useOrder(id);
  const [selected, setSelected] = useState(0);

  if (phase === "loading") {
    return (
      <div className="conteudo py-20">
        <p role="status" className="text-tinta-suave">
          Procurando o pedido {id}
        </p>
      </div>
    );
  }
  if (phase === "missing") return <OrderNotFound id={id} />;

  const copy = statusCopy[order.status];
  const generation = order.generations[selected] ?? order.generations[0];

  return (
    <div className="conteudo py-10 md:py-14">
      <div role="status">
        <h1 className="font-display text-titulo">{copy.headline}</h1>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-tinta-suave">
          {copy.detail}
        </p>
      </div>
      <div className="mt-9 grid gap-12 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          {order.generations.length > 1 ? (
            <div
              role="group"
              aria-label="Cenas do pedido"
              className="mb-6 flex gap-6 overflow-x-auto border-b border-tinta/20 sem-barra"
            >
              {order.generations.map((item, index) => (
                <button
                  key={item.sceneId}
                  type="button"
                  aria-pressed={index === selected}
                  onClick={() => setSelected(index)}
                  className={cn(
                    "-mb-px border-b-4 pt-2 pb-3 text-left whitespace-nowrap",
                    index === selected
                      ? "border-panetone"
                      : "border-transparent text-tinta-suave hover:text-tinta",
                  )}
                >
                  <span className="block font-semibold">
                    {getScene(item.sceneId).title}
                  </span>
                  <span
                    className={cn(
                      "block text-sm",
                      item.status === "failed" && "font-semibold text-gorro",
                    )}
                  >
                    {statusCopy[item.status].label}
                  </span>
                </button>
              ))}
            </div>
          ) : null}
          {generation ? (
            <VideoPanel
              key={generation.id}
              order={order}
              generation={generation}
              onChange={setOrder}
            />
          ) : null}
        </div>
        <div className="space-y-10">
          <section aria-labelledby="andamento">
            <h2 id="andamento" className="mb-5 font-display text-subtitulo">
              Andamento
            </h2>
            <Timeline order={order} />
          </section>
          <section aria-labelledby="dados">
            <h2 id="dados" className="font-display text-subtitulo">
              Dados do pedido
            </h2>
            <dl className="mt-4 divide-y divide-tinta/15 border-y border-tinta/15">
              {[
                ["Pedido", order.id],
                ["E-mail", order.email],
                ["Pacote", products[order.productId].name],
                ["Valor", `${formatBRL(order.amountCents)} (não cobrado)`],
                ["Situação", copy.label],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 py-3">
                  <dt className="text-tinta-suave">{label}</dt>
                  <dd className="text-right font-semibold break-all">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
      {order.isDemo && generation ? (
        <div className="mt-12">
          <DemoControls
            order={order}
            generationId={generation.id}
            onChange={setOrder}
          />
        </div>
      ) : null}
    </div>
  );
}

function OrderNotFound({ id }: { id: string }) {
  return (
    <div className="conteudo py-16 md:py-24">
      <h1 className="font-display text-titulo">Pedido não encontrado</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-tinta-suave">
        Não há pedido <strong className="text-tinta">{id}</strong> neste
        navegador. Nesta demonstração, os pedidos ficam guardados só no aparelho
        em que foram feitos.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/pedido/exemplo" className={button("primary", "lg")}>
          Ver um pedido de exemplo
        </Link>
        <Link href="/criar" className={button("outline", "lg")}>
          Fazer um pedido
        </Link>
      </div>
    </div>
  );
}
