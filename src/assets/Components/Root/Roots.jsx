import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaUser } from "react-icons/fa";

const Roots = () => {
    const link = (
        <>
            <li>
                <NavLink to="/" className={({ isActive }) => 
                    isActive ? "text-black border-2 border-emerald-800 px-5 py-2 font-bold" : "text-black"
                }>Home</NavLink>
            </li>
            <li>
                <NavLink to={"/update"} className="relative text-black px-2 py-1 after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-0 after:bg-green-900 after:transition-all after:duration-500 hover:after:w-full">
                    Update Profile
                </NavLink>
            </li>
            <li>
                <NavLink to="/user" className="relative text-black px-2 py-1 after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-0 after:bg-green-900 after:transition-all after:duration-500 hover:after:w-full">
                    User Profile
                </NavLink>
            </li>
        </>
    );

    return (
        <div className='lg:px-14 mt-3 lg:md:mt-8 md:14 px-2'>
            <header className="lg:p-4 md:p-4 px-2 backdrop-blur-md bg-gray-300/50 block shadow-lg rounded-2xl border border-white/20">
                <div className="container items-center flex justify-between h-16 mx-auto">
                    <ul className="items-stretch gap-5 text-xl font-bold hidden space-x-3 lg:flex">
                        {link}
                    </ul>
                    
                    <div className="flex items-center md:space-x-4">
						<Link to="/user1">
                        <h1 className='bg-green-600 p-2 text-2xl rounded-full'>
                          <FaUser />
                            </h1>
                          </Link>

                        <Link to="/login">
                        <button type="button" className="hidden px-6 py-2 font-semibold rounded lg:block dark:bg-violet-600 dark:text-gray-50">Log in</button>
                           
                        </Link>
                    </div>
                    <button title="Open menu" type="button" className="p-4 lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 dark:text-gray-800">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </header>
        </div>
    );
};

export default Roots;