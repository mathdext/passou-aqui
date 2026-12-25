interface Section {
  title: string;
  paragraphs: string[];
}

/** Estrutura comum de Termos e Privacidade. */
export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: Section[];
}) {
  return (
    <article className="conteudo py-12 md:py-20">
      <h1 className="font-display text-titulo">{title}</h1>
      <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-tinta-suave">
        {intro}
      </p>
      <div className="mt-10 max-w-[65ch] space-y-9">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-subtitulo">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
