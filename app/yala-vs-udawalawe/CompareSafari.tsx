"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./compare.module.css";
import { FAQS } from "./faqs";

const WHATSAPP_URL =
  "https://wa.me/94722112222?text=Hi%2C%20I%27m%20choosing%20between%20Yala%20and%20Udawalawe.%20Please%20help%20me%20decide%20and%20send%20Yala%20safari%20details.";

type Traveller = "leopard" | "elephants" | "time";

const VERDICTS: Record<
  Traveller,
  { label: string; title: string; body: string }
> = {
  leopard: {
    label: "Leopard dream",
    title: "Choose Yala.",
    body: "Yala is one of the best places on Earth to look for a wild leopard, and our drivers know the rocks, waterholes and quiet roads they use. Morning and evening are the golden hours — book a private jeep so we can wait where the action is, not where the crowd is.",
  },
  elephants: {
    label: "Elephants and family",
    title: "Udawalawe is famous for elephants — Yala gives you more variety.",
    body: "If seeing elephant herds easily is the whole dream, Udawalawe's open grassland is hard to beat. But if your family also wants deer, crocodiles, peacocks, bears and a chance of a leopard in the same drive, Yala keeps children excited from gate to gate.",
  },
  time: {
    label: "Short on time",
    title: "It depends where you sleep.",
    body: "Udawalawe sits closer to the south coast and Colombo side, so it can fit a shorter trip. Staying in Mirissa or Galle and dreaming of leopards? Our Yala day plans pick you up from your hotel — about 2 hours from Mirissa, roughly 3 to 3½ hours from Galle. Message us your hotel and dates and we will tell you honestly what fits.",
  },
};

const ROWS: { topic: string; yala: string; udawalawe: string }[] = [
  {
    topic: "Famous for",
    yala: "Leopards — Sri Lanka's best chance, plus sloth bears and huge variety",
    udawalawe: "Elephants — herds on open grassland around the reservoir",
  },
  {
    topic: "Leopards",
    yala: "The main event. Sightings are never guaranteed, but this is where to look",
    udawalawe: "They live there, but are rarely seen",
  },
  {
    topic: "Elephants",
    yala: "Regularly seen at waterholes and on the plains, in smaller groups",
    udawalawe: "The main event, year-round, easy to spot in the open",
  },
  {
    topic: "Landscape",
    yala: "Rocky outcrops, lagoons, scrub jungle and beach edge",
    udawalawe: "Open grassland and reservoir shore — long, clear views",
  },
  {
    topic: "Crowds",
    yala: "Sri Lanka's most famous park, so gates can be busy in season",
    udawalawe: "Usually quieter, with fewer jeeps at a sighting",
  },
  {
    topic: "From the south coast",
    yala: "Further east — about 2 hrs from Mirissa, roughly 3–3½ hrs from Galle",
    udawalawe: "Closer to the south coast and Colombo side — an easier short trip",
  },
  {
    topic: "Time needed",
    yala: "One morning or evening safari; a night near the park is relaxed",
    udawalawe: "One morning or evening safari fits most itineraries",
  },
  {
    topic: "Best for",
    yala: "Leopard dreams, photographers, wildlife variety in one drive",
    udawalawe: "Elephant lovers, families, a calmer first safari",
  },
];

const WILDLIFE = [
  {
    name: "Leopard",
    sub: "Yala's famous resident",
    src: "/images/one-day-in-yala-safari/leopard-rock.webp",
    alt: "Leopard resting on a rock in Yala",
  },
  {
    name: "Elephants",
    sub: "Udawalawe's famous herds",
    src: "/images/udawalawe-national-park-img1.jpg",
    alt: "Elephant herd on open grassland in Udawalawe",
  },
  {
    name: "Sloth bear",
    sub: "Shy, special to see in Yala",
    src: "/images/one-day-in-yala-safari/bear.webp",
    alt: "Sloth bear in Yala National Park",
  },
  {
    name: "Peacock",
    sub: "And hundreds of bird species",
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

export default function CompareSafari() {
  const [traveller, setTraveller] = useState<Traveller>("leopard");
  const verdict = VERDICTS[traveller];

  return (
    <div className={styles.page}>
      {/* HERO — Leopard vs Elephant */}
      <section aria-label="Yala vs Udawalawe">
        <div className={styles.heroSplit}>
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
              <span className={styles.captionSmall}>Yala</span>
              <span className={styles.captionName}>The leopard</span>
            </div>
          </div>
          <div className={styles.half}>
            <Image
              src="/images/udawalawe-national-park-img2.jpg"
              alt="Elephants walking through grassland in Udawalawe National Park"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 720px) 100vw, 50vw"
            />
            <div className={styles.caption}>
              <span className={styles.captionSmall}>Udawalawe</span>
              <span className={styles.captionName}>The elephants</span>
            </div>
          </div>
          <div className={styles.badge} aria-hidden="true">
            vs
          </div>
        </div>

        <div className={styles.head}>
          <p className={styles.kicker}>Yala vs Udawalawe · Honest guide</p>
          <h1 className={styles.h1}>
            Leopard country
            <br />
            or <em>elephant plains?</em>
          </h1>
          <p className={styles.lede}>
            Two great parks, two different dreams. Yala is where you look
            for leopards, bears and variety. Udawalawe is where elephant
            herds graze in the open. Here is the honest comparison — then
            our verdict for your kind of trip.
          </p>

          <div className={styles.ctaRow}>
            <a
              className={`${styles.btn} ${styles.btnWhats}`}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ChatIcon /> Ask us on WhatsApp
            </a>
            <a className={`${styles.btn} ${styles.btnGhost}`} href="#compare">
              Compare the parks <ArrowDownIcon />
            </a>
          </div>
        </div>

        <div className={styles.facts}>
          <div className={styles.fact}>
            <span className={styles.factValue}>Leopards</span>
            <span className={styles.factLabel}>Yala&apos;s famous strength</span>
          </div>
          <div className={styles.fact}>
            <span className={styles.factValue}>Elephants</span>
            <span className={styles.factLabel}>
              Udawalawe&apos;s famous strength
            </span>
          </div>
          <div className={styles.fact}>
            <span className={styles.factValue}>Variety</span>
            <span className={styles.factLabel}>more species in one Yala drive</span>
          </div>
          <div className={styles.fact}>
            <span className={styles.factValue}>Private</span>
            <span className={styles.factLabel}>our Yala jeep, only your group</span>
          </div>
        </div>
      </section>

      <div className={styles.rest}>
        <div className={styles.restInner}>
          <section id="compare" aria-label="Yala and Udawalawe compared">
            <p className={styles.eyebrow}>Side by side</p>
            <h2 className={styles.h2}>
              The honest
              <br />
              comparison.
            </h2>

            <table className={styles.compareTable}>
              <thead>
                <tr>
                  <th scope="col"> </th>
                  <th scope="col">Yala</th>
                  <th scope="col">Udawalawe</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.topic}>
                    <th scope="row">{row.topic}</th>
                    <td data-park="Yala">{row.yala}</td>
                    <td data-park="Udawalawe">{row.udawalawe}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className={styles.note}>
              Distances and road times are approximate and depend on
              traffic and your starting hotel. Wild animals are never
              guaranteed in either park — that is what makes a sighting
              real.
            </p>
          </section>

          <section aria-label="Which park should you choose">
            <p className={`${styles.eyebrow} ${styles.eyebrowMt}`}>
              Our verdict
            </p>
            <h2 className={styles.h2}>Which should you choose?</h2>

            <div
              className={styles.toggle}
              role="group"
              aria-label="Choose your kind of trip"
            >
              {(Object.keys(VERDICTS) as Traveller[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={styles.toggleBtn}
                  aria-pressed={traveller === key}
                  onClick={() => setTraveller(key)}
                >
                  {VERDICTS[key].label}
                </button>
              ))}
            </div>

            <div className={styles.cardBox}>
              <h3 className={styles.cardTitle}>{verdict.title}</h3>
              <p className={styles.tBody}>{verdict.body}</p>
            </div>
          </section>

          <section aria-label="Wildlife in both parks">
            <p className={`${styles.eyebrow} ${styles.eyebrowMt}`}>
              Inside the parks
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
          </section>

          <div className={styles.cards}>
            <div className={styles.cardBox}>
              <h3 className={styles.cardTitle}>Our Yala safari</h3>
              <ul className={`${styles.cardList} ${styles.cardListCheck}`}>
                <li>Private jeep — only your group</li>
                <li>Morning, evening or tailor-made</li>
                <li>Experienced Yala driver</li>
                <li>Hotel pickup available — ask us for your area</li>
              </ul>
            </div>
            <div className={styles.cardBox}>
              <h3 className={styles.cardTitle}>Ask us on WhatsApp</h3>
              <ul className={styles.cardList}>
                <li>Which park fits your dates and hotel?</li>
                <li>Price for your date and group size</li>
                <li>Park ticket cost</li>
                <li>Morning or evening for leopards?</li>
              </ul>
            </div>
          </div>

          <section aria-label="Questions travellers ask">
            <p className={`${styles.eyebrow} ${styles.eyebrowMt}`}>
              Travellers ask
            </p>
            {FAQS.map((faq) => (
              <details key={faq.q} className={styles.faq}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </section>

          <p className={styles.crossLink}>
            Coming from the coast? See our{" "}
            <Link href="/yala-safari-from-mirissa">
              Yala Safari from Mirissa
            </Link>{" "}
            and{" "}
            <Link href="/yala-safari-from-galle">Yala Safari from Galle</Link>{" "}
            day plans.
          </p>

          <div className={styles.finalCta}>
            <div className={styles.finalText}>
              <p className={styles.finalTitle}>
                Still deciding? Tell us your dream animal — we will answer
                honestly.
              </p>
              <p className={styles.finalSub}>
                Our private jeeps run in Yala, morning, evening and
                tailor-made, with hotel pickup. Reply on WhatsApp · +94 72
                211 2222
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
