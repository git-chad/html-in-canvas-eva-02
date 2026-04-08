import { Geist_Mono, Oxanium } from "next/font/google";

const mono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--geist-mono",
  fallback: [
    "ui-monospace",
    "SFMono-Regular",
    "Consolas",
    "Liberation Mono",
    "Menlo",
    "monospace",
  ],
});

const display = Oxanium({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  fallback: ["Eurostile", "Bank Gothic", "Arial Narrow", "sans-serif"],
})

const fonts = [mono, display];
const fontsVariable = fonts.map((font) => font.variable).join(" ");

export { fontsVariable };
