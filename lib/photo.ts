import type { Upload } from "@/types";
import { createId } from "./ids";
import { photoDimensionsSchema, photoFileSchema } from "./schemas";

const MAX_SIDE = 1400;

export class PhotoError extends Error {}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(new PhotoError("Não foi possível abrir essa imagem. Tente outra."));
    image.src = src;
  });
}

function drawToJpeg(
  image: HTMLImageElement,
  maxSide: number,
  quality: number,
): { url: string; width: number; height: number } {
  const scale = Math.min(
    1,
    maxSide / Math.max(image.naturalWidth, image.naturalHeight),
  );
  const width = Math.round(image.naturalWidth * scale);
  const height = Math.round(image.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new PhotoError("Este navegador não conseguiu preparar a foto.");
  }
  context.drawImage(image, 0, 0, width, height);
  return { url: canvas.toDataURL("image/jpeg", quality), width, height };
}

/**
 * Valida e prepara a foto dentro do navegador: respeita a rotação da câmera,
 * reduz o tamanho e descarta os metadados (como a localização).
 */
export async function readPhoto(file: File): Promise<Upload> {
  const check = photoFileSchema.safeParse({ type: file.type, size: file.size });
  if (!check.success) throw new PhotoError(check.error.issues[0].message);

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await loadImage(objectUrl);
    const dimensions = photoDimensionsSchema.safeParse({
      width: image.naturalWidth,
      height: image.naturalHeight,
    });
    if (!dimensions.success) {
      throw new PhotoError(dimensions.error.issues[0].message);
    }
    const { url, width, height } = drawToJpeg(image, MAX_SIDE, 0.85);
    return {
      id: createId("FT"),
      fileName: file.name,
      mimeType: file.type,
      sizeBytes: file.size,
      width,
      height,
      orientation: height >= width ? "portrait" : "landscape",
      url,
      isSample: false,
      createdAt: new Date().toISOString(),
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export const SAMPLE_PHOTO = {
  src: "/images/apto-dia.jpg",
  fileName: "sala-de-exemplo.jpg",
};

/** Carrega a foto de exemplo que acompanha o projeto. */
export async function readSamplePhoto(): Promise<Upload> {
  const response = await fetch(SAMPLE_PHOTO.src);
  if (!response.ok) {
    throw new PhotoError("A foto de exemplo não carregou. Tente de novo.");
  }
  const blob = await response.blob();
  const file = new File([blob], SAMPLE_PHOTO.fileName, { type: "image/jpeg" });
  return { ...(await readPhoto(file)), isSample: true };
}

/** Miniatura leve, para guardar junto com o pedido. */
export async function createThumbnail(url: string): Promise<string> {
  return drawToJpeg(await loadImage(url), 640, 0.8).url;
}
