
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Ingredients() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const yBg = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const yBean1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const yBean2 = useTransform(scrollYProgress, [0, 1], [200, -200]);

    return (
        <section ref={ref} className="min-h-screen relative overflow-hidden bg-cocoa-900 py-32">
            {/* Parallax Background Texture */}
            <motion.div style={{ y: yBg }} className="absolute inset-0 opacity-10 pointer-events-none">
                {/* Abstract noise or pattern */}
                <div className="w-full h-[120%] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat" />
            </motion.div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-5xl md:text-6xl font-serif text-white mb-6"
                    >
                        Nature's <span className="text-gold-500">Finest</span> Ingredients
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-gray-300 font-light"
                    >
                        We select only the top 1% of cocoa beans, paired with fresh organic milk and rich caramelized sugar.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Floating Element 1 - Cocoa */}
                    <motion.div
                        style={{ y: yBean1 }}
                        className="bg-black/20 backdrop-blur-sm p-8 rounded-2xl border border-white/5 text-center group hover:bg-white/5 transition-colors"
                    >
                        <div className="h-48 flex items-center justify-center mb-6">
                            {/* Placeholder for floating cocoa bean image */}
                            <div className="w-32 h-32 bg-cocoa-700 rounded-full blur-md group-hover:blur-0 transition-all duration-500 flex items-center justify-center text-4xl">
                                🫘
                            </div>
                        </div>
                        <h3 className="text-2xl font-serif text-gold-500 mb-2">Heirloom Cocoa</h3>
                        <p className="text-gray-400 text-sm">Sourced from small family farms in Ecuador.</p>
                    </motion.div>

                    {/* Floating Element 2 - Milk */}
                    <motion.div
                        className="bg-black/20 backdrop-blur-sm p-8 rounded-2xl border border-white/5 text-center group hover:bg-white/5 transition-colors mt-0 md:mt-24"
                    >
                        <div className="h-48 flex items-center justify-center mb-6">
                            <div className="w-32 h-32 bg-white rounded-full blur-md group-hover:blur-0 transition-all duration-500 flex items-center justify-center text-4xl text-black">
                                🥛
                            </div>
                        </div>
                        <h3 className="text-2xl font-serif text-gold-500 mb-2">Alpine Milk</h3>
                        <p className="text-gray-400 text-sm">Rich, creamy milk from grass-fed cows.</p>
                    </motion.div>

                    {/* Floating Element 3 - Sugar */}
                    <motion.div
                        style={{ y: yBean2 }}
                        className="bg-black/20 backdrop-blur-sm p-8 rounded-2xl border border-white/5 text-center group hover:bg-white/5 transition-colors"
                    >
                        <div className="h-48 flex items-center justify-center mb-6">
                            <div className="w-32 h-32 bg-amber-600 rounded-full blur-md group-hover:blur-0 transition-all duration-500 flex items-center justify-center text-4xl">
                                🍬
                            </div>
                        </div>
                        <h3 className="text-2xl font-serif text-gold-500 mb-2">Raw Cane Sugar</h3>
                        <p className="text-gray-400 text-sm">Unrefined sweetness that preserves natural flavor.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
