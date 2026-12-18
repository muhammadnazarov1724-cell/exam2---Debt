import axiosInstance from './axiosInstance'

export type UserProfile = {
  id: string
  name: string
  email: string
}

export async function getMyProfile(): Promise<UserProfile> {
  const { data } = await axiosInstance.get<UserProfile>('/api/users/me')
  return data
}

export async function updateMyProfile(name: string): Promise<UserProfile> {
  const { data } = await axiosInstance.patch<UserProfile>('/api/users/me', { name })
  return data
}