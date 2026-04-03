import { queryOptions } from "@tanstack/react-query"
import { http } from "@/src/shared/api/http"
import type { RoomResponse } from "./room.contracts"
import type { Room } from "../model/room"

const mapToRoom = (response: RoomResponse): Room => response

export const roomQueries = {
  all: () => ["rooms"] as const,
  list: () =>
    queryOptions({
      queryKey: [...roomQueries.all(), "list"],
      queryFn: () =>
        http
          .get("rooms")
          .json<RoomResponse[]>()
          .then((rooms) => rooms.map(mapToRoom)),
    }),
}
