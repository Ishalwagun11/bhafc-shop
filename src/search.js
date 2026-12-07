// Search for the Christmas shop concept (pillar 3 — "Find it").
//
// Grounded in the live shop's behaviour, which was measured rather than
// assumed (see README). The live search ANDs every word against the product
// title and submits only on form GET, which produces three specific failures:
//   albion -> 1 result (a book)      brand name not in the titles
//   beenie -> 0 results              one typo is a dead end
//   gift for her -> 0 results        "for" is matched literally against titles
// Everything below the vocabulary block is the engine that fixes those three.

import {
  PRODUCTS_BY_SECTION,
  SECTIONS,
  colourLabel,
  recipientLabel,
  typeLabel
} from './data.js'

/* ------------------------------------------------------------------ *
 * Vocabulary — content, not code.
 *
 * An ecommerce manager should be able to add "bobble hat" or next
 * season's third-kit nickname to these lists without a code release.
 * That is the answer to "why not just buy an AI search product": the
 * expensive part of search is knowing what your fans call things, and
 * that knowledge belongs in a spreadsheet, not in a model.
 * ------------------------------------------------------------------ */

// Words that mean "this shop", not "narrow this shop". A fan typing the
// club's name is not filtering — they are asking to see the shop.
const SCOPE_TERMS = [
  'albion',
  'seagull',
  'bhafc',
  'brighton',
  'amex',
  'bha',
  'hove',
  'club'
]

// Filler words. The live shop does not drop these, so "gift for her"
// looks for a product whose title contains "for".
const STOP_WORDS = [
  'a', 'an', 'the', 'for', 'of', 'and', 'or', 'to', 'in', 'on', 'at',
  'with', 'my', 'me', 'i', 'is', 'it', 'that', 'this', 'want', 'need',
  'buy', 'please', 'some', 'any', 'have', 'get', 'looking', 'something'
]

// Synonym rings. Matching expands a word to every other word in its ring,
// in both directions — so "jersey" finds Shirts and "shirt" finds nothing
// extra. Plurals are handled by stemming, so only the singular is listed.
const SYNONYM_GROUPS = [
  { id: 'shirt', label: 'Shirt / jersey', terms: ['shirt', 'jersey', 'top', 'replica'] },
  { id: 'jumper', label: 'Jumper / sweater', terms: ['jumper', 'sweater', 'pullover', 'knit', 'knitted'] },
  { id: 'hoodie', label: 'Hoodie / sweatshirt', terms: ['hoodie', 'hoody', 'sweatshirt', 'fleece'] },
  { id: 'headwear', label: 'Hat / beanie', terms: ['hat', 'beanie', 'bobble', 'cap', 'headwear', 'snapback'] },
  { id: 'scarf', label: 'Scarf / snood', terms: ['scarf', 'snood', 'scalf'] },
  { id: 'pyjama', label: 'Pyjamas', terms: ['pyjama', 'pajama', 'nightwear', 'loungewear'] },
  { id: 'mug', label: 'Mug / cup', terms: ['mug', 'cup', 'beaker', 'ceramic'] },
  { id: 'bag', label: 'Bag', terms: ['bag', 'tote', 'backpack', 'rucksack', 'holdall'] },
  { id: 'junior', label: 'Kids / junior', terms: ['kid', 'junior', 'child', 'boy', 'girl', 'youth', 'infant'] },
  { id: 'festive', label: 'Christmas / festive', terms: ['christmas', 'xmas', 'festive', 'noel', 'advent'] },
  { id: 'sock', label: 'Socks', terms: ['sock', 'slipper'] },
  { id: 'present', label: 'Gift / present', terms: ['gift', 'present', 'santa'] }
]

// Typed phrases that should not be searched for literally, because the
// words describe intent rather than a product. These route to a filter.
// Longest phrase first, so "gifts for her" wins over "gift".
const INTENTS = [
  {
    id: 'gifts-her',
    label: 'Gifts for her',
    phrases: ['gift for her', 'gifts for her', 'gift for women', 'gifts for women', 'present for her', 'gift for mum', 'gift for wife', 'gift for girlfriend', 'gift for sister'],
    filters: { recipients: ['her'] }
  },
  {
    id: 'gifts-him',
    label: 'Gifts for him',
    phrases: ['gift for him', 'gifts for him', 'gift for men', 'gifts for men', 'present for him', 'gift for dad', 'gift for husband', 'gift for boyfriend', 'gift for brother'],
    filters: { recipients: ['him'] }
  },
  {
    id: 'gifts-kids',
    label: 'Gifts for kids',
    phrases: ['gift for kids', 'gifts for kids', 'gift for children', 'gift for child', 'present for kids', 'gift for son', 'gift for daughter', 'gift for grandchild'],
    filters: { recipients: ['kids'] }
  },
  {
    id: 'stocking-fillers',
    label: 'Stocking fillers',
    phrases: ['stocking filler', 'stocking fillers', 'stocking', 'secret santa', 'small gift', 'cheap gift', 'little gift'],
    filters: { categories: ['stocking-fillers'] }
  },
  {
    id: 'under-20',
    label: 'Under £20',
    phrases: ['under 20', 'under twenty', 'less than 20', 'cheap', 'budget'],
    filters: { maxPrice: 20 }
  }
]

// The typos that actually happen. Curated first because a demo should not
// depend on a distance metric choosing correctly, then the edit-distance
// fallback in `correctToken` handles everything else.
const MISPLELLINGS = {
  beenie: 'beanie',
  beany: 'beanie',
  benie: 'beanie',
  beinie: 'beanie',
  jersy: 'jersey',
  jursey: 'jersey',
  jersery: 'jersey',
  pijamas: 'pyjamas',
  pajamas: 'pyjamas',
  pjamas: 'pyjamas',
  pyjamma: 'pyjamas',
  hodie: 'hoodie',
  hoodey: 'hoodie',
  scalf: 'scarf',
  scard: 'scarf',
  jumpur: 'jumper',
  jumpr: 'jumper',
  chritmas: 'christmas',
  christmass: 'christmas',
  xmass: 'xmas',
  albio: 'albion',
  brghton: 'brighton',
  brightn: 'brighton',
  seaguls: 'seagulls',
  santa: 'santa',
  stoking: 'stocking',
  shirt: 'shirt',
  shrit: 'shirt',
  shirta: 'shirt'
}

/* ------------------------------------------------------------------ *
 * Engine
 * ------------------------------------------------------------------ */

const ALL_PRODUCTS = Object.values(PRODUCTS_BY_SECTION).flat()

const CATEGORY_LABELS = {}
for (const section of Object.values(SECTIONS)) {
  for (const category of section.categories) {
    CATEGORY_LABELS[category.id] = category.label
  }
}

// "jumpers" and "jumper" are the same word to a shopper, so drop a trailing
// plural s. Short words and -ss words are left alone.
function stem(word) {
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) {
    return word.slice(0, -1)
  }
  return word
}

// Lowercase, strip apostrophes so "kid's" becomes "kids", and reduce every
// other punctuation mark to a space.
export function normalise(value) {
  return (value || '')
    .toLowerCase()
    .replace(/[\u2018\u2019']/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Everything a shopper might reasonably call this product.
function searchTextFor(product) {
  return normalise(
    [
      product.name,
      typeLabel(product.type),
      ...product.categories.map((c) => CATEGORY_LABELS[c] || c),
      ...product.recipients.map(recipientLabel),
      ...product.colours.map(colourLabel)
    ].join(' ')
  )
}

const INDEX = new WeakMap()

function indexFor(product) {
  let entry = INDEX.get(product)
  if (!entry) {
    const text = searchTextFor(product)
    entry = {
      text,
      words: new Set(text.split(' ').filter(Boolean).map(stem)),
      nameWords: new Set(normalise(product.name).split(' ').filter(Boolean).map(stem))
    }
    INDEX.set(product, entry)
  }
  return entry
}

// term -> its synonym ring, so one lookup expands a word both ways.
const SYNONYM_INDEX = new Map()
for (const group of SYNONYM_GROUPS) {
  for (const term of group.terms) {
    SYNONYM_INDEX.set(stem(normalise(term)), group)
  }
}

const SCOPE_SET = new Set(SCOPE_TERMS.map(stem))
const STOP_SET = new Set(STOP_WORDS)

// Correction targets: every word the catalogue understands, plus every
// synonym a human has already taught us. Built once on first search.
let VOCAB = null
let VOCAB_DISPLAY = null

function vocabulary() {
  if (VOCAB) return VOCAB
  VOCAB = new Set()
  VOCAB_DISPLAY = new Map()
  for (const product of ALL_PRODUCTS) {
    for (const word of indexFor(product).words) {
      VOCAB.add(word)
      if (!VOCAB_DISPLAY.has(word)) VOCAB_DISPLAY.set(word, word)
    }
  }
  for (const group of SYNONYM_GROUPS) {
    for (const term of group.terms) {
      const word = stem(normalise(term))
      VOCAB.add(word)
      VOCAB_DISPLAY.set(word, word)
    }
  }
  return VOCAB
}

function editDistance(a, b) {
  if (a === b) return 0
  const rows = []
  for (let i = 0; i <= a.length; i++) {
    rows.push([i])
  }
  for (let j = 1; j <= b.length; j++) rows[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      )
    }
  }
  return rows[a.length][b.length]
}

// One typo for short words, two for long ones. Curated spellings win.
function correctToken(token) {
  if (MISPLELLINGS[token]) return MISPLELLINGS[token]
  const word = stem(token)
  if (vocabulary().has(word)) return null
  const limit = token.length <= 5 ? 1 : 2
  let best = null
  for (const candidate of VOCAB) {
    if (Math.abs(candidate.length - word.length) > limit) continue
    // Cheap pre-filter so we are not running the full matrix 300 times.
    if (candidate[0] !== word[0] && candidate[1] !== word[1]) continue
    const distance = editDistance(word, candidate)
    if (distance <= limit && (!best || distance < best.distance)) {
      best = { distance, candidate }
    }
  }
  if (!best) return null
  return VOCAB_DISPLAY.get(best.candidate) || best.candidate
}

function expansionsFor(token) {
  const key = stem(token)
  const group = SYNONYM_INDEX.get(key)
  if (group) return [...group.terms, token]
  // A half-typed word should still reach its ring: "jers" is on its way to
  // "jersey", which is the same thing as a Shirt.
  if (key.length >= 3) {
    for (const [term, ring] of SYNONYM_INDEX) {
      if (term.startsWith(key)) return [...ring.terms, token]
    }
  }
  return [token]
}

function indexMatches(index, expansions) {
  for (const raw of expansions) {
    const expansion = normalise(raw)
    if (!expansion) continue
    // Multi-word synonyms ("bobble hat") are rare enough to test as phrases.
    if (expansion.includes(' ')) {
      if (index.text.includes(expansion)) return true
      continue
    }
    const word = stem(expansion)
    if (index.words.has(word)) return true
    // Prefix matching is what makes type-ahead feel live: "jump" finds
    // Jumper before the shopper finishes the word.
    if (word.length >= 3) {
      for (const candidate of index.words) {
        if (candidate.startsWith(word)) return true
      }
    }
  }
  return false
}

// How literally a product's own words carry the query. A word in the product
// name counts most, a word only in its category or colour counts a little, and
// a word reached through a synonym ring counts nothing, so "beanie" lists the
// beanies above the caps that share its category.
function wordScore(words, word) {
  if (words.has(word)) return 1
  if (word.length >= 4) {
    for (const candidate of words) {
      if (candidate.startsWith(word)) return 1
    }
  }
  return 0
}

function literalScore(index, tokens) {
  let score = 0
  for (const token of tokens) {
    const word = stem(token)
    if (wordScore(index.nameWords, word)) score += 3
    else if (wordScore(index.words, word)) score += 1
  }
  return score
}

function byRelevance(hits, tokens) {
  if (tokens.length === 0) return hits
  return [...hits].sort(
    (a, b) =>
      literalScore(indexFor(b), tokens) - literalScore(indexFor(a), tokens)
  )
}

function applyFilters(list, filters) {
  if (!filters) return list
  return list.filter((product) => {
    if (filters.recipients) {
      if (!filters.recipients.some((r) => product.recipients.includes(r))) return false
    }
    if (filters.categories) {
      if (!filters.categories.some((c) => product.categories.includes(c))) return false
    }
    if (filters.maxPrice != null && product.price > filters.maxPrice) return false
    return true
  })
}

const SORTED_INTENTS = [...INTENTS].sort(
  (a, b) => Math.max(...b.phrases.map((p) => p.length)) - Math.max(...a.phrases.map((p) => p.length))
)

export function searchCatalogue(rawQuery) {
  const query = (rawQuery || '').trim()
  const norm = normalise(query)
  const result = {
    query,
    norm,
    tokens: [],
    intents: [],
    intentHints: [],
    results: [],
    scoped: false,
    relaxed: false,
    didYouMean: null,
    empty: true
  }
  if (!norm) return result

  // 1. Pull typed phrases that mean a filter, not a product name.
  let working = norm
  const filters = []
  for (const intent of SORTED_INTENTS) {
    const found = intent.phrases
      .filter((phrase) => working.includes(phrase))
      .sort((a, b) => b.length - a.length)[0]
    if (found) {
      result.intents.push(intent)
      filters.push(intent.filters)
      working = working.replace(found, ' ').replace(/\s+/g, ' ').trim()
      continue
    }
    // Partially typed phrases become suggestions instead of filters, so
    // "gift for h" offers the route without guessing which one.
    const hint = intent.phrases.find((phrase) => phrase.startsWith(working) && working.length >= 7)
    if (hint) result.intentHints.push({ intent, phrase: hint })
  }

  const combined = Object.assign({}, ...filters)

  // 2. Tokenise what is left.
  const tokens = working
    .split(' ')
    .filter(Boolean)
    .filter((token) => !STOP_SET.has(token))

  result.tokens = tokens

  const meaningful = tokens.filter((token) => !SCOPE_SET.has(stem(token)))

  // 3. The club's own name means "show me the shop". Narrowing to a single
  //    book because the word only appears in one title is the failure.
  if (tokens.length > 0 && meaningful.length === 0) {
    result.scoped = true
    result.results = applyFilters(ALL_PRODUCTS, combined)
    result.empty = result.results.length === 0
    return result
  }

  if (meaningful.length === 0) {
    result.results = applyFilters(ALL_PRODUCTS, combined)
    result.empty = result.results.length === 0
    return result
  }

  const pool = applyFilters(ALL_PRODUCTS, combined)

  // 4. AND the words, matching the live shop's behaviour where that is right.
  const matchesAll = (product, list) =>
    list.every((token) => indexMatches(indexFor(product), expansionsFor(token)))

  let hits = pool.filter((product) => matchesAll(product, meaningful))
  let used = meaningful

  // 5. One typo should not be a dead end. Correct and retry.
  if (hits.length === 0) {
    const corrections = meaningful.map((token) => correctToken(token) || token)
    if (corrections.some((token, i) => token !== meaningful[i])) {
      const corrected = pool.filter((product) => matchesAll(product, corrections))
      if (corrected.length > 0) {
        hits = corrected
        used = corrections
        result.didYouMean = corrections.join(' ')
      }
    }
  }

  // 6. If every word matched nothing together, show what each word found on
  //    its own rather than an empty page. Not when we have a route to offer
  //    instead — "gift for h" should show the two gift routes, not a loose
  //    set of products that happened to match one word.
  if (hits.length === 0 && meaningful.length > 1 && result.intentHints.length === 0) {
    hits = pool.filter((product) =>
      meaningful.some((token) => indexMatches(indexFor(product), expansionsFor(token)))
    )
    if (hits.length > 0) result.relaxed = true
  }

  result.results = byRelevance(hits, used)
  result.empty = result.results.length === 0
  return result
}

// Ranked product names for the type-ahead list. The word the shopper actually
// typed beats a synonym it expands to, and inside that, a name that starts
// with the word beats one where the word appears mid-title.
export function rankSuggestions(analysis, limit = 5) {
  const clean = (tokens) =>
    tokens.filter((token) => token && !STOP_SET.has(token)).map(normalise).filter(Boolean)

  const typed = [
    ...(analysis.didYouMean ? analysis.didYouMean.split(' ') : []),
    ...(analysis.tokens || [])
  ]
  const primary = clean(typed)
  const known = new Set(primary)
  const secondary = clean(typed.flatMap((token) => expansionsFor(token))).filter(
    (term) => !known.has(term)
  )

  const scored = analysis.results.map((product) => {
    const name = normalise(product.name)
    let best = { score: 9, at: 999 }
    const consider = (terms, bonus) => {
      for (const term of terms) {
        const at = name.indexOf(term)
        if (at < 0) continue
        const score = bonus + (at === 0 ? 0 : name[at - 1] === ' ' ? 1 : 2)
        if (score < best.score || (score === best.score && at < best.at)) {
          best = { score, at }
        }
      }
    }
    consider(primary, 0)
    consider(secondary, 3)
    return { product, score: best.score, at: best.at }
  })

  return scored
    .sort(
      (a, b) =>
        a.score - b.score ||
        a.at - b.at ||
        a.product.name.length - b.product.name.length
    )
    .slice(0, limit)
    .map((entry) => entry.product)
}

export function suggestProducts(query, limit = 5) {
  return rankSuggestions(searchCatalogue(query), limit)
}

export const POPULAR_SEARCHES = [
  'gifts for her',
  'gifts for him',
  'stocking fillers',
  'christmas jumper',
  'beanie',
  'jersey',
  'albion'
]

export { INTENTS, SYNONYM_GROUPS, SCOPE_TERMS }
