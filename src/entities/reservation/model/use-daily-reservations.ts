import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { reservationQueries } from "../api/reservation.api"
import type { Reservation } from "./reservation"

export function useDailyReservations(date: string): UseQueryResult<Reservation[], Error> {
  return useQuery(reservationQueries.byDate(date))
}
