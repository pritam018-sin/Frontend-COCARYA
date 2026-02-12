
import { motion, useInView, useSpring, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const stats = [
    { label: "Cocoa Purity", value: 98, suffix: "%" },
    { label: "Happy Customers", value: 15000, suffix: "+" },
    { label: "Global Awards", value: 24, suffix: "" },
];

export default function Stats() {
    return (
        <section className="bg-dark-bg py-32 border-t border-white/5">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
                {stats.map((stat, i) => (
                    <StatItem key={i} stat={stat} />
                ))}
            </div>
        </section>
    );
}

function StatItem({ stat }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const count = useMotionValue(0);
    const rounded = useTransform(count, latest => Math.round(latest));
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            const controls = animate(count, stat.value, { duration: 2, ease: "easeOut" });
            return controls.stop;
        }
    }, [isInView, stat.value, count]);

    useEffect(() => {
        const unsubscribe = rounded.on("change", (latest) => {
            setDisplayValue(latest);
        });
        return unsubscribe;
    }, [rounded]);

    return (
        <div ref={ref} className="text-center">
            <h3 className="text-6xl md:text-7xl font-serif text-gold-500 mb-4">
                {displayValue}{stat.suffix}
            </h3>
            <p className="text-gray-400 text-xl tracking-wide uppercase">{stat.label}</p>
        </div>
    );
}
