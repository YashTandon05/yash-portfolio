export const bio = {
  name: "Yash Tandon",
  initials: "YT",
  role: "Data Science & Cognitive Science (ML) @ UC San Diego",
  education: {
    university: "University of California, San Diego",
    degrees: ["B.S. in Data Science", "B.S. in Cognitive Science"],
    specialization: "Machine Learning and Neural Computation",
    graduation: "Expected graduation · June 2027",
    gpa: "4.0/4.0",
    honors: [
      {
        label: "HDSI Undergraduate Research Scholarship",
        href: "/projects/food-bank-site-optimization",
      },
      { label: "Provost Honors · 9 quarters" },
    ],
  },
  involvements: [
    {
      logo: "/images/affiliations/cvrrxlisa.png",
      org: "Laboratory for Intelligent and Safe Automobiles (CVRRxLISA)",
      role: "Undergraduate Researcher",
    },
    {
      logo: "/images/affiliations/mi3-lab.png",
      org: "Machine Intelligence, Interaction, and Imagination (MI3) Lab",
      role: "Undergraduate Researcher",
    },
    {
      logo: "/images/affiliations/z-lab.png",
      org: "Z-Lab",
      role: "Undergraduate Researcher",
    },
    {
      logo: "/images/affiliations/tritonbots.png",
      org: "IEEE Tritonbots: RoboCup Competition",
      role: "AI Subteam Co-lead",
    },
    {
      logo: "/images/affiliations/triton-ai.png",
      org: "TritonAI Racing",
      role: "Robotics Engineer, JeepBot Project",
    },
  ],
  email: "ytandon@ucsd.edu",
  resume: "/resume.pdf",
  photo: "/images/headshot.jpeg",
  links: [
    { label: "GitHub", href: "https://github.com/YashTandon05", handle: "@YashTandon05" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/yashtandon05",
      handle: "/in/yashtandon05",
    },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=5V5BDuMAAAAJ",
      handle: "5V5BDuMAAAAJ",
    },
  ],
};

/** Used for <title>, OG tags, and the generated OG image. */
export const siteMeta = {
  title: `${bio.name} | AI/ML, Robotics, Software`,
  description:
    "Machine learning and perception research, robotics, and software engineering projects by Yash Tandon.",
  url: "https://yashtandon.dev",
} as const;
