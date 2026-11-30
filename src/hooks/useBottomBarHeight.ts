import { useEffect, useState } from 'react'

export function useBottomBarHeight() {
  const [bar, setBar] = useState<HTMLElement | null>(null)

  useEffect(() => {
    if (!bar) return
    const el = bar
    const root = document.documentElement

    function update() {
      const isFixed = getComputedStyle(el).position === 'fixed'
      root.style.setProperty(
        '--bottom-bar-height',
        isFixed ? `${el.offsetHeight}px` : '0px',
      )
    }

    update()
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update)
    observer?.observe(el)
    window.addEventListener('resize', update)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', update)
      root.style.removeProperty('--bottom-bar-height')
    }
  }, [bar])

  return setBar
}
