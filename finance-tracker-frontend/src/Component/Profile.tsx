import { GiCash } from "react-icons/gi"
import { RevealOnScreen } from "./RevalOnScreen"
import type { UserDto } from "../Dto/UserDto";
import { useEffect, useState } from "react";
import { formatNumber, getLoginUserName, getUser } from "../Serivce/AuthService";
import { FaArrowTrendDown, FaArrowTrendUp } from "react-icons/fa6";
import { IoCashOutline, IoCashSharp } from "react-icons/io5";
import { AiOutlineTransaction } from "react-icons/ai";
import type { TransactionDto } from "../Dto/TransactionDto";
import { getTransactionByUsername } from "../Serivce/TransactionService";
import type { Budget } from "../Dto/BudgetDto";
import { getBudgets } from "../Serivce/BudgetService";
import { FaUser, FaWallet } from "react-icons/fa";

import {  BsMailbox2 } from "react-icons/bs";

export const Profile = () => {
    const [user, setUser] = useState<UserDto>();
    const username = getLoginUserName();
    const [currecnySign, setCurrencySign] = useState<string>("");
    const [transactions , setTransactions] = useState<TransactionDto[]>([]);
    const [budgets , setBudgets] = useState<Budget[]>([]);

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


    useEffect(() => {
        if (username) {
            fetchUser();
            fetchTransactions();
            fetchBudgets();
            setCurrencySign(currencySignChange());
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const fetchUser = () => {
        const username = getLoginUserName();

        if (username) {
            getUser(username).then((response) => {
                setUser(response.data)
                setCurrencySign(currencySignChange(response.data.currency))
            })
                .catch((error) => {
                    console.error("There was an error!", error);
                });
        } else {

            console.error("Username is null, cannot fetch user.");
        }
    }

    const fetchBudgets = () => {
       if(username){
           getBudgets(username).then(res => setBudgets(res.data));
       }else{
           console.error("Username is null, cannot fetch budgets.");
       }
    }


    const fetchTransactions = () => {
        if (username) {
            getTransactionByUsername(username).then((response) => setTransactions(response.data)).catch((error) => console.error("There was an error!", error));
        } else {
            console.error("Username is null, cannot fetch transactions.");
        }
    }

    return (
        <>
            <div className="ml-65 flex flex-col min-h-screen">
                <RevealOnScreen>
                    <div className="my-3">
                        <div className="flex justify-between p-3">
                            <div className="flex flex-col items-start">
                                <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r
                                     from-gray-700 to-violet-700 bg-clip-text"
                                >Account Profile</h2>
                                <p className="font-semibold text-violet-400">
                                    Manage your financial account and data orgianization
                                </p>
                            </div>
                            <div>
                                <p className="px-4 rounded-2xl font-bold shadow bg-success">{user?.username}</p>
                            </div>
                        </div>
                        <hr className="my-2 border border-gray-200" />
                    </div>
                    <div className="bg-gradient-to-r from-cyan-600 to-violet-700 shadow rounded-2xl p-8">
                        <div className="flex justify-between items-center my-3">
                            <span className="flex space-x-2">
                                <GiCash size={25} />
                                <p className="tect-[1.3rem] font-bold text-white">
                                    Account Info Overview
                                </p>
                                <p className="shadow text-white px-3 bg-accent rounded-full">Active</p>
                            </span>
                            <span className="flex space-x-2 items-center">
                                <p>view in :</p>
                                <p className="px-4 py-1 bg-white text-gray-600 font-semibold rounded-2xl">{user?.currency} ({currecnySign})</p>
                            </span>
                        </div>
                        <div className="grid grid-cols-3 items-center gap-3">
                            <div className="flex flex-col p-5 items-start shadow rounded-2xl bg-white/70">
                                <div className=" flex space-x-2 items-center">
                                    <FaArrowTrendUp className="text-success" size={25} />
                                    <p className="text-gray-700 font-semibold">Total Income</p>
                                </div>
                                <h1 className="text-2xl font-bold text-black">{currecnySign}{formatNumber(user?.income ?? 0)}</h1>
                            </div>
                            <div className="flex flex-col p-5 items-start shadow rounded-2xl bg-white/70">
                                <div className=" flex space-x-2 items-center">
                                    <FaArrowTrendDown className="text-error" size={25} />
                                    <p className="text-gray-700 font-semibold">Total Expense</p>
                                </div>
                                <h1 className="text-2xl font-bold text-black">{currecnySign}{formatNumber(user?.expense ?? 0)}</h1>
                            </div>
                            <div className="flex flex-col p-5 items-start shadow rounded-2xl bg-white/70">
                                <div className=" flex space-x-2 items-center">
                                    <IoCashSharp className="text-primary" size={25} />
                                    <p className="text-gray-700 font-semibold">Net Balance</p>
                                </div>
                                <h1 className="text-2xl font-bold text-black">{currecnySign}{formatNumber(user?.balance ?? 0)}</h1>
                            </div>
                        </div>
                        
                    </div>
                    <div className="grid grid-cols-3 gap-3 my-3 p-3">
                        <div className="flex flex-col p-5 items-start shadow rounded-2xl bg-violet-200">
                            <div className=" flex space-x-2 items-center">
                                <AiOutlineTransaction className="text-primary" size={25} />
                                <p className="text-gray-700 font-semibold">Transactions</p>
                            </div>
                            <h1 className="text-2xl font-bold text-black">{transactions.length} Transactions</h1>
                        </div>
                        <div className="flex flex-col p-5 items-start shadow rounded-2xl bg-violet-200">
                            <div className=" flex space-x-2 items-center">
                                <IoCashOutline className="text-primary" size={25} />
                                <p className="text-gray-700 font-semibold">Budgets</p>
                            </div>
                            <h1 className="text-2xl font-bold text-black">{budgets.length} Budgets</h1>
                        </div>
                        <div className="flex flex-col p-5 items-start shadow rounded-2xl bg-violet-200">
                            <div className=" flex space-x-2 items-center">
                                <FaWallet className="text-secondary" size={25} />
                                <p className="text-gray-700 font-semibold">Saved</p>
                            </div>
                            <h1 className="text-2xl font-bold text-black">{user?.saved.toFixed(2)} %</h1>
                        </div>
                        <div className="flex flex-col p-5 items-start shadow rounded-2xl bg-violet-200">
                            <div className=" flex space-x-2 items-center">
                                <FaUser className="text-primary" size={25} />
                                <p className="text-gray-700 font-semibold">First Name</p>
                            </div>
                            <h1 className="text-2xl font-bold text-black">{user?.firstName}</h1>
                        </div>
                        <div className="flex flex-col p-5 items-start shadow rounded-2xl bg-violet-200">
                            <div className=" flex space-x-2 items-center">
                                <FaUser className="text-secondary" size={25} />
                                <p className="text-gray-700 font-semibold">Last Name</p>
                            </div>
                            <h1 className="text-2xl font-bold text-black">{user?.lastName}</h1>
                        </div>
                        <div className="flex flex-col p-5 items-start shadow rounded-2xl bg-violet-200">
                            <div className=" flex space-x-2 items-center">
                                <BsMailbox2 className="text-success" size={25} />
                                <p className="text-gray-700 font-semibold">Email</p>
                            </div>
                            <h1 className=" font-bold text-black">{user?.email}</h1>
                        </div>
                    </div>
                    
                </RevealOnScreen>
            </div>
        </>
    )
}