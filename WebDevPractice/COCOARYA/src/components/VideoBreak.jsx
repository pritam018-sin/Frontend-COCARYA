
export default function VideoBreak() {
    return (
        <section className="h-screen relative overflow-hidden flex items-center justify-center">
            {/* Mock Video Background */}
            <div className="absolute inset-0 bg-black">
                {/* Use a high-quality stock video or a placeholder */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-60"
                >
                    {/* This URL is a placeholder. In a real app, use a local asset or CDN */}
                    <source src="https://cdn.coverr.co/videos/coverr-pouring-hot-chocolate-5347/1080p.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>

            <div className="relative z-10 text-center p-6">
                <h2 className="text-5xl md:text-8xl font-serif text-white tracking-widest uppercase mix-blend-overlay opacity-90">
                    Indulgence <br /> Redefined
                </h2>
            </div>
        </section>
    );
}
