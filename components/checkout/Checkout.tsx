"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { button } from "@/components/ui/button";
import { ScenePicker } from "@/components/upload/ScenePicker";
import { sceneIds } from "@/data/scenes";
import { updateDraft, useDraft, type Draft } from "@/lib/draft-store";
import { createThumbnail } from "@/lib/photo";
import { checkoutSchema, type CheckoutValues } from "@/lib/schemas";
import { placeOrder } from "@/services/order-flow";
import type { Order, Upload } from "@/types";
import { OrderConfirmation } from "./OrderConfirmation";
import { OrderSummary } from "./OrderSummary";
import { PackagePicker } from "./PackagePicker";

export function Checkout() {
  const draft = useDraft();
  const [order, setOrder] = useState<Order | null>(null);

  if (order) return <OrderConfirmation order={order} />;
  if (!draft.hydrated) {
    return (
      <div className="conteudo py-20">
        <p role="status" className="text-tinta-suave">
          Abrindo o seu pedido
        </p>
      </div>
    );
  }
  if (!draft.photo) return <MissingPhoto />;
  return <CheckoutForm draft={draft} photo={draft.photo} onPlaced={setOrder} />;
}

function MissingPhoto() {
  return (
    <div className="conteudo py-16 md:py-24">
      <h1 className="font-display text-titulo">Falta a foto da sala</h1>
      <p className="mt-4 max-w-lg text-lg leading-relaxed text-tinta-suave">
        O pedido parte de uma foto. Envie a sua ou siga com a de exemplo, e
        depois volte aqui para escolher o pacote.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/criar" className={button("primary", "lg")}>
          Enviar foto da sala
        </Link>
        <Link href="/criar?exemplo=1" className={button("outline", "lg")}>
          Usar a foto de exemplo
        </Link>
      </div>
    </div>
  );
}

function CheckoutForm({
  draft,
  photo,
  onPlaced,
}: {
  draft: Draft;
  photo: Upload;
  onPlaced: (order: Order) => void;
}) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      productId: draft.productId,
      sceneId: draft.sceneId,
      email: "",
    },
  });
  const [productId, sceneId] = useWatch({
    control,
    name: ["productId", "sceneId"],
  });
  const previewMatches =
    draft.preview &&
    (productId === "bundle" || draft.preview.sceneId === sceneId);
  const image = previewMatches && draft.preview ? draft.preview.imageUrl : photo.url;

  async function submit(values: CheckoutValues) {
    try {
      const order = await placeOrder({
        email: values.email,
        productId: values.productId,
        sceneIds: values.productId === "bundle" ? sceneIds : [values.sceneId],
        photo: {
          thumbnailUrl: await createThumbnail(image),
          orientation: photo.orientation,
        },
      });
      onPlaced(order);
    } catch {
      setError("root", {
        message: "O pedido não foi registrado. Tente de novo.",
      });
    }
  }

  return (
    <div className="conteudo py-10 md:py-14">
      <h1 className="font-display text-titulo">Escolha o pacote</h1>
      <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
        <form noValidate onSubmit={handleSubmit(submit)} className="space-y-9">
          <PackagePicker
            value={productId}
            field={register("productId", {
              onChange: (event) =>
                updateDraft({ productId: event.target.value }),
            })}
          />
          <AnimatePresence initial={false}>
            {productId === "single" ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="-mx-2 overflow-hidden px-2"
              >
                <div className="py-1.5">
                  <ScenePicker
                    legend="Qual cena?"
                    name="cena-pedido"
                    value={sceneId}
                    onChange={(id) => {
                      setValue("sceneId", id);
                      updateDraft({ sceneId: id });
                    }}
                  />
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
          <div>
            <label htmlFor="email" className="font-display text-subtitulo">
              Para qual e-mail vai o link?
            </label>
            <p id="email-ajuda" className="mt-1.5 text-tinta-suave">
              É por ele que o comprador reencontra os vídeos. Nesta
              demonstração, nada é enviado.
            </p>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="nome@email.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "email-ajuda email-erro" : "email-ajuda"
              }
              className="mt-4 h-14 w-full rounded-xl border-2 border-tinta/25 bg-white px-4 text-lg placeholder:text-tinta-suave/70 focus:border-noite aria-invalid:border-gorro"
              {...register("email")}
            />
            {errors.email ? (
              <p id="email-erro" role="alert" className="mt-2 font-medium text-gorro">
                {errors.email.message}
              </p>
            ) : null}
          </div>
          <div>
            {errors.root ? (
              <p role="alert" className="mb-4 font-medium text-gorro">
                {errors.root.message}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={isSubmitting}
              className={button("primary", "lg", "w-full")}
            >
              {isSubmitting ? (
                <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              ) : null}
              {isSubmitting ? "Registrando" : "Simular pagamento"}
            </button>
            <p className="mt-4 leading-relaxed text-tinta-suave">
              Este botão é demonstrativo: não abre banco, não pede cartão e não
              cobra nada. Aqui entrará a página do Stripe ou do Mercado Pago.
            </p>
          </div>
        </form>
        <OrderSummary
          imageUrl={image}
          imageAlt={
            previewMatches
              ? "Prévia com marca d'água do Papai Noel na sua sala."
              : "Foto da sala enviada."
          }
          productId={productId}
          sceneId={sceneId}
        />
      </div>
    </div>
  );
}
