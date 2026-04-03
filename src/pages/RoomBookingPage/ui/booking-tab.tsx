import { DateField } from "@/components/date-field"
import { InputField } from "@/components/input-field"
import { SelectField } from "@/components/select-field"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/components/ui/use-toast"
import { reservationQueries } from "@/src/entities/reservation"
import { roomQueries } from "@/src/entities/room"
import { SuspenseQueries, SuspenseQuery } from "@suspensive/react-query"
import { format } from "date-fns"
import { Tv, Presentation, Video, Volume2 } from "lucide-react"
import { Suspense, useMemo, useState, useTransition } from "react"

import RoomReservationList from "./room-reservation-list"
import { RoomSelect } from "./room-select"
import { filterAvailableRooms } from "../model/filter-available-rooms"
import { TIME_SLOTS, getEndTimeOptions } from "../model/time-slots"
import { useBookingFilters } from "../model/use-booking-filters"
import { useCreateReservation } from "../model/use-create-reservation"

export function BookingTab() {
  const { filter: { date, startTime, endTime, attendees, floor, equipments }, updateFilters } = useBookingFilters()
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null)
  const { toast } = useToast()
  const createReservation = useCreateReservation(date)
  const [isPending, startTransition] = useTransition()

  const handleBook = () => {
    if (!selectedRoomId) {
      toast({ title: "회의실을 선택해주세요", variant: "destructive" })
      return
    }
    if (!startTime || !endTime) {
      toast({ title: "시작 시간과 종료 시간을 선택해주세요", variant: "destructive" })
      return
    }
    startTransition(async () => {
      await createReservation({ roomId: selectedRoomId, date: format(date, "yyyy-MM-dd"), start: startTime, end: endTime, attendees: attendees ? Number(attendees) : 1, equipments })
      setSelectedRoomId(null)
    })
  }

  const endTimeOptions = useMemo(() => getEndTimeOptions(startTime), [startTime])

  const endTimeError = endTime && startTime && endTime <= startTime
    ? "종료 시간은 시작 시간보다 늦어야 합니다"
    : ""
  const attendeesError = attendees && Number(attendees) < 1
    ? "참석 인원은 1명 이상이어야 합니다"
    : ""

  return (
    <div className="space-y-6">
      {/* 예약 현황 */}
      <Card>
        <CardHeader>
          <CardTitle>예약 현황</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <DateField
            label="날짜 선택"
            value={date}
            onSelect={(d) => { void updateFilters({ date: d ?? null }) }}
          />
          <RoomReservationList date={format(date, "yyyy-MM-dd")} />
        </CardContent>
      </Card>

      {/* 예약 조건 */}
      <Card>
        <CardHeader>
          <CardTitle>예약 조건</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <DateField
            label="날짜"
            value={date}
            onSelect={(d) => { void updateFilters({ date: d ?? null }) }}
          />
          <div className="space-y-1">
            <InputField
              label="참석 인원"
              placeholder="1"
              type="number"
              min={1}
              value={attendees}
              onChange={(e) => { void updateFilters({ attendees: e.target.value }) }}
            />
            {attendeesError && <p className="text-destructive text-xs">{attendeesError}</p>}
          </div>
          <SelectField
            label="시작 시간"
            options={TIME_SLOTS}
            value={startTime}
            onValueChange={(v) => { void updateFilters({ startTime: v, endTime: "" }) }}
          />
          <div className="space-y-1">
            <SelectField
              label="종료 시간"
              options={endTimeOptions}
              value={endTime}
              onValueChange={(v) => { void updateFilters({ endTime: v }) }}
            />
            {endTimeError && <p className="text-destructive text-xs">{endTimeError}</p>}
          </div>
          <Suspense fallback={<Skeleton className="h-10 w-full" />}>
            <SuspenseQuery {...roomQueries.list()}>
              {({ data: rooms }) => (
                <SelectField
                  label="선호 층 (선택)"
                  options={[
                    { label: "전체", value: "all" },
                    ...[...new Set(rooms.map((r) => r.floor))]
                      .sort()
                      .map((f) => ({ label: `${f}층`, value: String(f) })),
                  ]}
                  value={floor}
                  onValueChange={(v) => { void updateFilters({ floor: v }) }}
                />
              )}
            </SuspenseQuery>
          </Suspense>
          <div className="space-y-2">
            <Label>필요 장비</Label>
            <ToggleGroup
              type="multiple"
              variant="outline"
              spacing={2}
              size="sm"
              value={equipments}
              onValueChange={(v) => { void updateFilters({ equipments: v }) }}
            >
              <ToggleGroupItem value="tv">
                <Tv className="h-4 w-4" />
                TV
              </ToggleGroupItem>
              <ToggleGroupItem value="whiteboard">
                <Presentation className="h-4 w-4" />
                화이트보드
              </ToggleGroupItem>
              <ToggleGroupItem value="video">
                <Video className="h-4 w-4" />
                화상회의
              </ToggleGroupItem>
              <ToggleGroupItem value="speaker">
                <Volume2 className="h-4 w-4" />
                스피커
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>예약 가능한 회의실</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Suspense fallback={<div className="space-y-2"><Skeleton className="h-24 w-full" /><Skeleton className="h-24 w-full" /></div>}>
            <SuspenseQueries queries={[roomQueries.list(), reservationQueries.byDate(format(date, "yyyy-MM-dd"))]}>
              {([{ data: rooms }, { data: reservations }]) => {
                const availableRooms = filterAvailableRooms(rooms, reservations, { attendees, equipments, floor, startTime, endTime })
                return (
                  <div className="space-y-2">
                    {availableRooms.map((room) => (
                      <RoomSelect
                        key={room.id}
                        name={room.name}
                        floor={room.floor}
                        capacity={room.capacity}
                        equipments={room.equipments}
                        selected={room.id === selectedRoomId}
                        onSelect={() => setSelectedRoomId(room.id)}
                      />
                    ))}
                  </div>
                )
              }}
            </SuspenseQueries>
          </Suspense>
          <Button size="lg" className="w-full" onClick={handleBook} disabled={isPending}>
            예약하기
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
