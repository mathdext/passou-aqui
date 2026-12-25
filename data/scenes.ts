import type { Scene, SceneId } from "@/types";

const media = (id: SceneId, posterAlt: string): Scene["media"] => ({
  video: `/videos/${id}.mp4`,
  poster: `/images/cena-${id}.jpg`,
  posterAlt,
  sampleVideo: `/videos/exemplo-${id}.mp4`,
  cutout: `/images/noel-${id}.webp`,
});

export const scenes: Scene[] = [
  {
    id: "entrega",
    title: "A entrega",
    description:
      "Ajoelhado no chão, ele tira os presentes do saco e arruma um por um.",
    startTime: "03:07:41",
    durationSeconds: 8,
    media: media(
      "entrega",
      "Papai Noel ajoelhado tirando presentes de um saco ao lado da árvore de Natal, à noite.",
    ),
  },
  {
    id: "panetone",
    title: "O panetone",
    description:
      "Olha para um lado, olha para o outro e pega um pedaço. Depois pega mais um.",
    startTime: "03:12:09",
    durationSeconds: 8,
    media: media(
      "panetone",
      "Papai Noel em pé ao lado da mesa de centro, comendo um pedaço de panetone.",
    ),
  },
  {
    id: "flagra",
    title: "O flagra",
    description:
      "Entra na ponta dos pés, percebe a câmera, pede silêncio e dá tchau.",
    startTime: "03:15:26",
    durationSeconds: 8,
    media: media(
      "flagra",
      "Papai Noel com o saco nas costas, olhando para a câmera com o dedo na boca.",
    ),
  },
];

export const sceneIds: SceneId[] = scenes.map((scene) => scene.id);

export function getScene(id: SceneId): Scene {
  return scenes.find((scene) => scene.id === id) ?? scenes[0];
}

export function isSceneId(value: unknown): value is SceneId {
  return sceneIds.includes(value as SceneId);
}
