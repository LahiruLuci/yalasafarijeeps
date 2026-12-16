import { Metadata } from "next";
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
