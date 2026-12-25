import { site } from "@/data/site";
import { cn } from "@/lib/cn";

interface Props {
  camera: string;
  time: string;
  recording?: boolean;
  /** "end" alinha tudo à direita, para quando a esquerda está coberta. */
  align?: "spread" | "end";
}

/** Marcação que as câmeras gravam por cima da imagem. */
export function CameraOverlay({
  camera,
  time,
  recording = true,
  align = "spread",
}: Props) {
  return (
    <div
      aria-hidden="true"
      className="marcacao pointer-events-none absolute inset-0 flex flex-col justify-between p-[4.500%] text-xl leading-none sm:text-2xl"
    >
      <div
        className={cn(
          "flex gap-5",
          align === "end" ? "justify-end" : "justify-between",
        )}
      >
        <span className="flex items-center gap-2">
          <span
            className={cn(
              "size-2.5 rounded-full",
              recording ? "bg-[#ff3b30]" : "bg-white/50",
            )}
          />
          {recording ? "REC" : "PAUSA"}
        </span>
        <span>{camera}</span>
      </div>
      <div className={cn(align === "end" && "pr-14 text-right")}>
        {site.cameraDate} {time}
      </div>
    </div>
  );
}
