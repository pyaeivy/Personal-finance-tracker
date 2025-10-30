/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { BiCalculator, BiDownArrowAlt, BiPlus, BiSolidAnalyse, BiSolidUserCircle, BiUpArrowAlt } from "react-icons/bi";
import { BsCashStack } from "react-icons/bs";
import { MdSaveAlt } from "react-icons/md";
import type { UserDto } from "../Dto/UserDto";
import { formatNumber, getLoginUserName, getUser } from "../Serivce/AuthService";
import { getTransactionByUsername } from "../Serivce/TransactionService";
import type { TransactionDto } from "../Dto/TransactionDto";
import { RevealOnScreen } from "./RevalOnScreen";
import { FaSignInAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

export const HomeSection = () => {
    const [user, setUser] = useState<UserDto>();
    const [transactions, setTransactions] = useState<TransactionDto[]>([]);
    const [currecnySign, setCurrencySign] = useState<string>("");
    

   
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
         const username = getLoginUserName();            
                if(username){
                    fetchUser();
                    fetchTransactions();
                    setCurrencySign(currencySignChange());
                }           
    }, [])

    const fetchUser = () => {
        const username = getLoginUserName();
        
        if (username) {
            getUser(username).then((response) =>{
                setUser(response.data)
                setCurrencySign(currencySignChange(response.data.currency))
            })
            .catch((error) => {
                console.error("There was an error!", error);
            });
        }else{
            
            console.error("Username is null, cannot fetch user.");
        }
    }

    const fetchTransactions = () => {
        const username = getLoginUserName();
        if (username) {
            getTransactionByUsername(username).then((response) => setTransactions(response.data)).catch((error) => console.error("There was an error!", error));
        } else {
            console.error("Username is null, cannot fetch transactions.");
        }
    }



    return (
        <>
            <div className="relative ml-65 min-h-[100vh] flex flex-col p-3">
                <RevealOnScreen>
                    <div className="flex justify-between">
                        <div className="flex flex-col items-start">
                            <h1 className="text-2xl 
                        font-bold text-transparent bg-clip-text bg-gradient-to-r 
                        from-blue-700 to-green-700">
                                Dashboard
                            </h1>
                            <p className="text-black">Smart money management with Spendee</p>

                        </div>
                        <span >
                           {user ? (
                                <div className="flex px-4 py-3 shadow rounded-2xl bg-gray-100 space-x-2">
                                    <BiSolidUserCircle className="text-2xl text-green-600 opacity-75" />
                                    <h2 className="text-indigo-600">{user.username}</h2>
                                    <span className="flex space-x-1 shadow rounded-full px-2 items-center bg-warning">
                                        <p className="text-black text-xs font-semibold"> {formatNumber(user.balance)} {user.currency}</p>
                                    </span>
                                </div>
                            ) : (
                                <Link to="/register" className="flex px-3 py-2 rounded space-x-2 cursor-pointer hover:translate-x-1 duration-300">
                                   <FaSignInAlt className="text-2xl text-indigo-600 opacity-75" />
                                   <h2 className="text-black font-semibold">Sign Up</h2>
                               </Link>
                            )}
                            
                        </span>
                    </div>
                    <hr className="my-4 border border-gray-200" />
                    
                        <div className="flex items-center justify-between" key={user?.id}>
                            <div className="flex flex-col w-[270px] rounded-2xl hover:shadow-[0_0_2px_2px_rgba(0,0,0,0.2)] transition duration-300 cursor-pointer
                        shadow p-5 space-y-4">
                            
                                <span className="flex justify-between">
                                    <BsCashStack className="text-4xl text-gray-600 bg-violet-200 p-1 rounded-lg opacity-75" />
                                    <h2 className="text-gray-600">Balance</h2>
                                </span>
                                <h1 className="text-2xl text-indigo-600 font-semibold">
                                    {currecnySign} {formatNumber(user?.balance ?? 0)}
                                </h1>
                                <p className="text-gray-600 opacity-75">Total available</p>
                            </div>
                            <div className="flex flex-col w-[270px] rounded-2xl hover:shadow-[0_0_2px_2px_rgba(0,0,0,0.2)] transition duration-300 cursor-pointer
                        shadow p-5 space-y-4">
                                <span className="flex justify-between">
                                    <BiUpArrowAlt className="text-4xl text-gray-600 bg-green-200 p-1 rounded-lg opacity-75" />
                                    <h2 className="text-gray-600">Income</h2>
                                </span>
                                <h1 className="text-2xl font-semibold text-success">{currecnySign} {formatNumber(user?.income ?? 0)}</h1>
                                <p className="text-gray-600 opacity-75">This month</p>
                            </div>
                            <div className="flex flex-col w-[250px] rounded-2xl hover:shadow-[0_0_2px_2px_rgba(0,0,0,0.2)] transition duration-300 cursor-pointer
                        shadow p-5 space-y-4">
                                <span className="flex justify-between">
                                    <BiDownArrowAlt className="text-4xl text-gray-600 bg-orange-200 p-1 rounded-lg opacity-75" />
                                    <h2 className="text-gray-600">Expense</h2>
                                </span>
                                <h1 className="text-2xl font-semibold text-secondary">{currecnySign} {formatNumber(user?.expense ?? 0)}</h1>
                                <p className="text-gray-600 opacity-75">This month</p>
                            </div>
                            <div className="flex flex-col w-[250px] rounded-2xl hover:shadow-[0_0_2px_2px_rgba(0,0,0,0.2)] transition duration-300 cursor-pointer
                        shadow p-5 space-y-4">
                                <span className="flex justify-between">
                                    <MdSaveAlt className="text-4xl text-gray-600 bg-indigo-100 p-1 rounded-lg" />
                                    <h2 className="text-gray-600">Savings</h2>
                                </span>
                                <h1 className="text-2xl font-semibold text-info">% {(user?.saved ?? 0).toFixed(2)}</h1>
                                <p className="text-gray-600 opacity-75">Saved this month</p>
                            </div>

                        </div>
                    

                    

                
                    <div className="relative my-2 flex flex-col rounded-2xl shadow py-5 px-2">
                        <h1 className="text-gray-600 text-[1.3rem] font-bold ml-5" id="quick-actions">Quick Actions</h1>
                        <hr className="my-4 border border-gray-200" />
                        <div className="flex justify-between items-center p-2">
                            <Link to="/add-transaction" className="flex border border-gray-300 rounded-lg w-[23vw] p-3 gap-5
                        hover:bg-violet-100 cursor-pointer transition ease-in-out duration-300">
                                <BiPlus className="text-4xl text-gray-600 bg-violet-200 p-1 rounded-lg opacity-75" />
                                <div className="flex flex-col">
                                    <h2 className="font-bold text-black">Add Transaction</h2>
                                    <p className="text-gray-600 opacity-75">Record Income or Expense</p>
                                </div>
                            </Link>
                            <Link to="/add-budget" className="flex border border-gray-300 rounded-lg w-[23vw] p-3 gap-5
                        hover:bg-violet-100 cursor-pointer transition ease-in-out duration-300">
                                <BiSolidAnalyse className="text-4xl text-gray-600 bg-violet-200 p-2 rounded-lg opacity-75" />
                                <div className="flex flex-col">
                                    <h2 className="font-bold text-black">Create Budgets</h2>
                                    <p className="text-gray-600 opacity-75">Set spending limits</p>
                                </div>
                            </Link>

                            <Link to="/calculator" className="flex border border-gray-300 rounded-lg w-[23vw] p-3 gap-5
                        hover:bg-gray-100 cursor-pointer transition ease-in-out duration-300">
                                <BiCalculator className="text-4xl text-gray-600 bg-gray-200 p-2 rounded-lg opacity-75" />
                                <div className="flex flex-col">
                                    <h2 className="font-bold text-black">Calculator</h2>
                                    <p className="text-gray-600 opacity-75">Quick calculation</p>
                                </div>
                            </Link>
                           
                        </div>
                    </div>

                
                    <div className="relative my-7 flex flex-col rounded-2xl shadow py-5 px-3">
                        <span className="flex justify-between">
                            <h1 className="text-gray-600 text-[1.3rem] font-bold ml-5" id="quick-actions">Transactions</h1>
                            <Link to="/transaction" className="text-blue-600 hover:font-bold duration-300">see all</Link>
                        </span>
                        {transactions && transactions.map((tran) => {
                            return (
                                <div key={tran.id}>
                                    <hr className="my-2 border border-gray-200" />
                                    <div className="flex justify-between hover:bg-gray-100 p-2">
                                        <div className="flex space-x-3" >
                                            <span>
                                                {tran.type === 'INCOME' ?
                                                    <BiUpArrowAlt className="text-4xl text-gray-600 bg-green-200 p-1 rounded-lg opacity-75" /> :
                                                    <BiDownArrowAlt className="text-4xl text-gray-600 bg-orange-200 p-1 rounded-lg opacity-75" />
                                                }
                                            </span>
                                            <span className="flex flex-col">
                                                <h2 className="font-bold text-black">{tran.description}</h2>
                                                <div className="flex space-x-2">
                                                    <p className="text-gray-600 opacity-75">{tran.category}</p>
                                                    <p className="font-semibold text-black">.</p>
                                                    <p className="text-gray-600 opacity-75">{tran.date}</p>
                                                </div>
                                            </span>
                                        </div>
                                        <div>
                                            {tran.type === 'INCOME' ?
                                                <h2 className="font-bold text-gray-600">+{formatNumber(tran.amount)}{currecnySign}</h2> :
                                                <h2 className="font-bold text-red-600">-${formatNumber(tran.amount)}{currecnySign}</h2>
                                            }
                                        </div>

                                    </div>

                                </div>
                            )
                        })}
                    </div>
                </RevealOnScreen>
            </div>

        </>
    );
}