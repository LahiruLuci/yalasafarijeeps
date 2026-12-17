"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./KingdomHero.module.css";

const SAFARIS = [
  { label: "Morning", value: "Morning Safari", article: "a" },
  { label: "Evening", value: "Evening Safari", article: "an" },
  { label: "Tailor-Made", value: "Tailor-Made Safari", article: "a" },
] as const;

const WILDLIFE = [
  "Sri Lankan Leopard",
  "Asian Elephant",
  "Sloth Bear",
  "Peacock",
  "Spotted Deer",
  "Crocodile",
  "Water Buffalo",
  "Mongoose",
];

export default function KingdomHero() {
  const [selected, setSelected] = useState(0);
  const safari = SAFARIS[selected];
  const message = `Hello Yala Safari, I would like to book ${safari.article} ${safari.value} in Yala National Park. Please share the details.`;
  const whatsappHref = `https://wa.me/94722112222?text=${encodeURIComponent(message)}`;

  return (
    <section className={styles.hero} aria-label="Private Yala safari jeep tours">
      <Image
        src="/images/home-hero/desktop slider 1.webp"
        alt="Leopard looking directly at the camera from a tree branch in Yala National Park"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className={styles.bg}
      />
      <div className={styles.shade} aria-hidden="true" />
      <div className={styles.frame} aria-hidden="true" />

      <div className={`${styles.corner} ${styles.cornerLeft}`} aria-hidden="true">
        06.37° N
        <br />
        81.52° E
      </div>
      <div className={styles.wordmark} aria-hidden="true">
        YALA <b>SAFARI</b>
      </div>
      <div className={`${styles.corner} ${styles.cornerRight}`} aria-hidden="true">
        BLOCK 1
        <br />
        SRI LANKA
      </div>

      <div className={styles.main}>
        <p className={styles.kicker}>kingdom of the leopard</p>
        <h1 className={styles.title}>YALA</h1>
        <p className={styles.sub}>
          Private jeep safaris into Sri Lanka&rsquo;s most famous national
          park — morning, evening or tailor-made, with hotel pickup.
        </p>

        <div className={styles.selector} role="group" aria-label="Choose your safari">
          {SAFARIS.map((item, index) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={selected === index}
              className={selected === index ? styles.pillOn : styles.pill}
              onClick={() => setSelected(index)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnWa}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
            </svg>
            WhatsApp · {safari.label}
          </a>
          <Link href="/booking" className={styles.btnGhost}>
            Book Your Safari
          </Link>
        </div>
      </div>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((round) =>
            WILDLIFE.map((name) => (
              <span key={`${round}-${name}`} className={styles.marqueeItem}>
                {name}
              </span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
