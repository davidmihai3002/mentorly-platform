import { useEffect, useState } from 'react'
import { LEGAL_SECTION_OBSERVER_MARGIN } from '../constants'
import { getFirstVisibleId } from '../utils'

export function useActiveSection(ids: readonly string[]): string | undefined {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const visibleIds = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleIds.add(entry.target.id)
          else visibleIds.delete(entry.target.id)
        })
        const firstVisible = getFirstVisibleId(ids, visibleIds)
        if (firstVisible) setActiveId(firstVisible)
      },
      { rootMargin: LEGAL_SECTION_OBSERVER_MARGIN },
    )
    ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [ids])

  return activeId
}
