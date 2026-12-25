import type {
  PreviewProgress,
  PreviewResult,
  SceneId,
  Upload,
} from "@/types";

/**
 * Prévia em imagem com marca d'água.
 * Integração prevista: API de geração de imagens, chamada pelo servidor.
 */
export interface PreviewService {
  create(
    input: { upload: Upload; sceneId: SceneId },
    options?: {
      onProgress?: (progress: PreviewProgress) => void;
      signal?: AbortSignal;
    },
  ): Promise<PreviewResult>;
}
