import { Product, ProductCategory } from '../types';

export interface CategoryShowcaseItem {
  id: string;
  title: string;
  category: ProductCategory;
  image: string;
  imagePosition?: string;
  subtitle: string;
}

export const CATEGORY_SHOWCASE: CategoryShowcaseItem[] = [
  {
    id: 'cat-mens',
    title: "MEN'S COLLECTION",
    category: "Men's Collection",
    image: '/src/assets/images/twins_hero_streetwear_1797426104609.jpg',
    imagePosition: 'object-top',
    subtitle: 'Architectural silhouettes & layered street staples.',
  },
  {
    id: 'cat-tshirts',
    title: 'T-SHIRTS',
    category: 'T-Shirts',
    image: '/src/assets/images/twins_product_black_tee_1797426106376.jpg',
    imagePosition: 'object-center',
    subtitle: 'Heavyweight organic cotton tees built for daily wear.',
  },
  {
    id: 'cat-shirts',
    title: 'SHIRTS',
    category: 'Shirts',
    image: '/src/assets/images/twins_mens_shirts_editorial_1797426105344.jpg',
    imagePosition: 'object-top',
    subtitle: 'Structured casual overshirts and crisp tailored cuts.',
  },
  {
    id: 'cat-new-arrivals',
    title: 'NEW ARRIVALS',
    category: 'New Arrivals',
    image: '/src/assets/images/twins_editorial_arrivals_1797426105417.jpg',
    imagePosition: 'object-top',
    subtitle: 'Fresh seasonal drops ready to define your look.',
  },
];

/**
 * CENTRALIZED EDITABLE DEMO PRODUCT CATALOG
 * -----------------------------------------
 * Update names, prices (BDT), descriptions, sizes, colors, or image paths here
 * to customize the storefront inventory at any time.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'tf-001',
    slug: 'classic-oversized-black-t-shirt',
    name: 'Classic Oversized Black T-Shirt',
    category: 'T-Shirts',
    tags: ['T-Shirts', "Men's Collection"],
    price: 1250,
    originalPrice: 1550,
    description:
      'Cut in a relaxed boxy silhouette from heavyweight combed cotton, featuring dropped shoulders and a structured ribbed crew collar for effortless everyday streetwear styling.',
    fabric: '240 GSM Combed Cotton Jersey',
    fit: 'Relaxed Boxy Oversized Fit',
    sizes: ['S', 'M', 'L', 'XL'],
    requiresSize: true,
    colors: [
      { name: 'Obsidian Black', hex: '#141414' },
      { name: 'Washed Charcoal', hex: '#383838' },
    ],
    image: '/src/assets/images/twins_product_black_tee_1797426106376.jpg',
    gallery: [
      '/src/assets/images/twins_product_black_tee_1797426106376.jpg',
      '/src/assets/images/twins_editorial_arrivals_1797426105417.jpg',
    ],
    visualVariant: 'photo',
    featured: true,
    isNewArrival: false,
    createdAtOrder: 8,
  },
  {
    id: 'tf-002',
    slug: 'premium-white-t-shirt',
    name: 'Premium White T-Shirt',
    category: 'T-Shirts',
    tags: ['T-Shirts', "Men's Collection"],
    price: 1150,
    description:
      'An elevated everyday essential crafted from crisp off-white cotton with a thick double-needle collar that holds its shape wash after wash.',
    fabric: '230 GSM Organic Cotton',
    fit: 'Modern Relaxed Fit',
    sizes: ['S', 'M', 'L', 'XL'],
    requiresSize: true,
    colors: [
      { name: 'Chalk White', hex: '#F4F3EF' },
      { name: 'Warm Stone', hex: '#D8D4C9' },
    ],
    image: '/src/assets/images/twins_product_white_tee_1797426106887.jpg',
    gallery: [
      '/src/assets/images/twins_product_white_tee_1797426106887.jpg',
      '/src/assets/images/twins_mens_shirts_editorial_1797426105344.jpg',
    ],
    visualVariant: 'photo',
    featured: true,
    isNewArrival: false,
    createdAtOrder: 7,
  },
  {
    id: 'tf-003',
    slug: 'graphic-streetwear-t-shirt',
    name: 'Graphic Streetwear T-Shirt',
    category: 'T-Shirts',
    tags: ['T-Shirts', 'New Arrivals', "Men's Collection"],
    price: 1450,
    originalPrice: 1750,
    description:
      'Signature TWINS FASHION statement tee combining an oversized drop-shoulder cut with subtle high-density monochrome chest typography and urban culture energy.',
    fabric: '250 GSM Heavyweight Jersey',
    fit: 'Oversized Street Fit',
    sizes: ['S', 'M', 'L', 'XL'],
    requiresSize: true,
    colors: [
      { name: 'Jet Black', hex: '#101010' },
      { name: 'Slate Grey', hex: '#4B4B4B' },
    ],
    image: '/src/assets/images/twins_product_black_tee_1797426106376.jpg',
    gallery: [
      '/src/assets/images/twins_product_black_tee_1797426106376.jpg',
      '/src/assets/images/twins_editorial_arrivals_1797426105417.jpg',
    ],
    visualVariant: 'graphic-tee',
    featured: true,
    isNewArrival: true,
    createdAtOrder: 12,
  },
  {
    id: 'tf-004',
    slug: 'casual-black-shirt',
    name: 'Casual Black Shirt',
    category: 'Shirts',
    tags: ['Shirts', 'New Arrivals', "Men's Collection"],
    price: 2150,
    description:
      'Designed to bridge smart tailoring and effortless street layering, featuring tonal matte buttons, a crisp point collar, and a single chest utility pocket.',
    fabric: 'Brushed Cotton Twill',
    fit: 'Structured Relaxed Cut',
    sizes: ['S', 'M', 'L', 'XL'],
    requiresSize: true,
    colors: [
      { name: 'Matte Black', hex: '#141414' },
      { name: 'Charcoal', hex: '#3A3A3A' },
    ],
    image: '/src/assets/images/twins_mens_shirts_editorial_1797426105344.jpg',
    gallery: [
      '/src/assets/images/twins_mens_shirts_editorial_1797426105344.jpg',
      '/src/assets/images/twins_hero_streetwear_1797426104609.jpg',
    ],
    visualVariant: 'photo',
    featured: true,
    isNewArrival: true,
    createdAtOrder: 11,
  },
  {
    id: 'tf-005',
    slug: 'premium-casual-shirt',
    name: 'Premium Casual Shirt',
    category: 'Shirts',
    tags: ['Shirts', "Men's Collection"],
    price: 2350,
    originalPrice: 2700,
    description:
      'Clean-lined architectural overshirt crafted from breathable woven cotton-linen blend. Wear buttoned up for sharp minimalism or open over a heavyweight tee.',
    fabric: 'Cotton-Linen Textured Weave',
    fit: 'Tailored Contemporary Fit',
    sizes: ['M', 'L', 'XL'],
    requiresSize: true,
    colors: [
      { name: 'Warm Stone', hex: '#B9B3A5' },
      { name: 'Deep Charcoal', hex: '#2B2B2B' },
    ],
    image: '/src/assets/images/twins_mens_shirts_editorial_1797426105344.jpg',
    gallery: ['/src/assets/images/twins_mens_shirts_editorial_1797426105344.jpg'],
    visualVariant: 'studio-overshirt',
    featured: true,
    isNewArrival: false,
    createdAtOrder: 6,
  },
  {
    id: 'tf-006',
    slug: 'urban-streetwear-hoodie',
    name: 'Urban Streetwear Hoodie',
    category: "Men's Collection",
    tags: ["Men's Collection", 'New Arrivals'],
    price: 2850,
    originalPrice: 3250,
    description:
      'Built for cooler evenings with dense brushed French terry, a structured double-layered hood with zero drawstrings, and wide ribbed cuffs.',
    fabric: '400 GSM French Terry Fleece',
    fit: 'Boxy Drop-Shoulder Fit',
    sizes: ['S', 'M', 'L', 'XL'],
    requiresSize: true,
    colors: [
      { name: 'Charcoal Black', hex: '#1C1C1E' },
      { name: 'Ash Grey', hex: '#666666' },
    ],
    image: '/src/assets/images/twins_product_urban_hoodie_1797426105962.jpg',
    gallery: [
      '/src/assets/images/twins_product_urban_hoodie_1797426105962.jpg',
      '/src/assets/images/twins_hero_streetwear_1797426104609.jpg',
    ],
    visualVariant: 'photo',
    featured: true,
    isNewArrival: true,
    createdAtOrder: 10,
  },
  {
    id: 'tf-007',
    slug: 'essential-polo-shirt',
    name: 'Essential Polo Shirt',
    category: 'Shirts',
    tags: ['Shirts', "Men's Collection"],
    price: 1650,
    description:
      'Refined knit-collar polo with a clean concealed two-button placket and breathable pique cotton texture that transitions seamlessly from day to evening.',
    fabric: '220 GSM Mercerized Cotton Pique',
    fit: 'Classic Modern Fit',
    sizes: ['S', 'M', 'L', 'XL'],
    requiresSize: true,
    colors: [
      { name: 'Deep Black', hex: '#141414' },
      { name: 'Warm Ivory', hex: '#EAE6DC' },
    ],
    image: '/src/assets/images/twins_product_white_tee_1797426106887.jpg',
    gallery: ['/src/assets/images/twins_product_white_tee_1797426106887.jpg'],
    visualVariant: 'studio-polo',
    featured: true,
    isNewArrival: false,
    createdAtOrder: 5,
  },
  {
    id: 'tf-008',
    slug: 'modern-casual-outfit',
    name: 'Modern Casual Outfit',
    category: "Men's Collection",
    tags: ["Men's Collection", 'New Arrivals'],
    price: 3600,
    description:
      'Complete two-piece look pairing our relaxed heavyweight dark crew tee with tailored olive-slate straight-cut trousers for sharp everyday proportion.',
    fabric: 'Heavyweight Jersey & Twill Trouser Set',
    fit: 'Relaxed Editorial Proportion',
    sizes: ['S', 'M', 'L', 'XL'],
    requiresSize: true,
    colors: [
      { name: 'Charcoal / Olive', hex: '#4D5247' },
      { name: 'All Black', hex: '#121212' },
    ],
    image: '/src/assets/images/twins_editorial_arrivals_1797426105417.jpg',
    gallery: [
      '/src/assets/images/twins_editorial_arrivals_1797426105417.jpg',
      '/src/assets/images/twins_product_black_tee_1797426106376.jpg',
    ],
    visualVariant: 'photo',
    featured: true,
    isNewArrival: true,
    createdAtOrder: 13,
  },
  {
    id: 'tf-009',
    slug: 'concrete-utility-jacket',
    name: 'Concrete Utility Jacket',
    category: 'New Arrivals',
    tags: ['New Arrivals', "Men's Collection"],
    price: 4200,
    originalPrice: 4800,
    description:
      'Weather-resistant matte outer shell with high stand collar, concealed storm placket, and deep welt pockets tailored for crisp urban layering.',
    fabric: 'Technical Matte Cotton-Nylon Shell',
    fit: 'Oversized Outerwear Fit',
    sizes: ['M', 'L', 'XL'],
    requiresSize: true,
    colors: [{ name: 'Matte Black', hex: '#111111' }],
    image: '/src/assets/images/twins_hero_streetwear_1797426104609.jpg',
    gallery: ['/src/assets/images/twins_hero_streetwear_1797426104609.jpg'],
    visualVariant: 'photo',
    featured: false,
    isNewArrival: true,
    createdAtOrder: 14,
  },
];
