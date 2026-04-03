export const TIME_SLOTS = Array.from({ length: (20 - 9) * 2 + 1 }, (_, i) => {
  const totalMinutes = 9 * 60 + i * 30
  const h = String(Math.floor(totalMinutes / 60)).padStart(2, "0")
  const m = String(totalMinutes % 60).padStart(2, "0")
  return { label: `${h}:${m}`, value: `${h}:${m}` }
})

export function getEndTimeOptions(startTime: string) {
  return startTime ? TIME_SLOTS.filter((t) => t.value > startTime) : TIME_SLOTS
}
