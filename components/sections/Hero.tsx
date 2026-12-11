import { Marcellus, Manrope } from "next/font/google";
import OneDayHero from "./OneDayHero";

/* Hero-only fonts for the "One Day in Yala" scroll hero.
   Loaded here (a Server Component) so no other page is affected. */
const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-one-day-serif",
  display: "swap",
});

const manrope = Manrope({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-one-day-sans",
  display: "swap",
});

export default function Hero() {
  return (
    <div className={`${marcellus.variable} ${manrope.variable}`}>
      <OneDayHero />
    </div>
  );
}
