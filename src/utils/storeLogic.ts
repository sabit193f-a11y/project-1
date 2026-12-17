import { ALL_VALID_FILTER_CATEGORIES } from '../data/categories';
import {
  CartItem,
  CartTotals,
  CheckoutFormState,
  CheckoutValidationErrors,
  FilterCategory,
  PreviewSide,
  PriceRangeFilter,
  Product,
  SortOption,
} from '../types';

export function formatBDT(amount: number): string {
  const rounded = Math.round(amount);
  return `৳${rounded.toLocaleString('en-US')}`;
}

export interface FilterOptions {
  category?: FilterCategory;
  searchQuery?: string;
  priceRange?: PriceRangeFilter;
  sortBy?: SortOption;
}

export function matchesProductCategory(
  product: Product,
  category: FilterCategory
): boolean {
  if (category === 'All') return true;
  if (category === 'New Arrivals') {
    return (
      Boolean(product.isNewArrival) ||
      product.category === 'New Arrivals' ||
      product.tags.includes('New Arrivals')
    );
  }
  if (category === 'Best Sellers') {
    return Boolean(product.featured) || product.tags.includes('Best Sellers');
  }
  if (category === 'Sale / Discount') {
    return (
      Boolean(product.originalPrice && product.originalPrice > product.price) ||
      product.tags.includes('Sale / Discount')
    );
  }
  return (
    product.category === category ||
    product.subcategory === category ||
    product.tags.includes(category)
  );
}

export function getCategoryProductCount(
  products: Product[],
  category: FilterCategory
): number {
  return products.filter((product) => matchesProductCategory(product, category)).length;
}

export function filterAndSortProducts(
  products: Product[],
  options: FilterOptions = {}
): Product[] {
  const {
    category = 'All',
    searchQuery = '',
    priceRange = 'all',
    sortBy = 'featured',
  } = options;

  const query = searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (!matchesProductCategory(product, category)) {
      return false;
    }

    if (query.length > 0) {
      const searchable = [
        product.name,
        product.category,
        product.subcategory || '',
        product.description,
        product.fabric,
        ...product.tags,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    if (priceRange === 'under-1500' && product.price >= 1500) return false;
    if (
      priceRange === '1500-2500' &&
      (product.price < 1500 || product.price > 2500)
    ) {
      return false;
    }
    if (priceRange === 'over-2500' && product.price <= 2500) return false;

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'newest':
        return b.createdAtOrder - a.createdAtOrder;
      case 'featured':
      default:
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.createdAtOrder - a.createdAtOrder;
    }
  });

  return sorted;
}

export interface AddToCartPayload {
  product: Product;
  size: string;
  color: string;
  quantity?: number;
}

export interface AddToCartResult {
  items: CartItem[];
  error?: string;
}

export function addToCartState(
  currentItems: CartItem[],
  payload: AddToCartPayload
): AddToCartResult {
  const { product, size, color, quantity = 1 } = payload;

  if (product.requiresSize && (!size || !product.sizes.includes(size))) {
    return {
      items: currentItems,
      error: 'Please select a size before adding this item to your bag.',
    };
  }

  const chosenColor = color || product.colors[0]?.name || 'Standard';
  const chosenSize = size || 'One Size';
  const safeQuantity = Math.max(1, Math.floor(quantity));
  const key = `${product.id}__${chosenSize}__${chosenColor}`;

  const existingIndex = currentItems.findIndex((item) => item.key === key);
  if (existingIndex >= 0) {
    const updated = currentItems.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: item.quantity + safeQuantity }
        : item
    );
    return { items: updated };
  }

  const colorFrontImage = getProductSideImage(product, 'front', chosenColor);

  const newItem: CartItem = {
    key,
    productId: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    price: product.price,
    image: colorFrontImage || product.image,
    visualVariant: product.visualVariant,
    size: chosenSize,
    color: chosenColor,
    quantity: safeQuantity,
  };

  return { items: [...currentItems, newItem] };
}

export function updateCartItemQuantity(
  currentItems: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return currentItems
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(
  currentItems: CartItem[],
  key: string
): CartItem[] {
  return currentItems.filter((item) => item.key !== key);
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  return {
    itemCount,
    subtotal,
    total: subtotal,
  };
}

export function validateCheckoutForm(
  form: CheckoutFormState
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};

  if (!form.customerName.trim() || form.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }

  const cleanedDigits = form.phoneNumber.replace(/\D/g, '');
  if (cleanedDigits.length < 10 || cleanedDigits.length > 15) {
    errors.phoneNumber = 'Please enter a valid phone number (e.g. 01350-884245).';
  }

  if (!form.deliveryAddress.trim() || form.deliveryAddress.trim().length < 6) {
    errors.deliveryAddress = 'Please enter your full delivery address.';
  }

  if (!form.district.trim()) {
    errors.district = 'Please specify your district or city.';
  }

  return errors;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  totals: CartTotals,
  form: CheckoutFormState
): string {
  const lines: string[] = [
    '*TWINS FASHION — NEW ORDER REQUEST*',
    '--------------------------------',
    '*Customer Details:*',
    `Name: ${form.customerName.trim()}`,
    `Phone: ${form.phoneNumber.trim()}`,
    `Address: ${form.deliveryAddress.trim()}`,
    `District: ${form.district.trim()}`,
  ];

  if (form.orderNotes.trim()) {
    lines.push(`Notes: ${form.orderNotes.trim()}`);
  }

  lines.push('', '*Order Items:*');

  items.forEach((item, index) => {
    const lineTotal = item.price * item.quantity;
    lines.push(
      `${index + 1}. ${item.name}`,
      `   Size: ${item.size} | Color: ${item.color} | Qty: ${item.quantity}`,
      `   Unit Price: ${formatBDT(item.price)} | Subtotal: ${formatBDT(lineTotal)}`
    );
  });

  lines.push(
    '',
    '--------------------------------',
    `Total Items: ${totals.itemCount}`,
    `*Total Amount: ${formatBDT(totals.total)}*`,
    '',
    'Sent via TWINS FASHION Demo Storefront'
  );

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  whatsappNumber: string,
  message: string
): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function togglePreviewSide(side: PreviewSide): PreviewSide {
  return side === 'front' ? 'back' : 'front';
}

export function getPreviewHintLabel(side: PreviewSide): string {
  return side === 'front' ? 'CLICK TO VIEW BACK' : 'CLICK TO VIEW FRONT';
}

export function hasProductBackView(product: Product, colorName?: string): boolean {
  const hasDedicatedSvgBack =
    product.visualVariant === 'studio-overshirt' ||
    product.visualVariant === 'studio-polo';
  const resolvedFront = getProductSideImage(product, 'front', colorName) || '';
  const resolvedBack = getProductSideImage(product, 'back', colorName) || '';
  const hasBackPhoto =
    resolvedBack.length > 0 && resolvedBack !== resolvedFront;

  return hasDedicatedSvgBack || hasBackPhoto;
}

export function getProductSideImage(
  product: Product,
  side: PreviewSide,
  colorName?: string
): string | null {
  const matchedColor = colorName
    ? product.colors.find((c) => c.name === colorName)
    : product.colors[0];

  if (side === 'front') {
    if (matchedColor?.image && matchedColor.image.trim().length > 0) {
      return matchedColor.image.trim();
    }
    return product.image || null;
  }

  if (matchedColor?.backImage && matchedColor.backImage.trim().length > 0) {
    return matchedColor.backImage.trim();
  }
  if (
    typeof product.backImage === 'string' &&
    product.backImage.trim().length > 0
  ) {
    return product.backImage.trim();
  }
  return null;
}

const VALID_CATEGORIES: FilterCategory[] = ALL_VALID_FILTER_CATEGORIES;

const VALID_PRICES: PriceRangeFilter[] = [
  'all',
  'under-1500',
  '1500-2500',
  'over-2500',
];

const VALID_SORTS: SortOption[] = [
  'featured',
  'newest',
  'price-asc',
  'price-desc',
];

export interface ShopQueryState {
  category: FilterCategory;
  searchQuery: string;
  priceRange: PriceRangeFilter;
  sortBy: SortOption;
}

export function parseShopQueryParams(search: string): ShopQueryState {
  const params = new URLSearchParams(search);
  const rawCategory = params.get('category') as FilterCategory | null;
  const rawPrice = params.get('price') as PriceRangeFilter | null;
  const rawSort = params.get('sort') as SortOption | null;
  const rawSearch = params.get('q') || '';

  return {
    category:
      rawCategory && VALID_CATEGORIES.includes(rawCategory)
        ? rawCategory
        : 'All',
    searchQuery: rawSearch,
    priceRange:
      rawPrice && VALID_PRICES.includes(rawPrice) ? rawPrice : 'all',
    sortBy:
      rawSort && VALID_SORTS.includes(rawSort) ? rawSort : 'featured',
  };
}

export function buildShopQueryString(state: Partial<ShopQueryState>): string {
  const params = new URLSearchParams();
  if (state.category && state.category !== 'All') {
    params.set('category', state.category);
  }
  if (state.searchQuery && state.searchQuery.trim().length > 0) {
    params.set('q', state.searchQuery.trim());
  }
  if (state.priceRange && state.priceRange !== 'all') {
    params.set('price', state.priceRange);
  }
  if (state.sortBy && state.sortBy !== 'featured') {
    params.set('sort', state.sortBy);
  }
  const str = params.toString();
  return str ? `?${str}` : '';
}

