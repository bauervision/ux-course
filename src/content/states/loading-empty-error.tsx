// content/states/loading-empty-error.tsx
export const meta = {
  slug: "loading-empty-error",
  track: "States & Feedback",
  title: "Standardizing Loading, Empty, and Error",
  summary:
    "Replace spinners with skeletons, craft helpful empties, and make errors recoverable.",
  duration: 9,
  level: "Intermediate",
};

export default function Lesson() {
  return (
    <>
      <h2>Why it matters</h2>
      <p>
        Consistent states reduce user confusion and engineering drift. Ship a
        shared pattern and reuse it everywhere.
      </p>

      <h3>Pattern</h3>
      <ul>
        <li>
          <strong>Loading:</strong> skeletons mirroring final layout
        </li>
        <li>
          <strong>Empty:</strong> icon + 1–2 lines + primary action
        </li>
        <li>
          <strong>Error:</strong> brief cause + retry + contact link; keep
          context
        </li>
      </ul>
    </>
  );
}
