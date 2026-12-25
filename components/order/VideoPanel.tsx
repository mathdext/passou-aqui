"use client";

import { Download, LoaderCircle, RefreshCw, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { button } from "@/components/ui/button";
import { CameraOverlay } from "@/components/ui/CameraOverlay";
import { getScene } from "@/data/scenes";
import { retryGeneration } from "@/services/order-flow";
import type { Generation, Order } from "@/types";
import { statusCopy } from "./status";

interface Props {
  order: Order;
  generation: Generation;
  onChange: (order: Order) => void;
}

/** Área do vídeo: espera, player ou falha, conforme o estado da geração. */
export function VideoPanel({ order, generation, onChange }: Props) {
  const scene = getScene(generation.sceneId);
  const [error, setError] = useState<string | null>(null);
  const attemptsLeft = generation.maxAttempts - generation.attempt;
  const ready = generation.status === "ready" && generation.videoUrl;

  async function retry() {
    setError(null);
    try {
      onChange(await retryGeneration(order, generation.id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Tente de novo.");
    }
  }

  return (
    <div className="grid gap-6 sm:grid-cols-[minmax(0,21rem)_1fr] sm:gap-8">
      <div className="relative aspect-[9/16] overflow-hidden rounded-md bg-noite-funda text-white">
        {ready ? (
          <video
            key={generation.id}
            src={generation.videoUrl ?? undefined}
            poster={scene.media.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={`Vídeo de exemplo da cena ${scene.title}`}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- data URL local */}
            <img
              src={order.photo.thumbnailUrl}
              alt=""
              className="absolute inset-0 size-full scale-105 object-cover opacity-45 blur-[3px]"
            />
            <CameraOverlay
              camera="CAM 01"
              time={scene.startTime}
              recording={generation.status === "generating"}
            />
            <div className="absolute inset-0 grid place-items-center p-8 text-center">
              {generation.status === "failed" ? (
                <div>
                  <TriangleAlert className="mx-auto size-10 text-panetone" aria-hidden="true" />
                  <p className="mt-3 text-lg font-semibold">Sem imagem</p>
                </div>
              ) : (
                <div>
                  <LoaderCircle className="mx-auto size-10 animate-spin text-panetone" aria-hidden="true" />
                  <p className="mt-3 text-lg font-semibold">
                    {statusCopy[generation.status].label}
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      <div className="self-center">
        <h3 className="font-display text-subtitulo">{scene.title}</h3>
        <p className="mt-2 leading-relaxed text-tinta-suave">{scene.description}</p>
        {ready ? (
          <>
            <a
              href={generation.videoUrl ?? undefined}
              download={`passou-aqui-${generation.sceneId}-exemplo.mp4`}
              className={button("primary", "lg", "mt-6 w-full sm:w-auto")}
            >
              <Download className="size-5" aria-hidden="true" />
              Baixar vídeo de exemplo
            </a>
            <p className="mt-5 leading-relaxed text-tinta-suave">
              Este vídeo é uma amostra do projeto, igual para todos os pedidos.
              Na versão final, entra aqui o vídeo feito com a sua sala.
            </p>
            {attemptsLeft > 0 ? (
              <button
                type="button"
                onClick={retry}
                className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-2 underline-offset-4 hover:decoration-panetone"
              >
                <RefreshCw className="size-4.5" aria-hidden="true" />
                Não gostou? Gerar de novo, sem custo
              </button>
            ) : (
              <p className="mt-3 text-tinta-suave">
                A nova tentativa grátis deste vídeo já foi usada.
              </p>
            )}
          </>
        ) : null}
        {generation.status === "failed" ? (
          <div className="mt-5">
            <p role="alert" className="font-semibold text-gorro">
              {generation.errorMessage}
            </p>
            {attemptsLeft > 0 ? (
              <>
                <p className="mt-1.5 leading-relaxed text-tinta-suave">
                  Você tem {attemptsLeft} nova tentativa grátis para esta cena.
                </p>
                <button
                  type="button"
                  onClick={retry}
                  className={button("primary", "lg", "mt-5 w-full sm:w-auto")}
                >
                  <RefreshCw className="size-5" aria-hidden="true" />
                  Tentar de novo
                </button>
              </>
            ) : (
              <p className="mt-1.5 leading-relaxed text-tinta-suave">
                As tentativas desta cena acabaram. Na versão final, o valor é
                devolvido automaticamente.
              </p>
            )}
          </div>
        ) : null}
        {error ? (
          <p role="alert" className="mt-4 font-medium text-gorro">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
