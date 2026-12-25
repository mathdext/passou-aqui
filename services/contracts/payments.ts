import type { Order, Payment } from "@/types";

/**
 * Pagamento.
 * Integração prevista: Stripe Checkout ou Mercado Pago. A confirmação deve vir
 * do webhook do provedor, nunca do navegador.
 */
export interface PaymentService {
  createCheckout(order: Order): Promise<Payment>;
}
