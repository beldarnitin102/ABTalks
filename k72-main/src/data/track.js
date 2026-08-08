import {
  Code2,
  Database,
  Layers3,
  Server,
  Braces,
  Terminal,
} from "lucide-react";

export const trackList = [
  {
    id: "full-stack",
    slug: "full-stack",

    name: "Full Stack",

    shortName: "FULL STACK",

    tag: "Most popular",

    description:
      "Build complete products from interface to API to database. Learn by shipping features that actually work together.",

    heroDescription:
      "A 60-day path for students who want to become capable full-stack developers by building real features instead of collecting tutorials.",

    icon: Layers3,

    accent: "ember",

    level: "Beginner → Intermediate",

    duration: "60 days",

    dailyTime: "45–90 min",

    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "Git & GitHub",
    ],

    outcomes: [
      "Build responsive React interfaces",
      "Design and consume REST APIs",
      "Work with databases and authentication",
      "Connect frontend, backend and database",
      "Deploy complete applications",
      "Build a public portfolio of shipped work",
    ],

    phases: [
      {
        number: "01",
        title: "Frontend foundations",
        days: "Days 01–15",
        description:
          "Build interfaces, reusable components, forms and responsive layouts.",
      },
      {
        number: "02",
        title: "Backend systems",
        days: "Days 16–30",
        description:
          "Create APIs, authentication, validation and server-side logic.",
      },
      {
        number: "03",
        title: "Full-stack features",
        days: "Days 31–45",
        description:
          "Connect frontend, backend and database into complete features.",
      },
      {
        number: "04",
        title: "Ship & polish",
        days: "Days 46–60",
        description:
          "Improve architecture, UX, performance and deploy your project.",
      },
    ],

    sampleTasks: [
      "Build a responsive dashboard",
      "Create an Express REST API",
      "Add JWT authentication",
      "Connect MongoDB to your API",
      "Build protected routes",
      "Deploy a full-stack application",
    ],
  },

  {
    id: "frontend",

    slug: "frontend",

    name: "Frontend",

    shortName: "FRONTEND",

    tag: "Design + code",

    description:
      "Turn designs into polished interfaces with strong interaction, responsive layouts and thoughtful motion.",

    heroDescription:
      "A 60-day frontend path focused on building interfaces that feel intentional, responsive and production-ready.",

    icon: Code2,

    accent: "ember",

    level: "Beginner → Intermediate",

    duration: "60 days",

    dailyTime: "45–90 min",

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "GSAP",
      "Git & GitHub",
    ],

    outcomes: [
      "Build responsive interfaces from scratch",
      "Create reusable React components",
      "Understand modern CSS layouts",
      "Add meaningful animations and interactions",
      "Build accessible UI components",
      "Create polished frontend projects",
    ],

    phases: [
      {
        number: "01",
        title: "Interface foundations",
        days: "Days 01–15",
        description:
          "Master layouts, typography, spacing, responsive design and component thinking.",
      },
      {
        number: "02",
        title: "Interactive UI",
        days: "Days 16–30",
        description:
          "Build forms, navigation, states and reusable interactive components.",
      },
      {
        number: "03",
        title: "Motion & systems",
        days: "Days 31–45",
        description:
          "Use animation intentionally to create interfaces that feel alive.",
      },
      {
        number: "04",
        title: "Production polish",
        days: "Days 46–60",
        description:
          "Build and polish a complete frontend product ready for your portfolio.",
      },
    ],

    sampleTasks: [
      "Recreate a modern landing page",
      "Build a responsive dashboard",
      "Create a reusable modal system",
      "Animate page transitions with GSAP",
      "Build a responsive navigation",
      "Ship a complete frontend project",
    ],
  },

  {
    id: "backend-dsa",

    slug: "backend-dsa",

    name: "Backend / DSA",

    shortName: "BACKEND / DSA",

    tag: "Deep work",

    description:
      "Strengthen problem solving while learning APIs, databases, backend architecture and the fundamentals behind reliable software.",

    heroDescription:
      "A 60-day track combining backend engineering with daily problem solving so you develop both implementation ability and engineering thinking.",

    icon: Server,

    accent: "ember",

    level: "Beginner → Intermediate",

    duration: "60 days",

    dailyTime: "45–90 min",

    technologies: [
      "Python",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "DSA",
      "Git",
    ],

    outcomes: [
      "Build backend APIs",
      "Understand request and response flow",
      "Work with databases",
      "Implement authentication and validation",
      "Improve algorithmic problem solving",
      "Think about systems beyond the UI",
    ],

    phases: [
      {
        number: "01",
        title: "Programming & DSA",
        days: "Days 01–15",
        description:
          "Build strong fundamentals through arrays, strings, recursion and problem solving.",
      },
      {
        number: "02",
        title: "Backend foundations",
        days: "Days 16–30",
        description:
          "Learn servers, routing, APIs, middleware and request handling.",
      },
      {
        number: "03",
        title: "Data & architecture",
        days: "Days 31–45",
        description:
          "Work with databases, authentication, validation and backend structure.",
      },
      {
        number: "04",
        title: "Engineering depth",
        days: "Days 46–60",
        description:
          "Combine problem solving and backend knowledge into production-style projects.",
      },
    ],

    sampleTasks: [
      "Solve array and string problems",
      "Build a REST API",
      "Create authentication middleware",
      "Design a MongoDB schema",
      "Implement API validation",
      "Build a backend project",
    ],
  },
];

export function getTrackBySlug(slug) {
  return trackList.find((track) => track.slug === slug) || null;
}