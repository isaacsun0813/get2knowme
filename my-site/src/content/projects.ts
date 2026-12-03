export type ProjectId = "carbon" | "grey" | "prizesole" | "verdra";

export const projectsPage = {
  title: "Things I've built",
  github: { label: "More on GitHub", href: "https://github.com/isaacsun0813" },
};

// `id` picks the hand-drawn object, so a new id also needs a drawing in
// InkDrawings.tsx and a position in projects-sketchbook.css.
export const projects: {
  id: ProjectId;
  cover: string;
  subtitle: string;
  title: string;
  status: string;
  description: string;
  image?: string;
  link?: string;
}[] = [
  {
    id: "carbon",
    cover: "CarbonSight",
    subtitle: "Carbon-aware computing",
    title: "CarbonSight",
    status: "Researching",
    description:
      "Also interested in greener CI/CD pipelines, distributed systems, and broadly security specifically attacks.",
    link: "https://github.com/isaacsun0813/CarbonSight",
  },
  {
    id: "grey",
    cover: "Grey market",
    subtitle: "Sneaker marketplace",
    title: "Grey Market Sneaker Marketplace",
    status: "Discontinued",
    description:
      "A sneaker inventory management platform featuring agent-driven workflows, automated SKU detection, and real-time access to available wholesale inventory.",
  },
  {
    id: "prizesole",
    cover: "PrizeSole",
    subtitle: "Sneaker sweepstakes",
    title: "PrizeSole",
    status: "Discontinued",
    description: "B2B eCommerce sneaker sweepstakes platform",
    image: "/photos/projects/PrizeSole.png",
  },
  {
    id: "verdra",
    cover: "Verdra",
    subtitle: "Cloud compute optimization",
    title: "Verdra",
    status: "Discontinued",
    description:
      "Reduces infrastructure costs and improves carbon footprint by detecting common cloud compute inefficiencies",
    image: "/photos/projects/Verdra.png",
    link: "https://verdratech.github.io/Verdra-Site/",
  },
];
