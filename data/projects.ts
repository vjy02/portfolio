import type { Project } from "./types";

export const PROJECTS = [
  {
    title: "HackMelbourne",
    desc: "website revamp",
    color: "bg-neutral-800 text-white",
    github: "https://github.com/HackMelbourne/HackMelbourne.github.io",
    link: "https://hack.melbourne/",
    image: "/hackmelbourne.png",
  },
  {
    title: "Reddit Search",
    desc: "summarise reddit",
    color: "bg-[#FF4500] text-white",
    github: "https://github.com/vjy02/reddit-search",
    image: "/redditproject.png",
  },
  {
    title: "Clackmarket",
    desc: "keeb marketplace",
    color: "bg-teal-600 text-white",
    github: "https://github.com/vjy02/clackmarket",
    link: "https://www.clackmarket.com/",
    image: "/clackmarket.png",
  },
] satisfies Project[];