"use client";

import { ImageUp, LoaderCircle } from "lucide-react";
import { useId, useRef, useState } from "react";
import { button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { ACCEPTED_PHOTO_TYPES } from "@/lib/schemas";

interface Props {
  busy: boolean;
  error: string | null;
  onFile: (file: File) => void;
  onSample: () => void;
}

export function Dropzone({ busy, error, onFile, onSample }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const errorId = useId();

  function pick(files: FileList | null) {
    const file = files?.[0];
    if (file) onFile(file);
    if (input.current) input.current.value = "";
  }

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          pick(event.dataTransfer.files);
        }}
        className={cn(
          "flex min-h-[22rem] flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors md:min-h-[30rem]",
          dragging ? "border-anil bg-aurora" : "border-tinta/30 bg-white",
        )}
      >
        <ImageUp className="size-12 text-anil" strokeWidth={1.5} aria-hidden="true" />
        <p className="mt-5 font-display text-subtitulo">
          {dragging ? "Pode soltar" : "Escolha a foto da sala"}
        </p>
        <p className="mt-2 max-w-xs leading-relaxed text-tinta-suave">
          JPG, PNG ou WebP, com até 12 MB.
          <span className="hidden md:inline"> Você também pode arrastar o arquivo até aqui.</span>
        </p>
        <input
          ref={input}
          type="file"
          accept={ACCEPTED_PHOTO_TYPES.join(",")}
          className="hidden"
          tabIndex={-1}
          aria-hidden="true"
          data-testid="arquivo-foto"
          onChange={(event) => pick(event.target.files)}
        />
        <div className="mt-7 flex w-full flex-col items-center gap-2 sm:w-auto">
          <button
            type="button"
            disabled={busy}
            aria-describedby={error ? errorId : undefined}
            onClick={() => input.current?.click()}
            className={button("primary", "lg", "w-full")}
          >
            {busy ? (
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            ) : null}
            {busy ? "Abrindo a foto" : "Escolher foto"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onSample}
            className={button("quiet", "md")}
          >
            Usar a foto de exemplo
          </button>
        </div>
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-4 rounded-lg border-2 border-gorro bg-white px-4 py-3 font-medium text-gorro"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
