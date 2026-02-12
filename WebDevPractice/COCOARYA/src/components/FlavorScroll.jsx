import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Import Images
import darkImg from '../assets/dark.png';
import hazelnutImg from '../assets/Hazelnut.png';
import caramelImg from '../assets/Salted Caramel.png';
import almondImg from '../assets/Almond Roast.png';
import vanillaImg from '../assets/White Vanilla.png';

const flavors = [
    { name: "85% Dark", desc: "Intense & Earthy", color: "from-gray-900 to-black", image: darkImg },
    { name: "Hazelnut", desc: "Crunchy & Creamy", color: "from-amber-900 to-amber-950", image: hazelnutImg },
    { name: "Salted Caramel", desc: "Sweet & Savory", color: "from-yellow-900 to-yellow-950", image: caramelImg },
    { name: "Almond Roast", desc: "Nutty & Aromatic", color: "from-orange-950 to-red-950", image: almondImg },
    { name: "White Vanilla", desc: "Smooth & Fragrant", color: "from-stone-800 to-stone-900", image: vanillaImg },
];

export default function FlavorScroll() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-dark-bg">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-16 px-20">
                    {/* Title Card */}
                    <div className="h-[500px] w-[400px] shrink-0 flex items-center justify-center">
                        <h2 className="text-6xl md:text-8xl font-serif text-white leading-tight">
                            Our <br /> <span className="text-gold-500">Signatures</span>
                        </h2>
                    </div>

                    {flavors.map((flavor, i) => (
                        <FlavorCard key={i} flavor={flavor} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

function FlavorCard({ flavor }) {
    return (
        <div className="relative h-[500px] w-[350px] shrink-0 rounded-3xl overflow-hidden group cursor-pointer border border-white/10">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={flavor.image}
                    alt={flavor.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
            </div>

            {/* Gradient Overlay for Text Readability */}
            <div className={`absolute inset-0 bg-gradient-to-t ${flavor.color} opacity-60 mix-blend-multiply transition-opacity duration-500`} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-end p-8 z-10">
                <h3 className="text-4xl font-serif text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 drop-shadow-lg">
                    {flavor.name}
                </h3>
                <p className="text-gold-500 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 font-medium tracking-wide">
                    {flavor.desc}
                </p>
            </div>
        </div>
    );
}
