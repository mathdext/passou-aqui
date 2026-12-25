"use client";

import { Camera, LoaderCircle } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { setDraftPhoto } from "@/lib/draft-store";
import { PhotoError } from "@/lib/photo";
import { ACCEPTED_PHOTO_TYPES } from "@/lib/schemas";
import { services } from "@/services";

interface Props {
  label?: string;
  variant?: Parameters<typeof button>[0];
  size?: Parameters<typeof button>[1];
  className?: string;
  wrapperClassName?: string;
}

/** Abre o seletor de arquivos e leva a foto direto para a personalização. */
export function PhotoPickerButton({
  label = "Enviar foto da sala",
  variant = "primary",
  size = "lg",
  className,
  wrapperClassName,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const input = useRef<HTMLInputElement>(null);
  const errorId = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      setDraftPhoto(await services.uploads.save(file));
      if (pathname !== "/criar") router.push("/criar");
    } catch (cause) {
      setError(
        cause instanceof PhotoError
          ? cause.message
          : "A foto não abriu. Tente outra imagem.",
      );
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className={wrapperClassName}>
      <input
        ref={input}
        type="file"
        accept={ACCEPTED_PHOTO_TYPES.join(",")}
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => handleFile(event.target.files?.[0])}
      />
      <button
        type="button"
        disabled={busy}
        aria-describedby={error ? errorId : undefined}
        onClick={() => input.current?.click()}
        className={button(variant, size, cn("w-full sm:w-auto", className))}
      >
        {busy ? (
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <Camera className="size-5" aria-hidden="true" />
        )}
        {busy ? "Abrindo a foto" : label}
      </button>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-3 max-w-sm rounded-lg bg-white px-4 py-3 text-sm font-medium text-gorro"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
