"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PhotoPickerButton } from "@/components/upload/PhotoPickerButton";

/** No celular, mantém o botão principal à mão depois que o topo sai da tela. */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) =>
      setShow(!entry.isIntersecting && entry.boundingClientRect.bottom < 0),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="sobre-noite fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-noite px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
        >
          <PhotoPickerButton label="Enviar foto da sala" size="md" className="min-h-12" />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
