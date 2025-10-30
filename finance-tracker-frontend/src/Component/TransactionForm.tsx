import { useEffect, useState } from "react";
import { RevealOnScreen } from "./RevalOnScreen"
import { type TransactionDto } from "../Dto/TransactionDto";
import { getExpenseTransactions, getIncomeTransactions, getTransactionByUsername } from "../Serivce/TransactionService";
import { formatNumber, getLoginUserName } from "../Serivce/AuthService";
import { BsFilterLeft } from "react-icons/bs";

export const TransactionForm = () => {

    
    const [transaction, setTransaction] = useState<TransactionDto[]>([]);
    const [incomeTransaction, setIncomeTransaction] = useState<TransactionDto[]>([]);
    const [expenseTransaction, setExpenseTransaction] = useState<TransactionDto[]>([]);
    const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all");
    const username = getLoginUserName();
    

    const btnClassList = " bg-gray-400 text-xs rounded-lg text-white cursor-pointer p-1";
    const activebtn = " text-xs bg-blue-600 rounded-lg text-white cursor-pointer p-1";
    let filteredTransaction = transaction;
    if (filterType === "all") filteredTransaction = transaction;
    else if (filterType === "income") filteredTransaction = incomeTransaction;
    else if (filterType === "expense") filteredTransaction = expenseTransaction;
    

    useEffect(() => {

        if (username !== null)
            fetchTransactions();
        fetchIncomeTransactions();
        fetchExpenseTransactions();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    
    const fetchTransactions = () => {
        if (username) {
            getTransactionByUsername(username).then((response) => setTransaction(response.data)).catch((error) => console.error("There was an error!", error));
        } else {
            console.error("Username is null, cannot fetch transactions.");
        }
    }
    const fetchIncomeTransactions = () => {
        if (username) {
            getIncomeTransactions(username).then((response) => setIncomeTransaction(response.data)).catch((error) => console.error("There was an error!", error));
        } else {
            console.error("Username is null, cannot fetch income transactions.");
        }
    }
    const fetchExpenseTransactions = () => {
        if (username) {
            getExpenseTransactions(username).then((response) => setExpenseTransaction(response.data)).catch((error) => console.error("There was an error!", error));
        } else {
            console.error("Username is null, cannot fetch expense transactions.");
        }
    }

    


    return (
        <>
            <div className="ml-65 min-h-screen p-2">
                <RevealOnScreen>
                    <div className="flex flex-col space-y-4">
                        <div className="flex flex-col items-start w-full  shadow rounded-2xl p-3">
                            <h1 className="font-bold text-2xl 
                            text-transparent bg-clip-text bg-gradient-to-r 
                        from-blue-700 to-green-700">
                                Transactions
                            </h1>
                            <p className="text-gray-800">Track all your financial activity</p>
                        </div>
                        <div className="my-2 space-y-2">
                            
                            
                            <span className="flex space-x-1">
                                <button onClick={() => setFilterType("all")} className={filterType === "all" ? activebtn : btnClassList}>
                                    All
                                </button>
                                <button onClick={() => setFilterType("income")} className={filterType === "income" ? activebtn : btnClassList}>
                                    income
                                </button>
                                <button onClick={() => setFilterType("expense")} className={filterType === "expense" ? activebtn : btnClassList}>
                                    expense
                                </button>
                            </span>
                        </div>

                        <div className="mt-2">
                            <div className="overflow-x-auto relative shadow-md sm:rounded-lg">
                                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-gray-600 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th scope="col" className="py-3 px-6">
                                                Date
                                            </th>
                                            <th scope="col" className="py-3 px-6">
                                                Description
                                            </th>
                                            <th scope="col" className="py-3 px-6">
                                                Category
                                            </th>
                                            <th scope="col" className="py-3 px-6">
                                                Transaction Type
                                            </th>
                                            <th scope="col" className="py-3 px-6">
                                                Amount
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredTransaction.map((transaction) => (
                                            <tr key={transaction.id} className=" border-t dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                                <th scope="row" className="py-4 px-6 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                                    {transaction.date}
                                                </th>
                                                <td className="py-4 px-6">
                                                    {transaction.description}
                                                </td>
                                                <td className="py-4 px-6">
                                                    {transaction.category}
                                                </td>
                                                <td className="py-4 px-6">
                                                    {transaction.type}
                                                </td>
                                                <td className="py-4 px-6">
                                                    {formatNumber(transaction.amount)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </RevealOnScreen>
            </div>
        </>
    )
}