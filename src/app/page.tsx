// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative isolate">
      {/* Soft gradient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950" />

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:py-28">
        {/* Hero */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium opacity-80 dark:border-white/10">
            Free & modular • Built for engineers + designers
          </span>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Learn UX, faster.{" "}
            <span className="block text-lg font-normal opacity-70 sm:mt-2">
              Bite-sized lessons, solid patterns, interview-ready checklists.
            </span>
          </h1>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/lesson/safe-resuse-hard-misuse"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-600/20 transition hover:translate-y-[1px] hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Start learning
            </Link>
            <Link
              href="/tracks"
              className="inline-flex items-center justify-center rounded-xl border px-5 py-3 text-sm font-medium transition hover:bg-white/60 dark:border-white/10 dark:hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Browse tracks
            </Link>
          </div>

          {/* Quick value props */}
          <ul className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
            {[
              {
                title: "Bite-sized",
                desc: "5–10 min lessons with a concrete takeaway.",
              },
              {
                title: "A11y-first",
                desc: "Keyboard, screen readers, and contrast by default.",
              },
              {
                title: "Real patterns",
                desc: "Loading/Empty/Error, dialogs, forms, tables.",
              },
            ].map((it) => (
              <li
                key={it.title}
                className="rounded-2xl border p-4 backdrop-blur-md dark:border-white/10"
              >
                <div className="text-sm font-semibold">{it.title}</div>
                <p className="mt-1 text-sm opacity-80">{it.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Track cards */}
        <div className="mt-16">
          <h2 className="text-xl font-medium">Start here</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                href: "/lesson/safe-resuse-hard-misuse",
                title: "Foundations",
                subtitle: "Safe to reuse, hard to misuse",
                desc: "Component contracts, sensible defaults, and tokens.",
              },
              {
                href: "/lesson/a11y-starter-pack",
                title: "Accessibility",
                subtitle: "The A11y Starter Pack",
                desc: "Landmarks, focus order, skip links, focus-visible.",
              },
              {
                href: "/lesson/loading-empty-error",
                title: "States & Feedback",
                subtitle: "Loading • Empty • Error",
                desc: "Skeletons over spinners, helpful empties, recoverable errors.",
              },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group rounded-2xl border p-5 transition hover:-translate-y-[2px] hover:shadow-lg dark:border-white/10"
              >
                <div className="flex items-start justify-between">
                  <div className="text-sm font-semibold opacity-70">
                    {c.title}
                  </div>
                  <span
                    aria-hidden
                    className="rounded-full border px-2 py-0.5 text-xs opacity-60 group-hover:opacity-100 dark:border-white/10"
                  >
                    Lesson
                  </span>
                </div>
                <div className="mt-2 text-lg font-medium">{c.subtitle}</div>
                <p className="mt-1 text-sm opacity-80">{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA band */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-600 p-1">
          <div className="rounded-2xl bg-white/70 p-6 dark:bg-slate-950/70">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-base font-semibold">
                  Interview prep included
                </div>
                <p className="text-sm opacity-80">
                  Cheatsheets & practice prompts you can use the same day.
                </p>
              </div>
              <Link
                href="/prep"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-600/30 transition hover:translate-y-[1px] hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                Open prep
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
