import { BootPrint } from "@/components/layout/Logo";
import { PhotoPickerButton } from "@/components/upload/PhotoPickerButton";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

export function FinalCta() {
  return (
    <section className="secao sobre-noite relative overflow-hidden bg-noite text-white">
      {/* Pegadas atravessando a faixa: alguém passou por aqui. */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-[-1rem] hidden w-[40%] items-center justify-end gap-9 text-anil/55 lg:flex"
      >
        {[0, 1, 2, 3, 4].map((step) => (
          <BootPrint
            key={step}
            className={cn(
              "h-28 shrink-0",
              step % 2 ? "translate-y-14 rotate-[98deg]" : "-translate-y-14 rotate-[82deg]",
            )}
          />
        ))}
      </div>
      <div className="conteudo relative">
        <h2 className="max-w-xl font-display text-titulo">
          A câmera está pronta. Falta a sua sala.
        </h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-white/80">
          Pedidos até {site.orderDeadline} chegam para a manhã de Natal.
        </p>
        <PhotoPickerButton wrapperClassName="mt-8" />
      </div>
    </section>
  );
}
