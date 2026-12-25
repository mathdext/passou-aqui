import type {
  CreateOrderInput,
  Generation,
  GenerationStatus,
  Order,
  OrderStatus,
} from "@/types";
import { services } from "./index";
import { withStatus } from "./mocks/video-generation.mock";

/** Regras do pedido que não dependem de quem implementa cada serviço. */

const PROGRESS: GenerationStatus[] = [
  "queued",
  "generating",
  "finishing",
  "ready",
];

/** Falha tem prioridade; depois vale a cena mais atrasada. */
export function deriveStatus(generations: Generation[]): OrderStatus {
  if (generations.length === 0) return "awaiting_payment";
  if (generations.some((item) => item.status === "failed")) return "failed";
  const slowest = Math.min(
    ...generations.map((item) => PROGRESS.indexOf(item.status)),
  );
  return PROGRESS[slowest];
}

function saveGenerations(order: Order, generations: Generation[]) {
  return services.orders.update(order.id, {
    generations,
    status: deriveStatus(generations),
  });
}

export async function placeOrder(input: CreateOrderInput): Promise<Order> {
  const order = await services.orders.create(input);
  const payment = await services.payments.createCheckout(order);
  // Com um provedor real, o fluxo para aqui: redirecione para
  // payment.checkoutUrl e só inicie a geração no webhook de aprovação.
  const generations = await services.videos.start(order);
  const placed = await services.orders.update(order.id, {
    payment,
    generations,
    status: deriveStatus(generations),
  });
  await services.emails.sendOrderCreated(placed);
  return placed;
}

export async function refreshOrder(id: string): Promise<Order | null> {
  const order = await services.orders.get(id);
  if (!order) return null;
  const generations = await services.videos.refresh(order.generations);
  const changed = generations.some(
    (item, index) => item !== order.generations[index],
  );
  if (!changed) return order;
  const next = await saveGenerations(order, generations);
  if (next.status === "ready" && order.status !== "ready") {
    await services.emails.sendVideosReady(next);
  }
  return next;
}

export async function retryGeneration(
  order: Order,
  generationId: string,
): Promise<Order> {
  const generations = await Promise.all(
    order.generations.map((item) =>
      item.id === generationId ? services.videos.retry(item) : item,
    ),
  );
  return saveGenerations(order, generations);
}

/** Só para a demonstração: força um estado em uma ou em todas as cenas. */
export async function simulateStatus(
  order: Order,
  status: GenerationStatus,
  generationId?: string,
): Promise<Order> {
  const generations = order.generations.map((item) =>
    !generationId || item.id === generationId ? withStatus(item, status) : item,
  );
  return saveGenerations(order, generations);
}
