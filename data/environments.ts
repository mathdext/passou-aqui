/** Ambientes usados na demonstração de compatibilidade. */
export interface Environment {
  id: string;
  title: string;
  description: string;
  aspect: "landscape" | "portrait";
  day: { src: string; alt: string };
  night: { src: string; alt: string; video?: string; startTime: string };
}

export const environments: Environment[] = [
  {
    id: "compacto",
    title: "Apartamento compacto, sem árvore",
    description:
      "Foto deitada. Sem árvore, os presentes ficam perto do sofá.",
    aspect: "landscape",
    day: {
      src: "/images/apto-dia.jpg",
      alt: "Sala pequena de dia, com sofá mostarda, tapete listrado e estante, sem árvore de Natal.",
    },
    night: {
      src: "/images/apto-noite.jpg",
      alt: "A mesma sala à noite, com o Papai Noel ajoelhado perto do sofá.",
      video: "/videos/compacto.mp4",
      startTime: "03:21:54",
    },
  },
  {
    id: "copa",
    title: "Copa, com árvore pequena",
    description: "Foto em pé. O vídeo sai no mesmo formato da foto.",
    aspect: "portrait",
    day: {
      src: "/images/copa-dia.jpg",
      alt: "Copa de dia, com mesa de madeira, cortina amarela e uma árvore pequena no canto.",
    },
    night: {
      src: "/images/copa-noite.jpg",
      alt: "A mesma copa à noite, com o Papai Noel acenando ao lado da mesa.",
      startTime: "03:26:10",
    },
  },
];
