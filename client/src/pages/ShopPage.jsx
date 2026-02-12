import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

// Temporary Dummy Data
const products = [
    {
        _id: '1',
        name: 'Elegant Silk Dress',
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1946&auto=format&fit=crop',
        description: 'A beautiful silk dress for any occasion.',
        brand: 'Lovely Collection',
        category: 'Dress',
        price: 129.99,
        countInStock: 10,
        rating: 4.5,
        numReviews: 12,
    },
    {
        _id: '2',
        name: 'Classic Leather Jacket',
        image: 'https://images.unsplash.com/photo-1551028919-601643f9a910?q=80&w=1935&auto=format&fit=crop',
        description: 'Genuine leather jacket with a modern fit.',
        brand: 'Urban Style',
        category: 'Jackets',
        price: 199.99,
        countInStock: 5,
        rating: 4.8,
        numReviews: 8,
    },
    {
        _id: '3',
        name: 'Minimalist Gold Watch',
        image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1999&auto=format&fit=crop',
        description: 'Timeless design for the modern sophisticate.',
        brand: 'Timeless',
        category: 'Accessories',
        price: 89.99,
        countInStock: 15,
        rating: 4.2,
        numReviews: 5,
    },
    {
        _id: '4',
        name: 'Summer Flora Top',
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=2005&auto=format&fit=crop',
        description: 'Light and airy top perfect for summer days.',
        brand: 'Breeze',
        category: 'Tops',
        price: 49.99,
        countInStock: 20,
        rating: 4.6,
        numReviews: 18,
    },
];

const ShopPage = () => {
    // In the future, fetch products from backend here
    return (
        <div>
            <div className="bg-gray-50 py-12 mb-12 rounded-3xl text-center">
                <h1 className="text-4xl font-bold mb-4">Shop Collection</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">Explore our curated selection of premium fashion items, designed to elevate your style.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ShopPage;
