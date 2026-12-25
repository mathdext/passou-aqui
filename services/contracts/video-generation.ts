import type { Generation, Order } from "@/types";

/**
 * Geração dos vídeos.
 * Integração prevista: API de geração de vídeos, com fila e webhook de retorno.
 */
export interface VideoGenerationService {
  /** Abre uma geração por cena do pedido. */
  start(order: Order): Promise<Generation[]>;
  /** Devolve o estado atual das gerações. */
  refresh(generations: Generation[]): Promise<Generation[]>;
  /** Pede uma nova tentativa. Rejeita se o limite já foi usado. */
  retry(generation: Generation): Promise<Generation>;
}
