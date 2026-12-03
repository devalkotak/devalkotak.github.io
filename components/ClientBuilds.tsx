"use client";

import { useCallback, useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import useHashOpen from "@/components/useHashOpen";
import type { ClientBuild } from "@/lib/home-content";

/**
 * Client builds. Same accordion rows as the security work below it, with a
 * status label where the case studies carry a metric, because none of these
 * is live yet and the label has to say so before anything else does.
 */
export default function ClientBuilds({ builds }: { builds: ClientBuild[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const slugs = useMemo(() => builds.map((build) => build.slug), [builds]);
  const openOne = useCallback((index: number) => setOpen(index), []);
  useHashOpen("build-", slugs, openOne);

  return (
    <div className="divide-y divide-border border-y border-border">
      {builds.map((build, index) => {
        const isOpen = open === index;
        const panelId = `build-${build.slug}-panel`;
        return (
          <article key={build.slug} id={`build-${build.slug}`} className="scroll-mt-24">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-5 rounded-2xl px-3 py-6 text-left transition hover:bg-surface sm:grid-cols-[1fr_auto_auto]"
            >
              <span className="min-w-0">
                <span className="label-text block text-[13px] text-accent">{build.client}</span>
                <span
                  className="display-heading mt-1.5 block leading-tight text-foreground"
                  style={{ fontSize: "clamp(1.15rem, 2.4vw, 1.55rem)" }}
                >
                  {build.name}
                </span>
                <span className="mt-2 block max-w-2xl text-sm leading-6 text-muted">
                  {build.summary}
                </span>
                <span className="label-text mt-3 block text-xs text-foreground sm:hidden">
                  {build.status}
                </span>
              </span>
              <span className="label-text hidden border border-border px-3 py-1 text-xs text-foreground sm:block">
                {build.status}
              </span>
              <span className="text-muted transition group-hover:text-accent">
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>

            <div
              id={panelId}
              className={`grid transition-[grid-template-rows] duration-300 ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-x-10 gap-y-6 px-3 pb-8 md:grid-cols-2">
                  <Field label="What I built">{build.built}</Field>
                  <Field label="How it is secured">{build.secured}</Field>
                  <Field label="A decision worth showing">{build.decision}</Field>
                  <Field label="Where it stands" accent>
                    {build.standing}
                  </Field>
                  <div className="flex flex-wrap items-center gap-2 md:col-span-2">
                    {build.stack.map((item) => (
                      <span
                        key={item}
                        className="label-text border border-border px-2.5 py-1 text-xs text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function Field({
  label,
  accent,
  children,
}: {
  label: string;
  accent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="label-text text-xs text-muted">{label}</p>
      <p className={`mt-2 text-sm leading-6 ${accent ? "text-foreground" : "text-body"}`}>
        {children}
      </p>
    </div>
  );
}
