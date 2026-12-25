import { products } from "./products";
import { site } from "./site";
import { formatBRL } from "@/lib/format";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    id: "previa",
    question: "Preciso pagar para ver como fica?",
    answer: `Não. A prévia é uma imagem com marca d'água e não custa nada. Se gostar, você escolhe um vídeo por ${formatBRL(products.single.priceCents)} ou os três por ${formatBRL(products.bundle.priceCents)}.`,
  },
  {
    id: "foto",
    question: "Qual foto funciona melhor?",
    answer:
      "Uma foto do cômodo vazio, com luz boa, tirada de um canto e com o celular um pouco acima da cabeça. É o ângulo de uma câmera de verdade, e deixa espaço no chão para o Noel.",
  },
  {
    id: "arvore",
    question: "Não tenho árvore de Natal. Serve?",
    answer:
      "Serve. Sem árvore, os presentes ficam em um espaço livre do cômodo, como perto do sofá ou da mesa.",
  },
  {
    id: "conta",
    question: "Preciso baixar aplicativo ou criar conta?",
    answer:
      "Não. Tudo acontece no navegador do celular ou do computador. No fim, você informa só um e-mail para receber o link do pedido.",
  },
  {
    id: "tempo",
    question: "Quanto tempo leva?",
    answer:
      "A previsão é de menos de um minuto para a prévia e de poucos minutos para cada vídeo depois da compra. Você acompanha tudo na página do pedido.",
  },
  {
    id: "refazer",
    question: "E se o vídeo não ficar bom?",
    answer:
      "Cada vídeo inclui uma nova tentativa sem custo, pedida na própria página do pedido. Se ainda assim o vídeo não puder ser gerado, o valor é devolvido.",
  },
  {
    id: "nome",
    question: "O Noel fala alguma coisa?",
    answer:
      "Não. As cenas são silenciosas, como a gravação de uma câmera de segurança comum.",
  },
  {
    id: "real",
    question: "É uma filmagem de verdade?",
    answer:
      "Não. O vídeo é criado por inteligência artificial a partir da sua foto. É uma brincadeira de Natal para a família.",
  },
  {
    id: "privacidade",
    question: "O que acontece com a minha foto?",
    answer:
      "Nesta demonstração, ela é lida e editada só no seu navegador e não é enviada a nenhum servidor. Fotografe o cômodo vazio: não use fotos com pessoas.",
  },
  {
    id: "prazo",
    question: "Até quando dá para pedir e ter o vídeo na manhã de Natal?",
    answer: `Até ${site.orderDeadline}.`,
  },
];
