"use client";

import { ArrowRight, RefreshCw, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { button } from "@/components/ui/button";
import { getScene } from "@/data/scenes";
import { setDraftPhoto, updateDraft, useDraft } from "@/lib/draft-store";
import { formatFileSize } from "@/lib/format";
import { PhotoError } from "@/lib/photo";
import { services } from "@/services";
import type { PreviewProgress, SceneId, Upload } from "@/types";
import { Dropzone } from "./Dropzone";
import { PhotoStage } from "./PhotoStage";
import { PhotoTips } from "./PhotoTips";
import { ScenePicker } from "./ScenePicker";

export function Creator({ startWithSample }: { startWithSample: boolean }) {
  const router = useRouter();
  const { photo, preview, sceneId, hydrated } = useDraft();
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<PreviewProgress | null>(null);
  const running = useRef<AbortController | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  const openPhoto = useCallback(async (load: () => Promise<Upload>) => {
    setOpening(true);
    setError(null);
    try {
      setDraftPhoto(await load());
    } catch (cause) {
      setError(
        cause instanceof PhotoError
          ? cause.message
          : "A foto não abriu. Tente outra imagem.",
      );
    } finally {
      setOpening(false);
    }
  }, []);

  // Atalho "Testar com um exemplo" da página inicial.
  useEffect(() => {
    if (!startWithSample) return;
    let cancelled = false;
    services.uploads
      .loadSample()
      .then((sample) => {
        if (cancelled) return;
        setDraftPhoto(sample);
        router.replace("/criar", { scroll: false });
      })
      .catch(() => {
        if (!cancelled) setError("A foto de exemplo não carregou. Tente de novo.");
      });
    return () => {
      cancelled = true;
    };
  }, [startWithSample, router]);

  useEffect(() => () => running.current?.abort(), []);

  async function createPreview(target: SceneId) {
    if (!photo) return;
    running.current?.abort();
    const controller = new AbortController();
    running.current = controller;
    setError(null);
    updateDraft({ preview: null, sceneId: target });
    setProgress({ value: 0, label: "Preparando" });
    stage.current?.scrollIntoView({ block: "nearest" });
    try {
      const result = await services.previews.create(
        { upload: photo, sceneId: target },
        { onProgress: setProgress, signal: controller.signal },
      );
      updateDraft({ preview: result });
    } catch {
      if (controller.signal.aborted) return;
      setError("A prévia não ficou pronta. Tente de novo ou troque a foto.");
    } finally {
      if (running.current === controller) setProgress(null);
    }
  }

  function changePhoto() {
    running.current?.abort();
    setProgress(null);
    setError(null);
    setDraftPhoto(null);
  }

  const processing = progress !== null;
  const previewIsCurrent = preview?.sceneId === sceneId;

  return (
    <div className="conteudo py-10 md:py-14">
      <h1 className="max-w-3xl font-display text-titulo">
        {!photo
          ? "Mostre a sala para a câmera"
          : preview
            ? "Olha quem apareceu"
            : processing
              ? "Está anoitecendo na sua sala"
              : "Boa. Agora escolha a cena"}
      </h1>

      <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-14">
        <div ref={stage} className="scroll-mt-28">
          {!hydrated || (startWithSample && !photo && !error) ? (
            <div className="grid min-h-[22rem] place-items-center rounded-2xl bg-aurora md:min-h-[30rem]">
              <p role="status" className="text-tinta-suave">
                Abrindo a foto
              </p>
            </div>
          ) : photo ? (
            <>
              <PhotoStage photo={photo} preview={preview} progress={progress} />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-tinta-suave">
                <p className="min-w-0 truncate">
                  {photo.isSample ? "Foto de exemplo" : photo.fileName},{" "}
                  {formatFileSize(photo.sizeBytes)}, formato{" "}
                  {photo.orientation === "portrait" ? "em pé" : "deitado"}
                </p>
                <button
                  type="button"
                  onClick={changePhoto}
                  className="inline-flex min-h-11 items-center font-semibold text-tinta underline decoration-2 underline-offset-4 hover:decoration-panetone"
                >
                  Trocar foto
                </button>
              </div>
            </>
          ) : (
            <Dropzone
              busy={opening}
              error={error}
              onFile={(file) => openPhoto(() => services.uploads.save(file))}
              onSample={() => openPhoto(() => services.uploads.loadSample())}
            />
          )}
        </div>

        <div>
          {photo ? (
            <div className="space-y-7">
              <ScenePicker
                legend={preview ? "Quer ver outra cena?" : "O que ele vai fazer?"}
                name="cena-previa"
                value={sceneId}
                disabled={processing}
                onChange={(id) => updateDraft({ sceneId: id })}
              />
              <p className="leading-relaxed text-tinta-suave">
                {getScene(sceneId).description}
              </p>
              {error ? (
                <p
                  role="alert"
                  className="rounded-lg border-2 border-gorro bg-white px-4 py-3 font-medium text-gorro"
                >
                  {error}
                </p>
              ) : null}
              <div className="flex flex-col gap-3">
                {previewIsCurrent ? (
                  <Link href="/checkout" className={button("primary", "lg")}>
                    Continuar e escolher o pacote
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => createPreview(sceneId)}
                    className={button("primary", "lg")}
                  >
                    <Sparkles className="size-5" aria-hidden="true" />
                    {processing
                      ? "Criando a prévia"
                      : preview
                        ? "Ver prévia desta cena"
                        : "Ver prévia grátis"}
                  </button>
                )}
                {previewIsCurrent ? (
                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => createPreview(sceneId)}
                    className={button("outline", "lg")}
                  >
                    <RefreshCw className="size-5" aria-hidden="true" />
                    Refazer a prévia
                  </button>
                ) : null}
              </div>
              <p className="rounded-lg bg-aurora px-4 py-3 leading-relaxed">
                <strong className="font-semibold">Resultado demonstrativo.</strong>{" "}
                Esta prévia é uma montagem feita no seu navegador, sem
                inteligência artificial. Na versão final, o Noel será encaixado
                na luz e nos móveis da sua sala.
              </p>
            </div>
          ) : (
            <PhotoTips />
          )}
        </div>
      </div>
    </div>
  );
}
