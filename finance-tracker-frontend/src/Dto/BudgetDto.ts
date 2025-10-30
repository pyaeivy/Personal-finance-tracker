import type { Category } from "./TransactionDto"

export type Budget = {
    id : number
    category : Category
    limitAmount : number
    periodType : Period
    netSpent : number
    totalSpent : number
    remainingAmount : number
    startDate : string
    endDate : string
}

export type Period = "WEEKLY" | "MONTHLY" | "YEARLY" | "CUSTOM"
