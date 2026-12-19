import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'

export function FilterIcon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
    level: <><path d="M4 19h4v-5H4zM10 19h4V9h-4zM16 19h4V4h-4z" /></>,
    role: <><rect x="3" y="7" width="18" height="13" rx="3" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></>,
    chevron: <path d="m6 9 6 6 6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

// A keyboard accessible listbox. Search is useful for the longer job role list.
export default function FilterDropdown({ label, icon, value, placeholder, options, searchable = false, onSelect, align = 'start' }) {
  const id = useId()
  const root = useRef(null)
  const trigger = useRef(null)
  const search = useRef(null)
  const list = useRef(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [placement, setPlacement] = useState({ up: false, room: 280 })
  const selected = options.find(option => option.value === value)

  const groups = useMemo(() => {
    const result = new Map()
    const q = query.trim().toLowerCase()
    for (const option of options) {
      if (q && !(option.label + ' ' + (option.group || '')).toLowerCase().includes(q)) continue
      const group = option.group || ''
      if (!result.has(group)) result.set(group, [])
      result.get(group).push(option)
    }
    return Array.from(result, ([name, items]) => ({ name, items }))
  }, [options, query])
  const visible = groups.flatMap(group => group.items)

  const close = (restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) trigger.current?.focus()
  }
  const show = () => {
    setQuery('')
    const index = options.findIndex(option => option.value === value)
    setActive(Math.max(0, index))
    setOpen(true)
  }
  const choose = (option) => {
    if (!option) return
    close(true)
    onSelect(option.value)
  }

  useLayoutEffect(() => {
    if (open) (searchable ? search.current : list.current)?.focus({ preventScroll: true })
  }, [open, searchable])

  useLayoutEffect(() => {
    if (!open) return
    const measure = () => {
      const rect = root.current?.getBoundingClientRect()
      if (!rect) return
      const bottomNav = window.innerWidth <= 1040 ? 84 : 12
      const above = Math.max(0, rect.top - 72)
      const below = Math.max(0, window.innerHeight - rect.bottom - bottomNav - 8)
      const up = below < 280 && above > below
      const room = Math.max(64, Math.floor(up ? above : below))
      setPlacement(previous => previous.up === up && previous.room === room ? previous : { up, room })
    }
    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, true)
    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure, true)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const outside = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  useEffect(() => {
    if (!open || !visible[active] || !list.current) return
    const option = document.getElementById(id + '-option-' + active)
    if (!option) return
    const box = list.current.getBoundingClientRect()
    const item = option.getBoundingClientRect()
    if (item.top < box.top) list.current.scrollTop -= box.top - item.top
    else if (item.bottom > box.bottom) list.current.scrollTop += item.bottom - box.bottom
  }, [open, active, id, query])

  const onKeys = (event) => {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        show()
      }
      return
    }
    if (event.key === 'Escape') {
      event.preventDefault()
      close(true)
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (visible.length) setActive(i => (i + (event.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length)
    } else if (event.key === 'Enter' && (event.target === search.current || event.target === list.current)) {
      event.preventDefault()
      choose(visible[active])
    } else if (!searchable && (event.key === 'Home' || event.key === 'End')) {
      event.preventDefault()
      setActive(event.key === 'Home' ? 0 : Math.max(0, visible.length - 1))
    }
  }

  const optionId = index => id + '-option-' + index
  let index = 0
  return (
    <div className={'filter-dropdown align-' + align} ref={root} onKeyDown={onKeys}
      onBlur={event => { if (event.relatedTarget && !root.current?.contains(event.relatedTarget)) close() }}>
      <span className="filter-label" id={id + '-label'}>{label}</span>
      <button type="button" ref={trigger} className={'filter-trigger' + (open ? ' is-open' : '')}
        aria-label={label + ', ' + (selected?.label || placeholder)}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? id + '-list' : undefined}
        onClick={() => open ? close() : show()}>
        <span className="filter-icon"><FilterIcon name={icon} size={18} /></span>
        <span className="filter-value">{selected?.label || placeholder}</span>
        <span className="filter-chevron"><FilterIcon name="chevron" size={17} /></span>
      </button>
      {open && (
        <>
        <div className="filter-backdrop" aria-hidden="true" onPointerDown={() => close()} />
        <div className={'filter-popover' + (placement.up ? ' opens-up' : '') + (!searchable && placement.room < 255 ? ' compact' : '')}
          style={{ '--menu-room': placement.room + 'px' }}>
          <div className="filter-mobile-heading">
            <strong>{label}</strong>
            <button type="button" aria-label={'Close ' + label.toLowerCase() + ' menu'} onClick={() => close(true)}>
              <FilterIcon name="close" size={18} />
            </button>
          </div>
          {searchable && (
            <div className="filter-search">
              <FilterIcon name="search" size={18} />
              <input ref={search} type="search" role="combobox" aria-label={'Search ' + label.toLowerCase()}
                aria-expanded="true" aria-controls={id + '-list'}
                aria-activedescendant={visible[active] ? optionId(active) : undefined}
                placeholder="Search job roles" value={query}
                onChange={event => { setQuery(event.target.value); setActive(0) }} />
            </div>
          )}
          <div ref={list} id={id + '-list'} className="filter-options" role="listbox"
            aria-labelledby={id + '-label'} tabIndex={searchable ? undefined : -1}
            aria-activedescendant={!searchable && visible[active] ? optionId(active) : undefined}>
            {groups.map(group => (
              <div key={group.name} role={group.name ? 'group' : 'presentation'} aria-label={group.name || undefined}>
                {group.name && <div className="filter-group" aria-hidden="true">{group.name}</div>}
                {group.items.map(option => {
                  const at = index++
                  return (
                    <div key={option.value} id={optionId(at)} role="option" aria-selected={option.value === value}
                      className={'filter-option' + (active === at ? ' is-active' : '') + (option.value === value ? ' is-selected' : '')}
                      onMouseMove={() => setActive(at)} onMouseDown={event => event.preventDefault()}
                      onClick={() => choose(option)}>
                      <span><strong>{option.label}</strong>{option.description && <small>{option.description}</small>}</span>
                      {option.value === value && <FilterIcon name="check" size={18} />}
                    </div>
                  )
                })}
              </div>
            ))}
            {!visible.length && <p className="filter-no-results">No matching roles. Try another search.</p>}
          </div>
        </div>
        </>
      )}
    </div>
  )
}

