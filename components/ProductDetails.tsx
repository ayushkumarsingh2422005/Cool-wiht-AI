'use client';

import { motion } from 'framer-motion';
import { Product } from '@/data/products';

interface Props {
    product: Product;
}

export default function ProductDetails({ product }: Props) {
    return (
        <section className="bg-white py-24 relative z-10">
            <div className="max-w-7xl mx-auto px-6">

                {/* Details Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Dynamic color underline/accent */}
                        <div className="h-2 w-24 mb-6 rounded-full" style={{ backgroundColor: product.themeColor }}></div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">{product.detailsSection.title}</h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-8">
                            {product.detailsSection.description}
                        </p>
                        <ul className="space-y-4">
                            {product.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: product.themeColor }}></div>
                                    <span className="text-lg font-medium text-gray-700">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl"
                    >
                        {/* Fallback image or placeholder since we rely entirely on user provided assets. 
                  We can generate an image or just use a generic path given constraints.
                  User said "Assume the user will pull images". We can assume a detail.webp exists or just use a placeholder color block 
                  Or use generate_image tool? No, prompt says "Generate every single file... so I can copy-paste". 
                  Code should prob reference an image in the product folder.
              */}
                        <div
                            className="w-full h-full flex items-center justify-center text-white text-2xl font-bold"
                            style={{ background: product.gradient }}
                        >
                            {product.detailsSection.imageAlt} Image Placeholder
                        </div>
                    </motion.div>
                </div>

                {/* Freshness Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        className="order-2 md:order-1 relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl bg-gray-100 flex items-center justify-center p-8"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="text-center">
                            <span className="text-9xl">🌿</span>
                        </div>
                    </motion.div>
                    <motion.div
                        className="order-1 md:order-2"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">{product.freshnessSection.title}</h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            {product.freshnessSection.description}
                        </p>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
