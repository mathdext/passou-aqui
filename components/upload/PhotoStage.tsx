"use client";

import { motion } from "framer-motion";
import { CameraOverlay } from "@/components/ui/CameraOverlay";
import { getScene } from "@/data/scenes";
import type { PreviewProgress, PreviewResult, Upload } from "@/types";

interface Props {
  photo: Upload;
  preview: PreviewResult | null;
  progress: PreviewProgress | null;
}

/** A foto anoitece à medida que a prévia avança. */
export function PhotoStage({ photo, preview, progress }: Props) {
  const value = progress?.value ?? 0;
  return (
    <div
      className="relative mx-auto overflow-hidden rounded-md bg-noite-funda"
      style={{
        aspectRatio: `${photo.width} / ${photo.height}`,
        maxWidth: `min(100%, calc(74vh * ${photo.width / photo.height}))`,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- data URL local, não passa pelo otimizador */}
      <img
        src={photo.url}
        alt={preview ? "" : `Foto selecionada: ${photo.fileName}`}
        className="absolute inset-0 size-full object-cover transition-[filter] duration-1000 ease-out"
        style={{
          filter: progress
            ? `brightness(${1 - value * 0.66}) saturate(${1 - value * 0.4}) hue-rotate(${value * -8}deg)`
            : undefined,
        }}
      />
      {preview ? (
        <motion.img
          key={preview.createdAt}
          src={preview.imageUrl}
          alt={`Prévia com marca d'água da cena ${getScene(preview.sceneId).title}: o Papai Noel na sua sala, à noite.`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}
      {progress || preview ? (
        <CameraOverlay
          camera="PRÉVIA"
          time={getScene(preview?.sceneId ?? "entrega").startTime}
          recording={Boolean(progress)}
        />
      ) : null}
      {progress ? (
        <div className="absolute inset-x-0 bottom-0 bg-noite-funda px-5 py-4 text-white">
          <p role="status" className="font-semibold">
            {progress.label}
          </p>
          <div
            role="progressbar"
            aria-label="Andamento da prévia"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(value * 100)}
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/25"
          >
            <motion.div
              className="h-full origin-left bg-panetone"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: value }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
