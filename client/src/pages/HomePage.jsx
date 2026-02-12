import React from 'react';
import { motion } from 'framer-motion';
import CollectionCard from '../components/CollectionCard';
import { Link } from 'react-router-dom';
import CategoryCircles from '../components/CategoryCircles';
import BottomNav from '../components/BottomNav';

const HomePage = () => {
    // Images fetched from Unsplash to match the aesthetic (reusing placeholders for this demo if needed, but aiming for accuracy)
    const collections = [
        { id: 1, title: 'Linen Collection', image: '/images/rn-image_picker_lib_temp_01c94e8c-fc5c-4608-a3c9-bd34a425b0f3.jpg.jpeg', link: '/shop?category=linen', size: 'large' },
        { id: 2, title: 'Corduroy Shirts', image: '/images/rn-image_picker_lib_temp_04e92fb6-daaf-4c21-a8f4-0712f295c738.jpg.jpeg', link: '/shop?category=corduroy' },
        { id: 3, title: 'Streetwear', image: '/images/rn-image_picker_lib_temp_1e76a815-c6ff-4815-b877-536f3a94c8bb.jpg.jpeg', link: '/shop?category=streetwear' },
        { id: 4, title: 'Plain Shirts', image: '/images/rn-image_picker_lib_temp_221d5ca3-e332-4b22-bc6f-ab2ab58df2a0.jpg.jpeg', link: '/shop?category=plain' },
        { id: 5, title: 'Premium Tees', image: '/images/rn-image_picker_lib_temp_4e4ae9ff-4d52-430f-ba4f-02f1b4bc445d.jpg (1).jpeg', link: '/shop?category=tees' },
    ];

    return (
        <div className="bg-white pb-20 md:pb-0">
            {/* Category Circles (Mobile) */}
            <div className="md:hidden">
                <CategoryCircles />
            </div>
            {/* Hero Section */}
            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden">
                <img
                    src="/images/rn-image_picker_lib_temp_221d5ca3-e332-4b22-bc6f-ab2ab58df2a0.jpg.jpeg"
                    alt="Hero Fashion"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* No heavy dark overlay in reference, but maybe a slight gradient for text readability at bottom? 
                    Reference shows clear image. Text is small white.
                    We'll use a very subtle gradient at bottom.
                */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />

                <div className="relative z-10 h-full flex flex-col items-center justify-end text-center text-white pb-32">

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-base md:text-lg font-medium tracking-wide drop-shadow-md"
                    >
                        ft.Italian Textured full Sleeves
                    </motion.p>
                </div>
            </section>

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/1234567890" // Replace with real number
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                >
                    <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
                </svg>
            </a>


            {/* Collections Grid */}
            <section className="container mx-auto px-4 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold mb-4">Curated Collections</h2>
                    <p className="text-gray-500 max-w-lg mx-auto">Explore our finest selections, crafted with precision and style for the modern individual.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {collections.map((col) => (
                        <CollectionCard
                            key={col.id}
                            title={col.title}
                            image={col.image}
                            link={col.link}
                            size={col.size}
                        />
                    ))}
                </div>
            </section>

            {/* Newsletter / Info Section */}
            <section className="bg-gray-50 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h3 className="text-3xl font-serif mb-6">Join the Community</h3>
                    <p className="mb-8 text-gray-600">Subscribe for early access to new drops and exclusive offers.</p>
                    <div className="flex max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-grow px-4 py-3 bg-white border border-gray-200 focus:outline-none focus:border-black"
                        />
                        <button className="bg-black text-white px-8 py-3 text-sm font-bold tracking-wider uppercase hover:bg-gray-800 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
            {/* Bottom Nav (Mobile) */}
            <BottomNav />
        </div>
    );
};

export default HomePage;
