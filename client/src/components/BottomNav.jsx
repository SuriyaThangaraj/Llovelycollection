import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiTrendingUp, FiGrid, FiShoppingBag, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';

const BottomNav = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const navItems = [
        { name: 'Home', icon: FiHome, path: '/' },
        { name: 'Fwd', icon: FiTrendingUp, path: '/shop?category=new' }, // 'Fwd' implies trends
        { name: 'New', icon: FiGrid, path: '/shop' }, // 'New' or 'Mrow'
        { name: 'Luxe', icon: FiStar, path: '/shop?category=premium' },
        { name: 'Bag', icon: FiShoppingBag, path: '/cart', count: 0 } // Assuming 0 for now or pass prop
    ];

    return (
        <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 pb-1 pt-2 px-6 flex justify-between items-end z-50 md:hidden shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            {navItems.map((item) => (
                <Link to={item.path} key={item.name} className="flex flex-col items-center gap-1 min-w-[3rem]">
                    <div className="relative">
                        <item.icon
                            size={22}
                            className={`transition-colors duration-300 ${isActive(item.path) ? 'text-blue-900 fill-blue-900' : 'text-gray-500'}`}
                            strokeWidth={isActive(item.path) ? 2.5 : 2}
                        />
                        {item.name === 'Bag' && (
                            <span className="absolute -top-1.5 -right-1.5 bg-blue-900 text-white text-[9px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-bold">0</span>
                        )}
                    </div>
                    <span className={`text-[10px] font-medium ${isActive(item.path) ? 'text-blue-900' : 'text-gray-500'}`}>
                        {item.name}
                    </span>
                    {isActive(item.path) && (
                        <motion.div
                            layoutId="bottomNavIndicator"
                            className="h-1 w-8 bg-blue-900 rounded-t-full mt-1 absolute bottom-0"
                        />
                    )}
                </Link>
            ))}
        </div>
    );
};

export default BottomNav;
