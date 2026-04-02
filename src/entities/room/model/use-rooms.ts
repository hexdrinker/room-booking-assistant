import { useQuery, UseQueryResult } from "@tanstack/react-query"
import { roomQueries } from "../api/room.api"
import type { Room } from "./room"

export function useRooms(): UseQueryResult<Room[], Error> {
  return useQuery(roomQueries.list())
}
