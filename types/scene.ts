export type SceneId = "entrega" | "panetone" | "flagra";

export interface Scene {
  id: SceneId;
  title: string;
  description: string;
  /** Horário inicial exibido na câmera, no formato HH:MM:SS. */
  startTime: string;
  durationSeconds: number;
  media: {
    /** Vídeo limpo, usado na landing com a marcação de câmera em HTML. */
    video: string;
    poster: string;
    posterAlt: string;
    /** Vídeo com a marcação "EXEMPLO" gravada, usado no player e no download. */
    sampleVideo: string;
    /** Recorte transparente usado na montagem local da prévia. */
    cutout: string;
  };
}
