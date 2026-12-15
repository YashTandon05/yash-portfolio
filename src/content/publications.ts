/**
 * Publications: published papers first, then work under review, each group
 * newest first.
 *
 * `plain` is the part recruiters actually read: one sentence explaining the
 * paper to someone who won't open the PDF. Write it without jargon.
 */

export interface Publication {
  /** Stable unique id, used as the React key. Kebab-case, never reused. */
  id: string;
  title: string;
  /** Full author list. Your own name is bolded automatically. */
  authors: string;
  /** Conference or journal, e.g. "IEEE ITSC". */
  venue: string;
  year: string;
  /** One-sentence plain-English summary. */
  plain: string;
  /** Where it stands, if it isn't published yet. */
  status?: "Published" | "Accepted" | "Under review" | "Preprint";
  links?: { label: string; href: string }[];
  /** Slug of the related case study, linked both ways. */
  project?: string;
}

export const publications: Publication[] = [
  {
    id: "itsc-paper-1",
    title: "When Stopping Fails: Rethinking Minimal Risk Conditions through Human-Interactive Autonomous Driving for Safe Transportation Systems",
    authors: "Yash Tandon, Giovanni Tapia Lopez, Marcus Blennemann, Mohan Trivedi, Ross Greer",
    venue: "IEEE ITSC",
    year: "2026",
    status: "Published",
    plain:
      "Looks at real-world cases where autonomous vehicles fail by defaulting to 'stop and wait,' and argues for AVs that can instead read authority, accessibility needs, language, and the social dynamics of city streets.",
    links: [
      { label: "PDF", href: "https://arxiv.org/pdf/2606.29115" },
    ],
  },
  {
    id: "itsc-paper-2",
    title: "Vision-Language Work Zone Intelligence for Safety-Critical Speed Regulation of Mixed-Autonomy Vehicles in Dynamic Environments",
    authors: "Angel Martinez-Sanchez, Kianna Ng, Wesley Maia, Laura Fleig, Maitrayee Keskar, Erika Maquiling, Yash Tandon, Parthib Roy, Mohan Trivedi, Ross Greer",
    venue: "IEEE ITSC",
    year: "2026",
    status: "Published",
    plain: "Built a real-time, embedded AI perception system that gives autonomous vehicles map-independent, law-aware awareness of temporary work-zone speed limits, combining visual detection, semantic reasoning, and temporal state modeling to achieve 96.5% recall while running on low-cost hardware.",
    links: [
      { label: "PDF", href: "https://arxiv.org/pdf/2606.08860" },
    ],
  },
  {
    id: "doplan",
    project: "doplan-long-horizon-driving-instructions",
    title: "doPlan: A Variable-Horizon Dataset for Multi-Stage Language-Conditioned Planning in Autonomous Driving",
    authors: "Parthib Roy, Yash Tandon, Marcus Blennemann, Giovanni Tapia Lopez, Angel Martinez-Sanchez, Mohan M. Trivedi, Ross Greer",
    venue: "IEEE ICRA",
    year: "2027",
    status: "Under review",
    plain:
      "A real-world dataset of 5,154 natural-language passenger instructions aligned to nuPlan driving footage, built to test language-conditioned planning over long horizons. Evaluating four language-conditioned driving models showed their plans shift with instructions but not reliably in the requested direction, and fewer than 1 in 10 requested maneuvers fall inside their 5-second planning horizon.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2609.38028" },
    ],
  },
  {
    id: "av-id",
    title: "Reporting for Duty: Advancing Emergency Response for First-Responders via Autonomous Vehicle Identification (AV-ID) and Public Incident Reporting",
    authors: "Yash Tandon, Erika Maquiling, Ross Greer, Mohan M. Trivedi",
    venue: "IEEE IV",
    year: "2027",
    status: "Under review",
    plain:
      "A web platform that helps first responders identify which company operates a robotaxi from a single photo and returns that provider's emergency contacts. Classifiers reach over 95% accuracy on clean photos of 17 robotaxi platforms, and the system abstains and asks for a better photo when its calibrated confidence is low.",
  },
  {
    id: "frost",
    title: "FROST: Fewer Sampler Steps Cool Driving Policies",
    authors: "Wesley Maia, Yash Tandon, Kianna Ng, Ross Greer, Mohan M. Trivedi",
    venue: "CVPR",
    year: "2027",
    status: "Under review",
    plain:
      "Flow-matching driving planners can predict trajectories closer to the human drive with fewer sampler steps. FROST is an evaluation protocol showing that much of this gain comes from more concentrated plans, not better driving. Lowering only the initial noise reproduces the ten-step sampler's 19–27 cm error reduction within 5 cm across three NVIDIA Alpamayo models, raising it removes the gain, and in closed-loop simulation the cooled policy drives less actively and scores lower. Results hold on NVIDIA DRIVE AGX Thor hardware.",
  },
];
