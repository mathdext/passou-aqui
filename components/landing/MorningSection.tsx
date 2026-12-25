import { Download, MessageCircle, Tv } from "lucide-react";
import Image from "next/image";

const benefits = [
  {
    icon: Tv,
    title: "Mostre na TV ou no celular",
    text: "É um arquivo de vídeo comum. Abre em qualquer aparelho.",
  },
  {
    icon: MessageCircle,
    title: "Mande para os avós",
    text: "Leve o bastante para o grupo da família.",
  },
  {
    icon: Download,
    title: "Guarde para o ano que vem",
    text: "Baixe o vídeo e ele é seu, sem assinatura.",
  },
];

export function MorningSection() {
  return (
    <section className="bg-panetone">
      <div className="grid items-center lg:grid-cols-2">
        <div className="relative aspect-[4/3] self-stretch lg:aspect-auto lg:min-h-[42rem]">
          <Image
            src="/images/manha.jpg"
            alt="Presentes embrulhados debaixo da árvore de Natal, com a luz da manhã entrando na sala."
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            quality={85}
            className="object-cover"
          />
        </div>
        <div className="px-5 py-14 sm:px-[4vw] lg:py-20 lg:pr-10 lg:pl-16">
          <h2 className="font-display text-titulo">
            A melhor cena acontece às sete da manhã
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">
            As crianças acham os presentes. Você diz que a câmera da sala gravou
            alguma coisa estranha e aperta o play. Aí é só olhar para a cara
            delas.
          </p>
          <ul className="mt-9 space-y-6">
            {benefits.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <Icon className="mt-0.5 size-7 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-0.5 leading-relaxed">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
