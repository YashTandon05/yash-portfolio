/**
 * The skill filter's vocabulary: a closed list, in the words a recruiter would
 * search for.
 *
 * `Project.skills` is typed against this list, so a misspelling, a case variant
 * ("pandas" vs "Pandas") or a one-off library name fails the type check instead
 * of quietly becoming its own chip. Library-level detail (torch.compile, Typer,
 * nuPlan devkit…) belongs in `Project.stack`, which only the case study shows.
 *
 * To add a skill: put it in the group it belongs to, then list it on the
 * projects that use it. A skill no project lists is simply not shown.
 */

export const SKILL_GROUPS = [
  {
    label: "Languages",
    skills: ["Python", "C++", "Java", "TypeScript", "R"],
  },
  {
    label: "Machine learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "XGBoost",
      "Computer vision",
      "Reinforcement learning",
      "LLMs",
      "Interpretability",
      "Model optimization",
      "Model evaluation",
    ],
  },
  {
    label: "Robotics & autonomy",
    skills: [
      "Autonomous driving",
      "Robot learning",
      "ROS 2",
      "Path planning",
      "GPS / GNSS",
      "Embedded systems",
      "Simulation",
    ],
  },
  {
    label: "Data",
    skills: [
      "pandas",
      "NumPy",
      "Statistics",
      "Optimization",
      "Geospatial",
      "Data pipelines",
      "Web scraping",
    ],
  },
  {
    label: "Software & infrastructure",
    skills: ["FastAPI", "Web apps", "Docker", "AWS", "CUDA", "CI/CD", "Static analysis"],
  },
] as const;

export type Skill = (typeof SKILL_GROUPS)[number]["skills"][number];

/**
 * The chips shown before "More skills" is opened: the skills most recruiters
 * scan for in this candidate's areas, in reading order. Kept to 8 so the filter
 * fits on one line at desktop width.
 */
export const FEATURED_SKILLS: readonly Skill[] = [
  "Python",
  "PyTorch",
  "Computer vision",
  "Autonomous driving",
  "Reinforcement learning",
  "ROS 2",
  "C++",
  "AWS",
];
