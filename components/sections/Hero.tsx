import { Cormorant_Garamond, Outfit } from "next/font/google";
import KingdomHero from "./KingdomHero";

/* Hero-only fonts for the "Kingdom" magazine-cover hero (Design C).
   Loaded here (a Server Component) so no other page is affected. */
const cormorant = Cormorant_Garamond({
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-kingdom-serif",
  display: "swap",
});

const outfit = Outfit({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-kingdom-sans",
  display: "swap",
});

export default function Hero() {
  return (
    <div className={`${cormorant.variable} ${outfit.variable}`}>
      <KingdomHero />
    </div>
  );
}
