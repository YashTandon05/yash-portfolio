"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { projects, type Project } from "@/content/projects";
import {
  filterProjects,
  selectableSkills,
  type MatchMode,
} from "@/content/skills";

/**
 * One selection, shared by the skill filter (which sets it) and the project list
 * (which honours it). Provider wraps the page body; `page.tsx` stays a server
 * component because the sections are passed through as children.
 */

interface SkillFilterValue {
  selected: string[];
  mode: MatchMode;
  /** Anything selected — every conditional in the UI keys off this. */
  active: boolean;
  isSelected(skill: string): boolean;
  toggle(skill: string): void;
  clear(): void;
  setMode(mode: MatchMode): void;
  /** Apply the current selection to a list. Identity when nothing is selected. */
  filter(list: readonly Project[]): Project[];
  /** Matches across the whole site, for counts. */
  matchCount: number;
  /** Total projects, for "N of M". */
  totalCount: number;
}

const SkillFilterContext = createContext<SkillFilterValue | null>(null);

/** Query keys. `?skills=PyTorch,ROS%202&match=all`: a filter view is a shareable URL. */
const SKILLS_PARAM = "skills";
const MATCH_PARAM = "match";

/**
 * One object rather than three `useState`s so the URL restore lands atomically —
 * a partial restore would flash a filtered grid with the wrong match mode.
 * `hydrated` starts false so the first client render matches the server HTML.
 */
interface FilterState {
  selected: string[];
  mode: MatchMode;
  hydrated: boolean;
}

const INITIAL: FilterState = { selected: [], mode: "any", hydrated: false };

export default function SkillFilterProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [{ selected, mode, hydrated }, setState] =
    useState<FilterState>(INITIAL);

  // Restore from the URL once. Unknown names are dropped rather than trusted —
  // the query string is user-editable, and a chip that matches nothing would sit
  // in the filter bar with no way to remove it.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    // Reading `window` is a one-shot read of an external system, and it has to
    // happen after hydration: seeding the initial state from the URL instead
    // would make the client's first render disagree with the server's HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({
      selected: (params.get(SKILLS_PARAM) ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter((s) => selectableSkills.has(s)),
      mode: params.get(MATCH_PARAM) === "all" ? "all" : "any",
      hydrated: true,
    });
  }, []);

  // Mirror the selection back into the URL. `replaceState` rather than a router
  // push: filtering is a view adjustment, not a navigation, and 20 chip clicks
  // should not mean 20 back-button presses to leave the page.
  useEffect(() => {
    if (!hydrated) return;

    const params = new URLSearchParams(window.location.search);
    if (selected.length > 0) {
      params.set(SKILLS_PARAM, selected.join(","));
    } else {
      params.delete(SKILLS_PARAM);
    }
    if (selected.length > 1 && mode === "all") {
      params.set(MATCH_PARAM, "all");
    } else {
      params.delete(MATCH_PARAM);
    }

    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );
  }, [hydrated, selected, mode]);

  const toggle = useCallback((skill: string) => {
    setState((current) => {
      const selected = current.selected.includes(skill)
        ? current.selected.filter((s) => s !== skill)
        : [...current.selected, skill];
      // The any/all switch only shows with two or more skills picked. Dropping
      // below that resets it, so a hidden "all" can't narrow the next pick.
      return { ...current, selected, mode: selected.length > 1 ? current.mode : "any" };
    });
  }, []);

  // Clearing also resets the match mode, so the next pick starts from the
  // default instead of a mode the visitor can no longer see.
  const clear = useCallback(
    () => setState((current) => ({ ...current, selected: [], mode: "any" })),
    [],
  );

  const setMode = useCallback(
    (next: MatchMode) => setState((current) => ({ ...current, mode: next })),
    [],
  );

  const value = useMemo<SkillFilterValue>(() => {
    const matchCount = filterProjects(projects, selected, mode).length;

    return {
      selected,
      mode,
      active: selected.length > 0,
      isSelected: (skill) => selected.includes(skill),
      toggle,
      clear,
      setMode,
      filter: (list) => filterProjects(list, selected, mode),
      matchCount,
      totalCount: projects.length,
    };
  }, [selected, mode, toggle, clear, setMode]);

  return (
    <SkillFilterContext.Provider value={value}>
      {children}
    </SkillFilterContext.Provider>
  );
}

export function useSkillFilter(): SkillFilterValue {
  const value = useContext(SkillFilterContext);
  if (!value) {
    throw new Error("useSkillFilter must be used inside <SkillFilterProvider>");
  }
  return value;
}
