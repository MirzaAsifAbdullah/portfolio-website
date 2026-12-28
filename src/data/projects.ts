export type Project = {
  number: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  detailsUrl?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "rentora",
    name: "Rentora",
    description:
      "An equipment rental platform that connects customers with equipment owners, featuring rental management, role-based dashboards, and secure online payments.",
    image: "/projects/rentora.png",
    technologies: [
      "React",
      "Next.js",
      "MongoDB",
      "Node.js",
      "Express.js",
      "Stripe",
      "Better Auth",
      "JWT",
    ],
    githubUrl: "https://github.com/MirzaAsifAbdullah/rentora",
    liveUrl: "https://rentora-murex.vercel.app",
  },
  {
    number: "02",
    slug: "bloodbridge",
    name: "BloodBridge",
    description:
      "A blood donation platform that connects blood donors with people in need, making it easier to find donors and manage blood donation requests.",
    image: "/projects/bloodbridge.png",
    technologies: [
      "React",
      "Next.js",
      "MongoDB",
      "Node.js",
      "Express.js",
      "SSLCommerz",
      "Better Auth",
      "JWT",
    ],
    githubUrl: "https://github.com/MirzaAsifAbdullah/BloodBridge",
    liveUrl: "https://blood-bridge-nu-one.vercel.app",
  },
  {
    number: "03",
    slug: "wellbeing",
    name: "WellBeing",
    description:
      "A community-driven social development platform for creating, discovering, and joining local social service events and volunteer initiatives.",
    image: "/projects/wellbeing.png",
    technologies: [
      "React",
      "Next.js",
      "MongoDB",
      "Node.js",
      "Express.js",
      "Better Auth",
      "JWT",
    ],
    githubUrl: "https://github.com/MirzaAsifAbdullah/Event-Client",
    liveUrl: "https://event-steel-two.vercel.app",
  },
  {
    number: "04",
    slug: "news-portal",
    name: "News",
    description:
      "A modern news portal where users can explore the latest news, browse different categories, and stay updated with important stories.",
    image: "/projects/news-portal.png",
    technologies: ["React", "Next.js", "MongoDB"],
    githubUrl: "https://github.com/MirzaAsifAbdullah/news",
    liveUrl: "https://news-eight-delta-87.vercel.app",
  },
  {
    number: "05",
    slug: "bazar-dor",
    name: "BazarDor",
    description:
      "A price comparison platform that helps users explore and compare everyday product prices to make smarter shopping decisions.",
    image: "/projects/bazar-dor.png",
    technologies: ["React", "Next.js"],
    githubUrl: "https://github.com/MirzaAsifAbdullah/bazar-dor",
    liveUrl: "https://bazar-dor-mauve-one.vercel.app",
  },
  {
    number: "06",
    slug: "fitlog",
    name: "FitLog",
    description:
      "A fitness tracking application designed to help users monitor their fitness activities, track progress, and maintain a healthier lifestyle.",
    image: "/projects/fitlog.png",
    technologies: ["React", "Next.js"],
    githubUrl: "https://github.com/MirzaAsifAbdullah/Assignment-6",
    liveUrl: "https://assignment-6-gray-gamma.vercel.app/",
  },
];
