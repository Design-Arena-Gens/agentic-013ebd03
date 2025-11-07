import Link from "next/link";
import styles from "./HighlightCard.module.css";
import type { Highlight } from "../data/releases";

type Props = {
  item: Highlight;
};

export default function HighlightCard({ item }: Props) {
  return (
    <article className={styles.card}>
      <header>
        <h3>{item.title}</h3>
        <div className={styles.tags}>
          {item.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      </header>
      <p>{item.teaser}</p>
      <Link href={item.link} target="_blank" rel="noreferrer">
        Dive deeper →
      </Link>
    </article>
  );
}
