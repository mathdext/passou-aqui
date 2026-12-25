import { getScene } from "@/data/scenes";
import { createId } from "@/lib/ids";
import type { Generation, GenerationStatus, SceneId } from "@/types";
import type { VideoGenerationService } from "../contracts";

/**
 * MOCK: nenhum vídeo é gerado. O estado avança pelo relógio e termina em um
 * vídeo de exemplo que acompanha o projeto.
 */

/** Segundos desde o início em que cada estado começa. */
const TIMELINE: Array<{ after: number; status: GenerationStatus }> = [
  { after: 0, status: "queued" },
  { after: 4, status: "generating" },
  { after: 12, status: "finishing" },
  { after: 16, status: "ready" },
];

const MAX_ATTEMPTS = 2;

export function createMockGeneration(
  orderId: string,
  sceneId: SceneId,
  attempt = 1,
): Generation {
  return {
    id: createId("GV"),
    orderId,
    sceneId,
    status: "queued",
    attempt,
    maxAttempts: MAX_ATTEMPTS,
    startedAt: new Date().toISOString(),
    completedAt: null,
    videoUrl: null,
    errorMessage: null,
  };
}

/** Coloca a geração em um estado, ajustando os campos que dependem dele. */
export function withStatus(
  generation: Generation,
  status: GenerationStatus,
): Generation {
  const start = TIMELINE.find((step) => step.status === status);
  return {
    ...generation,
    status,
    // Recua o início para que o relógio continue a partir deste estado.
    startedAt: start
      ? new Date(Date.now() - start.after * 1000).toISOString()
      : generation.startedAt,
    completedAt: status === "ready" ? new Date().toISOString() : null,
    videoUrl:
      status === "ready" ? getScene(generation.sceneId).media.sampleVideo : null,
    errorMessage:
      status === "failed"
        ? "A geração parou antes de terminar o vídeo."
        : null,
  };
}

export const mockVideos: VideoGenerationService = {
  async start(order) {
    return order.sceneIds.map((sceneId) =>
      createMockGeneration(order.id, sceneId),
    );
  },

  async refresh(generations) {
    return generations.map((generation) => {
      if (generation.status === "ready" || generation.status === "failed") {
        return generation;
      }
      const elapsed =
        (Date.now() - new Date(generation.startedAt).getTime()) / 1000;
      const current = TIMELINE.findLast((step) => elapsed >= step.after);
      if (!current || current.status === generation.status) return generation;
      return {
        ...withStatus(generation, current.status),
        startedAt: generation.startedAt,
      };
    });
  },

  async retry(generation) {
    if (generation.attempt >= generation.maxAttempts) {
      throw new Error("A nova tentativa grátis deste vídeo já foi usada.");
    }
    return createMockGeneration(
      generation.orderId,
      generation.sceneId,
      generation.attempt + 1,
    );
  },
};
