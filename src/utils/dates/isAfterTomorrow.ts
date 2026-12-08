const DAY_MS = 86_400_000

export const isAfterTomorrow = (iso: string, now: number): boolean => {
  const day = Date.parse(`${iso.slice(0, 10)}T00:00:00Z`)
  return day > now + DAY_MS
}
