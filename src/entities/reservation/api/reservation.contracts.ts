import type { Equipment } from "@/src/entities/room/model/room"

export type ReservationResponse = {
  id: string
  roomId: string
  date: string
  start: string
  end: string
  attendees: number
  equipments: Equipment[]
  userId?: string
}
