"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./mirissa.module.css";
import { FAQS } from "./faqs";

const WHATSAPP_URL =
  "https://wa.me/94722112222?text=Hi%2C%20I%27m%20in%20Mirissa%20and%20want%20a%20Yala%20safari.%20Please%20send%20details.";

type TimelineItem = { time: string; title: string; body: string };

const EVENING: { verdict: string; items: TimelineItem[] } = {
  verdict:
    "☀️ The relaxed Mirissa choice — beach morning, golden-hour safari, home for dinner.",
  items: [
    {
      time: "Morning",
      title: "Slow Mirissa morning",
      body: "Breakfast, swim, whale watching if you like. No alarm clock.",
    },
    {
      time: "≈11:30",
      title: "Leave Mirissa",
      body: "Hotel pickup in Mirissa, then the coast road east — Matara, Hambantota, then leopard country. About 2 hours. Transfer is charged separately — ask us for the cost for your group.",
    },
    {
      time: "14:30",
      title: "Enter Yala",
      body: "Your private jeep rolls through the gate as the heat softens and animals start moving.",
    },
    {
      time: "14:30–18:00",
      title: "Evening safari",
      body: "Leopards on warm rocks, elephants at the waterholes, peacocks in last light.",
    },
    {
      time: "Evening",
      title: "Back to Mirissa",
      body: "Dinner by the sea, photos full of Yala. One day, two worlds.",
    },
  ],
};

const MORNING: { verdict: string; items: TimelineItem[] } = {
  verdict:
    "🌅 The serious leopard choice — very early start, cool park, animals at their most active.",
  items: [
    {
      time: "≈03:30",
      title: "Leave Mirissa in the dark",
      body: "Hotel pickup in Mirissa, coffee in hand. The coast road is quiet and the stars are still out. Transfer is charged separately — ask us for the cost for your group.",
    },
    {
      time: "06:00",
      title: "First jeep at the gate",
      body: "Park opens. Cool air, fresh tracks, best light of the day.",
    },
    {
      time: "06:00–10:00",
      title: "Morning safari",
      body: "Leopards hunting before the heat, bears, elephants and birds everywhere.",
    },
    {
      time: "≈10:00",
      title: "Safari ends",
      body: "Breakfast stop on the way back if you like — ask us.",
    },
    {
      time: "≈13:00",
      title: "Back in Mirissa",
      body: "Beach afternoon earned. Leopard photos before lunch.",
    },
  ],
};

const WILDLIFE = [
  {
    name: "Leopard",
    sub: "Yala's famous resident",
    src: "/images/one-day-in-yala-safari/leopard-rock.webp",
    alt: "Leopard resting on a rock in Yala",
  },
  {
    name: "Elephants",
    sub: "Herds on the open plains",
    src: "/images/one-day-in-yala-safari/elephants-herd.webp",
    alt: "Elephant herd on open grassland",
  },
  {
    name: "Sloth bear",
    sub: "Shy, special to see",
    src: "/images/one-day-in-yala-safari/bear.webp",
    alt: "Sloth bear in Yala National Park",
  },
  {
    name: "Peacock",
    sub: "And 200+ bird species",
    src: "/images/one-day-in-yala-safari/peacock.webp",
    alt: "Peacock displaying its feathers",
  },
];


export default function MirissaSafari() {
  const [mode, setMode] = useState<"morning" | "evening">("evening");
  const plan = mode === "evening" ? EVENING : MORNING;

  return (
    <div className={styles.page}>
      {/* HERO — Two Worlds */}
      <section aria-label="Yala safari from Mirissa">
        <div className={styles.heroSplit}>
          <div className={styles.half}>
            <Image
              src="/images/blue-whale.jpg"
              alt="Blue whale surfacing in the ocean off Mirissa"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 720px) 100vw, 50vw"
            />
            <div className={styles.caption}>
              <span className={styles.captionSmall}>Morning · Mirissa</span>
              <span className={styles.captionName}>The whale</span>
            </div>
          </div>
          <div className={styles.half}>
            <Image
              src="/images/one-day-in-yala-safari/leopard-rock.webp"
              alt="Leopard resting on a rock in Yala"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 720px) 100vw, 50vw"
            />
            <div className={styles.caption}>
              <span className={styles.captionSmall}>Afternoon · Yala</span>
              <span className={styles.captionName}>The leopard</span>
            </div>
          </div>
          <div className={styles.badge} aria-hidden="true">
            to
          </div>
        </div>

        <div className={styles.head}>
          <p className={styles.kicker}>
            Yala Safari from Mirissa · Private jeep
          </p>
          <h1 className={styles.h1}>
            From whale water
            <br />
            to <em>leopard country.</em>
          </h1>
          <p className={styles.lede}>
            Mirissa gives you the biggest animal on Earth. About two hours
            east, Yala gives you Sri Lanka&apos;s most famous hunter. We pick
            you up from your Mirissa hotel, and below, your day unfolds hour
            by hour.
          </p>

          <div className={styles.facts}>
            <div className={styles.fact}>
              <span className={styles.factValue}>≈140 km</span>
              <span className={styles.factLabel}>Mirissa to Yala gate</span>
            </div>
            <div className={styles.fact}>
              <span className={styles.factValue}>≈2 hrs</span>
              <span className={styles.factLabel}>by road, each way</span>
            </div>
            <div className={styles.fact}>
              <span className={styles.factValue}>2 safaris</span>
              <span className={styles.factLabel}>morning or evening</span>
            </div>
          </div>

          <div className={styles.ctaRow}>
            <a
              className={`${styles.btn} ${styles.btnWhats}`}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp us
            </a>
            <a className={`${styles.btn} ${styles.btnGhost}`} href="#day">
              See the day ↓
            </a>
          </div>
        </div>
      </section>

      {/* REST — Sea to Safari */}
      <div className={styles.rest}>
        <div className={styles.restInner}>
          <section id="day" aria-label="Your day, hour by hour">
            <p className={styles.eyebrow}>Your day, hour by hour</p>
            <h2 className={styles.h2}>
              Choose your safari. Watch the day change.
            </h2>

            <div
              className={styles.toggle}
              role="group"
              aria-label="Morning or evening safari"
            >
              <button
                type="button"
                className={styles.toggleBtn}
                aria-pressed={mode === "morning"}
                onClick={() => setMode("morning")}
              >
                🌅 Morning safari
              </button>
              <button
                type="button"
                className={styles.toggleBtn}
                aria-pressed={mode === "evening"}
                onClick={() => setMode("evening")}
              >
                🌇 Evening safari
              </button>
            </div>

            <p className={styles.verdict}>{plan.verdict}</p>

            <ol className={styles.timeline}>
              {plan.items.map((item) => (
                <li key={`${mode}-${item.time}-${item.title}`} className={styles.tItem}>
                  <span className={styles.tTime}>{item.time}</span>
                  <span className={styles.tDot} aria-hidden="true" />
                  <div>
                    <h3 className={styles.tTitle}>{item.title}</h3>
                    <p className={styles.tBody}>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className={styles.note}>
              Times are an example day plan — we confirm your exact pickup
              time on WhatsApp. Road time depends on traffic.
            </p>
          </section>

          <section aria-label="Wildlife in Yala">
            <p className={`${styles.eyebrow} ${styles.eyebrowMt}`}>
              Inside Yala
            </p>
            <h2 className={styles.h2}>Who you may meet</h2>
            <div className={styles.wildGrid}>
              {WILDLIFE.map((animal) => (
                <figure key={animal.name} className={styles.wild}>
                  <Image
                    src={animal.src}
                    alt={animal.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 720px) 50vw, 25vw"
                  />
                  <figcaption className={styles.wildCap}>
                    <span className={styles.wildName}>{animal.name}</span>
                    <span className={styles.wildSub}>{animal.sub}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className={styles.note}>
              Wild animals are never guaranteed — that&apos;s what makes a
              sighting real. Your driver knows where to look.
            </p>
          </section>

          <div className={styles.cards}>
            <div className={styles.cardBox}>
              <h3 className={styles.cardTitle}>✓ The safari</h3>
              <ul className={styles.cardList}>
                <li>Private jeep — only your group</li>
                <li>Experienced Yala driver</li>
                <li>Morning, evening or tailor-made</li>
                <li>
                  Mirissa hotel pickup available — transfer charged
                  separately
                </li>
              </ul>
            </div>
            <div className={styles.cardBox}>
              <h3 className={styles.cardTitle}>Ask us on WhatsApp</h3>
              <ul className={styles.cardList}>
                <li>Price for your date &amp; group size</li>
                <li>Park ticket cost</li>
                <li>Mirissa transfer cost for your group</li>
                <li>Best safari for your day</li>
              </ul>
            </div>
          </div>

          <section aria-label="Questions from Mirissa guests">
            <p className={`${styles.eyebrow} ${styles.eyebrowMt}`}>
              Mirissa guests ask
            </p>
            {FAQS.map((faq) => (
              <details key={faq.q} className={styles.faq}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </section>

          <p className={styles.note}>
            Staying in Galle instead?{" "}
            <a href="/yala-safari-from-galle">
              See the Yala Safari from Galle day plan
            </a>
            . Still choosing a park?{" "}
            <a href="/yala-vs-udawalawe">Compare Yala vs Udawalawe</a>.
          </p>

          <div className={styles.finalCta}>
            <div className={styles.finalText}>
              <p className={styles.finalTitle}>
                In Mirissa now? Your leopard day starts with one message.
              </p>
              <p className={styles.finalSub}>
                Reply on WhatsApp · +94 72 211 2222
              </p>
            </div>
            <a
              className={`${styles.btn} ${styles.btnFinal}`}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
