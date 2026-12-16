import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  addToCartState,
  buildShopQueryString,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  filterAndSortProducts,
  formatBDT,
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
  assert.ok(tshirts.length >= 3);
  assert.ok(tshirts[0].price <= tshirts[1].price);

  const searched = filterAndSortProducts(PRODUCTS, {
    searchQuery: 'Hoodie',
  });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].name, 'Urban Streetwear Hoodie');
});

test('addToCartState enforces size selection for size-dependent products', () => {
  const shirt = PRODUCTS[0];
  const blocked = addToCartState([], {
    product: shirt,
    size: '',
    color: shirt.colors[0].name,
    quantity: 1,
  });
  assert.equal(blocked.items.length, 0);
  assert.ok(blocked.error?.includes('select a size'));

  const added = addToCartState([], {
    product: shirt,
    size: 'L',
    color: shirt.colors[0].name,
    quantity: 2,
  });
  assert.equal(added.error, undefined);
  assert.equal(added.items.length, 1);
  assert.equal(added.items[0].quantity, 2);
});

test('cart quantity updates, removals, and totals calculate accurately', () => {
  const p1 = PRODUCTS[0]; // 1250
  const p2 = PRODUCTS[1]; // 1150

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
  assert.equal(totals.subtotal, 1250 * 2 + 1150 * 2);

  items = removeCartItem(items, items[0].key);
  assert.equal(items.length, 1);
  assert.equal(calculateCartTotals(items).total, 2300);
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
    color: 'Obsidian Black',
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
  assert.ok(message.includes('Classic Oversized Black T-Shirt'));
  assert.ok(message.includes('Size: L'));
  assert.ok(message.includes('Qty: 2'));
  assert.ok(message.includes('৳2,500'));

  const url = buildWhatsAppOrderUrl('8801350884245', message);
  assert.ok(url.startsWith('https://wa.me/8801350884245?text='));
});

test('2D product flip helpers toggle front/back and verify authentic back views across catalog', () => {
  assert.equal(togglePreviewSide('front'), 'back');
  assert.equal(togglePreviewSide('back'), 'front');
  assert.equal(getPreviewHintLabel('front'), 'CLICK TO VIEW BACK');
  assert.equal(getPreviewHintLabel('back'), 'CLICK TO VIEW FRONT');

  for (const product of PRODUCTS) {
    assert.ok(
      hasProductBackView(product),
      `Expected ${product.id} (${product.name}) to provide a dedicated back view`
    );
    assert.ok(
      getProductSideImage(product, 'front'),
      `Expected ${product.id} to have a front image`
    );
  }

  const missingBackProduct = {
    ...PRODUCTS[0],
    colors: [{ name: 'Black', hex: '#000000' }],
    visualVariant: 'photo' as const,
    backImage: undefined,
  };
  assert.equal(hasProductBackView(missingBackProduct), false);
  assert.equal(getProductSideImage(missingBackProduct, 'back'), null);
});

test('color switching resolves distinct front/back images and persists shop filters in URL query params', () => {
  const hoodie = PRODUCTS.find((p) => p.id === 'tf-006')!;
  const blackFront = getProductSideImage(hoodie, 'front', 'Charcoal Black');
  const greyFront = getProductSideImage(hoodie, 'front', 'Ash Grey');
  const greyBack = getProductSideImage(hoodie, 'back', 'Ash Grey');
  assert.notEqual(blackFront, greyFront);
  assert.notEqual(greyFront, greyBack);
  assert.ok(greyFront?.endsWith('.webp'));
  assert.ok(greyBack?.endsWith('.webp'));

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

test('every product color variant resolves valid front/back views, cart color images, and all price/sort filters round-trip', () => {
  for (const product of PRODUCTS) {
    for (const color of product.colors) {
      const front = getProductSideImage(product, 'front', color.name);
      assert.ok(front && front.endsWith('.webp'), `Missing front image for ${product.id} (${color.name})`);
      assert.ok(
        hasProductBackView(product, color.name),
        `Missing back view for ${product.id} (${color.name})`
      );
      if (product.visualVariant === 'photo' || product.visualVariant === 'graphic-tee') {
        const back = getProductSideImage(product, 'back', color.name);
        assert.ok(back && back.endsWith('.webp'), `Missing back photo for ${product.id} (${color.name})`);
        assert.notEqual(front, back, `Front and back photo must differ for ${product.id} (${color.name})`);
      }
    }
  }

  const whiteTee = PRODUCTS.find((p) => p.id === 'tf-002')!;
  const stoneCart = addToCartState([], {
    product: whiteTee,
    size: 'M',
    color: 'Warm Stone',
    quantity: 1,
  });
  assert.equal(stoneCart.items[0].color, 'Warm Stone');
  assert.ok(stoneCart.items[0].image.includes('stone_tee_front'));

  const priceBuckets = ['under-1500', '1500-2500', 'over-2500'] as const;
  for (const priceRange of priceBuckets) {
    const filtered = filterAndSortProducts(PRODUCTS, { priceRange });
    assert.ok(filtered.length > 0, `Expected results for ${priceRange}`);
    for (const item of filtered) {
      if (priceRange === 'under-1500') assert.ok(item.price < 1500);
      if (priceRange === '1500-2500') assert.ok(item.price >= 1500 && item.price <= 2500);
      if (priceRange === 'over-2500') assert.ok(item.price > 2500);
    }
    const qs = buildShopQueryString({ category: "Men's Collection", priceRange, sortBy: 'price-desc' });
    assert.deepEqual(parseShopQueryParams(qs), {
      category: "Men's Collection",
      searchQuery: '',
      priceRange,
      sortBy: 'price-desc',
    });
  }
});

