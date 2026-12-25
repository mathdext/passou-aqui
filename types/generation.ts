import type { SceneId } from "./scene";

export type GenerationStatus =
  | "queued"
  | "generating"
  | "finishing"
  | "ready"
  | "failed";

/** Uma geração de vídeo. Cada cena do pedido tem a sua. */
export interface Generation {
  id: string;
  orderId: string;
  sceneId: SceneId;
  status: GenerationStatus;
  attempt: number;
  maxAttempts: number;
  startedAt: string;
  completedAt: string | null;
  videoUrl: string | null;
  errorMessage: string | null;
}

/** Resultado da prévia em imagem. */
export interface PreviewResult {
  sceneId: SceneId;
  imageUrl: string;
  width: number;
  height: number;
  watermarked: true;
  createdAt: string;
}

export interface PreviewProgress {
  /** De 0 a 1. */
  value: number;
  label: string;
}
