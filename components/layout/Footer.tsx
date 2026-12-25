import Link from "next/link";
import { navigation, site } from "@/data/site";
import { Logo } from "./Logo";

const institutional = [
  { label: "Termos de uso", href: "/termos" },
  { label: "Privacidade", href: "/privacidade" },
  { label: "Pedido de exemplo", href: "/pedido/exemplo" },
];

export function Footer() {
  return (
    <footer className="sobre-noite bg-noite-funda text-white">
      <div className="conteudo grid gap-10 pt-14 pb-28 md:grid-cols-[1.6fr_1fr_1fr] md:pb-14">
        <div className="max-w-md">
          <Logo />
          <p className="mt-5 leading-relaxed text-white/75">
            Os vídeos são criados por inteligência artificial a partir da foto
            enviada. É um produto de entretenimento, feito para a brincadeira de
            Natal da família.
          </p>
        </div>
        <nav aria-label="Seções">
          <h2 className="font-semibold">Na página</h2>
          <ul className="mt-3 space-y-1 text-white/75">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-1.5 underline-offset-4 hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Institucional">
          <h2 className="font-semibold">Institucional</h2>
          <ul className="mt-3 space-y-1 text-white/75">
            {institutional.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block py-1.5 underline-offset-4 hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {site.supportEmail ? (
              <li>
                <a
                  href={`mailto:${site.supportEmail}`}
                  className="inline-block py-1.5 underline-offset-4 hover:text-white hover:underline"
                >
                  Falar com o suporte
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
        <p className="border-t border-white/15 pt-6 text-sm text-white/65 md:col-span-3">
          © 2026 {site.name}. Projeto de demonstração, sem cobrança e sem envio
          de dados.
        </p>
      </div>
    </footer>
  );
}
