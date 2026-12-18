import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useUserStore } from "../store/useUserStore"
import { addFolder, deleteFolder, editFolder, getFolderById, getFolders } from "../api/folders"

export function useFolders() {
  const userId = useUserStore((state) => state.user?.id)

  return useQuery({
    queryKey: ['folders', userId],
    queryFn: getFolders,
    enabled: Boolean(userId),
  })
}

export function useFolderById(id: string) {
  const userId = useUserStore((state) => state.user?.id)

  return useQuery({
    queryKey: ['folders', userId, id],
    queryFn: () => getFolderById(id),
    enabled: Boolean(id && userId),
  })
}

export function useAddFolder() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: addFolder,

        onSuccess: () => {
            return queryClient.invalidateQueries({queryKey: ['folders']})
        }
    })
}

export function useEditFolder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: editFolder,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['folders'],
      })
    },
  })
}

export function useDeleteFolder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteFolder,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['folders'],
      })
    },
  })
}