import React, { useState } from 'react'
import { LuMenu, LuMinimize2, LuWandSparkles } from "react-icons/lu";
import { Link } from 'react-router';
import { SignedIn, SignedOut, UserButton, useUser } from '@clerk/clerk-react';
import { useClerk } from '@clerk/clerk-react';
import { LuCoins } from "react-icons/lu";
import { useAppContext } from '../context/AppContext';
import { TbInvoice } from "react-icons/tb";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const { openSignIn, openSignUp } = useClerk();
    const { user } = useUser();
    const { credits } = useAppContext();

    const handleLoginClick = () => {
        setIsMenuOpen(false);
        openSignIn({});
    }

    const handleSignUpClick = () => {
        setIsMenuOpen(false);
        openSignUp({});
    }

    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur flex items-center justify-between px-6 py-3">
            {/* Logo and Brand */}
            <Link to="/">
                <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center rounded-full bg-cyan-100 p-2 shadow">
                        <LuWandSparkles size={32} className="text-cyan-500" />
                    </span>
                    <span className="text-2xl font-bold text-cyan-700 tracking-tight">SnapErase.AI</span>
                </div>
            </Link>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center gap-3 font-semibold">
                <SignedOut>
                    <button onClick={handleLoginClick} className="px-5 py-2 rounded-lg border border-gray-200 text-cyan-700 hover:bg-cyan-50 hover:border-cyan-300 transition">
                        Login
                    </button>
                    <button onClick={handleSignUpClick} className="px-5 py-2 rounded-lg bg-cyan-600 text-white hover:bg-cyan-700 shadow transition">
                        Sign Up
                    </button>
                </SignedOut>
                <SignedIn>
                    <div className="flex items-center gap-1">
                        <div>
                            <Link to="/orders" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-100 text-cyan-700 hover:bg-cyan-200 transition">
                                <TbInvoice size={20} />
                                <span>Orders</span>
                            </Link>
                        </div>

                        <div className="bg-amber-100 px-4 py-2 rounded-lg flex items-center text-amber-600 font-medium mx-6">
                            <LuCoins className='inline text-amber-500 mr-3' size={20} />
                            <span>Credits {credits}</span>
                        </div>

                        <span className="text-lg font-medium flex items-center text-cyan-700">
                            Hi, {user?.firstName ? user.firstName : "Snapper"}
                        </span>
                        <div className='h-fit w-fit rounded-full border-3 border-gray-200 p-1 flex items-center justify-center'>
                            <UserButton />
                        </div>
                    </div>
                </SignedIn>
            </div>

            {/* Hamburger Toggle Icons */}
            <div className="md:hidden">
                {isMenuOpen ? (
                    <LuMinimize2 onClick={() => setIsMenuOpen(false)} className="cursor-pointer text-cyan-600" size={28} />
                ) : (
                    <LuMenu onClick={() => setIsMenuOpen(true)} className="cursor-pointer text-cyan-600" size={28} />
                )}
            </div>

            {/* Animated Mobile Menu */}
            <div className={`
                absolute top-20 right-5 bg-white px-6 py-6 rounded-2xl shadow-2xl border border-gray-200 md:hidden flex flex-col items-start gap-4
                transition-all duration-300 ease-in-out
                ${isMenuOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}
            `}>
                <SignedOut>
                    <button onClick={handleLoginClick} className="w-full px-7 py-2 rounded-lg border border-gray-200 text-cyan-700 hover:bg-cyan-50 hover:border-cyan-300 transition">
                        Login
                    </button>
                    <button onClick={handleSignUpClick} className="w-full px-7 py-2 rounded-lg bg-cyan-600 text-white hover:bg-cyan-700 shadow transition">
                        Sign Up
                    </button>
                </SignedOut>
                <SignedIn>
                    <div className="flex flex-col items-center gap-4 w-full">
                        <span className="text-lg font-medium flex items-center text-cyan-700">
                            Hi, {user?.firstName ? user.firstName : "Snapper"}
                        </span>
                        <div className='h-fit w-fit rounded-full border-3 border-gray-200 p-1 flex items-center justify-center mb-2'>
                            <UserButton />
                        </div>
                        <div className="bg-amber-100 px-4 py-2 rounded-lg flex items-center text-amber-600 font-medium">
                            <span>Credits {credits}</span>
                            <LuCoins className='inline text-amber-500 ml-1' size={18} />
                        </div>
                        <Link to="/orders" className="w-full px-4 py-2 rounded-lg bg-cyan-100 text-cyan-700 hover:bg-cyan-200 transition flex items-center justify-center gap-2">
                            <TbInvoice size={20} />
                            <span>Orders</span>
                        </Link>
                    </div>
                </SignedIn>
            </div>
        </nav>
    )
}

export default Navbar
