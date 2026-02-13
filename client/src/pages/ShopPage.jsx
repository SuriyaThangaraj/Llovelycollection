import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import { API_URL } from '../config';

const ShopPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/products`);
                setProducts(data);
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to load products');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gray-900"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-red-600">{error}</h2>
            </div>
        );
    }

    return (
        <div>
            <div className="bg-gray-50 py-12 mb-12 rounded-3xl text-center">
                <h1 className="text-4xl font-bold mb-4">Shop Collection</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">Explore our curated selection of premium fashion items, designed to elevate your style.</p>
            </div>

            {products.length === 0 ? (
                <div className="text-center py-20">
                    <h2 className="text-2xl text-gray-500">No products found.</h2>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ShopPage;
