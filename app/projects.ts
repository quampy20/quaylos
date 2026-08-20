export type Project = {
  slug: string;
  name: string;
  category: string;
  year: string;
  url: string;
  image: string;
  gradient: string;
  summary: string;
  challenge: string;
  approach: string;
  result: string;
  services: string[];
};

export const projects: Project[] = [
  {
    slug: "come-glow-with-me",
    name: "Come Glow With Me",
    category: "Beauty · Ecommerce",
    year: "2026",
    url: "https://comeglowwithme.com",
    image: "/projects/comeglowwithme.jpg",
    gradient: "project-violet",
    summary: "A premium Korean skincare storefront that turns a complex product line into a calm, guided shopping experience.",
    challenge: "Create a credible beauty destination that feels personal and luxurious while helping customers understand unfamiliar products and rituals.",
    approach: "A high-touch editorial system pairs generous typography, product education, guided shopping paths, and a refined mobile experience.",
    result: "A distinctive storefront that gives the owner a premium presence and gives shoppers a clearer path from curiosity to purchase.",
    services: ["Brand direction", "Website design", "Ecommerce experience", "Responsive development"],
  },
  {
    slug: "campusrounds",
    name: "CampusRounds",
    category: "Education · SaaS",
    year: "2026",
    url: "https://campusrounds.com",
    image: "/projects/campusrounds.jpg",
    gradient: "project-blue",
    summary: "A focused digital platform connecting college representatives, school counselors, and the students they serve.",
    challenge: "Give a complex two-sided education platform a clear, trustworthy identity before the full product launch.",
    approach: "A concise story, disciplined information hierarchy, and direct contact path make the product understandable without overwhelming early visitors.",
    result: "A credible launch presence that communicates the platform’s purpose and creates a foundation for the full SaaS experience.",
    services: ["Product positioning", "Website design", "SaaS messaging", "Responsive development"],
  },
  {
    slug: "pebble-flow-rv",
    name: "Pebble Flow RV",
    category: "Editorial · Fan site",
    year: "2026",
    url: "https://pebbleflowrv.com",
    image: "/projects/pebbleflowrv.jpg",
    gradient: "project-cyan",
    summary: "An independent enthusiast publication built to make a category-changing electric RV easier to understand.",
    challenge: "Organize specifications, features, video, and editorial content into an independent resource that feels authoritative without appearing official.",
    approach: "Immersive product imagery, clear disclosure language, layered feature education, and an editorial structure built for future content growth.",
    result: "A visually confident fan site with a strong point of view, useful product education, and a foundation for search and advertising revenue.",
    services: ["Editorial strategy", "Website design", "Content architecture", "Responsive development"],
  },
];
