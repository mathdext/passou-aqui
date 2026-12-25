"use client";

import { button } from "@/components/ui/button";
import { simulateStatus } from "@/services/order-flow";
import type { GenerationStatus, Order } from "@/types";

const states: Array<{ status: GenerationStatus; label: string }> = [
  { status: "queued", label: "Recomeçar da fila" },
  { status: "ready", label: "Pular para pronto" },
  { status: "failed", label: "Simular falha" },
];

/** Painel exclusivo da demonstração. Remova ao integrar a geração real. */
export function DemoControls({
  order,
  generationId,
  onChange,
}: {
  order: Order;
  /** Cena aberta: a falha é aplicada só a ela. */
  generationId: string;
  onChange: (order: Order) => void;
}) {
  return (
    <section
      aria-labelledby="controles-demo"
      className="rounded-xl border-2 border-dashed border-tinta/30 p-5"
    >
      <h2 id="controles-demo" className="text-lg font-bold">
        Controles da demonstração
      </h2>
      <p className="mt-1 leading-relaxed text-tinta-suave">
        Nada está sendo gerado de verdade. Use os botões para ver cada estado da
        página.
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {states.map(({ status, label }) => (
          <button
            key={status}
            type="button"
            onClick={async () =>
              onChange(
                await simulateStatus(
                  order,
                  status,
                  status === "failed" ? generationId : undefined,
                ),
              )
            }
            className={button("outline", "md")}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
