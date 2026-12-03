"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import MethodFlow from "@/components/MethodFlow";
import type { Concept, MethodStep } from "@/lib/home-content";

type Side = "customer" | "security";

const TABS: Record<Side, string> = {
  customer: "A customer’s problem",
  security: "A security problem",
};

const FLIP: Record<Side, string> = {
  customer: "how I take apart a customer’s mess",
  security: "how I take apart a security problem",
};

/**
 * Both playbooks in one spot, each a six-step chain with its ideas beside it.
 * The tab that is not showing always carries a pulsing pink dot, and a pink
 * hint under the content offers the other side.
 */
export default function PlaybookSwitch({
  fdeSteps,
  fdeConcepts,
  methodSteps,
  concepts,
}: {
  fdeSteps: MethodStep[];
  fdeConcepts: Concept[];
  methodSteps: MethodStep[];
  concepts: Concept[];
}) {
  const [side, setSide] = useState<Side>("customer");
  const other: Side = side === "customer" ? "security" : "customer";

  return (
    <div>
      <p className="mb-6 max-w-2xl text-base leading-7 text-body">
        Same habit on both sides: <span className="font-semibold text-signal">understand it before you touch it.</span>
      </p>

      <div role="tablist" aria-label="Playbook" className="inline-flex flex-wrap gap-1 border border-border p-1">
        {(Object.keys(TABS) as Side[]).map((key) => {
          const selected = key === side;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="playbook-panel"
              onClick={() => setSide(key)}
              className={`relative inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold transition ${
                selected
                  ? "bg-[var(--color-accent-muted)] text-accent"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {TABS[key]}
              {!selected && (
                <span className="relative inline-flex size-2" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-signal opacity-60 motion-safe:animate-ping" />
                  <span className="relative size-2 rounded-full bg-signal" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div id="playbook-panel" role="tabpanel" className="mt-8">
        {side === "customer" ? (
          <MethodFlow key="customer" steps={fdeSteps} concepts={fdeConcepts} />
        ) : (
          <MethodFlow key="security" steps={methodSteps} concepts={concepts} />
        )}
      </div>

      <button
        type="button"
        onClick={() => setSide(other)}
        className="group mt-8 inline-flex items-center gap-2 text-base font-medium text-body transition hover:text-foreground"
      >
        <span className="font-semibold text-signal">Now flip it:</span> {FLIP[other]}
        <ArrowRight size={16} className="text-signal transition group-hover:translate-x-1" />
      </button>
    </div>
  );
}
