'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Product } from '@/data/products';

interface ProductTextOverlaysProps {
    product: Product;
    scrollYProgress: MotionValue<number>;
}

export default function ProductTextOverlays({ product, scrollYProgress }: ProductTextOverlaysProps) {

    const opacity1 = useTransform(scrollYProgress, [0.05, 0.2, 0.25], [0, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0.05, 0.2], [50, 0]);

    const opacity2 = useTransform(scrollYProgress, [0.3, 0.45, 0.5], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.3, 0.45], [50, 0]);

    const opacity3 = useTransform(scrollYProgress, [0.55, 0.7, 0.75], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.55, 0.7], [50, 0]);

    const opacity4 = useTransform(scrollYProgress, [0.8, 0.9, 0.95], [0, 1, 0]);
    const y4 = useTransform(scrollYProgress, [0.8, 0.9], [50, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-center items-center h-screen w-full z-10">
            {/* Section 1 */}
            <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute text-center max-w-4xl px-4">
                <h2 className="text-6xl md:text-8xl font-bold mb-4 tracking-tighter" style={{ color: product.themeColor }}>
                    {product.section1.title}
                </h2>
                <p className="text-xl md:text-2xl font-medium text-gray-600 mt-4">{product.section1.subtitle}</p>
            </motion.div>

            {/* Section 2 */}
            <motion.div style={{ opacity: opacity2, y: y2 }} className="absolute text-center max-w-4xl px-4">
                <h2 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
                    {product.section2.title}
                </h2>
                <p className="text-xl md:text-2xl font-medium text-gray-600 mt-4">{product.section2.subtitle}</p>
            </motion.div>

            {/* Section 3 */}
            <motion.div style={{ opacity: opacity3, y: y3 }} className="absolute text-center max-w-4xl px-4">
                <h2 className="text-5xl md:text-7xl font-bold mb-4 leading-tight" style={{ color: product.themeColor }}>
                    {product.section3.title}
                </h2>
                <p className="text-xl md:text-2xl font-medium text-gray-600 mt-4">{product.section3.subtitle}</p>
            </motion.div>

            {/* Section 4 */}
            <motion.div style={{ opacity: opacity4, y: y4 }} className="absolute text-center max-w-4xl px-4">
                <h2 className="text-6xl md:text-8xl font-bold mb-4 tracking-tighter">
                    {product.section4.title}
                </h2>
                <p className="text-xl md:text-2xl font-medium text-gray-600 mt-4">{product.section4.subtitle}</p>
                <div className="mt-8 flex justify-center gap-4">
                    {product.stats.map((stat, i) => (
                        <div key={i} className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm">
                            <div className="text-3xl font-bold" style={{ color: product.themeColor }}>{stat.val}</div>
                            <div className="text-sm text-gray-500 uppercase tracking-wide">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
