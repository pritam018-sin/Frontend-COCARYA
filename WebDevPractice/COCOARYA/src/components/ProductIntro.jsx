
import { motion } from 'framer-motion';
import IntroImage from '../assets/IntroImage.png'; 

export default function ProductIntro() {
    return (
        <section className="min-h-screen bg-dark-bg relative overflow-hidden flex items-center justify-center py-20">
            {/* Background gradients/glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-cocoa-700/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Generative/Placeholder Render */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                    style={{ position: 'relative' }}
                >
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                        {/* Mock Image */}
                        <div className="w-full h-full bg-gradient-to-br from-cocoa-900 to-black group-hover:scale-105 transition-transform duration-700">
                            {/* In a real scenario, this would be an image URL */}
                            <img
                                src={IntroImage}
                                alt="Premium Chocolate Bar"
                                className="w-full h-full object-cover opacity-80"
                            />
                        </div>
                        {/* Glossy Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
                    </div>
                </motion.div>

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="backdrop-blur-md bg-white/5 border border-white/10 p-8 md:p-12 rounded-2xl shadow-xl">
                        <h3 className="text-gold-500 font-serif text-xl tracking-widest mb-4 uppercase">The Collection</h3>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
                            Beyond Just <span className="italic text-cocoa-700">Taste</span>. <br /> A Moment of Pure Bliss.
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light">
                            Every bar is a masterpiece, crafted using ethically sourced cocoa beans from the lush rainforests of Ecuador. We blend tradition with modern artistry to create textures that melt seamlessly and flavors that linger.
                        </p>
                        <button className="px-8 py-4 bg-gradient-to-r from-gold-500 to-amber-600 text-black font-semibold rounded-full hover:shadow-[0_0_20px_rgba(212,163,115,0.4)] transition-all transform hover:-translate-y-1">
                            Explore the Range
                        </button>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
