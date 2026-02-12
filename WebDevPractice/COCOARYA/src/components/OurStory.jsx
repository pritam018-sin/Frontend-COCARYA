import { motion } from 'framer-motion';
import OurStoryImage from '../assets/OurStoryImage.png';


export default function OurStory() {
    return (
        <section id="story" className="min-h-screen relative flex items-center py-24 overflow-hidden bg-black">
            {/* Premium Background Layer */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-cocoa-900)_0%,_#000000_100%)] opacity-80" />

            {/* Animated Gold Dust/particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-gold-500 rounded-full blur-[1px]"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: [0, 0.4, 0],
                            y: [0, -150],
                            x: [0, (i % 2 === 0 ? 50 : -50)]
                        }}
                        transition={{
                            duration: 7 + i,
                            repeat: Infinity,
                            delay: i * 0.5,
                            ease: "easeInOut"
                        }}
                        style={{
                            left: `${10 + Math.random() * 80}%`,
                            top: `${80 + Math.random() * 20}%`,
                        }}
                    />
                ))}
            </div>

            {/* Decorative Golden Glor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />


            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row gap-16 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2 p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative group hover:border-gold-500/30 transition-colors duration-500"
                    >
                        {/* Corner Accents */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-500/30 rounded-tl-xl" />
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-500/30 rounded-br-xl" />

                        <h4 className="text-gold-500 font-serif tracking-[0.3em] text-xs uppercase mb-6 flex items-center gap-4">
                            <span className="w-8 h-[1px] bg-gold-500/50"></span>
                            The Heritage
                        </h4>
                        <h2 className="text-5xl md:text-6xl font-serif text-white mb-8 leading-tight">
                            Born from a <br /> <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-amber-300">Passion</span> for Perfection.
                        </h2>
                        <div className="space-y-6 text-gray-300 text-lg font-light leading-relaxed">
                            <p>
                                COCARYA began with a simple yet ambitious dream: to redefine the art of chocolate making. In a small atelier in Zurich, we started hand-selecting the rarest cocoa beans, refusing to compromise on quality for even a fraction of a percent.
                            </p>
                            <p>
                                Our chocolatiers are artists, and the kitchen is their studio. We believe that chocolate is not just a treat, but an experience—a journey that should transport you to the very soils where our cacao trees grow.
                            </p>
                        </div>

                        <div className="mt-10 flex items-center gap-6">
                            <img
                                src={OurStoryImage}
                                alt="Founder Signature"
                                className="h-16 opacity-60 filter invert"
                            />
                            <div className="h-px w-20 bg-white/20" />
                            <span className="text-xs uppercase tracking-widest text-gray-500">Est. 1924</span>
                        </div>
                    </motion.div>

                    {/* Visuals */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="md:w-1/2 relative perspective-1000"
                    >
                        <div className="relative z-10 rounded-full overflow-hidden border-[6px] border-white/5 shadow-2xl aspect-square w-full max-w-[500px] mx-auto transform rotate-6 hover:rotate-0 transition-transform duration-1000">
                            <div className="absolute inset-0 border border-white/20 rounded-full scale-95 pointer-events-none z-20" />
                            <img
                                src={OurStoryImage}
                                alt="Premium Dark Chocolate with Gold Accents"
                                className="w-full h-full object-cover scale-110"
                            />
                            {/* Vignette & Grain */}
                            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/80 mix-blend-multiply" />
                            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
                        </div>

                        {/* Decorative Elements */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 -z-10 rounded-full border border-gold-500/10 border-dashed w-[110%] h-[110%] -top-[5%] -left-[5%]"
                        />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
