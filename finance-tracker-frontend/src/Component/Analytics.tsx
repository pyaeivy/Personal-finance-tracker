import { useEffect, useState } from "react";
import type { UserDto } from "../Dto/UserDto";
import type { TransactionDto } from "../Dto/TransactionDto";
import { formatNumber, getLoginUserName, getUser } from "../Serivce/AuthService";
import {  getTransactionByUsername } from "../Serivce/TransactionService";
import { RevealOnScreen } from "./RevalOnScreen";
import { BiBoltCircle } from "react-icons/bi";

interface MonthlySummary {
    month: string;
    income: number;
    expense: number;
    
}

export const Analytics = () => {
    const [user, setUser] = useState<UserDto>();
    const [transactions, setTransactions] = useState<TransactionDto[]>([]);
    const [monthlySummary, setMonthlySummary] = useState<MonthlySummary[]>([]);
    const [currencySign, setCurrencySign] = useState<string>("");
    const username = getLoginUserName();
    const year = new Date().getFullYear();

    useEffect(() => {
        if (username) {
            fetchUser();
            fetchTransactions();
            setCurrencySign(currencySignChange());
            
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (transactions.length > 0) {
            calculateMonthlySummary(transactions);
        }
    }, [transactions]);

    const calculateMonthlySummary = (trans: TransactionDto[]) => {
        const map = new Map<string, { income: number; expense: number}>();

        trans.forEach((t) => {
            const date = new Date(t.date);
            const month = date.toLocaleString("default", { month: "short" });
            const entry = map.get(month) || { income: 0, expense: 0 } ;

            if (t.type === "INCOME") entry.income += t.amount;
            else if (t.type === "EXPENSE") entry.expense += t.amount;

            map.set(month, entry  );
        });

        const now = new Date();
        const last6Months: MonthlySummary[] = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const month = d.toLocaleString("default", { month: "short" });
            const entry = map.get(month) || { income: 0, expense: 0 };
            last6Months.push({ month, income: entry.income, expense: entry.expense });
        }

        setMonthlySummary(last6Months.reverse());
    };


    const currencySignChange = (currency?: string) => {
        switch (currency) {
            case "USD": return "$";
            case "MMK": return "Ks.";
            case "GBP": return "£";
            case "EUR": return "€";
            case "JPY": return "¥";
            case "THB": return "฿";
            default: return "";
        }
    };

    const fetchUser = () => {
        if (username) {
            getUser(username)
                .then(res => {
                    setUser(res.data);
                    setCurrencySign(currencySignChange(res.data.currency));
                })
                .catch(err => console.error("Error fetching user:", err));
        }
    };

    const fetchTransactions = () => {
        if (username) {
            getTransactionByUsername(username)
                .then(res => setTransactions(res.data))
                .catch(err => console.error("Error fetching transactions:", err));
        }
    };

    return (
        <>
            <div className="ml-65 flex flex-col min-h-screen p-3">
                <RevealOnScreen>
                    <div className="my-5">
                        <div className="p-5 flex flex-col space-y-2">
                            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500">Analytics</h1>
                            <p className="font-semibold text-violet-400">Insights into your financial data and spending pattern</p>
                        </div>
                        <hr className="my-2 border border-gray-200" />


                        <div className="grid grid-cols-4 gap-3 my-3">
                            <div className="shadow rounded-2xl p-5 flex flex-col items-start">
                                <p className="text-primary text-3xl font-bold">{currencySign}{formatNumber(user?.expense ?? 0)}</p>
                                <p className="text-black ">Total Spent</p>
                                <p className="text-gray-400">All time expense</p>
                            </div>
                            <div className="shadow rounded-2xl p-5 flex flex-col items-start">
                                <p className="text-primary text-3xl font-bold">{transactions?.length}</p>
                                <p className="text-black ">Transactions</p>
                                <p className="text-gray-400">Total record</p>
                            </div>
                            <div className="shadow rounded-2xl p-5 flex flex-col items-start">
                                <p className="text-primary text-3xl font-bold">{currencySign}{formatNumber(user?.income ?? 0)}</p>
                                <p className="text-black ">Total income</p>
                                <p className="text-gray-400">All time earning</p>
                            </div>
                            <div className="shadow rounded-2xl p-5 flex flex-col items-start">
                                <p className="text-primary text-3xl font-bold">{transactions?.filter(t => t.category !== null).length}</p>
                                <p className="text-black ">Categories</p>
                                <p className="text-gray-400">Active spending</p>
                            </div>
                        </div>


                        <div className="flex flex-col shadow w-full rounded-2xl p-5">
                            <span className="flex justify-between p-2">
                                <h2 className="text-2xl font-bold text-black">Spending Trend</h2>
                                <span className="px-3 py-1 border border-gray-300 text-gray-600 font-semibold rounded">
                                    Last 6 Months
                                </span>
                            </span>

                            <span className="flex flex-col p-5 space-y-3">
                                {monthlySummary.map((m, index) => (
                                    <div key={index} className="flex justify-between items-center bg-white rounded-xl p-4 shadow-sm">

                                        <div className="flex items-center space-x-8">
                                            <span className="font-bold text-lg text-black mb-1">{m.month}</span>

                                            <div className="flex flex-col items-start space-y-5">
                                                <p className="text-gray-500 text-sm">Expense</p>
                                                <p className="text-gray-500 text-sm">Income</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col space-y-4 items-start">
                                            <span className="flex space-x-5 items-center justify-start">

                                                <div className="flex space-x-1 items-center">
                                                    <progress
                                                        className="progress progress-error w-50 h-2"
                                                        value={m.expense}
                                                        max={Math.max(m.income, m.expense, 100)}
                                                    />
                                                    <p className="text-xs text-red-500 text-right">
                                                        {Math.round((m.expense / Math.max(m.income, m.expense, 1)) * 100)}%
                                                    </p>
                                                </div>
                                                <p className="text-red-600 font-semibold">{currencySign}{formatNumber(m.expense)}</p>
                                            </span>

                                            <span className="flex space-x-5 items-center justify-start">
                                                <div className="flex space-x-1 items-center">
                                                    <progress
                                                        className="progress progress-success w-50 h-2"
                                                        value={m.income}
                                                        max={Math.max(m.income, m.expense, 100)}
                                                    />
                                                    <p className="text-xs text-green-500 text-right">
                                                        {Math.round((m.income / Math.max(m.income, m.expense, 1)) * 100)}%
                                                    </p>
                                                </div>

                                                <p className="text-green-600 font-semibold">{currencySign}{formatNumber(m.income)}</p>
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </span>
                        </div>

                        <div className="rounded-2xl shadow p-3 flex flex-col mt-3">
                            <h2 className="text-gray-700 text-[1.3rem] font-bold my-5">Category BreakDown</h2>
                            {transactions?.map((tran) => (
                                <>
                                    <hr className="my-3 border border-gray-200 " />
                                    <div className="flex justify-between items-center">
                                        <span className="flex font-semibold text-black">
                                            <BiBoltCircle size={25} className="text-primary" />
                                            <p className="text-black">{tran.category}</p>
                                        </span>
                                        <span className="flex flex-col items-end">
                                            <p className="text-black">{currencySign}{formatNumber(tran.amount)}</p>
                                            <p className="text-xs text-green-500 text-right">
                                                {tran.description} | {tran.type}
                                            </p>
                                        </span>
                                    </div>

                                </>


                            ))}

                        </div>

                        <div className="shadow w-full p-5 rounded-2xl flex flex-col space-y-4 mt-3">
                            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500">Budget Performance</h1>
                            <p className="text-gray-400">Upgrade to view detailed budget performance analytics</p>
                        </div>

                        <div className="shadow w-full p-5 rounded-2xl flex flex-col space-y-4 mt-3">
                            <h2 className="text-[1.3rem] font-bold text-gray-700">
                                Monthly Comparison
                            </h2>
                           {monthlySummary.map((mon) => (
                               <div className={`shadow bg-white/20 rounded-2xl p-4 flex justify-between items-center`}>
                                    <span className="flex flex-col items-start">
                                        <p className="text-black font-bold text-[1.3rem]">{mon.month}</p>
                                        <p className="text-gray-600 font-semibold text-[1rem]">{mon.month} {year}</p>
                                        <p className="text-gray-400 text-xs font-semibold" >Income: {currencySign}{formatNumber(mon.income)} | Expense: {currencySign}{formatNumber(mon.expense)}</p>
                                    </span>
                                    <span className="flex flex-col items-end">
                                        <p className="text-[1.3rem] font-bold text-black">{currencySign}{`${formatNumber(  mon.income - mon.expense)}`}</p>
                                        <p className="text-black font-semibold">Surplus</p>
                                    </span>
                               </div>
                           ))}
                        </div>
                    </div>
                    
                </RevealOnScreen>
            </div>
        </>
    );
};
