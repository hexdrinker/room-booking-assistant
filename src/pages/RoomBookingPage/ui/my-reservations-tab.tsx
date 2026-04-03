import { reservationQueries } from "@/src/entities/reservation"
import { roomQueries } from "@/src/entities/room"
import { SuspenseQueries } from "@suspensive/react-query"
import { Calendar } from "lucide-react"
import { Suspense, useTransition } from "react"

import { ReservationCard } from "./reservation-card"
import { useCancelReservation } from "../model/use-cancel-reservation"

export function MyReservationsTab() {
  const cancelReservation = useCancelReservation()
  const [, startTransition] = useTransition()

  return (
    <Suspense fallback={<div className="text-muted-foreground py-20 text-center">불러오는 중...</div>}>
      <SuspenseQueries queries={[reservationQueries.my(), roomQueries.list()]}>
        {([{ data: reservations }, { data: rooms }]) => {
          if (reservations.length === 0) {
            return (
              <div className="text-muted-foreground py-20 text-center">
                <Calendar className="mx-auto mb-4 h-12 w-12 opacity-50" />
                <p>예약 내역이 없습니다.</p>
              </div>
            )
          }

          return (
            <div className="space-y-4">
              {reservations.map((reservation) => {
                const room = rooms.find((r) => r.id === reservation.roomId)
                return (
                  <ReservationCard
                    key={reservation.id}
                    name={room?.name ?? reservation.roomId}
                    date={reservation.date}
                    startTime={reservation.start}
                    endTime={reservation.end}
                    capacity={reservation.attendees}
                    equipments={reservation.equipments}
                    onCancel={() => {
                      startTransition(async () => {
                        await cancelReservation(reservation.id)
                      })
                    }}
                  />
                )
              })}
            </div>
          )
        }}
      </SuspenseQueries>
    </Suspense>
  )
}
