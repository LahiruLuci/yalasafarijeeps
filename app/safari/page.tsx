import SafariPackagesHero from "@/components/sections/SafariPackagesHero";
import SafariIntro from "@/components/sections/SafariIntro";
import SafariTypesList from "@/components/sections/SafariTypesList";

export const metadata = {
  title: "Yala Safari Packages",
  description: "Compare Morning, Evening and Tailor-Made Yala safari options with private jeep arrangements, local pickup support and direct booking for Yala National Park.",
  alternates: {
    canonical: "https://www.yalasafari.online/safari",
  },
  openGraph: {
    title: "Yala Safari Packages | Morning, Evening & Tailor-Made",
    description: "Compare morning, evening, and tailor-made custom Yala safari jeep packages with private 4x4 and hotel pickup.",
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
