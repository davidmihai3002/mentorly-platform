export function getFirstVisibleId(
  orderedIds: readonly string[],
  visibleIds: ReadonlySet<string>,
): string | undefined {
  return orderedIds.find((id) => visibleIds.has(id))
}
