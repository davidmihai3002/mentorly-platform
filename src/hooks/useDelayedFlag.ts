import { useEffect, useState } from 'react'

export function useDelayedFlag(isActive: boolean, delayMs: number): boolean {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (!isActive) return
    const timer = window.setTimeout(() => setIsReady(true), delayMs)
    return () => {
      window.clearTimeout(timer)
      setIsReady(false)
    }
  }, [isActive, delayMs])

  return isActive && isReady
}
