
import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { preloadFrames } from '../utils/preloadFrames';
import StoryOverlay from './StoryOverlay';

const totalFrames = 240;

export default function FrameScrollHero() {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const [frames, setFrames] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, totalFrames - 1]);

    useEffect(() => {
        const loadImages = async () => {
            const loadedFrames = await preloadFrames();
            setFrames(loadedFrames);
            setIsLoading(false);
        };
        loadImages();
    }, []);

    useEffect(() => {
        if (!canvasRef.current || frames.length === 0) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');

        // Set canvas dimensions to match window (or container)
        // For high DPI screens
        const updateDimensions = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            renderFrame(Math.floor(frameIndex.get() || 0));
        };

        updateDimensions();
        window.addEventListener('resize', updateDimensions);

        return () => window.removeEventListener('resize', updateDimensions);
    }, [frames]); // Re-run when frames are loaded

    const renderFrame = (index) => {
        const canvas = canvasRef.current;
        if (!canvas || !frames[index]) return;

        const ctx = canvas.getContext('2d');
        const img = frames[index];

        // "object-cover" logic for canvas
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShift_x,
            centerShift_y,
            img.width * ratio,
            img.height * ratio
        );
    };

    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (!isLoading && frames.length > 0) {
            requestAnimationFrame(() => renderFrame(Math.floor(latest)));
        }
    });

    return (
        <section ref={containerRef} className="h-[400vh] relative bg-dark-bg">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center text-white z-50">
                        <div className="text-2xl font-serif animate-pulse">Loading Experience...</div>
                    </div>
                )}
                <canvas ref={canvasRef} className="block w-full h-full" />

                {!isLoading && (
                    <StoryOverlay scrollProgress={scrollYProgress} />
                )}
            </div>
        </section>
    );
}
