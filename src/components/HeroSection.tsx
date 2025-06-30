import { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";
import hero1 from "/images/hero/hero-1.jpg";
import hero2 from "/images/hero/hero-2.jpg";
// import hero3 from "/images/hero/hero-3.jpg";
// import hero4 from "/images/hero/hero-4.jpg";
// import hero5 from "/images/hero/hero-5.jpg";
// import hero6 from "/images/hero/hero-6.jpg";
import hero7 from "/images/hero/hero-7.jpg";
import hero8 from "/images/hero/hero-8.jpg";
import hero9 from "/images/hero/hero-9.jpg";
// import hero10 from "/images/hero/hero-10.jpg";
import hero11 from "/images/hero/hero-11.jpg";
// import hero12 from "/images/hero/hero-12.jpg";
import hero13 from "/images/hero/hero-13.jpg";
import hero14 from "/images/hero/hero-14.jpg";
// import hero15 from "/images/hero/hero-15.jpg";

const images = [hero1, hero7, hero2, hero8, hero9, hero11, hero13, hero14];
const slideInterval = 4000; // 6 seconds

const HeroSection = () => {
    // const { t } = useTranslation();
    const [current, setCurrent] = useState(0);
    const [imgHeight, setImgHeight] = useState<number | null>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, slideInterval);
        return () => clearInterval(interval);
    }, []);

    // Restart animation on slide change
    useEffect(() => {
        function updateHeight() {
            if (imgRef.current) {
                setImgHeight(imgRef.current.height);
            }
        }
        // Only set height if screen is under md (tablet)
        function handleResize() {
            if (window.innerWidth < 768 && imgRef.current) {
                setImgHeight(imgRef.current.height);
            } else {
                setImgHeight(null);
            }
        }
        if (imgRef.current) {
            imgRef.current.onload = updateHeight;
        }
        window.addEventListener("resize", handleResize);
        handleResize(); // Initial check

        if (progressRef.current) {
            progressRef.current.style.animation = "none";
            // Trigger reflow to restart animation
            void progressRef.current.offsetWidth;
            progressRef.current.style.animation = `progressBarAnim ${slideInterval}ms linear forwards`;
        }

        return () => window.removeEventListener("resize", handleResize);
    }, [current, imgHeight]);

    return (
        <section
            className="relative flex items-center justify-center text-center text-white overflow-hidden"
            style={
                imgHeight
                    ? { height: imgHeight }
                    : { minHeight: "calc(75vh - 64px)", height: "auto" } // fallback for desktop
            }
        >
            {/* Background slides */}
            {/* <img
                ref={imgRef}
                src={images[current]}
                alt=""
                className="w-full h-auto object-contain block md:hidden"
                style={{ maxHeight: "60vh" }}
            /> */}
            {/* For desktop, use a fixed height background or regular carousel */}
            {/* <div
                className={`hidden md:block absolute inset-0 bg-top transition-opacity duration-1000 ease-in-out`}
                style={{ backgroundImage: `url(${images[current]})`, backgroundSize: imgHeight ? 'contain' : 'cover' }}
                aria-hidden="true"
            /> */}
            <div
                className={`md:block absolute inset-0 bg-center transition-opacity duration-1000 ease-in-out`}
                style={{ backgroundImage: `url(/images/logo-2.png)`, backgroundSize: imgHeight ? 'contain' : 'cover' }}
                aria-hidden="true"
            />
            {/* {images.map((img, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 bg-contain bg-center bg-no-repeat transition-opacity duration-100 ease-in-out ${index === current ? "opacity-100 z-0" : "opacity-0 -z-10"}`}
                    style={{ backgroundImage: `url(${img})` }}
                    aria-hidden="true"
                />
            ))} */}

            {/* Overlay */}
            {/* <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40 z-10"></div> */}

            {/* Content */}
            {/* <div className="relative max-w-4xl px-6">
                {/* Blurred background layer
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
                        {/* Animated shine effect 
                        <span className="absolute top-0 left-0 w-16 h-full bg-white opacity-20 blur-xl rotate-45 translate-x-[-100%] animate-shine"></span>
                    </Link>
                </div>
            </div> */}

            {/* Progress Bar at bottom */}
            {/* <div className="absolute bottom-0 left-0 w-full h-1 z-30 overflow-hidden">
                <div
                    ref={progressRef}
                    className="h-full bg-primaryGold-600"
                    style={{ width: "0%" }}
                    aria-label={`Slide progress: ${current + 1} of ${images.length}`}
                />
            </div> */}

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
