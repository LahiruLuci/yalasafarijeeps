"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./OneDayHero.module.css";

/* Scenes copied verbatim from the design board's Concept 02.
   Clock fix: the board rendered the last two times as "15:45 PM" and
   "17:50 PM" — here they are correctly "3:45 PM" and "5:50 PM".
   Sunbar ticks stay 24-hour, as on the board. */
const SCENES = [
  {
    src: "/images/one-day-in-yala-safari/jeep-sunset.webp",
    alt: "A safari jeep driving into low golden sun on a dusty Yala track",
    time: "5:30",
    ampm: "AM",
    phase: "The gates open",
    tick: "05:30",
    kick: "05:30 · Before Sunrise",
    title: (
      <>
        One day.
        <br />
        A whole <em>wild world.</em>
      </>
    ),
    body: "This is a real safari day in Yala, hour by hour. Scroll, and live it — from the dark at the gate to the last light on the lagoon.",
  },
  {
    src: "/images/one-day-in-yala-safari/peacock.webp",
    alt: "A peacock perched on a branch in Yala with its long tail feathers trailing down",
    time: "6:45",
    ampm: "AM",
    phase: "First light",
    tick: "06:45",
    kick: "06:45 · First Light",
    title: (
      <>
        The forest
        <br />
        <em>wakes up</em> talking.
      </>
    ),
    body: "Peacocks flare in the first sun, hornbills cross the track, and somewhere close, a leopard is finishing his night.",
  },
  {
    src: "/images/one-day-in-yala-safari/bear.webp",
    alt: "A sloth bear walking through dry forest in Yala",
    time: "9:15",
    ampm: "AM",
    phase: "The forest floor",
    tick: "09:15",
    kick: "09:15 · The Forest Floor",
    title: (
      <>
        Look down.
        <br />
        The <em>bear</em> is digging.
      </>
    ),
    body: "Sloth bears tear into termite mounds while the jeep holds its breath. Yala's shyest resident, seen up close.",
  },
  {
    src: "/images/one-day-in-yala-safari/leopard-rock.webp",
    alt: "A leopard resting on a large rock in Yala, looking at the camera",
    time: "11:30",
    ampm: "AM",
    phase: "Leopard country",
    tick: "11:30",
    kick: "11:30 · Leopard Country",
    title: (
      <>
        On the rocks,
        <br />
        the <em>king</em> rests.
      </>
    ),
    body: "Midday heat drives the leopards onto the granite outcrops to catch the breeze. Your tracker knows every rock by name.",
  },
  {
    src: "/images/one-day-in-yala-safari/elephants-herd.webp",
    alt: "A large elephant herd crossing open grassland in Yala, a tusker in front",
    time: "3:45",
    ampm: "PM",
    phase: "The waterholes",
    tick: "15:45",
    kick: "15:45 · The Waterholes",
    title: (
      <>
        The giants
        <br />
        <em>gather.</em>
      </>
    ),
    body: "Afternoon is elephant hour — whole herds moving to water, calves learning the route they will walk for sixty years.",
  },
  {
    src: "/images/one-day-in-yala-safari/croc-sunset.webp",
    alt: "A crocodile gliding through still water glowing amber at sunset",
    time: "5:50",
    ampm: "PM",
    phase: "Last light",
    tick: "17:50",
    kick: "17:50 · Last Light",
    title: (
      <>
        End the day
        <br />
        where it <em>glows.</em>
      </>
    ),
    body: "Crocodiles drift through liquid gold as the light dies. Tomorrow, this seat could be yours.",
  },
];

/* Tint keyframes: [top rgba, bottom rgba] per stop — verbatim from the board. */
const TINTS: number[][][] = [
  [
    [10, 22, 38, 0.5],
    [8, 20, 14, 0.3],
  ],
  [
    [38, 30, 10, 0.18],
    [232, 118, 45, 0.16],
  ],
  [
    [0, 0, 0, 0.02],
    [0, 0, 0, 0.02],
  ],
  [
    [10, 10, 0, 0.05],
    [233, 180, 76, 0.07],
  ],
  [
    [30, 16, 0, 0.14],
    [232, 118, 45, 0.2],
  ],
  [
    [26, 8, 34, 0.38],
    [214, 84, 20, 0.3],
  ],
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (x: number) => x * x * (3 - 2 * x);
const win = (p: number, i: number, n: number) =>
  clamp(1 - Math.abs(p * (n - 1) - i), 0, 1);
const rgba = (c: number[]) =>
  `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${c[3].toFixed(2)})`;

export default function OneDayHero() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tintRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const capRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tickRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [clockIdx, setClockIdx] = useState(0);
  const clockIdxRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let ticking = false;

    const render = (p: number) => {
      const n = SCENES.length;
      for (let i = 0; i < n; i++) {
        const o = smooth(win(p, i, n));
        const scene = sceneRefs.current[i];
        if (scene) scene.style.opacity = String(o);
        const img = imgRefs.current[i];
        if (img) {
          const local = clamp(p * (n - 1) - (i - 0.5), 0, 1);
          img.style.transform = reduced
            ? "none"
            : `scale(1.07) translateY(${(local - 0.5) * -3.2}%)`;
        }
        const cap = capRefs.current[i];
        if (cap) {
          const co = smooth(clamp(win(p, i, n) * 1.15, 0, 1));
          cap.style.opacity = String(co);
          cap.style.transform = `translateY(${reduced ? 0 : (1 - co) * 26}px)`;
          cap.classList.toggle(styles.on, co > 0.6);
        }
      }
      const f = p * (n - 1);
      const i0 = Math.min(n - 2, Math.floor(f));
      const fr = f - i0;
      const top = [0, 0, 0, 0];
      const bot = [0, 0, 0, 0];
      for (let k = 0; k < 4; k++) {
        top[k] = lerp(TINTS[i0][0][k], TINTS[i0 + 1][0][k], fr);
        bot[k] = lerp(TINTS[i0][1][k], TINTS[i0 + 1][1][k], fr);
      }
      if (tintRef.current)
        tintRef.current.style.background = `linear-gradient(180deg, ${rgba(top)}, ${rgba(bot)})`;
      if (sunRef.current) sunRef.current.style.left = `${p * 100}%`;
      const idx = Math.round(f);
      tickRefs.current.forEach((t, d) => {
        if (t) t.classList.toggle(styles.on, d === idx);
      });
      if (idx !== clockIdxRef.current) {
        clockIdxRef.current = idx;
        setClockIdx(idx);
      }
      if (hintRef.current)
        hintRef.current.style.opacity = p > 0.04 ? "0" : "1";
    };

    const update = () => {
      ticking = false;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const stageH = stage.offsetHeight;
      const total = track.offsetHeight - stageH;
      const rect = track.getBoundingClientRect();
      const p = total > 0 ? clamp((0 - rect.top) / total, 0, 1) : 0;
      render(p);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const clock = SCENES[clockIdx];

  return (
    <section
      ref={trackRef}
      aria-labelledby="home-hero-title"
      className={styles.track}
    >
      <div ref={stageRef} className={styles.stage}>
        {SCENES.map((scene, i) => (
          <div
            key={scene.tick}
            ref={(el) => {
              sceneRefs.current[i] = el;
            }}
            className={styles.scene}
            style={{ opacity: i === 0 ? 1 : 0 }}
            aria-hidden={i !== clockIdx}
          >
            <Image
              ref={(el) => {
                imgRefs.current[i] = el;
              }}
              src={scene.src}
              alt={scene.alt}
              fill
              sizes="100vw"
              priority={i === 0}
              fetchPriority={i === 0 ? "high" : undefined}
              style={{ transform: "scale(1.07)" }}
            />
          </div>
        ))}
        <div ref={tintRef} className={styles.tint} aria-hidden="true" />
        <div className={styles.scrim} aria-hidden="true" />
        <div className={styles.scrimSide} aria-hidden="true" />

        <div className={styles.clock} aria-hidden="true">
          <div className={styles.time}>
            {clock.time}
            <small>{clock.ampm}</small>
          </div>
          <div className={styles.phase}>{clock.phase}</div>
        </div>

        {SCENES.map((scene, i) => {
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <div
              key={scene.tick}
              ref={(el) => {
                capRefs.current[i] = el;
              }}
              className={styles.cap}
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <p className={styles.kick}>{scene.kick}</p>
              <Heading id={i === 0 ? "home-hero-title" : undefined}>
                {scene.title}
              </Heading>
              <p>{scene.body}</p>
              {i === SCENES.length - 1 && (
                <div className={styles.ctaRow}>
                  <a
                    className={`${styles.btn} ${styles.btnO}`}
                    href="https://www.yalasafari.online/booking"
                  >
                    Book Your Safari
                  </a>
                  <a
                    className={`${styles.btn} ${styles.btnW}`}
                    href="https://wa.me/94722112222"
                    target="_blank"
                    rel="noopener"
                  >
                    WhatsApp Us
                  </a>
                </div>
              )}
            </div>
          );
        })}

        <div className={styles.sunbar} aria-hidden="true">
          <div className={styles.line}>
            <div ref={sunRef} className={styles.sun} />
          </div>
          <div className={styles.ticks}>
            {SCENES.map((scene, i) => (
              <span
                key={scene.tick}
                ref={(el) => {
                  tickRefs.current[i] = el;
                }}
                className={i === 0 ? styles.on : undefined}
              >
                {scene.tick}
              </span>
            ))}
          </div>
        </div>
        <div ref={hintRef} className={styles.hint}>
          Scroll through the day
        </div>
      </div>
    </section>
  );
}
