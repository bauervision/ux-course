// app/tracks/page.tsx
import { meta as a11y } from "@/content/a11y/a11y-starter-pack";
import { meta as safe } from "@/content/foundations/safe-reuse-hard-misuse";
import { meta as states } from "@/content/states/loading-empty-error";

const tracks = {
  foundations: [safe],
  a11y: [a11y],
  states: [states],
} as const;

export default function TracksPage() {
  return (
    <section className="space-y-10">
      <h1 className="text-3xl font-semibold">Tracks</h1>

      <div id="foundations" className="space-y-4">
        <h2 className="text-xl font-medium">Foundations</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {tracks.foundations.map((m) => (
            <li key={m.slug} className="border rounded-lg p-4">
              <a href={`/lesson/${m.slug}`} className="block hover:underline">
                <div className="font-medium">{m.title}</div>
                {m.summary && <p className="text-sm opacity-80">{m.summary}</p>}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div id="a11y" className="space-y-4">
        <h2 className="text-xl font-medium">Accessibility by Default</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {tracks.a11y.map((m) => (
            <li key={m.slug} className="border rounded-lg p-4">
              <a href={`/lesson/${m.slug}`} className="block hover:underline">
                <div className="font-medium">{m.title}</div>
                {m.summary && <p className="text-sm opacity-80">{m.summary}</p>}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div id="states" className="space-y-4">
        <h2 className="text-xl font-medium">States & Feedback</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {tracks.states.map((m) => (
            <li key={m.slug} className="border rounded-lg p-4">
              <a href={`/lesson/${m.slug}`} className="block hover:underline">
                <div className="font-medium">{m.title}</div>
                {m.summary && <p className="text-sm opacity-80">{m.summary}</p>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
