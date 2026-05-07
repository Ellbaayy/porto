import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top = e.clientY + 'px'
      }
      if (ringRef.current) {
        ringRef.current.style.left = e.clientX + 'px'
        ringRef.current.style.top = e.clientY + 'px'
      }
    }

    const onHoverIn = () => {
      if (ringRef.current) ringRef.current.style.transform = 'translate(-50%, -50%) scale(1.5)'
      if (dotRef.current) dotRef.current.style.opacity = '0.3'
    }

    const onHoverOut = () => {
      if (ringRef.current) ringRef.current.style.transform = 'translate(-50%, -50%) scale(1)'
      if (dotRef.current) dotRef.current.style.opacity = '1'
    }

    document.addEventListener('mousemove', onMove)

    const interactive = document.querySelectorAll('a, button, .btn, input, textarea')
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', onHoverIn)
      el.addEventListener('mouseleave', onHoverOut)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', onHoverIn)
        el.removeEventListener('mouseleave', onHoverOut)
      })
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="hidden md:block fixed pointer-events-none z-[10000] w-2 h-2 bg-accent-pink rounded-full shadow-[0_0_12px_#ff2d95]"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      <div
        ref={ringRef}
        className="hidden md:block fixed pointer-events-none z-[10000] w-[30px] h-[30px] border-2 border-accent-pink rounded-full opacity-50 shadow-[0_0_20px_#ff2d95]"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
    </>
  )
}
