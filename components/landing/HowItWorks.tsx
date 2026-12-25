import { Play } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/cn";

const steps = [
  {
    title: "Fotografe a sala",
    text: "Vazia e com luz boa. Qualquer celular serve.",
    image: "/images/sala-dia.jpg",
    alt: "Foto da sala de dia, sem ninguém.",
  },
  {
    title: "Veja a prévia",
    text: "Uma imagem do Noel na sua sala, com marca d'água. É grátis.",
    image: "/images/cena-flagra.jpg",
    alt: "Prévia com marca d'água: o Papai Noel na mesma sala, à noite.",
  },
  {
    title: "Receba o vídeo",
    text: "Gostou? Escolha o pacote. O vídeo fica na página do pedido, pronto para baixar.",
    image: "/images/cena-entrega.jpg",
    alt: "Vídeo pronto: o Papai Noel tirando presentes do saco.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="secao bg-manha">
      <div className="conteudo">
        <h2 className="max-w-2xl font-display text-titulo">
          Três passos, e nenhum deles é difícil
        </h2>
        <ol className="mt-10 grid gap-x-8 gap-y-10 md:mt-14 md:grid-cols-3 lg:gap-x-12">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={cn(
                "grid grid-cols-[42%_1fr] items-center gap-5 md:block",
                index === 1 && "md:mt-14",
                index === 2 && "md:mt-28",
              )}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-aurora">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 42vw"
                  className="object-cover object-[50%_70%]"
                />
                {index === 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 grid -rotate-28 place-items-center text-3xl font-bold text-white/45 lg:text-5xl"
                  >
                    PRÉVIA
                  </span>
                ) : null}
                {index === 2 ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 m-auto grid size-14 place-items-center rounded-full bg-panetone text-tinta md:size-18"
                  >
                    <Play className="size-6 translate-x-0.5 md:size-8" fill="currentColor" />
                  </span>
                ) : null}
              </div>
              <div className="md:mt-6 md:flex md:items-start md:gap-4">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-none text-gorro md:text-6xl"
                >
                  {index + 1}
                </span>
                <div className="mt-2 md:mt-1">
                  <h3 className="font-display text-subtitulo">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-tinta-suave">
                    {step.text}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
