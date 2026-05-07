import { useEffect, useRef } from 'react'

export function useCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    let animId: number

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      if (cursorRef.current) {
        cursorRef.current.style.left = mx + 'px'
        cursorRef.current.style.top = my + 'px'
      }
    }

    const animate = () => {
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px'
        ringRef.current.style.top = ry + 'px'
      }
      animId = requestAnimationFrame(animate)
    }

    const onEnter = () => {
      if (!cursorRef.current || !ringRef.current) return
      cursorRef.current.style.width = '20px'
      cursorRef.current.style.height = '20px'
      ringRef.current.style.width = '56px'
      ringRef.current.style.height = '56px'
    }

    const onLeave = () => {
      if (!cursorRef.current || !ringRef.current) return
      cursorRef.current.style.width = '10px'
      cursorRef.current.style.height = '10px'
      ringRef.current.style.width = '36px'
      ringRef.current.style.height = '36px'
    }

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a,button,.interactive').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    animId = requestAnimationFrame(animate)
    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animId)
    }
  }, [])

  return { cursorRef, ringRef }
}
