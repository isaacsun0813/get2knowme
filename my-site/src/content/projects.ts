export type ProjectId = "carbon" | "grey" | "prizesole" | "verdra";

export const projectsPage = {
  title: "Things I've built",
  github: { label: "More on GitHub", href: "https://github.com/isaacsun0813" },
};

// `id` picks the drawing in src/app/journal/ProjectArt.tsx. The first project
// gets the big playable drawing at the top of the page.
export const projects: {
  id: ProjectId;
  title: string;
  tagline: string;
  status: string;
  description: string;
  image?: string;
  link?: { label: string; href: string };
}[] = [
  {
    id: "carbon",
    title: "CarbonSight",
    tagline: "Train your model where the power is clean",
    status: "Researching",
    description:
      "Some power grids are a lot dirtier than others. CarbonSight finds the greenest AWS region that fits your budget and can launch your training job there.",
    link: {
      label: "See the code",
      href: "https://github.com/isaacsun0813/CarbonSight",
    },
  },
  {
    id: "grey",
    title: "Grey Market",
    tagline: "A marketplace for wholesale sneakers",
    status: "Discontinued",
    description:
      "It detected SKUs automatically and showed buyers what wholesale stock was available in real time.",
  },
  {
    id: "prizesole",
    title: "PrizeSole",
    tagline: "Sneaker sweepstakes",
    status: "Discontinued",
    description:
      "I co-founded this one and was the CTO. We shipped it on web and iOS.",
    image: "/photos/projects/PrizeSole.png",
  },
  {
    id: "verdra",
    title: "Verdra",
    tagline: "Stop paying for cloud you don't use",
    status: "Discontinued",
    description:
      "It found code that wastes compute, for a smaller bill and a smaller carbon footprint.",
    link: {
      label: "Visit Verdra",
      href: "https://verdratech.github.io/Verdra-Site/",
    },
  },
];
