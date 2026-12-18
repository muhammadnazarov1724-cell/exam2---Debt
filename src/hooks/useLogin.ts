import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../api/auth'
import { useUserStore } from '../store/useUserStore'
import { saveTokens } from '../utils/token'

export function useLogin() {
  const navigate = useNavigate()
  const setUser = useUserStore((state) => state.setUser)

  return useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      saveTokens(data.accessToken, data.refreshToken)
      setUser(data.user)
      navigate('/')
    },
  })
}