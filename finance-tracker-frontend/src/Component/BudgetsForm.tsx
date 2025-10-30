
import { useEffect, useState } from "react";
import { RevealOnScreen } from "./RevalOnScreen"
import type { Budget } from "../Dto/BudgetDto";
import { formatNumber, getLoginUserName } from "../Serivce/AuthService";
import { deleteBudgets, getBudgets, getBudgetsByPeriodType } from "../Serivce/BudgetService";
import { TbTrash } from "react-icons/tb";
import { BiArrowFromLeft, BiEditAlt } from "react-icons/bi";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoArrowForward } from "react-icons/io5";

export const BudgetsForm = () =>{
    const [budget, setBudget] = useState<Budget[]>([]);
    const [filterType , setFilterType] = useState<"all" |  "monthly" | "weekly" | "yearly" | "custom">("all");
    const username = getLoginUserName();

    const btnClassList = " bg-gray-400 text-xs rounded-lg text-white cursor-pointer p-1";
    const activebtn = " text-xs bg-blue-600 rounded-lg text-white cursor-pointer p-1";

    let filteredBudget = budget;
    if(filterType === "all") filteredBudget = budget;
    else if(filterType === "monthly") filteredBudget = budget.filter(budget => budget.periodType === "MONTHLY");
    else if(filterType === "weekly") filteredBudget = budget.filter(budget => budget.periodType === "WEEKLY");
    else if(filterType === "yearly") filteredBudget = budget.filter(budget => budget.periodType === "YEARLY");
    else if(filterType === "custom") filteredBudget = budget.filter(budget => budget.periodType === "CUSTOM");


    useEffect ( () =>{
        if(username){
            fetchBudget();
            fetchBudgetByPeriodType();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[])

    const fetchBudget = () =>{if(username) getBudgets(username).then(res => setBudget(res.data))
        .catch(err => console.error("There was an error!", err));}
    const fetchBudgetByPeriodType = () =>{
        if(username) getBudgetsByPeriodType(username, filterType).then(res => setBudget(res.data))
            .catch(err => console.error("There was an error!", err));
    }

    const deleteBudgetsHandler = (id : number ) =>{
      if(username) deleteBudgets(id , username)
      setBudget(budget.filter(budget => budget.id !== id));
    }
    
    return (
        <>
        <div className="ml-65 flex flex-col min-h-screen p-2">
            <RevealOnScreen>
                <div className="flex flex-col space-y-4">
                    
                        <div className=" p-3 flex flex-col space-y-1 w-full shadow rounded-2xl">
                            <h1 className="font-semibold text-3xl 
                            text-transparent bg-gradient-to-r from-gray-700 to-green-700 bg-clip-text"
                            >Budgets</h1>
                            <p className="font-semibold text-gray-700">Track your spending limits goals</p>
                        </div>
                        <div className="flex space-x-2">
                            <span className="flex space-x-1">
                                <button onClick={() => setFilterType("all")} className={filterType === "all" ? activebtn : btnClassList}>
                                    All
                                </button>
                                <button onClick={() => setFilterType("weekly")} className={filterType === "weekly" ? activebtn : btnClassList}>
                                    weekly
                                </button>
                                <button onClick={() => setFilterType("monthly")} className={filterType === "monthly" ? activebtn : btnClassList}>
                                    monthly
                                </button>
                                <button onClick={() => setFilterType("yearly")} className={filterType === "yearly" ? activebtn : btnClassList}>
                                    yearly
                                </button>
                                <button onClick={() => setFilterType("custom")} className={filterType === "custom" ? activebtn : btnClassList}>
                                    custom
                                </button>
                            </span> 
                        </div>
                        {filteredBudget.length === 0 ? 
                        <div className="items-center mt-35">
                            <p className="text-gray-300 text-3xl font-semibold text-center justify-center">No budgets found</p>
                            <Link to="/add-budget" className="flex justify-center my-3 items-center text-gray-400 space-x-2 hover:text-blue-600 hover:translate-x-2 duration-300 transition">
                                    <p className="font-semibold">Add Budgets</p>
                            <IoArrowForward size={20} />
                            </Link>
                        </div>
                        
                        : 
                        <div className="mt-2 p-5">
                            <div className="flex flex-col space-y-4">
                                {filteredBudget.map((budget) => (
                                    <div key={budget.id} className="px-5 py-2 shadow border border-gray-200 bg-white/40 rounded-2xl w-full space-y-2 hover:shadow-none duration-300 transition">
                                        <div className="flex justify-between  py-2">
                                           <span className="flex flex-col items-start">
                                                <h1 className="text-2xl font-semibold text-gray-800">{budget.category}</h1>
                                                <p className="text-gray-600">{budget.periodType} budget</p>
                                           </span>
                                           <span className="flex space-x-3">
                                                <span className="text-gray-500 flex space-x-2">
                                                    <FaCheckCircle size={20} />
                                                    <span className="text-black">
                                                        {formatNumber(budget.netSpent)}%
                                                    </span>
                                                </span>
                                                <Link to={`/add-budget/${budget.id}`}>
                                                    <BiEditAlt size={20} className="text-gray-300 hover:text-blue-500 duration-300 transition" />
                                                </Link>
                                                <TbTrash size={20} className="text-gray-300 hover:text-red-500 duration-300 transition"
                                                    onClick={() => deleteBudgetsHandler(budget.id)}
                                                />
                                           </span>
                                        </div>
                                           <progress className="progress w-full progress-primary" value={budget.netSpent} max={100}></progress>
                                           <span className="flex justify-around items-center p-6">
                                                <div className="flex flex-col items-center">
                                                    <p className="text-red-600 font-semibold text-muted">Spent</p>
                                                    <p className="font-semibold text-black">$ {formatNumber(budget.totalSpent)} </p>
                                                </div>
                                                <div className="flex flex-col items-center">
                                                    <p className="text-violet-600 font-semibold text-muted">Budgets</p>
                                                    <p className="font-semibold text-black">$ {formatNumber(budget.limitAmount)}</p>
                                                </div>
                                                <div className="flex flex-col items-center">
                                                    <p className="text-violet-600 font-semibold text-muted">Reamining</p>
                                                    <p className="font-semibold text-black">$ {formatNumber(budget.remainingAmount)}</p>
                                                </div>
                                           </span>
                                            <hr className=" border border-gray-300" />
                                            <span className="flex space-x-2 justify-center items-center">
                                                <p className="text-gray-400">{budget.startDate}</p>
                                                <BiArrowFromLeft size={25} className="text-gray-400"/>
                                                <p className="text-gray-400">{budget.endDate}</p>
                                            </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        }          
                </div>
            </RevealOnScreen>
        </div>
        </>
    )
}