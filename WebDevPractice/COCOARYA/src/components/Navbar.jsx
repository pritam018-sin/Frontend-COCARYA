
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/Logo.webp';

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const location = useLocation();

    // ScrollSpy logic for Home Page
    useEffect(() => {
        if (location.pathname !== '/') {
            setActiveSection(location.pathname);
            return;
        }

        const sections = ['intro', 'story', 'ingredients', 'process', 'flavors'];

        const observerOptions = {
            root: null,
            rootMargin: '-30% 0px -30% 0px',
            threshold: 0
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        sections.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, [location.pathname]);

    // Scroll to section based on hash
    useEffect(() => {
        if (location.hash) {
            const element = document.getElementById(location.hash.substring(1));
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        } else if (location.pathname === '/') {
            window.scrollTo(0, 0);
        }
    }, [location]);

    const handleNavClick = () => {
        setMobileMenuOpen(false);
    };

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-[100] flex flex-wrap items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-black/40 border-b border-white/10"
        >
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group" onClick={handleNavClick}>
                <img
                    src={logoImg}
                    alt="COCARYA Logo"
                    className="h-12 w-auto object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                />
                <span className="text-2xl font-serif text-white tracking-widest group-hover:text-gold-500 transition-colors drop-shadow-md">
                    COCARYA
                </span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden text-white text-2xl focus:outline-none"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
                {mobileMenuOpen ? '✕' : '☰'}
            </button>

            {/* Navigation Links */}
            <div className={`${mobileMenuOpen ? 'flex' : 'hidden'} w-full md:w-auto md:flex flex-col md:flex-row gap-6 md:gap-8 items-center mt-4 md:mt-0 transition-all`}>
                <NavLink to="/#story" isActive={activeSection === 'story'} onClick={handleNavClick}>Our Story</NavLink>
                <NavLink to="/#ingredients" isActive={activeSection === 'ingredients'} onClick={handleNavClick}>Ingredients</NavLink>
                <NavLink to="/#process" isActive={activeSection === 'process'} onClick={handleNavClick}>Process</NavLink>
                <NavLink to="/#flavors" isActive={activeSection === 'flavors'} onClick={handleNavClick}>Shop</NavLink>

                {/* CTA Button */}
                <Link to="/shop" onClick={handleNavClick}>
                    <button className="px-6 py-2 bg-transparent border border-gold-500 text-gold-500 rounded-full hover:bg-gold-500 hover:text-black transition-all font-medium tracking-wide">
                        Order Now
                    </button>
                </Link>
            </div>
        </motion.nav>
    );
}

function NavLink({ to, children, isActive, onClick }) {
    return (
        <Link
            to={to}
            onClick={onClick}
            className={`text-sm uppercase tracking-wider transition-colors relative group font-medium ${isActive ? 'text-gold-500' : 'text-gray-200 hover:text-gold-500'}`}
        >
            {children}
            <span className={`absolute -bottom-1 left-0 h-0.5 bg-gold-500 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
        </Link>
    )
}
