import { Boxes, Calculator, ClipboardList, Code2, Dumbbell, FileCode2, Gamepad2, Globe, LockKeyhole, Network, Search, Timer, Wallet, type LucideIcon } from "lucide-react";

export type ProjectStatus = "Course project" | "Prototype" | "Project" | "Exercise";

export type Project = {
  id: string;
  title: string;
  category: string;
  icon: LucideIcon;
  description: string;
  technologies: string[];
  repositoryUrl: string;
  liveDemoUrl: string | null;
  screenshotPath: string | null;
  status: ProjectStatus;
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "findit",
    title: "FindIT",
    category: "Campus lost and found · Web application",
    icon: Search,
    description: "A campus lost-and-found system for reporting items, discovering potential matches, and managing reports and claims. Built for local development and academic demonstration.",
    technologies: ["PHP", "MariaDB", "JavaScript", "CSS"],
    repositoryUrl: "https://github.com/JBOOK26/FindIT",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Course project",
    featured: true,
  },
  {
    id: "router-automation",
    title: "Router Automation",
    category: "Networking · Automation",
    icon: Network,
    description: "A networking automation project with a web interface for running router diagnostics and viewing command output.",
    technologies: ["Python", "Flask", "Netmiko"],
    repositoryUrl: "https://github.com/JBOOK26/automationreal",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Course project",
    featured: true,
  },
  {
    id: "inventory-management-app",
    title: "Inventory Management App",
    category: "Team project · Inventory management",
    icon: Boxes,
    description:
      "A team-built inventory application with product and sales pages, API routes, MySQL, and authentication support.",
    technologies: ["Next.js", "React", "MySQL", "JWT"],
    repositoryUrl: "https://github.com/JBOOK26/Bucod-Dagoy-ADV101-final-project",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Course project",
    featured: true,
  },
  {
    id: "budgetbuddy",
    title: "BudgetBuddy",
    category: "Mobile app · Budget tracking",
    icon: Wallet,
    description:
      "A mobile budgeting app with account, transaction-entry, and transaction-history screens, built with Expo and React Native.",
    technologies: ["Expo", "React Native", "TypeScript", "Firebase"],
    repositoryUrl: "https://github.com/JBOOK26/BudgetBuddy",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Course project",
    featured: true,
  },
  {
    id: "gymsphere",
    title: "GymSphere",
    category: "Front-end prototype · Fitness",
    icon: Dumbbell,
    description:
      "A multi-section gym website prototype with membership and class-booking flows, built with HTML, CSS, and JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repositoryUrl: "https://github.com/JBOOK26/HCI",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Prototype",
    featured: false,
  },
  {
    id: "calculator",
    title: "PHP Calculator",
    category: "Web application · Calculator",
    icon: Calculator,
    description: "A calculator with arithmetic, square roots, percentages, and a session-based calculation history.",
    technologies: ["PHP", "CSS"],
    repositoryUrl: "https://github.com/JBOOK26/calculator",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Project",
    featured: false,
  },
  {
    id: "portfolio",
    title: "My Portfolio",
    category: "Web development · Portfolio",
    icon: Globe,
    description: "The source code for this portfolio, built to share my projects, skills, and learning journey.",
    technologies: ["Next.js", "React", "TypeScript", "CSS"],
    repositoryUrl: "https://github.com/JBOOK26/my-portfolio",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Project",
    featured: false,
  },
  {
    id: "inventory-adv101",
    title: "ADV101 Inventory Project",
    category: "Course project · Inventory management",
    icon: Boxes,
    description: "Another repository for the ADV101 inventory application, with product, sales, and authentication pages and API routes.",
    technologies: ["Next.js", "React", "MySQL"],
    repositoryUrl: "https://github.com/JBOOK26/adv101-project",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Course project",
    featured: false,
  },
  {
    id: "todo-app",
    title: "To-Do App",
    category: "Course project · Task management",
    icon: ClipboardList,
    description: "A task list with editing, search, completion filters, and browser storage.",
    technologies: ["Next.js", "React", "JavaScript"],
    repositoryUrl: "https://github.com/JBOOK26/bucod-adv101-pre-final",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Course project",
    featured: false,
  },
  {
    id: "login-registration",
    title: "Login & Registration",
    category: "Web development · Authentication exercise",
    icon: LockKeyhole,
    description: "A Next.js exercise with registration, login, and dashboard pages.",
    technologies: ["Next.js", "React", "JavaScript"],
    repositoryUrl: "https://github.com/JBOOK26/ADV-exercise-7",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Exercise",
    featured: false,
  },
  {
    id: "stopwatch",
    title: "React Stopwatch",
    category: "Web development · React exercise",
    icon: Timer,
    description: "A simple stopwatch with start, stop, and reset controls, built with React state and effects.",
    technologies: ["React", "JavaScript", "CSS"],
    repositoryUrl: "https://github.com/JBOOK26/Exercise-6",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Exercise",
    featured: false,
  },
  {
    id: "hangman",
    title: "Hangman",
    category: "JavaScript · Word game",
    icon: Gamepad2,
    description: "A command-line word guessing game with random questions, limited attempts, and hints.",
    technologies: ["JavaScript"],
    repositoryUrl: "https://github.com/JBOOK26/HANGMAN",
    liveDemoUrl: null,
    screenshotPath: null,
    status: "Exercise",
    featured: false,
  },
];

export const moreRepositories = [
  { name: "exercise5", description: "A Next.js starter exercise.", icon: Code2 },
  { name: "IPT1stApplication", description: "An application exercise shared as a ZIP archive.", icon: FileCode2 },
  { name: "Warm-up-Exercise", description: "JavaScript array method practice.", icon: Code2 },
  { name: "ADV101-Exercise-1", description: "JavaScript fundamentals and array exercises.", icon: Code2 },
].map((repository) => ({ ...repository, url: `https://github.com/JBOOK26/${repository.name}` }));
