import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import products from '../data/products';
import { FiStar, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const ProductPage = () => {
    const { id } = useParams();
    const product = products.find((p) => p._id === id);
    const [qty, setQty] = useState(1);
    const { addToCart } = useCart();

    if (!product) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
                <Link to="/shop" className="text-pink-600 hover:underline">Go Back to Shop</Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            <Link to="/shop" className="inline-flex items-center text-gray-500 hover:text-black mb-8 transition-colors">
                <FiArrowLeft className="mr-2" /> Back to Shop
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                {/* Product Image */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-3xl overflow-hidden bg-gray-100"
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover aspect-[3/4]"
                    />
                </motion.div>

                {/* Product Info */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="mb-8">
                        <p className="text-sm text-gray-500 uppercase tracking-widest mb-2">{product.brand}</p>
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>

                        <div className="flex items-center space-x-4 mb-6">
                            <div className="flex items-center text-yellow-400">
                                <FiStar className="fill-current" />
                                <span className="ml-1 text-gray-600 font-medium">
                                    {product.rating} ({product.numReviews} reviews)
                                </span>
                            </div>
                            <span className="text-gray-300">|</span>
                            <span className={`text-sm ${product.countInStock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>

                        <div className="text-3xl font-bold text-gray-900 mb-6">${product.price}</div>

                        <p className="text-gray-600 leading-relaxed mb-8">
                            {product.description}
                        </p>
                    </div>

                    <div className="border-t border-gray-100 pt-8 mb-8">
                        {product.countInStock > 0 && (
                            <div className="flex items-center space-x-6 mb-8">
                                <label htmlFor="qty" className="font-medium text-gray-900">Quantity</label>
                                <div className="flex items-center border border-gray-300 rounded-lg">
                                    <button
                                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                        onClick={() => setQty(Math.max(1, qty - 1))}
                                    >
                                        -
                                    </button>
                                    <span className="w-10 text-center font-medium">{qty}</span>
                                    <button
                                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                        onClick={() => setQty(Math.min(product.countInStock, qty + 1))}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        )}

                        <button
                            disabled={product.countInStock === 0}
                            className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                            onClick={() => {
                                addToCart(product, qty);
                                alert(`Added ${qty} ${product.name} to cart`);
                            }}
                        >
                            <FiShoppingBag />
                            <span>{product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductPage;
