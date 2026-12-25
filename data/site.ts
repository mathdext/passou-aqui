/** Marca, datas e textos globais. Troque aqui para renomear o produto. */
export const site = {
  name: "Passou Aqui",
  title: "Passou Aqui: o vídeo do Papai Noel na sua sala",
  description:
    "Envie uma foto da sala e veja o Papai Noel deixando os presentes nela, em um vídeo de 8 segundos com jeito de câmera de segurança.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "",
  /** Data exibida na marcação das câmeras. */
  cameraDate: "25/12/2026",
  orderDeadline: "24 de dezembro, às 23h (horário de Brasília)",
  demoNotice:
    "Versão de demonstração: nada é cobrado e sua foto não sai do navegador.",
} as const;

export const navigation = [
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Cenas", href: "/#cenas" },
  { label: "Preços", href: "/#precos" },
  { label: "Dúvidas", href: "/#duvidas" },
] as const;
