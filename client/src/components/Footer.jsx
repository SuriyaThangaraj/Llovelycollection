import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white text-black border-t border-gray-100 py-16">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-6">
                    <Link to="/" className="text-2xl font-serif font-bold tracking-tight block">
                        LOVELY<span className="text-blue-600">.</span>
                    </Link>
                    <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                        Curating the finest fashion for the modern era. Where style meets substance, and elegance is a way of life.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold text-sm tracking-widest uppercase mb-6">Collections</h4>
                    <ul className="space-y-4 text-sm text-gray-500">
                        <li><Link to="/shop?category=new" className="hover:text-black transition-colors">New Arrivals</Link></li>
                        <li><Link to="/shop?category=linen" className="hover:text-black transition-colors">Linen</Link></li>
                        <li><Link to="/shop?category=corduroy" className="hover:text-black transition-colors">Corduroy</Link></li>
                        <li><Link to="/shop?category=streetwear" className="hover:text-black transition-colors">Streetwear</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-sm tracking-widest uppercase mb-6">Support</h4>
                    <ul className="space-y-4 text-sm text-gray-500">
                        <li><Link to="/about" className="hover:text-black transition-colors">About Us</Link></li>
                        <li><Link to="/contact" className="hover:text-black transition-colors">Contact</Link></li>
                        <li><Link to="/shipping" className="hover:text-black transition-colors">Shipping & Returns</Link></li>
                        <li><Link to="/privacy" className="hover:text-black transition-colors">Privacy Policy</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-sm tracking-widest uppercase mb-6">Newsletter</h4>
                    <p className="text-gray-500 text-sm mb-4">Be the first to know about new collections.</p>
                    <form className="flex flex-col space-y-3">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="bg-gray-50 border border-gray-200 text-black px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
                        />
                        <button className="bg-black text-white px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors">
                            Sign Up
                        </button>
                    </form>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
                <p>&copy; {new Date().getFullYear()} Lovely Collection. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-black transition-colors">Instagram</a>
                    <a href="#" className="hover:text-black transition-colors">Twitter</a>
                    <a href="#" className="hover:text-black transition-colors">Pinterest</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
