interface TTransactionState {
  id: string
  userId: string
  amount: number
  type: "income" | "expense"
  category: string
  date: string
  description?: string
  createdAt: string
}

const initialState: TTransactionState[] = []

