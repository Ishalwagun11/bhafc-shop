import { NAV, SECTIONS } from '../data.js'

export default function CategoryNav({ section, onSectionChange }) {
  return (
    <nav className="catnav" aria-label="Shop categories">
      <ul className="catnav__list">
        {NAV.map((item) => {
          const isLocal = Boolean(SECTIONS[item.id])
          if (isLocal) {
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className="catnav__link"
                  aria-current={item.id === section ? 'page' : undefined}
                  onClick={() => onSectionChange(item.id)}
                >
                  {item.label}
                </button>
              </li>
            )
          }
          return (
            <li key={item.id}>
              <a className="catnav__link" href={item.href}>
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
