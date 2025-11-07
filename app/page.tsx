import HighlightCard from "./components/HighlightCard";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import {
  releaseHighlights,
  timeline,
  productivityBoosts,
  roadmapFocus,
} from "./data/releases";

function HighlightGrid({ title, items }: { title: string; items: typeof releaseHighlights }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      <div className="grid-page">
        {items.map((item) => (
          <HighlightCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main>
      <Hero />

      <section className="section">
        <h2>Release highlights</h2>
        <p>
          Catch the features that need your attention right now. These highlights ship with tangible developer impact
          across performance, tooling, and platform reach.
        </p>
        <div className="grid-page">
          {releaseHighlights.map((item) => (
            <HighlightCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Recent milestones</h2>
        <p>
          Flutter&apos;s cadence brings fresh capabilities every quarter. Track the versions you should evaluate for your
          projects and what they unlock.
        </p>
        <Timeline entries={timeline} />
      </section>

      <HighlightGrid title="Productivity boosts" items={productivityBoosts} />
      <HighlightGrid title="Roadmap signals" items={roadmapFocus} />

      <footer className="footer">
        <div>
          Curated from official Flutter announcements, community calls, and package ecosystem changelogs.
        </div>
        <div>
          Continue exploring on <a href="https://flutter.dev" target="_blank" rel="noreferrer">flutter.dev</a>
        </div>
      </footer>
    </main>
  );
}
