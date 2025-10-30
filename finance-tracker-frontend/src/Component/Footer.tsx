import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaTelegram } from "react-icons/fa";

export const Footer =() => {
    return (
        <footer className="bg-gray-100 border-t border-gray-300 ml-65">
            <div className="sm:flex sm:flex-col md:flex-col justify-around items-center p-3 max-w-7xl mx-auto space-y-4 md:space-y-0 ">
                <div className="px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-5 md:w-[100%]">
                    
                    <div className="flex flex-col space-y-4 text-gray-700">
                        <a href="#" className="hover:text-blue-600">Spendee Premium</a>
                        <a href="#" className="hover:text-blue-600">Spendee Plus</a>
                        <a href="#" className="hover:text-blue-600">Bank connection</a>
                        <a href="#" className="hover:text-blue-600">Security</a>
                        <a href="#" className="hover:text-blue-600">Help</a>

                    </div>

                    
                    <div className="flex flex-col space-y-4 text-gray-700">
                        <a href="#" className="hover:text-blue-600">Community</a>
                        <a href="#" className="hover:text-blue-600">Blog</a>
                        <a href="#" className="hover:text-blue-600">Contact us</a>
                        <a href="#" className="hover:text-blue-600">Careers</a>
                        <a href="#" className="hover:text-blue-600">Press</a>

                    </div>

                    
                    <div className="flex flex-col space-y-4 text-gray-700">
                        <a href="#" className="hover:text-blue-600">Terms of use</a>
                        <a href="#" className="hover:text-blue-600">Privacy policy</a>
                        <a href="#" className="hover:text-blue-600">Cookies policy</a>
                        <a href="#" className="hover:text-blue-600">About us</a>
                        <a href="#" className="hover:text-blue-600">API</a>

                    </div>
                    <div className="flex flex-col space-y-4 text-gray-700">
                        <a href="#" className="hover:text-blue-600">Jobs</a>
                        <a href="#" className="hover:text-blue-600">Privacy</a>
                        <a href="#" className="hover:text-blue-600">Terms</a>
                        <a href="#" className="hover:text-blue-600">Directory</a>
                        <a href="#" className="hover:text-blue-600">Language</a>
                    </div>
                </div>
                <div>
                    <div className="flex space-x-3 ">
                        <a href="#" className="flex items-center bg-white space-x-2
                     text-black px-3 h-15 w-53 rounded-xl shadow-[0_0_5px_2px_rgba(0,0,0,0.1)] hover:shadow-none duration-300 transition">
                            <img src="/image/apple.jpg" alt="App Store" className="h-10 rounded-full" />
                            <div className="flex flex-col">
                                <p className="text-sm">Download on the</p>
                                <p className="font-bold text-2xl">App Store</p>
                            </div>
                        </a>
                        <a href="#" className="flex items-center bg-white space-x-2
                     text-black px-3 h-15 w-53  rounded-xl shadow-[0_0_5px_2px_rgba(0,0,0,0.1)] hover:shadow-none duration-300 transition">
                            <img src="/image/Gplay.jpg" alt="Google PlayStore" className="h-10 rounded-full" />
                            <div className="flex flex-col">
                                <p className="text-sm">Get it on</p>
                                <p className="font-bold text-2xl">Google Play</p>
                            </div>
                        </a>
                        <a href="#" className="flex items-center bg-white space-x-2
                     text-black px-3 h-15 w-53 rounded-xl shadow-[0_0_5px_2px_rgba(0,0,0,0.1)] hover:shadow-none duration-300 transition">
                            <img src="/image/web.jpg" alt="App Store" className="h-10 rounded-full" />
                            <div className="flex flex-col">
                                <p className="text-sm">Use it on your</p>
                                <p className="font-bold text-2xl">Browser</p>
                            </div>
                        </a>
                        <a href="#" className="flex items-center bg-white space-x-2
                     text-black px-3 h-15 w-53 rounded-xl shadow-[0_0_5px_2px_rgba(0,0,0,0.1)] hover:shadow-none duration-300 transition">
                            <img src="/image/Microsoft.jpg" alt="Microsoft Store" className="h-10 rounded-full" />
                            <div className="flex flex-col">
                                <p className="text-sm">Get it on your</p>
                                <p className="font-bold text-2xl">Microsoft</p>
                            </div>
                        </a>
                        
                    </div>
                    <div className="flex space-x-4 text-gray-600 text-xl mt-4 justify-around ">
                        <a href="#"
                            className="rounded-full hover:text-blue-600 duration-300 transition">
                            <FaFacebook size={30} />
                        </a>
                        <a href="#" className="hover:text-blue-400 text-shadow-2xs"><FaTwitter size={30} /></a>
                        <a href="#" className="hover:text-pink-500"><FaInstagram size={30} /></a>
                        <a href="#" className="hover:text-blue-600"><FaLinkedin size={30} /></a>
                        <a href="#" className="hover:text-red-600"><FaTelegram size={30} /></a>
                    </div>
                </div>
                
                
            </div>
            

            <div className="border-t border-gray-300 mt-6">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0">

                    {/* Copyright */}
                    <p className="text-gray-500 text-sm text-center md:text-left">
                        Copyright 2018 SPENDEE a.s. | All Rights Reserved | Spendee is made
                        with <span className="text-red-500">❤</span> in Prague
                    </p>

                  
                    

                    
                    
                </div>
            </div>
        </footer>
    );
}
