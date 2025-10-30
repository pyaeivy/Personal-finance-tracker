export type TransactionDto = {
    id?: number
    category : Category,
    type : string,
    amount : number,
    description : string,
    date : string
}


   


export type Category =
    | "FOOD_AND_DINING"
    | "TRANSPORTATION"
    | "SHOPPING"
    | "BILLS_AND_UTILITIES"
    | "ENTERTAINMENT"
    | "HEALTHCARE"
    | "ALLOWANCE"
    |"REVENUE"
    | "SALARY"
    | "FREELANCE"
    | "OTHERS";
    export const categoryOptions: { value: Category; label: string }[] = [
        { value: "FOOD_AND_DINING", label: "Food & Dining" },
        { value: "TRANSPORTATION", label: "Transportation" },
        { value: "SHOPPING", label: "Shopping" },
        { value: "BILLS_AND_UTILITIES", label: "Bills & Utilities" },
        { value: "ENTERTAINMENT", label: "Entertainment" },
        { value: "HEALTHCARE", label: "Healthcare" },
        { value: "ALLOWANCE", label: "Allowance" },
        { value: "REVENUE", label: "Revenue" },
        { value: "SALARY", label: "Salary" },
        { value: "FREELANCE", label: "Freelance" },
        { value: "OTHERS", label: "Others" }
    ];
    