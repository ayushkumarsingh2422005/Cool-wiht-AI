'use client';

import { motion } from 'framer-motion';
import { Product } from '@/data/products';

interface Props {
    product: Product;
}

export default function BuyNow({ product }: Props) {
    return (
        <section className="bg-white py-24 border-t border-gray-100 relative z-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="bg-gray-50 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
                    {/* Background Blob */}
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full opacity-20 filter blur-3xl" style={{ backgroundColor: product.themeColor }}></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                        <div>
                            <h2 className="text-5xl font-bold mb-2">Order Now</h2>
                            <p className="text-xl text-gray-500 mb-8">{product.buyNowSection.deliveryPromise}</p>

                            <div className="flex flex-wrap gap-4 mb-8">
                                {product.buyNowSection.processingParams.map((param, i) => (
                                    <span key={i} className="px-4 py-2 rounded-full border border-gray-200 text-gray-600 text-sm font-semibold bg-white">
                                        {param}
                                    </span>
                                ))}
                            </div>

                            <p className="text-sm text-gray-400 mb-8 max-w-md">{product.buyNowSection.returnPolicy}</p>
                        </div>

                        <div className="flex flex-col justify-center items-start md:items-end">
                            <div className="text-right mb-8">
                                <span className="text-6xl font-bold text-gray-900">{product.buyNowSection.price}</span>
                                <span className="text-gray-500 block text-lg">{product.buyNowSection.unit}</span>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full md:w-auto px-12 py-5 rounded-full text-white text-xl font-bold shadow-xl transition-all"
                                style={{
                                    background: product.gradient,
                                    boxShadow: `0 20px 40px -10px ${product.themeColor}80`
                                }}
                            >
                                Add to Cart
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
