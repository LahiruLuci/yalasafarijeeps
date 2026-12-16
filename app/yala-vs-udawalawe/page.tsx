import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Marcellus } from "next/font/google";
import CompareSafari from "./CompareSafari";
import { FAQS } from "./faqs";

/* Page-local fonts for the comparison page, loaded here (a Server
   Component) like the Mirissa and Galle pages, so no other page
   is affected. */
const archivo = Archivo({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-compare-sans",
  display: "swap",
});

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-compare-serif",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-compare-mono",
  display: "swap",
});

const TITLE = "Yala vs Udawalawe: Which Safari Should You Choose?";
const DESCRIPTION =
  "Yala vs Udawalawe compared honestly: leopards and variety in Yala, elephants and open grassland in Udawalawe, crowds, distance from the south coast and time needed. Private Yala jeep safaris with hotel pickup — ask us on WhatsApp.";
const URL = "https://www.yalasafari.online/yala-vs-udawalawe";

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

export default function YalaVsUdawalawePage() {
  return (
    <div
      className={`${archivo.variable} ${marcellus.variable} ${plexMono.variable}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main>
        <CompareSafari />
      </main>
    </div>
  );
}
