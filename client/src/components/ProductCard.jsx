import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
        >
            <Link to={`/product/${product._id}`} className="block relative overflow-hidden aspect-[3/4]">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Quick Add Button */}
                <button className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-lg translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-blue-600 hover:text-white">
                    <FiShoppingBag size={20} />
                </button>
            </Link>

            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{product.brand}</p>
                        <Link to={`/product/${product._id}`}>
                            <h3 className="font-semibold text-lg text-gray-900 leading-tight hover:text-blue-700 transition-colors">{product.name}</h3>
                        </Link>
                    </div>
                    <span className="font-bold text-lg">${product.price}</span>
                </div>

                <div className="flex items-center text-yellow-400 text-sm">
                    <FiStar className="fill-current" />
                    <span className="ml-1 text-gray-600">
                        {product.rating} ({product.numReviews} reviews)
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
