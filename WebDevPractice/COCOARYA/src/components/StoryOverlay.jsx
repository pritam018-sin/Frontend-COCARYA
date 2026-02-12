
import { useTransform, motion } from 'framer-motion';

export default function StoryOverlay({ scrollProgress }) {
    // Map scroll progress (0 to 1) to opacity/y for different text blocks
    // Total frames: 240. 
    // 0-10%: Intro
    // 10-25%: "Crafted from the finest cocoa"
    // 35-50%: "Melted to perfection"
    // 60-75%: "Luxury in every bite"

    const opacity1 = useTransform(scrollProgress, [0.1, 0.15, 0.2, 0.25], [0, 1, 1, 0]);
    const y1 = useTransform(scrollProgress, [0.1, 0.25], [50, -50]);

    const opacity2 = useTransform(scrollProgress, [0.35, 0.4, 0.45, 0.5], [0, 1, 1, 0]);
    const y2 = useTransform(scrollProgress, [0.35, 0.5], [50, -50]);

    const opacity3 = useTransform(scrollProgress, [0.6, 0.65, 0.7, 0.75], [0, 1, 1, 0]);
    const y3 = useTransform(scrollProgress, [0.6, 0.75], [50, -50]);

    const opacity4 = useTransform(scrollProgress, [0.85, 0.9, 0.95, 1.0], [0, 1, 1, 0]);
    const y4 = useTransform(scrollProgress, [0.85, 1.0], [50, -50]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
            {/* Text Block 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute text-center p-8 rounded-3xl bg-black/20 backdrop-blur-md border border-white/10 shadow-2xl"
            >
                <h2 className="text-5xl md:text-7xl font-serif text-white tracking-wide drop-shadow-lg">
                    Crafted from the <br /> <span className="text-gold-500">finest cocoa</span>
                </h2>
            </motion.div>

            {/* Text Block 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute text-center p-8 rounded-3xl bg-black/20 backdrop-blur-md border border-white/10 shadow-2xl"
            >
                <h2 className="text-5xl md:text-7xl font-serif text-white tracking-wide drop-shadow-lg">
                    Melted to <span className="text-cocoa-700">perfection</span>
                </h2>
            </motion.div>

            {/* Text Block 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute text-center p-8 rounded-3xl bg-black/20 backdrop-blur-md border border-white/10 shadow-2xl"
            >
                <h2 className="text-5xl md:text-7xl font-serif text-white tracking-wide drop-shadow-lg">
                    Luxury in <br /> every <span className="italic text-gold-500">bite</span>
                </h2>
            </motion.div>

            {/* Text Block 4 */}
            <motion.div
                style={{ opacity: opacity4, y: y4 }}
                className="absolute text-center p-8 rounded-3xl bg-black/20 backdrop-blur-md border border-white/10 shadow-2xl"
            >
                <h2 className="text-5xl md:text-7xl font-serif text-white tracking-wide drop-shadow-lg">
                    Experience the <br /> <span className="text-gold-500">Divine</span>
                </h2>
            </motion.div>
        </div>
    );
}
