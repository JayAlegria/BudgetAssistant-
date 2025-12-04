export type TTransaction = {
    id: string
    userId: string
    amount: number
    type: "INCOME" | "EXPENSE"
    category?: string
    date: string
}