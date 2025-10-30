import { BiArrowBack, BiCalculator, BiCopy } from "react-icons/bi"
import { RevealOnScreen } from "./RevalOnScreen"
import { Link } from "react-router-dom"
import { useEffect, useState } from "react";
import { FiDelete } from "react-icons/fi";
import { FcMoneyTransfer } from "react-icons/fc";
import { GiCash } from "react-icons/gi";

export const Calculator = () =>{
    const [input, setInput] = useState<string>("0");
    const [history, setHistory] = useState<string[]>([]);

    
    useEffect(() => {
        const saved = localStorage.getItem("calcHistory");
        if (saved) setHistory(JSON.parse(saved));
    }, []);

    
    useEffect(() => {
        localStorage.setItem("calcHistory", JSON.stringify(history));
    }, [history]);
    const handleClick = (value: string) => {
        setInput((prev) => {
            if (prev === "0" && value !== ".") return value;
            return prev + value;
        });
    };

    const handleClear = () => setInput("0");

    const handleBackspace = () => {
        setInput((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
    };

    const handleCalculate = () => {
        try {
            const expression = input.replace(/÷/g, "/").replace(/×/g, "*");
            const result = new Function("return " + expression)();

            const record = `${input} = ${result}`;

            setHistory((prev) => {
                const updated = [record, ...prev];
                return updated.slice(0, 10);
            });

            setInput(String(result));
        } catch {
            setInput("Error");
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(input);
        alert("Copied to clipboard");
    };

    const buttons = [
        ["7", "8", "9", "×"],
        ["4", "5", "6", "-"],
        ["1", "2", "3", "+"],
        ["0", ".", "=", "÷"],
    ];
    return (
        <>
        <div className="ml-65 flex flex-col min-h-screen ">
            <RevealOnScreen>

                <Link to={"/"} className="flex p-5 w-full space-x-3 items-center">
                    <span>
                        <BiArrowBack className="text-3xl text-gray-600 hover:translate-x-2 duration-300" />
                    </span>
                    <span className="flex flex-col items-start">
                        <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-violet-600 to-gray-600 bg-clip-text">Calculator</span>
                        <p className="text-gray-500 font-semibold">Quick function for your financial plannings</p>
                    </span>
                </Link>
                <hr className="my-4 border border-gray-300" />
                    <div className="flex items-center py-3 px-7 justify-evenly">
                        <div className=" bg-white w-[40%] rounded-2xl shadow-lg px-4 py-5">
                            <div className="flex justify-between items-center mb-3">
                                <div className="flex items-center gap-2 text-blue-600 font-semibold text-lg">
                                    <BiCalculator className="w-5 h-5" />
                                    Calculator
                                </div>
                                <button onClick={handleClear} className="text-cyan-500 font-semibold hover:text-red-500 text-sm cursor-pointer">
                                    Clear All
                                </button>
                            </div>

                            <div className="bg-[#0c1222] text-white text-right text-3xl font-mono p-7 rounded-xl relative overflow-hidden">
                                <span>{input}</span>
                                <div className="absolute right-4 bottom-2 flex gap-2 text-sm text-gray-400">
                                    <button onClick={handleCopy} className="hover:text-white flex items-center gap-1">
                                        <BiCopy className="w-4 h-4" /> Copy
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-4 gap-3 mt-4">
                                <button
                                    onClick={handleClear}
                                    className="col-span-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl shadow"
                                >
                                    Clear
                                </button>
                                <button
                                    onClick={handleBackspace}
                                    className="bg-gray-300 hover:bg-gray-400 text-black font-semibold py-3 rounded-xl shadow flex items-center justify-center"
                                >
                                    <FiDelete className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => handleClick("÷")}
                                    className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl shadow"
                                >
                                    ÷
                                </button>

                                {buttons.flat().map((btn) => (
                                    <button
                                        key={btn}
                                        onClick={() =>
                                            btn === "=" ? handleCalculate() : handleClick(btn)
                                        }
                                        className={`py-3 rounded-xl shadow text-lg text-gray-600 font-semibold ${btn === "="
                                            ? "bg-green-500 hover:bg-green-600 text-white"
                                            : ["+", "-", "×", "÷"].includes(btn)
                                                ? "bg-blue-500 hover:bg-blue-600 text-white"
                                                : "bg-gray-100 hover:bg-gray-200"
                                            }`}
                                    >
                                        {btn}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="flex flex-col p-6 shadow rounded-2xl my-2 bg-white w-[90%]">
                                <h1 className="font-bold text-2xl text-black ">Quick Actions</h1>
                                <p className="text-gray-500 font-semibold">Create transactions with calculated amount</p>
                                <hr  className="my-2 border border-gray-200"/>
                                <div className="flex flex-col gap-2">
                                    <Link to={"/add-transaction"} className="flex btn btn-soft btn-primary rounded-2xl shadow">
                                        <FcMoneyTransfer className="text-2xl "/>
                                        <span className="font-semibold">Add Transaction</span>
                                    </Link>
                                    <Link to={"/add-transaction"} className="flex btn btn-soft btn-error rounded-2xl shadow">
                                        <GiCash className="text-2xl "/>
                                        <span className="font-semibold ">Add Expense</span>
                                    </Link>
                                </div>
                            </span>
                            <span className="shadow rounded-2xl bg-white flex flex-col p-5 my-2 w-[90%]">
                                <h1 className="text-black font-bold text-2xl">History</h1>
                                <p className="text-black text-muted">Recent Calculations</p>
                                <hr  className="my-2 border border-gray-100"/>
                                <div className="flex flex-col space-y-1">
                                    {history.length > 0 && (
                                        <ul className="text-sm text-gray-700 max-h-40 overflow-y-auto space-y-1">
                                            {history.map((item, index) => (
                                                <li key={index.toString()} className="flex justify-between">
                                                    <span>{item.toString()}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </span>
                        </div>
                    </div>
            </RevealOnScreen>
        </div>
        </>
    )
}