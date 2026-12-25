import { photoTips } from "@/data/photo-tips";

export function PhotoTips() {
  return (
    <section aria-labelledby="dicas">
      <h2 id="dicas" className="font-display text-subtitulo">
        Como tirar a foto
      </h2>
      <dl className="mt-4 divide-y divide-tinta/15 border-y border-tinta/15">
        {photoTips.map((tip) => (
          <div key={tip.title} className="py-3.5">
            <dt className="font-semibold">{tip.title}</dt>
            <dd className="mt-0.5 leading-relaxed text-tinta-suave">{tip.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
