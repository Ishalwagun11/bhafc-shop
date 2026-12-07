export default function TypeBar({ categories, selected, onToggle }) {
  return (
    <div className="typebar" role="group" aria-label="Category">
      {categories.map((c) => {
        const active = selected.includes(c.id)
        return (
          <button
            key={c.id}
            type="button"
            className={`typebar__btn${active ? ' is-on' : ''}`}
            aria-pressed={active}
            onClick={() => onToggle(c.id)}
          >
            {c.label}
          </button>
        )
      })}
    </div>
  )
}
