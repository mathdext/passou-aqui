import { products } from "@/data/products";
import { sceneIds } from "@/data/scenes";
import { createId } from "@/lib/ids";
import type { Order } from "@/types";
import type { OrderService } from "../contracts";
import { createMockGeneration, withStatus } from "./video-generation.mock";

/** MOCK: os pedidos ficam no localStorage deste navegador. */

const KEY = "passou-aqui:pedidos";
const MAX_SAVED = 8;

/** Pedido fixo, para visitar a página de acompanhamento sem comprar nada. */
export const SAMPLE_ORDER_ID = "exemplo";

let memory: Record<string, Order> = {};

function readAll(): Record<string, Order> {
  try {
    memory = { ...memory, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    // Sem armazenamento: os pedidos valem até a página ser recarregada.
  }
  return memory;
}

function writeAll(orders: Record<string, Order>): void {
  const recent = Object.values(orders)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, MAX_SAVED);
  memory = Object.fromEntries(recent.map((order) => [order.id, order]));
  try {
    localStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    // Cota cheia: mantém em memória.
  }
}

function createSampleOrder(): Order {
  return {
    id: SAMPLE_ORDER_ID,
    email: "voce@exemplo.com",
    productId: "bundle",
    sceneIds,
    amountCents: products.bundle.priceCents,
    status: "ready",
    photo: { thumbnailUrl: "/images/sala-dia.jpg", orientation: "portrait" },
    payment: null,
    generations: sceneIds.map((sceneId) =>
      withStatus(createMockGeneration(SAMPLE_ORDER_ID, sceneId), "ready"),
    ),
    createdAt: new Date().toISOString(),
    isDemo: true,
  };
}

export const mockOrders: OrderService = {
  async create(input) {
    const order: Order = {
      id: createId("PA"),
      email: input.email,
      productId: input.productId,
      sceneIds: input.sceneIds,
      amountCents: products[input.productId].priceCents,
      status: "awaiting_payment",
      photo: input.photo,
      payment: null,
      generations: [],
      createdAt: new Date().toISOString(),
      isDemo: true,
    };
    writeAll({ ...readAll(), [order.id]: order });
    return order;
  },

  async get(id) {
    const saved = readAll()[id];
    if (saved) return saved;
    if (id !== SAMPLE_ORDER_ID) return null;
    const sample = createSampleOrder();
    writeAll({ ...readAll(), [sample.id]: sample });
    return sample;
  },

  async update(id, patch) {
    const orders = readAll();
    const current = orders[id];
    if (!current) throw new Error(`Pedido não encontrado: ${id}`);
    const next = { ...current, ...patch };
    writeAll({ ...orders, [id]: next });
    return next;
  },
};
