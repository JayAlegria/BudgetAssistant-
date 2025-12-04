import {z} from "zod"

export const TransactionSchema = z.object({
    userId: z.string().min(1, "User ID is required"),
    amount: z.number().min(1, "Amount must be greater than zero"), 
    type: z.enum(["INCOME", "EXPENSE", "TRANSFER"], "Type not match"),
    description: z.string().min(1, "Category is required"),
})

export const AccountSchema = z.object({
    userId: z.string().min(1, "User ID is required"),
    name: z.string().min(1, "Account name is required"),
    balance: z.number(),
    description: z.string()
})

export const ExpenseCatSchema = z.object({
    userId: z.string().min(1, "User ID is required"),
    name: z.string().min(1, "Account name is required"),
})