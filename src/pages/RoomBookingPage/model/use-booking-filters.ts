import { parseAsArrayOf, parseAsIsoDate, parseAsString, useQueryStates } from "nuqs"

export function useBookingFilters() {
  const [filter, updateFilters] = useQueryStates({
    date: parseAsIsoDate.withDefault(new Date()),
    startTime: parseAsString.withDefault(""),
    endTime: parseAsString.withDefault(""),
    attendees: parseAsString.withDefault(""),
    floor: parseAsString.withDefault("all"),
    equipments: parseAsArrayOf(parseAsString).withDefault([]),
  })
  return { filter, updateFilters }
}
