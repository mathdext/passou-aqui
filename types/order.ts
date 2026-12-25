import type { Generation, GenerationStatus } from "./generation";
import type { Payment } from "./payment";
import type { ProductId } from "./product";
import type { SceneId } from "./scene";
import type { Orientation } from "./upload";

export type OrderStatus = "awaiting_payment" | GenerationStatus;

export interface Order {
  id: string;
  email: string;
  productId: ProductId;
  sceneIds: SceneId[];
  amountCents: number;
  status: OrderStatus;
  photo: { thumbnailUrl: string; orientation: Orientation };
  payment: Payment | null;
  generations: Generation[];
  createdAt: string;
  /** true enquanto o pedido vier dos serviços demonstrativos. */
  isDemo: boolean;
}

export interface CreateOrderInput {
  email: string;
  productId: ProductId;
  sceneIds: SceneId[];
  photo: Order["photo"];
}
