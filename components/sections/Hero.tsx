import Image from "next/image";
import HeroActions from "./HeroActions";

export default function Hero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="hero-section relative isolate bg-deep-charcoal text-soft-beige lg:flex lg:min-h-[max(38rem,96svh)] lg:items-center"
    >
      {/* Keep the jeep in its own frame on small screens and beside the copy on desktop. */}
      <div className="relative h-[clamp(14.5rem,70vw,28rem)] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[14%] lg:h-auto">
        <Image
          src="/images/home-hero/hero1.avif"
          alt="A safari jeep carrying visitors along a tree-lined track in golden sunlight"
          fill
          preload
          sizes="(max-width: 25rem) 120vw, 100vw"
          className="object-cover object-[50%_49%] lg:object-[40%_52%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[12%] bg-linear-to-t from-deep-charcoal to-transparent lg:hidden"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-deep-charcoal from-[14%] via-deep-charcoal/75 via-[36%] to-transparent to-[59%] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-deep-charcoal/95 via-deep-charcoal/85 via-45% to-transparent lg:h-40"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-4 pb-10 sm:px-8 sm:pt-6 sm:pb-12 md:px-10 lg:pt-36 lg:pb-16">
        <div className="max-w-lg lg:max-w-[44%]">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.16em] uppercase opacity-100 sm:text-[0.8125rem]">
            <span aria-hidden="true" className="hidden h-px w-5 shrink-0 bg-sunset-gold min-[23rem]:block sm:w-8" />
            Yala National Park · Sri Lanka
          </p>
          <h1
            id="home-hero-title"
            className="mb-4 font-serif text-[clamp(2.375rem,7.5vw,4rem)] leading-[0.96] font-normal tracking-[-0.045em] text-soft-beige lg:mb-6 lg:text-[clamp(4rem,6.4vw,6rem)]"
          >
            Where the <br />
            <em className="font-normal">Wild Begins.</em>
          </h1>
          <p className="mb-6 max-w-[34ch] text-base leading-relaxed opacity-100 lg:mb-8 lg:text-lg">
            Discover the beauty of Yala with local guides, private jeep safaris
            and unforgettable encounters with nature.
          </p>
          <HeroActions />
        </div>
      </div>
    </section>
  );
}
