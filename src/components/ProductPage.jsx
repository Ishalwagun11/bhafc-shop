import { useEffect, useRef, useState } from 'react'
import SizeGuide from './SizeGuide.jsx'
import {
  ADULT_SIZE_RUN,
  categoryLabels,
  colourHex,
  colourLabel,
  describeProduct,
  galleryImages,
  money,
  moneyExact,
  modelNote,
  recipientLabel,
  relatedProducts,
  sectionLabel,
  sizeGuideFor,
  sizeLabel
} from '../data.js'

const PAYMENTS = ['Amex', 'Visa', 'Mastercard', 'PayPal', 'Apple Pay', 'Google Pay']

function sizeRow(product) {
  if (product.sizes.includes('one-size')) {
    return [{ id: 'one-size', label: 'One Size', available: true }]
  }
  const stocked = new Set(product.sizes)
  return ADULT_SIZE_RUN.map((id) => ({
    id,
    label: sizeLabel(id),
    available: stocked.has(id)
  }))
}

export default function ProductPage({ product, section, onBack, onSelectProduct }) {
  const sizes = sizeRow(product)
  const copy = describeProduct(product)
  const gallery = galleryImages(product)
  const model = modelNote(product)
  const guide = sizeGuideFor(product)
  const related = relatedProducts(product, section)
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('description')
  const [status, setStatus] = useState('')
  const [guideOpen, setGuideOpen] = useState(false)
  const [activeImg, setActiveImg] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const [zoom, setZoom] = useState(1)
  const trackRef = useRef(null)
  const viewerTrackRef = useRef(null)
  const guideLinkRef = useRef(null)

  const closeGuide = () => {
    setGuideOpen(false)
    guideLinkRef.current?.focus()
  }

  const scrollGalleryTo = (index) => {
    const viewerTrack = viewerTrackRef.current
    if (!viewerTrack) return
    const target = Math.max(0, Math.min(gallery.length - 1, index))
    viewerTrack.scrollTo({ left: target * viewerTrack.clientWidth, behavior: 'smooth' })
  }

  const handleGalleryScroll = () => {
    const viewerTrack = viewerTrackRef.current
    if (!viewerTrack) return
    const index = Math.round(viewerTrack.scrollLeft / viewerTrack.clientWidth)
    setActiveImg((current) => (current === index ? current : index))
  }

  const openLightbox = () => {
    setZoom(1)
    setLightbox(true)
  }

  const closeLightbox = () => setLightbox(false)

  const stepImage = (dir) => {
    setZoom(1)
    const next = (activeImg + dir + gallery.length) % gallery.length
    setActiveImg(next)
    scrollGalleryTo(next)
  }

  const zoomBy = (delta) => {
    setZoom((z) => Math.min(3, Math.max(1, Math.round((z + delta) * 10) / 10)))
  }

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') stepImage(1)
      if (e.key === 'ArrowLeft') stepImage(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, activeImg])

  const addToBag = () => {
    if (!size) {
      setStatus('Please choose a size.')
      return
    }
    setStatus(`Added to bag`)
  }

  const scrollRelated = (direction) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  const crumbs = [
    { label: 'Home', onClick: onBack },
    { label: sectionLabel(section), onClick: onBack },
    ...categoryLabels(product).slice(0, 1).map((label) => ({ label }))
  ]

  return (
    <main className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          {crumbs.map((crumb, i) => (
            <li key={`${crumb.label}-${i}`}>
              {crumb.onClick ? (
                <button type="button" onClick={crumb.onClick}>
                  {crumb.label}
                </button>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
            </li>
          ))}
          <li>
            <span aria-current="page">{product.name}</span>
          </li>
        </ol>
      </nav>

      <div className="pdp">
        <div className="pdp__media">
          <div className="pdp__viewer">
            <div
              className="pdp__viewer-track"
              ref={viewerTrackRef}
              onScroll={handleGalleryScroll}
              role="region"
              aria-roledescription="carousel"
              aria-label="Product images"
            >
              {gallery.map((tile, i) => (
                <button
                  type="button"
                  className="pdp__viewer-img"
                  key={tile.id}
                  onClick={() => {
                    setActiveImg(i)
                    openLightbox()
                  }}
                  aria-label={`${tile.label} — view gallery`}
                >
                  <span className="pdp__viewer-inner">
                    {tile.src ? (
                      <img src={tile.src} alt={tile.label} />
                    ) : (
                      <span
                        className="pdp__ph"
                        style={{ background: tile.background }}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="pdp__viewer-nav pdp__viewer-prev"
              onClick={() => scrollGalleryTo(activeImg - 1)}
              aria-label="Previous product image"
              disabled={activeImg === 0}
            >
              &#8249;
            </button>
            <button
              type="button"
              className="pdp__viewer-nav pdp__viewer-next"
              onClick={() => scrollGalleryTo(activeImg + 1)}
              aria-label="Next product image"
              disabled={activeImg === gallery.length - 1}
            >
              &#8250;
            </button>
            <button type="button" className="pdp__view-gallery" onClick={openLightbox}>
              View gallery
            </button>
          </div>

          <ul className="pdp__thumbs" aria-label="Product images">
            {gallery.map((tile, i) => (
              <li key={tile.id}>
                <button
                  type="button"
                  className={`pdp__thumb${i === activeImg ? ' is-active' : ''}`}
                  aria-label={tile.label}
                  aria-pressed={i === activeImg}
                  onClick={() => {
                    setZoom(1)
                    scrollGalleryTo(i)
                  }}
                >
                  {tile.src ? (
                    <img src={tile.src} alt="" />
                  ) : (
                    <span
                      className="pdp__ph"
                      style={{ background: tile.background }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="pdp__info">
          <h1 className="pdp__name">{product.name}</h1>
          <p className="pdp__price">{moneyExact(product.price)}</p>

          <div className="pdp__field">
            <div className="pdp__field-head">
              <span className="pdp__label" id="pdp-size-label">
                Size
              </span>
              {guide && (
                <button
                  type="button"
                  ref={guideLinkRef}
                  className="pdp__guide-link"
                  onClick={() => setGuideOpen(true)}
                  aria-haspopup="dialog"
                >
                  Size guide
                </button>
              )}
            </div>
            <div className="pdp__sizes" role="group" aria-labelledby="pdp-size-label">
              {sizes.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="pdp__size"
                  aria-pressed={size === option.id}
                  disabled={!option.available}
                  title={option.available ? undefined : 'Out of stock'}
                  onClick={() => {
                    setSize(option.id)
                    setStatus('')
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {model && (
              <p className="pdp__model">
                Model wears size {model.size} and is {model.height} / {model.heightCm}cm tall.
              </p>
            )}
          </div>

          <div className="pdp__field">
            <span className="pdp__label">Quantity</span>
            <div className="pdp__qty">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                &minus;
              </button>
              <input
                type="number"
                min="1"
                value={qty}
                aria-label="Quantity"
                onChange={(e) => {
                  const next = Number(e.target.value)
                  setQty(Number.isFinite(next) && next > 0 ? Math.floor(next) : 1)
                }}
              />
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <div className="pdp__actions">
            <button type="button" className="pdp__add" onClick={addToBag}>
              Add to Bag
            </button>
            <button type="button" className="pdp__wish" aria-label="Add to wishlist">
              &#9825;
            </button>
          </div>

          <p className="pdp__status" role="status" aria-live="polite">
            {status}
          </p>

          {/* <ul className="pdp__pay" aria-label="Payment methods accepted">
            {PAYMENTS.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul> */}

          <div className="pdp__tabs">
            <div role="tablist" aria-label="Product information" className="pdp__tablist">
              <button
                type="button"
                role="tab"
                id="tab-description"
                aria-selected={tab === 'description'}
                aria-controls="panel-description"
                className="pdp__tab"
                onClick={() => setTab('description')}
              >
                Description
              </button>
              {/* <button
                type="button"
                role="tab"
                id="tab-returns"
                aria-selected={tab === 'returns'}
                aria-controls="panel-returns"
                className="pdp__tab"
                onClick={() => setTab('returns')}
              >
                Returns
              </button> */}
            </div>

          
              <div
                role="tabpanel"
                id="panel-description"
                aria-labelledby="tab-description"
                className="pdp__panel"
              >
                <p>{copy.description}</p>
                <ul className="pdp__specs">
                  <li>
                    <b>Colour:</b> {copy.colour}
                  </li>
                  <li>
                    <b>Size:</b> {copy.sizeRange}
                  </li>
                  {copy.fit && <li>{copy.fit}</li>}
                  <li>
                    <b>Product code:</b> {copy.code}
                  </li>
                </ul>
              </div>
           
          </div>

          <ul className="pdp__swatches" aria-label="Available colours">
            {product.colours.map((c) => (
              <li key={c}>
                <span
                  className="card__swatch"
                  style={{ background: colourHex(c) }}
                  aria-hidden="true"
                />
                {colourLabel(c)}
              </li>
            ))}
            {/* <li className="pdp__type">
              For{' '}
              {product.recipients
                .map((r) => recipientLabel(r).toLowerCase())
                .join(' & ')}
            </li> */}
          </ul>
        </div>
      </div>

      {lightbox && (
        <div className="pdp__lightbox" role="dialog" aria-modal="true" aria-label="Product gallery">
          <button type="button" className="pdp__lb-close" onClick={closeLightbox} aria-label="Close gallery">
            &times;
          </button>
          <button type="button" className="pdp__lb-nav pdp__lb-prev" onClick={() => stepImage(-1)} aria-label="Previous image">
            &#8249;
          </button>
          <div className="pdp__lb-stage">
            <div className="pdp__lb-img" key={activeImg} style={{ transform: `scale(${zoom})` }}>
              {gallery[activeImg].src ? (
                <img src={gallery[activeImg].src} alt={gallery[activeImg].label} />
              ) : (
                <span
                  className="pdp__ph"
                  style={{ background: gallery[activeImg].background }}
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
          <button type="button" className="pdp__lb-nav pdp__lb-next" onClick={() => stepImage(1)} aria-label="Next image">
            &#8250;
          </button>
          <div className="pdp__lb-bar">
            <span className="pdp__lb-counter">
              {activeImg + 1} / {gallery.length}
            </span>
            <span className="pdp__lb-label">{gallery[activeImg].label}</span>
            <div className="pdp__lb-zoom">
              <button type="button" onClick={() => zoomBy(-0.5)} aria-label="Zoom out">
                &minus;
              </button>
              <button type="button" onClick={() => zoomBy(0.5)} aria-label="Zoom in">
                +
              </button>
            </div>
          </div>
        </div>
      )}

      {guideOpen && guide && (
        <SizeGuide
          defaultGuide={guide}
          stockedSizes={product.sizes}
          selectedSize={size}
          onClose={closeGuide}
        />
      )}

      {related.length > 0 && (
        <section className="also" aria-labelledby="also-heading">
          <div className="also__head">
            <h2 id="also-heading">You may also like</h2>
            <div className="also__arrows">
              <button type="button" onClick={() => scrollRelated(-1)} aria-label="Previous">
                &#8249;
              </button>
              <button type="button" onClick={() => scrollRelated(1)} aria-label="Next">
                &#8250;
              </button>
            </div>
          </div>
          <ul className="also__track" ref={trackRef}>
            {related.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="also__card"
                  onClick={() => onSelectProduct(item.id)}
                >
                  <span className="also__img" aria-hidden="true" />
                  <span className="also__name">{item.name}</span>
                  <span className="also__price">{money(item.price)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
