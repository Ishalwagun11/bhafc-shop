import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { money } from '../data.js'
import { POPULAR_SEARCHES, rankSuggestions, searchCatalogue } from '../search.js'

const MAX_SUGGESTIONS = 5

// The panel is built from the same analysis the results page uses, so what the
// list offers and what Enter delivers can never disagree.
function buildGroups(analysis) {
  const groups = []
  const typed = analysis.norm.length > 0

  if (!typed) {
    groups.push({
      id: 'popular',
      title: 'Popular right now',
      items: POPULAR_SEARCHES.map((label) => ({
        key: `popular:${label}`,
        kind: 'phrase',
        label,
        phrase: label
      }))
    })
    return groups
  }

  // A half-typed route ("gift for h") is offered, not guessed.
  if (analysis.intentHints.length > 0) {
    groups.push({
      id: 'routes',
      title: 'Jump to',
      items: analysis.intentHints.map(({ intent, phrase }) => ({
        key: `hint:${intent.id}`,
        kind: 'phrase',
        label: intent.label,
        phrase,
        meta: 'filter the shop'
      }))
    })
  }

  if (analysis.intents.length > 0) {
    groups.push({
      id: 'applied',
      title: 'Filter the shop',
      items: analysis.intents.map((intent) => ({
        key: `intent:${intent.id}`,
        kind: 'phrase',
        label: intent.label,
        phrase: analysis.query,
        meta: `${analysis.results.length} ${
          analysis.results.length === 1 ? 'product' : 'products'
        }`
      }))
    })
  }

  // Once a route is applied, the products are that route's list, not a search
  // ranking, so naming five of them is noise.
  const suggestions = analysis.intents.length
    ? []
    : rankSuggestions(analysis, MAX_SUGGESTIONS)

  if (suggestions.length > 0) {
    groups.push({
      id: 'products',
      title: 'Products',
      items: suggestions.map((product) => ({
        key: `product:${product.id}`,
        kind: 'product',
        label: product.name,
        meta: money(product.price),
        product
      }))
    })
  }

  if (analysis.results.length > 0) {
    groups.push({
      id: 'all',
      title: '',
      items: [
        {
          key: 'all',
          kind: 'submit',
          label: `See all ${analysis.results.length} results`,
          meta: analysis.didYouMean
            ? `searched \u201c${analysis.didYouMean}\u201d`
            : analysis.relaxed
              ? 'matches any word'
              : ''
        }
      ]
    })
  }

  return groups
}

export default function Search({ query, onSearch, onSelectProduct }) {
  const [text, setText] = useState(query || '')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const rootRef = useRef(null)
  const inputRef = useRef(null)
  const listId = useId()
  const inputId = useId()

  // A submitted search, a cleared search or a back-navigation all land here.
  useEffect(() => {
    setText(query || '')
  }, [query])

  const analysis = useMemo(() => searchCatalogue(text), [text])
  const groups = useMemo(() => buildGroups(analysis), [analysis])
  const options = useMemo(() => groups.flatMap((group) => group.items), [groups])
  const showPanel = open && options.length > 0

  useEffect(() => {
    if (!showPanel) return undefined
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false)
        setActive(-1)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [showPanel])

  const submit = (value) => {
    const next = (value || '').trim()
    setText(next)
    setOpen(false)
    setActive(-1)
    onSearch(next)
  }

  const choose = (item) => {
    if (!item) return
    if (item.kind === 'product') {
      setOpen(false)
      setActive(-1)
      onSelectProduct(item.product.id)
      inputRef.current?.blur()
      return
    }
    submit(item.kind === 'submit' ? text : item.phrase)
    inputRef.current?.blur()
  }

  const onChange = (event) => {
    setText(event.target.value)
    setActive(-1)
    setOpen(true)
  }

  const clear = () => {
    setText('')
    setActive(-1)
    setOpen(true)
    onSearch('')
    inputRef.current?.focus()
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!showPanel) {
        setOpen(true)
        return
      }
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((current) => {
        const next = current + step
        if (next < 0) return options.length - 1
        if (next >= options.length) return 0
        return next
      })
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      if (showPanel && active >= 0 && options[active]) choose(options[active])
      else submit(text)
      return
    }
    if (event.key === 'Escape') {
      if (showPanel) {
        event.preventDefault()
        setOpen(false)
        setActive(-1)
      } else {
        inputRef.current?.blur()
      }
      return
    }
    if (event.key === 'Tab') {
      setOpen(false)
      setActive(-1)
    }
  }

  let index = -1

  return (
    <div className="search" ref={rootRef}>
      <form
        className="search__form"
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          submit(text)
        }}
      >
        <label className="search__label" htmlFor={inputId}>
          Search the shop
        </label>
        <div className="search__field">
          <input
            id={inputId}
            ref={inputRef}
            className="search__input"
            type="text"
            role="combobox"
            aria-expanded={showPanel}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={
              showPanel && active >= 0 ? `${listId}-${active}` : undefined
            }
            autoComplete="off"
            spellCheck="false"
            placeholder={'Try "jersey", "beenie" or "gifts for her"'}
            value={text}
            onChange={onChange}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
          />
          {text && (
            <button
              type="button"
              className="search__clear"
              onClick={clear}
              aria-label="Clear search"
            >
              &times;
            </button>
          )}
        </div>
        {/* <button className="search__submit" type="submit">
          Search
        </button> */}
      </form>

      {showPanel && (
        <div className="search__panel">
          <div id={listId} role="listbox" aria-label="Search suggestions">
            {groups.map((group) => (
              <div
                className="search__group"
                key={group.id}
                role="group"
                aria-label={group.title || undefined}
              >
                {group.title && (
                  <p className="search__groupTitle" aria-hidden="true">
                    {group.title}
                  </p>
                )}
                <ul role="presentation">
                  {group.items.map((item) => {
                    index += 1
                    const id = `${listId}-${index}`
                    const isActive = index === active
                    return (
                      <li
                        key={item.key}
                        id={id}
                        role="option"
                        aria-selected={isActive}
                        className={`search__row${isActive ? ' is-active' : ''}`}
                        onClick={() => choose(item)}
                        onMouseEnter={() => setActive(index)}
                      >
                        <span className="search__rowName">{item.label}</span>
                        {item.meta && (
                          <span className="search__rowMeta">{item.meta}</span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
          <p className="search__foot">
            &uarr;&darr; to choose &middot; Enter to search &middot; Esc to close
          </p>
        </div>
      )}
    </div>
  )
}
