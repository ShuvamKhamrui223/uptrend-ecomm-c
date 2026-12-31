import type { BagItem, Product, ProductCategory } from '@/types/store';

export const STORE_INFO = {
  name: 'northward',
  shortMark: 'NW',
  address: '418 Mercer Street',
  shortAddress: '418 Mercer St',
  hoursWeekday: 'Mon–Sat 10:00–20:00',
  hoursSunday: 'Sun 11:00–18:00',
  pickupWindow: 'Ready in 30 mins',
  holdDurationHours: 24,
  maxReservationItems: 10,
} as const;

export const IMG = {
  courtSneaker:
    'https://lh3.googleusercontent.com/aida/ALJJyrAzsXsAAhdETCfZWsSHpvIPrB9lMCKGNun7vpKpxiQMl1_s30HrY6_SbJM1ryPHdhssQ0yK9I7aHUGvmj-i3xuwNLMNtk5XlhLTexWKzmrgCw_ooVXHsNoV-MzO1k3jSEQSZzTtKhS-CZ80iskDtMEdaKbXcqnaq1EyZ5lwwLaLq9F2QWveE6-YKD4s26SSmC2FNr5hkHyzBQ2eMkBPwXnWxkBVSI8p6hscxyYV5wWgmeSVZ72c',
  selvedgeDenim:
    'https://lh3.googleusercontent.com/aida/ALJJyrChgDZrVmwb4T7s6G-5wCySxbEdPtZW6ThdIWoycubnam0UfXojgDMLb0WBDOxDOnfsyvkSSFMqqREefTsEEg6Q7Nf7raE1P--__Yqfsaxqs-RpFtID5ze5aRVfmNW9Mxpk7t73Ts8l7vv7Yo1CHwreGfKtQkWV5AJn--EafiCXgFJNW0LgXcc6N_t0fc4LKhSxMx__2F34AUCzdOYs8_ZgnwpP0ScFRJeR6e4myd7UlcWAAw',
  meshJersey:
    'https://lh3.googleusercontent.com/aida/ALJJyrAlc96ulW1dVLB-_utjluvCgbzF1tOI1Rq89F5ZRkLhWxRvUuRVm14wQYYDreDsnJDWvfIdL9twuICK9tRDRUzlf0GE5Y_aNAJ-bXBSTUYvfOILJ1MQ4D3Ls5weLdZNTVXiNhm7PLORHUQR22PPoHPWRsx3XY8x5avcWhJHg6eptO9jiM_NAMBZssKZEQq6juXX6Z1Ser9BrwgW8_4wMhRlg1S-eefMMutbTYDOHqjewFZa4w',
  winterParka:
    'https://lh3.googleusercontent.com/aida/ALJJyrBrpLCFbFcDmaFCfDchiwK9Z_-pjTiMy2yHWwdUrwdjt5rKq40S5mUCgEqtIW2ZFUerrr3qMp4KfDlQEOBxzB69x0-q0FD-eKFZL1WbB3pXM2P9nkmZSBNau58MlM51rfpXX_EEMDnrGLtUcsoeQNLKZ06sUCIzds1XCKDB9GspKuCAe0MOb1wYGzQ2G-wvZo0XrIRX_bbOpFCxBPHo8ioZ46_FW-TN7h2WlegIF3-JXmmsIlc',
  woolBlazer:
    'https://lh3.googleusercontent.com/aida/ALJJyrClEkRzLvXzgUu2n_ux5OAEGPRo5n9PDOEJLcdLcRZlo0C-UIkmtU7L_HRBZLfG_vO5_RO-2zANFnnxDlNl_PWHYrpujkMe44KH2opn-yT8kyJmQihFrALimTP9viL0BOsTLJcNfHNfO7uOiPRJ8zlJeGhHUGQq1vEC23HVA4aZcUyq07lTzfQRu1pzIJ5lumOVaV8aU_fhS5Cb88HjOuqWltVECyfebcLdfJJTEsRLmI27ln0',
  boxyTee:
    'https://lh3.googleusercontent.com/aida/ALJJyrCW4UghyOonycNzMTZOyYi6YQ8fHTenB7-zQyndcsUsYrc171r6rlsa8GBfDgHtzjU0q8O9-OgkbHgXwF1bNYy2JBaroOdz1kbwsayUfM3O7R5ehV06t2mQf1P0f3mi_1VVeW3AbX32KT7eyAAxl1e2BE87pG7WfizESjxVnCQzuqvvUN6rs0F0KwEpLqQvF_TTXGSi4vhQ395jdxfP601XVpRwmk7g0Y78kgBLTEH8BCe8xw',
  knitRunner:
    'https://lh3.googleusercontent.com/aida/ALJJyrAV6LxBxw_lHMnDGCdyP_fWuXQuw2UOWy9A4XRf9zQVjbNcsA1Fu5zGYuvHe4z0wtDYeEcD8cJc1g0Kmck-KoIIq2n94IdEbaUsZuKKkpydXKi1G4G_j06NQ3V853EyCxU8yMjO7C9-CU4X9u_jWmWWSjok-6OiJMaWcYlMVypOL43T511RTcOJTksq0LMbwkNazJWay7H7tc25X2Mu-uLjJ4alMijtOLnWoe2QgAt8uU4ERKY',
  croppedOvershirt:
    'https://lh3.googleusercontent.com/aida/ALJJyrBeCU3J8TED_ciQNeavfs5SK04Y2-9bx7XBBAdKv8IVncdCqIX3hSmUkkXu1CLL_QtO2A-ZwsRBUouKcf8UQfiNt0aNo6Z_GqBMXn0KOQ7RiC1ZVmJaW8D_p0Q_H0Pgxhql9h-ninQ0X6bS7IdrxTebfKvIXI6LJnUcHHGeSsxAukXwAE7usEN7_KV5mI3tE8glnQmzbkakbHJBys6PoZupiNu1Ng_ItnntMiUc3gTqY2uaOfU1siqqUA',
  heroEditorialModel: '/images/hero-editorial-model.jpg',
} as const;

export const PRODUCTS: Product[] = [
  {
    id: 'nw-snk-01',
    slug: 'court-low-sneaker',
    sku: 'NW-SNK-01',
    name: 'Court Low Sneaker',
    brand: 'Northward Studio',
    category: 'Sneakers',
    categoryLabel: 'SNEAKERS & FOOTWEAR',
    material: 'Full-Grain Leather',
    materialDetail: 'Full-grain leather, rubber cupsole',
    description:
      'Full-grain off-white calfskin upper with contrast ink-black leather swoosh, tonal suede heel counter, and vulcanized rubber cupsole. Stocked locally in standard US sizes for same-day counter hold.',
    price: 145,
    sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    defaultSize: 'US 10',
    stock: 4,
    availability: 'in-stock',
    image: IMG.courtSneaker,
    gallery: [IMG.courtSneaker, IMG.croppedOvershirt, IMG.selvedgeDenim, IMG.knitRunner],
    featured: true,
  },
  {
    id: 'nw-dnm-02',
    slug: 'mercer-raw-selvedge-jean',
    sku: 'NW-DNM-02',
    name: 'Mercer Raw Selvedge Jean',
    brand: 'Kestrel Denim',
    category: 'Denim',
    categoryLabel: 'DENIM & BOTTOMS',
    material: 'Selvedge Denim',
    materialDetail: '14oz raw indigo cotton selvedge',
    description:
      'Straight-leg raw indigo selvedge denim cut on vintage shuttle looms with copper rivets, chain-stitched hems, and a clean mid-rise silhouette ready to try on in store.',
    price: 165,
    sizes: ['30', '32', '34'],
    defaultSize: '32',
    stock: 5,
    availability: 'in-stock',
    image: IMG.selvedgeDenim,
    gallery: [IMG.selvedgeDenim, IMG.boxyTee, IMG.courtSneaker, IMG.winterParka],
  },
  {
    id: 'nw-jrs-03',
    slug: 'mesh-sports-jersey',
    sku: 'NW-JRS-03',
    name: 'Mesh Sports Jersey',
    brand: 'Mercer Athletics',
    category: 'Sports Jerseys',
    categoryLabel: 'TOPS & JERSEYS',
    material: 'Breathable Mesh',
    materialDetail: 'Heavyweight open-weave athletic mesh',
    description:
      'Relaxed v-neck court jersey engineered with breathable double-knit mesh, cream raglan piping, and ribbed collar trim for easy layering across seasons.',
    price: 85,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'L',
    stock: 6,
    availability: 'in-stock',
    image: IMG.meshJersey,
    gallery: [IMG.meshJersey, IMG.boxyTee, IMG.knitRunner, IMG.selvedgeDenim],
    featured: true,
  },
  {
    id: 'nw-jkt-04',
    slug: 'alpine-insulated-parka',
    sku: 'NW-JKT-04',
    name: 'Alpine Insulated Parka',
    brand: 'Veld Outerwear',
    category: 'Winter Jackets',
    categoryLabel: 'OUTERWEAR & COATS',
    material: 'Recycled Ripstop',
    materialDetail: 'Matte recycled ripstop, thermal baffle fill',
    description:
      'Weather-resistant matte black puffer jacket with high-loft recycled fill, concealed storm placket, adjustable hem drawcords, and deep fleece-lined pockets.',
    price: 260,
    sizes: ['M', 'L', 'XL'],
    defaultSize: 'M',
    stock: 2,
    availability: 'low-stock',
    image: IMG.winterParka,
    gallery: [IMG.winterParka, IMG.croppedOvershirt, IMG.woolBlazer, IMG.selvedgeDenim],
  },
  {
    id: 'nw-blz-05',
    slug: 'structured-wool-blazer',
    sku: 'NW-BLZ-05',
    name: 'Structured Wool Blazer',
    brand: 'Atelier Loom',
    category: 'Blazers',
    categoryLabel: 'TAILORING & BLAZERS',
    material: 'Merino Wool',
    materialDetail: 'Unlined Italian merino wool twill',
    description:
      'Relaxed charcoal wool blazer tailored with soft unpadded shoulders, horn buttons, and patch pockets—designed to move seamlessly between workwear and daily streetwear.',
    price: 240,
    sizes: ['S', 'M', 'L'],
    defaultSize: 'M',
    stock: 1,
    availability: 'low-stock',
    image: IMG.woolBlazer,
    gallery: [IMG.woolBlazer, IMG.boxyTee, IMG.selvedgeDenim, IMG.courtSneaker],
    featured: true,
  },
  {
    id: 'nw-tee-06',
    slug: 'heavyweight-boxy-tee',
    sku: 'NW-TEE-06',
    name: 'Heavyweight Boxy Tee',
    brand: 'Northward Studio',
    category: 'T-Shirts',
    categoryLabel: 'ESSENTIALS & TEES',
    material: 'Organic Cotton',
    materialDetail: '280gsm combed organic cotton jersey',
    description:
      'Everyday bone-white t-shirt knit from dense organic cotton with a dropped shoulder, wide boxy torso, and high-retention bound collar.',
    price: 55,
    sizes: ['S', 'M', 'L', 'XL'],
    defaultSize: 'M',
    stock: 9,
    availability: 'in-stock',
    image: IMG.boxyTee,
    gallery: [IMG.boxyTee, IMG.selvedgeDenim, IMG.woolBlazer, IMG.courtSneaker],
  },
  {
    id: 'nw-run-07',
    slug: 'pace-knit-runner',
    sku: 'NW-RUN-07',
    name: 'Pace Knit Runner',
    brand: 'Mercer Athletics',
    category: 'Sports Shoes',
    categoryLabel: 'RUNNING & FOOTWEAR',
    material: 'Breathable Mesh',
    materialDetail: 'Engineered knit upper, speckled foam midsole',
    description:
      'Lightweight everyday runner combining an airy monochrome mesh upper with responsive cushioned midsole geometry and durable wet-traction outsole.',
    price: 135,
    sizes: ['US 9', 'US 10'],
    defaultSize: 'US 10',
    stock: 3,
    availability: 'in-stock',
    image: IMG.knitRunner,
    gallery: [IMG.knitRunner, IMG.courtSneaker, IMG.meshJersey, IMG.croppedOvershirt],
  },
  {
    id: 'nw-jkt-08',
    slug: 'studio-cropped-overshirt',
    sku: 'NW-JKT-08',
    name: 'Studio Cropped Overshirt',
    brand: 'Northward Studio',
    category: 'Winter Jackets',
    categoryLabel: 'OUTERWEAR & LAYERS',
    material: 'Organic Cotton',
    materialDetail: 'Heavy organic cotton shell, matte finish',
    description:
      'Cropped cold-weather outer layer styled with a stand collar, tonal zip closure, and boxy proportions built to sit cleanly over denim and knitwear.',
    price: 175,
    sizes: ['S', 'M', 'L'],
    defaultSize: 'M',
    stock: 4,
    availability: 'in-stock',
    image: IMG.croppedOvershirt,
    gallery: [IMG.croppedOvershirt, IMG.winterParka, IMG.selvedgeDenim, IMG.courtSneaker],
  },
];

export const INITIAL_BAG: BagItem[] = [
  {
    id: 'nw-snk-01',
    slug: 'court-low-sneaker',
    name: 'Court Low Sneaker',
    category: 'Sneakers',
    size: 'US 10',
    price: 145,
    qty: 1,
    image: IMG.courtSneaker,
  },
  {
    id: 'nw-jrs-03',
    slug: 'mesh-sports-jersey',
    name: 'Mesh Sports Jersey',
    category: 'Sports Jerseys',
    size: 'L',
    price: 85,
    qty: 1,
    image: IMG.meshJersey,
  },
];

export const FILTER_CATEGORIES: ProductCategory[] = [
  'Sneakers',
  'Sports Shoes',
  'Denim',
  'T-Shirts',
  'Sports Jerseys',
  'Winter Jackets',
  'Blazers',
];

export const FILTER_BRANDS = [
  'Northward Studio',
  'Mercer Athletics',
  'Kestrel Denim',
  'Veld Outerwear',
  'Atelier Loom',
] as const;

export const FILTER_SIZES = ['S', 'M', 'L', 'XL', '30', '32', 'US 9', 'US 10', 'US 11'] as const;

export const FILTER_MATERIALS = [
  'Full-Grain Leather',
  'Selvedge Denim',
  'Organic Cotton',
  'Breathable Mesh',
  'Recycled Ripstop',
  'Merino Wool',
] as const;

export const STORE_CATEGORY_LINKS = [
  {
    label: 'Sneakers & Sports Runners',
    category: 'Sneakers',
    image: IMG.knitRunner,
  },
  {
    label: 'Raw Indigo & Carpenter Denim',
    category: 'Denim',
    image: IMG.selvedgeDenim,
  },
  {
    label: 'Winter Puffers & Wool Blazers',
    category: 'Winter Jackets',
    image: IMG.winterParka,
  },
  {
    label: 'Boxy T-Shirts & Sports Jerseys',
    category: 'Sports Jerseys',
    image: IMG.meshJersey,
  },
] as const;

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured).slice(0, 3);
}
