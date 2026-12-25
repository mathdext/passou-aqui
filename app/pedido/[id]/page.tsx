import type { Metadata } from "next";
import { OrderTracker } from "@/components/order/OrderTracker";

export const metadata: Metadata = {
  title: "Acompanhar pedido",
  robots: { index: false },
};

export default async function OrderPage({
  params,
}: PageProps<"/pedido/[id]">) {
  const { id } = await params;
  return <OrderTracker id={decodeURIComponent(id)} />;
}
