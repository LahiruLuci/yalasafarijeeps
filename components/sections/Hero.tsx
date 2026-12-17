import { Archivo, IBM_Plex_Mono, Marcellus } from "next/font/google";
import CinematicHero from "./CinematicHero";

/* Hero-only fonts for the cinematic video hero.
   Loaded here (a Server Component) so no other page is affected. */
const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cinematic-serif",
  display: "swap",
});

const archivo = Archivo({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-cinematic-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-cinematic-mono",
  display: "swap",
});

export default function Hero() {
  return (
    <div
      className={`${marcellus.variable} ${archivo.variable} ${plexMono.variable}`}
    >
      <CinematicHero />
    </div>
  );
}
