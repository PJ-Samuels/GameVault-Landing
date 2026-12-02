import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'

type Props = {
  as?: ElementType
  className?: string
  /** Where the element floats in from, matching Wix's "Float In" entrance (60px travel). */
  from?: 'up' | 'left' | 'right' | 'fade'
  style?: CSSProperties
  /** Extra wait before this element animates, in ms (for staggering a row). */
  delay?: number
  children: ReactNode
  'aria-label'?: string
}

/** Fraction of the element (or of the viewport, for tall elements) that must be on screen. */
const VISIBLE = 0.5

/**
 * Plays the Wix entrance animation once, when the element is properly on screen:
 * half of it is visible, or it fills half the viewport if it is taller than that.
 * Waiting for that (rather than the first pixel) means the slide-in happens where
 * you can see it, instead of finishing while the element is still at the screen edge.
 */
export default function Reveal({ as: Tag = 'div', className = '', from = 'up', style, delay, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScreen = (rect: DOMRect, visibleHeight: number) =>
      visibleHeight >= Math.min(rect.height * VISIBLE, window.innerHeight * VISIBLE)

    const rect = el.getBoundingClientRect()
    const visibleNow = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
    if (visibleNow > 0 && onScreen(rect, visibleNow)) {
      setShown(true)
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && onScreen(entry.boundingClientRect, entry.intersectionRect.height)) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal reveal-${from} ${shown ? 'is-shown' : ''} ${className}`} style={delay ? { ...style, animationDelay: `${delay}ms` } : style} {...rest}>
      {children}
    </Tag>
  )
}
