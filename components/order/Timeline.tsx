"use client";

import { Check, LoaderCircle, X } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { formatDateTime } from "@/lib/format";
import type { Order, OrderStatus } from "@/types";

type StepState = "done" | "current" | "failed" | "next";

const ORDER: OrderStatus[] = ["queued", "generating", "finishing", "ready"];

export function Timeline({ order }: { order: Order }) {
  const failed = order.status === "failed";
  const position = failed ? 1 : ORDER.indexOf(order.status);
  const plural = order.generations.length > 1;

  const steps = [
    {
      title: "Pedido registrado",
      text: formatDateTime(order.createdAt),
    },
    {
      title: plural ? "Gerando os vídeos" : "Gerando o vídeo",
      text: failed
        ? "A geração parou antes do fim."
        : "O Noel entra na sua foto, cena por cena.",
    },
    {
      title: "Finalizando",
      text: "Conferência e preparo do arquivo.",
    },
    {
      title: plural ? "Vídeos prontos" : "Vídeo pronto",
      text: "Para assistir aqui e baixar.",
    },
  ];

  const stateOf = (index: number): StepState => {
    if (index === 0) return "done";
    if (failed) return index === 1 ? "failed" : "next";
    if (order.status === "ready") return "done";
    if (index < Math.max(position, 1)) return "done";
    if (index === Math.max(position, 1)) return position === 0 ? "next" : "current";
    return "next";
  };

  return (
    <ol>
      {steps.map((step, index) => {
        const state = stateOf(index);
        const last = index === steps.length - 1;
        return (
          <li
            key={step.title}
            aria-current={state === "current" ? "step" : undefined}
            className="relative flex gap-4 pb-7 last:pb-0"
          >
            {!last ? (
              <span
                aria-hidden="true"
                className="absolute top-8 bottom-0 left-[15px] w-0.5 bg-tinta/15"
              >
                <motion.span
                  className="block h-full w-full origin-top bg-noite"
                  initial={false}
                  animate={{ scaleY: stateOf(index + 1) === "next" ? 0 : 1 }}
                  transition={{ duration: 0.5 }}
                />
              </span>
            ) : null}
            <span
              aria-hidden="true"
              className={cn(
                "relative grid size-8 shrink-0 place-items-center rounded-full",
                state === "done" && "bg-noite text-panetone",
                state === "current" && "bg-panetone text-tinta",
                state === "failed" && "bg-gorro text-white",
                state === "next" && "border-2 border-tinta/20 bg-manha",
              )}
            >
              {state === "done" ? <Check className="size-4.5" strokeWidth={3} /> : null}
              {state === "current" ? (
                <LoaderCircle className="size-4.5 animate-spin" strokeWidth={3} />
              ) : null}
              {state === "failed" ? <X className="size-4.5" strokeWidth={3} /> : null}
            </span>
            <div className={cn("pt-0.5", state === "next" && "text-tinta-suave")}>
              <p className="font-semibold">
                {step.title}
                <span className="sr-only">
                  {state === "done" && ", concluído"}
                  {state === "current" && ", em andamento"}
                  {state === "failed" && ", com falha"}
                  {state === "next" && ", ainda não começou"}
                </span>
              </p>
              <p className="mt-0.5 leading-snug text-tinta-suave">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
