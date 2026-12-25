export type Orientation = "portrait" | "landscape";

/** Foto já lida e reduzida no navegador. */
export interface Upload {
  id: string;
  fileName: string;
  mimeType: string;
  /** Tamanho do arquivo original, em bytes. */
  sizeBytes: number;
  width: number;
  height: number;
  orientation: Orientation;
  /** No mock é uma data URL. Com storage real, será a URL assinada do arquivo. */
  url: string;
  isSample: boolean;
  createdAt: string;
}
