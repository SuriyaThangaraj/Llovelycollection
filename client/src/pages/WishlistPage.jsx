import React from 'react';
import { FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
    return (
        <div className="max-w-4xl mx-auto py-10 px-4 text-center">
            <h1 className="text-3xl font-serif font-bold text-blue-900 mb-4">My Wishlist</h1>
            <div className="py-16 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-blue-900">
                    <FiHeart size={30} />
                </div>
                <h2 className="text-xl font-medium text-gray-900 mb-2">Your wishlist is empty</h2>
                <p className="text-gray-500 mb-6">Save items you love to buy later.</p>
                <Link to="/shop" className="inline-block bg-blue-900 text-white px-8 py-3 rounded hover:bg-blue-950 transition-colors">
                    Start Shopping
                </Link>
            </div>
        </div>
    );
};

export default WishlistPage;
