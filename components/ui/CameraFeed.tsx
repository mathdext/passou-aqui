"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { addSeconds } from "@/lib/format";
import { useMediaQuery } from "@/lib/use-media-query";
import { CameraOverlay } from "./CameraOverlay";

interface Props {
  video?: string;
  poster: string;
  alt: string;
  camera: string;
  startTime: string;
  sizes: string;
  /** Quando false, o vídeo fica parado mesmo se estiver na tela. */
  active?: boolean;
  overlayAlign?: "spread" | "end";
  eager?: boolean;
}

/**
 * Imagem de câmera em loop: só carrega e toca quando aparece na tela, respeita
 * movimento reduzido e sempre oferece um botão de pausa.
 */
export function CameraFeed({
  video,
  poster,
  alt,
  camera,
  startTime,
  sizes,
  active = true,
  overlayAlign,
  eager = false,
}: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const wantsPlay =
    Boolean(video) &&
    active &&
    visible &&
    (choice ? choice === "play" : reduceMotion === false);

  useEffect(() => {
    const element = frame.current;
    if (!element || !video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [video]);

  useEffect(() => {
    const element = player.current;
    if (!element) return;
    if (wantsPlay) {
      // O navegador pode recusar (modo de economia): fica a imagem parada.
      element.play().catch(() => setPlaying(false));
    } else {
      element.pause();
    }
  }, [wantsPlay, seen, video]);

  return (
    <div ref={frame} className="absolute inset-0 overflow-hidden bg-noite-funda">
      <Image
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        quality={85}
        loading={eager ? "eager" : "lazy"}
        className="object-cover"
      />
      {video && seen ? (
        <video
          ref={player}
          key={video}
          src={video}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(event) => setSeconds(event.currentTarget.currentTime)}
          className="absolute inset-0 size-full object-cover transition-opacity duration-300"
          style={{ opacity: playing || seconds > 0 ? 1 : 0 }}
        />
      ) : null}
      <CameraOverlay
        camera={camera}
        time={addSeconds(startTime, seconds)}
        recording={!video || playing}
        align={overlayAlign}
      />
      {video ? (
        <button
          type="button"
          onClick={() => setChoice(playing ? "pause" : "play")}
          className="absolute right-3 bottom-3 z-20 grid size-11 place-items-center rounded-full bg-noite-funda/75 text-white hover:bg-noite-funda"
        >
          <span className="sr-only">
            {playing ? "Pausar vídeo" : "Tocar vídeo"}
          </span>
          {playing ? (
            <Pause className="size-5" fill="currentColor" aria-hidden="true" />
          ) : (
            <Play className="size-5" fill="currentColor" aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  );
}
