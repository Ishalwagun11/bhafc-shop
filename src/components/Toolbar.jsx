export default function Toolbar({ sort, onSortChange }) {
  return (
    <div className="toolbar">
      <label className="sort">
        <span>Sort By</span>
        <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </label>
    </div>
  )
}
