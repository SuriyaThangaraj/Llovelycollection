import React from 'react';
import { FiUser, FiBox, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const AccountPage = () => {
    const { currentUser, logout } = useAuth();

    return (
        <div className="max-w-2xl mx-auto py-10 px-4">
            <h1 className="text-3xl font-serif font-bold text-blue-900 mb-8">My Account</h1>

            {currentUser ? (
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-900 text-2xl font-bold">
                            {currentUser.name ? currentUser.name[0].toUpperCase() : <FiUser />}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">{currentUser.name}</h2>
                            <p className="text-gray-500">{currentUser.email}</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors cursor-pointer">
                            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                                <FiBox className="text-blue-900" /> Orders
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">Check your order status and history</p>
                        </div>
                        {/* More sections can go here */}
                    </div>

                    <button
                        onClick={logout}
                        className="mt-8 flex items-center gap-2 text-red-600 hover:text-red-800 font-medium"
                    >
                        <FiLogOut /> Log Out
                    </button>
                </div>
            ) : (
                <div className="text-center py-10">
                    <p className="text-gray-600 mb-6">Please log in to view your account details.</p>
                    <Link to="/login" className="bg-blue-900 text-white px-8 py-3 rounded hover:bg-blue-950 transition-colors">
                        Login Now
                    </Link>
                </div>
            )}
        </div>
    );
};

export default AccountPage;
