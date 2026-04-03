import { useToast } from "@/components/ui/use-toast"
import { reservationMutations, reservationQueries } from "@/src/entities/reservation"
import { useQueryClient } from "@tanstack/react-query"

export function useCancelReservation() {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const { mutationFn } = reservationMutations.cancel()

  return async (id: string) => {
    try {
      await mutationFn(id)
      toast({ title: "예약이 취소되었습니다" })
      await queryClient.invalidateQueries({ queryKey: reservationQueries.all() })
    } catch (error) {
      toast({ title: error instanceof Error ? error.message : "취소에 실패했습니다", variant: "destructive" })
    }
  }
}
