
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CTA() {
    return (
        <section className="min-h-[70vh] bg-gradient-to-b from-dark-bg to-cocoa-900 flex items-center justify-center relative overflow-hidden">
            {/* Glow Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[100px]" />

            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight"
                >
                    Experience Chocolate <br /> Like <span className="italic text-gold-500">Never Before</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Link to="/shop">
                        <button className="px-12 py-5 bg-gold-500 text-black font-semibold text-lg rounded-full hover:bg-white hover:text-cocoa-900 transition-colors shadow-[0_0_30px_rgba(212,163,115,0.3)]">
                            Order Now
                        </button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
