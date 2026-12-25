import { createId } from "@/lib/ids";
import type { PaymentService } from "../contracts";

/** MOCK: não cobra nada e não simula aprovação. O status fica em "demo". */
export const mockPayments: PaymentService = {
  async createCheckout(order) {
    return {
      id: createId("PG"),
      orderId: order.id,
      provider: "mock",
      status: "demo",
      amountCents: order.amountCents,
      currency: "BRL",
      checkoutUrl: null,
      createdAt: new Date().toISOString(),
    };
  },
};
