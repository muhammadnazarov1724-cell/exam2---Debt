import axiosInstance from './axiosInstance'

export type RegisterPayload = {
  name: string
  email: string
  password: string
}

export async function registerUser(payload: RegisterPayload): Promise<RegisterResponse> {
  const { data } = await axiosInstance.post<RegisterResponse>('/api/auth/register', payload)
  return data
}

export type RegisterResponse = {
  accessToken: string
  refreshToken: string
  user: {
    id: string
    name: string
    email: string
  }
}


export type loginPayload = {
    email: string,
    password: string
}

export async function loginUser(payload: loginPayload) {
    const {data} = await axiosInstance.post('/api/auth/login', payload)
    return data
}

export async function logoutUser(refreshToken: string) {
  return axiosInstance.post('/api/auth/logout', { refreshToken })
}