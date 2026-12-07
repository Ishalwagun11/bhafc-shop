import {
  colourHex,
  colourLabel,
  money,
  recipientLabel,
  typeLabel
} from '../data.js'

function ProductCard({ product, onSelect }) {
  const who = product.recipients.map(recipientLabel).join(' \u00b7 ')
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
            {who} &middot; {typeLabel(product.type)}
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
