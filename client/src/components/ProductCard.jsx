import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { UPLOAD_URL } from '../config';

const ProductCard = ({ product }) => {
    const [isLiked, setIsLiked] = useState(false);

    // Helper to determine image source
    const getImageSrc = (img) => {
        if (!img) return 'https://via.placeholder.com/300';
        if (img.startsWith('http')) return img;
        if (img.startsWith('/uploads')) return `${UPLOAD_URL}${img}`;
        return img;
    };

    return (
        <div className="bg-white rounded-lg border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 relative group">
            {/* Wishlist Button (Heart) */}
            <button
                onClick={(e) => {
                    e.preventDefault();
                    setIsLiked(!isLiked);
                }}
                className="absolute top-2 right-2 z-10 bg-white/80 p-1.5 rounded-full shadow-sm"
            >
                <FiHeart
                    size={18}
                    className={`${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                />
            </button>

            <Link to={`/product/${product._id}`} className="block">
                {/* Image Container - Aspect Ratio 4:5 for fashion feel */}
                <div className="aspect-[4/5] overflow-hidden bg-gray-100">
                    <img
                        src={getImageSrc(product.image)}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Details */}
                <div className="p-3">
                    <h3 className="text-sm text-gray-700 font-medium truncate mb-1">
                        {product.name}
                    </h3>

                    <div className="flex items-center gap-2 mt-1">
                        {/* Current Price */}
                        <span className="text-lg font-bold text-navy-900">
                            ₹{product.price}
                        </span>

                        {/* Original Price (MRP) */}
                        {product.mrp > product.price && (
                            <span className="text-xs text-gray-400 line-through">
                                ₹{product.mrp}
                            </span>
                        )}

                        {/* Discount Percentage */}
                        {product.discount > 0 && (
                            <span className="text-xs font-semibold text-green-600">
                                {product.discount}% off
                            </span>
                        )}
                    </div>

                    {/* Stock Status */}
                    {product.countInStock === 0 ? (
                        <p className="text-xs text-red-500 font-medium mt-1">Out of Stock</p>
                    ) : product.countInStock < 10 ? (
                        <p className="text-xs text-orange-500 font-medium mt-1">Only {product.countInStock} left!</p>
                    ) : null}
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;
