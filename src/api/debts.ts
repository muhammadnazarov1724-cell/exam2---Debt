import axios from "axios"

export type DebtDirection = 'they_owe_me' | 'i_owe_them'

export type DebtStatus = 'pending' | 'partial' | 'paid'

export type DebtType = {
  id: string
  user_id: string
  contact_id: string
  direction: DebtDirection
  amount: number | string
  currency: string
  description: string | null
  due_date: string | null
  status: DebtStatus
  created_at: string
  updated_at: string
}

export type DebtPayload = {
  contact_id: string
  direction: DebtDirection
  amount: number
  currency: string
  description?: string
  due_date?: string
}

export type PaymentType = {
  id: string
  debt_id: string
  user_id: string
  amount: number | string
  note: string | null
  paid_at: string
  created_at: string
}

export type PaymentPayload = {
  amount: number
  note?: string
  paid_at?: string
}


export async function getDebts() {
  try {
    const { data } = await axios.get<DebtType[]>('/api/debts')
    return data
  } catch (error) {
    throw error
  }
}


export async function getDebtById(id: string) {
  try {
    const { data } = await axios.get<DebtType>(`/api/debts/${id}`)
    return data
  } catch (error) {
    throw error
  }
}


export async function addDebt(info: DebtPayload) {
  try {
    const { data } = await axios.post<DebtType>('/api/debts',info)
    return data
  } catch (error) {
    throw error
  }
}


export async function editDebt({id,info,}: {id: string, info: Partial<DebtPayload> & {status?: DebtStatus}}) {
  try {
    const { data } = await axios.patch<DebtType>(`/api/debts/${id}`,info)
    return data
  } catch (error) {
    throw error
  }
}


export async function deleteDebt(id: string) {
  try {
    await axios.delete(`/api/debts/${id}`)
  } catch (error) {
    throw error
  }
}


export async function getPayments(id: string) {
  try {
    const { data } = await axios.get<PaymentType[]>(`/api/debts/${id}/payments`)
   return data
  } catch (error) {
    throw error
  }
}


export async function addPayment({id,info,}: {id: string, info: PaymentPayload}) {
  try {
    const { data } = await axios.post<PaymentType>(`/api/debts/${id}/payments`,info)
    return data
  } catch (error) {
    throw error
  }
}



export async function getDebtsWithBalance() {
  const debts = await getDebts()

  return Promise.all(
    debts.map(async (debt) => {
      const total = Math.round(Number(debt.amount) * 100)

      let paid = 0

      let payments: PaymentType[] | undefined

      if (debt.status === 'paid') {
        paid = total
      }

      if (debt.status === 'partial') {
        payments = await getPayments(debt.id)

        paid = payments.reduce((sum, payment) => {
          return sum + Math.round(Number(payment.amount) * 100)
        }, 0)
      }

return {
  ...debt,
  payments,
  remaining: Math.max(0, total - paid) / 100,
  paidAmount: paid / 100,
}
    })
  )
}