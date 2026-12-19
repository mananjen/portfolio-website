// Throwaway comparison on real pages: ?header=links or ?header=menu before the hash.
import { useEffect, useRef, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { headerPrototype as copy } from "../content/headerPrototype"
import { site } from "../content/site"
import { TextLink } from "./link"
import styles from "./HeaderPolishPrototype.module.css"

export default function HeaderPolishPrototype({ showLinks }: { showLinks: boolean }) {
  const { pathname, key } = useLocation()
  const [openOn, setOpenOn] = useState<string | null>(null)
  const [overHero, setOverHero] = useState(pathname === "/")
  const trigger = useRef<HTMLButtonElement>(null)
  const bar = useRef<HTMLElement>(null)
  const open = openOn === key

  useEffect(() => { setOpenOn(null) }, [key])

  useEffect(() => {
    const header = bar.current!
    const hero = pathname === "/" ? document.querySelector("main > section") : null
    const update = () => {
      const height = header.offsetHeight
      if (trigger.current?.getClientRects().length === 0) setOpenOn(null)
      setOverHero(!!hero && hero.getBoundingClientRect().bottom > height)
      document.documentElement.style.scrollPaddingTop = `${height + 12}px`
    }
    update()
    const resize = new ResizeObserver(update)
    resize.observe(header)
    window.addEventListener("scroll", update, { passive: true })
    return () => {
      resize.disconnect()
      window.removeEventListener("scroll", update)
      document.documentElement.style.removeProperty("scroll-padding-top")
    }
  }, [pathname])

  useEffect(() => {
    if (!open) return
    if (bar.current && getComputedStyle(bar.current).position !== "sticky") {
      trigger.current?.scrollIntoView({ block: "nearest" })
    }
    const dismiss = (event: PointerEvent) => {
      if (!bar.current?.contains(event.target as Node)) setOpenOn(null)
    }
    document.addEventListener("pointerdown", dismiss)
    return () => document.removeEventListener("pointerdown", dismiss)
  }, [open])

  const destinations = site.nav.map(({ label, path }) => (
    <NavLink key={path} to={path} end={path === "/"} onClick={() => {
      if (open && pathname === path) trigger.current?.focus()
      setOpenOn(null)
    }}>{label}</NavLink>
  ))
  const utilities = (
    <div className={styles.utilities}>
      {copy.resume.href && <TextLink tone="plain" href={copy.resume.href} download aria-label={copy.resume.label}>{copy.resume.text}</TextLink>}
      <TextLink tone="plain" href={copy.contact.href}>{copy.contact.label}</TextLink>
    </div>
  )

  return <>
    <header ref={bar} className={styles.sticky} data-cobalt={overHero}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenOn(null) }}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpenOn(null)
          trigger.current?.focus()
        }
      }}>
      <div className={`container ${styles.frame}`}>
        <div className={styles.bar}>
          <Link className={styles.wordmark} to="/">{site.name}<span aria-hidden="true">.</span></Link>
          <nav className={styles.desktop} aria-label={site.navigationLabel}>
            <div className={styles.destinations}>{destinations}</div>
            {utilities}
          </nav>
          <button ref={trigger} className={styles.trigger} type="button" aria-expanded={open}
            aria-controls="header-polish-menu" onClick={() => setOpenOn(open ? null : key)}>
            {copy.menu}<span className={styles.caret} aria-hidden="true" />
          </button>
          <nav className={styles.panel} id="header-polish-menu" aria-label={site.navigationLabel} hidden={!open}>
            <div className={styles.panelLinks}>{destinations}</div>
            {utilities}
          </nav>
        </div>
      </div>
    </header>
    {showLinks && <div className={styles.row} data-home={pathname === "/"}>
      <div className={`container ${styles.frame}`}>
        <nav className={styles.rowLinks} aria-label={site.navigationLabel}>{destinations}</nav>
      </div>
    </div>}
  </>
}
