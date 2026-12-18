import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useUserStore } from "../store/useUserStore"
import { addContact, deleteContact, editContact, getContactById, getContacts } from "../api/contacts"

export function useContacts() {
  const userId = useUserStore((state) => state.user?.id)

  return useQuery({
    queryKey: ['contacts', userId],
    queryFn: getContacts,
    enabled: Boolean(userId),
  })
}


export function useContactById(id: string) {
  const userId = useUserStore((state) => state.user?.id)

  return useQuery({
    queryKey: ['contacts', userId, id],
    queryFn: () => getContactById(id),
    enabled: Boolean(id && userId),
  })
}


export function useAddContact() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addContact,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['contacts'],
      })
    },
  })
}


export function useEditContact() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: editContact,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['contacts'],
      })
    },
  })
}


export function useDeleteContact() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteContact,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ['contacts'],
      })
    },
  })
}