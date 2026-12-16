import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Marcellus } from "next/font/google";
import GalleSafari from "./GalleSafari";
import { FAQS } from "./faqs";

/* Page-local fonts for the Galle page, loaded here (a Server
   Component) like the Mirissa page, so no other page is affected. */
const archivo = Archivo({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-galle-sans",
  display: "swap",
});

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-galle-serif",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-galle-mono",
  display: "swap",
});

const TITLE =
  "Yala Safari from Galle | Private Jeep Safari with Hotel Pickup";
const DESCRIPTION =
  "Private Yala jeep safari from Galle with hotel pickup in Galle for both the evening day trip and morning safari with a night near Yala. About 180 km, roughly 3 to 3.5 hours each way. The Galle transfer is charged separately — message us on WhatsApp for your date and group size.";
const URL = "https://www.yalasafari.online/yala-safari-from-galle";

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

export default function YalaSafariFromGallePage() {
  return (
    <div
      className={`${archivo.variable} ${marcellus.variable} ${plexMono.variable}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main>
        <GalleSafari />
      </main>
    </div>
  );
}
