export type GrapeCategory = "seedless" | "heritage" | "creamery";

export interface FarmShowcaseItem {
  id: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface FarmGrapeItem {
  id: string;
  name: string;
  category: GrapeCategory;
  summary: string;
  image: string;
  imageStyle: "studio" | "editorial";
}

export const FARM_INFO = {
  name: "Costwolds",
  slogan: "From our soil to your soul",
  navLinks: [
    { id: "top", href: "#top", label: "Home" },
    { id: "about", href: "#about", label: "About Us" },
    { id: "vineyard", href: "#vineyard", label: "The Farm" },
    { id: "grapes", href: "#grapes", label: "Our Grapes" },
  ],
  aboutSection: {
    title: "What Costwolds Is and What We Do",
    description:
      "Costwolds is a dedicated grape farm focused on growing fresh, flavorful table grapes in open sunlight. Across every season, our team tends each vine row by hand, guiding leaf growth in spring, monitoring natural ripening through summer, and harvesting crisp bunches at peak sweetness.",
  },
  vineyardSection: {
    title: "Growing Grapes at Costwolds",
  },
  grapesSection: {
    title: "Our Farm Has the Best Grapes",
  },
  contact: {
    phone: "+44 1451 555 0192",
    email: "contact@costwoldsfarm.example",
    location: "Costwolds Farm, Northleach Road, Gloucestershire",
    hours: "Thursday - Sunday, 9:00 AM - 5:00 PM",
    copyright: "© 2026 Costwolds Farm. All rights reserved.",
  },
};

export const FARM_SHOWCASES: FarmShowcaseItem[] = [
  {
    id: "sunlit-rows",
    title: "Sunlit Rows and Healthy Green Clusters",
    summary:
      "Open vineyard rows give every vine steady sunlight and fresh airflow, helping young green grapes grow cleanly from the start.",
    image: "/images/body-1.jpg",
    imageAlt:
      "Young green grape clusters growing beneath sunlit vine leaves at Costwolds farm",
  },
  {
    id: "natural-ripening",
    title: "Grapes That Ripen Naturally on the Vine",
    summary:
      "Warm summer days deepen the berries from green into rich red and purple shades, letting our grapes build natural sweetness before harvest.",
    image: "/images/body-2.jpg",
    imageAlt:
      "Grape clusters turning from green to red and deep purple on the vine at Costwolds farm",
  },
];

export const FARM_GRAPES: FarmGrapeItem[] = [
  {
    id: "autumn-royal",
    name: "Autumn Royal",
    category: "seedless",
    summary:
      "Our Autumn Royal grapes have large dark-purple berries, crisp skin, and a clean, sweet finish.",
    image: "/images/autumn-royal.jpg",
    imageStyle: "studio",
  },
  {
    id: "cotton-candy",
    name: "Cotton Candy",
    category: "seedless",
    summary:
      "Cotton Candy is a pale-green seedless grape variety known for its natural sweetness and light vanilla-like aroma.",
    image: "/images/cotton-candy.jpg",
    imageStyle: "studio",
  },
  {
    id: "crimson-seedless",
    name: "Crimson Seedless",
    category: "seedless",
    summary:
      "Our Crimson Seedless grapes have firm ruby-red berries with a crisp crunch and balanced tart-sweet flavor.",
    image: "/images/crimson-seedless.jpg",
    imageStyle: "studio",
  },
  {
    id: "thompson-seedless",
    name: "Thompson Seedless",
    category: "seedless",
    summary:
      "This classic light-green grape has tender skin, a snappy bite, and mild natural sweetness.",
    image: "/images/thompson-seedless.jpg",
    imageStyle: "studio",
  },
  {
    id: "kyoho",
    name: "Kyoho",
    category: "heritage",
    summary:
      "Our Kyoho grapes have large, round purple berries filled with rich, fragrant juice.",
    image: "/images/kyoho.jpg",
    imageStyle: "studio",
  },
  {
    id: "red-globe",
    name: "Red Globe",
    category: "heritage",
    summary:
      "Large rosy-red berries grow in full bunches on our Red Globe vines, offering firm flesh and crisp texture.",
    image: "/images/red-globe.jpg",
    imageStyle: "studio",
  },
  {
    id: "ice-cream",
    name: "Ice Cream",
    category: "creamery",
    summary:
      "Fresh Costwolds grapes are pressed right on the farm to churn our small-batch purple grape ice cream.",
    image: "/images/ice-cream.jpg",
    imageStyle: "editorial",
  },
];
