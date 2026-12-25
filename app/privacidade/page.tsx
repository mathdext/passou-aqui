import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Privacidade" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacidade"
      intro="Nesta demonstração, tudo o que você informa fica no seu próprio navegador. Quando houver backend, esta página precisará ser reescrita e revisada."
      sections={[
        {
          title: "Sua foto",
          paragraphs: [
            "A foto é aberta, reduzida e editada no seu aparelho. Ela não é enviada a nenhum servidor. Os metadados do arquivo original, como a localização, são descartados na conversão.",
            "Ela fica guardada enquanto a aba estiver aberta. Uma miniatura acompanha o pedido de demonstração.",
          ],
        },
        {
          title: "Seu e-mail",
          paragraphs: [
            "O e-mail serve só para mostrar como o pedido fica preenchido. Nenhuma mensagem é enviada.",
          ],
        },
        {
          title: "Cookies e medição",
          paragraphs: [
            "Não há cookies de rastreamento, pixels de anúncio nem ferramentas de análise nesta versão.",
          ],
        },
        {
          title: "Como apagar",
          paragraphs: [
            "Limpe os dados deste site nas configurações do navegador. Os pedidos e a foto somem na hora.",
          ],
        },
      ]}
    />
  );
}
