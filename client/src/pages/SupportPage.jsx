import React from 'react';
import { FiMail, FiPhone } from 'react-icons/fi';

const SupportPage = () => {
    return (
        <div className="max-w-2xl mx-auto py-10 px-4">
            <h1 className="text-3xl font-serif font-bold text-blue-900 mb-8 text-center">Customer Support</h1>

            <div className="grid gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-start gap-4 hover:border-blue-200 transition-colors">
                    <div className="p-3 bg-blue-50 text-blue-900 rounded-lg">
                        <FiPhone size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 mb-1">Call Us</h3>
                        <p className="text-gray-500 text-sm mb-2">Available Mon-Fri, 9am - 6pm</p>
                        <p className="text-lg font-semibold text-blue-900">+91 123 456 7890</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-start gap-4 hover:border-blue-200 transition-colors">
                    <div className="p-3 bg-blue-50 text-blue-900 rounded-lg">
                        <FiMail size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 mb-1">Email Us</h3>
                        <p className="text-gray-500 text-sm mb-2">We'll respond within 24 hours</p>
                        <p className="text-lg font-semibold text-blue-900">support@lovelycollection.com</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupportPage;
