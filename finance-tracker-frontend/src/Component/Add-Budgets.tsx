import { BiArrowBack } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import { RevealOnScreen } from "./RevalOnScreen";
import { useState, useEffect } from "react";
import { categoryOptions, type Category } from "../Dto/TransactionDto";
import { getLoginUserName } from "../Serivce/AuthService";
import { type Budget, type Period } from "../Dto/BudgetDto";
import { addBudgets } from "../Serivce/BudgetService";

export const AddBudgets = () => {
    const [id , setId] = useState<number | "">("");
    const [category, setCategory] = useState<Category | "">("");
    const [amount, setAmount] = useState<number | "">("");
    const [periodType, setPeriodType] = useState<Period | "">("");
    const [netSpent, setNetSpent] = useState<number | "">("");
    const [totalSpent, setTotalSpent] = useState<number | "">("");
    const [remainingAmount, setRemainingAmount] = useState<number | "">("");
    const [startDate, setStartDate] = useState<string>("");
    const [endDate, setEndDate] = useState<string>("");
    const navigator = useNavigate();

    // 🔹 Automatically set start/end dates for non-custom periods
    useEffect(() => {
        const now = new Date();

        if (periodType === "WEEKLY") {
            const weekAgo = new Date();
            weekAgo.setDate(now.getDate() - 7);
            setStartDate(weekAgo.toISOString().split("T")[0]);
            setEndDate(now.toISOString().split("T")[0]);
        } else if (periodType === "MONTHLY") {
            const monthAgo = new Date();
            monthAgo.setMonth(now.getMonth() - 1);
            setStartDate(monthAgo.toISOString().split("T")[0]);
            setEndDate(now.toISOString().split("T")[0]);
        } else if (periodType === "YEARLY") {
            const yearAgo = new Date();
            yearAgo.setFullYear(now.getFullYear() + 1);
            setStartDate(now.toISOString().split("T")[0]);
            setEndDate(yearAgo.toISOString().split("T")[0]);
        } else if (periodType === "CUSTOM") {
            setStartDate("");
            setEndDate("");
        }
    }, [periodType]);

    const addBudgetHandler = (e: React.FormEvent) => {
        e.preventDefault();

        const username = getLoginUserName();
        if (!username) {
            alert("Username is null, cannot add transaction.");
            return;
        }

        if (!category || !amount || !periodType) {
            alert("Please fill all the fields.");
            return;
        }

        const budgetDto: Budget = {
            id : id as number,
            category: category as Category,
            limitAmount: Number(amount),
            periodType: periodType as Period,
            netSpent: Number(netSpent),
            totalSpent: Number(totalSpent),
            remainingAmount: Number(remainingAmount),
            startDate,
            endDate,
        };

        addBudgets(budgetDto, username)
            .then(() => {
                alert("Budget added successfully!")
                setId("")
                setCategory("")
                setAmount("")
                setPeriodType("")
                setNetSpent("")
                setTotalSpent("")
                setRemainingAmount("")
                setStartDate("")
                setEndDate("")
                navigator("/budgets");
            })
            .catch((error) => alert(" Error adding budget: " + error));
    };

    return (
        <div className="ml-65 flex flex-col p-3 min-h-screen">
            <RevealOnScreen>
                <Link
                    to={"/"}
                    className="flex space-x-2 hover:translate-x-2 duration-300 transition"
                >
                    <BiArrowBack className="text-4xl text-indigo-700" />
                    <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-l from-gray-500 to-violet-700">
                        Create Budgets
                    </h1>
                </Link>

                <hr className="my-6 border border-gray-600" />

                <div className="flex justify-center items-center p-3">
                    <form
                        onSubmit={addBudgetHandler}
                        method="post"
                        
                        className="justify-center shadow rounded-2xl px-5 py-7 my-5 bg-white/70"
                    >
                        
                        <div className="flex flex-col justify-start gap-2 mb-3">
                            <label className="text-gray-600">* Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value as Category)}
                                className="border rounded-[10px] p-3 w-full dark:bg-gray-700"
                            >
                                <option value="">Select Category</option>
                                {categoryOptions.slice(0, 7).map((option) => (
                                    <option value={option.value} key={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        
                        <div className="flex flex-col justify-start gap-2 mb-3">
                            <label className="text-gray-600">* Amount</label>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(Number(e.target.value))}
                                placeholder="0.00"
                                className="border rounded-[10px] p-3 w-full dark:bg-gray-700"
                            />
                        </div>

                        
                        <div className="flex flex-col justify-start gap-2 mb-3">
                            <label className="text-gray-600">* Period Type</label>
                            <div className="grid grid-cols-2 gap-4">
                                {["CUSTOM", "WEEKLY", "MONTHLY", "YEARLY"].map((type) => (
                                    <button
                                        type="button"
                                        key={type}
                                        value={type}
                                        onClick={() => setPeriodType(type as Period)}
                                        className={`px-4 py-3 rounded-2xl text-white font-semibold ${periodType === type
                                                ? "bg-indigo-700 shadow-lg scale-105"
                                                : "bg-gray-600 hover:bg-gray-700"
                                            } transition-transform`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Start Date
                                </label>
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    disabled={periodType !== "CUSTOM"}
                                    className={`w-full border rounded-lg px-3 py-2 text-gray-700 ${periodType !== "CUSTOM"
                                            ? "bg-gray-100 cursor-not-allowed"
                                            : ""
                                        }`}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    End Date
                                </label>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    disabled={periodType !== "CUSTOM"}
                                    className={`w-full border rounded-lg px-3 py-2 text-gray-700 ${periodType !== "CUSTOM"
                                            ? "bg-gray-100 cursor-not-allowed"
                                            : ""
                                        }`}
                                />
                            </div>
                        </div>

                        
                        <div className="text-center text-sm text-gray-600 mt-3">
                            <p>
                                <strong>Selected Range:</strong>{" "}
                                {startDate && endDate
                                    ? `${startDate} → ${endDate}`
                                    : "Not selected"}
                            </p>
                        </div>

                        
                        <div className="flex justify-around items-center mt-10">
                            <Link to="/" className="px-4 py-1 rounded-2xl bg-white/80 shadow text-black cursor-pointer hover:scale-102 duration-300">
                                cancel 
                            </Link>
                            <button
                                type="submit"
                                className="px-4 py-1 rounded-2xl shadow text-white bg-violet-600 hover:bg-violet-700 transition duration-300 ease-in-out"
                            >
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </RevealOnScreen>
        </div>
    );
};
