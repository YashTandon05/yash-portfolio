"use client";

import { useId, useMemo, useRef, useState } from "react";
import { projects } from "@/content/projects";
import {
  featuredFacets,
  filterProjects,
  skillCount,
  skillGroups,
  type SkillFacet,
} from "@/content/skills";
import { useSkillFilter } from "./SkillFilterProvider";
import { CheckIcon, ChevronDownIcon } from "./Icons";

const plural = (n: number) => `${n} project${n === 1 ? "" : "s"}`;

/**
 * The skill filter, docked directly above the project list it narrows.
 *
 * Eight common skills show by default; "More skills" swaps them for every skill,
 * grouped. The chips are one stop in the tab order (arrow keys move between
 * them), so a keyboard user can pass the filter in a single Tab. "Any / all"
 * only appears once two skills are picked, the first point it means anything.
 */
export default function SkillFilter() {
  const { selected, mode, active, isSelected, toggle, clear, setMode, matchCount, totalCount } =
    useSkillFilter();
  const [expanded, setExpanded] = useState(false);
  const [focusIndex, setFocusIndex] = useState(0);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const labelId = useId();
  const panelId = useId();

  // Collapsed: the featured chips, plus any selected skill that isn't one of
  // them, so a selection never disappears from view.
  const visibleGroups = useMemo(() => {
    if (expanded) return skillGroups;
    const extra = skillGroups
      .flatMap((g) => g.facets)
      .filter((f) => selected.includes(f.name) && !featuredFacets.some((x) => x.name === f.name));
    return [{ label: "", facets: [...featuredFacets, ...extra] }];
  }, [expanded, selected]);

  const flat = visibleGroups.flatMap((g) => g.facets);
  const activeIndex = Math.min(focusIndex, flat.length - 1);

  // In "all" mode, a chip that would leave zero matches is disabled up front.
  const deadEnds = useMemo(() => {
    const dead = new Set<string>();
    if (mode !== "all" || selected.length < 2) return dead;
    for (const f of skillGroups.flatMap((g) => g.facets)) {
      if (selected.includes(f.name)) continue;
      if (filterProjects(projects, [...selected, f.name], "all").length === 0) dead.add(f.name);
    }
    return dead;
  }, [mode, selected]);

  const moveFocus = (to: number) => {
    const next = (to + flat.length) % flat.length;
    setFocusIndex(next);
    chipRefs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => moveFocus(activeIndex + 1),
      ArrowDown: () => moveFocus(activeIndex + 1),
      ArrowLeft: () => moveFocus(activeIndex - 1),
      ArrowUp: () => moveFocus(activeIndex - 1),
      Home: () => moveFocus(0),
      End: () => moveFocus(flat.length - 1),
    };
    const run = keys[e.key];
    if (run) {
      e.preventDefault();
      run();
    }
  };

  let chipIndex = 0;
  const renderChip = (f: SkillFacet) => {
    const index = chipIndex++;
    const on = isSelected(f.name);
    const dead = deadEnds.has(f.name);
    return (
      <li key={f.name}>
        <button
          ref={(el) => {
            chipRefs.current[index] = el;
          }}
          type="button"
          tabIndex={index === activeIndex ? 0 : -1}
          onClick={dead ? undefined : () => toggle(f.name)}
          onFocus={() => setFocusIndex(index)}
          aria-pressed={on}
          aria-disabled={dead || undefined}
          title={dead ? "No project has this together with everything already picked" : plural(f.count)}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-[3px] border px-3 text-sm transition-colors sm:min-h-9 ${
            on
              ? "border-marker bg-marker/12 font-medium text-ink"
              : dead
                ? "cursor-not-allowed border-ink/10 text-graphite/60"
                : "border-ink/15 bg-paper text-ink hover:border-ink/40"
          }`}
        >
          {on && <CheckIcon className="h-3 w-3 text-marker" />}
          {f.name}
          <span className="sr-only">, {plural(f.count)}</span>
        </button>
      </li>
    );
  };

  return (
    <div className="mt-10 rounded-[4px] border border-ink/12 bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p id={labelId} className="text-sm font-medium text-ink">
          Filter by skill
        </p>
        <p aria-live="polite" className="text-sm text-graphite tabular-nums">
          {active ? (
            <>
              Showing <span className="font-medium text-ink">{matchCount}</span> of {totalCount}{" "}
              projects
            </>
          ) : (
            <>All {totalCount} projects</>
          )}
        </p>
      </div>

      <div
        role="toolbar"
        aria-labelledby={labelId}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        id={panelId}
        className="mt-3"
      >
        {visibleGroups.map((group) =>
          group.label ? (
            <div key={group.label} className="mt-4 first:mt-1">
              <p className="text-[13px] text-graphite">{group.label}</p>
              <ul className="mt-2 flex flex-wrap gap-2">{group.facets.map(renderChip)}</ul>
            </div>
          ) : (
            <ul key="featured" className="flex flex-wrap gap-2">
              {group.facets.map(renderChip)}
            </ul>
          ),
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-3">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={panelId}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-marker sm:min-h-9"
        >
          {expanded ? "Fewer skills" : `More skills (${skillCount - featuredFacets.length})`}
          <ChevronDownIcon
            className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </button>

        {selected.length > 1 && (
          <div
            role="group"
            aria-label="How the picked skills combine"
            className="flex items-center gap-2 text-sm text-graphite"
          >
            <span>Projects with</span>
            <div className="flex overflow-hidden rounded-[3px] border border-ink/15">
              {(["any", "all"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMode(option)}
                  aria-pressed={mode === option}
                  className={`min-h-9 px-3 text-sm transition-colors ${
                    mode === option ? "bg-marker/12 font-medium text-ink" : "text-graphite hover:text-ink"
                  }`}
                >
                  {option === "any" ? "any of these" : "all of these"}
                </button>
              ))}
            </div>
          </div>
        )}

        {active && (
          <button
            type="button"
            onClick={clear}
            className="ml-auto inline-flex min-h-11 items-center text-sm font-medium text-marker transition-opacity hover:opacity-80 sm:min-h-9"
          >
            Clear filter
          </button>
        )}
      </div>
    </div>
  );
}
