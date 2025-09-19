// content/foundations/safe-resuse-hard-misuse.tsx
export const meta = {
  slug: "safe-resuse-hard-misuse", // kept as requested
  track: "Foundations",
  title: "Safe to Reuse, Hard to Misuse",
  summary:
    "Design component contracts that prevent foot-guns and encode best practices.",
  duration: 10,
  level: "Intermediate",
};

export default function Lesson() {
  return (
    <>
      <h2>Principle</h2>
      <p>
        Components should be <em>safe to reuse</em> and <em>hard to misuse</em>:
        strong defaults, clear props, and built-in accessibility.
      </p>

      <h3>Contract Checklist</h3>
      <ul>
        <li>Accessible by default (labels, roles, keyboard paths)</li>
        <li>Minimal required props; sensible defaults for the rest</li>
        <li>
          Variants via a single <code>variant</code> prop, not boolean soup
        </li>
        <li>Tokens for colors/spacing; no hardcoded inline styles</li>
        <li>Error boundaries & empty/loading states standardized</li>
      </ul>
    </>
  );
}
