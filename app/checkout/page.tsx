import type { Metadata } from "next";
import { Checkout } from "@/components/checkout/Checkout";

export const metadata: Metadata = {
  title: "Escolher o pacote",
  description: "Escolha um ou três vídeos e conclua o pedido de demonstração.",
};

export default function CheckoutPage() {
  return <Checkout />;
}
