import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <span className={styles.badge}>June 2024 · Flutter Developer Brief</span>
      <h1>What&apos;s new in Flutter for developers</h1>
      <p>
        Stay ahead with the latest release highlights, roadmap signals, and productivity upgrades shaping Flutter
        development across mobile, web, and desktop targets. Curated with actionable links so you can explore further.
      </p>
      <div className={styles.meta}>
        <span>Updated weekly</span>
        <span>Built for product engineers &amp; leads</span>
      </div>
    </section>
  );
}
