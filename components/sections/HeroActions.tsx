"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

const actionClass =
  "inline-flex min-h-12 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold focus-visible:outline-soft-beige motion-reduce:transition-none sm:px-6";

export default function HeroActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        href="/booking"
        data-event="book_now_click"
        onClick={() => trackEvent("book_now_click", { location: "hero" })}
        className={`${actionClass} bg-[color:color-mix(in_srgb,var(--color-sunset-gold)_94%,var(--color-warm-sand))] text-deep-charcoal hover:bg-warm-sand`}
      >
        Book Your Safari
      </Link>
      <Link
        href="/safari"
        data-event="select_item"
        onClick={() =>
          trackEvent("select_item", {
            item_list_name: "home_hero",
            item_name: "Discover The Wild",
            item_category: "safari_explore",
          })
        }
        className={`${actionClass} border border-soft-beige/65 text-soft-beige hover:bg-soft-beige hover:text-deep-charcoal`}
      >
        Explore Safaris
      </Link>
    </div>
  );
}
