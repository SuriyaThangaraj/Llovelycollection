import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const TermsPage = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-24 pb-16 px-4 md:px-8 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">Terms and Conditions</h1>
                <p className="text-gray-500 mb-8">Last Updated: October 2023</p>

                <div className="space-y-8 text-gray-700 leading-relaxed">
                    <section>
                        <h2 className="text-xl font-bold text-blue-900 mb-3">1. Introduction</h2>
                        <p>
                            Welcome to Lovely Collection. These terms and conditions outline the rules and regulations for the use of Lovely Collection's Website, located at lovelycollection.com.
                            By accessing this website we assume you accept these terms and conditions. Do not continue to use Lovely Collection if you do not agree to take all of the terms and conditions stated on this page.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-blue-900 mb-3">2. Intellectual Property Rights</h2>
                        <p>
                            Other than the content you own, under these Terms, Lovely Collection and/or its licensors own all the intellectual property rights and materials contained in this Website.
                            You are granted limited license only for purposes of viewing the material contained on this Website.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-blue-900 mb-3">3. Restrictions</h2>
                        <p>
                            You are specifically restricted from all of the following:
                        </p>
                        <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                            <li>Publishing any Website material in any other media;</li>
                            <li>Selling, sublicensing and/or otherwise commercializing any Website material;</li>
                            <li>Publicly performing and/or showing any Website material;</li>
                            <li>Using this Website in any way that is or may be damaging to this Website;</li>
                            <li>Using this Website in any way that impacts user access to this Website;</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-blue-900 mb-3">4. Product Information</h2>
                        <p>
                            We attempt to be as accurate as possible. However, Lovely Collection does not warrant that product descriptions or other content of this site is accurate, complete, reliable, current, or error-free. If a product offered by Lovely Collection itself is not as described, your sole remedy is to return it in unused condition.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-blue-900 mb-3">5. Limitation of Liability</h2>
                        <p>
                            In no event shall Lovely Collection, nor any of its officers, directors and employees, shall be held liable for anything arising out of or in any way connected with your use of this Website whether such liability is under contract.  Lovely Collection, including its officers, directors and employees shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this Website.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-blue-900 mb-3">6. Changes to Terms</h2>
                        <p>
                            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
};

export default TermsPage;
