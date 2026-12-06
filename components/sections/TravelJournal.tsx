"use client";

import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    id: "safari-guide",
    category: "SAFARI GUIDE",
    title: "Yala National Park Safari Guide",
    description: "Everything you need to know before planning your Yala safari.",
    image: "/images/blog/img-1.jpg",
    href: "/blog/yala-national-park-safari-guide",
  },
  {
    id: "morning-vs-evening",
    category: "SAFARI TIPS",
    title: "Morning vs Evening Yala Safari",
    description: "Compare both safari times and choose the experience that suits you best.",
    image: "/images/blog/img-2.jpg",
    href: "/blog/morning-vs-evening-yala-safari",
  },
  {
    id: "best-time-to-visit",
    category: "TRAVEL PLANNING",
    title: "Best Time to Visit Yala National Park",
    description: "A practical month-by-month guide for planning your visit.",
    image: "/images/blog/img-3.jpg",
    href: "/blog/best-time-to-visit-yala-national-park",
  },
];

export default function TravelJournal() {
  return (
    <section className="bg-white py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <span className="text-sunset-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block">
            Yala Travel Journal
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-deep-charcoal mb-6 leading-tight">
            Plan Your Yala Adventure
          </h2>
          <p className="text-lg text-safari-brown/80 font-medium leading-relaxed">
            Practical safari guides, wildlife tips and local travel information to help you plan your Yala National Park experience.
          </p>
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {articles.map((article) => (
            <Link
              href={article.href}
              key={article.id}
              className="group flex flex-col rounded-3xl overflow-hidden border border-warm-sand/60 bg-white shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Image */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-7 md:p-8">
                <span className="text-sunset-gold font-bold text-[11px] tracking-[0.25em] uppercase mb-4">
                  {article.category}
                </span>
                <h3 className="text-2xl font-extrabold text-deep-charcoal mb-3 leading-tight group-hover:text-sunset-gold transition-colors duration-300">
                  {article.title}
                </h3>
                <p className="text-safari-brown/80 font-medium leading-relaxed mb-8 flex-1">
                  {article.description}
                </p>

                <span className="inline-flex items-center gap-3 text-deep-charcoal font-black text-xs tracking-[0.2em] uppercase">
                  Read Guide
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Section CTA */}
        <div className="text-center mt-16 lg:mt-20">
          <Link
            href="/blog"
            className="inline-flex items-center gap-3 px-10 py-5 bg-sunset-gold text-deep-charcoal font-black text-sm tracking-widest uppercase rounded-full shadow-xl hover:shadow-[0_0_50px_rgba(208,122,63,0.4)] transition-all duration-300 transform hover:-translate-y-1"
          >
            Explore All Yala Guides
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
