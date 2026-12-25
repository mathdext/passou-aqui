"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PhotoPickerButton } from "@/components/upload/PhotoPickerButton";
import { navigation, site } from "@/data/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const isLanding = pathname === "/";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <p className="bg-panetone px-4 py-2 text-center text-sm leading-snug font-medium text-tinta">
        {site.demoNotice}
      </p>
      <header className="sobre-noite sticky top-0 z-40 bg-noite text-white">
        <div className="conteudo flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex gap-7 font-medium">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="py-2 text-white/85 underline-offset-8 hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {isLanding ? (
            <PhotoPickerButton
              size="md"
              label="Enviar foto"
              wrapperClassName="relative hidden md:block"
            />
          ) : (
            <Link
              href="/pedido/exemplo"
              className="hidden py-2 font-medium text-white/85 underline-offset-8 hover:text-white hover:underline md:block"
            >
              Pedido de exemplo
            </Link>
          )}
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="menu-celular"
            onClick={() => setOpen((value) => !value)}
            className="-mr-2 grid size-11 place-items-center rounded-full md:hidden"
          >
            <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
            {open ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>
        <AnimatePresence>
          {open ? (
            <motion.nav
              id="menu-celular"
              aria-label="Principal"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="absolute inset-x-0 top-full overflow-hidden bg-noite md:hidden"
            >
              <ul className="conteudo border-t border-white/15 pt-2 pb-6 text-xl font-medium">
                {[
                  ...navigation,
                  { label: "Pedido de exemplo", href: "/pedido/exemplo" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-3"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
