import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { blogPosts, getFeaturedPost } from "@/lib/blogData";
import BlogCard from "@/components/sections/BlogCard";

export const metadata: Metadata = {
  title: "Yala Safari Blog & Travel Guides | Yala Safari Jeeps",
  description:
    "Explore practical Yala safari guides, wildlife tips, travel advice and planning information for visiting Yala National Park in Sri Lanka.",
  alternates: {
    canonical: "https://yalasafarijeeps.com/blog",
  },
};

export default function BlogPage() {
  const featuredPost = getFeaturedPost();
  const latestPosts = blogPosts.filter((post) => post.id !== featuredPost.id);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero / Intro */}
      <section className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sunset-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block">
              Yala Travel Journal
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-deep-charcoal mb-6 leading-tight">
              Yala Safari Guides & Travel Tips
            </h1>
            <p className="text-lg text-safari-brown/80 font-medium leading-relaxed">
              Practical guides, wildlife insights and local travel information to help you plan your Yala National Park experience with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Featured Image */}
            <div className="relative w-full aspect-[4/3] lg:aspect-[3/2] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/30 to-transparent" />
            </div>

            {/* Featured Content */}
            <div className="flex flex-col">
              <span className="text-sunset-gold font-bold text-xs tracking-[0.3em] uppercase mb-4">
                Featured Guide
              </span>
              <span className="text-sunset-gold/80 font-bold text-[11px] tracking-[0.25em] uppercase mb-3">
                {featuredPost.category}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mb-4 leading-tight">
                {featuredPost.title}
              </h2>
              <p className="text-safari-brown/80 font-medium leading-relaxed mb-8">
                {featuredPost.description}
              </p>
              <div>
                <Link
                  href={featuredPost.slug}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-sunset-gold text-deep-charcoal font-black text-sm tracking-widest uppercase rounded-full shadow-xl hover:shadow-[0_0_50px_rgba(208,122,63,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                >
                  Read Guide
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Yala Guides */}
      <section className="pb-20 md:pb-32 bg-warm-sand/20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sunset-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block">
              Latest Yala Guides
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mb-4 leading-tight">
              More Safari Planning Resources
            </h2>
            <p className="text-lg text-safari-brown/80 font-medium leading-relaxed">
              Practical advice to help you make the most of your Yala National Park visit.
            </p>
          </div>

          {/* Article Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {latestPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Safari CTA */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <span className="text-sunset-gold font-bold text-sm tracking-[0.3em] uppercase mb-4 block">
            Ready to Explore Yala?
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-deep-charcoal mb-4 leading-tight">
            Plan Your Yala Safari
          </h2>
          <p className="text-lg text-safari-brown/80 font-medium leading-relaxed mb-10">
            Explore our private safari options and choose the experience that suits your visit.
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
      </section>
    </main>
  );
}
