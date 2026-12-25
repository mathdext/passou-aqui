"use client";

import { animate } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { getImageProps } from "next/image";
import { useEffect, useState } from "react";
import { CameraFeed } from "@/components/ui/CameraFeed";
import { getScene } from "@/data/scenes";
import { useMediaQuery } from "@/lib/use-media-query";

const REST = 34;
const DAY_ALT =
  "Sala de estar fotografada de dia, com árvore de Natal, sofá azul e mesa de centro.";

const portrait = {
  day: "/images/sala-dia.jpg",
  poster: getScene("entrega").media.poster,
  video: getScene("entrega").media.video,
};
const landscape = {
  day: "/images/sala-dia-larga.jpg",
  poster: "/images/sala-noite-larga.jpg",
  video: "/videos/entrega-larga.mp4",
};

/** Mesma sala, mesmo ângulo: a foto de dia e a câmera de madrugada. */
export function CompareStage() {
  const wide = useMediaQuery("(min-width: 1024px)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [position, setPosition] = useState(REST);
  const night = wide ? landscape : portrait;

  // Uma única passada de abertura, para mostrar que a divisória se move.
  useEffect(() => {
    if (reduceMotion !== false) return;
    const controls = animate(88, REST, {
      duration: 1.7,
      delay: 0.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setPosition,
    });
    return () => controls.stop();
  }, [reduceMotion]);

  const common = { alt: DAY_ALT, sizes: "(min-width: 1024px) 62vw, 100vw" };
  const wideDay = getImageProps({
    ...common,
    src: landscape.day,
    width: 1440,
    height: 900,
    quality: 85,
  }).props;
  const { alt, ...tallDay } = getImageProps({
    ...common,
    src: portrait.day,
    width: 1080,
    height: 1920,
    quality: 85,
  }).props;

  return (
    <figure>
      <div className="relative aspect-square touch-pan-y overflow-hidden bg-noite-funda select-none sm:aspect-[5/4] lg:aspect-[16/11] lg:rounded-l-md">
        <picture>
          <source media="(min-width: 640px)" srcSet={wideDay.srcSet} />
          <img
            {...tallDay}
            alt={alt}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[50%_72%] sm:object-center"
          />
        </picture>
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <CameraFeed
            key={wide ? "larga" : "alta"}
            video={wide === null ? undefined : night.video}
            poster={night.poster}
            alt="A mesma sala de madrugada, com o Papai Noel ajoelhado deixando presentes perto da árvore."
            camera="CAM 01"
            startTime="03:07:41"
            sizes="(min-width: 1024px) 62vw, 100vw"
            overlayAlign="end"
            eager
          />
        </div>
        <span
          className="pointer-events-none absolute bottom-4 left-4 rounded-sm bg-white px-3 py-1.5 text-sm font-semibold text-tinta transition-opacity"
          style={{ opacity: position > 26 ? 1 : 0 }}
        >
          Sua foto
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(position)}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Comparar a foto de dia com a câmera de madrugada"
          aria-valuetext={`${Math.round(position)}% foto de dia`}
          className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <div
          className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-panetone peer-focus-visible:w-1.5"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-panetone text-tinta">
            <MoveHorizontal className="size-6" aria-hidden="true" />
          </span>
        </div>
      </div>
      <figcaption className="mt-3 px-5 text-sm text-white/70 sm:px-[4vw] lg:px-0">
        Arraste para comparar. Cena de exemplo, criada em computação gráfica.
      </figcaption>
    </figure>
  );
}
