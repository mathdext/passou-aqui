import type { OrderStatus } from "@/types";

export const statusCopy: Record<
  OrderStatus,
  { headline: string; label: string; detail: string }
> = {
  awaiting_payment: {
    headline: "Esperando o pagamento",
    label: "Aguardando pagamento",
    detail: "A geração começa assim que o pagamento for confirmado.",
  },
  queued: {
    headline: "O Noel está a caminho",
    label: "Na fila",
    detail: "O pedido foi registrado e a geração já vai começar.",
  },
  generating: {
    headline: "A câmera está gravando",
    label: "Gerando",
    detail: "Pode sair da página: o pedido continua daqui.",
  },
  finishing: {
    headline: "Falta pouco",
    label: "Finalizando",
    detail: "Estamos preparando o arquivo para baixar.",
  },
  ready: {
    headline: "Ele passou mesmo",
    label: "Pronto",
    detail: "Assista, baixe e guarde para a manhã de Natal.",
  },
  failed: {
    headline: "Um vídeo não ficou pronto",
    label: "Falhou",
    detail: "A nova tentativa é grátis e usa a mesma foto.",
  },
};
