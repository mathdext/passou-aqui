import localFont from "next/font/local";

/** Fontes de licença aberta (SIL OFL), servidas pelo próprio projeto. */
export const onest = localFont({
  src: "./fonts/onest.woff2",
  weight: "100 900",
  variable: "--font-onest",
  display: "swap",
});

export const caprasimo = localFont({
  src: "./fonts/caprasimo.woff2",
  weight: "400",
  variable: "--font-caprasimo",
  display: "swap",
});

export const vt323 = localFont({
  src: "./fonts/vt323.woff2",
  weight: "400",
  variable: "--font-vt323",
  display: "swap",
  preload: false,
});
