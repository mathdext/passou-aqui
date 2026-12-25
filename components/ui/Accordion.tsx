"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

interface Item {
  id: string;
  question: string;
  answer: string;
}

export function Accordion({ items }: { items: Item[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="border-t-2 border-tinta">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id} className="border-b border-tinta/20">
            <h3>
              <button
                type="button"
                id={`pergunta-${item.id}`}
                aria-expanded={open}
                aria-controls={`resposta-${item.id}`}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold"
              >
                {item.question}
                <Plus
                  aria-hidden="true"
                  className={cn(
                    "size-6 shrink-0 transition-transform duration-200",
                    open && "rotate-45",
                  )}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={`resposta-${item.id}`}
                  role="region"
                  aria-labelledby={`pergunta-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pr-10 pb-6 leading-relaxed text-tinta-suave">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
