import { useEffect, useRef, useState } from 'react'
import {
  SIZE_GUIDES,
  SIZE_GUIDE_INTRO,
  SIZE_GUIDE_LIST,
  SIZE_GUIDE_PRINT_NOTE,
  guideSizeId
} from '../data.js'

// The club's own size guide, surfaced on every clothing page rather than only
// inside the kit categories. The table matching the product opens first and
// the full set stays one dropdown away.
export default function SizeGuide({ defaultGuide, stockedSizes, selectedSize, onClose }) {
  const [guideId, setGuideId] = useState(defaultGuide.id)
  const closeRef = useRef(null)
  const guide = SIZE_GUIDES[guideId] ?? defaultGuide
  const stocked = new Set(stockedSizes)
  const [firstColumn, ...measurements] = guide.columns

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="pdp__guide"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="pdp__guide-panel">
        <div className="pdp__guide-head">
          <div>
            <h2 id="size-guide-heading">Size guide</h2>
            <p className="pdp__guide-sub">Official Brighton &amp; Hove Albion measurements</p>
          </div>
          <button
            type="button"
            className="pdp__guide-close"
            onClick={onClose}
            aria-label="Close size guide"
            ref={closeRef}
          >
            &times;
          </button>
        </div>

        <div className="pdp__guide-pick">
          <label htmlFor="size-guide-select">Chart</label>
          <select
            id="size-guide-select"
            value={guideId}
            onChange={(e) => setGuideId(e.target.value)}
          >
            {SIZE_GUIDE_LIST.map((option) => (
              <option key={option.id} value={option.id}>
                {option.title}
              </option>
            ))}
          </select>
          {guide.note && <span className="pdp__guide-note">{guide.note}</span>}
        </div>

        <div className="pdp__guide-scroll">
          <table className="pdp__guide-table">
            <thead>
              <tr>
                <th scope="col">{firstColumn}</th>
                {measurements.map((label) => (
                  <th scope="col" key={label}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guide.rows.map((row) => {
                const [label, ...cells] = row
                const id = guideSizeId(label)
                const isStocked = stocked.has(id)
                const isChosen = selectedSize === id
                const classes = [
                  isChosen ? 'is-selected' : '',
                  isStocked ? 'is-stocked' : ''
                ]
                  .filter(Boolean)
                  .join(' ')
                return (
                  <tr key={label} className={classes}>
                    <th scope="row">
                      {label}
                      {isChosen && <span className="pdp__guide-tag">Your size</span>}
                    </th>
                    {cells.map((value, i) => (
                      <td key={`${label}-${measurements[i]}`}>{value}</td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <p className="pdp__guide-foot">{SIZE_GUIDE_INTRO}</p>
        <p className="pdp__guide-foot">{SIZE_GUIDE_PRINT_NOTE}</p>
      </div>
    </div>
  )
}
