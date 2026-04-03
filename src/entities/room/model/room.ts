export type Equipment = "tv" | "whiteboard" | "video" | "speaker"

export type Room = {
  id: string
  name: string
  floor: number
  capacity: number
  equipments: Equipment[]
}

export const EQUIPMENT_LABELS: Record<Equipment, string> = {
  tv: "TV",
  whiteboard: "화이트보드",
  video: "화상회의",
  speaker: "스피커",
}
