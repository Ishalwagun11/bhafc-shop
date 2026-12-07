import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import CategoryNav from './components/CategoryNav.jsx'
import FilterRail from './components/FilterRail.jsx'
import TypeBar from './components/TypeBar.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import ProductPage from './components/ProductPage.jsx'
import SearchResults from './components/SearchResults.jsx'
import Footer from './components/Footer.jsx'
import { PRICES, RECIPIENTS, SECTIONS, PRODUCTS_BY_SECTION } from './data.js'
import { searchCatalogue } from './search.js'

function sectionForProduct(productId) {
  return Object.keys(PRODUCTS_BY_SECTION).find((key) =>
    PRODUCTS_BY_SECTION[key].some((p) => p.id === productId)
  )
}

function readInitial() {
  const params = new URLSearchParams(window.location.search)
  const list = (key) => (params.get(key) || '').split(',').filter(Boolean)
  const sectionParam = params.get('section')
  const productParam = params.get('product')
  const productSection = productParam ? sectionForProduct(productParam) : null
  const section = SECTIONS[sectionParam]
    ? sectionParam
    : productSection || 'christmas'
  return {
    section,
    productId: productSection ? productParam : null,
    recipients: list('for'),
    categories: list('collection'),
    sort: params.get('sort') || 'featured',
    sizes: list('size'),
    colours: list('colour'),
    prices: list('price'),
    query: params.get('q') || ''
  }
}

function filterProducts(section, recipients, categories, sizes, colours, prices) {
  const pool = PRODUCTS_BY_SECTION[section] || []
  return pool.filter((p) => {
    const matchCategory =
      categories.length === 0 || categories.some((c) => p.categories.includes(c))
    const matchRecipient =
      recipients.length === 0 ||
      recipients.some((r) => r === 'all' || p.recipients.includes(r))
    const matchSize =
      sizes.length === 0 || sizes.some((s) => p.sizes.includes(s))
    const matchColour =
      colours.length === 0 || colours.some((c) => p.colours.includes(c))
    const matchPrice =
      prices.length === 0 ||
      PRICES.some((band) => prices.includes(band.id) && band.test(p))
    return (
      matchCategory && matchRecipient && matchSize && matchColour && matchPrice
    )
  })
}

function sortProducts(list, sort) {
  const copy = [...list]
  if (sort === 'price-asc') copy.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') copy.sort((a, b) => b.price - a.price)
  return copy
}

export default function App() {
  const [initial] = useState(readInitial)
  const [section, setSection] = useState(initial.section)
  const [recipients, setRecipients] = useState(initial.recipients)
  const [categories, setCategories] = useState(initial.categories)
  const [sort, setSort] = useState(initial.sort)
  const [sizes, setSizes] = useState(initial.sizes)
  const [colours, setColours] = useState(initial.colours)
  const [prices, setPrices] = useState(initial.prices)
  const [productId, setProductId] = useState(initial.productId)
  const [query, setQuery] = useState(initial.query)

  const toggleRecipient = (id) => {
    if (id === 'all') {
      setRecipients([])
      return
    }
    setRecipients((r) =>
      r.includes(id) ? r.filter((x) => x !== id) : [...r, id]
    )
  }
  const toggleCategory = (id) =>
    setCategories((c) =>
      c.includes(id) ? c.filter((x) => x !== id) : [...c, id]
    )
  const toggleSize = (id) =>
    setSizes((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const toggleColour = (id) =>
    setColours((c) =>
      c.includes(id) ? c.filter((x) => x !== id) : [...c, id]
    )
  const togglePrice = (id) =>
    setPrices((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const changeSection = (id) => {
    if (id === section || !SECTIONS[id]) return
    setSection(id)
    setProductId(null)
    setRecipients([])
    setCategories([])
    setSizes([])
    setColours([])
    setPrices([])
    setSort('featured')
    setQuery('')
  }

  const clearAll = () => {
    setRecipients([])
    setCategories([])
    setSizes([])
    setColours([])
    setPrices([])
  }

  const openProduct = (id) => {
    const owner = sectionForProduct(id)
    if (!owner) return
    if (owner !== section) {
      setSection(owner)
      setRecipients([])
      setCategories([])
      setSizes([])
      setColours([])
      setPrices([])
      setSort('featured')
    }
    setProductId(id)
  }

  const closeProduct = () => setProductId(null)

  const product = productId
    ? (PRODUCTS_BY_SECTION[section] || []).find((p) => p.id === productId)
    : null

  const results = sortProducts(
    filterProducts(section, recipients, categories, sizes, colours, prices),
    sort
  )
  const recipientLabel = recipients
    .map((id) => RECIPIENTS.find((r) => r.id === id)?.label)
    .filter(Boolean)
    .join(', ')

  // Search is its own view: the queried shop is not the browsed section.
  const search = useMemo(
    () => (query.trim() ? searchCatalogue(query) : null),
    [query]
  )

  // Reflect the choice in the URL so a filtered view can be shared/refreshed.
  useEffect(() => {
    const params = new URLSearchParams()
    if (section !== 'christmas') params.set('section', section)
    if (productId) params.set('product', productId)
    if (recipients.length) params.set('for', recipients.join(','))
    if (categories.length) params.set('collection', categories.join(','))
    if (sort !== 'featured') params.set('sort', sort)
    if (sizes.length) params.set('size', sizes.join(','))
    if (colours.length) params.set('colour', colours.join(','))
    if (prices.length) params.set('price', prices.join(','))
    if (query.trim()) params.set('q', query.trim())
    const qs = params.toString()
    const url = window.location.pathname + (qs ? `?${qs}` : '')
    try {
      window.history.replaceState(null, '', url)
    } catch {
      /* file:// or restricted history — the prototype still works */
    }
  }, [section, productId, recipients, categories, sort, sizes, colours, prices, query])

  // Opening a product should start at the top of that page.
  useEffect(() => {
    if (productId) window.scrollTo({ top: 0, behavior: 'auto' })
  }, [productId])

  useEffect(() => {
    if (query) window.scrollTo({ top: 0, behavior: 'auto' })
  }, [query])

  return (
    <>
      <Header
        query={query}
        onSearch={setQuery}
        onSelectProduct={openProduct}
      />
      <CategoryNav section={section} onSectionChange={changeSection} />
      {product ? (
        <ProductPage
          key={product.id}
          product={product}
          section={section}
          onBack={closeProduct}
          onSelectProduct={openProduct}
        />
      ) : search ? (
        <SearchResults
          analysis={search}
          onSelectProduct={openProduct}
          onRetry={setQuery}
        />
      ) : (
        <main className="wrap">
          <h1 className="heading">{SECTIONS[section].title}</h1>
          {section === 'christmas' && (
            <TypeBar
              categories={SECTIONS.christmas.categories}
              selected={categories}
              onToggle={toggleCategory}
            />
          )}
          <FilterRail
            hasCategoryTypeBar={section === 'christmas'}
            recipients={recipients}
            categories={categories}
            categoryOptions={SECTIONS[section].categories}
            sizes={sizes}
            colours={colours}
            prices={prices}
            onToggleRecipient={toggleRecipient}
            onToggleCategory={toggleCategory}
            onToggleSize={toggleSize}
            onToggleColour={toggleColour}
            onTogglePrice={togglePrice}
            sort={sort}
            onSortChange={setSort}
            hasFilters={
              recipients.length > 0 ||
              categories.length > 0 ||
              sizes.length > 0 ||
              colours.length > 0 ||
              prices.length > 0
            }
            onClearAll={clearAll}
          />
          <p className="count" role="status" aria-live="polite">
            <b>{results.length}</b>{' '}
            {results.length === 1 ? 'item' : 'items'} in{' '}
            {SECTIONS[section].title}
            {recipientLabel ? ` - showing ${recipientLabel}` : ''}
          </p>
          <div id="results" tabIndex={-1}>
            <ProductGrid products={results} onSelect={openProduct} />
          </div>
        </main>
      )}
      <Footer />
    </>
  )
}
