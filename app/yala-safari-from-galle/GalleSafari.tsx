"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./galle.module.css";
import { FAQS } from "./faqs";

const WHATSAPP_URL =
  "https://wa.me/94722112222?text=Hi%2C%20I%27m%20in%20Galle%20and%20want%20a%20Yala%20safari.%20Please%20send%20details.";

type TimelineItem = { time: string; title: string; body: string };

const EVENING: { verdict: string; items: TimelineItem[] } = {
  verdict:
    "The easy Galle day trip — Fort morning, golden-hour safari, sleep in your own Galle bed.",
  items: [
    {
      time: "Morning",
      title: "Slow Galle Fort morning",
      body: "Breakfast, lighthouse, old streets. No alarm clock.",
    },
    {
      time: "≈10:30",
      title: "Leave Galle",
      body: "Hotel pickup in Galle, then the road east along the south coast — Matara, Hambantota, then leopard country. About 3 to 3½ hours, with a lunch stop near Yala before the gate. Transfer is charged separately — ask us for the cost for your group.",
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
      time: "≈21:30",
      title: "Back in Galle",
      body: "Dinner in the Fort, photos full of Yala. One day, two worlds.",
    },
  ],
};

const MORNING: { verdict: string; items: TimelineItem[] } = {
  verdict:
    "The serious leopard way — sleep near Yala, enter at dawn. No middle-of-the-night drive from Galle.",
  items: [
    {
      time: "Day before",
      title: "Leave Galle in daylight",
      body: "Hotel pickup in Galle, then a relaxed road east, arrive near Yala by evening. Transfer is charged separately — ask us for the cost for your group.",
    },
    {
      time: "Evening",
      title: "Sleep near the park",
      body: "Early dinner, early night. The jungle sounds start.",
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
      time: "After",
      title: "Your choice",
      body: "Back to Galle, or continue your Sri Lanka trip — ask us.",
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
    alt: "Elephant herd on open grassland in Yala",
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

function ChatIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function ArrowDownIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  );
}

function SunsetIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 18a5 5 0 0 0-10 0" />
      <line x1="12" y1="9" x2="12" y2="2" />
      <polyline points="4.22 10.22 5.64 11.64" />
      <line x1="1" y1="18" x2="3" y2="18" />
      <line x1="21" y1="18" x2="23" y2="18" />
      <polyline points="18.36 11.64 19.78 10.22" />
      <line x1="23" y1="22" x2="1" y2="22" />
      <polyline points="8 6 12 10 16 6" />
    </svg>
  );
}

function SunriseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 18a5 5 0 0 0-10 0" />
      <line x1="12" y1="2" x2="12" y2="9" />
      <polyline points="4.22 10.22 5.64 11.64" />
      <line x1="1" y1="18" x2="3" y2="18" />
      <line x1="21" y1="18" x2="23" y2="18" />
      <polyline points="18.36 11.64 19.78 10.22" />
      <line x1="23" y1="22" x2="1" y2="22" />
      <polyline points="8 6 12 2 16 6" />
    </svg>
  );
}

export default function GalleSafari() {
  const [mode, setMode] = useState<"morning" | "evening">("evening");
  const plan = mode === "evening" ? EVENING : MORNING;

  return (
    <div className={styles.page}>
      {/* HERO — Fort & Leopard (Option 2) */}
      <section aria-label="Yala safari from Galle">
        <div className={styles.heroSplit}>
          <div className={styles.half}>
            <Image
              src="/images/new-images/galle.webp"
              alt="Historic street inside Galle Fort with cafes and shops"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 720px) 100vw, 50vw"
            />
            <div className={styles.caption}>
              <span className={styles.captionSmall}>Morning · Galle Fort</span>
              <span className={styles.captionName}>The fort</span>
            </div>
          </div>
          <div className={styles.half}>
            <Image
              src="/images/one-day-in-yala-safari/leopard-rock.webp"
              alt="Leopard resting on a rock in Yala National Park"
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

        {/* HEADLINE — Fort to Forest (Option 1) */}
        <div className={styles.head}>
          <p className={styles.kicker}>
            Yala Safari from Galle · Private jeep
          </p>
          <h1 className={styles.h1}>
            Fort walls in the morning.
            <br />
            <em>Leopard country</em> by afternoon.
          </h1>
          <p className={styles.lede}>
            Breakfast inside 400-year-old Galle Fort. By golden hour, your
            private jeep is rolling through Yala as leopards come down from
            the rocks. One road east — we plan the whole day honestly around
            it. We pick you up from your Galle hotel.
          </p>

          <div className={styles.ctaRow}>
            <a
              className={`${styles.btn} ${styles.btnWhats}`}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ChatIcon /> WhatsApp us
            </a>
            <a className={`${styles.btn} ${styles.btnGhost}`} href="#day">
              See the day <ArrowDownIcon />
            </a>
          </div>
        </div>

        {/* ROUTE FACTS */}
        <div className={styles.facts}>
          <div className={styles.fact}>
            <span className={styles.factValue}>≈180 km</span>
            <span className={styles.factLabel}>Galle to Yala gate</span>
          </div>
          <div className={styles.fact}>
            <span className={styles.factValue}>≈3–3½ hrs</span>
            <span className={styles.factLabel}>by road, each way</span>
          </div>
          <div className={styles.fact}>
            <span className={styles.factValue}>14:30–18:00</span>
            <span className={styles.factLabel}>evening safari in Yala</span>
          </div>
          <div className={styles.fact}>
            <span className={styles.factValue}>Private</span>
            <span className={styles.factLabel}>jeep, only your group</span>
          </div>
        </div>
      </section>

      {/* REST — Fort to Forest */}
      <div className={styles.rest}>
        <div className={styles.restInner}>
          <section id="day" aria-label="Your day, hour by hour">
            <p className={styles.eyebrow}>Your day, hour by hour</p>
            <h2 className={styles.h2}>
              Two honest ways
              <br />
              to do Yala from Galle.
            </h2>

            <div
              className={styles.toggle}
              role="group"
              aria-label="Evening day trip or morning safari with a night near Yala"
            >
              <button
                type="button"
                className={styles.toggleBtn}
                aria-pressed={mode === "evening"}
                onClick={() => setMode("evening")}
              >
                <SunsetIcon /> Evening day trip
              </button>
              <button
                type="button"
                className={styles.toggleBtn}
                aria-pressed={mode === "morning"}
                onClick={() => setMode("morning")}
              >
                <SunriseIcon /> Morning + night near Yala
              </button>
            </div>

            <p className={styles.verdict}>{plan.verdict}</p>

            <ol className={styles.timeline}>
              {plan.items.map((item) => (
                <li
                  key={`${mode}-${item.time}-${item.title}`}
                  className={styles.tItem}
                >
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
              time on WhatsApp. Road time depends on traffic. Galle hotel
              pickup is available for both options; the transfer is charged
              separately from the safari.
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
              <h3 className={styles.cardTitle}>The safari</h3>
              <ul className={`${styles.cardList} ${styles.cardListCheck}`}>
                <li>Private jeep — only your group</li>
                <li>Experienced Yala driver</li>
                <li>Evening, morning or tailor-made</li>
                <li>
                  Galle hotel pickup available — transfer charged separately
                </li>
              </ul>
            </div>
            <div className={styles.cardBox}>
              <h3 className={styles.cardTitle}>Ask us on WhatsApp</h3>
              <ul className={styles.cardList}>
                <li>Price for your date &amp; group size</li>
                <li>Park ticket cost</li>
                <li>Galle transfer cost for your group</li>
                <li>Day trip or night near Yala?</li>
              </ul>
            </div>
          </div>

          <section aria-label="Questions from Galle guests">
            <p className={`${styles.eyebrow} ${styles.eyebrowMt}`}>
              Galle guests ask
            </p>
            {FAQS.map((faq) => (
              <details key={faq.q} className={styles.faq}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </section>

          <p className={styles.crossLink}>
            Staying in Mirissa instead?{" "}
            <Link href="/yala-safari-from-mirissa">
              See the Yala Safari from Mirissa day plan
            </Link>
            . Still choosing a park?{" "}
            <Link href="/yala-vs-udawalawe">Compare Yala vs Udawalawe</Link>.
          </p>

          <div className={styles.finalCta}>
            <div className={styles.finalText}>
              <p className={styles.finalTitle}>
                In Galle now? Your leopard day starts with one message.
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
              <ChatIcon /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
