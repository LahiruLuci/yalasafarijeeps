"use client";

import Image from "next/image";
import Link from "next/link";
import { SafariPackage } from "@/lib/safariData";
import { siteConfig } from "@/lib/siteConfig";

export default function SafariDetailHero({ safari }: { safari: SafariPackage }) {
  return (
    <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center bg-deep-charcoal py-20 px-0">
      
      {/* Dynamic Background Image */}
      <div className="absolute inset-0">
        <Image
          src={safari.heroImage}
          alt={safari.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/40 to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 py-12">
        <div className="max-w-4xl">
          
          {/* Breadcrumb style pre-title */}
          <div className="flex items-center gap-3 mb-6 animate-fadeInUp">
            <Link href="/" className="text-warm-sand/60 hover:text-sunset-gold transition-colors text-xs font-bold uppercase tracking-widest">Home</Link>
            <span className="text-warm-sand/30">/</span>
            <Link href="/safari" className="text-warm-sand/60 hover:text-sunset-gold transition-colors text-xs font-bold uppercase tracking-widest">Safaris</Link>
            <span className="text-warm-sand/30">/</span>
            <span className="text-sunset-gold text-xs font-bold uppercase tracking-widest">{safari.title}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-8 tracking-tighter animate-fadeInUp delay-100">
            {safari.slug === 'tailor-made' ? safari.title : (
              <>
                {safari.title.replace('Safari', 'Yala Safari')} <br/>
                <span className="text-sunset-gold italic font-serif font-light text-4xl md:text-6xl lg:text-7xl block mt-4">Jeep Tour</span>
              </>
            )}
          </h1>

          <p className="text-xl md:text-2xl text-warm-sand/90 font-medium max-w-2xl mb-12 leading-relaxed animate-fadeInUp delay-200">
            {safari.slug === 'morning' && 'Experience the cooler early hours of Yala National Park on a private morning safari jeep tour designed for wildlife viewing and photography.'}
            {safari.slug === 'evening' && 'Explore Yala National Park during the cooler afternoon and golden-hour period on a private evening safari jeep tour.'}
            {safari.slug === 'tailor-made' && 'Plan a private Yala safari around your travel schedule, wildlife interests and photography preferences.'}
          </p>

          {/* Quick Specs Bar */}
          <div className="flex flex-wrap gap-8 md:gap-12 py-8 border-y border-white/10 animate-fadeInUp delay-300">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-sunset-gold mb-2">Duration</span>
              <span className="text-white font-black text-xl">{safari.duration}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-sunset-gold mb-2">Best Time</span>
              <span className="text-white font-black text-xl">{safari.time}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-sunset-gold mb-2">Private</span>
              <span className="text-white font-black text-xl">4x4 Jeep</span>
            </div>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-6 animate-fadeInUp delay-500">
            <Link
              href={`/booking?type=${safari.slug}`}
              className="px-12 py-5 bg-sunset-gold text-deep-charcoal font-black text-sm tracking-widest uppercase rounded-full shadow-2xl hover:bg-white hover:scale-105 transition-all duration-300"
            >
              Secure Your Slot
            </Link>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white font-black text-sm tracking-widest uppercase rounded-full hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5 fill-sunset-gold" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.47-.148-.668.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Quick Inquiry
            </a>
          </div>

        </div>
      </div>

    </section>
  );
}
