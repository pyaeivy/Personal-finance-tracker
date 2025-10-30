
import { Link, NavLink, useNavigate } from "react-router-dom"
import { isLoginIn, logoutApiCall } from "../Serivce/AuthService"
import { BiSolidAnalyse, BiSolidCalculator, BiSolidDashboard, BiSolidWallet } from "react-icons/bi";
import { SiGoogleanalytics, SiGoogletagmanager } from "react-icons/si";
import { RiAccountBoxFill } from "react-icons/ri";
import { LuLogIn, LuLogOut } from "react-icons/lu";


export const NavBar = () => {
    const beLogin = isLoginIn();
    const navigator = useNavigate();

    const logoutHandler = ()=>{
        logoutApiCall();
        navigator("/register");
        window.location.reload();
    }
    const navItemClass = "flex space-x-3 items-center";
    const activeClass = "bg-gray-700 shadow px-[.5rem] flex space-x-3 items-center";
    return (
        <>
            <div className="fixed lg:w-[18vw] md:w-[25vw] min-h-[100vh] bg-gray-800 py-1 md:py-2 lg:py-3">
                <nav className=" flex flex-col items-start">
                    <div className="items-start mx-auto md:mx-2">
                        <div className="flex items-center space-y-1 md:space-y-3">
                            <div className="px-2 py-2 rounded-2xl border border-gray-700 bg-gray-900">
                                <SiGoogletagmanager className="text-4xl md:text-5xl text-indigo-700" />
                            </div>
                            <div className="flex flex-col items-start p-2">
                                <h1>
                                    <span className="text-[1.2rem] md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-violet-700">
                                        Spendee
                                    </span>
                                </h1>
                                <h2 className=" font-semibold md:font-bold text-transparent bg-clip-text bg-gradient-to-l from-gray-300 to-blue-700">
                                    Personal Finance
                                </h2>
                            </div>
                        </div>
                        <h2 className=" font-semibold text-transparent bg-clip-text 
                        bg-gradient-to-l from-gray-300 to-blue-700">Personal Account</h2>
                    </div>
                  
                    <hr  className="w-[100%] my-3 text-white/50"/>
                    <div className="items-start mt-5 mx-5">
                        <div className="flex flex-col space-y-2 font-bold">

                            <NavLink to="/" id="nav-item" 
                            className={({isActive}) => isActive ? ` ${activeClass}` : navItemClass}>
                                <BiSolidDashboard className="text-2xl" />
                                <h2>Dashboard</h2>
                            </NavLink>
                            <NavLink to="/transaction" id="nav-item" 
                                className={({ isActive }) => isActive ? `${activeClass}` : navItemClass}>
                                <BiSolidWallet className="text-2xl" />
                                <h2>Transaction</h2>
                            </NavLink>
                            <NavLink to="/budgets" id="nav-item"
                                className={({ isActive }) => isActive ? `${activeClass}` : navItemClass}>
                                <BiSolidAnalyse className="text-2xl" />
                                <h2>Budgets</h2>
                            </NavLink>
                            <NavLink to="/calculator" id="nav-item" 
                                className={({ isActive }) => isActive ? `${activeClass}` : navItemClass}>
                                <BiSolidCalculator className="text-2xl" />
                                <h2>Calculator</h2>
                            </NavLink>
                            <NavLink to="/analytics" id="nav-item"
                                className={({ isActive }) => isActive ? `${activeClass}` : navItemClass}>
                                <SiGoogleanalytics className="text-2xl" />
                                <h2>Analytics</h2>
                            </NavLink>
                            
                            
                            <NavLink to="/profile" id="nav-item" 
                                className={({ isActive }) => isActive ? `${activeClass}` : navItemClass}>
                                <RiAccountBoxFill className="text-2xl" />
                                <h2>Profile</h2>
                            </NavLink>
                            <br className="w-[100%] text-white"/>
                            {beLogin ? <Link to={"/"} onClick={logoutHandler} id="nav-item" className="flex space-x-3 items-center">
                            <LuLogOut className="text-2xl" />
                            <h2>Logout</h2>
                            </Link> 
                            :
                             <Link to={"/register"} id="nav-item" className="flex space-x-3 items-center">
                            <LuLogIn className="text-2xl" />
                            <h2>Login</h2>
                            </Link>}
                        </div>
                    </div>
                    
                    
                </nav>
        </div>
           
        </>
    )
}