/**
 * The skill filter's data: which skills exist, how many projects back each, and
 * how a selection narrows the project list.
 *
 * Skills come from `Project.skills`, which is typed against the closed list in
 * `skill-vocabulary.ts`. A chip can't point at zero projects (unused skills are
 * dropped) and can't be duplicated by a spelling variant.
 */

import { projects, type Project } from "./projects";
import { FEATURED_SKILLS, SKILL_GROUPS, type Skill } from "./skill-vocabulary";

/** How multiple selected skills combine. "any" is the default. */
export type MatchMode = "all" | "any";

export interface SkillFacet {
  name: Skill;
  /** Projects listing it. Always at least 1. */
  count: number;
}

const counts = new Map<Skill, number>();
for (const project of projects) {
  for (const skill of new Set(project.skills)) {
    counts.set(skill, (counts.get(skill) ?? 0) + 1);
  }
}

const facet = (name: Skill): SkillFacet | null => {
  const count = counts.get(name) ?? 0;
  return count > 0 ? { name, count } : null;
};

/** The chips shown before "More skills" opens. */
export const featuredFacets: SkillFacet[] = FEATURED_SKILLS.map(facet).filter(
  (f): f is SkillFacet => f !== null,
);

/** Every skill in use, by group, most-used first within each group. */
export const skillGroups: { label: string; facets: SkillFacet[] }[] = SKILL_GROUPS.map(
  (group) => ({
    label: group.label,
    facets: group.skills
      .map((name) => facet(name))
      .filter((f): f is SkillFacet => f !== null)
      .sort((a, b) => b.count - a.count),
  }),
).filter((group) => group.facets.length > 0);

/** Every selectable skill, used to validate skills restored from the URL. */
export const selectableSkills: ReadonlySet<string> = new Set(counts.keys());

export const skillCount = selectableSkills.size;

export function matchesSkills(
  project: Project,
  selected: readonly string[],
  mode: MatchMode,
): boolean {
  if (selected.length === 0) return true;
  const owned = new Set<string>(project.skills);
  return mode === "all"
    ? selected.every((skill) => owned.has(skill))
    : selected.some((skill) => owned.has(skill));
}

export function filterProjects(
  list: readonly Project[],
  selected: readonly string[],
  mode: MatchMode,
): Project[] {
  if (selected.length === 0) return [...list];
  return list.filter((p) => matchesSkills(p, selected, mode));
}
