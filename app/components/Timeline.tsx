import Link from "next/link";
import styles from "./Timeline.module.css";
import type { TimelineEntry } from "../data/releases";

type Props = {
  entries: TimelineEntry[];
};

export default function Timeline({ entries }: Props) {
  return (
    <div className={styles.timeline}>
      {entries.map((entry) => (
        <article key={entry.version} className={styles.item}>
          <header>
            <span className={styles.version}>Flutter {entry.version}</span>
            <h4>{entry.codename}</h4>
            <time>{entry.date}</time>
          </header>
          <p>{entry.summary}</p>
          <Link href={entry.link} target="_blank" rel="noreferrer">
            Release notes →
          </Link>
        </article>
      ))}
    </div>
  );
}
