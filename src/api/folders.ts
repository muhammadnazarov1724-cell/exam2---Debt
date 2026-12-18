import axios from "axios"

const API = `${import.meta.env.VITE_API_URL}/api/folders`

function getHeaders() {
  return {
    headers: {
      Authorization: `Bearer ${sessionStorage.getItem('accessToken')}`,
    },
  }
}

export type Folder = {
  id: string
  user_id: string
  name: string
  color: string | null
  created_at: string
  updated_at: string
}

export type FolderPayload = {
  name: string
  color?: string
}

// GET FOLDER
export async function getFolders() {
    try {
        const { data } = await axios.get<Folder[]>('/api/folders')
        return data
    } catch (error) {
        throw error
    }
}

// GET FOLDER BY ID
export async function getFolderById(id: string) {
  try {
    const { data } = await axios.get<Folder>(`/api/folders/${id}`)
    return data
  } catch (error) {
   throw error
  }
}

// ADD FOLDER
export async function addFolder(info: FolderPayload) {
    try {
        const { data } = await axios.post<Folder>('/api/folders', info)
        return data 
    } catch (error) {
        throw error
    }
}

// EDIT FOLDER
export async function editFolder({ id,info,}: {id: string, info: FolderPayload}) {
  try {
    const { data } = await axios.patch<Folder>(`/api/folders/${id}`, info)
    return data
  } catch (error) {
   throw error
  }
}

// DELETE FOLDER
export async function deleteFolder(id:string) {
    try {
        await axios.delete(`/api/folders/${id}`)
    } catch (error) {
        throw error
    }
}