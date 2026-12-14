let savedRatings: ReadonlyMap<string, string> = new Map()

export function getQuickRating(sessionKey: string): string | undefined {
  return savedRatings.get(sessionKey)
}

export function saveQuickRating(sessionKey: string, rating: string): void {
  savedRatings = new Map([...savedRatings, [sessionKey, rating]])
}
