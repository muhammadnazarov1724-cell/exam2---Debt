import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { logoutUser } from '../api/auth'
import { useUserStore } from '../store/useUserStore'
import { clearTokens } from '../utils/token'

export function useLogout() {
  const navigate = useNavigate()
  const setUser = useUserStore((state) => state.setUser)

  return useMutation({
    mutationFn: async () => {
      const refreshToken = sessionStorage.getItem('refreshToken')

      if (refreshToken) {
        await logoutUser(refreshToken)
      }
    },

    onSettled: () => {
      clearTokens()
      setUser(null)
      navigate('/login')
    },
  })
}