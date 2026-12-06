import { useEffect, useState } from 'react'
import { LEGAL_SECTION_OBSERVER_MARGIN } from '../constants'

export function useActiveSection(ids: readonly string[]): string | undefined {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: LEGAL_SECTION_OBSERVER_MARGIN },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [ids])

  return activeId
}
