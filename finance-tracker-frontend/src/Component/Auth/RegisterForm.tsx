import { useState } from "react";
import "./FormStyles.css"; // Import the CSS file
import { getUserId, loginApiCall, registerApiCall, setLoginUserName, setToken } from "../../Serivce/AuthService";
import { currencyOptions, type Currency, type RegisterDto } from "../../Dto/RegisterDto";
import { FaLock, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import { BsCurrencyExchange } from "react-icons/bs";
import type { LoginDto } from "../../Dto/LoginDto";


export const AuthForm = () => {
    const [firstName, setFirstName] = useState<string>("");
    const [lastName, setLastName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [currency, setCurrency] = useState<Currency | "">("");
    const [login , setLogin ] = useState<boolean>(true);
    const [register , setRegister ] = useState<boolean>(false);
    const [animate , setAnimate] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const navigator = useNavigate();

   

    const noAccounted = () => {
           setAnimate(!animate);

        setTimeout(()=> {
            setLogin(!login);
            setRegister(!register);
        },800)
        setTimeout(()=> {
            setAnimate(animate);
           
        },10)
    }
    const accounted = () => {    
            setAnimate(!animate);

        setTimeout(()=> {
            setLogin(!login);
            setRegister(!register);
        },800)
        setTimeout(()=> {
            setAnimate(animate);
            
        },10)
        
    }
   
    const registerHandler = (e: React.FormEvent) => {
        e.preventDefault();
        const register:RegisterDto = {
           firstName,
           lastName,
           email,
           username,
           password,
           currency : currency as Currency   
        }

        registerApiCall(register).then((response) => {
            console.log(response.data);
        }).catch((error) => {
            console.error("There was an error!", error);
        });
        accounted();
        
    }

    const loginHandler = (e: React.FormEvent) => {
        e.preventDefault();
        const login : LoginDto ={
            
            username,
            password
        }

        loginApiCall(login).then(res => {
            setToken(res.data.token);
            setLoginUserName(login.username);
            setUsername("");
            setPassword("");
            navigator("/");
            window.location.reload();
            console.log(res, getUserId());
        })
        .catch(err => {
            setTimeout(() => {
                console.log(err);
                setErrorMessage("Invalid username or password!!!");
            }, 300);
            
        });
        
        
    }
    return (
        <>
        <div className="min-h-screen flex items-center justify-end bg-gray-100 px-10">
            
                <div className="relative md:w-[500px] lg:w-[1000px] md:h-[370px] lg:h-[550px] bg-cyan-500 rounded-2xl shadow-2xl overflow-hidden">
                    {!animate && <div className="animate-overlay bg-gradient-to-r from-blue-400 via-indigo-500 to-indigo-700 w-full"></div>}
                    {/* Register */}
                    {register &&
                            <div id="register" 
                            className="absolute bg-cyan-500 w-[60%] h-full flex justify-center items-center text-center md:block z-2">
                                <form 
                                    className=" p-4 w-full py-[5rem] ">
                                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Registration</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex flex-col text-start">
                                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                            <input
                                                required
                                                type="text"
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                                placeholder="First Name"
                                                className="relative w-full px-4 py-2 bg-cyan-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                                            />
                                            <FaUser className="absolute text-white translate-y-[35px] translate-x-[16rem]" />
                                        </div>
                                        <div className="flex flex-col text-start">
                                            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                            <input
                                                type="text"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                                placeholder="Last Name"
                                                className="w-full px-4 py-2 bg-cyan-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                                            />
                                            <FaUser className="absolute text-white translate-y-[35px] translate-x-[16rem]" />
                                        </div>
                                        <div className="flex flex-col text-start">
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                            <input
                                                required
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="Email"
                                                className="w-full px-4 py-2 bg-cyan-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                                            />
                                            <MdEmail className="absolute text-white translate-y-[35px] translate-x-[16rem]" />
                                        </div>
                                        <div className="flex flex-col text-start">
                                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                                            <input
                                                required
                                                type="text"
                                                value={username}
                                                onChange={(e) => setUsername(e.target.value)}
                                                placeholder="Username"
                                                className="w-full px-4 py-2 bg-cyan-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                                            />
                                            <FaUser className="absolute text-white translate-y-[35px] translate-x-[16rem]" />
                                        </div>
                                        <div className="flex flex-col text-start">
                                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                            <input
                                                required
                                                type="password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Password"
                                                className="w-full px-4 py-2 bg-cyan-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                                            />
                                            <FaLock className="absolute text-white translate-y-[35px] translate-x-[16rem]" />
                                        </div>
                                        <div className="flex flex-col text-start">
                                            <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
                                            <select
                                                name = "currency"
                                                id= 'currecny'
                                                value={currency}
                                                onChange={(e) => setCurrency(e.target.value as Currency)}
                                            className="w-full px-4 py-2 bg-cyan-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                                            >
                                                {currencyOptions.map((option) => (
                                                    <option key={option.value} value={option.value}>
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                            <BsCurrencyExchange className="absolute text-white translate-y-[35px] translate-x-[15rem]" />
                                            <p className="text-gray-600 text-xs mt-1">Pls input put valid currency code</p>
                                        </div>
                                        <button type="submit" onClick={registerHandler}
                                            className="w-full col-span-2 cursor-pointer bg-cyan-700 text-white py-2 rounded-lg hover:bg-cyan-900 transition duration-300 ease-in-out">
                                            Register
                                        </button>
                                    </div>
                                </form>
                            </div> 
                    }
                    
                    {/* Login */}
                    {login &&
                            <div id="login" className="absolute bg-cyan-500 w-[60%] h-full flex flex-col items-center justify-center text-center z-1">
                                <h2 className="text-3xl font-bold text-white text-center">Login</h2>
                                {errorMessage && <p className="text-cyan-600 bg-orange-700 p-2 opacity-50 rounded">{errorMessage}</p>}
                                <form className="w-100 p-2">
                                    <div className="flex flex-col items-center">
                                        <div className="flex flex-col text-start mb-4 w-7/8 relative">
                                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                                            <input required
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                             placeholder="Username" className="w-full px-5 py-2 bg-cyan-600 
                                    rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400" />
                                            <FaUser className="absolute text-white translate-y-[35px] right-1" />
                                        </div>
                                        <div className="flex flex-col text-start mb-4 w-7/8 relative">
                                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                            <input required
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                             placeholder="Password" className="w-full px-4 py-2 bg-cyan-600
                                    rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400" />
                                            <FaLock className="absolute text-white translate-y-[35px] right-1" />
                                        </div>
                                        <button type="submit" onClick={loginHandler}
                                            className="w-7/8 mt-2 cursor-pointer bg-cyan-700 text-white py-2 rounded-lg hover:bg-cyan-900 transition duration-300 ease-in-out">
                                            Login
                                        </button>
                                    </div>
                                </form>
                            </div>
                    }

                    <div id="toggle-box" className="absolute w-[100%] h-full">
                    { register &&
                                <div className="absolute right-0 w-[40%] h-full flex flex-col items-center justify-center px-6 z-2">
                                    <h1 className="text-2xl font-bold text-white text-center">
                                        Hello , Welcom To
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-gray-700"> Personal Finance Manager</span>
                                    </h1>
                                    <p className="text-white text-center mt-4 px-6">Manage your personal finance effectively and efficiently with our user-friendly platform. Track your expenses, set budgets, and achieve your financial goals with ease.</p>

                                    <p className="text-white text-center mt-4 px-6">Already have an account?</p>
                                    <button onClick={() => accounted()}
                                    className="w-3/4 cursor-pointer items-center mt-6 bg-cyan-700 text-white px-6 py-2 rounded-lg hover:bg-cyan-900 transition duration-300 ease-in-out">
                                        Login
                                    </button>
                                </div>
                    }
                        { login &&
                                <div className="absolute right-0 w-[40%] h-full flex flex-col items-center justify-center px-6 z-2">
                                    <h2 className=" lg:text-2xl font-bold text-white text-center">
                                        Hey there !,  Welcom Back from
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-gray-700"> Personal Finance Manager</span>
                                    </h2>
                                    <p className="text-white md:text-[.6rem] lg:text-[1rem] text-center mt-4 lg:px-6 md:px-1">
                                        Let's get you back to managing your personal finances with ease. Log in to access your account and continue tracking your expenses, setting budgets, and achieving your financial goals.
                                    </p>

                                    <p className="text-white text-center mt-4 px-6 lg:text-[1rem] md:text-[.6rem]">Don't have an account?</p>
                                    <button onClick={() => noAccounted()}
                                    className="lg:w-3/4 md:w-2/3 md:text-[.6rem] lg:text-lg  cursor-pointer items-center lg:mt-6 md:mt-3  bg-cyan-700 text-white px-6 lg:py-2 md:py-1.5 rounded-lg hover:bg-cyan-900 transition duration-300 ease-in-out">
                                        Register
                                    </button>
                                </div>
                        }
                    </div>
                        
                </div>
            
        </div>
        </>
    )
};
