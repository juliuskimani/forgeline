export type LinkCard = {
  title: string;
  description: string;
  href: string;
  image?: string;
  badge?: string;
  external?: boolean;
};

export type LinkSection = {
  id: string;
  heading: string;
  cards: LinkCard[];
};

export const brand = {
  name: "Forge & Filament",
  tagline: "Engineering designs, printed by you.",
  logoText: "FF",
  hero: {
    title: "Engineering Designs for the Modern Desk",
    description:
      "Functional, print-in-place designs engineered for real-world use. Buy the STL packs, print at home, and build a setup that works as hard as you do.",
  },
};

export const sections: LinkSection[] = [
  {
    id: "stl-packs",
    heading: "Best-Selling Design Packs",
    cards: [
      {
        title: "ModuShelf STL Pack",
        description: "Our modular desk shelf system",
        href: "#",
        image:
          "https://images.pexels.com/photos/19124461/pexels-photo-19124461.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        badge: "Best Seller",
      },
      {
        title: "GridRail STL Pack",
        description: "Rail system with mounts for your desk gear",
        href: "#",
        image:
          "https://images.pexels.com/photos/17301204/pexels-photo-17301204.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
      {
        title: "Field Notebook STL Pack",
        description: "A rugged notebook you print yourself",
        href: "#",
        image:
          "https://images.pexels.com/photos/20552667/pexels-photo-20552667.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
        badge: "New",
      },
      {
        title: "Flip Calendar STL Pack",
        description: "A desk calendar you print yourself",
        href: "#",
        image:
          "https://images.pexels.com/photos/31137405/pexels-photo-31137405.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      },
    ],
  },
  {
    id: "tools",
    heading: "Free Tools",
    cards: [
      {
        title: "Shelf Planner",
        description: "Free tool to design your shelf to scale",
        href: "#",
      },
    ],
  },
  {
    id: "printers",
    heading: "Don't Have a 3D Printer?",
    cards: [
      {
        title: "Our Printer Picks",
        description: "What we use and where to start",
        href: "#",
        external: true,
      },
      {
        title: "Buy From Licensed Sellers",
        description: "Shops licensed to print and sell our designs",
        href: "#",
      },
      {
        title: "Get a Commercial License",
        description: "Sell prints of our designs and get listed as a licensed seller",
        href: "#",
      },
    ],
  },
  {
    id: "gear",
    heading: "Desk Setup + Content Gear",
    cards: [
      {
        title: "Everything on our desk, on Amazon",
        description: "Cameras, lights, mounts and the rest of the setup",
        href: "#",
        external: true,
      },
    ],
  },
  {
    id: "community",
    heading: "Community",
    cards: [
      {
        title: "Discord",
        description: "Print help, design requests and behind-the-scenes",
        href: "#",
        external: true,
      },
      {
        title: "Reddit",
        description: "r/functionalprint — where the community shares builds",
        href: "#",
        external: true,
      },
    ],
  },
  {
    id: "info",
    heading: "Info",
    cards: [
      {
        title: "Licensing & Terms",
        description: "What you can do with the files you buy",
        href: "#",
      },
      {
        title: "FAQ",
        description: "Print settings, materials and troubleshooting",
        href: "#",
      },
      {
        title: "Contact",
        description: "Questions about an order or a license",
        href: "#",
      },
    ],
  },
];
