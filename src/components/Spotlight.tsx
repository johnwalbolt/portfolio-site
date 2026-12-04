'use client'

import { useEffect, useRef } from 'react'

type Props = {
  children: React.ReactNode
  className?: string
}

/**
 * Paints every `[data-spotlight]` element inside it with a radial gradient
 * whose centre follows the pointer.
 *
 * The colours live in the `[data-spotlight]` rules in globals.css; this
 * component only writes --grad-x and --grad-y, so a pointer move repaints
 * the gradients but never reflows the page.
 *
 * Each target carries its own gradient rather than sharing one, because a
 * single background clipped across the whole block would force every element
 * to share one resting colour and flatten the hierarchy between the name and
 * the body copy. To stop that reading as a separate highlight repeated inside
 * each paragraph, every target's centre is offset by its own rect, which puts
 * all of them on the same absolute point: one light source crossing the page.
 *
 * This is the page's only client component. Its children are passed in from
 * the server component that renders them, so the text is in the HTML whether
 * or not the script runs.
 */
export default function Spotlight({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-spotlight]'))
    if (targets.length === 0) return

    // Rects are cached and refreshed on resize/scroll. Measuring inside the
    // animation callback would force a layout flush on every pointer move.
    let rects = targets.map((t) => t.getBoundingClientRect())
    const measure = () => {
      rects = targets.map((t) => t.getBoundingClientRect())
    }

    const place = (x: number, y: number) => {
      for (let i = 0; i < targets.length; i++) {
        const r = rects[i]
        targets[i].style.setProperty('--grad-x', `${x - r.left}px`)
        targets[i].style.setProperty('--grad-y', `${y - r.top}px`)
      }
    }

    // The resting position is the centre of the whole block, not of each
    // element, so the page looks right before the pointer has ever moved.
    const rest = () => {
      const r = root.getBoundingClientRect()
      place(r.left + r.width / 2, r.top + r.height / 2)
    }

    rest()

    // Someone who asked for less motion keeps the gradient and the unified
    // resting pool; it just stops chasing the pointer.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let pending: { x: number; y: number } | null = null

    const apply = () => {
      frame = 0
      if (!pending) return
      place(pending.x, pending.y)
      pending = null
    }

    // pointermove covers mouse, pen and touch-drag alike, and can fire far
    // more often than the display refreshes, so moves are coalesced into one
    // write per frame.
    const onMove = (e: PointerEvent) => {
      pending = { x: e.clientX, y: e.clientY }
      if (!frame) frame = requestAnimationFrame(apply)
    }

    const onResize = () => {
      measure()
      rest()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', measure, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', measure)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
