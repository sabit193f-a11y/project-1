import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { isProtectedMediaElement } from './useContentProtection';

function makeMockElement(matchSelector: string | null) {
  return {
    closest(selector: string) {
      if (!matchSelector) return null;
      return selector.includes(matchSelector) ? {} : null;
    },
  } as unknown as EventTarget;
}

test('isProtectedMediaElement matches only protected images/SVGs and never blocks text or forms', () => {
  assert.equal(isProtectedMediaElement(null), false);
  assert.equal(isProtectedMediaElement({} as EventTarget), false);
  assert.equal(isProtectedMediaElement(makeMockElement(null)), false);
  assert.equal(isProtectedMediaElement(makeMockElement('img')), true);
  assert.equal(isProtectedMediaElement(makeMockElement('svg[role="img"]')), true);
  assert.equal(isProtectedMediaElement(makeMockElement('[data-protected-media="true"]')), true);
});

test('every storefront img tag uses draggable={false} and CSS preserves selective copying', () => {
  const srcRoot = path.resolve(process.cwd(), 'src');
  const css = fs.readFileSync(path.join(srcRoot, 'index.css'), 'utf8');

  assert.match(css, /user-select:\s*none;/);
  assert.match(css, /\.select-text/);
  assert.match(css, /input,\s*\n\s*textarea,\s*\n\s*select/);
  assert.match(css, /-webkit-user-drag:\s*none;/);

  const filesWithImg = [
    'components/ProductVisual.tsx',
    'components/BrandLogo.tsx',
    'pages/HomePage.tsx',
    'pages/AboutPage.tsx',
    'pages/CollectionsPage.tsx',
  ];

  for (const rel of filesWithImg) {
    const content = fs.readFileSync(path.join(srcRoot, rel), 'utf8');
    const imgCount = (content.match(/<img\b/g) || []).length;
    const draggableCount = (content.match(/draggable=\{false\}/g) || []).length;
    assert.ok(imgCount > 0, `Expected <img> in ${rel}`);
    assert.equal(
      draggableCount,
      imgCount,
      `Every <img> in ${rel} should set draggable={false}`
    );
  }
});
