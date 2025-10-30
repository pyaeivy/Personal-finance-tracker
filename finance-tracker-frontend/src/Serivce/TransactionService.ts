import axios from "axios";
import type { TransactionDto } from "../Dto/TransactionDto";


const transactionServiceApi = "http://localhost:8090/transaction";

export const addIncome = (tran : TransactionDto, username : string) =>{
    return axios.post(`${transactionServiceApi}/add-income/${username}`, tran);
}
export const addExpense = (tran : TransactionDto, username : string ) =>{
    return axios.post(`${transactionServiceApi}/add-expense/${username}`, tran);
}

export const getTransactionByUsername = (username : string ) =>{
    return axios.get<TransactionDto[]>(`${transactionServiceApi}/all-transactions/${username}`);
}
export const getTransactionById = (id : number) =>{
    return axios.get<TransactionDto>(`${transactionServiceApi}/get-transaction-by-id/${id}`);
}

export const getIncomeTransactions = (username : string) =>{
    return axios.get<TransactionDto[]>(`${transactionServiceApi}/get-income-transactions/${username}`);
}
export const getExpenseTransactions = (username : string) =>{
    return axios.get<TransactionDto[]>(`${transactionServiceApi}/get-expense-transactions/${username}`);
}
export const getTransactionByDate = (username : string) =>{
    return axios.get<TransactionDto[]>(`${transactionServiceApi}/get-transaction-by-date/${username}`);
}

