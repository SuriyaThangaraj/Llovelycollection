import React from 'react';
import { Link } from 'react-router-dom';
import { API_URL, UPLOAD_URL } from '../config';

const CategoryCircles = ({ categories = [] }) => {
    // Helper to get image URL
    const getImageUrl = (image) => {
        if (!image) return 'https://via.placeholder.com/150';
        if (image.startsWith('http')) return image;
        if (image.startsWith('/uploads')) return `${UPLOAD_URL}${image}`;
        return image;
    };

    if (categories.length === 0) {
        return null;
    }

    return (
        <div className="bg-white py-4 overflow-x-auto scrollbar-hide">
            {/* Added 'justify-center' to center items if there are few */}
            <div className="flex space-x-6 px-4 min-w-max md:justify-center">
                {categories.map((cat, index) => (
                    <Link to={cat.link || '/shop'} key={index} className="flex flex-col items-center gap-2 group">
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-transparent group-hover:border-blue-900 transition-all p-[2px]">
                            <img
                                src={getImageUrl(cat.image)}
                                alt={cat.name}
                                className="w-full h-full object-cover rounded-full"
                            />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 tracking-wide group-hover:text-blue-900 uppercase">
                            {cat.name}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CategoryCircles;
