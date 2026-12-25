import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "outline" | "outlineNight" | "quiet";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-panetone text-tinta hover:bg-panetone-claro active:bg-panetone",
  dark: "bg-noite text-white hover:bg-anil active:bg-noite",
  outline:
    "border-2 border-tinta/20 text-tinta hover:border-tinta active:bg-tinta/5",
  outlineNight:
    "border-2 border-white/35 text-white hover:border-white active:bg-white/10",
  quiet: "text-tinta underline decoration-2 underline-offset-4 hover:decoration-panetone",
};

const SIZES: Record<Size, string> = {
  md: "min-h-11 px-5 text-base",
  lg: "min-h-14 px-7 text-lg",
};

/** Classes de botão, para usar em <button>, <a> ou <Link>. */
export function button(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
): string {
  return cn(
    "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}
