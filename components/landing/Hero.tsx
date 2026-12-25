import { Check } from "lucide-react";
import Link from "next/link";
import { PhotoPickerButton } from "@/components/upload/PhotoPickerButton";
import { CompareStage } from "./CompareStage";

const assurances = [
  "Prévia grátis, antes de qualquer compra",
  "Sem cadastro e sem aplicativo",
];

export function Hero() {
  return (
    <section id="inicio" className="sobre-noite overflow-hidden bg-noite text-white">
      <div className="grade-sangrada gap-y-7 pt-8 pb-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:pt-12 lg:pb-16">
        <div className="faixa-esquerda lg:row-start-2">
          <h1 className="font-display text-display">
            <span className="block">De dia, a sua sala.</span>
            <span className="block">De madrugada, o Papai Noel.</span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-white/85 lg:mt-6">
            Mande uma foto da sala e receba um vídeo de 8 segundos, com jeito de
            câmera de segurança, dele deixando os presentes aí.
          </p>
          <PhotoPickerButton wrapperClassName="mt-6 lg:mt-8" />
        </div>
        <div className="lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:self-center">
          <CompareStage />
        </div>
        <div className="faixa-esquerda flex flex-col items-start gap-5 lg:row-start-3">
          <ul className="space-y-2 text-white/85">
            {assurances.map((text) => (
              <li key={text} className="flex items-center gap-2.5">
                <Check className="size-5 shrink-0 text-panetone" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
          <Link
            href="/criar?exemplo=1"
            className="inline-flex min-h-11 items-center font-semibold underline decoration-panetone decoration-2 underline-offset-6 hover:text-panetone"
          >
            Sem foto agora? Teste com a nossa
          </Link>
        </div>
      </div>
    </section>
  );
}
