import { useEffect, useRef } from 'react'
import {
  SIZE_GUIDES,
  SIZE_GUIDE_INTRO,
  SIZE_GUIDE_LIST,
  SIZE_GUIDE_PRINT_NOTE,
  guideSizeId
} from '../data.js'

// The club's own size guide, surfaced on every clothing page rather than only
// inside the kit categories. Every chart is laid out one after another like a
// printed guide — the chart that matches the product is simply moved to the
// top so the shopper sees the relevant measurements first.
export default function SizeGuide({ defaultGuide, stockedSizes, selectedSize, onClose }) {
  const closeRef = useRef(null)
  const guide = SIZE_GUIDES[defaultGuide.id] ?? defaultGuide
  const stocked = new Set(stockedSizes)
  const charts = [guide, ...SIZE_GUIDE_LIST.filter((entry) => entry.id !== guide.id)]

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

        <div className="pdp__guide-scroll">
          {charts.map((chart) => {
            const [firstColumn, ...measurements] = chart.columns
            const isPrimary = chart.id === guide.id
            return (
              <section className="pdp__guide-section" key={chart.id}>
                <h3 className="pdp__guide-title">{chart.title}</h3>
                {chart.note && <p className="pdp__guide-note">{chart.note}</p>}
                <table className={`pdp__guide-table${isPrimary ? '' : ' is-secondary'}`}>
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
                    {chart.rows.map((row) => {
                      const [label, ...cells] = row
                      const id = guideSizeId(label)
                      const isStocked = isPrimary && stocked.has(id)
                      const isChosen = isPrimary && selectedSize === id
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
              </section>
            )
          })}
        </div>

        <p className="pdp__guide-foot">{SIZE_GUIDE_INTRO}</p>
        <p className="pdp__guide-foot">{SIZE_GUIDE_PRINT_NOTE}</p>
      </div>
    </div>
  )
}
