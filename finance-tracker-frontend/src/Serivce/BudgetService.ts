import axios from "axios";
import type { Budget } from "../Dto/BudgetDto";

const budgetServiceApi = "http://localhost:8090/budgets";

export const addBudgets = (budgets : Budget , username : string) =>{
    return axios.post(`${budgetServiceApi}/add-budgets/${username}`, budgets);
}

export const getBudgets = (username : string) =>{
    return axios.get<Budget[]>(`${budgetServiceApi}/get-budgets/${username}`);
}

export const getBudgetsByPeriodType = (periodType : string , username : string) =>{
    return axios.get<Budget[]>(`${budgetServiceApi}/get-budgets-by-period-type/${username}/${periodType}`);
}

export const getBudgetsByCategory = (category : string , username : string) =>{
    return axios.get<Budget[]>(`${budgetServiceApi}/get-budgets-by-category/${username}/${category}`);
}

export const updateBudgets = (budgets : Budget , id : number) =>{
    return axios.put(`${budgetServiceApi}/update-budgets/${id}`, budgets);
}

export const deleteBudgets = ( id : number , username : string) =>{
    return axios.delete(`${budgetServiceApi}/delete-budgets/${username}/${id}`);
}