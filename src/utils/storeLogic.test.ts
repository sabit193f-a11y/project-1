import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BRAND_INFO } from '../data/brand';
import { ALL_VALID_FILTER_CATEGORIES, CATEGORY_SHOWCASE } from '../data/categories';
import { PRODUCTS } from '../data/products';
import {
  addToCartState,
  buildShopQueryString,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  filterAndSortProducts,
  formatBDT,
  getCategoryProductCount,
  getPreviewHintLabel,
  getProductSideImage,
  hasProductBackView,
  parseShopQueryParams,
  removeCartItem,
  togglePreviewSide,
  updateCartItemQuantity,
  validateCheckoutForm,
} from './storeLogic';

test('formatBDT formats Bangladeshi Taka with comma grouping', () => {
  assert.equal(formatBDT(1250), '৳1,250');
  assert.equal(formatBDT(950), '৳950');
});

test('filterAndSortProducts filters by category, search, and sorts by price', () => {
  const tshirts = filterAndSortProducts(PRODUCTS, {
    category: 'T-Shirts',
    sortBy: 'price-asc',
  });
  assert.equal(tshirts.length, 18);
  assert.ok(tshirts[0].price <= tshirts[1].price);

  const searched = filterAndSortProducts(PRODUCTS, {
    searchQuery: 'Crimson Spider Black Hoodie',
  });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'tf-044');
});

test('addToCartState enforces size selection for size-dependent products', () => {
  const tee = PRODUCTS[0];
  const blocked = addToCartState([], {
    product: tee,
    size: '',
    color: tee.colors[0].name,
    quantity: 1,
  });
  assert.equal(blocked.items.length, 0);
  assert.ok(blocked.error?.includes('select a size'));

  const added = addToCartState([], {
    product: tee,
    size: 'L',
    color: tee.colors[0].name,
    quantity: 2,
  });
  assert.equal(added.error, undefined);
  assert.equal(added.items.length, 1);
  assert.equal(added.items[0].quantity, 2);
});

test('cart quantity updates, removals, and totals calculate accurately', () => {
  const p1 = PRODUCTS[0]; // 1350
  const p2 = PRODUCTS[1]; // 1250

  let items = addToCartState([], {
    product: p1,
    size: 'M',
    color: p1.colors[0].name,
    quantity: 1,
  }).items;

  items = addToCartState(items, {
    product: p2,
    size: 'L',
    color: p2.colors[0].name,
    quantity: 2,
  }).items;

  items = updateCartItemQuantity(items, items[0].key, 1); // p1 qty becomes 2
  const totals = calculateCartTotals(items);
  assert.equal(totals.itemCount, 4);
  assert.equal(totals.subtotal, 1350 * 2 + 1250 * 2);

  items = removeCartItem(items, items[0].key);
  assert.equal(items.length, 1);
  assert.equal(calculateCartTotals(items).total, 2500);
});

test('validateCheckoutForm rejects incomplete fields and accepts valid data', () => {
  const invalid = validateCheckoutForm({
    customerName: 'A',
    phoneNumber: '123',
    deliveryAddress: 'short',
    district: '',
    orderNotes: '',
  });
  assert.ok(invalid.customerName);
  assert.ok(invalid.phoneNumber);
  assert.ok(invalid.deliveryAddress);
  assert.ok(invalid.district);

  const valid = validateCheckoutForm({
    customerName: 'Tanvir Ahmed',
    phoneNumber: '+8801350884245',
    deliveryAddress: 'Station Road, Kishoreganj Sadar',
    district: 'Kishoreganj',
    orderNotes: 'Call before delivery',
  });
  assert.deepEqual(valid, {});
});

test('buildWhatsAppOrderMessage and URL encode full itemized receipt', () => {
  const p1 = PRODUCTS[0];
  const { items } = addToCartState([], {
    product: p1,
    size: 'L',
    color: p1.colors[0].name,
    quantity: 2,
  });
  const totals = calculateCartTotals(items);
  const message = buildWhatsAppOrderMessage(items, totals, {
    customerName: 'Tanvir Ahmed',
    phoneNumber: '01350-884245',
    deliveryAddress: 'Station Road, Kishoreganj',
    district: 'Kishoreganj',
    orderNotes: 'Evening delivery preferred',
  });

  assert.ok(message.includes('Tanvir Ahmed'));
  assert.ok(message.includes('Flame Kanji Heritage Oversized Tee'));
  assert.ok(message.includes('Size: L'));
  assert.ok(message.includes('Qty: 2'));
  assert.ok(message.includes('৳2,700'));

  const url = buildWhatsAppOrderUrl('8801350884245', message);
  assert.ok(url.startsWith('https://wa.me/8801350884245?text='));
});

test('front/back preview helpers support dedicated back views and cleanly hide missing back views', () => {
  assert.equal(togglePreviewSide('front'), 'back');
  assert.equal(togglePreviewSide('back'), 'front');
  assert.equal(getPreviewHintLabel('front'), 'CLICK TO VIEW BACK');
  assert.equal(getPreviewHintLabel('back'), 'CLICK TO VIEW FRONT');

  const kanjiTee = PRODUCTS.find((p) => p.id === 'tf-001')!;
  assert.equal(hasProductBackView(kanjiTee), true);
  assert.notEqual(
    getProductSideImage(kanjiTee, 'front'),
    getProductSideImage(kanjiTee, 'back')
  );

  const singleViewTee = PRODUCTS.find((p) => p.id === 'tf-002')!;
  assert.equal(hasProductBackView(singleViewTee), false);
  assert.equal(getProductSideImage(singleViewTee, 'back'), null);
});

test('color switching resolves distinct variant images and persists shop filters in URL query params', () => {
  const losAngelesPolo = PRODUCTS.find((p) => p.id === 'tf-036')!;
  const bluePolo = getProductSideImage(losAngelesPolo, 'front', 'Sky Blue / Cream');
  const mochaPolo = getProductSideImage(losAngelesPolo, 'front', 'Mocha / Cream');
  assert.notEqual(bluePolo, mochaPolo);
  assert.ok(bluePolo?.startsWith('/assets/aistudio/'));
  assert.ok(mochaPolo?.startsWith('/assets/aistudio/'));

  const suedeJacket = PRODUCTS.find((p) => p.id === 'tf-056')!;
  assert.notEqual(
    getProductSideImage(suedeJacket, 'front', 'Espresso Suede'),
    getProductSideImage(suedeJacket, 'front', 'Obsidian Black')
  );

  const trackPants = PRODUCTS.find((p) => p.id === 'tf-060')!;
  assert.notEqual(
    getProductSideImage(trackPants, 'front', 'Obsidian Black'),
    getProductSideImage(trackPants, 'front', 'Chalk Cream')
  );

  const query = buildShopQueryString({
    category: 'T-Shirts',
    searchQuery: 'oversized',
    priceRange: 'under-1500',
    sortBy: 'price-asc',
  });
  assert.equal(
    query,
    '?category=T-Shirts&q=oversized&price=under-1500&sort=price-asc'
  );

  const parsed = parseShopQueryParams(query);
  assert.deepEqual(parsed, {
    category: 'T-Shirts',
    searchQuery: 'oversized',
    priceRange: 'under-1500',
    sortBy: 'price-asc',
  });

  const fallback = parseShopQueryParams('?category=Bogus&price=bad&sort=none');
  assert.deepEqual(fallback, {
    category: 'All',
    searchQuery: '',
    priceRange: 'all',
    sortBy: 'featured',
  });
});

test('all 75 uploaded studio assets are mapped, all demo product paths removed, and cart variant images resolve accurately', () => {
  const nonProductUploads = new Set(['image_eaf8532c.png', 'image_31deff0b.png']);
  const uploadedDir = path.resolve(process.cwd(), 'public/assets/aistudio');
  const uploadedFiles = fs
    .readdirSync(uploadedDir)
    .filter((f) => !nonProductUploads.has(f))
    .sort();
  assert.equal(uploadedFiles.length, 75);

  assert.equal(BRAND_INFO.editorialArrivalsImage, '/assets/aistudio/image_eaf8532c.png');

  const referencedAssets = new Set<string>();
  for (const product of PRODUCTS) {
    assert.equal(product.visualVariant, 'photo', `Expected photo variant on ${product.id}`);
    assert.ok(product.image.startsWith('/assets/aistudio/'), `Unexpected product image on ${product.id}`);
    assert.ok(!product.image.includes('/src/assets/images/'), `Legacy demo image found on ${product.id}`);
    referencedAssets.add(path.basename(product.image));
    if (product.backImage) referencedAssets.add(path.basename(product.backImage));
    for (const g of product.gallery) {
      assert.ok(g.startsWith('/assets/aistudio/'), `Legacy gallery image on ${product.id}`);
      referencedAssets.add(path.basename(g));
    }
    for (const color of product.colors) {
      const front = getProductSideImage(product, 'front', color.name);
      assert.ok(front && front.startsWith('/assets/aistudio/'), `Missing uploaded photo for ${product.id} (${color.name})`);
      referencedAssets.add(path.basename(front));
      if (color.backImage) referencedAssets.add(path.basename(color.backImage));
    }
  }

  for (const file of uploadedFiles) {
    assert.ok(referencedAssets.has(file), `Uploaded asset not assigned to any product: ${file}`);
  }

  // Apparel category showcase cards + New Arrivals showcase must use real /assets/aistudio/ photography
  for (const card of CATEGORY_SHOWCASE) {
    if (card.id !== 'showcase-mens') {
      assert.ok(card.image.startsWith('/assets/aistudio/'), `Showcase card ${card.id} still uses legacy demo image`);
    }
    if (card.id === 'showcase-new-arrivals') {
      assert.equal(card.image, '/assets/aistudio/image_eaf8532c.png');
    }
  }

  const trackPants = PRODUCTS.find((p) => p.id === 'tf-060')!;
  const creamCart = addToCartState([], {
    product: trackPants,
    size: 'M',
    color: 'Chalk Cream',
    quantity: 1,
  });
  assert.equal(creamCart.items[0].color, 'Chalk Cream');
  assert.ok(creamCart.items[0].image.includes('0a105192a21957e481555722f1e8b3f6_c707c03b.jpg'));

  const priceBuckets = ['under-1500', '1500-2500', 'over-2500'] as const;
  for (const priceRange of priceBuckets) {
    const filtered = filterAndSortProducts(PRODUCTS, { priceRange });
    assert.ok(filtered.length > 0, `Expected results for ${priceRange}`);
    for (const item of filtered) {
      if (priceRange === 'under-1500') assert.ok(item.price < 1500);
      if (priceRange === '1500-2500') assert.ok(item.price >= 1500 && item.price <= 2500);
      if (priceRange === 'over-2500') assert.ok(item.price > 2500);
    }
  }
});

test('category taxonomy has zero empty categories, exact counts, subcategory search, and URL persistence', () => {
  for (const cat of ALL_VALID_FILTER_CATEGORIES) {
    const count = getCategoryProductCount(PRODUCTS, cat);
    assert.ok(count >= 1, `Expected category "${cat}" to have at least 1 product, got ${count}`);
  }

  assert.equal(getCategoryProductCount(PRODUCTS, 'All'), 71);
  assert.equal(getCategoryProductCount(PRODUCTS, "Men's Collection"), 71);
  assert.equal(getCategoryProductCount(PRODUCTS, 'T-Shirts'), 18);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Oversized Tees'), 6);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Essential Tees'), 2);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Graphic Tees'), 10);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Shirts'), 17);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Casual Shirts'), 11);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Overshirts'), 6);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Polo Shirts'), 8);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Hoodies & Sweatshirts'), 12);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Jackets'), 4);
  assert.equal(getCategoryProductCount(PRODUCTS, 'Pants & Trousers'), 12);

  const overshirtSearch = filterAndSortProducts(PRODUCTS, { searchQuery: 'Overshirts' });
  assert.equal(overshirtSearch.length, 6);

  for (const cat of ALL_VALID_FILTER_CATEGORIES) {
    const qs = buildShopQueryString({ category: cat, sortBy: 'newest' });
    const parsed = parseShopQueryParams(qs);
    assert.equal(parsed.category, cat);
    assert.equal(parsed.sortBy, 'newest');
  }
});
