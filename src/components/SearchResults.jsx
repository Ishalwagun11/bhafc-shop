import { POPULAR_SEARCHES } from '../search.js'
import ProductGrid from './ProductGrid.jsx'

function Offer({ label, phrase, onRetry }) {
  return (
    <button type="button" className="offer" onClick={() => onRetry(phrase)}>
      {label}
    </button>
  )
}

export default function SearchResults({ analysis, onSelectProduct, onRetry }) {
  const { query, results, intents, intentHints, didYouMean, relaxed, scoped } =
    analysis
  const count = results.length

  return (
    <main className="wrap">
      <h1 className="heading">Search</h1>

      {count > 0 && (
        <p className="searchSummary" role="status" aria-live="polite">
          <b>{count}</b> {count === 1 ? 'product' : 'products'} for{' '}
          <strong>&ldquo;{query}&rdquo;</strong>
        </p>
      )}

      {intents.length > 0 && (
        <p className="searchNote">
          The shop was filtered to{' '}
          <b>{intents.map((intent) => intent.label.toLowerCase()).join(' + ')}</b>
          .
        </p>
      )}

      {scoped && (
        <p className="searchNote">
          The club&rsquo;s name is not in most product titles, so this shows the
          whole shop rather than the one book that mentions it.
        </p>
      )}

      {didYouMean && (
        <p className="searchNote">
          No product is spelled that way. We searched{' '}
          <b>&ldquo;{didYouMean}&rdquo;</b> instead.
        </p>
      )}

      {relaxed && !didYouMean && (
        <p className="searchNote">
          No product matches every word, so these match at least one of them.
        </p>
      )}

      {count > 0 ? (
        <div id="results" tabIndex={-1}>
          <ProductGrid products={results} onSelect={onSelectProduct} />
        </div>
      ) : (
        <div className="empty" role="status" aria-live="polite">
          <h2>Nothing in the shop matches &ldquo;{query}&rdquo;</h2>
          {intentHints.length > 0 ? (
            <>
              <p>We think you were heading somewhere. Pick a route:</p>
              <div className="offers">
                {intentHints.map(({ intent, phrase }) => (
                  <Offer
                    key={intent.id}
                    label={intent.label}
                    phrase={phrase}
                    onRetry={onRetry}
                  />
                ))}
              </div>
            </>
          ) : (
            <>
              <p>No dead ends. Start from something we know we sell:</p>
              <div className="offers">
                {POPULAR_SEARCHES.slice(0, 5).map((term) => (
                  <Offer key={term} label={term} phrase={term} onRetry={onRetry} />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </main>
  )
}
