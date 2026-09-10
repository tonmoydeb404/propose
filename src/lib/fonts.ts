import { Baloo_2 } from "next/font/google";

// the rounded, chunky display/body voice used across the whole app
export const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});
