import { useState, useEffect } from 'react'

const TITLES = ['AI Engineer', 'Network Architect', 'IoT Innovator', 'Tech Enthusiast']

export function useTypeEffect() {
  const [text, setText] = useState('')
  const [titleIndex, setTitleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = TITLES[titleIndex]
    let timer: ReturnType<typeof setTimeout>

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(current.substring(0, text.length - 1))
        if (text.length === 1) {
          setIsDeleting(false)
          setTitleIndex((prev) => (prev + 1) % TITLES.length)
        }
      }, 50)
    } else {
      timer = setTimeout(() => {
        setText(current.substring(0, text.length + 1))
        if (text.length === current.length) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      }, 100)
    }

    return () => clearTimeout(timer)
  }, [text, titleIndex, isDeleting])

  return text
}
