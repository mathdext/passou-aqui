# Passou Aqui

Front-end demonstrativo de uma loja de vídeos personalizados em que o Papai Noel aparece na sala do cliente, com visual de câmera de segurança.

A lógica comercial segue a referência do briefing. Marca, textos, layout, imagens e vídeos são próprios deste projeto.

**O que é demonstração:** não há pagamento, geração por IA, banco de dados nem envio de e-mail. A foto é tratada só no navegador, e a interface avisa isso em todas as páginas.

## Rodar no computador

Precisa do [Node.js](https://nodejs.org) 20.9 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000. O arquivo `.env.local` é opcional; veja `.env.example`.

Para testar a versão de produção:

```bash
npm run build
npm start
```

Outros comandos: `npm run lint` e `npm run typecheck`.

## Páginas

| Rota | O que mostra |
| --- | --- |
| `/` | Landing page: comparador, três passos, cenas, ambientes, benefícios, preços e dúvidas |
| `/criar` | Envio da foto, escolha da cena, processamento e prévia com marca d'água |
| `/criar?exemplo=1` | A mesma página, já com a foto de exemplo |
| `/checkout` | Pacote, cena, e-mail, resumo e confirmação do pedido de demonstração |
| `/pedido/[id]` | Andamento, player, download, falha e nova tentativa |
| `/pedido/exemplo` | Pedido pronto, para ver a página sem comprar |
| `/termos` e `/privacidade` | Textos da demonstração. Precisam de revisão jurídica antes de vender |

Em `/pedido/[id]`, o quadro "Controles da demonstração" alterna entre os estados.

## Estrutura

```
app/                  rotas, estilos globais e fontes
components/
  landing/            seções da página inicial
  upload/             envio, prévia e escolha de cena
  checkout/           formulário, resumo e confirmação
  order/              andamento, player e controles da demonstração
  layout/  ui/        cabeçalho, rodapé e peças reutilizáveis
data/                 marca, preços, cenas, ambientes, dicas e dúvidas
types/                Product, Scene, Order, Upload, Payment, Generation
services/
  contracts/          interface de cada integração
  mocks/              implementações demonstrativas (arquivos *.mock.ts)
  order-flow.ts       regras do pedido, iguais para mock e real
  index.ts            ponto único de troca entre mock e real
lib/                  validação, leitura da foto, rascunho da compra, formatos
public/images|videos/ mídia original do projeto
```

## Trocar conteúdo

| Quero mudar | Arquivo |
| --- | --- |
| Nome da marca, data das câmeras, prazo, aviso de demonstração | `data/site.ts` |
| Preços e itens dos pacotes (em centavos) | `data/products.ts` |
| Cenas, textos e vídeos | `data/scenes.ts` |
| Perguntas frequentes | `data/faq.ts` |
| Cores e tamanhos de texto | `app/globals.css`, no bloco `@theme` |
| Desenho da logo e ícone da aba | `components/layout/Logo.tsx` e `app/icon.svg` |

## Ligar o backend

Cada integração tem um contrato em `services/contracts` e um mock correspondente.

| Contrato | Integração prevista | O que o mock faz |
| --- | --- | --- |
| `UploadStorageService` | Cloudflare R2 ou Supabase Storage | Lê e reduz a foto no navegador |
| `PreviewService` | API de geração de imagens | Escurece a foto e aplica um recorte do Noel em canvas |
| `OrderService` | Supabase | Guarda os pedidos no `localStorage` |
| `PaymentService` | Stripe ou Mercado Pago | Devolve o status `demo`, sem cobrança |
| `VideoGenerationService` | API de geração de vídeos | Avança os estados pelo relógio e devolve um vídeo de exemplo |
| `EmailService` | Resend | Não envia nada |

Caminho sugerido:

1. Crie rotas em `app/api` para cada provedor. As chaves ficam só no servidor.
2. Escreva as implementações em `services/live`, chamando essas rotas.
3. Devolva essas implementações em `services/index.ts` quando `NEXT_PUBLIC_SERVICES_MODE=live`.
4. Em `services/order-flow.ts`, redirecione para `payment.checkoutUrl` e inicie a geração só no webhook de pagamento aprovado.
5. Remova `components/order/DemoControls.tsx` e a função `simulateStatus`.
6. Revise os textos que citam a demonstração: `data/site.ts`, `data/faq.ts`, `Pricing.tsx`, `Creator.tsx`, `Checkout.tsx`, `OrderConfirmation.tsx`, `VideoPanel.tsx`, `Footer.tsx`, `/termos` e `/privacidade`.

Pontos de atenção para produção: validar a foto de novo no servidor, recusar fotos com pessoas, usar URLs assinadas com prazo e não deixar o número do pedido ser a única proteção da página.

## Dependências

| Pacote | Uso |
| --- | --- |
| `next`, `react`, `react-dom` | Aplicação com App Router |
| `tailwindcss`, `@tailwindcss/turbopack` | Estilos |
| `framer-motion` | Animações, com respeito a "reduzir movimento" |
| `lucide-react` | Ícones |
| `react-hook-form`, `@hookform/resolvers` | Formulário do checkout |
| `zod` | Validação de foto e formulário |
| `typescript`, `eslint`, `eslint-config-next` | Qualidade do código |

As fontes Caprasimo, Onest e VT323 têm licença aberta (SIL OFL) e estão em `app/fonts`.

As imagens e os vídeos foram feitos em computação gráfica para este projeto. Os arquivos `exemplo-*.mp4` têm a palavra "EXEMPLO" gravada na imagem.
