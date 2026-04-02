import type { Equipment } from "../model/room"

export type RoomResponse = {
  id: string
  name: string
  floor: number
  capacity: number
  equipments: Equipment[]
}
