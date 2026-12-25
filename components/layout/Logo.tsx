import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/** Pegada de bota: a prova de que alguém passou. */
export function BootPrint({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 48" aria-hidden="true" className={className}>
      <g fill="currentColor">
        <path d="M12 0c7.600 0 12 6.300 12 14.500 0 6.200-3.200 10-4.300 14.500H4.300C3.200 24.500 0 20.700 0 14.500 0 6.300 4.400 0 12 0z" />
        <path d="M4.500 34h15v5.500c0 5-3 8.500-7.500 8.500s-7.500-3.500-7.500-8.500z" />
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 font-display text-[1.45rem] leading-none",
        className,
      )}
    >
      <span className="flex gap-0.5 text-panetone" aria-hidden="true">
        <BootPrint className="h-5 w-2.5 translate-y-1 -rotate-8" />
        <BootPrint className="h-5 w-2.5 -translate-y-1 rotate-8" />
      </span>
      {site.name}
    </Link>
  );
}
