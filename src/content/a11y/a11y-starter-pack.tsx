// content/a11y/a11y-starter-pack.tsx
export const meta = {
  slug: "a11y-starter-pack",
  track: "Accessibility by Default",
  title: "The A11y Starter Pack",
  summary:
    "Landmarks, focus order, skip links, and sane defaults you can ship today.",
  duration: 8,
  level: "Beginner",
};

export default function Lesson() {
  return (
    <>
      <h2>TL;DR</h2>
      <ul>
        <li>
          Use semantic landmarks: <code>header</code>, <code>main</code>,{" "}
          <code>nav</code>, <code>footer</code>.
        </li>
        <li>Provide a skip link and respect tab order.</li>
        <li>
          Use <code>:focus-visible</code> and never remove focus outlines
          without a replacement.
        </li>
      </ul>

      <h3>Checklist</h3>
      <ul>
        <li>
          Skip link to <code>#content</code>
        </li>
        <li>
          Logical heading hierarchy (one <code>h1</code>)
        </li>
        <li>Labels + descriptions for controls</li>
        <li>Reduce-motion friendly micro-interactions</li>
      </ul>
    </>
  );
}
