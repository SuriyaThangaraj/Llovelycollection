import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

const CartPage = () => {
    const { cartItems, removeFromCart, addToCart, clearCart } = useCart(); // Assuming addToCart can be used to update qty too
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);
    const tax = (subtotal * 0.15).toFixed(2);
    const total = (Number(subtotal) + Number(tax)).toFixed(2);

    const handleCheckout = () => {
        // In a real app, check auth here
        alert('Proceeding to checkout...');
        // navigate('/checkout');
    };

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
                <div className="bg-gray-100 p-6 rounded-full mb-4">
                    <FiShoppingBag size={48} className="text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
                <Link to="/shop" className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {cartItems.map((item) => (
                        <motion.div
                            key={item._id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100"
                        >
                            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md" />

                            <div className="flex-1 ml-6">
                                <div className="flex justify-between items-start mb-2">
                                    <Link to={`/product/${item._id}`} className="font-semibold text-lg hover:text-pink-600 transition-colors">
                                        {item.name}
                                    </Link>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="text-gray-400 hover:text-blue-600 transition-colors p-2"
                                    >
                                        <FiTrash2 />
                                    </button>
                                </div>

                                <p className="text-sm text-gray-500 mb-2">{item.brand}</p>

                                <div className="flex justify-between items-center mt-4">
                                    <div className="flex items-center border border-gray-300 rounded-lg">
                                        <button
                                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                            onClick={() => addToCart(item, Math.max(1, item.qty - 1))}
                                        >
                                            -
                                        </button>
                                        <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                                        <button
                                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                            onClick={() => addToCart(item, Math.min(item.countInStock, item.qty + 1))}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <span className="font-bold text-lg">${(item.price * item.qty).toFixed(2)}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    <button onClick={clearCart} className="text-blue-600 text-sm font-medium hover:underline">
                        Clear Cart
                    </button>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-50 p-6 rounded-2xl sticky top-24">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${subtotal}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (15%)</span>
                                <span>${tax}</span>
                            </div>
                            <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>${total}</span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full bg-black text-white py-3 rounded-full font-bold hover:bg-gray-800 transition-colors flex items-center justify-center"
                        >
                            Checkout <FiArrowRight className="ml-2" />
                        </button>

                        <div className="mt-8 text-xs text-gray-500 text-center">
                            Secure Checkout - 30 Day Returns - Free Shipping over $200
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
