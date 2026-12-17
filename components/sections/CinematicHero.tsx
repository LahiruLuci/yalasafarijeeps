"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./CinematicHero.module.css";

type SafariType = "Morning" | "Evening" | "Tailor-Made";

const SAFARI_TYPES: SafariType[] = ["Morning", "Evening", "Tailor-Made"];

const DESKTOP_SRC = "/videos/yala-hero-cinematic-desktop.mp4";
const MOBILE_SRC = "/videos/yala-hero-cinematic-mobile.mp4";
const DESKTOP_POSTER = "/videos/yala-hero-cinematic-desktop-poster.jpg";
const MOBILE_POSTER = "/videos/yala-hero-cinematic-mobile-poster.jpg";

export default function CinematicHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [safariType, setSafariType] = useState<SafariType>("Morning");
  const [isPlaying, setIsPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applySource = () => {
      const nextSrc = mobileQuery.matches ? MOBILE_SRC : DESKTOP_SRC;
      const nextPoster = mobileQuery.matches ? MOBILE_POSTER : DESKTOP_POSTER;
      if (video.poster !== nextPoster) video.poster = nextPoster;
      if (!video.src.endsWith(nextSrc)) {
        video.src = nextSrc;
        video.load();
      }
      setReducedMotion(motionQuery.matches);
      if (motionQuery.matches) {
        video.pause();
        setIsPlaying(false);
      } else {
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    applySource();
    mobileQuery.addEventListener("change", applySource);
    motionQuery.addEventListener("change", applySource);
    return () => {
      mobileQuery.removeEventListener("change", applySource);
      motionQuery.removeEventListener("change", applySource);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Yala Safari Jeeps, I would like to book a ${safariType} private Yala safari. Please share availability and details.`
  );
  const whatsappHref = `https://wa.me/94722112222?text=${whatsappMessage}`;

  return (
    <section className={styles.hero} aria-label="Private Yala safari jeep tours">
      <video
        ref={videoRef}
        className={styles.video}
        poster={DESKTOP_POSTER}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.giantWord} aria-hidden="true">
        YALA
      </div>

      <div className={styles.content}>
        <p className={`${styles.kicker} ${styles.reveal1}`}>
          Yala National Park · Sri Lanka
        </p>
        <h1 className={`${styles.headline} ${styles.reveal2}`}>
          Private Yala Safari
          <span>Jeep Tours</span>
        </h1>
        <p className={`${styles.subline} ${styles.reveal3}`}>
          Morning, evening and tailor-made safaris with a private jeep, local
          guide and hotel pickup. Leopard country, at golden hour.
        </p>

        <div
          className={`${styles.bookingBar} ${styles.reveal4}`}
          aria-label="Choose your safari"
        >
          <div
            className={styles.selector}
            role="group"
            aria-label="Safari type"
          >
            {SAFARI_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className={`${styles.selectorButton} ${
                  safariType === type ? styles.selectorActive : ""
                }`}
                aria-pressed={safariType === type}
                onClick={() => setSafariType(type)}
              >
                {type}
              </button>
            ))}
          </div>
          <div className={styles.actions}>
            <Link href="/booking" className={styles.bookButton}>
              Book Your Safari
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappButton}
              aria-label={`WhatsApp us about a ${safariType} safari`}
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.11 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87m8.42-18.3A11.8 11.8 0 0 0 12.04 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.47-8.41" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>

        <p className={`${styles.note} ${styles.reveal4}`}>
          No payment needed to enquire · We confirm availability on WhatsApp
        </p>
      </div>

      <button
        type="button"
        className={styles.playToggle}
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause background video" : "Play background video"}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.5-6.86a1.04 1.04 0 0 0 0-1.76L9.56 4.26A1.03 1.03 0 0 0 8 5.14Z" />
          </svg>
        )}
      </button>

      <button
        type="button"
        className={styles.scrollCue}
        aria-label="Scroll down to safari packages"
        onClick={() =>
          window.scrollBy({ top: window.innerHeight * 0.92, behavior: reducedMotion ? "auto" : "smooth" })
        }
      >
        <span>Explore</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </button>
    </section>
  );
}
