import type { IconType } from "react-icons";

export type FooterItem = {
  name: string;
  url: string;
  icon: IconType;
};

export type Role = {
  title: string;
  description?: string;
};

export type JobExperience = {
  company: string;
  link: string;
  logo: string;
  date: string;
  roles: Role[];
};

export type Project = {
  title: string;
  desc: string;
  color: string;
  github?: string;
  image: string;
  imageLink: string;
};