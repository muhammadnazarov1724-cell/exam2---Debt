import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useUserStore } from "../store/useUserStore"
import { addDebt, addPayment, deleteDebt, editDebt, getDebtById, getDebtsWithBalance, getPayments } from "../api/debts"

export function useDebts() {
  const userId = useUserStore((state) => state.user?.id)

  return useQuery({
    queryKey: ['debts', userId],
    queryFn: getDebtsWithBalance,
    enabled: Boolean(userId),
  })
}


export function useDebtById(id: string) {
  const userId = useUserStore((state) => state.user?.id)

  return useQuery({
    queryKey: ['debts', userId, id],
    queryFn: () => getDebtById(id),
    enabled: Boolean(id && userId),
  })
}


export function useAddDebt() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addDebt,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['debts'],
      })
    },
  })
}


export function useEditDebt() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: editDebt,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['debts'],
      })
    },
  })
}


export function useDeleteDebt() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteDebt,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['debts'],
      })
    },
  })
}


export function usePayments(id: string) {
  const userId = useUserStore((state) => state.user?.id)

  return useQuery({
    queryKey: ['payments', userId, id],
    queryFn: () => getPayments(id),
    enabled: Boolean(id && userId),
  })
}


export function useAddPayment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addPayment,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['debts'],
        }),

        queryClient.invalidateQueries({
          queryKey: ['payments'],
        }),
      ])
    },
  })
}