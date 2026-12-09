import { colourHex, colourLabel, money } from '../data.js'

// Static placeholder rating - the concept does not have review data behind it.
const RATING = 4.7
const RATING_COUNT = 128

function Stars({ rating }) {
  return (
    <span className="card__stars" aria-hidden="true">
      <span className="card__stars-base">★★★★★</span>
      <span
        className="card__stars-fill"
        style={{ width: `${(rating / 5) * 100}%` }}
      >
        ★★★★★
      </span>
    </span>
  )
}

function ProductCard({ product, onSelect }) {
  return (
    <article className="card">
      <button
        type="button"
        className="card__link"
        onClick={() => onSelect(product.id)}
      >
        <span className="card__img" aria-hidden="true" />
        <span className="card__body">
          <h2 className="card__name">{product.name}</h2>
          <span className="card__price">{money(product.price)}</span>
          <span className="card__meta">
            <span
              className="card__rating"
              aria-label={`Rated ${RATING} out of 5 from ${RATING_COUNT} reviews`}
            >
              <Stars rating={RATING} />
              <span className="card__rating-value">{RATING.toFixed(1)}</span>
              <span className="card__rating-count">({RATING_COUNT})</span>
            </span>
          </span>
        </span>
      </button>
      <ul className="card__swatches" aria-label="Available colours">
        {product.colours.map((c) => (
          <li
            key={c}
            className="card__swatch"
            style={{ background: colourHex(c) }}
            title={colourLabel(c)}
          />
        ))}
      </ul>
    </article>
  )
}

export default function ProductGrid({ products, onSelect = () => {} }) {
  if (products.length === 0) {
    return (
      <div className="empty">
        <h2>Nothing matches these filters</h2>
     
      </div>
    )
  }

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onSelect={onSelect} />
      ))}
    </div>
  )
}
