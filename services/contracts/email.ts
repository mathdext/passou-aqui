import type { Order } from "@/types";

export interface EmailResult {
  /** false no mock: nenhuma mensagem sai do navegador. */
  delivered: boolean;
}

/** E-mails transacionais. Integração prevista: Resend. */
export interface EmailService {
  sendOrderCreated(order: Order): Promise<EmailResult>;
  sendVideosReady(order: Order): Promise<EmailResult>;
}
