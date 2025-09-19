// app/lesson/[slug]/page.tsx
import type { Metadata } from "next";

// Import lesson content (TSX)
import A11yStarter, {
  meta as a11yMeta,
} from "@/content/a11y/a11y-starter-pack";
import SafeReuse, {
  meta as safeMeta,
} from "@/content/foundations/safe-reuse-hard-misuse";
import LoadingEmptyError, {
  meta as statesMeta,
} from "@/content/states/loading-empty-error";

type LessonEntry = {
  meta: {
    slug: string;
    track: string;
    title: string;
    summary?: string;
    duration?: number;
    level?: string;
  };
  Component: React.ComponentType;
};

const registry: Record<string, LessonEntry> = {
  [a11yMeta.slug]: { meta: a11yMeta, Component: A11yStarter },
  [safeMeta.slug]: { meta: safeMeta, Component: SafeReuse },
  [statesMeta.slug]: { meta: statesMeta, Component: LoadingEmptyError },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(registry).map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const entry = registry[params.slug];
  if (!entry) return { title: "Lesson not found" };
  return { title: `${entry.meta.title} — UX Course` };
}

export default function LessonPage({ params }: { params: { slug: string } }) {
  const entry = registry[params.slug];

  if (!entry) {
    return (
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Lesson not found</h1>
        <p className="opacity-80">
          We couldn’t find a lesson for “{params.slug}”.
        </p>
      </div>
    );
  }

  const { meta, Component } = entry;

  return (
    <article className="prose dark:prose-invert max-w-none">
      <header className="mb-6">
        <p className="text-xs uppercase tracking-wider opacity-70">
          {meta.track}
        </p>
        <h1 className="text-3xl font-semibold">{meta.title}</h1>
        {meta.summary && <p className="opacity-80">{meta.summary}</p>}
        <div className="mt-2 text-xs opacity-70">
          {meta.level ? <span>{meta.level}</span> : null}
          {meta.duration ? (
            <span>
              {meta.level ? " • " : ""}
              {meta.duration} min
            </span>
          ) : null}
        </div>
      </header>

      <Component />

      <nav className="mt-10 text-sm">
        <a href="/tracks" className="underline">
          ← Back to tracks
        </a>
      </nav>
    </article>
  );
}
