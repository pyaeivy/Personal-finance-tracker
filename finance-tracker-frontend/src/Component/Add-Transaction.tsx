import { Link, useNavigate } from "react-router-dom"
import { RevealOnScreen } from "./RevalOnScreen"
import { BiArrowBack } from "react-icons/bi"
import { useState } from "react";
import { BsCashCoin } from "react-icons/bs";
import { GiCash } from "react-icons/gi";
import { addExpense, addIncome } from "../Serivce/TransactionService";
import { categoryOptions, type Category, type TransactionDto } from "../Dto/TransactionDto";
import {  getLoginUserName } from "../Serivce/AuthService";

export const AddTransaction = () => {

    const [active, isActive] = useState(false);
    const [category , setCategory] = useState<Category | "">("");
    const [amount, setAmount] = useState<number>(0);
    const [description, setDescription] = useState<string>("");
    const [transactionType, setTransactionType] = useState<"INCOME" | "EXPENSE">("INCOME");
    const [date , setDate] = useState<string>("");
    const navigator = useNavigate();
    
    

    const btn = "px-10 py-9 text-white rounded-2xl bg-gray-800 cursor-pointer hover:scale-102 duration-300 flex flex-col items-center space-x-2";
    const activebtn = "px-10 py-9 rounded bg-gray-200 shadow text-black cursor-pointer hover:scale-102 duration-300 flex flex-col items-center space-x-2";

    const toggleActive = () => {
        isActive(!active);
        setTransactionType(active ? "INCOME" : "EXPENSE");
       
    };


    const handelSubmit = (e : React.FormEvent) =>{

        e.preventDefault();
        const username = getLoginUserName();
        
        if(!username){
            alert("Username is null, cannot add transaction.");
        }

        if(!category || !amount || !description){
            alert("Please fill all the fields.");
            return;
        }

        
        const transactionDto:TransactionDto = {
            category : category as Category,
            type : transactionType,
            amount,
            description,
            date : new Date().toISOString().split("T")[0]
        }
        
        try{
            if(transactionType === "INCOME" && username){
                addIncome(transactionDto, username).then(res => {
                    console.log(res);
                    alert("Transaction income added successfully!");
                }).catch(error => console.error("There was an error!", error));
            }
            if(transactionType === "EXPENSE" && username){
                addExpense(transactionDto, username).then(res => {
                    console.log(res);
                    alert("Transaction expense added successfully!");
                }).catch(error => console.error("There was an error!", error));
            }
            setCategory("");
            setAmount(0);
            setDescription("");
            navigator("/");
        }catch(error){
            console.error("There was an error!", error);
            alert("There was an error!");
        }
    }

    return (
        <div className="ml-65 relative min-h-screen p-2">
            <RevealOnScreen>
                <div className="w-[100%] p-3 ">
                    <Link to="/" className="flex items-center space-x-2 hover:translate-x-1 duration-300">
                        <BiArrowBack className="text-3xl text-gray-700" />
                        <h1 className="text-2xl font-bold
                        text-transparent bg-clip-text bg-gradient-to-r from-gray-600 to-violet-700
                        ">Add Transaction</h1>
                    </Link>
                </div>
                <hr  className="w-[100%] border my-4 border-gray-300"/>
                <div className="p-4 flex flex-col items-center mt-3">
                    
                    <form onSubmit={handelSubmit}
                    className="flex flex-col space-y-5 justify-center px-8 py-5 shadow rounded-2xl items-center">
                        <h1 className="text-2xl font-bold mb-2 flex
                         text-transparent bg-clip-text bg-gradient-to-r from-gray-600 to-violet-700
                        ">
                            {!active ?
                                <div className="flex items-center space-x-2">
                                    <GiCash className="text-4xl text-violet-700" />
                                    <h1>Add Income</h1>
                                </div> :
                                <div className="flex items-center space-x-2">
                                    <BsCashCoin className="text-4xl text-red-700" />
                                    <h1>Add Expense</h1>
                                </div>
                            }

                        </h1>
                        <div className="flex space-x-9">
                            <span onClick={toggleActive} className={!active ? btn : activebtn}>
                                <GiCash className="text-4xl text-violet-700" />
                                <p className="text-[1.3rem] font-semibold">Income</p>
                            </span>
                            <span onClick={toggleActive} className={!active ? activebtn : btn}>
                                <BsCashCoin className="text-4xl text-red-700" />
                                <p className="text-[1.3rem] font-semibold">Expense</p>
                            </span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="category" className="font-semibold">Category</label>
                            <select 
                            name="category" 
                            id="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value as Category)}
                            className="border rounded-[10px] p-3 w-100 bg-white/30 dark:bg-gray-700"
                            >
                            <option value="">Select Category</option>
                            {active ?
                                <>
                                        {categoryOptions.slice(0,7).map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                </>
                                :
                                <>
                                        {categoryOptions.slice(7).map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                </>
                            }
                            </select>
                        </div>
                        <label className="floating-label">
                            <span>Amount</span>
                            <input type="number" value={amount}
                            onChange={(e) => setAmount(parseFloat(e.target.value))}
                             placeholder="0.00" className="input input-lg rounded-[10px] w-100" />
                        </label>
                        <label className="floating-label">
                            <span>Description</span>
                            <textarea 
                            
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                             placeholder="Description"
                              className="textarea textarea-lg rounded-[10px] w-100" />
                        </label>
                        <label className="floating-label">
                            <span>Date</span>
                            <input type="date" value={date}
                            onChange={(e) => setDate(e.target.value)}
                             placeholder="Date" className="input input-lg rounded-[10px] w-100" />
                        </label>
                        <div className="flex space-x-4">
                            <Link to="/" className="px-4 py-2 rounded-2xl bg-white/80 shadow text-black cursor-pointer hover:scale-102 duration-300">
                                Cancle Transaction
                            </Link>
                            <button type="submit" className="px-4 py-2 rounded-2xl shadow bg-violet-500 cursor-pointer hover:scale-102 duration-300">
                                {!active ? "Add Income" : "Add Expense"}
                            </button>
                        </div>
                    </form>
                </div>
            </RevealOnScreen>
        </div>
    )
}