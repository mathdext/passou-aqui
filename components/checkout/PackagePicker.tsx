"use client";

import type { UseFormRegisterReturn } from "react-hook-form";
import { bundleSavingsCents, productList } from "@/data/products";
import { cn } from "@/lib/cn";
import { formatBRL } from "@/lib/format";
import type { ProductId } from "@/types";

interface Props {
  value: ProductId;
  field: UseFormRegisterReturn;
}

export function PackagePicker({ value, field }: Props) {
  return (
    <fieldset>
      <legend className="font-display text-subtitulo">Quantos vídeos?</legend>
      <div className="mt-4 grid gap-3">
        {productList.map((product) => {
          const selected = product.id === value;
          return (
            <label
              key={product.id}
              className={cn(
                "flex cursor-pointer items-start gap-4 rounded-xl border-2 bg-white p-5 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-anil",
                selected ? "border-noite" : "border-tinta/15 hover:border-tinta/40",
              )}
            >
              <input
                type="radio"
                value={product.id}
                className="mt-1.5 size-5 shrink-0 accent-noite outline-none"
                {...field}
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-lg font-bold">{product.name}</span>
                  <span className="font-display text-2xl whitespace-nowrap">
                    {formatBRL(product.priceCents)}
                  </span>
                </span>
                <span className="block leading-snug text-tinta-suave">
                  {product.tagline}
                </span>
                {product.id === "bundle" ? (
                  <span className="mt-2 inline-block rounded-sm bg-panetone px-2 py-0.5 text-sm font-semibold">
                    Economia de {formatBRL(bundleSavingsCents)}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
