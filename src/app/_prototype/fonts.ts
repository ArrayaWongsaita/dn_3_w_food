// PROTOTYPE, throwaway: the three heading/body font pairs.
import {
  IBM_Plex_Sans_Thai_Looped,
  K2D,
  Mali,
  Mitr,
  Noto_Sans_Thai_Looped,
  Sarabun,
} from "next/font/google";

const mitr = Mitr({ weight: ["400", "500"], subsets: ["thai", "latin"], variable: "--f-mitr", preload: false });
const sarabun = Sarabun({ weight: ["400", "700"], subsets: ["thai", "latin"], variable: "--f-sarabun", preload: false });
const mali = Mali({ weight: ["500", "700"], subsets: ["thai", "latin"], variable: "--f-mali", preload: false });
const noto = Noto_Sans_Thai_Looped({ weight: ["400", "700"], subsets: ["thai", "latin"], variable: "--f-noto", preload: false });
const k2d = K2D({ weight: ["500", "700"], subsets: ["thai", "latin"], variable: "--f-k2d", preload: false });
const plex = IBM_Plex_Sans_Thai_Looped({ weight: ["400", "700"], subsets: ["thai", "latin"], variable: "--f-plex", preload: false });

export const fontVariables = [mitr, sarabun, mali, noto, k2d, plex]
  .map((font) => font.variable)
  .join(" ");
