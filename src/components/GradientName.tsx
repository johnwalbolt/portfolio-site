'use client'

import { useEffect, useRef } from 'react'

type Props = {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

/**
 * The name, painted with a radial gradient whose centre follows the pointer.
 *
 * All the colour lives in the `.name-gradient` rule in globals.css; this
 * component only writes two custom properties, --grad-x and --grad-y, as the
 * pointer moves. Keeping it to custom properties means each move repaints the
 * gradient but never reflows the page.
 *
 * This is the only client component on the page. The rest stays server
 * rendered, so the name is in the HTML whether or not the script runs — with
 * no JavaScript it simply renders with the gradient at its resting position.
 */
export default function GradientName({ children, className, style }: Props) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Someone who asked for less motion still gets the gradient, it just
    // stops chasing the pointer and stays at the centre the CSS defaults to.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // The gradient is positioned against the element's own box, so pointer
    // coordinates have to be made relative to it. The rect is cached rather
    // than read per frame: measuring inside the animation callback would
    // force a layout flush on every pointer move.
    let rect = el.getBoundingClientRect()
    const remeasure = () => {
      rect = el.getBoundingClientRect()
    }

    let frame = 0
    let pending: { x: number; y: number } | null = null

    const apply = () => {
      frame = 0
      if (!pending) return
      el.style.setProperty('--grad-x', `${pending.x - rect.left}px`)
      el.style.setProperty('--grad-y', `${pending.y - rect.top}px`)
      pending = null
    }

    // pointermove covers mouse, pen and touch-drag alike. It can fire far
    // more often than the display refreshes, so moves are coalesced into one
    // write per frame.
    const onMove = (e: PointerEvent) => {
      pending = { x: e.clientX, y: e.clientY }
      if (!frame) frame = requestAnimationFrame(apply)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', remeasure)
    window.addEventListener('scroll', remeasure, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', remeasure)
      window.removeEventListener('scroll', remeasure)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <h1 ref={ref} className={className} style={style}>
      {children}
    </h1>
  )
}
