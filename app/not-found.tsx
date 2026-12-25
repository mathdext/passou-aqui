import Link from "next/link";
import { button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="conteudo py-20 md:py-28">
      <h1 className="font-display text-titulo">Ninguém passou por aqui</h1>
      <p className="mt-4 max-w-lg text-lg leading-relaxed text-tinta-suave">
        Esta página não existe ou mudou de endereço.
      </p>
      <Link href="/" className={button("primary", "lg", "mt-8")}>
        Voltar ao início
      </Link>
    </div>
  );
}
