"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { CameraFeed } from "@/components/ui/CameraFeed";
import { environments, type Environment } from "@/data/environments";
import { cn } from "@/lib/cn";

type Mode = "day" | "night";

const modes = [
  { id: "day", label: "Foto enviada", icon: Sun },
  { id: "night", label: "Câmera à noite", icon: Moon },
] as const;

function Room({
  room,
  mode,
  camera,
}: {
  room: Environment;
  mode: Mode;
  camera: string;
}) {
  const sizes =
    room.aspect === "landscape"
      ? "(min-width: 768px) 60vw, 100vw"
      : "(min-width: 768px) 30vw, 100vw";
  return (
    <figure>
      <div
        className={cn(
          "relative overflow-hidden rounded-md bg-noite-funda",
          room.aspect === "landscape"
            ? "aspect-[8/5]"
            : "mx-auto aspect-[9/14] w-[68%] md:w-full",
        )}
      >
        <Image
          src={room.day.src}
          alt={mode === "day" ? room.day.alt : ""}
          fill
          sizes={sizes}
          quality={85}
          className="object-cover"
        />
        <div
          aria-hidden={mode === "day"}
          inert={mode === "day"}
          className={cn(
            "absolute inset-0 transition-opacity duration-500",
            mode === "night" ? "opacity-100" : "opacity-0",
          )}
        >
          <CameraFeed
            video={room.night.video}
            poster={room.night.src}
            alt={room.night.alt}
            camera={camera}
            startTime={room.night.startTime}
            sizes={sizes}
            active={mode === "night"}
          />
        </div>
      </div>
      <figcaption className="mt-4">
        <h3 className="font-display text-subtitulo">{room.title}</h3>
        <p className="mt-1.5 leading-relaxed text-tinta-suave">
          {room.description}
        </p>
      </figcaption>
    </figure>
  );
}

export function Compatibility() {
  const [mode, setMode] = useState<Mode>("night");
  const [wide, tall] = environments;

  return (
    <section id="ambientes" className="secao bg-aurora">
      <div className="conteudo">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-titulo">
              Funciona na sala que você tem
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-tinta-suave">
              Grande ou pequena, com ou sem árvore, foto em pé ou deitada.
              Alterne entre a foto enviada e a câmera à noite.
            </p>
          </div>
          <div
            role="group"
            aria-label="Versão das imagens"
            className="grid shrink-0 grid-cols-2 rounded-full bg-white p-1.5"
          >
            {modes.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => setMode(id)}
                className={cn(
                  "relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-[0.95rem] font-semibold whitespace-nowrap transition-colors sm:px-5",
                  mode === id ? "text-white" : "text-tinta hover:text-anil",
                )}
              >
                {mode === id ? (
                  <motion.span
                    layoutId="modo-ambiente"
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full bg-noite"
                  />
                ) : null}
                <Icon className="relative size-4.5" aria-hidden="true" />
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-[2.05fr_1fr] md:gap-8 lg:gap-12">
          <Room room={wide} mode={mode} camera="CAM 02" />
          <Room room={tall} mode={mode} camera="CAM 03" />
        </div>
      </div>
    </section>
  );
}
