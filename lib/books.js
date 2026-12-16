export const COVERS = [
  { key: 'oxblood', name: 'Oxblood', a: '#5a1328', b: '#34091a' },
  { key: 'plum', name: 'Midnight plum', a: '#2f1b45', b: '#190e28' },
  { key: 'green', name: 'Bottle green', a: '#18403a', b: '#0d2420' },
  { key: 'wine', name: 'Wine', a: '#4f1233', b: '#2e0a1e' },
  { key: 'leather', name: 'Old leather', a: '#42301d', b: '#25190d' },
  { key: 'ink', name: 'Ink blue', a: '#1f2848', b: '#111729' },
  // picker-only extras
  { key: 'forest', name: 'Forest', a: '#1f3b24', b: '#0f2014' },
  { key: 'teal', name: 'Deep teal', a: '#14454f', b: '#0a2830' },
  { key: 'charcoal', name: 'Charcoal', a: '#3a3636', b: '#1c1a1a' },
  { key: 'aubergine', name: 'Aubergine', a: '#3d1a3f', b: '#211022' },
];

// Automatic colours only pick from the first six, so existing books never change
const AUTO_COUNT = 6;

// The limits for the size sliders in the admin
export const SIZE_LIMITS = { minH: 200, maxH: 420, minW: 44, maxW: 120 };

// Same slug always gives the same colour and automatic size, so nothing reshuffles
export function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export function coverFor(slug, key) {
  const h = hash(slug);
  const chosen = key ? COVERS.find((c) => c.key === key) : null;
  const c = chosen ?? COVERS[h % AUTO_COUNT];
  return { a: c.a, b: c.b, offset: 0 };
}

// The size a book gets when you haven't set one
export function autoSize(slug) {
  const h = hash(slug || '');
  return { height: 250 + ((h >>> 3) % 70), width: 56 + ((h >>> 7) % 24) };
}

// Your size if you set one, otherwise the automatic one
export function bookSize(slug, height, width) {
  const auto = autoSize(slug);
  return { height: height ?? auto.height, width: width ?? auto.width };
}