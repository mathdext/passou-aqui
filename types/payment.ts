export type PaymentProvider = "mock" | "stripe" | "mercado_pago";

export type PaymentStatus =
  /** Nenhuma cobrança foi feita: pedido de demonstração. */
  | "demo"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export interface Payment {
  id: string;
  orderId: string;
  provider: PaymentProvider;
  status: PaymentStatus;
  amountCents: number;
  currency: "BRL";
  /** Página de pagamento do provedor. Sempre null no mock. */
  checkoutUrl: string | null;
  createdAt: string;
}
