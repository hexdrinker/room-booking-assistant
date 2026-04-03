import type { Reservation } from "@/src/entities/reservation";
import type { Equipment, Room } from "@/src/entities/room";

interface FilterConditions {
  attendees: string;
  equipments: string[];
  floor: string;
  startTime: string;
  endTime: string;
}

export function filterAvailableRooms(
  rooms: Room[],
  reservations: Reservation[],
  { attendees, equipments, floor, startTime, endTime }: FilterConditions,
): Room[] {
  return rooms.filter((room) => {
    if (attendees && room.capacity < Number(attendees)) return false;
    if (equipments.length > 0 && !equipments.every((e) => room.equipments.includes(e as Equipment))) return false;
    if (floor !== "all" && room.floor !== Number(floor)) return false;
    if (startTime && endTime) {
      const hasConflict = reservations
        .filter((r) => r.roomId === room.id)
        .some((r) => r.start < endTime && startTime < r.end);
      if (hasConflict) return false;
    }
    return true;
  });
}
