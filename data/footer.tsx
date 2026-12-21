import { FaLinkedin, FaGithub } from "react-icons/fa";
import { FaFilePdf } from "react-icons/fa6";
import type { FooterItem } from "./types";

export const FOOTER_ITEMS = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/victoryoshida02",
    icon: FaLinkedin,
  },
  {
    name: "Github",
    url: "https://github.com/vjy02/",
    icon: FaGithub,
  },
  {
    name: "Resume",
    url: "https://drive.google.com/file/d/1iodvGx4BBUiv2N_dYpuDZCga66FYzn5g/view?usp=sharing",
    icon: FaFilePdf,
  },
] satisfies FooterItem[];