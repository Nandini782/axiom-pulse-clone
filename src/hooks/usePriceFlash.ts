import { useEffect, useRef, useState } from 'react'

export function usePriceFlash(value: number) {
  const prev = useRef(value)
  const [flash, setFlash] = useState<'up' | 'down' | null>(null)

  useEffect(() => {
    if (value > prev.current) {
      setFlash('up')
    } else if (value < prev.current) {
      setFlash('down')
    }

    prev.current = value

    const timeout = setTimeout(() => setFlash(null), 300)
    return () => clearTimeout(timeout)
  }, [value])

  return flash
}
