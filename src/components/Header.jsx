import Search from './Search.jsx'

export default function Header({ query, onSearch, onSelectProduct }) {
  return (
    <header className="topbar">
      <div className="wrap topbar__inner">
        <div className="brand">
          <a
            className="crest"
            href="https://shop.brightonandhovealbion.com/"
            aria-label="Brighton & Hove Albion shop home"
          >
            <img
              src="https://shop.brightonandhovealbion.com/siteimg/headers/responsive-24.png"
              alt="Brighton & Hove Albion Crest"
            />
          </a>
          <span className="brand__text">
            Christmas Essentials <span className="tag">concept</span>
          </span>
        </div>
        <Search
          query={query}
          onSearch={onSearch}
          onSelectProduct={onSelectProduct}
        />
      </div>

      <div className="tactical">
        <div className="wrap tactical__inner">
          <a href="https://shop.brightonandhovealbion.com/page/delivery-info">
            Free UK Standard over &pound;100
          </a>
          <span aria-hidden="true">&middot;</span>
          <a href="https://shop.brightonandhovealbion.com/page/christmas-order-dates">
            Christmas Delivery Information
          </a>
        </div>
      </div>
    </header>
  )
}
