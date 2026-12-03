import type { WorkRule } from "@/lib/home-content";

/**
 * Three house rules, each set as a big one-line claim with the evidence
 * underneath.
 */
export default function HowIWork({ rules }: { rules: WorkRule[] }) {
  return (
    <ol className="grid gap-4 lg:grid-cols-3">
      {rules.map((item) => (
        <li key={item.rule} className="flex flex-col border border-border p-6 transition hover:border-accent/50 sm:p-7">
          <span className="label-text text-xs text-accent">{item.rule}</span>
          <h3
            className="display-heading mt-4 text-balance text-foreground"
            style={{ fontSize: "clamp(1.45rem, 2.4vw, 1.9rem)", lineHeight: 1.12 }}
          >
            {item.line}
          </h3>
          <p className="mt-4 flex-1 text-base leading-7 text-body">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}
