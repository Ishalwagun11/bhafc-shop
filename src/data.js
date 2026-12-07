// Illustrative product data + site structure for the BHAFC shop concept.
// Product imagery is placeholder; names and prices are illustrative only.

// Top-level categories — mirrors the live shop navigation.
export const NAV = [
  { id: 'christmas', label: 'Christmas', href: 'https://shop.brightonandhovealbion.com/christmas/christmas/christmas-essentials/' },
  { id: 'new-in', label: 'New In', href: 'https://shop.brightonandhovealbion.com/new-in/new/new-in' },
  { id: 'kit', label: 'Kit', href: 'https://shop.brightonandhovealbion.com/kit/all-kits/' },
  { id: 'nike', label: 'Nike', href: 'https://shop.brightonandhovealbion.com/training/collections/training/' },
  { id: 'fashion', label: 'Fashion', href: 'https://shop.brightonandhovealbion.com/fashion/' },
  { id: 'accessories', label: 'Accessories', href: 'https://shop.brightonandhovealbion.com/accessories/accessories/' },
  { id: 'gifts', label: 'Gifts', href: 'https://shop.brightonandhovealbion.com/gifts/for/' },
  { id: 'retro', label: 'Retro', href: 'https://shop.brightonandhovealbion.com/retro/retro/collection' },
  { id: 'aw26', label: 'AW26', href: 'https://shop.brightonandhovealbion.com/autumn-winter/' },
  { id: 'europe', label: 'Europe', href: 'https://shop.brightonandhovealbion.com/europe/europe/' },
  { id: 'auction', label: 'Auction', href: 'https://shop.brightonandhovealbion.com/auction/auction/auction-products/' }
]

// Config-driven sections. Each section powers the same filter rail shape
// (Recipient / Category / Size / Colour / Price) but with its own category
// values and product pool. Christmas and New In are wired up locally; the
// other nav links still point at the live shop.
export const SECTIONS = {
  christmas: {
    id: 'christmas',
    title: 'Christmas',
    categories: [
      { id: 'essentials', label: 'Christmas Essentials' },
      { id: 'stocking-fillers', label: 'Stocking Fillers' },
      { id: 'jumpers', label: 'Christmas Jumpers' },
      { id: 'pyjamas', label: 'Pyjamas & Underwear' },
      { id: 'toys', label: 'Toys & Games' },
      { id: 'homeware', label: 'Homeware' },
      { id: 'kits', label: 'All Kits' }
    ]
  },
  'new-in': {
    id: 'new-in',
    title: 'New In',
    categories: [
      { id: 'tshirts', label: 'T-Shirts' },
      { id: 'polos', label: 'Polos' },
      { id: 'hoodies', label: 'Hoodies' },
      { id: 'jackets', label: 'Jackets' },
      { id: 'hats', label: 'Hats & Beanies' },
      { id: 'scarves', label: 'Scarves' },
      { id: 'bags', label: 'Bags' }
    ]
  }
}

// The single "Who is it for?" quick-filter.
export const RECIPIENTS = [
  { id: 'all', label: 'All' },
  { id: 'her', label: 'Women' },
  { id: 'him', label: 'Men' },
  { id: 'kids', label: 'Kids' },


]

export const TYPES = [
  { id: 'clothing', label: 'Clothing' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'home', label: 'Home & Gifts' }
]

// Secondary facets — size, colour and price — brought back from the
// earlier prototype so the grid can be refined, not just narrowed by who.
export const SIZES = [
  { id: 'xs', label: 'XS' },
  { id: 's', label: 'S' },
  { id: 'm', label: 'M' },
  { id: 'l', label: 'L' },
  { id: 'xl', label: 'XL' },
  { id: 'one-size', label: 'One Size' }
]

export const COLOURS = [
  { id: 'blue', label: 'Blue', hex: '#004899' },
  { id: 'navy', label: 'Navy', hex: '#000020' },
  { id: 'white', label: 'White', hex: '#ffffff' },
  { id: 'red', label: 'Red', hex: '#d71c2d' },
  { id: 'green', label: 'Green', hex: '#1a7a3c' },
  { id: 'black', label: 'Black', hex: '#0a0a0a' },
  { id: 'grey', label: 'Grey', hex: '#8a8f98' },
  { id: 'multi', label: 'Multi', hex: 'conic-gradient(#004899, #1a7a3c, #f2b90d, #d71c2d, #004899)' }
]

export const PRICES = [
  { id: 'under20', label: 'Under £20', test: (p) => p.price < 20 },
  { id: '20to40', label: '£20 – £40', test: (p) => p.price >= 20 && p.price <= 40 },
  { id: 'over40', label: 'Over £40', test: (p) => p.price > 40 }
]

// Each product is tagged with the Christmas sub-collections it belongs to.
// A product can sit in several collections at once (e.g. a jumper is both
// "Christmas Jumpers" and "Christmas Essentials").
export const PRODUCTS = [
  { id: 'p01', name: 'Seagulls Christmas Jumper', price: 55, recipients: ['her', 'him'], type: 'clothing', categories: ['jumpers', 'essentials'], sizes: ['xs', 's', 'm', 'l', 'xl'], colours: ['blue', 'red'] },
  { id: 'p02', name: 'Albion Knitted Beanie', price: 18, recipients: ['her', 'him'], type: 'accessories', categories: ['stocking-fillers'], sizes: ['one-size'], colours: ['navy'] },
  { id: 'p03', name: 'Adult Home Shirt 26/27', price: 65, recipients: ['him'], type: 'clothing', categories: ['kits', 'essentials'], sizes: ['s', 'm', 'l', 'xl'], colours: ['blue', 'white'] },
  { id: 'p04', name: 'Junior Home Shirt 26/27', price: 45, recipients: ['kids'], type: 'clothing', categories: ['kits', 'essentials'], sizes: ['xs', 's', 'm', 'l'], colours: ['blue', 'white'] },
  { id: 'p05', name: 'Personalised Festive Mug', price: 12, recipients: ['her', 'him'], type: 'home', categories: ['homeware', 'stocking-fillers'], sizes: ['one-size'], colours: ['white', 'blue'] },
  { id: 'p06', name: 'Albion Santa Hat', price: 10, recipients: ['kids'], type: 'accessories', categories: ['stocking-fillers'], sizes: ['one-size'], colours: ['red'] },
  { id: 'p07', name: 'Fleece-Lined Gloves', price: 16, recipients: ['her'], type: 'accessories', categories: ['stocking-fillers', 'essentials'], sizes: ['one-size'], colours: ['black'] },
  { id: 'p08', name: 'Seagulls Pyjama Set', price: 38, recipients: ['kids'], type: 'clothing', categories: ['pyjamas', 'essentials'], sizes: ['s', 'm', 'l'], colours: ['blue', 'multi'] },
  { id: 'p09', name: 'Wool Blend Scarf', price: 24, recipients: ['her', 'him'], type: 'accessories', categories: ['essentials', 'stocking-fillers'], sizes: ['one-size'], colours: ['navy', 'grey'] },
  { id: 'p10', name: 'Tree Decoration Set', price: 15, recipients: ['her', 'him'], type: 'home', categories: ['homeware'], sizes: ['one-size'], colours: ['multi'] },
  { id: 'p11', name: 'Albion Duvet Cover', price: 42, recipients: ['kids'], type: 'home', categories: ['homeware', 'essentials'], sizes: ['one-size'], colours: ['blue', 'white'] },
  { id: 'p12', name: 'Crest Umbrella', price: 22, recipients: ['her', 'him'], type: 'accessories', categories: ['stocking-fillers'], sizes: ['one-size'], colours: ['blue', 'white'] },
  { id: 'p13', name: 'Advent Calendar', price: 20, recipients: ['kids'], type: 'home', categories: ['toys', 'stocking-fillers'], sizes: ['one-size'], colours: ['multi'] },
  { id: 'p14', name: 'Cosy Hoodie', price: 45, recipients: ['her'], type: 'clothing', categories: ['essentials', 'jumpers'], sizes: ['xs', 's', 'm', 'l'], colours: ['grey'] },
  { id: 'p15', name: 'Christmas Cracker Set', price: 13, recipients: ['her', 'him'], type: 'home', categories: ['homeware', 'stocking-fillers'], sizes: ['one-size'], colours: ['red', 'green'] },
  { id: 'p16', name: 'Matchday Snood', price: 19, recipients: ['her', 'him'], type: 'accessories', categories: ['essentials', 'stocking-fillers'], sizes: ['one-size'], colours: ['navy', 'blue'] },
  { id: 'p17', name: 'Mini Kit Gift Set', price: 35, recipients: ['kids'], type: 'clothing', categories: ['kits', 'toys'], sizes: ['s', 'm', 'l'], colours: ['blue'] },
  { id: 'p18', name: 'Leather Wash Bag', price: 32, recipients: ['him'], type: 'accessories', categories: ['stocking-fillers'], sizes: ['one-size'], colours: ['black'] },
  { id: 'p19', name: 'Seagulls Slippers', price: 25, recipients: ['kids'], type: 'accessories', categories: ['stocking-fillers'], sizes: ['s', 'm', 'l'], colours: ['navy'] },
  { id: 'p20', name: 'Team Photo Frame', price: 28, recipients: ['her', 'him'], type: 'home', categories: ['homeware'], sizes: ['one-size'], colours: ['white'] },
  { id: 'p21', name: "Kids' Christmas Jumper", price: 30, recipients: ['kids'], type: 'clothing', categories: ['jumpers', 'essentials'], sizes: ['s', 'm', 'l'], colours: ['red', 'green'] },
  { id: 'p22', name: "Women's Fleece Pyjamas", price: 40, recipients: ['her'], type: 'clothing', categories: ['pyjamas', 'essentials'], sizes: ['xs', 's', 'm', 'l', 'xl'], colours: ['multi'] },
  { id: 'p23', name: "Men's Lounge Pyjamas", price: 42, recipients: ['him'], type: 'clothing', categories: ['pyjamas'], sizes: ['s', 'm', 'l', 'xl'], colours: ['navy'] },
  { id: 'p24', name: 'Seagulls Plush Teddy', price: 15, recipients: ['kids'], type: 'home', categories: ['toys', 'stocking-fillers'], sizes: ['one-size'], colours: ['white'] },
  { id: 'p25', name: 'Scarf & Gloves Gift Set', price: 28, recipients: ['her', 'him'], type: 'accessories', categories: ['stocking-fillers', 'essentials'], sizes: ['one-size'], colours: ['grey', 'black'] },
    // Women's Christmas jumpers
  {
    id: 'p26',
    name: "Women's Seagulls Christmas Jumper",
    price: 48,
    recipients: ['her'],
    type: 'clothing',
    categories: ['jumpers', 'essentials'],
    sizes: ['xs', 's', 'm', 'l', 'xl'],
    colours: ['blue', 'white']
  },
  {
    id: 'p27',
    name: "Women's Festive Albion Knit Jumper",
    price: 52,
    recipients: ['her'],
    type: 'clothing',
    categories: ['jumpers', 'essentials'],
    sizes: ['xs', 's', 'm', 'l', 'xl'],
    colours: ['red', 'green']
  },

  // Women's Christmas pyjamas
  {
    id: 'p28',
    name: "Women's Christmas Pyjama Set",
    price: 38,
    recipients: ['her'],
    type: 'clothing',
    categories: ['pyjamas', 'essentials'],
    sizes: ['xs', 's', 'm', 'l', 'xl'],
    colours: ['red', 'green']
  },
  {
    id: 'p29',
    name: "Women's Albion Fleece Pyjama Set",
    price: 42,
    recipients: ['her'],
    type: 'clothing',
    categories: ['pyjamas', 'essentials'],
    sizes: ['xs', 's', 'm', 'l', 'xl'],
    colours: ['blue', 'white']
  },

  // Women's Christmas underwear
  {
    id: 'p30',
    name: "Women's Christmas Lounge Shorts",
    price: 18,
    recipients: ['her'],
    type: 'clothing',
    categories: ['pyjamas', 'stocking-fillers'],
    sizes: ['xs', 's', 'm', 'l', 'xl'],
    colours: ['red', 'green']
  },
  {
    id: 'p31',
    name: "Women's Festive Underwear Set",
    price: 24,
    recipients: ['her'],
    type: 'clothing',
    categories: ['pyjamas', 'stocking-fillers'],
    sizes: ['xs', 's', 'm', 'l', 'xl'],
    colours: ['red', 'white']
  }
]

// New In products — same shape as the Christmas pool so the shared rail and
// grid work unchanged, but tagged with the New In category ids.
export const NEW_IN_PRODUCTS = [
  { id: 'n01', name: 'Seagulls Graphic T-Shirt', price: 28, recipients: ['her', 'him'], type: 'clothing', categories: ['tshirts'], sizes: ['xs', 's', 'm', 'l', 'xl'], colours: ['blue', 'white'] },
  { id: 'n02', name: 'Retro Crest T-Shirt', price: 25, recipients: ['her', 'him'], type: 'clothing', categories: ['tshirts'], sizes: ['s', 'm', 'l', 'xl'], colours: ['navy'] },
  { id: 'n03', name: 'Classic Crest Polo', price: 35, recipients: ['him'], type: 'clothing', categories: ['polos'], sizes: ['s', 'm', 'l', 'xl'], colours: ['blue', 'navy'] },
  { id: 'n04', name: "Women's Performance Polo", price: 34, recipients: ['her'], type: 'clothing', categories: ['polos'], sizes: ['xs', 's', 'm', 'l'], colours: ['white', 'blue'] },
  { id: 'n05', name: 'Oversized Lounge Hoodie', price: 48, recipients: ['her'], type: 'clothing', categories: ['hoodies'], sizes: ['xs', 's', 'm', 'l'], colours: ['grey'] },
  { id: 'n06', name: "Men's Pullover Hoodie", price: 50, recipients: ['him'], type: 'clothing', categories: ['hoodies'], sizes: ['s', 'm', 'l', 'xl'], colours: ['navy', 'black'] },
  { id: 'n07', name: 'Waterproof Coach Jacket', price: 70, recipients: ['her', 'him'], type: 'clothing', categories: ['jackets'], sizes: ['s', 'm', 'l', 'xl'], colours: ['navy', 'black'] },
  { id: 'n08', name: 'Padded Training Gilet', price: 55, recipients: ['her'], type: 'clothing', categories: ['jackets'], sizes: ['xs', 's', 'm', 'l'], colours: ['blue'] },
  { id: 'n09', name: 'Embroidered Crest Cap', price: 20, recipients: ['her', 'him'], type: 'accessories', categories: ['hats'], sizes: ['one-size'], colours: ['blue', 'navy'] },
  { id: 'n10', name: 'Wool Mix Beanie', price: 18, recipients: ['her', 'him'], type: 'accessories', categories: ['hats'], sizes: ['one-size'], colours: ['navy', 'grey'] },
  { id: 'n11', name: 'Knitted Club Scarf', price: 22, recipients: ['her', 'him'], type: 'accessories', categories: ['scarves'], sizes: ['one-size'], colours: ['blue', 'multi'] },
  { id: 'n12', name: 'Matchday Tote Bag', price: 16, recipients: ['her', 'him'], type: 'accessories', categories: ['bags'], sizes: ['one-size'], colours: ['navy'] },
  { id: 'n13', name: 'Everyday Backpack', price: 38, recipients: ['him'], type: 'accessories', categories: ['bags'], sizes: ['one-size'], colours: ['black'] }
]

export const PRODUCTS_BY_SECTION = {
  christmas: PRODUCTS,
  'new-in': NEW_IN_PRODUCTS
}

/* ---------- product page helpers ---------- */

// The adult size run shown as a row of buttons on the product page, mirroring
// the live shop. Sizes a product does not stock render as unavailable rather
// than being hidden, so the row keeps the same shape as the real site.
export const ADULT_SIZE_RUN = ['xs', 's', 'm', 'l', 'xl', '2xl', '3xl']

const SIZE_LABELS = {
  xs: 'XS',
  s: 'S',
  m: 'M',
  l: 'L',
  xl: 'XL',
  '2xl': '2XL',
  '3xl': '3XL',
  'one-size': 'One Size'
}

export function sizeLabel(id) {
  return SIZE_LABELS[id] ?? id.toUpperCase()
}

export function colourLabel(id) {
  return COLOURS.find((c) => c.id === id)?.label ?? id
}

export function colourHex(id) {
  return COLOURS.find((c) => c.id === id)?.hex ?? '#ccc'
}

export function recipientLabel(id) {
  return RECIPIENTS.find((r) => r.id === id)?.label ?? id
}

export function typeLabel(id) {
  return TYPES.find((t) => t.id === id)?.label ?? id
}

export function money(n) {
  return '\u00a3' + n.toFixed(2).replace(/\.00$/, '')
}

// The live shop prints both decimals on product pages, so keep them there.
export function moneyExact(n) {
  return '\u00a3' + n.toFixed(2)
}

export function productCode(product) {
  // Codes must be unique across both sections, so each catalogue gets its own
  // series prefix.
  const series = product.id.startsWith('n') ? '2610' : '2600'
  const digits = product.id.replace(/\D/g, '').padStart(3, '0')
  return series + digits
}

// Illustrative copy composed from the product's own attributes — the concept
// has no merchandising feed, and the footer says so.
const TYPE_BLURB = {
  clothing:
    'Cut for everyday wear and finished with club detailing, this is an easy layer for matchdays, travel and the walk to the ground.',
  accessories:
    'A small piece of Albion to carry with you, finished with club detailing and built for everyday use.',
  home:
    'Designed to bring a little of the Albion into the home, made to sit comfortably alongside your everyday things.'
}

export function describeProduct(product) {
  const oneSize = product.sizes.includes('one-size')
  const sizeRange = oneSize
    ? 'One size'
    : `Adult (${sizeLabel(product.sizes[0])}\u2013${sizeLabel(product.sizes[product.sizes.length - 1])})`
  return {
    description: TYPE_BLURB[product.type] ?? TYPE_BLURB.clothing,
    colour: product.colours.map(colourLabel).join(' / '),
    sizeRange,
    // Only clothing carries a fit, so a one-size item does not repeat itself.
    fit: oneSize ? null : 'Regular fit',
    code: productCode(product)
  }
}

// The live shop shows a gallery of angles rather than one hero shot. The
// concept has no photography, so each "view" is a placeholder tile whose
// gradient is derived from the product's own colourway, with a corner label
// so it still reads as a real multi-image grid.
const GALLERY_VIEWS = ['Front', 'On model', 'Back', 'Detail', 'Model back', 'Close-up']
const GALLERY_LIGHT = [
  'circle at 50% 30%',
  'circle at 50% 60%',
  'circle at 28% 42%',
  'circle at 72% 46%',
  'circle at 60% 22%',
  'circle at 38% 72%'
]

// Optional real imagery. Each tile can carry a `src` (a photo you hold the
// rights to). Leave it null and the concept renders the colour-derived
// placeholder instead, so the gallery still works with zero assets. To drop
// in real photos later, map "<productId>-<index>" to a URL here.
export const IMAGE_URLS = {
  // 'p01-0': 'https://…/front.jpg'
}

export function galleryImages(product) {
  const palette = product.colours.length ? product.colours : ['blue']
  return GALLERY_VIEWS.map((label, i) => {
    const hex = colourHex(palette[i % palette.length])
    const background = hex.includes('gradient')
      ? hex
      : `radial-gradient(${GALLERY_LIGHT[i]}, rgba(255,255,255,.6) 0%, ${hex} 82%)`
    const id = `${product.id}-${i}`
    return { id, label, background, src: IMAGE_URLS[id] ?? null }
  })
}

// "Model wears size M and is 6'1\" / 185cm" — the fit note every clothes page
// carries. Sizes are picked to be believable: small for women's, medium for
// men's/unisex, and a mid size for kids. Accessories and home have no model.
export function modelNote(product) {
  if (product.type !== 'clothing' || product.sizes.includes('one-size')) return null
  const recipients = product.recipients
  let height
  let heightCm
  if (recipients.includes('kids')) {
    height = "4'2\""
    heightCm = 128
  } else if (recipients.includes('her') && !recipients.includes('him')) {
    height = "5'7\""
    heightCm = 170
  } else {
    height = "6'1\""
    heightCm = 185
  }
  const prefer = recipients.includes('her') && !recipients.includes('him')
    ? ['s', 'm']
    : ['m', 's']
  const size = prefer.find((s) => product.sizes.includes(s)) ?? product.sizes[0]
  return { size: sizeLabel(size), height, heightCm }
}

/* ---------- size guide ---------- */

// Transcribed from the club's own size guide page
// (shop.brightonandhovealbion.com/page/sizeguide), which on the live site is
// only reachable from the kit categories. Every measurement table the club
// publishes is carried here so the same reference is reachable from any
// product page, not just kits. A handful of cells on the source page contain
// obvious typos (e.g. a youth chest of "81.5-8.5" cm); those digits are
// corrected, every other value is verbatim.
export const SIZE_GUIDE_INTRO =
  'Sizes and measurements quoted are approximate only and are listed as a guide.'

export const SIZE_GUIDE_PRINT_NOTE =
  'Sizing may vary from previous Nike products. We cannot exchange or refund once letters or numbers have been printed, so please check before personalising.'

export const SIZE_GUIDES = {
  'nike-adults': {
    id: 'nike-adults',
    title: 'Adults — Nike',
    note: 'Tops / Jackets / Shorts / Pants',
    columns: ['Size', 'Chest (in)', 'Chest (cm)', 'Waist (in)', 'Waist (cm)', 'Hips (in)', 'Hips (cm)'],
    rows: [
      ['XS', '31-35.5', '80-88', '25.5-29', '65-73', '31.5-35', '80-88'],
      ['S', '35-37.5', '88-96', '29-32', '73-81', '35-37.5', '88-96'],
      ['M', '37.5-41', '96-104', '32-35', '81-89', '37.5-41', '96-104'],
      ['L', '41-44', '104-112', '35-38', '89-97', '41-44', '104-112'],
      ['XL', '44-48.5', '112-120', '38-43', '97-109', '44-47', '112-120'],
      ['2XL', '48.5-53.5', '120-128', '43-47.5', '109-121', '47-50.5', '120-128'],
      ['3XL', '53.5-58', '128-136', '47.5-52.5', '121-133', '50.5-53.5', '128-136']
    ]
  },
  'nike-womens': {
    id: 'nike-womens',
    title: "Women's — Nike",
    note: 'Tops / Jackets / Shorts / Pants',
    columns: ['Size', 'Bust (in)', 'Bust (cm)', 'Waist (in)', 'Waist (cm)', 'Hips (in)', 'Hips (cm)'],
    rows: [
      ['XS (4-6)', '29.5-32.5', '76-83', '23.5-26', '60-67', '33-35.5', '84-91'],
      ['S (8-10)', '32.5-35.5', '83-90', '26-29', '67-74', '35.5-38.5', '91-98'],
      ['M (12-14)', '35.5-38', '90-97', '29-31.5', '74-81', '38.5-41', '98-105'],
      ['L (16-18)', '38-41', '97-104', '31.5-34.5', '81-88', '41-44', '105-112'],
      ['XL (20-22)', '41-44.5', '104-114', '34.5-38.5', '88-98', '44-47', '112-120'],
      ['2XL (24-26)', '44.5-48.5', '114-124', '38.5-42.5', '98-108', '47-50', '120-128']
    ]
  },
  'nike-youth': {
    id: 'nike-youth',
    title: 'Youth — Nike',
    note: 'Age, height and body measurements by size',
    columns: [
      'Size',
      'Age',
      'Height (in)',
      'Height (cm)',
      'Chest (in)',
      'Chest (cm)',
      'Waist (in)',
      'Waist (cm)',
      'Hips (in)',
      'Hips (cm)'
    ],
    rows: [
      ['XS', '7-8 yrs', '48-50', '122-128', '25.5-26', '64.5-66', '23.5-24', '59.5-61.5', '27-28', '68.5-71'],
      ['S', '8-10 yrs', '50-54', '128-137', '26-27', '66-69', '24-25.5', '61.5-65', '28-29.5', '71-74.5'],
      ['M', '10-12 yrs', '54-58', '137-147', '27-29.5', '69-75', '25.5-27', '65-69', '29.5-31.5', '74.5-79.5'],
      ['L', '12-13 yrs', '58-62', '147-158', '29.5-32', '75-81.5', '27-28.5', '69-72.5', '31.5-33.5', '79.5-84.5'],
      ['XL', '13-15 yrs', '62-67', '158-170', '32-35', '81.5-88.5', '28.5-29', '72.5-75.5', '33.5-35', '84.5-89.5']
    ]
  },
  'nike-little-kids': {
    id: 'nike-little-kids',
    title: 'Little Kids — Nike',
    note: 'Sized by age',
    columns: ['Age', 'Height (in)', 'Height (cm)', 'Chest (in)', 'Chest (cm)', 'Waist (in)', 'Waist (cm)', 'Hips (in)', 'Hips (cm)'],
    rows: [
      ['3-4 years', '38-41', '96-104', '20.75-22', '53-59', '21.25-22', '54-56', '22-23', '56-59'],
      ['4-5 years', '41-43', '104-110', '22-23', '56-59', '22-22.75', '56-58', '23-24', '59-61'],
      ['5-6 years', '43-45.5', '110-116', '23-24', '59-61', '22.75-23.25', '58-59', '24-24.75', '61-63'],
      ['6-7 years', '45.5-48', '116-122', '24-24.75', '61-63', '23.25-23.5', '59-60', '24.75-26', '63-66'],
      ['7-8 years', '48-50', '122-128', '24.75-26', '63-66', '23.5-24', '60-61', '26-27.5', '66-70']
    ]
  },
  'nike-infants': {
    id: 'nike-infants',
    title: 'Infants — Nike',
    note: 'Sized by age',
    columns: ['Age', 'Height (in)', 'Height (cm)', 'Chest (in)', 'Chest (cm)', 'Waist (in)', 'Waist (cm)', 'Hips (in)', 'Hips (cm)'],
    rows: [
      ['3-6 months', '25.5-27.5', '65-70', '17-17.75', '43-45', '17.5-18.5', '45-47', '17.5-18.5', '45-47'],
      ['6-9 months', '27.5-29.5', '70-75', '17.75-18.5', '45-47', '18.5-19', '47-48', '18.5-19', '47-48'],
      ['9-12 months', '29.5-31.5', '75-80', '18.5-19', '47-48', '19-19.5', '48-50', '19-19.5', '48-50'],
      ['12-18 months', '31.5-33.5', '80-85', '19-19.75', '48-50', '19.5-20.25', '50-52', '19.5-20.25', '50-52'],
      ['18-24 months', '33.5-35.5', '85-90', '19.75-20.5', '50-52', '20.25-21', '52-54', '20.25-21', '52-54'],
      ['24-36 months', '35.5-37.5', '90-95', '20.5-21.25', '52-54', '21-21.75', '54-56', '21-22', '54-56']
    ]
  },
  'fashion-tees': {
    id: 'fashion-tees',
    title: 'Adult Fashion — T-shirts & Polos',
    note: 'Chest measurement only',
    columns: ['Size', 'Chest (in)', 'Chest (cm)'],
    rows: [
      ['S', '36-38', '92-98'],
      ['M', '38-40', '98-102'],
      ['L', '40-44', '104-112'],
      ['XL', '44-46', '112-118'],
      ['2XL', '46-48', '118-122'],
      ['3XL', '48-50', '122-128']
    ]
  },
  'fashion-hoodies': {
    id: 'fashion-hoodies',
    title: 'Adult Fashion — Hoodies & Sweatshirts',
    note: 'Chest measurement only',
    columns: ['Size', 'Chest (in)', 'Chest (cm)'],
    rows: [
      ['S', '38-40', '98-102'],
      ['M', '40-42', '102-108'],
      ['L', '42-46', '108-118'],
      ['XL', '46-48', '118-122'],
      ['2XL', '48-50', '122-128'],
      ['3XL', '50-52', '128-132']
    ]
  },
  'fashion-womens': {
    id: 'fashion-womens',
    title: "Women's Fashion",
    note: 'UK dress sizes',
    columns: ['Size', 'Chest (in)', 'Chest (cm)'],
    rows: [
      ['10', '34-36', '86-92'],
      ['12', '36-38', '92-98'],
      ['14', '40-42', '102-108'],
      ['16', '42-44', '108-112'],
      ['18', '44-46', '112-118'],
      ['20', '46-48', '118-122']
    ]
  },
  'fashion-kids': {
    id: 'fashion-kids',
    title: 'Kids Fashion',
    note: 'Chest measurement only',
    columns: ['Size', 'Chest (in)', 'Chest (cm)'],
    rows: [
      ['3/4 yrs', '26-28', '66-72'],
      ['5/6 yrs', '28-30', '72-76'],
      ['7/8 yrs', '30-32', '76-82'],
      ['9/10 yrs', '32-34', '82-86'],
      ['11/12 yrs', '34-36', '86-92']
    ]
  }
}

// Order used by the guide switcher inside the size-guide panel: kit tables
// first because that is where the club currently hides them, then fashion.
export const SIZE_GUIDE_LIST = [
  'nike-adults',
  'nike-womens',
  'nike-youth',
  'nike-little-kids',
  'nike-infants',
  'fashion-tees',
  'fashion-hoodies',
  'fashion-womens',
  'fashion-kids'
].map((id) => SIZE_GUIDES[id])

// Which table a product should open on. Most specific first; the first table
// that actually contains every size the product stocks wins, so an adult
// jumper that also comes in XS falls back to the Nike adult table rather than
// showing a chart with no XS row.
const GUIDE_PREFERENCE = {
  kids: ['nike-youth', 'fashion-kids'],
  womens: ['nike-womens', 'fashion-womens', 'nike-adults'],
  kits: ['nike-adults', 'fashion-tees'],
  knitwear: ['fashion-hoodies', 'fashion-tees', 'nike-adults'],
  default: ['fashion-tees', 'fashion-hoodies', 'nike-adults']
}

const KNITWEAR = new Set(['jumpers', 'hoodies', 'jackets'])

// "XS (4-6)" and "2XL" both reduce to the size id used by the product data.
export function guideSizeId(label) {
  return label.toLowerCase().replace(/\s*\(.*\)$/, '')
}

function coversAllSizes(guide, sizes) {
  const ids = new Set(guide.rows.map((row) => guideSizeId(row[0])))
  return sizes.every((size) => ids.has(size))
}

export function sizeGuideFor(product) {
  if (product.type !== 'clothing' || product.sizes.includes('one-size')) return null
  const kids = product.recipients.includes('kids')
  const herOnly = product.recipients.includes('her') && !product.recipients.includes('him')
  let order = GUIDE_PREFERENCE.default
  if (kids) order = GUIDE_PREFERENCE.kids
  else if (herOnly) order = GUIDE_PREFERENCE.womens
  else if (product.categories.includes('kits')) order = GUIDE_PREFERENCE.kits
  else if (product.categories.some((c) => KNITWEAR.has(c))) order = GUIDE_PREFERENCE.knitwear
  const guides = order.map((id) => SIZE_GUIDES[id])
  return guides.find((guide) => coversAllSizes(guide, product.sizes)) ?? guides[0]
}

// "You may also like" — same section, ranked by how specifically the product
// matches. Broad buckets like "essentials" count for less than a real
// sub-collection such as "jumpers", so the carousel is not just the next
// products in the catalogue.
const GENERIC_CATEGORIES = new Set(['essentials', 'stocking-fillers'])

export function relatedProducts(product, section, limit = 6) {
  const score = (p) => {
    let total = 0
    for (const c of p.categories) {
      if (!product.categories.includes(c)) continue
      total += GENERIC_CATEGORIES.has(c) ? 1 : 4
    }
    if (p.type === product.type) total += 1
    if (p.recipients.some((r) => product.recipients.includes(r))) total += 1
    return total
  }

  return (PRODUCTS_BY_SECTION[section] || [])
    .filter((p) => p.id !== product.id)
    .map((p) => ({ p, score: score(p) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.p)
}

export function sectionLabel(section) {
  return SECTIONS[section]?.title ?? section
}

export function categoryLabels(product) {
  const all = Object.values(SECTIONS).flatMap((s) => s.categories)
  return product.categories
    .map((id) => all.find((c) => c.id === id)?.label)
    .filter(Boolean)
}
