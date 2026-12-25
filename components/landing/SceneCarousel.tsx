"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { button } from "@/components/ui/button";
import { CameraFeed } from "@/components/ui/CameraFeed";
import { scenes } from "@/data/scenes";
import { cn } from "@/lib/cn";
import { updateDraft } from "@/lib/draft-store";

export function SceneCarousel() {
  const router = useRouter();
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  // A cena atual é a que está encaixada no início da faixa.
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const base = (element.children[0] as HTMLElement).offsetLeft;
        const distances = Array.from(element.children, (child) =>
          Math.abs((child as HTMLElement).offsetLeft - base - element.scrollLeft),
        );
        setCurrent(distances.indexOf(Math.min(...distances)));
      });
    };
    element.addEventListener("scroll", measure, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("scroll", measure);
    };
  }, []);

  function goTo(index: number) {
    const element = track.current;
    const target = element?.children[index] as HTMLElement | undefined;
    const first = element?.children[0] as HTMLElement | undefined;
    if (!element || !target || !first) return;
    element.scrollTo({
      left: target.offsetLeft - first.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  function choose() {
    updateDraft({ sceneId: scenes[current].id });
    router.push("/criar");
  }

  return (
    <section
      id="cenas"
      className="secao sobre-noite overflow-hidden bg-noite text-white"
      aria-roledescription="carrossel"
      aria-label="Cenas disponíveis"
    >
      <div className="grade-sangrada gap-y-8">
        <div className="faixa-esquerda lg:self-center">
          <h2 className="font-display text-titulo">
            O que a câmera pode flagrar
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-white/80">
            São três cenas, todas na sua sala e vistas do mesmo canto.
          </p>
          <ul className="mt-8 hidden border-t border-white/20 lg:block">
            {scenes.map((scene, index) => {
              const selected = index === current;
              return (
                <li key={scene.id} className="border-b border-white/20">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => goTo(index)}
                    className={cn(
                      "grid w-full grid-cols-[6.5rem_1fr] items-baseline gap-4 py-5 text-left transition-opacity",
                      selected ? "opacity-100" : "opacity-70 hover:opacity-90",
                    )}
                  >
                    <span className="font-camera text-2xl text-panetone">
                      {scene.startTime.slice(0, 5)}
                    </span>
                    <span>
                      <span className="font-display text-subtitulo">
                        {scene.title}
                      </span>
                      <span className="mt-1.5 block leading-relaxed text-white/80">
                        {scene.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 hidden lg:block">
            <button
              type="button"
              onClick={choose}
              className={button("primary", "lg")}
            >
              Quero esta cena
            </button>
          </div>
        </div>
        <div>
          <ul
            ref={track}
            className="sem-barra relative flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-1 sm:scroll-pl-[4vw] sm:px-[4vw] lg:scroll-pl-0 lg:gap-6 lg:px-0"
          >
            {scenes.map((scene, index) => (
              <li
                key={scene.id}
                className={cn(
                  "w-[78vw] max-w-[23rem] shrink-0 snap-start transition-opacity duration-300 lg:w-[23rem]",
                  index !== current && "lg:opacity-45",
                )}
              >
                <div className="relative aspect-[9/15] overflow-hidden rounded-md">
                  <CameraFeed
                    video={scene.media.video}
                    poster={scene.media.poster}
                    alt={scene.media.posterAlt}
                    camera="CAM 01"
                    startTime={scene.startTime}
                    sizes="(min-width: 1024px) 368px, 78vw"
                    active={index === current}
                  />
                </div>
                <h3 className="mt-5 font-display text-subtitulo lg:sr-only">
                  {scene.title}
                </h3>
                <p className="mt-2 leading-relaxed text-white/80 lg:sr-only">
                  {scene.description}
                </p>
              </li>
            ))}
            {/* Espaço para a última cena também encaixar no início. */}
            <li aria-hidden="true" className="w-[12vw] shrink-0 lg:w-[calc(58vw-26rem)]" />
          </ul>
          <div className="mt-6 flex items-center justify-between gap-4 px-5 sm:px-[4vw] lg:px-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={current === 0}
                onClick={() => goTo(current - 1)}
                className={button("outlineNight", "md", "size-12 !px-0")}
              >
                <ChevronLeft className="size-6" aria-hidden="true" />
                <span className="sr-only">Cena anterior</span>
              </button>
              <button
                type="button"
                disabled={current === scenes.length - 1}
                onClick={() => goTo(current + 1)}
                className={button("outlineNight", "md", "size-12 !px-0")}
              >
                <ChevronRight className="size-6" aria-hidden="true" />
                <span className="sr-only">Próxima cena</span>
              </button>
              <span className="ml-2 text-white/70 tabular-nums" aria-live="polite">
                {current + 1} de {scenes.length}
              </span>
            </div>
            <button
              type="button"
              onClick={choose}
              className={button("primary", "md", "lg:hidden")}
            >
              Quero esta cena
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
