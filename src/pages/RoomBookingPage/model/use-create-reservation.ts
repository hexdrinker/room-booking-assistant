import { useToast } from "@/components/ui/use-toast"
import { reservationMutations, reservationQueries } from "@/src/entities/reservation"
import type { CreateReservationBody } from "@/src/entities/reservation"
import { useQueryClient } from "@tanstack/react-query"
import { format } from "date-fns"

export function useCreateReservation(date: Date) {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const { mutationFn } = reservationMutations.create()

  return async (body: CreateReservationBody) => {
    try {
      await mutationFn(body)
      toast({ title: "예약이 완료되었습니다" })
      await queryClient.invalidateQueries({ queryKey: reservationQueries.byDate(format(date, "yyyy-MM-dd")).queryKey })
    } catch (error) {
      toast({ title: error instanceof Error ? error.message : "예약에 실패했습니다", variant: "destructive" })
    }
  }
}
