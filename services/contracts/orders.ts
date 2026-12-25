import type { CreateOrderInput, Order } from "@/types";

/**
 * Pedidos.
 * Integração prevista: Supabase (Postgres), com leitura por id do pedido.
 */
export interface OrderService {
  create(input: CreateOrderInput): Promise<Order>;
  get(id: string): Promise<Order | null>;
  update(id: string, patch: Partial<Order>): Promise<Order>;
}
