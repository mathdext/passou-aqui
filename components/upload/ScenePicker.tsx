"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { scenes } from "@/data/scenes";
import { cn } from "@/lib/cn";
import type { SceneId } from "@/types";

interface Props {
  legend: string;
  value: SceneId;
  onChange: (id: SceneId) => void;
  disabled?: boolean;
  name: string;
}

export function ScenePicker({ legend, value, onChange, disabled, name }: Props) {
  return (
    <fieldset disabled={disabled} className="disabled:opacity-60">
      <legend className="font-display text-subtitulo">{legend}</legend>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {scenes.map((scene) => {
          const selected = scene.id === value;
          return (
            <label key={scene.id} className="group cursor-pointer">
              <input
                type="radio"
                name={name}
                value={scene.id}
                checked={selected}
                onChange={() => onChange(scene.id)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "relative block aspect-[4/5] overflow-hidden rounded-md ring-offset-3 ring-offset-manha peer-focus-visible:outline-3 peer-focus-visible:outline-offset-6 peer-focus-visible:outline-anil",
                  selected ? "ring-3 ring-noite" : "opacity-75 group-hover:opacity-100",
                )}
              >
                <Image
                  src={scene.media.poster}
                  alt=""
                  fill
                  sizes="160px"
                  className="object-cover object-[50%_60%]"
                />
                {selected ? (
                  <span className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-panetone text-tinta">
                    <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                ) : null}
              </span>
              <span
                className={cn(
                  "mt-2.5 block leading-tight",
                  selected ? "font-semibold" : "text-tinta-suave",
                )}
              >
                {scene.title}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
