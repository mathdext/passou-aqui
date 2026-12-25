import type { Metadata } from "next";
import { Creator } from "@/components/upload/Creator";

export const metadata: Metadata = {
  title: "Enviar foto e ver a prévia",
  description:
    "Escolha a foto da sala, a cena e veja a prévia com marca d'água.",
};

export default async function CreatePage({
  searchParams,
}: PageProps<"/criar">) {
  const { exemplo } = await searchParams;
  return <Creator startWithSample={exemplo === "1"} />;
}
