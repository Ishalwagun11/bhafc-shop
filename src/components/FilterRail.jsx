import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { RECIPIENTS, SIZES, COLOURS, PRICES } from '../data.js'
import Toolbar from './Toolbar.jsx'

function Chevron({ dir }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={dir === 'right' ? { transform: 'rotate(180deg)' } : undefined}
    >
      <path
        d="M15 6l-6 6 6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Dropdown({ label, options, selected, onToggle, renderValue, single, allId }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState(null)
  const root = useRef(null)
  const triggerRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (root.current && root.current.contains(e.target)) return
      if (menuRef.current && menuRef.current.contains(e.target)) return
      setOpen(false)
    }
    const onEsc = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onEsc)
    }
  }, [open])

  const place = () => {
    const t = triggerRef.current
    if (!t) return
    const r = t.getBoundingClientRect()
    const menuH = menuRef.current ? menuRef.current.offsetHeight : 0
    const gap = 6
    const left = Math.min(r.left, window.innerWidth - 200)
    // Prefer opening below the trigger; flip above when it would overflow
    // the viewport and there is more room above.
    let top = r.bottom + gap
    if (menuH && top + menuH > window.innerHeight && r.top - gap - menuH > 0) {
      top = r.top - gap - menuH
    }
    setPos((p) => (p && p.top === top && p.left === left ? p : { top, left }))
  }

  // Position the menu against the viewport (not the scrolling track) so it
  // is never clipped, and close it if the page or rail scrolls underneath.
  useEffect(() => {
    if (!open) {
      setPos(null)
      return
    }
    place()
    const onResize = () => place()
    const onScroll = (e) => {
      if (menuRef.current && menuRef.current.contains(e.target)) return
      setOpen(false)
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onScroll, true)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll, true)
    }
  }, [open])

  // Re-measure once the menu has rendered so flipping up uses its real height.
  useLayoutEffect(() => {
    if (open && pos) place()
  }, [open, pos])

  const isActive = (o) => {
    if (single) return selected === o.id
    if (allId && o.id === allId) return selected.length === 0
    return selected.includes(o.id)
  }
  const count = single ? 0 : selected.length
  const valueLabel = single
    ? (options.find((o) => o.id === selected)?.label || label)
    : label
  const labelText = single ? valueLabel : count > 0 ? `${label} (${count})` : label

  const handlePick = (o) => {
    onToggle(o.id)
    if (single) setOpen(false)
  }

  const menu = open && pos ? (
    <div
      ref={menuRef}
      className="dropdown__menu"
      role="listbox"
      aria-multiselectable={single ? 'false' : 'true'}
      aria-label={label}
      style={{ position: 'fixed', top: pos.top, left: pos.left }}
    >
      {options.map((o) => {
        const active = isActive(o)
        return (
          <button
            key={o.id}
            type="button"
            role="option"
            aria-selected={active}
            className={`dropdown__option${active ? ' is-on' : ''}`}
            onClick={() => handlePick(o)}
          >
            <span
              className={`dropdown__check${active ? ' is-on' : ''}`}
              aria-hidden="true"
            />
            {renderValue ? renderValue(o) : o.label}
          </button>
        )
      })}
    </div>
  ) : null

  return (
    <div className="dropdown" ref={root}>
      <button
        ref={triggerRef}
        type="button"
        className={`dropdown__trigger${open ? ' is-open' : ''}${single && selected !== 'all' ? ' has-value' : ''}${!single && count > 0 ? ' has-value' : ''}`}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((o) => !o)}
      >
        {labelText}
        <span className="dropdown__caret" aria-hidden="true" />
      </button>
      {menu && createPortal(menu, document.body)}
    </div>
  )
}

export default function FilterRail({
  hasCategoryTypeBar = false,
  recipients,
  categories,
  categoryOptions,
  sizes,
  colours,
  prices,
  onToggleRecipient,
  onToggleCategory,
  onToggleSize,
  onToggleColour,
  onTogglePrice,
  sort,
  onSortChange,
  hasFilters,
  onClearAll
}) {
  const track = useRef(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(false)

  const updateArrows = () => {
    const el = track.current
    if (!el) return
    setCanLeft(el.scrollLeft > 1)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }

  useEffect(() => {
    updateArrows()
    const el = track.current
    if (!el) return
    el.addEventListener('scroll', updateArrows, { passive: true })
    window.addEventListener('resize', updateArrows)
    return () => {
      el.removeEventListener('scroll', updateArrows)
      window.removeEventListener('resize', updateArrows)
    }
  }, [])

  const scroll = (dir) => {
    track.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  return (
    <div className="filterrail">
      <button
        type="button"
        className="filterrail__arrow"
        aria-label="Scroll filters left"
        onClick={() => scroll(-1)}
        disabled={!canLeft}
      >
        <Chevron dir="left" />
      </button>

      <div className="filterrail__track" ref={track}>
        <Dropdown
          label="Recipient"
          options={RECIPIENTS}
          selected={recipients}
          onToggle={onToggleRecipient}
          allId="all"
        />
        {!hasCategoryTypeBar && (
          <Dropdown
            label="Category"
            options={categoryOptions}
            selected={categories}
            onToggle={onToggleCategory}
          />
        )}

        <span className="filterrail__divider" aria-hidden="true" />

        <Dropdown
          label="Size"
          options={SIZES}
          selected={sizes}
          onToggle={onToggleSize}
        />
        <Dropdown
          label="Colour"
          options={COLOURS}
          selected={colours}
          onToggle={onToggleColour}
          renderValue={(c) => (
            <>
              <span
                className="dropdown__swatch"
                style={{ background: c.hex }}
                aria-hidden="true"
              />
              {c.label}
            </>
          )}
        />
        <Dropdown
          label="Price"
          options={PRICES}
          selected={prices}
          onToggle={onTogglePrice}
        />
        {hasFilters && (
          <button
            type="button"
            className="filterrail__clear"
            onClick={onClearAll}
          >
            Clear all
          </button>
        )}
      </div>

      <button
        type="button"
        className="filterrail__arrow"
        aria-label="Scroll filters right"
        onClick={() => scroll(1)}
        disabled={!canRight}
      >
        <Chevron dir="right" />
      </button>

      <Toolbar sort={sort} onSortChange={onSortChange} />
    </div>
  )
}
