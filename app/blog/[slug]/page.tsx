import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { blogPosts } from "@/lib/blogData";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import brandLogo from "@/public/images/logo-new.webp";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.id,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) {
    return {
      title: "Guide Not Found",
      description: "The requested Yala safari guide could not be found.",
      alternates: {
        canonical: "https://www.yalasafari.online/blog",
      },
    };
  }

  const seoTitle =
    slug === "yala-national-park-safari-guide"
      ? "Yala National Park Safari Guide | Jeep Safari, Wildlife & Travel Tips"
      : slug === "morning-vs-evening-yala-safari"
        ? "Morning vs Evening Yala Safari: Which Should You Choose?"
        : slug === "best-time-to-visit-yala-national-park"
          ? "Best Time to Visit Yala National Park: Month-by-Month Guide"
          : slug === "yala-safari-cost"
            ? "Yala Safari Cost: Jeep, Park Tickets & Fees Explained"
            : post.title;

  const seoDescription =
    slug === "yala-national-park-safari-guide"
      ? "Plan your Yala National Park safari with practical tips on jeep safaris, wildlife, morning and evening tours, park entry, what to bring, where to stay and booking."
      : slug === "morning-vs-evening-yala-safari"
        ? "Compare morning and evening Yala safaris, including safari times, weather, photography, wildlife activity and travel planning, to choose the right option for your visit."
        : slug === "best-time-to-visit-yala-national-park"
          ? "Discover the best time to visit Yala National Park with a month-by-month guide to weather, wildlife conditions, crowds, safari planning and seasonal travel tips."
          : slug === "yala-safari-cost"
            ? "Understand Yala safari costs, including jeep charges, park entrance tickets, group size, safari duration, pickup costs and what to check before booking."
            : post.description;

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: `https://www.yalasafari.online${post.slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: `https://www.yalasafari.online${post.slug}`,
      siteName: "Yala Safari Jeeps",
      locale: "en_US",
      type: "article",
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-20 text-center">
          <h1 className="text-4xl font-extrabold text-deep-charcoal mb-6">Guide Not Found</h1>
          <p className="text-safari-brown/80 text-lg mb-8">
            The Yala safari guide you are looking for does not exist or has been moved.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-3 px-8 py-4 bg-sunset-gold text-deep-charcoal font-black text-sm tracking-widest uppercase rounded-full shadow-xl hover:shadow-[0_0_50px_rgba(208,122,63,0.4)] transition-all duration-300 transform hover:-translate-y-1"
          >
            View All Yala Guides
          </Link>
        </div>
      </main>
    );
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [`https://www.yalasafari.online${post.image}`],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.yalasafari.online${post.slug}`,
    },
    publisher: {
      "@type": "Organization",
      name: "Yala Safari Jeeps",
      logo: {
        "@type": "ImageObject",
        url: new URL(brandLogo.src, "https://www.yalasafari.online").href,
      },
    },
  };

  const isGuide = slug === "yala-national-park-safari-guide";
  const isComparison = slug === "morning-vs-evening-yala-safari";
  const isBestTime = slug === "best-time-to-visit-yala-national-park";
  const isCost = slug === "yala-safari-cost";

  // FAQPage schema mirrors the visible FAQ sections on these three guides verbatim.
  const faqBySlug: Record<string, { question: string; answer: string }[]> = {
    "morning-vs-evening-yala-safari": [
      { question: "Which is better, morning or evening safari in Yala?", answer: "Neither is objectively better. The right choice depends on your schedule, interests and the kind of experience you want. Both offer different conditions and possible wildlife encounters." },
      { question: "What time does the morning Yala safari start?", answer: "The Morning Safari runs from 5:30 AM to 10:30 AM. Exact pickup time depends on your accommodation location." },
      { question: "What time does the evening Yala safari start?", answer: "The Evening Safari runs from 2:30 PM to 6:00 PM." },
      { question: "Is morning better for seeing leopards?", answer: "Leopards are wild animals and their movement cannot be predicted. Sighting possibilities exist during both morning and evening safaris, but neither can guarantee a leopard encounter." },
      { question: "Can you see elephants during an evening safari?", answer: "Yes. Elephants and other wildlife may be encountered during either safari period depending on natural movement and park conditions." },
      { question: "Which safari is better for photography?", answer: "Both offer different light conditions. Morning safaris provide softer early light. Evening safaris cover the afternoon and golden-hour period. Success also depends on wildlife location, vehicle position, vegetation and weather." },
      { question: "Which safari is better with children?", answer: "It depends on the children. Families comfortable with early starts may prefer the morning safari. Families who find very early starts difficult may prefer the evening option. Consider sleep schedules, heat, duration and travel plans." },
      { question: "How long are morning and evening safaris?", answer: "The Morning Safari runs from 5:30 AM to 10:30 AM. The Evening Safari runs from 2:30 PM to 6:00 PM. Pickup and travel time should be considered separately." },
      { question: "Can I book both a morning and evening safari?", answer: "Yes, if your schedule and budget allow. Separate booking and entry arrangements may apply. Doing both does not guarantee additional wildlife sightings." },
    ],
    "best-time-to-visit-yala-national-park": [
      { question: "What is the best month to visit Yala National Park?", answer: "There is no single best month for every traveller. Drier months can offer easier safari planning, while greener months can offer different landscapes and photography conditions. The right month depends on your priorities, schedule and tolerance for different weather." },
      { question: "Can you visit Yala all year?", answer: "Yala can offer safari experiences throughout much of the year, but access and conditions can change. Always confirm current park access and operational information before travelling." },
      { question: "Is Yala good in January?", answer: "January can offer rewarding safari conditions, though weather may vary. It is a popular travel month, so visitor numbers can be higher. Safari quality depends on current conditions rather than the calendar month alone." },
      { question: "Is Yala good in August?", answer: "August can be busy and may offer dry conditions. High visitor numbers have been recorded in some years. It can be a good time to visit, but early booking and crowd levels should be considered." },
      { question: "Does Yala close in September?", answer: "Closure and access arrangements can change by year and park-management needs. Visitors should check current official information rather than relying on old fixed closure schedules. Always confirm access before travelling." },
      { question: "What is the rainy season in Yala?", answer: "Yala's rainfall patterns are influenced by monsoon periods, but the timing and intensity vary year to year. Wetter months can include periods with rain and greener landscapes. Safari conditions remain possible, but travel plans should allow flexibility." },
      { question: "What is the best time to see leopards?", answer: "There is no guaranteed leopard season. Leopards are wild animals and their movement depends on natural conditions. Sighting possibilities exist throughout the year, but no month can promise a leopard encounter." },
      { question: "When is Yala least crowded?", answer: "Shoulder periods may see fewer visitors, but crowd levels change year to year. Quieter periods do not automatically guarantee better wildlife sightings. Check current booking patterns when planning." },
      { question: "Is morning or evening better in the dry season?", answer: "Both can work well in the dry season. Morning safaris offer cooler early conditions. Evening safaris offer afternoon and golden-hour light. The best choice depends on your schedule and interests. Compare morning and evening safaris." },
      { question: "Should I book Yala safari in advance?", answer: "Booking in advance is useful during peak periods. During quieter months, last-minute arrangements may be possible, but confirm availability before travelling. Use the booking page or contact page." },
    ],
    "yala-safari-cost": [
      { question: "How much does a Yala safari cost?", answer: "There is no single fixed price. The total depends on the safari jeep or service charge, park entrance fees, group size, safari duration, pickup arrangements and any optional arrangements. Request a current quotation for accurate pricing." },
      { question: "Is the Yala safari price per person or per jeep?", answer: "The safari jeep or service charge is usually per vehicle, while government park entrance fees are typically calculated per visitor. Always ask for a clear quotation breakdown so you understand both parts." },
      { question: "Are Yala National Park entrance tickets included?", answer: "Park entrance tickets may be separate from the safari jeep or service charge unless explicitly included in a confirmed quotation. Always confirm what is included before booking." },
      { question: "How much is the Yala National Park entrance fee?", answer: "Official park fees are set by the Department of Wildlife Conservation and can change. Confirm the current official charges when planning your visit. The safari team can assist with understanding the entry process." },
      { question: "Do children pay for Yala National Park?", answer: "Official child entrance categories and fees should be confirmed using the current Department of Wildlife Conservation fee schedule. For company or service pricing, ask the team directly about child arrangements when requesting a quotation." },
      { question: "Does hotel pickup cost extra?", answer: "Pickup availability depends on your accommodation location and the safari package. Nearby pickup may be included depending on the service arrangement. Distant transfers may require separate arrangements. Confirm pickup details before booking." },
      { question: "Is a private Yala safari more expensive?", answer: "Private safaris involve your own vehicle and group arrangement, which can differ from shared options. Whether it is more expensive depends on the quotation, group size and what is included. Compare the total value rather than only the lowest price." },
      { question: "Is morning safari more expensive than evening safari?", answer: "Pricing depends on the operator and quotation. The Morning Safari has a longer current duration, which can affect the total service charge. Compare the included duration, inclusions and total cost rather than assuming one is automatically cheaper." },
      { question: "Can I pay for a Yala safari in LKR?", answer: "Quotations may be presented in LKR or another agreed currency. Confirm the accepted payment currency with the safari team before booking. Exchange rates can change, so agree on the currency in advance." },
      { question: "How can I get an exact Yala safari quotation?", answer: "Use the booking page or contact page to share your travel date, group size, safari preference and pickup location. The team can then provide a current quotation based on your requirements." },
    ],
  };
  const pageFaqs = faqBySlug[slug];
  const faqJsonLd = pageFaqs
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: pageFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  return (
    <main className="min-h-screen bg-white">
      <BreadcrumbSchema />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Article Header / Hero */}
      <section className="pt-24 md:pt-32 pb-10 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-safari-brown/70">
              <li>
                <Link href="/" className="hover:text-sunset-gold transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-safari-brown/40">
                <span className="mx-1">/</span>
              </li>
              <li>
                <Link href="/blog" className="hover:text-sunset-gold transition-colors">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="text-safari-brown/40">
                <span className="mx-1">/</span>
              </li>
              <li className="text-deep-charcoal font-medium" aria-current="page">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <span className="text-sunset-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-deep-charcoal mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-lg text-safari-brown/80 font-medium leading-relaxed">
              {post.description}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-8 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="pb-20 md:pb-32">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <div className="prose prose-lg prose-safari max-w-none">
            <p className="text-lg text-safari-brown/80 font-medium leading-relaxed mb-10 text-xl">
              Plan your Yala National Park safari with practical information on safari times, wildlife, park entry, what to bring, where to stay and how to book.
            </p>

            {isGuide && (
              <>
                {/* Quick Summary Box */}
                <div className="bg-warm-sand/25 border border-warm-sand/60 rounded-3xl p-8 md:p-10 mb-14">
                  <h2 className="text-2xl font-extrabold text-deep-charcoal mb-6">
                    Yala Safari at a Glance
                  </h2>
                  <ul className="space-y-3 text-safari-brown/80 font-medium">
                    <li className="flex justify-between gap-4 py-2 border-b border-warm-sand/40">
                      <span className="font-bold text-deep-charcoal">Location</span>
                      <span>Southern / southeastern Sri Lanka</span>
                    </li>
                    <li className="flex justify-between gap-4 py-2 border-b border-warm-sand/40">
                      <span className="font-bold text-deep-charcoal">Park size</span>
                      <span>Approximately 979 km²</span>
                    </li>
                    <li className="flex justify-between gap-4 py-2 border-b border-warm-sand/40">
                      <span className="font-bold text-deep-charcoal">Safari style</span>
                      <span>4x4 jeep wildlife safari</span>
                    </li>
                    <li className="flex justify-between gap-4 py-2 border-b border-warm-sand/40">
                      <span className="font-bold text-deep-charcoal">Morning Safari</span>
                      <span>5:30 AM – 10:30 AM</span>
                    </li>
                    <li className="flex justify-between gap-4 py-2 border-b border-warm-sand/40">
                      <span className="font-bold text-deep-charcoal">Evening Safari</span>
                      <span>2:30 PM – 6:00 PM</span>
                    </li>
                    <li className="flex justify-between gap-4 py-2 border-b border-warm-sand/40">
                      <span className="font-bold text-deep-charcoal">Other option</span>
                      <span>Tailor-Made Safari</span>
                    </li>
                    <li className="flex justify-between gap-4 py-2 border-b border-warm-sand/40">
                      <span className="font-bold text-deep-charcoal">Possible wildlife</span>
                      <span>Leopards, elephants, deer, buffalo, crocodiles, monkeys and birdlife</span>
                    </li>
                    <li className="flex justify-between gap-4 py-2 border-b border-warm-sand/40">
                      <span className="font-bold text-deep-charcoal">Wildlife sightings</span>
                      <span>Dependent on natural conditions; not guaranteed</span>
                    </li>
                    <li className="flex justify-between gap-4 py-2 border-b border-warm-sand/40">
                      <span className="font-bold text-deep-charcoal">Park entry</span>
                      <span>Subject to Department of Wildlife Conservation rules, permits and applicable fees</span>
                    </li>
                    <li className="flex justify-between gap-4 py-2">
                      <span className="font-bold text-deep-charcoal">Jeep requirement</span>
                      <span>Use appropriately licensed safari arrangements in line with current DWC / SLTDA requirements</span>
                    </li>
                  </ul>
                </div>

                <h2 id="what-is-a-yala-safari" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What Is a Yala National Park Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  A Yala National Park safari is a guided wildlife experience in one of Sri Lanka&apos;s most well-known national parks. Visitors explore the park in 4x4 safari jeeps with an experienced driver who knows the local terrain and wildlife movement patterns. Safaris take place under the rules and permit system of the Department of Wildlife Conservation.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Wildlife sightings depend on natural animal movement, weather conditions and the time of day. There are no guarantees of seeing specific animals, but Yala is known for its Sri Lankan leopard population, elephants, deer, birdlife and other species.
                </p>

                <h2 id="about-yala" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  About Yala National Park
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala National Park covers approximately 979 km² in the southern and southeastern part of Sri Lanka. The park includes scrub, forest, open grassland, water bodies, rocky formations and coastal environments. This variety of habitats supports a wide range of wildlife, making Yala one of Sri Lanka&apos;s most visited national parks.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Access to the park is controlled under Department of Wildlife Conservation rules. Visitor areas, routes and conditions can change depending on conservation needs, weather, management decisions and current park operations.
                </p>

                <h2 id="wildlife" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What Wildlife Can You See on a Yala Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala National Park is known for its Sri Lankan leopard population, Asian elephants, spotted deer, sambar deer, wild buffalo, crocodiles, monkeys, wild boar and a wide variety of birdlife. The park&apos;s mix of dry-zone forest, grassland and wetland areas supports a diverse range of species.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Wildlife sightings depend on nature, weather, animal movement and park conditions. There is no guarantee of seeing any specific animal during a safari.
                </p>

                <h2 id="leopards" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Can You See Leopards in Yala National Park?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala is well known for its Sri Lankan leopard population. Leopards are wild animals, and sightings are possible but never guaranteed. Drivers choose routes based on current park conditions, recent wildlife activity and their local knowledge of Yala. Even with careful planning, leopard sightings depend on natural animal movement.
                </p>

                <h2 id="morning-or-evening" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Morning or Evening Yala Safari: Which Should You Choose?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala safaris generally operate in two fixed time windows: morning and evening. Both offer different temperatures, light conditions and wildlife behaviour. Which one suits you best depends on your schedule, interests and the kind of experience you want.
                </p>

                <h3 id="morning-safari" className="text-2xl font-extrabold text-deep-charcoal mt-12 mb-4">
                  Morning Safari
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The Morning Safari runs from 5:30 AM to 10:30 AM. The early hours can be cooler and quieter, with sunrise creating softer light that many visitors appreciate for photography. Wildlife activity can vary, and mornings may offer different sightings compared with later in the day.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  <Link href="/safari/morning" className="text-sunset-gold font-bold hover:underline">
                    View Morning Safari details
                  </Link>
                </p>

                <h3 id="evening-safari" className="text-2xl font-extrabold text-deep-charcoal mt-12 mb-4">
                  Evening Safari
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The Evening Safari runs from 2:30 PM to 6:00 PM. This session covers the cooler afternoon and golden-hour period. The light and atmosphere change as the afternoon progresses, and wildlife behaviour often shifts accordingly.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  <Link href="/safari/evening" className="text-sunset-gold font-bold hover:underline">
                    View Evening Safari details
                  </Link>
                </p>

                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  For a fuller comparison of timing, atmosphere and practical considerations, read our dedicated guide:
                  {" "}
                  <Link href="/blog/morning-vs-evening-yala-safari" className="text-sunset-gold font-bold hover:underline">
                    Morning vs Evening Yala Safari
                  </Link>.
                </p>

                <h2 id="tailor-made-safari" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Want a More Flexible Yala Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  If neither fixed time window suits your plans, a Tailor-Made Yala Safari can be arranged around your preferred schedule, group size and interests. Final arrangements remain subject to park regulations, operating conditions and availability.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  <Link href="/safari/tailor-made" className="text-sunset-gold font-bold hover:underline">
                    Learn more about Tailor-Made Yala Safaris
                  </Link>
                </p>

                <h2 id="how-a-safari-works" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  How Does a Yala Jeep Safari Work?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  A typical Yala safari follows a straightforward process:
                </p>
                <ol className="list-decimal pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>Choose a safari option and confirm your preferred date.</li>
                  <li>Share your pickup location and group details.</li>
                  <li>Meet your safari jeep and driver at the agreed place and time.</li>
                  <li>Travel to the park entrance and complete the entry process.</li>
                  <li>Enter the park and begin the safari with your driver.</li>
                  <li>Explore routes based on park conditions, wildlife activity and local knowledge.</li>
                  <li>Exit the park after the safari period and return to your accommodation.</li>
                </ol>

                <h2 id="park-entry-tickets" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Yala National Park Entry Tickets and Fees
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala National Park entry is subject to Department of Wildlife Conservation rules, permits and fees. Safari jeep services and park entrance tickets are separate arrangements unless park entry is explicitly included in a confirmed quotation.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The safari team can assist with the park entry process, but visitors should confirm exactly what is included before booking.
                </p>

                <h2 id="park-conditions" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Check Current Yala Park Conditions Before Your Visit
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Park access, routes and visitor areas can change depending on weather, conservation needs, drought, flooding or management decisions. Recent conditions have shown that access can vary from season to season. Visitors should check current conditions before travelling. The safari team can confirm operational information during booking where possible.
                </p>

                <h2 id="what-to-bring" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What Should You Bring on a Yala Safari?
                </h2>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>Comfortable light clothing</li>
                  <li>Hat and sun protection</li>
                  <li>Sunscreen</li>
                  <li>Water</li>
                  <li>Camera and/or binoculars</li>
                  <li>Phone and power bank</li>
                  <li>Any personal medication</li>
                  <li>A light layer for early morning or evening coolness</li>
                  <li>A small bag for personal items</li>
                </ul>

                <h2 id="what-to-wear" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What Should You Wear on a Yala Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Wear comfortable breathable clothing and practical footwear. A hat and sun protection are useful, especially on morning safaris. For early departures, a light jacket or layer can help with the cooler morning temperature.
                </p>

                <h2 id="photography" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Photography Tips for a Yala Safari
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Prepare camera settings before entering the park. Use zoom rather than approaching wildlife. Protect equipment from dust and keep movement controlled. Morning and evening light can vary, so check conditions before your safari.
                </p>

                <h2 id="safari-etiquette" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Responsible Wildlife Viewing in Yala
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  A respectful approach helps protect the park and its animals. Simple guidelines include:
                </p>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>Follow park and driver instructions at all times.</li>
                  <li>Keep noise low when near wildlife.</li>
                  <li>Do not feed animals.</li>
                  <li>Do not throw litter.</li>
                  <li>Avoid pressuring animals for photographs.</li>
                  <li>Respect park rules and guidance from your driver.</li>
                </ul>

                <h2 id="where-to-stay" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Where to Stay Near Yala National Park
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Many visitors stay in the Tissamaharama, Kirinda or nearby Yala area depending on their itinerary. The website also contains accommodation information for several options, including Uga Chena Huts Yala, Cinnamon Wild Yala, Jetwing Yala and Leopard Trails Yala.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  <Link href="/stay" className="text-sunset-gold font-bold hover:underline">
                    View Places to Stay near Yala
                  </Link>
                </p>

                <h2 id="pickup" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Yala Safari Hotel Pickup and Meeting Arrangements
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Complimentary local hotel pickup and drop-off is available for selected nearby areas. Exact pickup availability depends on your accommodation location and the safari package.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  If you are unsure whether your hotel or stay is covered, contact the team directly through the{" "}
                  <Link href="/contact" className="text-sunset-gold font-bold hover:underline">
                    Contact page
                  </Link>{" "}
                  or{" "}
                  <Link href="/booking" className="text-sunset-gold font-bold hover:underline">
                    booking page
                  </Link>{" "}
                  before confirming your safari.
                </p>

                <h2 id="how-long-to-plan" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  How Long Does a Yala Safari Take?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The main safari durations offered are:
                </p>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>Morning Safari: 5:30 AM – 10:30 AM</li>
                  <li>Evening Safari: 2:30 PM – 6:00 PM</li>
                  <li>Tailor-Made Safari: Flexible according to confirmed arrangements</li>
                </ul>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Pickup and travel time to the park should also be considered separately depending on where you are staying.
                </p>

                <h2 id="best-time-to-visit" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  When Is the Best Time for a Yala Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Conditions in Yala vary through the year depending on rainfall, temperature, vegetation, water availability and wildlife movement. There is no single &quot;best&quot; month that suits every traveller.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  For a more detailed look at seasonal differences, see our planned guide:
                  {" "}
                  <Link href="/blog/best-time-to-visit-yala-national-park" className="text-sunset-gold font-bold hover:underline">
                    Best Time to Visit Yala National Park
                  </Link>.
                </p>

                <h2 id="cost" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  How Much Does a Yala Safari Cost?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Safari costs depend on several components, including the jeep or service arrangement, group size, duration, park entrance fees, pickup requirements and any optional arrangements. Because these factors vary, visitors should request a current quotation for accurate pricing.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  <Link href="/booking" className="text-sunset-gold font-bold hover:underline">
                    Request a booking enquiry
                  </Link>{" "}
                  or read our planned cost guide:
                  {" "}
                  <Link href="/blog/yala-safari-cost" className="text-sunset-gold font-bold hover:underline">
                    Yala Safari Cost Guide
                  </Link>.
                </p>

                <h2 id="from-ella" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Travelling to Yala From Other Parts of Sri Lanka
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Many travellers include Yala while visiting southern or central Sri Lanka. Ella is a common starting point for safari planning. For practical journey planning from Ella, see our planned guide:
                  {" "}
                  <Link href="/blog/yala-safari-from-ella" className="text-sunset-gold font-bold hover:underline">
                    Ella to Yala Safari Guide
                  </Link>.
                </p>

                <h2 id="private-safari" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Why Choose a Private Yala Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  A private Yala safari jeep allows your group to travel together with direct communication and simpler coordination. Private arrangements can be suitable for couples, families and small groups who want a more personal safari experience.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  <Link href="/safari" className="text-sunset-gold font-bold hover:underline">
                    Explore Safari Options
                  </Link>
                </p>

                <h2 id="faq" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Yala Safari FAQs
                </h2>

                <h3 id="faq-worth-it" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is Yala National Park worth visiting?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala is one of Sri Lanka&apos;s most well-known wildlife destinations. Whether it suits you depends on your interests, expectations and wildlife travel experience. The park offers diverse landscapes and the chance to observe Sri Lankan wildlife in a natural setting.
                </p>

                <h3 id="faq-wildlife-guaranteed" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is wildlife guaranteed?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  No. Yala is a natural ecosystem, and wildlife sightings depend on animal movement, weather, park conditions and many other factors. No operator can guarantee sightings of specific species.
                </p>

                <h3 id="faq-leopards" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Can I see leopards in Yala?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Leopards are present in Yala, and sightings are possible. However, they are wild animals and their movement cannot be predicted. Any leopard sighting depends on natural conditions and cannot be guaranteed.
                </p>

                <h3 id="faq-morning-or-evening" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is morning or evening better for Yala?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Both morning and evening safaris offer different conditions. Morning safaris provide cooler temperatures and sunrise light. Evening safaris cover the afternoon and golden-hour period. The best choice depends on your schedule and interests.
                </p>

                <h3 id="faq-duration" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  How long does a Yala safari take?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The main safari durations offered are the Morning Safari from 5:30 AM to 10:30 AM and the Evening Safari from 2:30 PM to 6:00 PM. Pickup and travel time should be considered separately depending on your accommodation.
                </p>

                <h3 id="faq-tickets-included" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Are Yala National Park entrance tickets included?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Park entrance tickets are subject to Department of Wildlife Conservation fees and are separate from the jeep or service charge unless explicitly included in a confirmed quotation. Always confirm what is included before booking.
                </p>

                <h3 id="faq-children" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Can children join a Yala safari?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Children can join safaris, but the experience depends on their age, comfort with outdoor conditions and ability to follow park guidance. Contact the team if you have specific questions about family arrangements.
                </p>

                <h3 id="faq-what-to-bring" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  What should I bring on a Yala safari?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Bring comfortable clothing, a hat, sunscreen, water, camera or binoculars, a phone or power bank, any personal medication and a light layer for early morning or evening coolness.
                </p>

                <h3 id="faq-pickup" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Can I get hotel pickup?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Pickup is available from selected nearby areas depending on the booking and accommodation location. Confirm pickup arrangements when you book or contact the team directly.
                </p>

                <h3 id="faq-booking" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  How do I book a Yala safari?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  You can enquire or book through the{" "}
                  <Link href="/booking" className="text-sunset-gold font-bold hover:underline">
                    booking page
                  </Link>{" "}
                  or reach the team via WhatsApp or the contact page.
                </p>

                {/* Article CTA */}
                <div className="mt-20 pt-16 border-t border-warm-sand/60">
                  <div className="text-center">
                    <span className="text-sunset-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block">
                      Ready to Plan Your Safari?
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mb-6 leading-tight">
                      Choose Your Yala Safari Experience
                    </h2>
                    <p className="text-lg text-safari-brown/80 font-medium leading-relaxed mb-10 max-w-2xl mx-auto">
                      Explore our morning, evening and tailor-made safari options and send us your travel details when you are ready.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                      <Link
                        href="/safari"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-sunset-gold text-deep-charcoal font-black text-sm tracking-widest uppercase rounded-full shadow-xl hover:shadow-[0_0_50px_rgba(208,122,63,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                      >
                        Explore Safari Options
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                        </svg>
                      </Link>
                      <Link
                        href="/booking"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-deep-charcoal text-white font-black text-sm tracking-widest uppercase rounded-full hover:bg-olive-green transition-all duration-300"
                      >
                        Book Your Safari
                      </Link>
                    </div>
                  </div>
                </div>
              </>
            )}

            {isComparison && (
              <>
                {/* Quick Answer Box */}
                <div className="bg-warm-sand/25 border border-warm-sand/60 rounded-3xl p-8 md:p-10 mb-14">
                  <h2 className="text-2xl font-extrabold text-deep-charcoal mb-6">
                    Morning or Evening Safari? Quick Answer
                  </h2>
                  <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                    Choose the morning safari if you prefer an early start, cooler early hours and morning light, and want to free your afternoon for other plans.
                  </p>
                  <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                    Choose the evening safari if you prefer a later start, want to keep your morning available and enjoy the afternoon and golden-hour period.
                  </p>
                  <p className="text-safari-brown/80 font-medium leading-relaxed">
                    Wildlife behaviour changes daily, and neither option guarantees better sightings on a particular day.
                  </p>
                </div>

                {/* Comparison UI */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                  <div className="bg-white border border-warm-sand/60 rounded-3xl p-8 shadow-sm">
                    <span className="text-sunset-gold font-bold text-xs tracking-[0.3em] uppercase mb-3 block">Morning Safari</span>
                    <h3 className="text-2xl font-extrabold text-deep-charcoal mb-4">5:30 AM – 10:30 AM</h3>
                    <ul className="space-y-3 text-safari-brown/80 font-medium">
                      <li>Approximate duration: 5 hours</li>
                      <li>Cooler early conditions</li>
                      <li>Morning light and sunrise atmosphere</li>
                      <li>Finishes before midday</li>
                      <li>Requires an early start</li>
                    </ul>
                    <Link href="/safari/morning" className="inline-flex items-center gap-2 mt-6 text-sunset-gold font-bold hover:underline">
                      View Morning Safari <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                  <div className="bg-white border border-warm-sand/60 rounded-3xl p-8 shadow-sm">
                    <span className="text-sunset-gold font-bold text-xs tracking-[0.3em] uppercase mb-3 block">Evening Safari</span>
                    <h3 className="text-2xl font-extrabold text-deep-charcoal mb-4">2:30 PM – 6:00 PM</h3>
                    <ul className="space-y-3 text-safari-brown/80 font-medium">
                      <li>Approximate duration: 3.5 hours</li>
                      <li>Afternoon departure</li>
                      <li>Golden-hour and evening light</li>
                      <li>Morning remains available</li>
                      <li>No very early wake-up</li>
                    </ul>
                    <Link href="/safari/evening" className="inline-flex items-center gap-2 mt-6 text-sunset-gold font-bold hover:underline">
                      View Evening Safari <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                <h2 id="what-is-morning-safari" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What Is a Morning Yala Safari Like?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The Morning Safari runs from 5:30 AM to 10:30 AM. Early pickup may be necessary depending on your accommodation. The early hours can be cooler and quieter, with sunrise creating softer light that many visitors appreciate. Wildlife activity can vary, and mornings may offer different sightings compared with later in the day.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  <Link href="/safari/morning" className="text-sunset-gold font-bold hover:underline">View Morning Safari details</Link>
                </p>

                <h2 id="morning-advantages" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Reasons You Might Choose a Morning Safari
                </h2>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>Cooler early conditions are common earlier in the day.</li>
                  <li>Morning light can create attractive photography conditions.</li>
                  <li>The current package lasts around 5 hours, giving more time in the park.</li>
                  <li>It finishes before midday, leaving your afternoon free.</li>
                  <li>It can suit early risers who want to maximise the day.</li>
                </ul>

                <h2 id="morning-considerations" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Things to Consider Before Choosing the Morning Safari
                </h2>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>A very early wake-up may be required.</li>
                  <li>Hotel pickup may need to start before sunrise depending on your location.</li>
                  <li>Weather can still vary, and sightings are not guaranteed.</li>
                  <li>Young children or travellers who dislike early starts may find this demanding.</li>
                </ul>

                <h2 id="evening-safari" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What Is an Evening Yala Safari Like?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The Evening Safari runs from 2:30 PM to 6:00 PM. This session covers the cooler afternoon and golden-hour period. The light and atmosphere change as the afternoon progresses, and wildlife behaviour often shifts accordingly. It can work well for visitors who want to use the morning for another activity or travel.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  <Link href="/safari/evening" className="text-sunset-gold font-bold hover:underline">View Evening Safari details</Link>
                </p>

                <h2 id="evening-advantages" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Reasons You Might Choose an Evening Safari
                </h2>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>No very early wake-up is required.</li>
                  <li>Your morning remains available for other plans or travel.</li>
                  <li>Afternoon and evening light can offer attractive photography conditions.</li>
                  <li>It may fit more easily into some travel schedules.</li>
                  <li>Cooler conditions may develop later depending on weather.</li>
                </ul>

                <h2 id="evening-considerations" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Things to Consider Before Choosing the Evening Safari
                </h2>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>The current package duration is around 3.5 hours, shorter than the morning option.</li>
                  <li>Warmer conditions may occur earlier in the safari depending on the season.</li>
                  <li>Available daylight changes naturally as the afternoon progresses.</li>
                  <li>You will need to plan evening arrangements afterward.</li>
                  <li>Wildlife remains unpredictable regardless of timing.</li>
                </ul>

                <h2 id="wildlife-comparison" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Is Wildlife Better in the Morning or Evening?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  There is no guarantee that one time will provide better wildlife sightings on a particular day. Sightings depend on animal movement, weather, water availability, season, habitat conditions and natural behaviour. Both morning and evening safaris may encounter Sri Lankan leopards, elephants, deer, buffalo, crocodiles, monkeys and birdlife.
                </p>

                <h2 id="leopards" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Is Morning or Evening Better for Seeing Leopards in Yala?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala is well known for its Sri Lankan leopard population. Leopards are wild animals, and sightings are possible but never guaranteed during either safari period. Drivers choose routes based on current park conditions, recent wildlife activity and their local knowledge. Any leopard sighting depends on natural animal movement and cannot be guaranteed.
                </p>

                <h2 id="elephants" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What About Elephants and Other Wildlife?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Elephants and other wildlife may be encountered during either safari period. Movements change depending on natural conditions, water availability and habitat. There is no pattern that guarantees specific species on every drive.
                </p>

                <h2 id="photography" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Morning vs Evening Yala Safari for Photography
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Morning safaris can offer softer early light and changing conditions as the morning progresses. Evening safaris cover the afternoon and golden-hour period, with light changing as the day cools. Photography success also depends on wildlife location, vehicle position, vegetation, weather and camera equipment. Do not guarantee golden-hour photographs.
                </p>

                <h2 id="weather" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Which Safari Is Better for Weather and Temperature?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Morning safaris generally start during cooler early-day conditions. Evening safaris can begin warmer and change as the afternoon progresses. Weather varies throughout the year, so exact conditions cannot be guaranteed. For a broader look at seasonal differences, see our planned guide: <Link href="/blog/best-time-to-visit-yala-national-park" className="text-sunset-gold font-bold hover:underline">Best Time to Visit Yala National Park</Link>.
                </p>

                <h2 id="families" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Morning or Evening Yala Safari With Children?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Families with children who struggle with very early starts may find the evening schedule easier, while families comfortable with early mornings may prefer completing the safari earlier in the day. Consider sleep schedules, heat, safari duration and travel plans when deciding.
                </p>

                <h2 id="couples" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Which Safari Suits Couples and Photographers?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Both options can work well. Morning safaris offer quiet early atmosphere and morning light. Evening safaris offer afternoon and evening atmosphere with changing light. The best choice depends on your schedule, interests and the kind of experience you want.
                </p>

                <h2 id="itinerary" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Which Safari Fits Your Sri Lanka Itinerary Better?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  A morning safari may suit travellers staying nearby the night before. An evening safari may be useful for travellers who already have morning activities or arrive in the area earlier that day. Do not book an evening safari immediately after a long-distance journey without enough buffer time. For journey planning from Ella, see our planned guide: <Link href="/blog/yala-safari-from-ella" className="text-sunset-gold font-bold hover:underline">Ella to Yala Safari Guide</Link>.
                </p>

                <h2 id="where-to-stay" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Where Should You Stay for an Early Morning Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Accommodation near the Yala area, Tissamaharama or Kirinda can make planning easier depending on pickup arrangements. <Link href="/stay" className="text-sunset-gold font-bold hover:underline">View Places to Stay near Yala</Link>.
                </p>

                <h2 id="pickup" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  How Does Hotel Pickup Work?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Pickup depends on your accommodation location and booking details. Morning safari pickup requires earlier coordination, while evening safari pickup occurs later. Exact arrangements should be confirmed before booking. Contact the team through the <Link href="/contact" className="text-sunset-gold font-bold hover:underline">Contact page</Link> or <Link href="/booking" className="text-sunset-gold font-bold hover:underline">booking page</Link>.
                </p>

                <h2 id="decision-guide" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Which Yala Safari Should You Choose?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Choose the morning safari if you prefer an early start, a longer current package, morning light and finishing before midday. Choose the evening safari if you prefer a later start, want to keep your morning available and enjoy afternoon or evening light. If wildlife is your main priority and your schedule allows both, either can work—remember that sightings are unpredictable.
                </p>

                <h2 id="both-safaris" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Should You Do Both Morning and Evening Safaris?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Travellers with enough time may choose different safari periods to experience changing conditions. However, this is not required, does not guarantee additional species, and budget or time should be considered. Separate booking and entry arrangements may apply.
                </p>

                <h2 id="tailor-made" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Need More Flexibility?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  A Tailor-Made Yala Safari may be suitable where travellers have particular timing or preference requirements. Final arrangements remain subject to park regulations, operating conditions and availability. <Link href="/safari/tailor-made" className="text-sunset-gold font-bold hover:underline">Learn more about Tailor-Made Yala Safaris</Link>.
                </p>

                <h2 id="faq" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Morning vs Evening Yala Safari FAQs
                </h2>

                <h3 id="faq-which-is-better" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Which is better, morning or evening safari in Yala?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Neither is objectively better. The right choice depends on your schedule, interests and the kind of experience you want. Both offer different conditions and possible wildlife encounters.
                </p>

                <h3 id="faq-morning-start" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  What time does the morning Yala safari start?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The Morning Safari runs from 5:30 AM to 10:30 AM. Exact pickup time depends on your accommodation location.
                </p>

                <h3 id="faq-evening-start" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  What time does the evening Yala safari start?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The Evening Safari runs from 2:30 PM to 6:00 PM.
                </p>

                <h3 id="faq-morning-leopards" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is morning better for seeing leopards?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Leopards are wild animals and their movement cannot be predicted. Sighting possibilities exist during both morning and evening safaris, but neither can guarantee a leopard encounter.
                </p>

                <h3 id="faq-elephants-evening" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Can you see elephants during an evening safari?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yes. Elephants and other wildlife may be encountered during either safari period depending on natural movement and park conditions.
                </p>

                <h3 id="faq-photography" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Which safari is better for photography?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Both offer different light conditions. Morning safaris provide softer early light. Evening safaris cover the afternoon and golden-hour period. Success also depends on wildlife location, vehicle position, vegetation and weather.
                </p>

                <h3 id="faq-children" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Which safari is better with children?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  It depends on the children. Families comfortable with early starts may prefer the morning safari. Families who find very early starts difficult may prefer the evening option. Consider sleep schedules, heat, duration and travel plans.
                </p>

                <h3 id="faq-duration" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  How long are morning and evening safaris?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The Morning Safari runs from 5:30 AM to 10:30 AM. The Evening Safari runs from 2:30 PM to 6:00 PM. Pickup and travel time should be considered separately.
                </p>

                <h3 id="faq-both" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Can I book both a morning and evening safari?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yes, if your schedule and budget allow. Separate booking and entry arrangements may apply. Doing both does not guarantee additional wildlife sightings.
                </p>

                {/* Article CTA */}
                <div className="mt-20 pt-16 border-t border-warm-sand/60">
                  <div className="text-center">
                    <span className="text-sunset-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block">
                      Choose Your Safari
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mb-6 leading-tight">
                      Morning or Evening — Plan Your Yala Experience
                    </h2>
                    <p className="text-lg text-safari-brown/80 font-medium leading-relaxed mb-10 max-w-2xl mx-auto">
                      Compare our safari options and choose the timing that fits your travel plans.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                      <Link
                        href="/safari/morning"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-sunset-gold text-deep-charcoal font-black text-sm tracking-widest uppercase rounded-full shadow-xl hover:shadow-[0_0_50px_rgba(208,122,63,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                      >
                        Morning Safari
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                        </svg>
                      </Link>
                      <Link
                        href="/safari/evening"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-deep-charcoal text-white font-black text-sm tracking-widest uppercase rounded-full hover:bg-olive-green transition-all duration-300"
                      >
                        Evening Safari
                      </Link>
                    </div>
                    <div className="mt-6">
                      <Link href="/safari" className="text-sunset-gold font-bold hover:underline">
                        View All Safari Options
                      </Link>
                    </div>
                  </div>
                </div>

                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  For broader planning information, read our <Link href="/blog/yala-national-park-safari-guide" className="text-sunset-gold font-bold hover:underline">Yala National Park Safari Guide</Link>.
                </p>
              </>
            )}

            {!isGuide && !isComparison && !isBestTime && (
              <>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  {post.description}
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  This guide is part of the Yala Safari Jeeps travel journal. More articles will be added soon.
                </p>
              </>
            )}

            {isBestTime && (
              <>
                {/* Quick Answer Box */}
                <div className="bg-warm-sand/25 border border-warm-sand/60 rounded-3xl p-8 md:p-10 mb-14">
                  <h2 className="text-2xl font-extrabold text-deep-charcoal mb-6">
                    Best Time to Visit Yala: Quick Answer
                  </h2>
                  <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                    Drier periods can make safari conditions easier to plan and may concentrate wildlife around available water sources, while greener months can offer lush landscapes and different photographic conditions.
                  </p>
                  <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                    Wildlife remains unpredictable, weather varies year to year, crowd levels differ and park conditions may change. There is no single month that guarantees the best experience for every traveller.
                  </p>
                </div>

                <h2 id="understanding-seasons" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Understanding Yala National Park&apos;s Seasons
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala is not divided into four European-style seasons. What matters most is rainfall, temperature and how these affect wildlife movement, vegetation and visitor comfort. The park sits in Sri Lanka&apos;s dry zone, so conditions here do not always match the southwest coast or central highlands.
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Broadly, visitors can expect drier periods and wetter periods, with inter-monsoon transitions in between. Each period has different advantages depending on whether you prioritise wildlife viewing, photography, crowd levels or landscape scenery.
                </p>

                <h2 id="dry-conditions" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Visiting Yala During Drier Conditions
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Drier conditions often mean reduced surface water in some areas, which can influence where wildlife gathers. Vegetation may become less dense in certain locations, and dusty safari tracks may occur. Temperatures can feel hot, especially later in the morning. Drier periods are often easier for safari planning, but they do not guarantee specific animal sightings.
                </p>

                <h2 id="wetter-conditions" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Visiting Yala During Wetter Months
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Wetter months can bring greener vegetation, softer landscapes and different photography conditions. Rain can occur, and road conditions may vary. Animal movement still depends on natural behaviour, so wildlife remains unpredictable. Some travellers prefer the quieter atmosphere and greener scenery during these periods.
                </p>

                <h2 id="month-by-month" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Yala National Park Month-by-Month Guide
                </h2>

                <h3 id="january" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  January
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  January falls within Sri Lanka&apos;s northeast monsoon period, though Yala&apos;s southeast location means conditions can differ from the island&apos;s northeast coast. Weather may vary, and safari conditions depend on recent rainfall. It is historically a strong tourism month for Sri Lanka, so visitor numbers can be significant.
                </p>

                <h3 id="february" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  February
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  February often represents a transition away from the main northeast monsoon period. Conditions can become drier depending on the year, making it a popular month for wildlife travellers. It remains a busy travel period, so planning ahead is useful.
                </p>

                <h3 id="march" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  March
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  March brings warmer conditions as the dry season progresses. The first inter-monsoon period can begin around March or April nationally, and afternoon showers may occur. Wildlife movement continues to follow natural patterns rather than a fixed schedule.
                </p>

                <h3 id="april" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  April
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  April is a warmer month, and inter-monsoon weather can bring showers and thunderstorms. Sri Lankan holiday travel can increase domestic visitor numbers, and official tourism data has shown April as a busy month for Yala. It is not universally the best or worst month; it simply offers different conditions.
                </p>

                <h3 id="may" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  May
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Sri Lanka&apos;s southwest monsoon begins affecting parts of the country in May. Yala&apos;s southeast position means conditions here can differ from the southwest coast. Travellers should not assume nationwide rainfall patterns mean constant rain in Yala. Conditions should be checked before travel.
                </p>

                <h3 id="june" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  June
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  June can bring generally warmer and drier safari conditions in the southeast, depending on the year. Visitor patterns may differ from the peak winter travel months. It can offer a quieter planning window, but weather and park conditions should always be confirmed before travelling.
                </p>

                <h3 id="july" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  July
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  July is often associated with drier conditions in Sri Lanka&apos;s dry zone. Hot conditions may occur, and wildlife patterns depend on water availability and natural movement. It does not guarantee concentrated wildlife, but it can offer stable planning conditions.
                </p>

                <h3 id="august" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  August
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  August can be a busy period. Official tourism data has shown August as one of Yala&apos;s domestic visitor peaks in some years. Dry conditions and high temperatures may occur. If you visit in August, book arrangements early and expect more visitors.
                </p>

                <h3 id="september" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  September
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  September requires special attention. Yala has historically had seasonal management changes, and access arrangements can differ by year depending on conservation needs. Always confirm current park access before travelling. Do not assume old closure schedules still apply.
                </p>

                <h3 id="october" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  October
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  October falls within Sri Lanka&apos;s second inter-monsoon period. Showers and storms may occur, and vegetation can become greener. Travel plans should allow some weather flexibility. Wildlife sightings remain possible, but conditions vary naturally.
                </p>

                <h3 id="november" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  November
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Wetter conditions may continue into November, with northeast monsoon influence increasing. Landscapes can be green and atmospheric. Safari conditions depend on rainfall and road access. November is not automatically a bad month; it simply requires more flexible planning.
                </p>

                <h3 id="december" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  December
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  December brings northeast monsoon influence and is a major international tourist travel period. Official data indicates December can be very busy. Book early where possible, but do not assume perfect weather. Conditions can still vary throughout the month.
                </p>

                <h2 id="wildlife" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Does the Season Affect Wildlife Sightings in Yala?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yes, seasons can influence animal movement, water availability, vegetation density and visibility. Drier periods may concentrate wildlife around remaining water sources. Wetter periods can create greener backgrounds and different movement patterns. However, wildlife remains unpredictable regardless of season.
                </p>

                <h2 id="leopards" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What Is the Best Time to See Leopards in Yala?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala is well known for its Sri Lankan leopard population, and sightings are possible in different months. There is no guaranteed leopard season. Weather, habitat conditions and individual animal movement all matter. For general safari preparation, read our <Link href="/blog/yala-national-park-safari-guide" className="text-sunset-gold font-bold hover:underline">Yala National Park Safari Guide</Link>.
                </p>

                <h2 id="elephants" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What About Elephants and Other Wildlife?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Elephants, deer, buffalo, crocodiles, monkeys and birdlife may be encountered throughout the year. Sightings vary depending on water availability, vegetation and natural movement. No season guarantees specific species.
                </p>

                <h2 id="crowds" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  When Is Yala National Park Most Crowded?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Busy periods can coincide with international travel seasons and Sri Lankan holiday periods. Official visitor data has shown high activity in months such as December, April and August. Crowd levels change year to year, so checking current booking patterns is useful.
                </p>

                <h2 id="quieter" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  When Can Yala Feel Quieter?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Shoulder periods may have fewer visitors, but weather and park conditions still need to be considered. Quieter does not automatically mean better wildlife viewing. It simply means fewer jeeps and potentially a calmer experience.
                </p>

                <h2 id="photography" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Best Time to Visit Yala for Photography
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Drier periods can offer dusty, golden landscapes and open vegetation. Wetter periods can provide greener backgrounds and dramatic skies. Time of day often matters as much as month. For more on light and timing, see our guide: <Link href="/blog/morning-vs-evening-yala-safari" className="text-sunset-gold font-bold hover:underline">Morning vs Evening Yala Safari</Link>.
                </p>

                <h2 id="families" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Best Time to Visit Yala With Children
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Consider heat tolerance, rain likelihood, school travel schedules and crowd levels. Cooler drier months may be more comfortable for young children, but every family&apos;s tolerance differs. Plan around your children&apos;s sleep and comfort rather than assuming one month suits everyone.
                </p>

                <h2 id="season-vs-time" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Season vs Time of Day: Which Matters More?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Both matter, but in different ways. Season affects weather, vegetation, water and overall safari conditions. Time of day affects temperature, light and your daily schedule. Choosing the right month and the right safari time together gives you the best planning foundation. <Link href="/blog/morning-vs-evening-yala-safari" className="text-sunset-gold font-bold hover:underline">Compare morning and evening safaris</Link>.
                </p>

                <h2 id="current-conditions" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Always Check Current Yala Conditions Before You Travel
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Park access, routes and visitor areas can change because of drought, flooding, conservation management, road conditions or temporary closures. Always confirm current conditions before travelling. Check official Department of Wildlife Conservation information and confirm operational details with the safari team during booking.
                </p>

                <h2 id="safari-options" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Choosing Your Safari After Choosing Your Travel Month
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Once you know when you are visiting Yala, compare the available safari options. Morning and Evening Safaris run on fixed schedules, while a Tailor-Made Safari can be planned around your preferences where possible.
                </p>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li><Link href="/safari/morning" className="text-sunset-gold font-bold hover:underline">Morning Safari</Link> — 5:30 AM – 10:30 AM</li>
                  <li><Link href="/safari/evening" className="text-sunset-gold font-bold hover:underline">Evening Safari</Link> — 2:30 PM – 6:00 PM</li>
                  <li><Link href="/safari/tailor-made" className="text-sunset-gold font-bold hover:underline">Tailor-Made Safari</Link> — Flexible scheduling</li>
                </ul>

                <h2 id="where-to-stay" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Where to Stay When Visiting Yala
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Many visitors stay in the Tissamaharama, Kirinda or nearby Yala area. <Link href="/stay" className="text-sunset-gold font-bold hover:underline">View Places to Stay near Yala</Link>.
                </p>

                <h2 id="faq" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Best Time to Visit Yala National Park FAQs
                </h2>

                <h3 id="faq-best-month" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  What is the best month to visit Yala National Park?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  There is no single best month for every traveller. Drier months can offer easier safari planning, while greener months can offer different landscapes and photography conditions. The right month depends on your priorities, schedule and tolerance for different weather.
                </p>

                <h3 id="faq-all-year" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Can you visit Yala all year?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala can offer safari experiences throughout much of the year, but access and conditions can change. Always confirm current park access and operational information before travelling.
                </p>

                <h3 id="faq-january" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is Yala good in January?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  January can offer rewarding safari conditions, though weather may vary. It is a popular travel month, so visitor numbers can be higher. Safari quality depends on current conditions rather than the calendar month alone.
                </p>

                <h3 id="faq-august" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is Yala good in August?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  August can be busy and may offer dry conditions. High visitor numbers have been recorded in some years. It can be a good time to visit, but early booking and crowd levels should be considered.
                </p>

                <h3 id="faq-september-closure" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Does Yala close in September?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Closure and access arrangements can change by year and park-management needs. Visitors should check current official information rather than relying on old fixed closure schedules. Always confirm access before travelling.
                </p>

                <h3 id="faq-rainy-season" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  What is the rainy season in Yala?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala&apos;s rainfall patterns are influenced by monsoon periods, but the timing and intensity vary year to year. Wetter months can include periods with rain and greener landscapes. Safari conditions remain possible, but travel plans should allow flexibility.
                </p>

                <h3 id="faq-leopard-season" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  What is the best time to see leopards?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  There is no guaranteed leopard season. Leopards are wild animals and their movement depends on natural conditions. Sighting possibilities exist throughout the year, but no month can promise a leopard encounter.
                </p>

                <h3 id="faq-crowds" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  When is Yala least crowded?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Shoulder periods may see fewer visitors, but crowd levels change year to year. Quieter periods do not automatically guarantee better wildlife sightings. Check current booking patterns when planning.
                </p>

                <h3 id="faq-morning-or-evening-season" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is morning or evening better in the dry season?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Both can work well in the dry season. Morning safaris offer cooler early conditions. Evening safaris offer afternoon and golden-hour light. The best choice depends on your schedule and interests. <Link href="/blog/morning-vs-evening-yala-safari" className="text-sunset-gold font-bold hover:underline">Compare morning and evening safaris</Link>.
                </p>

                <h3 id="faq-book-in-advance" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Should I book Yala safari in advance?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Booking in advance is useful during peak periods. During quieter months, last-minute arrangements may be possible, but confirm availability before travelling. Use the <Link href="/booking" className="text-sunset-gold font-bold hover:underline">booking page</Link> or <Link href="/contact" className="text-sunset-gold font-bold hover:underline">contact page</Link>.
                </p>

                {/* Article CTA */}
                <div className="mt-20 pt-16 border-t border-warm-sand/60">
                  <div className="text-center">
                    <span className="text-sunset-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block">
                      Planning Your Yala Visit?
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mb-6 leading-tight">
                      Choose the Safari That Fits Your Trip
                    </h2>
                    <p className="text-lg text-safari-brown/80 font-medium leading-relaxed mb-10 max-w-2xl mx-auto">
                      Once you know when you are visiting Yala, compare our morning, evening and tailor-made safari options.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                      <Link
                        href="/safari"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-sunset-gold text-deep-charcoal font-black text-sm tracking-widest uppercase rounded-full shadow-xl hover:shadow-[0_0_50px_rgba(208,122,63,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                      >
                        Explore Safari Options
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                        </svg>
                      </Link>
                      <Link
                        href="/booking"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-deep-charcoal text-white font-black text-sm tracking-widest uppercase rounded-full hover:bg-olive-green transition-all duration-300"
                      >
                        Book Your Safari
                      </Link>
                    </div>
                  </div>
                </div>

                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  For broader safari planning information, read our <Link href="/blog/yala-national-park-safari-guide" className="text-sunset-gold font-bold hover:underline">Yala National Park Safari Guide</Link> and <Link href="/blog/morning-vs-evening-yala-safari" className="text-sunset-gold font-bold hover:underline">Morning vs Evening Yala Safari</Link>.
                </p>
              </>
            )}

            {!isGuide && !isComparison && !isBestTime && !isCost && (
              <>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  {post.description}
                </p>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  This guide is part of the Yala Safari Jeeps travel journal. More articles will be added soon.
                </p>
              </>
            )}

            {isCost && (
              <>
                {/* Quick Answer Box */}
                <div className="bg-warm-sand/25 border border-warm-sand/60 rounded-3xl p-8 md:p-10 mb-14">
                  <h2 className="text-2xl font-extrabold text-deep-charcoal mb-6">
                    Yala Safari Cost: Quick Answer
                  </h2>
                  <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                    There is no single universal Yala safari price. The final amount can change based on safari type, group size, park entrance fees, duration, pickup arrangements and what the quotation includes.
                  </p>
                  <p className="text-safari-brown/80 font-medium leading-relaxed">
                    Park entrance charges may be separate from the safari jeep or service charge unless explicitly included in a confirmed quotation. Always check inclusions carefully before booking.
                  </p>
                </div>

                {/* Pricing Breakdown */}
                <div className="bg-white border border-warm-sand/60 rounded-3xl p-8 md:p-10 mb-16 shadow-sm">
                  <h2 className="text-2xl font-extrabold text-deep-charcoal mb-8">
                    What Makes Up the Total Yala Safari Cost?
                  </h2>
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-extrabold text-deep-charcoal mb-2">Safari Jeep / Service Charge</h3>
                      <p className="text-safari-brown/80 font-medium leading-relaxed">
                        This can cover the private safari jeep, driver or safari driver-guide service where applicable, and the agreed safari period. It is the core service charge for the vehicle and local safari arrangement.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-deep-charcoal mb-2">Yala National Park Entrance Fees</h3>
                      <p className="text-safari-brown/80 font-medium leading-relaxed">
                        Entrance to the national park is regulated by the Department of Wildlife Conservation. Applicable permits and fees are official charges that can differ from the safari jeep or service charge. Visitors should confirm whether park tickets are included in their quotation.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-deep-charcoal mb-2">Number of Travellers</h3>
                      <p className="text-safari-brown/80 font-medium leading-relaxed">
                        Private-jeep pricing can work differently from per-person park fees. The safari jeep or service may be charged for the vehicle arrangement, while government entry costs may depend on the number and category of visitors. This means total cost per person can vary with group size.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-deep-charcoal mb-2">Safari Duration</h3>
                      <p className="text-safari-brown/80 font-medium leading-relaxed">
                        Longer safaris generally involve more vehicle and driver time. The Morning Safari and Evening Safari have fixed durations, while a Tailor-Made Safari can vary depending on the confirmed arrangement.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-deep-charcoal mb-2">Hotel Pickup / Transfers</h3>
                      <p className="text-safari-brown/80 font-medium leading-relaxed">
                        Pickup availability depends on your accommodation location and the safari package. Nearby pickup may be included depending on the service arrangement. Distant transfers may require separate arrangements.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-deep-charcoal mb-2">Optional Arrangements</h3>
                      <p className="text-safari-brown/80 font-medium leading-relaxed">
                        Additional requests such as special timing, extra stops or specific wildlife interests may affect the total. Always confirm what is included and what is optional before booking.
                      </p>
                    </div>
                  </div>
                </div>

                <h2 id="park-fees" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Yala National Park Entrance Tickets and Government Fees
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Yala National Park entry is subject to Department of Wildlife Conservation rules, permits and applicable fees. These are official government charges, not company service charges. Official park fees can change, so visitors should confirm the current charges when planning their visit. The safari team can assist with the park entry process where applicable.
                </p>

                <h2 id="per-person-vs-per-jeep" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Yala Safari Cost Per Person vs Cost Per Jeep
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  When comparing quotations, ask whether the price is per vehicle or per person. Government park fees are often calculated per visitor, while the safari jeep or service charge may be per vehicle. This means the total cost per person can change depending on how many travellers share the booking.
                </p>

                <h2 id="morning-cost" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Morning Yala Safari Cost
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The Morning Safari runs from 5:30 AM to 10:30 AM. The cost depends on the safari jeep or service arrangement, the number of travellers, park entrance fees and any pickup requirements. Exact pricing should be confirmed from a current quotation. <Link href="/safari/morning" className="text-sunset-gold font-bold hover:underline">View Morning Safari details</Link>.
                </p>

                <h2 id="evening-cost" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Evening Yala Safari Cost
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The Evening Safari runs from 2:30 PM to 6:00 PM. The same cost components apply: safari jeep or service, park entrance fees, group size and pickup. Do not assume the shorter duration automatically means a lower total without checking the quotation breakdown. <Link href="/safari/evening" className="text-sunset-gold font-bold hover:underline">View Evening Safari details</Link>.
                </p>

                <h2 id="tailor-made-cost" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  How Much Does a Tailor-Made Yala Safari Cost?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Tailor-Made Safari pricing can vary depending on duration, preferred timing, pickup, group size and confirmed arrangements. Because these factors differ, a current quotation is the only reliable way to know the exact cost. <Link href="/safari/tailor-made" className="text-sunset-gold font-bold hover:underline">Learn more about Tailor-Made Yala Safaris</Link>.
                </p>

                <h2 id="included" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  What Should You Check Before Booking a Yala Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Before booking, confirm the following with your safari provider:
                </p>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>Safari start time and duration</li>
                  <li>Whether the jeep is private or shared</li>
                  <li>Number of travellers included in the quotation</li>
                  <li>Whether park tickets are included or separate</li>
                  <li>Whether hotel pickup is included and from which areas</li>
                  <li>Whether taxes or official fees are included</li>
                  <li>Payment method and currency</li>
                  <li>Cancellation or change policy</li>
                  <li>Total quoted price and what it covers</li>
                </ul>

                <h2 id="hidden-costs" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  How to Avoid Unexpected Safari Costs
                </h2>
                <ul className="list-disc pl-6 space-y-3 text-safari-brown/80 font-medium mb-12">
                  <li>Request a clear written quotation before confirming.</li>
                  <li>Confirm whether park fees are included or separate.</li>
                  <li>Confirm pickup area and any transfer costs.</li>
                  <li>Check the currency used in the quotation.</li>
                  <li>Ask about optional charges before the safari.</li>
                  <li>Confirm the number of travellers the quotation covers.</li>
                </ul>

                <h2 id="park-tickets-included" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Are Yala National Park Tickets Included in Safari Prices?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Park entrance tickets may be separate from the safari jeep or service charge unless explicitly included in a confirmed quotation. Always confirm what is included before booking. This helps avoid surprises at the park entrance.
                </p>

                <h2 id="pickup-cost" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Does Hotel Pickup Affect the Safari Price?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Pickup arrangements depend on your accommodation location and the safari package. Nearby pickup may be included depending on the service arrangement. Distant transfers may require separate arrangements. Confirm pickup details when you book or contact the team directly through the <Link href="/contact" className="text-sunset-gold font-bold hover:underline">Contact page</Link> or <Link href="/booking" className="text-sunset-gold font-bold hover:underline">booking page</Link>.
                </p>

                <h2 id="children" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  How Are Children Charged for a Yala Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Official child entrance categories and fees should be confirmed using the current Department of Wildlife Conservation fee schedule. For company or service pricing, ask the team directly about child arrangements when requesting a quotation. Do not assume standard child discounts without confirmation.
                </p>

                <h2 id="currency" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Should You Compare Yala Safari Prices in LKR or Foreign Currency?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Quotations may be presented in LKR or another agreed currency. Exchange rates change, so travellers should confirm which currency the quotation uses. Official government charges may follow their current payment structure. Always confirm the currency before booking.
                </p>

                <h2 id="cheapest" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Should You Choose the Cheapest Yala Safari?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Price is one factor, but it is worth comparing clear inclusions, legitimate jeep and driver arrangements, park-entry compliance, vehicle condition, pickup arrangement, communication and total cost. The cheapest option is not automatically the best value. Compare quotations carefully.
                </p>

                <h2 id="booking-direct" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Booking a Yala Safari Directly
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Booking directly can make it easier to confirm safari timing, group size, pickup and what is included. You can request a current quotation and ask questions before confirming. <Link href="/booking" className="text-sunset-gold font-bold hover:underline">Request a booking enquiry</Link> or <Link href="/contact" className="text-sunset-gold font-bold hover:underline">contact the team</Link>.
                </p>

                <h2 id="advance-booking" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Should You Book Your Yala Safari in Advance?
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Advance booking can help secure your preferred safari period, pickup coordination and travel plans, especially during busy periods. During quieter months, last-minute arrangements may be possible, but confirm availability before travelling.
                </p>

                <h2 id="timing-link" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  How Safari Timing Affects Cost
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Morning and Evening Safaris have different durations, which can influence the total service charge. For a clearer comparison of timing, atmosphere and practical differences, read our <Link href="/blog/morning-vs-evening-yala-safari" className="text-sunset-gold font-bold hover:underline">Morning vs Evening Yala Safari</Link> guide.
                </p>

                <h2 id="season-link" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  How Season Affects Safari Planning and Pricing
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Visitor demand and travel seasons vary through the year. For guidance on when to visit, see our <Link href="/blog/best-time-to-visit-yala-national-park" className="text-sunset-gold font-bold hover:underline">Best Time to Visit Yala National Park</Link> guide.
                </p>

                <h2 id="general-guide-link" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  General Yala Safari Planning
                </h2>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  For broader safari planning information, read our <Link href="/blog/yala-national-park-safari-guide" className="text-sunset-gold font-bold hover:underline">Yala National Park Safari Guide</Link>.
                </p>

                <h2 id="faq" className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mt-16 mb-6">
                  Yala Safari Cost FAQs
                </h2>

                <h3 id="faq-total-cost" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  How much does a Yala safari cost?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  There is no single fixed price. The total depends on the safari jeep or service charge, park entrance fees, group size, safari duration, pickup arrangements and any optional arrangements. Request a current quotation for accurate pricing.
                </p>

                <h3 id="faq-per-person-or-jeep" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is the Yala safari price per person or per jeep?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  The safari jeep or service charge is usually per vehicle, while government park entrance fees are typically calculated per visitor. Always ask for a clear quotation breakdown so you understand both parts.
                </p>

                <h3 id="faq-tickets-included" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Are Yala National Park entrance tickets included?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Park entrance tickets may be separate from the safari jeep or service charge unless explicitly included in a confirmed quotation. Always confirm what is included before booking.
                </p>

                <h3 id="faq-park-fee-amount" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  How much is the Yala National Park entrance fee?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Official park fees are set by the Department of Wildlife Conservation and can change. Confirm the current official charges when planning your visit. The safari team can assist with understanding the entry process.
                </p>

                <h3 id="faq-children" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Do children pay for Yala National Park?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Official child entrance categories and fees should be confirmed using the current Department of Wildlife Conservation fee schedule. For company or service pricing, ask the team directly about child arrangements when requesting a quotation.
                </p>

                <h3 id="faq-pickup-cost" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Does hotel pickup cost extra?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Pickup availability depends on your accommodation location and the safari package. Nearby pickup may be included depending on the service arrangement. Distant transfers may require separate arrangements. Confirm pickup details before booking.
                </p>

                <h3 id="faq-private-more-expensive" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is a private Yala safari more expensive?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Private safaris involve your own vehicle and group arrangement, which can differ from shared options. Whether it is more expensive depends on the quotation, group size and what is included. Compare the total value rather than only the lowest price.
                </p>

                <h3 id="faq-morning-vs-evening-cost" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Is morning safari more expensive than evening safari?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Pricing depends on the operator and quotation. The Morning Safari has a longer current duration, which can affect the total service charge. Compare the included duration, inclusions and total cost rather than assuming one is automatically cheaper.
                </p>

                <h3 id="faq-lkr-or-foreign" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  Can I pay for a Yala safari in LKR?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Quotations may be presented in LKR or another agreed currency. Confirm the accepted payment currency with the safari team before booking. Exchange rates can change, so agree on the currency in advance.
                </p>

                <h3 id="faq-quotation" className="text-2xl font-extrabold text-deep-charcoal mt-10 mb-3">
                  How can I get an exact Yala safari quotation?
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  Use the <Link href="/booking" className="text-sunset-gold font-bold hover:underline">booking page</Link> or <Link href="/contact" className="text-sunset-gold font-bold hover:underline">contact page</Link> to share your travel date, group size, safari preference and pickup location. The team can then provide a current quotation based on your requirements.
                </p>

                {/* Article CTA */}
                <div className="mt-20 pt-16 border-t border-warm-sand/60">
                  <div className="text-center">
                    <span className="text-sunset-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block">
                      Get a Current Safari Quotation
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mb-6 leading-tight">
                      Plan Your Yala Safari
                    </h2>
                    <p className="text-lg text-safari-brown/80 font-medium leading-relaxed mb-10 max-w-2xl mx-auto">
                      Tell us your travel date, group size, safari preference and pickup location so the correct arrangements and current pricing can be confirmed.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                      <Link
                        href="/booking"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-sunset-gold text-deep-charcoal font-black text-sm tracking-widest uppercase rounded-full shadow-xl hover:shadow-[0_0_50px_rgba(208,122,63,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                      >
                        Book Your Safari
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                        </svg>
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-deep-charcoal text-white font-black text-sm tracking-widest uppercase rounded-full hover:bg-olive-green transition-all duration-300"
                      >
                        Contact Us
                      </Link>
                    </div>
                    <div className="mt-6">
                      <Link href="/safari" className="text-sunset-gold font-bold hover:underline">
                        Explore Safari Options
                      </Link>
                    </div>
                  </div>
                </div>

                <p className="text-safari-brown/80 font-medium leading-relaxed mb-6">
                  For broader safari planning information, read our <Link href="/blog/yala-national-park-safari-guide" className="text-sunset-gold font-bold hover:underline">Yala National Park Safari Guide</Link>.
                </p>
              </>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
