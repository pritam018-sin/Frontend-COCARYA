
export default function Footer() {
    return (
        <footer className="bg-black py-12 px-6 border-t border-white/10">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                <div className="mb-4 md:mb-0">
                    <span className="font-serif text-gold-500 text-lg mr-2">COCARYA</span>
                    &copy; {new Date().getFullYear()} All rights reserved.
                </div>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-gold-500 transition-colors">Terms of Taste</a>
                    <a href="#" className="hover:text-gold-500 transition-colors">Instagram</a>
                </div>
            </div>
        </footer>
    );
}
