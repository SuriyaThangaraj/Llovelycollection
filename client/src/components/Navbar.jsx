import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiUser, FiMenu, FiX, FiSearch, FiHeart, FiBell, FiGrid, FiMapPin, FiBox, FiHelpCircle, FiPhone, FiLogOut, FiHome, FiFileText } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { currentUser, logout } = useAuth();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className="relative w-full z-50">
            {/* Top Main Bar: Fixed (Logo, Icons, Menu) */}
            <div className={`fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}>
                <div className="container mx-auto px-4 py-3 relative flex justify-between items-center h-16">

                    {/* Mobile: Menu Button (Left) */}
                    <div className="md:hidden flex items-center z-20">
                        <button
                            className="p-1 text-blue-900"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>

                    {/* Centered Logo (Absolute Center for both Mobile & Desktop) */}
                    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                        <Link to="/" className="block">
                            <motion.img
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                src="/images/logo.png"
                                alt="Lovely Collection"
                                className="h-28 md:h-64 w-auto object-contain"
                            />
                        </Link>
                    </div>

                    {/* Right Icons (Search, User, Cart, etc.) */}
                    <div className="flex items-center gap-4 z-20">
                        {/* Search Icon (Toggles Search Bar) */}
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="text-blue-900 hover:text-blue-700 transition"
                        >
                            {isSearchOpen ? <FiX size={22} /> : <FiSearch size={22} />}
                        </button>

                        {/* Desktop Icons */}
                        <div className="hidden md:flex items-center gap-6">
                            <Link to={currentUser ? "/account" : "/login"} className="flex flex-col items-center group hover:text-blue-900 transition-colors">
                                <FiUser size={22} strokeWidth={1.5} />
                            </Link>

                            <div className="flex flex-col items-center cursor-pointer group hover:text-blue-900 transition-colors">
                                <FiHeart size={22} strokeWidth={1.5} />
                            </div>

                            <Link to="/cart" className="relative group hover:text-blue-900 transition-colors">
                                <FiShoppingBag size={22} strokeWidth={1.5} />
                                <span className="absolute -top-1.5 -right-1.5 bg-blue-900 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold border border-white">0</span>
                            </Link>
                        </div>

                        {/* Mobile Icons */}
                        <div className="flex md:hidden items-center gap-3 text-blue-900">
                            <Link to="/cart" className="relative">
                                <FiShoppingBag size={20} strokeWidth={1.5} />
                                <span className="absolute -top-1 -right-1 bg-blue-900 text-white text-[9px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-bold border border-white">0</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Collapsible Search Bar (Appears when Search Icon is clicked) */}
                <AnimatePresence>
                    {isSearchOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0, y: -10 }}
                            animate={{ height: 'auto', opacity: 1, y: 0 }}
                            exit={{ height: 0, opacity: 0, y: -10 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="bg-white border-b border-gray-100 overflow-hidden shadow-inner absolute top-full left-0 w-full z-40"
                        >
                            <div className="container mx-auto px-4 py-4 flex justify-center">
                                <div className="relative w-full max-w-2xl transform transition-all">
                                    <input
                                        type="text"
                                        placeholder="Search for everything at Lovely Collection..."
                                        className="w-full bg-gray-50 border border-gray-200 rounded-full py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-blue-900 focus:bg-white transition-all shadow-sm"
                                        autoFocus
                                    />
                                    <FiSearch className="absolute left-4 top-3.5 text-gray-400" size={20} />
                                    <button
                                        onClick={() => setIsSearchOpen(false)}
                                        className="absolute right-3 top-2.5 p-1 text-gray-400 hover:text-gray-600 md:hidden"
                                    >
                                        <FiX size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Desktop: Category Navigation Bar (Inside Fixed Header) */}
                <div className="hidden md:block border-t border-gray-100 bg-white/80 backdrop-blur-md">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-center space-x-12 py-3 text-sm font-semibold uppercase tracking-wider text-gray-700">
                            <Link to="/shop?category=new" className="hover:text-blue-900 transition-colors hover:border-b-2 hover:border-blue-900 pb-0.5 border-b-2 border-transparent">New Arrivals</Link>
                            <Link to="/shop?category=linen" className="hover:text-blue-900 transition-colors hover:border-b-2 hover:border-blue-900 pb-0.5 border-b-2 border-transparent">Linen</Link>
                            <Link to="/shop?category=corduroy" className="hover:text-blue-900 transition-colors hover:border-b-2 hover:border-blue-900 pb-0.5 border-b-2 border-transparent">Corduroy</Link>
                            <Link to="/shop" className="hover:text-blue-900 transition-colors hover:border-b-2 hover:border-blue-900 pb-0.5 border-b-2 border-transparent">All Collections</Link>
                            <Link to="/shop?category=streetwear" className="hover:text-blue-900 transition-colors hover:border-b-2 hover:border-blue-900 pb-0.5 border-b-2 border-transparent text-blue-900">Sale</Link>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Overlay - INSIDE Fixed Header to drop down correctly */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'calc(100vh - 100%)' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 overflow-y-auto pb-20 shadow-xl"
                        >
                            <div className="flex flex-col min-h-full">
                                {/* Mobile User Greeting */}
                                <div className="bg-gray-50 p-6 border-b border-gray-100">
                                    <h3 className="text-lg font-serif font-bold text-gray-800 mb-1">
                                        {currentUser ? `Welcome Back!` : 'Welcome to Lovely Collection'}
                                    </h3>
                                    <p className="text-sm text-gray-500 mb-4">Discover the best fashion trends.</p>
                                    {!currentUser && (
                                        <div className="flex gap-3">
                                            <Link to="/login" onClick={() => setIsOpen(false)} className="flex-1 text-center py-2 bg-white border border-gray-300 rounded text-sm font-medium hover:border-blue-900 transition-colors">Login</Link>
                                            <Link to="/register" onClick={() => setIsOpen(false)} className="flex-1 text-center py-2 bg-blue-900 text-white rounded text-sm font-medium hover:bg-blue-950 transition-colors">Register</Link>
                                        </div>
                                    )}
                                </div>

                                {/* Mobile Navigation Links */}
                                <div className="px-6 py-6 space-y-2 flex flex-col text-sm font-medium text-gray-700">
                                    {[
                                        { name: 'Account Profile', path: '/account', icon: FiUser },
                                        { name: 'Home Page', path: '/', icon: FiHome },
                                        { name: 'Orders', path: '/orders', icon: FiBox },
                                        { name: 'Liked List', path: '/wishlist', icon: FiHeart },
                                        { name: 'Terms & Conditions', path: '/terms', icon: FiFileText },
                                        { name: 'Shop', path: '/shop', icon: FiShoppingBag },
                                        { name: 'Customer Support', path: '/support', icon: FiHelpCircle },
                                        { name: 'Contact Us', path: '/contact', icon: FiPhone },
                                    ].map((item) => (
                                        <Link
                                            key={item.name}
                                            to={item.path}
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center gap-4 py-3 px-2 hover:bg-blue-50 hover:text-blue-900 rounded-lg transition-colors"
                                        >
                                            <item.icon size={20} className="text-gray-400" group-hover />
                                            <span>{item.name}</span>
                                        </Link>
                                    ))}

                                    {currentUser && (
                                        <div className="border-t border-gray-100 pt-4 mt-2">
                                            <button
                                                onClick={() => { logout(); setIsOpen(false); }}
                                                className="flex items-center gap-4 py-3 px-2 w-full text-left hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors text-red-600"
                                            >
                                                <FiLogOut size={20} />
                                                <span>Log Out</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            {/* SPACER for Mobile Header Height (prevents overlap) */}
            <div className="h-[70px] md:h-[130px]"></div>
        </nav>
    );
};

export default Navbar;
