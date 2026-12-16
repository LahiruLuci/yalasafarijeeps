import BookingHero from "@/components/sections/BookingHero";
import BookingForm from "@/components/sections/BookingForm";
import HowBookingWorks from "@/components/sections/HowBookingWorks";
import BookingFAQ from "@/components/sections/BookingFAQ";
import FinalBookingCTA from "@/components/sections/FinalBookingCTA";
import Testimonials from "@/components/sections/Testimonials";

export const metadata = {
  title: "Book a Yala Safari: Morning, Evening or Tailor-Made",
  description: "Book your Yala safari online: choose morning, evening or tailor-made, send your date and pickup hotel, and we confirm availability by WhatsApp. No payment needed to enquire.",
  alternates: {
    canonical: "https://www.yalasafari.online/booking",
  },
  openGraph: {
    title: "Book a Yala Safari: Morning, Evening or Tailor-Made | Yala Safari Jeeps",
    description: "Book your Yala safari online: choose morning, evening or tailor-made, send your date and pickup hotel, and we confirm availability by WhatsApp. No payment needed to enquire.",
    url: "https://www.yalasafari.online/booking",
    siteName: "Yala Safari Jeeps",
    locale: "en_US",
    type: "website",
  },
};

const safariTypeMap: Record<string, string> = {
  "morning": "Morning Safari",
  "evening": "Evening Safari",
  "tailor-made": "Tailor-Made Safari",
  "special": "Tailor-Made Safari"
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const resolvedParams = await searchParams;
  const type = resolvedParams.type;
  const initialPackage = type ? safariTypeMap[type] : "";

  return (
    <>
      {/* 1. Booking Page Hero */}
      <BookingHero />

      {/* 2. Direct Booking Form Section with Trust Card */}
      <BookingForm initialPackage={initialPackage} />

      {/* 3. How Booking Works */}
      <HowBookingWorks />

      {/* 4. Guest Testimonials for Social Proof */}
      <Testimonials />

      {/* 5. FAQ Section */}
      <BookingFAQ />

      {/* 6. Final Engagement CTA */}
      <FinalBookingCTA />
    </>
  );
}
