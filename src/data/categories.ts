import { FilterCategory, ProductCategory, ProductSubcategory, VisualVariant } from '../types';

export interface CategoryNode {
  id: string;
  label: string;
  category: FilterCategory;
  group: 'collections' | 'apparel';
  description: string;
  subcategories?: {
    id: string;
    label: string;
    category: ProductSubcategory;
  }[];
}

export interface CategoryShowcaseItem {
  id: string;
  title: string;
  category: ProductCategory;
  image: string;
  imagePosition?: string;
  visualVariant?: VisualVariant;
  colorName?: string;
  subtitle: string;
}

/**
 * Curated Highlights & Collections shown across Shop Filters, Navigation & Collections.
 */
export const CURATED_CATEGORIES: CategoryNode[] = [
  {
    id: 'col-all',
    label: 'All Styles',
    category: 'All',
    group: 'collections',
    description: 'Complete TWINS FASHION wardrobe catalog.',
  },
  {
    id: 'col-new',
    label: 'New Arrivals',
    category: 'New Arrivals',
    group: 'collections',
    description: 'Latest seasonal releases and fresh streetwear drops.',
  },
  {
    id: 'col-bestsellers',
    label: 'Best Sellers',
    category: 'Best Sellers',
    group: 'collections',
    description: 'Most requested signature silhouettes and daily staples.',
  },
  {
    id: 'col-sale',
    label: 'Sale / Discount',
    category: 'Sale / Discount',
    group: 'collections',
    description: 'Marked-down essentials and limited seasonal offers.',
  },
  {
    id: 'col-mens',
    label: "Men's Collection",
    category: "Men's Collection",
    group: 'collections',
    description: 'Full curated menswear edit across tees, tops, outerwear, and sets.',
  },
];

/**
 * Garment Category Tree (only genuine categories & subcategories with assigned products).
 */
export const APPAREL_CATEGORIES: CategoryNode[] = [
  {
    id: 'cat-tshirts',
    label: 'T-Shirts',
    category: 'T-Shirts',
    group: 'apparel',
    description: 'Heavyweight combed and organic cotton tees built for daily wear.',
    subcategories: [
      { id: 'sub-oversized-tees', label: 'Oversized Tees', category: 'Oversized Tees' },
      { id: 'sub-essential-tees', label: 'Essential Tees', category: 'Essential Tees' },
      { id: 'sub-graphic-tees', label: 'Graphic Tees', category: 'Graphic Tees' },
    ],
  },
  {
    id: 'cat-shirts',
    label: 'Shirts',
    category: 'Shirts',
    group: 'apparel',
    description: 'Structured casual button-downs and architectural overshirts.',
    subcategories: [
      { id: 'sub-casual-shirts', label: 'Casual Shirts', category: 'Casual Shirts' },
      { id: 'sub-overshirts', label: 'Overshirts', category: 'Overshirts' },
    ],
  },
  {
    id: 'cat-polo',
    label: 'Polo Shirts',
    category: 'Polo Shirts',
    group: 'apparel',
    description: 'Mercerized cotton pique polos with refined concealed plackets.',
  },
  {
    id: 'cat-hoodies',
    label: 'Hoodies & Sweatshirts',
    category: 'Hoodies & Sweatshirts',
    group: 'apparel',
    description: '400 GSM brushed French terry hoodies with boxy drop shoulders.',
  },
  {
    id: 'cat-jackets',
    label: 'Jackets',
    category: 'Jackets',
    group: 'apparel',
    description: 'Technical weather-resistant outer shells tailored for urban layering.',
  },
  {
    id: 'cat-pants',
    label: 'Pants & Trousers',
    category: 'Pants & Trousers',
    group: 'apparel',
    description: 'Tailored straight-cut twill trousers and complete coordinated sets.',
  },
];

export const ALL_VALID_FILTER_CATEGORIES: FilterCategory[] = [
  'All',
  ...CURATED_CATEGORIES.filter((c) => c.category !== 'All').map((c) => c.category),
  ...APPAREL_CATEGORIES.flatMap((c) => [
    c.category,
    ...(c.subcategories?.map((sub) => sub.category) ?? []),
  ]),
];

/**
 * Mobile Quick-Filter Chips & Compact Category Strip Order
 */
export const QUICK_FILTER_CATEGORIES: FilterCategory[] = [
  'All',
  'T-Shirts',
  'Shirts',
  'Polo Shirts',
  'Hoodies & Sweatshirts',
  'Jackets',
  'Pants & Trousers',
  'New Arrivals',
  'Best Sellers',
  'Sale / Discount',
  "Men's Collection",
];

export function getParentCategoryForSubcategory(
  category: FilterCategory
): CategoryNode | undefined {
  return APPAREL_CATEGORIES.find((parent) =>
    parent.subcategories?.some((sub) => sub.category === category)
  );
}

/**
 * Visual Category Showcase Grid (8 cards = 2 crisp rows of 4 on Desktop, 4 rows of 2 on Mobile)
 */
export const CATEGORY_SHOWCASE: CategoryShowcaseItem[] = [
  {
    id: 'showcase-mens',
    title: "MEN'S COLLECTION",
    category: "Men's Collection",
    image: '/src/assets/images/twins_hero_streetwear_v2_1797427389296.webp',
    imagePosition: 'object-[72%_18%] sm:object-top',
    subtitle: 'Architectural silhouettes & layered street staples.',
  },
  {
    id: 'showcase-tshirts',
    title: 'T-SHIRTS',
    category: 'T-Shirts',
    image: '/assets/aistudio/image_09da8ec0.png',
    imagePosition: 'object-center',
    subtitle: 'Heavyweight oversized, graphic, and essential cotton tees.',
  },
  {
    id: 'showcase-shirts',
    title: 'SHIRTS',
    category: 'Shirts',
    image: '/assets/aistudio/image_f0f60870.png',
    imagePosition: 'object-center',
    subtitle: 'Structured casual shirts and textured corduroy overshirts.',
  },
  {
    id: 'showcase-polo',
    title: 'POLO SHIRTS',
    category: 'Polo Shirts',
    image: '/assets/aistudio/935a4f7eb0469be101bb7083c6ce7c4c_9917b5c9.jpg',
    imagePosition: 'object-center',
    subtitle: 'Mercerized knit-collar polos for day-to-evening wear.',
  },
  {
    id: 'showcase-hoodies',
    title: 'HOODIES & SWEATSHIRTS',
    category: 'Hoodies & Sweatshirts',
    image: '/assets/aistudio/dc582705d42ba07c15687edfd676d091_646cac95.jpg',
    imagePosition: 'object-center',
    subtitle: '400 GSM heavyweight French terry fleece silhouettes.',
  },
  {
    id: 'showcase-jackets',
    title: 'JACKETS',
    category: 'Jackets',
    image: '/assets/aistudio/ea9b81d0231ce691cecccfc3aae91c8b_820aa2c4.jpg',
    imagePosition: 'object-center',
    subtitle: 'Suede blousons, varsity bombers, and leather outerwear.',
  },
  {
    id: 'showcase-pants',
    title: 'PANTS & TROUSERS',
    category: 'Pants & Trousers',
    image: '/assets/aistudio/d885137cc037dba171be9b939ab1f7ed_77a0f89a.jpg',
    imagePosition: 'object-center',
    subtitle: 'Tailored linen trousers, cargos, and wide-leg sweatpants.',
  },
  {
    id: 'showcase-new-arrivals',
    title: 'NEW ARRIVALS',
    category: 'New Arrivals',
    image: '/assets/aistudio/image_eaf8532c.png',
    imagePosition: 'object-[50%_20%]',
    subtitle: 'Fresh seasonal drops ready to define your wardrobe.',
  },
];
