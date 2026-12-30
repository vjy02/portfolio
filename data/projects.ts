import type { Project } from "./types";

export const PROJECTS = [
  {
    title: "HackMelbourne",
    desc: "website revamp",
    color: "bg-neutral-800 text-white",
    github: "https://github.com/HackMelbourne/HackMelbourne.github.io",
    image: "/hackmelbourne.png",
    imageLink: "https://hack.melbourne/",
  },
  {
    title: "Reddit Search",
    desc: "summarise reddit",
    color: "bg-[#FF4500] text-white",
    github: "https://github.com/vjy02/reddit-search",
    image: "/redditproject.png",
    imageLink: "https://github.com/vjy02/reddit-search",
  },
  {
    title: "Clackmarket",
    desc: "keeb marketplace",
    color: "bg-teal-600 text-white",
    github: "https://github.com/vjy02/clackmarket",
    image: "/clackmarket.png",
    imageLink: "https://www.clackmarket.com/",
  },
] satisfies Project[];