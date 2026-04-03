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
  my: () =>
    queryOptions({
      queryKey: [...reservationQueries.all(), "my"],
      queryFn: () =>
        http
          .get("my-reservations")
          .json<ReservationResponse[]>()
          .then((list) => list.map(mapToReservation)),
    }),
}

export type CreateReservationBody = {
  roomId: string
  date: string
  start: string
  end: string
  attendees: number
  equipments: string[]
}

export const reservationMutations = {
  create: () => ({
    mutationFn: (body: CreateReservationBody) =>
      http.post("reservations", { json: body }).json<{ ok: boolean; message?: string }>(),
  }),
  cancel: () => ({
    mutationFn: (id: string) =>
      http.delete(`reservations/${id}`).json<{ ok: boolean; message?: string }>(),
  }),
}
