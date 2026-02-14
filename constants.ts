
import { Project, ExperienceItem, SkillCategory } from './types';

export const RESUME_DATA = {
  name: "SHIVAM AGRAHARI",
  title: "Full-Stack Developer",
  email: "agraharishivam6388@gmail.com",
  phone: "+91-6388469930",
  github: "https://github.com/Shivam6388469930",
  linkedin: "https://www.linkedin.com/in/shivam-agrahari-1a816b240/",
  summary: "Dynamic Full-Stack Developer with expertise in building responsive UIs and robust RESTful APIs. Passionate about modern web technologies and optimizing system performance.",
};

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Job Portal",
    description: "A comprehensive job board platform with JWT authentication, multiple user roles, and real-time application tracking.",
    tech: ["Next.js 15", "MongoDB Atlas", "Cloudinary", "Tailwind CSS"],
    liveLink: "#",
    image: "https://picsum.photos/seed/jobs/800/600"
  },
  {
    id: "2",
    title: "FigureFit E-commerce",
    description: "Full-featured fashion store with product management, shopping cart flow, and secure checkout integration.",
    tech: ["Next.js 15", "MongoDB", "Cloudinary", "Tailwind CSS"],
    liveLink: "#",
    image: "https://picsum.photos/seed/fashion/800/600"
  },
  {
    id: "3",
    title: "Universe Capital Website",
    description: "Official corporate website designed to showcase company services with high performance and modern UI/UX.",
    tech: ["React", "Next.js", "Node.js", "Express"],
    liveLink: "#",
    image: "https://picsum.photos/seed/capital/800/600"
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "e1",
    company: "Universe Capital",
    role: "IT Executive",
    period: "Sep 2025 - Present",
    description: [
      "Developed and delivered three production-ready websites including FigureFit e-commerce.",
      "Integrated multi-email communication workflows for business automation.",
      "Maintaining backend production servers and front-end development systems."
    ]
  },
  {
    id: "e2",
    company: "Visvik Business Solutions",
    role: "FullStack Developer",
    period: "June 2025 - Sep 2025",
    description: [
      "Developed responsive front-end interfaces for BobbyMart, a multi-vendor platform.",
      "Delivered smooth API integration and optimized cross-browser performance."
    ]
  },
  {
    id: "e3",
    company: "Sarthak Tech",
    role: "SDE",
    period: "Nov 2024 - April 2025",
    description: [
      "Developed RESTful APIs with Node.js and MongoDB.",
      "Implemented secure auth using JWT and OAuth.",
      "Optimized backend performance by 30% through caching and query optimization."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "C", "HTML/CSS"]
  },
  {
    name: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Node.js", "Express.js"]
  },
  {
    name: "DevOps & Tools",
    skills: ["Docker", "Jenkins", "AWS", "Terraform", "Ansible", "Linux", "Git/GitHub"]
  },
  {
    name: "Databases",
    skills: ["MySQL", "MongoDB"]
  }
];
