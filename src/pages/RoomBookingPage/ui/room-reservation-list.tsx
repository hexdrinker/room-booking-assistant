import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { SubCard, SubCardContent, SubCardHeader } from "@/components/ui/sub-card"
import { reservationQueries } from "@/src/entities/reservation"
import { roomQueries } from "@/src/entities/room"
import { SuspenseQueries } from "@suspensive/react-query"
import { Suspense } from "react"

interface RoomReservationListProps {
  date: string
}

const RoomReservationList = ({ date }: RoomReservationListProps) => {
  return (
    <Suspense
      fallback={
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
      }
    >
      <SuspenseQueries queries={[roomQueries.list(), reservationQueries.byDate(date)]}>
        {([{ data: rooms }, { data: reservations }]) => (
          <div className="space-y-2">
            {rooms.map((room) => {
              const roomReservations = reservations.filter((r) => r.roomId === room.id)
              return (
                <SubCard key={room.id}>
                  <SubCardHeader>{room.name}</SubCardHeader>
                  <SubCardContent>
                    {roomReservations.length === 0 ? (
                      <p className="text-muted-foreground text-sm">예약 없음</p>
                    ) : (
                      roomReservations.map((reservation) => (
                        <Badge key={reservation.id} variant="outline">
                          {reservation.start} - {reservation.end}
                        </Badge>
                      ))
                    )}
                  </SubCardContent>
                </SubCard>
              )
            })}
          </div>
        )}
      </SuspenseQueries>
    </Suspense>
  )
}

export default RoomReservationList
