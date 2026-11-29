import productsList from './products.json';

export const ALL_PRODUCTS = productsList;

export const MAIN_CATEGORIES = [
  {
    slug: 'applicators',
    title: 'Applicators',
    image: 'products/appilicators-400x544-copy.webp',
    description:
      'Custom-built precision applicators for normal chain, loose, special, and extra-large chain terminals.',
    path: '/applicators/',
  },
  {
    slug: 'crimping-press',
    title: 'Crimping Press',
    image: 'products/press-400x544-copy.webp',
    description:
      'Digital, Servo, and Smart bench-type semi-automatic crimping presses from 2 to 15 tons.',
    path: '/crimping-press/',
  },
  {
    slug: 'cross-section',
    title: 'Cross Section Lab',
    image: 'products/cross.webp',
    description:
      'Complete crimp cross-section cutting, polishing, microscopy, and automated analysis systems.',
    path: '/cross-section/',
  },
  {
    slug: 'pull-testers',
    title: 'Pull Testers',
    image: 'products/pull-tester-400x544-copy.webp',
    description:
      '32-bit microprocessor-based motorized pull testers from 50 kgf to 1000 kgf capacity.',
    path: '/pull-testers/',
  },
];

export const CATEGORY_CONFIG = {
  applicators: {
    title: 'Applicators',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Products', path: '/products/' },
      { label: 'Applicators' },
    ],
    sidebar: [
      { label: 'Applicators', path: '/applicators/' },
      { label: 'Dial Type', path: '/applicators/dial-type/' },
      { label: 'Spiral Dial Type', path: '/spiral-dial-type/' },
      { label: 'EM Type', path: '/mechanical/' },
      { label: 'Silver Series', path: '/pneumatic/' },
      { label: 'Loose Terminals', path: '/loose-terminals/' },
      { label: 'Special Terminal', path: '/special-terminal/' },
      { label: 'Extra Large Chain Terminals', path: '/extra-large-chain-terminals/' },
    ],
    items: [
      {
        title: 'Dial Type',
        subtitle: 'Normal Chain Terminals',
        image: 'products/SF-DIAL-Mechanical_400X373px.webp',
        path: '/applicators/dial-type/',
      },
      {
        title: 'Spiral Dial Type',
        subtitle: 'Normal Chain Terminals',
        image: 'products/SF-SPIRAL-Mechanical_400X373px.webp',
        path: '/spiral-dial-type/',
      },
      {
        title: 'EM Type',
        subtitle: 'Normal Chain Terminals',
        image: 'products/SF-EM-Type-Mechanical_400X373px.webp',
        path: '/mechanical/',
      },
      {
        title: 'Silver Series',
        subtitle: 'Normal Chain Terminals',
        image: 'products/SF-Silver-Series-Pneumatic_400X373px.webp',
        path: '/pneumatic/',
      },
      {
        title: 'Loose Terminals',
        subtitle: 'Applicators',
        image: 'products/400X373px_0001_DP-Medium.webp',
        path: '/loose-terminals/',
      },
      {
        title: 'Special Terminal',
        subtitle: 'Applicators',
        image: 'products/400X373px_0002_Joint-Type.webp',
        path: '/special-terminal/',
      },
      {
        title: 'Extra Large Chain Terminals',
        subtitle: 'Applicators',
        image: 'products/400X373px_0001_EF-Large-Mechanical.webp',
        path: '/extra-large-chain-terminals/',
      },
    ],
  },
  'crimping-press': {
    title: 'Crimping Press',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Products', path: '/products/' },
      { label: 'Crimping Press' },
    ],
    sidebar: [
      { label: 'Crimping Press', path: '/crimping-press/' },
      { label: 'Digital Crimping Press', path: '/digital-crimping-press/' },
      { label: 'Servo Crimping Press', path: '/servo-crimping-press/' },
      { label: 'Smart Crimping Press', path: '/smart-crimping-press/' },
    ],
    items: [
      {
        title: 'Digital Crimping Press',
        subtitle: 'Crimping Press',
        image: 'products/400X373px_0000_Layer-5.webp',
        path: '/digital-crimping-press/',
      },
      {
        title: 'Servo Crimping Press',
        subtitle: 'Crimping Press',
        image: 'products/400X373px_0000_SCP-02-2.webp',
        path: '/servo-crimping-press/',
      },
      {
        title: 'Smart Crimping Press',
        subtitle: 'Crimping Press',
        image: 'products/400X373px_0000_Layer-4.webp',
        path: '/smart-crimping-press/',
      },
    ],
  },
  'pull-testers': {
    title: 'Pull Testers',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Products', path: '/products/' },
      { label: 'Pull Testers' },
    ],
    sidebar: [
      { label: 'Pull Testers', path: '/pull-testers/' },
      { label: '50KG', path: '/50kg/' },
      { label: '100KG', path: '/100kg/' },
      { label: '200KG', path: '/200kg/' },
      { label: '500KG', path: '/500kg/' },
      { label: '1000KG', path: '/1000kg/' },
    ],
    items: [
      {
        title: '50KG',
        subtitle: 'SP01N / SP01W',
        image: 'products/400X373px_0000_SP01W-1.webp',
        path: '/50kg/',
      },
      {
        title: '100KG',
        subtitle: 'SP02N / SP02W',
        image: 'products/400X373px_0003_SP02W-1.webp',
        path: '/100kg/',
      },
      {
        title: '200KG',
        subtitle: 'SP03N / SP03W',
        image: 'products/400X373px_0005_SP03W-1.webp',
        path: '/200kg/',
      },
      {
        title: '500KG',
        subtitle: 'SP04N / SP04W',
        image: 'products/400X373px_0008_SP04W-1.webp',
        path: '/500kg/',
      },
      {
        title: '1000KG',
        subtitle: 'SP05W',
        image: 'products/400X373px_0002_SP05W-1.webp',
        path: '/1000kg/',
      },
    ],
  },
};

export const SUBCATEGORY_META = {
  'dial-type': { title: 'Dial Type', parent: 'applicators', parentLabel: 'Applicators' },
  'spiral-dial-type': { title: 'Spiral Dial Type', parent: 'applicators', parentLabel: 'Applicators' },
  'em-type': { title: 'EM Type', parent: 'applicators', parentLabel: 'Applicators' },
  'silver-series': { title: 'Silver Series', parent: 'applicators', parentLabel: 'Applicators' },
  'loose-terminals': { title: 'Loose Terminals', parent: 'applicators', parentLabel: 'Applicators' },
  'special-terminal': { title: 'Special Terminal', parent: 'applicators', parentLabel: 'Applicators' },
  'extra-large-chain-terminals': {
    title: 'Extra Large Chain Terminals',
    parent: 'applicators',
    parentLabel: 'Applicators',
  },
  'digital-crimping-press': {
    title: 'Digital Crimping Press',
    parent: 'crimping-press',
    parentLabel: 'Crimping Press',
  },
  'servo-crimping-press': {
    title: 'Servo Crimping Press',
    parent: 'crimping-press',
    parentLabel: 'Crimping Press',
  },
  'smart-crimping-press': {
    title: 'Smart Crimping Press',
    parent: 'crimping-press',
    parentLabel: 'Crimping Press',
  },
  'cross-section': {
    title: 'Cross Section Lab',
    parent: 'cross-section',
    parentLabel: 'Cross Section Lab',
  },
  '50kg': { title: '50KG', parent: 'pull-testers', parentLabel: 'Pull Testers' },
  '100kg': { title: '100KG', parent: 'pull-testers', parentLabel: 'Pull Testers' },
  '200kg': { title: '200KG', parent: 'pull-testers', parentLabel: 'Pull Testers' },
  '500kg': { title: '500KG', parent: 'pull-testers', parentLabel: 'Pull Testers' },
  '1000kg': { title: '1000KG', parent: 'pull-testers', parentLabel: 'Pull Testers' },
};

export function getProductsBySubcategory(subcat) {
  return ALL_PRODUCTS.filter((p) => p.subcategory === subcat);
}

export function getProductBySlug(slug) {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product, limit = 4) {
  const sameSub = ALL_PRODUCTS.filter(
    (p) => p.subcategory === product.subcategory && p.slug !== product.slug
  );
  if (sameSub.length >= limit) return sameSub.slice(0, limit);
  const sameCat = ALL_PRODUCTS.filter(
    (p) =>
      p.category === product.category &&
      p.subcategory !== product.subcategory &&
      p.slug !== product.slug
  );
  return [...sameSub, ...sameCat].slice(0, limit);
}

