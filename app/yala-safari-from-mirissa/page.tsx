import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Marcellus } from "next/font/google";
import MirissaSafari from "./MirissaSafari";
import { FAQS } from "./faqs";

/* Page-local fonts for the Mirissa page, loaded here (a Server
   Component) like Hero.tsx does, so no other page is affected. */
const archivo = Archivo({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-mirissa-sans",
  display: "swap",
});

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-mirissa-serif",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-mirissa-mono",
  display: "swap",
});

const TITLE =
  "Yala Safari from Mirissa | Private Jeep Safari with Hotel Pickup";
const DESCRIPTION =
  "Private Yala jeep safari from Mirissa with hotel pickup in Mirissa for both morning and evening safaris. About 140 km, roughly 2 hours each way. The Mirissa transfer is charged separately — message us on WhatsApp for your date and group size.";
const URL = "https://www.yalasafari.online/yala-safari-from-mirissa";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Yala Safari Jeeps",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/one-day-in-yala-safari/leopard-rock.webp",
        alt: "Leopard resting on a rock in Yala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/one-day-in-yala-safari/leopard-rock.webp"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function YalaSafariFromMirissaPage() {
  return (
    <div
      className={`${archivo.variable} ${marcellus.variable} ${plexMono.variable}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main>
        <MirissaSafari />
      </main>
    </div>
  );
}
