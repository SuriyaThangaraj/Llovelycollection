import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCircles = () => {
    const categories = [
        { name: 'Fashion', image: 'https://images.unsplash.com/photo-1529139574466-a302d2d3f529?w=150&h=150&fit=crop', link: '/shop' },
        { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=150&h=150&fit=crop', link: '/shop?category=beauty' },
        { name: 'Home', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=150&h=150&fit=crop', link: '/shop?category=home' },
        { name: 'Footwear', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=150&h=150&fit=crop', link: '/shop?category=footwear' },
        { name: 'Accessory', image: 'https://images.unsplash.com/photo-1509319117193-5184312f7963?w=150&h=150&fit=crop', link: '/shop?category=accessories' },
        { name: 'Kids', image: 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=150&h=150&fit=crop', link: '/shop?category=kids' },
    ];

    return (
        <div className="bg-white py-4 overflow-x-auto scrollbar-hide">
            <div className="flex space-x-6 px-4 min-w-max">
                {categories.map((cat, index) => (
                    <Link to={cat.link} key={index} className="flex flex-col items-center gap-2 group">
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-transparent group-hover:border-blue-900 transition-all p-[2px]">
                            <img
                                src={cat.image}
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
