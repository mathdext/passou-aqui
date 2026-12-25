import { getScene } from "@/data/scenes";
import { site } from "@/data/site";
import type { PreviewResult, SceneId } from "@/types";
import type { PreviewService } from "../contracts";

/**
 * MOCK: não há IA aqui. A prévia é uma montagem em canvas: a foto escurece e
 * recebe um recorte do Noel que acompanha o projeto, com marca d'água.
 */

const STEPS = [
  { at: 0.08, label: "Lendo a sua foto", wait: 700 },
  { at: 0.35, label: "Apagando as luzes", wait: 1100 },
  { at: 0.7, label: "Esperando o Noel entrar", wait: 1200 },
  { at: 0.92, label: "Aplicando a marca d'água", wait: 700 },
] as const;

/** Altura do Noel em relação à foto e posição dele, por cena. */
const PLACEMENT: Record<
  SceneId,
  { portrait: number; landscape: number; x: number; floor: number }
> = {
  entrega: { portrait: 0.36, landscape: 0.56, x: 0.55, floor: 0.86 },
  panetone: { portrait: 0.47, landscape: 0.74, x: 0.55, floor: 0.88 },
  flagra: { portrait: 0.48, landscape: 0.76, x: 0.52, floor: 0.88 },
};

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

function load(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Imagem não carregada: ${src}`));
    image.src = src;
  });
}

function fill(
  context: CanvasRenderingContext2D,
  mode: GlobalCompositeOperation,
  style: string | CanvasGradient,
) {
  const { width, height } = context.canvas;
  context.save();
  context.globalCompositeOperation = mode;
  context.fillStyle = style;
  context.fillRect(0, 0, width, height);
  context.restore();
}

function drawNight(context: CanvasRenderingContext2D, photo: HTMLImageElement) {
  const { width, height } = context.canvas;
  context.filter = "saturate(0.7) contrast(1.06)";
  context.drawImage(photo, 0, 0, width, height);
  context.filter = "none";
  fill(context, "multiply", "#7c88ac");
  fill(context, "multiply", "#959bb2");
  // Uma luz quente e fraca no meio da cena, como a de um pisca-pisca.
  const glow = context.createRadialGradient(
    width * 0.6,
    height * 0.55,
    0,
    width * 0.6,
    height * 0.55,
    Math.max(width, height) * 0.5,
  );
  glow.addColorStop(0, "rgba(255, 170, 90, 0.5)");
  glow.addColorStop(1, "rgba(255, 170, 90, 0)");
  fill(context, "soft-light", glow);
}

function drawSanta(
  context: CanvasRenderingContext2D,
  cutout: HTMLImageElement,
  sceneId: SceneId,
) {
  const { width, height } = context.canvas;
  const place = PLACEMENT[sceneId];
  const h = height * (height >= width ? place.portrait : place.landscape);
  const w = (h * cutout.naturalWidth) / cutout.naturalHeight;
  const cx = width * place.x;
  const floor = height * place.floor;

  context.save();
  context.translate(cx, floor - h * 0.035);
  context.scale(1, 0.2);
  const shadow = context.createRadialGradient(0, 0, 0, 0, 0, w * 0.52);
  shadow.addColorStop(0, "rgba(4, 6, 20, 0.8)");
  shadow.addColorStop(0.55, "rgba(4, 6, 20, 0.45)");
  shadow.addColorStop(1, "rgba(4, 6, 20, 0)");
  context.fillStyle = shadow;
  context.fillRect(-w, -w, w * 2, w * 2);
  context.restore();

  context.save();
  context.filter = "brightness(0.94) saturate(0.92)";
  context.drawImage(cutout, cx - w / 2, floor - h, w, h);
  context.restore();
}

function drawCameraLook(context: CanvasRenderingContext2D) {
  const { width, height } = context.canvas;
  const vignette = context.createRadialGradient(
    width / 2,
    height / 2,
    Math.min(width, height) * 0.35,
    width / 2,
    height / 2,
    Math.hypot(width, height) * 0.56,
  );
  vignette.addColorStop(0, "rgba(6, 8, 26, 0)");
  vignette.addColorStop(1, "rgba(6, 8, 26, 0.62)");
  fill(context, "source-over", vignette);

  // Granulado de câmera, desenhado em um bloco pequeno e repetido.
  const size = 128;
  const tile = document.createElement("canvas");
  tile.width = size;
  tile.height = size;
  const tileContext = tile.getContext("2d");
  if (!tileContext) return;
  const pixels = tileContext.createImageData(size, size);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const value = Math.random() * 255;
    pixels.data[i] = value;
    pixels.data[i + 1] = value;
    pixels.data[i + 2] = value;
    pixels.data[i + 3] = 26;
  }
  tileContext.putImageData(pixels, 0, 0);
  const pattern = context.createPattern(tile, "repeat");
  if (!pattern) return;
  context.save();
  context.globalCompositeOperation = "overlay";
  context.fillStyle = pattern;
  context.fillRect(0, 0, width, height);
  context.restore();
}

function drawWatermark(context: CanvasRenderingContext2D) {
  const { width, height } = context.canvas;
  const size = Math.round(Math.max(width, height) * 0.032);
  context.save();
  context.font = `700 ${size}px sans-serif`;
  context.fillStyle = "rgba(255, 255, 255, 0.24)";
  context.textAlign = "center";
  context.translate(width / 2, height / 2);
  context.rotate(-Math.PI / 7);
  const text = `PRÉVIA   ${site.name}`;
  const stepX = context.measureText(text).width + size * 3;
  const stepY = size * 5.4;
  const reach = Math.hypot(width, height) / 2;
  let row = 0;
  for (let y = -reach; y <= reach; y += stepY, row += 1) {
    for (let x = -reach - stepX; x <= reach + stepX; x += stepX) {
      context.fillText(text, x + (row % 2 ? stepX / 2 : 0), y);
    }
  }
  context.restore();
}

export const mockPreviews: PreviewService = {
  async create({ upload, sceneId }, options = {}) {
    const { onProgress, signal } = options;
    const [photo, cutout] = await Promise.all([
      load(upload.url),
      load(getScene(sceneId).media.cutout),
    ]);

    for (const step of STEPS) {
      onProgress?.({ value: step.at, label: step.label });
      await wait(step.wait, signal);
    }

    const canvas = document.createElement("canvas");
    canvas.width = upload.width;
    canvas.height = upload.height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas indisponível neste navegador.");

    drawNight(context, photo);
    drawSanta(context, cutout, sceneId);
    drawCameraLook(context);
    drawWatermark(context);
    onProgress?.({ value: 1, label: "Pronto" });

    const result: PreviewResult = {
      sceneId,
      imageUrl: canvas.toDataURL("image/jpeg", 0.85),
      width: canvas.width,
      height: canvas.height,
      watermarked: true,
      createdAt: new Date().toISOString(),
    };
    return result;
  },
};
