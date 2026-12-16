import SafariPackagesHero from "@/components/sections/SafariPackagesHero";
import SafariIntro from "@/components/sections/SafariIntro";
import SafariTypesList from "@/components/sections/SafariTypesList";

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

        {/* More sections to follow */}
      </main>
    </div>
  );
}
