export type PortfolioImageLayout =
  | "featureLeft"
  | "pairLeft"
  | "pairRight"
  | "soloLeft"
  | "staggerLeft"
  | "staggerRight"
  | "publicationFeature"
  | "publicationItem"
  | "videoFull";

export type PortfolioImage = {
  src: string;
  alt: string;
  position?: string;
  layout?: PortfolioImageLayout;
  eyebrow?: string;
  title?: string;
  description?: string;
  caption?: string;
  externalUrl?: string;
  externalLabel?: string;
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
      { src: "/images/collections/collection-01/04.jpg", alt: "" },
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
      { src: "/images/collections/collection-03/09-1.jpg", alt: "" },
      { src: "/images/collections/collection-03/09-2.jpg", alt: "" },
      { src: "/images/collections/collection-03/10.jpg", alt: "" },

      // Serie 1 (11 t/m 14)
      { src: "/images/collections/collection-03/11.jpg", alt: "", layout: "featureLeft" },
      { src: "/images/collections/collection-03/12.jpg", alt: "", layout: "pairLeft" },
      { src: "/images/collections/collection-03/13.jpg", alt: "", layout: "pairRight" },
      { src: "/images/collections/collection-03/14.jpg", alt: "", layout: "soloLeft" },

      // Serie 2 (15 t/m 18)
      { src: "/images/collections/collection-03/15.jpg", alt: "", layout: "staggerLeft" },
      { src: "/images/collections/collection-03/16.jpg", alt: "", layout: "staggerRight" },
      { src: "/images/collections/collection-03/17.jpg", alt: "", layout: "staggerLeft" },
      { src: "/images/collections/collection-03/18.jpg", alt: "", layout: "staggerRight" },

      // Studio video slideshow
      {
        src: "/images/collections/collection-03/studio-slide.mp4",
        alt: "Studio portrait photography slideshow by Ralf Faber",
        layout: "videoFull",
      },
    ],
  },


  {
    id: "published-work",
    title: "Published Work",
    subtitle: "Publications and features showcasing my photography.",
    cover: "/images/collections/collection-published/kleurachtergrond-krant.jpg",
    coverPosition: "center 0%",
    images: [

      {
        src: "/images/collections/collection-published/0.jpg",
        alt: "Recent publication featuring photography by Ralf Faber",
        layout: "publicationFeature",
      },
      {
        src: "/images/collections/collection-published/04.jpg",
        alt: "OKK Dance performance program flyer photography by Ralf Faber",
        layout: "publicationItem",
        eyebrow: "Event & Stage · Since 2023",
        title: "OKK Dance",
        description:
          "OKK Dance has been around since 2002. Since 2023, they let me do the photography for their events that they practice all year for. A full day in which I shoot the dance performance and take backstage shots. Afterwards, the photos are made available for purchase on USB sticks.",
      },
      {
        src: "/images/collections/collection-published/03.jpg",
        alt: "Vincera interview: De fotograaf in Dordrecht die alles durft",
        layout: "publicationItem",
        eyebrow: "Online Blog Feature",
        title: "VINCERA",
        description:
          "Vincera is a brand that stands for pursuing greatness by chasing dreams and overcoming challenges. They featured me in an article in which my photography journey got recognized. I felt humbled by the words written about me.",
        externalUrl: "https://blog.vncra.com/post/fotograaf-ralf-faber-durft-alles",
        externalLabel: "Read full article on Vincera",
      },
           {
        src: "/images/collections/collection-published/02.jpg",
        alt: "Algemeen Dagblad Typisch Nederlands newspaper editorial portrait by Ralf Faber",
        layout: "publicationItem",
        eyebrow: "AD Newspaper · Typisch Nederlands",
        title: "Algemeen Dagblad",
        description:
          "In the city I sometimes approached people to do an instant photoshoot for an introduction price. This is a way I get my name around. One person I met used her photo for this newspaper article.",
      },
      {
        src: "/images/collections/collection-published/01.jpg",
        alt: "Stoomtractie Magazine cover photography by Ralf Faber",
        layout: "publicationItem",
        eyebrow: "Magazine Feature · Stoomtractie",
        title: "Stoom Stichting Nederland",
        description:
          "Stoom Stichting Nederland is famous for maintaining steam locomotives. I was invited for their Christmas express to Germany. The photos were used for their magazine.",
      },
    ],
  },
];
