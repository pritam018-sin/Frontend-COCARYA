
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState } from 'react';

// Import Images
import darkShopImg from '../assets/Dark_shop.png';
import hazelnutShopImg from '../assets/Hazelnut_shop.png';
import caramelShopImg from '../assets/Salted_Caramel_shop.png';
import almondShopImg from '../assets/Almond_roast_shop.png';
import vanillaShopImg from '../assets/White_Vannilla_shop.png';
import mixedShopImg from '../assets/MixedShop.png';

const products = [
    { id: 'dark', name: "85% Dark", desc: "Intense & Earthy", image: darkShopImg, color: "from-gray-900 to-black" },
    { id: 'hazelnut', name: "Hazelnut", desc: "Crunchy & Creamy", image: hazelnutShopImg, color: "from-amber-900 to-amber-950" },
    { id: 'caramel', name: "Salted Caramel", desc: "Sweet & Savory", image: caramelShopImg, color: "from-yellow-900 to-yellow-950" },
    { id: 'almond', name: "Almond Roast", desc: "Nutty & Aromatic", image: almondShopImg, color: "from-orange-950 to-red-950" },
    { id: 'vanilla', name: "White Vanilla", desc: "Smooth & Fragrant", image: vanillaShopImg, color: "from-gray-800 to-gray-900" },
    { id: 'mix', name: "Signature Collection", desc: "An assortment of all our finest creations.", image: mixedShopImg, color: "from-purple-900 to-indigo-900" },
];

const packageOptions = [
    { count: 1, price: 5, label: "Solo" },
    { count: 5, price: 22, label: "Pack" },
    { count: 10, price: 40, label: "Family" },
    { count: 50, price: 180, label: "Party" },
    { count: 100, price: 350, label: "Vault" },
];

export default function Shop() {
    return (
        <section className="min-h-screen bg-dark-bg pt-32 pb-20 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gold-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cocoa-700/30 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-serif text-white mb-6"
                    >
                        Curated <span className="text-gold-500">Selection</span>
                    </motion.h1>
                    <p className="text-gray-400 text-lg">
                        Choose your flavor and size. Handcrafted for perfection.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-center">
                    {products.map((product, index) => (
                        <ShopCard key={product.id} product={product} index={index} />
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <Link to="/" className="text-gray-400 hover:text-gold-500 transition-colors underline underline-offset-4">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </section>
    );
}

function ShopCard({ product, index }) {
    const [selectedPkg, setSelectedPkg] = useState(packageOptions[0]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:border-gold-500/30 transition-all duration-500 flex flex-col"
        >
            {/* Image Header */}
            <div className="relative h-64 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-80`} />
                <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-3xl font-serif text-white mb-1">{product.name}</h3>
                    <p className="text-gold-500 text-sm font-medium tracking-wider">{product.desc}</p>
                </div>
            </div>

            {/* Content Body */}
            <div className="p-6 flex flex-col flex-grow">

                {/* Package Selector */}
                <div className="mb-6">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">Select Quantity</p>
                    <div className="flex flex-wrap gap-2">
                        {packageOptions.map((pkg) => (
                            <button
                                key={pkg.count}
                                onClick={() => setSelectedPkg(pkg)}
                                className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${selectedPkg.count === pkg.count
                                        ? 'bg-gold-500 text-black shadow-lg shadow-gold-500/20'
                                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                {pkg.count}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-gray-400 mb-1">{selectedPkg.label}</p>
                        <p className="text-3xl font-serif text-white">${selectedPkg.price}</p>
                    </div>
                    <button className="px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-gold-500 transition-colors shadow-lg hover:shadow-gold-500/20">
                        Add to Cart
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
