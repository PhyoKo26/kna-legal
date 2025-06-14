import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import hero from "/images/hero/hero.jpg";
// import hero1 from "/images/hero/hero-1.webp";
import hero2 from "/images/hero/hero-2.webp";
// import hero3 from "/images/hero/hero-3.jpeg";
import { useTranslation } from "react-i18next";

const images = [hero, hero2];
const slideInterval = 6000; // 6 seconds

const HeroSection = () => {
    const { t } = useTranslation();
    const [current, setCurrent] = useState(0);
    const progressRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, slideInterval);
        return () => clearInterval(interval);
    }, []);

    // Restart animation on slide change
    useEffect(() => {
        if (progressRef.current) {
            progressRef.current.style.animation = "none";
            // Trigger reflow to restart animation
            void progressRef.current.offsetWidth;
            progressRef.current.style.animation = `progressBarAnim ${slideInterval}ms linear forwards`;
        }
    }, [current]);

    return (
        <section className="relative min-h-[calc(100vh-64px)] flex items-center justify-center text-center text-white overflow-hidden">
            {/* Background slides */}
            {images.map((img, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100 z-0" : "opacity-0 -z-10"
                        }`}
                    style={{ backgroundImage: `url(${img})` }}
                    aria-hidden="true"
                />
            ))}

            {/* Overlay */}
            {/* <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40 z-10"></div> */}

            {/* Content */}
            <div className="relative max-w-4xl px-6">
                {/* Blurred background layer */}
                <div className="bg-white/10 backdrop-blur-md rounded-3xl py-10">

                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-primaryGold-600 drop-shadow-lg relative">
                        {t("hero_title") || "Your Trusted Legal Partner"}
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 drop-shadow-md max-w-xl mx-auto relative">
                        {t("hero_subtitle") || "Protecting your rights with experience, integrity, and results."}
                    </p>
                    <Link
                        to="/about"
                        className="relative inline-block px-12 py-4 font-bold text-primaryBlue bg-gradient-to-r from-primaryGold via-yellow-400 to-primaryGold rounded-full shadow-lg overflow-hidden transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primaryGold focus:ring-offset-2"
                    >
                        <span className="relative">{t("hero_cta") || "Learn More About Us"}</span>
                        {/* Animated shine effect */}
                        <span className="absolute top-0 left-0 w-16 h-full bg-white opacity-20 blur-xl rotate-45 translate-x-[-100%] animate-shine"></span>
                    </Link>
                </div>
            </div>

            {/* Progress Bar at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-1 z-30 overflow-hidden">
                <div
                    ref={progressRef}
                    className="h-full bg-primaryGold-600"
                    style={{ width: "0%" }}
                    aria-label={`Slide progress: ${current + 1} of ${images.length}`}
                />
            </div>

            {/* Custom shine animation */}
            <style>
                {`
                    @keyframes shine {
                        0% {
                        transform: translateX(-100%) rotate(45deg);
                        }
                        100% {
                        transform: translateX(200%) rotate(45deg);
                        }
                    }
                    .animate-shine {
                        animation: shine 2.5s infinite;
                    }

                    @keyframes progressBarAnim {
                        from { width: 0%; }
                        to { width: 100%; }
                    }
                `}
            </style>
        </section>
    );
};

export default HeroSection;
