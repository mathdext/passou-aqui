import { Accordion } from "@/components/ui/Accordion";
import { faq } from "@/data/faq";

export function Faq() {
  return (
    <section id="duvidas" className="secao bg-manha">
      <div className="conteudo grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <h2 className="font-display text-titulo lg:sticky lg:top-28 lg:self-start">
          Antes de mandar a foto
        </h2>
        <Accordion items={faq} />
      </div>
    </section>
  );
}
