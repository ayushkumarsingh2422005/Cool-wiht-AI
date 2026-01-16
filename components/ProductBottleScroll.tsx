'use client';

import { useRef, useEffect, useState } from 'react';
import { useScroll, useMotionValueEvent, motion } from 'framer-motion';
import { Product } from '@/data/products';
import ProductTextOverlays from './ProductTextOverlays';

interface ProductBottleScrollProps {
    product: Product;
}

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const frameCount = 120;

            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                const frameNumber = i.toString().padStart(3, '0');
                img.src = `${product.folderPath}/ezgif-frame-${frameNumber}.jpg`;
                await new Promise((resolve, reject) => {
                    img.onload = resolve;
                    img.onerror = (e) => {
                        console.warn(`Failed to load image ${img.src}`, e);
                        resolve(null);
                    };
                });
                loadedImages.push(img);
            }
            setImages(loadedImages);
        };

        if (product.folderPath) {
            setImages([]);
            loadImages();
        }
    }, [product.folderPath]);

    // Draw to canvas
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const frameCount = images.length;
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(latest * frameCount)
        );

        const img = images[frameIndex];

        if (img && img.complete && img.naturalHeight !== 0) {
            const dpr = window.devicePixelRatio || 1;
            requestAnimationFrame(() => {
                if (canvas.width !== canvas.offsetWidth * dpr || canvas.height !== canvas.offsetHeight * dpr) {
                    canvas.width = canvas.offsetWidth * dpr;
                    canvas.height = canvas.offsetHeight * dpr;
                    ctx.scale(dpr, dpr);
                }

                const canvasAspect = canvas.offsetWidth / canvas.offsetHeight;
                const imgAspect = img.width / img.height;

                let drawWidth, drawHeight, offsetX, offsetY;

                if (canvasAspect > imgAspect) {
                    drawWidth = canvas.offsetWidth;
                    drawHeight = canvas.offsetWidth / imgAspect;
                    offsetX = 0;
                    offsetY = (canvas.offsetHeight - drawHeight) / 2;
                } else {
                    drawHeight = canvas.offsetHeight;
                    drawWidth = canvas.offsetHeight * imgAspect;
                    offsetX = (canvas.offsetWidth - drawWidth) / 2;
                    offsetY = 0;
                }

                ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            });
        }
    });

    // Initial draw when images load
    useEffect(() => {
        if (images.length > 0 && canvasRef.current && images[0]?.complete) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            const img = images[0];

            if (ctx && img && img.naturalHeight !== 0) {
                const dpr = window.devicePixelRatio || 1;

                canvas.width = canvas.offsetWidth * dpr;
                canvas.height = canvas.offsetHeight * dpr;
                ctx.scale(dpr, dpr);

                const canvasAspect = canvas.offsetWidth / canvas.offsetHeight;
                const imgAspect = img.width / img.height;

                let drawWidth, drawHeight, offsetX, offsetY;

                if (canvasAspect > imgAspect) {
                    drawWidth = canvas.offsetWidth;
                    drawHeight = canvas.offsetWidth / imgAspect;
                    offsetX = 0;
                    offsetY = (canvas.offsetHeight - drawHeight) / 2;
                } else {
                    drawHeight = canvas.offsetHeight;
                    drawWidth = canvas.offsetHeight * imgAspect;
                    offsetX = (canvas.offsetWidth - drawWidth) / 2;
                    offsetY = 0;
                }

                ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            }
        }
    }, [images]);

    return (
        <>
            <div
                className="fixed inset-0 h-screen w-screen overflow-hidden z-0 pointer-events-none"
            >
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                />
                <ProductTextOverlays product={product} scrollYProgress={scrollYProgress} />
            </div>
            <div ref={containerRef} className="relative h-[300vh]">
                {/* Empty scroll container for animation tracking */}
            </div>
        </>
    );
}
