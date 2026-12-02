export type PortfolioImageLayout =
  | "featureLeft"
  | "pairLeft"
  | "pairRight"
  | "soloLeft"
  | "staggerLeft"
  | "staggerRight";

export type PortfolioImage = {
  src: string;
  alt: string;
  position?: string;
  layout?: PortfolioImageLayout;
};

export type PortfolioCollection = {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  coverPosition?: string;
  images: PortfolioImage[];
};

export const collections: PortfolioCollection[] = [
  {
    id: "collection-01",
    title: "Rotterdam Evenings",
    subtitle: "Portraits shaped by light, architecture and atmosphere.",
    cover: "/images/collections/collection-01/01.jpg",
    images: [
      { src: "/images/collections/collection-01/01.jpg", alt: "" },
      { src: "/images/collections/collection-01/02.jpg", alt: "" },
      { src: "/images/collections/collection-01/03.jpg", alt: "" },
    ],
  },

  {
    id: "collection-02",
    title: "City Stories",
    subtitle: "Editorial portraiture in everyday spaces.",
    cover: "/images/collections/collection-02/01.jpg",
    images: [
      { src: "/images/collections/collection-02/01.jpg", alt: "" },
      { src: "/images/collections/collection-02/02.jpg", alt: "" },
      { src: "/images/collections/collection-02/03.jpg", alt: "" },
      { src: "/images/collections/collection-02/04.jpg", alt: "" },
      { src: "/images/collections/collection-02/05.jpg", alt: "" },
      { src: "/images/collections/collection-02/06.jpg", alt: "" },
      { src: "/images/collections/collection-02/07.jpg", alt: "" },
      { src: "/images/collections/collection-02/08.jpg", alt: "" },
      { src: "/images/collections/collection-02/09.jpg", alt: "" },
      { src: "/images/collections/collection-02/10.jpg", alt: "" },
    ],
  },


  {
    id: "collection-03",
    title: "Fashion & Portrait",
    subtitle: "A selection of fashion-led portraits and runway imagery.",
    cover: "/images/collections/collection-03/01.jpg",
    images: [
      { src: "/images/collections/collection-03/01.jpg", alt: "" },
      { src: "/images/collections/collection-03/02.jpg", alt: "" },
      { src: "/images/collections/collection-03/03.jpg", alt: "" },
      { src: "/images/collections/collection-03/04.jpg", alt: "" },
      { src: "/images/collections/collection-03/05.jpg", alt: "" },
      { src: "/images/collections/collection-03/06.jpg", alt: "" },
      { src: "/images/collections/collection-03/07.jpg", alt: "" },
      { src: "/images/collections/collection-03/08.jpg", alt: "" },
      { src: "/images/collections/collection-03/09.jpg", alt: "" },
      { src: "/images/collections/collection-03/10.jpg", alt: "" },

      // Serie 1 (11 t/m 14): Groot openingsbeeld, 2 naast elkaar, 14 linksonder 25% groter
      { src: "/images/collections/collection-03/11.jpg", alt: "", layout: "featureLeft" },
      { src: "/images/collections/collection-03/12.jpg", alt: "", layout: "pairLeft" },
      { src: "/images/collections/collection-03/13.jpg", alt: "", layout: "pairRight" },
      { src: "/images/collections/collection-03/14.jpg", alt: "", layout: "soloLeft" },

      // Serie 2 (15 t/m 18): Verspringend 2x2 grid met 30% minder verticale ruimte
      { src: "/images/collections/collection-03/15.jpg", alt: "", layout: "staggerLeft" },
      { src: "/images/collections/collection-03/16.jpg", alt: "", layout: "staggerRight" },
      { src: "/images/collections/collection-03/17.jpg", alt: "", layout: "staggerLeft" },
      { src: "/images/collections/collection-03/18.jpg", alt: "", layout: "staggerRight" },
    ],
  },
];
