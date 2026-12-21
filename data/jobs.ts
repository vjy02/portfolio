import type { JobExperience } from "./types";

export const JOB_EXPERIENCES = [
  {
    company: "Canva",
    link: "https://www.canva.com",
    logo: "/canvalogo.png",
    date: "Feb. 2025 - Present",
    roles: [
      {
        title: "Software Engineer",
        description:
          "B2B focus on growth, retention and develop Enterprise wanted features across the product.",
      },
    ],
  },
  {
    company: "Elentar",
    link: "https://www.elentar.com",
    logo: "/elentarlogo.png",
    date: "May 2024 - Feb. 2025",
    roles: [
      {
        title: "Software Engineer",
        description:
          "Founding frontend engineer, developed a web app used by national energy distributors to monitor and analyse their renewable energy devices.",
      },
    ],
  },
  {
    company: "Commonwealth Bank",
    link: "https://www.commbank.com.au",
    logo: "/cbalogo.png",
    date: "Nov. 2023 - Feb. 2024",
    roles: [
      {
        title: "Software Engineer Intern",
        description:
          "Created an automated internal test tool web app from scratch, replacing an old deprecated Java version used by test engineers.",
      },
    ],
  },
] satisfies JobExperience[];