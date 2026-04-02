import { queryOptions } from "@tanstack/react-query"
import { http } from "@/src/shared/api/http"
import type { ReservationResponse } from "./reservation.contracts"
import type { Reservation } from "../model/reservation"

const mapToReservation = (response: ReservationResponse): Reservation => response

export const reservationQueries = {
  all: () => ["reservations"] as const,
  byDate: (date: string) =>
    queryOptions({
      queryKey: [...reservationQueries.all(), "byDate", date],
      queryFn: () =>
        http
          .get("reservations", { searchParams: { date } })
          .json<ReservationResponse[]>()
          .then((list) => list.map(mapToReservation)),
    }),
}
