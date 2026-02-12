
import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';

const steps = [
    { title: "Bean Selection", desc: "Hand-harvested from the heart of Ecuador.", icon: "🌱" },
    { title: "Roasting", desc: "Slow roasted to unlock deep, complex flavors.", icon: "🔥" },
    { title: "Melting", desc: "Conched for 72 hours for velvet smoothness.", icon: "🥣" },
    { title: "Molding", desc: "Tempered to perfection for that signature snap.", icon: "🍫" },
];

export default function ProcessTimeline() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section ref={ref} className="min-h-screen bg-black py-32 relative">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-5xl font-serif text-center mb-20 text-white"
                >
                    The <span className="text-gold-500">Art</span> of Creation
                </motion.h2>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 hidden md:block" />
                    <motion.div
                        style={{ scaleY }}
                        className="absolute left-1/2 top-0 bottom-0 w-1 bg-gold-500 origin-top -translate-x-1/2 hidden md:block"
                    />

                    <div className="space-y-24">
                        {steps.map((step, index) => (
                            <TimelineItem key={index} step={step} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function TimelineItem({ step, index }) {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className={`flex flex-col md:flex-row items-center justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
        >
            <div className="w-full md:w-5/12 text-center md:text-right p-6">
                {isEven ? (
                    <Content step={step} align="right" />
                ) : (
                    // Using empty div to push connector to middle on mobile? No, layout handles it.
                    <div className="hidden md:block" />
                )}
            </div>

            <div className="relative z-10 w-16 h-16 rounded-full bg-cocoa-700 border-4 border-black flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(212,163,115,0.5)]">
                {step.icon}
            </div>

            <div className="w-full md:w-5/12 p-6 text-center md:text-left">
                {!isEven ? (
                    <Content step={step} align="left" />
                ) : (
                    <div className="hidden md:block" />
                )}
            </div>

            {/* Mobile Content Fallback */}
            <div className="md:hidden mt-4 text-center">
                <h3 className="text-2xl font-serif text-gold-500 mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.desc}</p>
            </div>
        </motion.div>
    );
}

function Content({ step, align }) {
    return (
        <div className={`text-${align || 'left'} hidden md:block`}>
            <h3 className="text-3xl font-serif text-gold-500 mb-2">{step.title}</h3>
            <p className="text-gray-400 text-lg">{step.desc}</p>
        </div>
    );
}
