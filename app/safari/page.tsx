import SafariPackagesHero from "@/components/sections/SafariPackagesHero";
import SafariIntro from "@/components/sections/SafariIntro";
import SafariTypesList from "@/components/sections/SafariTypesList";
import Link from "next/link";

export const metadata = {
  title: "Compare Yala Safari Packages: Morning, Evening & Tailor-Made",
  description: "Compare Yala safari packages by start time, duration and pickup: Morning Safari 5:30 AM, Evening Safari 2:30 PM, or a Tailor-Made private jeep safari in Yala National Park.",
  alternates: {
    canonical: "https://www.yalasafari.online/safari",
  },
  openGraph: {
    title: "Compare Yala Safari Packages: Morning, Evening & Tailor-Made | Yala Safari Jeeps",
    description: "Compare Yala safari packages by start time, duration and pickup: Morning Safari 5:30 AM, Evening Safari 2:30 PM, or a Tailor-Made private jeep safari in Yala National Park.",
    url: "https://www.yalasafari.online/safari",
    siteName: "Yala Safari Jeeps",
    locale: "en_US",
    type: "website",
  },
};

export default function SafariPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow w-full">
        {/* 1. Safari Packages Hero */}
        <SafariPackagesHero />

        {/* 2. Safari Introduction */}
        <SafariIntro />

        {/* 3. Safari Types List */}
        <SafariTypesList />

        {/* Mirissa and Galle guests */}
        <section className="bg-warm-sand px-4 md:px-8 pb-16">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-deep-charcoal/80 text-base md:text-lg mb-4">
              Staying in Mirissa? We pick you up from your Mirissa hotel for a
              morning or evening Yala safari — about 2 hours each way.
            </p>
            <Link
              href="/yala-safari-from-mirissa"
              className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-sunset-gold px-6 py-3 font-bold text-white hover:opacity-90 transition-opacity"
            >
              Yala Safari from Mirissa →
            </Link>
            <p className="text-deep-charcoal/80 text-base md:text-lg mt-8 mb-4">
              Staying in Galle? We pick you up from your Galle hotel for an
              evening Yala safari day trip, or a morning safari with a night
              near Yala — about 3 to 3.5 hours each way.
            </p>
            <Link
              href="/yala-safari-from-galle"
              className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-sunset-gold px-6 py-3 font-bold text-white hover:opacity-90 transition-opacity"
            >
              Yala Safari from Galle →
            </Link>
            <p className="text-deep-charcoal/80 text-base md:text-lg mt-8 mb-4">
              Still choosing a park? Compare leopards and variety in Yala
              with elephants and open grassland in Udawalawe.
            </p>
            <Link
              href="/yala-vs-udawalawe"
              className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-sunset-gold px-6 py-3 font-bold text-white hover:opacity-90 transition-opacity"
            >
              Yala vs Udawalawe →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
