import { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/sections/Hero";
import SafariPackages from "@/components/sections/SafariPackages";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import AboutPreview from "@/components/sections/AboutPreview";
import WildlifeExperiences from "@/components/sections/WildlifeExperiences";
import FeaturedTours from "@/components/sections/FeaturedTours";
import TravelJournal from "@/components/sections/TravelJournal";
import StaySection from "@/components/sections/StaySection";
import Testimonials from "@/components/sections/Testimonials";
import BookingCTA from "@/components/sections/BookingCTA";
import ContactPreview from "@/components/sections/ContactPreview";

export const metadata: Metadata = {
  title: {
    absolute: "Private Yala Safari Jeep Tours | Yala Safari Jeeps",
  },
  description: "Book a private Yala safari jeep direct with Yala Safari Jeeps. Morning, evening and tailor-made safaris in Yala National Park with hotel pickup and WhatsApp confirmation.",
  alternates: {
    canonical: "https://www.yalasafari.online",
  },
  openGraph: {
    title: "Private Yala Safari Jeep Tours | Yala Safari Jeeps",
    description: "Book a private Yala safari jeep direct with Yala Safari Jeeps. Morning, evening and tailor-made safaris in Yala National Park with hotel pickup and WhatsApp confirmation.",
    url: "https://www.yalasafari.online",
    siteName: "Yala Safari Jeeps",
    locale: "en_US",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <SafariPackages />
      {/* Mirissa and Galle guests */}
      <section className="bg-warm-sand px-4 md:px-8 pb-16 -mt-4">
        <div className="max-w-4xl mx-auto rounded-3xl border border-deep-charcoal/10 bg-soft-beige px-6 py-8 md:px-10 text-center shadow-sm">
          <p className="text-sunset-gold font-extrabold text-xs tracking-[0.3em] uppercase mb-3">
            Staying in Mirissa?
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-deep-charcoal mb-3">
            From whale water to leopard country
          </h2>
          <p className="text-deep-charcoal/75 text-base md:text-lg mb-6 max-w-2xl mx-auto">
            We pick you up from your Mirissa hotel for a private morning or
            evening Yala safari — about 140 km, roughly 2 hours each way.
          </p>
          <Link
            href="/yala-safari-from-mirissa"
            className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-sunset-gold px-6 py-3 font-bold text-white hover:opacity-90 transition-opacity"
          >
            See the Mirissa day plan →
          </Link>
        </div>
        <div className="max-w-4xl mx-auto rounded-3xl border border-deep-charcoal/10 bg-soft-beige px-6 py-8 md:px-10 text-center shadow-sm mt-6">
          <p className="text-sunset-gold font-extrabold text-xs tracking-[0.3em] uppercase mb-3">
            Staying in Galle?
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-deep-charcoal mb-3">
            Fort walls in the morning, leopard country by afternoon
          </h2>
          <p className="text-deep-charcoal/75 text-base md:text-lg mb-6 max-w-2xl mx-auto">
            We pick you up from your Galle hotel for a private evening Yala
            safari day trip, or a morning safari with a night near Yala —
            about 180 km, roughly 3 to 3.5 hours each way.
          </p>
          <Link
            href="/yala-safari-from-galle"
            className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-sunset-gold px-6 py-3 font-bold text-white hover:opacity-90 transition-opacity"
          >
            See the Galle day plan →
          </Link>
        </div>
        <div className="max-w-4xl mx-auto rounded-3xl border border-deep-charcoal/10 bg-soft-beige px-6 py-8 md:px-10 text-center shadow-sm mt-6">
          <p className="text-sunset-gold font-extrabold text-xs tracking-[0.3em] uppercase mb-3">
            Yala or Udawalawe?
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-deep-charcoal mb-3">
            Leopard country or elephant plains
          </h2>
          <p className="text-deep-charcoal/75 text-base md:text-lg mb-6 max-w-2xl mx-auto">
            Our honest comparison: leopards and variety in Yala, elephants
            and open grassland in Udawalawe — and which park fits your trip.
          </p>
          <Link
            href="/yala-vs-udawalawe"
            className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-sunset-gold px-6 py-3 font-bold text-white hover:opacity-90 transition-opacity"
          >
            Compare Yala vs Udawalawe →
          </Link>
        </div>
      </section>
      <WhyChooseUs />
      <AboutPreview />
      <WildlifeExperiences />
      <FeaturedTours />
      <TravelJournal />
      <StaySection />
      <Testimonials />
      <BookingCTA />
      <ContactPreview />
    </>
  );
}
