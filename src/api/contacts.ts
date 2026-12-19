import axios from 'axios'

export type ContactType = {
  id: string
  user_id: string
  folder_id: string | null
  name: string
  phone: string | null
  email: string | null
  note: string | null
  created_at: string
  updated_at: string
}

export type ContactPayload = {
  name: string
  phone?: string
  email?: string
  note?: string
  folder_id?: string
}

// GET CONTACTS
export async function getContacts() {
    try {
        const { data } = await axios.get<ContactType[]>('/api/contacts')
        return data
    } catch (error) {
        throw error
    }
}

// GET BY ID
export async function getContactById(id: string) {
    try {
        const { data } = await axios.get<ContactType>(`/api/contacts/${id}`)
        return data 
    } catch (error) {
        throw error
    }
}


// ADD CONTACT
export async function addContact(info: ContactPayload) {
    try {
        const { data } = await axios.post<ContactType>('/api/contacts', info)
        return data 
    } catch (error) {
        throw error
    }
}

// EDIT CONTACT
export async function editContact({id,info}: { id: string, info: Partial<ContactPayload>}) {
  try {
    const { data } = await axios.patch<ContactType>(`/api/contacts/${id}`,info)
    return data
  } catch (error) {
    throw error
  }
}

// DELETE CONTACT
export async function deleteContact(id:string) {
    try {
        await axios.delete(`/api/contacts/${id}`)
    } catch (error) {
        throw error
    }
}