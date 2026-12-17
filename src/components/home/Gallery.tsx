'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

type Props = {
  // One per card, in order: the shell takes the colours of the card in front.
  slugs: string[]
  labelledBy: string
  labels: { previous: string; next: string }
  // The section heading, set beside the buttons.
  header: ReactNode
  children: ReactNode
}

// A row of project cards that scrolls sideways and snaps to each card. Touch
// and trackpads scroll it directly, Tab scrolls the focused card into view,
// and the two buttons step one card at a time for everyone else.
export function Gallery({ slugs, labelledBy, labels, header, children }: Props) {
  const list = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })

  const cards = () => Array.from(list.current?.children ?? []) as HTMLElement[]
  const startOf = (scroller: HTMLElement) => parseFloat(getComputedStyle(scroller).scrollPaddingLeft) || 0

  const measure = useCallback(() => {
    const scroller = list.current
    if (!scroller) return
    const start = startOf(scroller)
    const atEnd = scroller.scrollLeft >= scroller.scrollWidth - scroller.clientWidth - 2
    const distances = cards().map((card) => Math.abs(card.offsetLeft - start - scroller.scrollLeft))
    setActive(atEnd ? distances.length - 1 : distances.indexOf(Math.min(...distances)))
    setEdges({ start: scroller.scrollLeft <= 2, end: atEnd })
  }, [])

  useEffect(() => {
    const scroller = list.current
    if (!scroller) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    measure()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [measure])

  function step(direction: -1 | 1) {
    if (direction === -1 ? edges.start : edges.end) return
    const scroller = list.current
    const card = cards()[Math.max(0, Math.min(slugs.length - 1, active + direction))]
    if (!scroller || !card) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scroller.scrollTo({ left: card.offsetLeft - startOf(scroller), behavior: reduce ? 'auto' : 'smooth' })
  }

  const button =
    'grid size-12 place-items-center rounded-full border border-nacre/20 text-nacre transition-colors hover:border-iris/70 hover:text-iris aria-disabled:cursor-default aria-disabled:border-nacre/8 aria-disabled:text-mist/40'

  return (
    <div>
      <div className="mb-10 px-5 md:mb-14 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-8">
          {header}
          {/* Buttons stay focusable at the ends (aria-disabled, not disabled) so focus never drops to the page. */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-disabled={edges.start}
              aria-label={labels.previous}
              aria-controls={`${labelledBy}-list`}
              className={button}
            >
              <Arrow className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-disabled={edges.end}
              aria-label={labels.next}
              aria-controls={`${labelledBy}-list`}
              className={button}
            >
              <Arrow />
            </button>
          </div>
        </div>
      </div>
      <ul
        ref={list}
        id={`${labelledBy}-list`}
        aria-labelledby={labelledBy}
        data-shell={slugs[active]}
        className="gallery relative flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:gap-10"
      >
        {children}
      </ul>
    </div>
  )
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={`size-5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
