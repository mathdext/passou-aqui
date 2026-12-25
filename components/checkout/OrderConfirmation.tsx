"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BootPrint } from "@/components/layout/Logo";
import { button } from "@/components/ui/button";
import { products } from "@/data/products";
import { formatBRL } from "@/lib/format";
import type { Order } from "@/types";

export function OrderConfirmation({ order }: { order: Order }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="conteudo py-12 md:py-20">
      <div className="mx-auto max-w-2xl">
        <div className="flex gap-9 pl-5 text-panetone" aria-hidden="true">
          {[0, 1, 2, 3].map((step) => (
            <motion.span
              key={step}
              initial={{ opacity: 0, scale: 1.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + step * 0.2, duration: 0.18 }}
              className={step % 2 ? "translate-y-7" : ""}
            >
              <BootPrint className="h-14 rotate-75" />
            </motion.span>
          ))}
        </div>
        <h1
          ref={heading}
          tabIndex={-1}
          className="mt-12 font-display text-titulo outline-none"
        >
          Pedido de demonstração registrado
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-tinta-suave">
          Nenhum pagamento foi feito e nenhum e-mail foi enviado. A próxima
          página mostra como o comprador acompanha os vídeos.
        </p>
        <dl className="mt-8 divide-y divide-tinta/15 border-y-2 border-tinta">
          {[
            ["Número do pedido", order.id],
            ["E-mail informado", order.email],
            ["Pacote", products[order.productId].name],
            ["Valor do pacote", `${formatBRL(order.amountCents)} (não cobrado)`],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4">
              <dt className="text-tinta-suave">{label}</dt>
              <dd className="font-semibold break-all">{value}</dd>
            </div>
          ))}
        </dl>
        <Link
          href={`/pedido/${order.id}`}
          className={button("primary", "lg", "mt-8 w-full sm:w-auto")}
        >
          Acompanhar o pedido
        </Link>
      </div>
    </div>
  );
}
