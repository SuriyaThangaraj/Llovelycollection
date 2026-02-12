import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CollectionCard = ({ title, image, link, size = 'normal' }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`relative group overflow-hidden bg-gray-100 ${size === 'large' ? 'col-span-1 md:col-span-2 aspect-[2/1]' : 'col-span-1 aspect-[3/4]'}`}
        >
            <Link to={link} className="block w-full h-full">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute bottom-6 left-6 text-white z-10">
                    <h3 className="text-2xl md:text-3xl font-bold tracking-wide">{title}</h3>
                    <span className="inline-block mt-2 text-sm font-medium border-b border-white pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                        Shop Now
                    </span>
                </div>
            </Link>
        </motion.div>
    );
};

export default CollectionCard;
