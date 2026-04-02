import { DateField } from "@/components/date-field"
import { InputField } from "@/components/input-field"
import { SelectField } from "@/components/select-field"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { format } from "date-fns"
import { Tv, Presentation, Video, Volume2 } from "lucide-react"
import { parseAsIsoDate, useQueryState } from "nuqs"

import RoomReservationList from "./room-reservation-list"
import { RoomSelect } from "./room-select"

export function BookingTab() {
  const [date, setDate] = useQueryState("date", parseAsIsoDate.withDefault(new Date()))

  return (
    <div className="space-y-6">
      {/* 예약 현황 */}
      <Card>
        <CardHeader>
          <CardTitle>예약 현황</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <DateField label="날짜 선택" value={date} onSelect={(d) => { void setDate(d ?? null) }} />
          <RoomReservationList date={format(date, "yyyy-MM-dd")} />
        </CardContent>
      </Card>

      {/* 예약 조건 */}
      <Card>
        <CardHeader>
          <CardTitle>예약 조건</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <DateField label="날짜" value={date} onSelect={(d) => { void setDate(d ?? null) }} />
          <InputField label="참석 인원" placeholder="1" type="number" min={1} />
          <SelectField
            label="선호 층 (선택)"
            options={[
              { label: "전체", value: "all" },
              { label: "1층", value: "1" },
              { label: "2층", value: "2" },
              { label: "3층", value: "3" },
            ]}
          />
          <div className="space-y-2">
            <Label>필요 장비</Label>
            <ToggleGroup type="multiple" variant="outline" spacing={2} size="sm">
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
        <CardContent>
          <RoomSelect selected name="회의실 1" floor={1} capacity={4} equipments={["tv", "whiteboard"]} />
          <RoomSelect name="회의실 2" floor={1} capacity={4} equipments={["tv", "whiteboard"]} />
          <Button size="lg">예약하기</Button>
        </CardContent>
      </Card>
    </div>
  )
}
