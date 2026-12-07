export function textLength(value: unknown): number {
  return typeof value === 'string' ? value.length : 0
}
