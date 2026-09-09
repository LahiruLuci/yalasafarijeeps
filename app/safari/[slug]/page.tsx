import { notFound } from "next/navigation";
import { safariPackages, getSafariBySlug } from "@/lib/safariData";
import SafariDetailHero from "@/components/sections/SafariDetailHero";
import SafariDetailDescription from "@/components/sections/SafariDetailDescription";
import SafariGallery from "@/components/sections/SafariGallery";
import SafariBookingCTA from "@/components/sections/SafariBookingCTA";

// Generate static params for all known slugs
export async function generateStaticParams() {
  return safariPackages.map((pkg) => ({ slug: pkg.slug }));
}

// Generate SEO metadata dynamically per safari
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const safari = getSafariBySlug(slug);
  if (!safari) return {};

  const titleMap: Record<string, string> = {
    'morning': 'Morning Yala Safari Jeep Tour | Yala Safari Jeeps',
    'evening': 'Evening Yala Safari Jeep Tour | Yala Safari Jeeps',
    'tailor-made': 'Tailor-Made Yala Safari | Private Safari Experience'
  };

  const metaDescriptionMap: Record<string, string> = {
    'morning': 'Book a 5-hour Morning Yala Safari from 5:30 AM to 10:30 AM with a private 4x4 jeep, local pickup support and wildlife viewing in Yala National Park.',
    'evening': 'Explore Yala National Park from 2:30 PM to 6:00 PM on a private Evening Yala Safari, with golden-hour wildlife viewing and local pickup support.',
    'tailor-made': 'Plan a Tailor-Made Yala Safari around your schedule, group and wildlife interests with a private 4x4 jeep and flexible safari planning.'
  };

  const seoTitle = titleMap[slug] || safari.title;
  const metaDescription = metaDescriptionMap[slug] || safari.description;

  return {
    title: seoTitle,
    description: metaDescription,
    alternates: {
      canonical: `https://yalasafarijeeps.com/safari/${slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: safari.longDescription.slice(0, 160),
      url: `https://yalasafarijeeps.com/safari/${slug}`,
      siteName: "Yala Safari Jeeps",
      locale: "en_US",
      type: "article",
      images: [
        {
          url: safari.heroImage,
          width: 1200,
          height: 630,
          alt: `${safari.title} Expedition`,
        },
      ],
    },
  };
}

export default async function SafariDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const safari = getSafariBySlug(slug);

  if (!safari) notFound();

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow w-full">
        {/* 1. Individual Safari Hero */}
        <SafariDetailHero safari={safari} />

        {/* 2. Safari Detail Description */}
        <SafariDetailDescription safari={safari} />

        {/* 3. Safari Gallery */}
        <SafariGallery safari={safari} />

        {/* 4. Booking CTA */}
        <SafariBookingCTA safari={safari} />
      </main>
    </div>
  );
}
