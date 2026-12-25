import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Termos de uso" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Termos de uso"
      intro="Este texto descreve a versão de demonstração. Antes de vender, substitua por termos revisados por um advogado."
      sections={[
        {
          title: "O que é o serviço",
          paragraphs: [
            `O ${site.name} mostra como será a compra de vídeos personalizados em que o Papai Noel aparece na sala do cliente. Nesta versão, nenhum vídeo é criado a partir da sua foto: a prévia é uma montagem feita no navegador e os vídeos são amostras.`,
          ],
        },
        {
          title: "Pagamento",
          paragraphs: [
            "Os preços são exibidos para demonstrar a oferta. Nenhum valor é cobrado e nenhum dado de cartão é solicitado.",
          ],
        },
        {
          title: "Fotos permitidas",
          paragraphs: [
            "Use apenas fotos suas, de ambientes vazios. Não envie imagens com pessoas, documentos ou outras informações pessoais.",
          ],
        },
        {
          title: "Uso dos vídeos",
          paragraphs: [
            "Os vídeos são entretenimento. Eles não são gravações reais e não devem ser apresentados como registro de um acontecimento, exceto na brincadeira de Natal com a família.",
          ],
        },
      ]}
    />
  );
}
