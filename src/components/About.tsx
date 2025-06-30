import { FaBalanceScale } from "react-icons/fa";
import { Link } from "react-router-dom";

const AboutUs = () => (
    <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
        {/* Left content with glassmorphism */}
        <div className="lg:w-1/2 flex flex-col items-center justify-center">
            {/* <img
                src="/images/logo.png"
                alt="K & A"
                className="rounded-3xl shadow-2xl max-w-full h-auto object-cover transform transition-transform duration-500 hover:scale-105"
            /> */}
            {/* <div className="w-3/4 sm:w-1/2 aspect-square">
                <video
                    src="/images/kna-logo.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="rounded-3xl shadow-2xl w-full h-full object-cover"
                    aria-label="K & A"
                />
            </div> */}
            <span className="mt-6 text-3xl font-bold text-center bg-gradient-to-r from-primaryGold to-primaryBlue bg-clip-text text-transparent">
                K &amp; A Legal Alliance
            </span>
        </div>

        {/* Right content - image with zoom on hover */}
        <div
            className="lg:w-1/2 p-10 rounded-3xl bg-white bg-opacity-30 backdrop-blur-md shadow-lg animate-fadeInUp"
            style={{ border: "1px solid rgba(255, 255, 255, 0.2)" }}
        >
            <div className="flex items-center space-x-4 mb-6">
                <FaBalanceScale className="text-yellow-400 text-5xl" />
                <h2 className="text-4xl font-extrabold text-primaryBlue-900">
                    <Link
                        to="/about"
                        aria-label="See Full Team"
                    >
                        About Us
                    </Link>
                </h2>
            </div>
            <div className="w-24 h-1 bg-yellow-400 rounded-full mb-8"></div>
            <p className="text-primaryBlue-800 text-lg leading-relaxed mb-4">
                <span className="font-semibold text-primaryGold">K &amp; A Legal Alliance</span> is a Myanmar-based law firm founded by seasoned professionals from Nishimura &amp; Asahi. We blend global standards with local insight to deliver trusted, tailored legal services across corporate law, cross-border transactions, and dispute resolution.
            </p>
            <p className="text-primaryBlue-700 text-md leading-relaxed mb-8">
                Our strategic alliance with Nishimura &amp; Asahi enhances our cross-border capabilities, enabling us to support Japanese investments and multinational operations in Myanmar with excellence and integrity.
            </p>
            <Link
                to="/about"
                className="inline-block px-8 py-3 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-primaryBlue-900 font-semibold rounded-full shadow-lg hover:from-yellow-500 hover:to-yellow-700 transition transform hover:scale-105"
            >
                Learn More
            </Link>
        </div>

        {/* Custom animation styles */}
        <style>{`
            @keyframes fadeInUp {
                0% {
                opacity: 0;
                transform: translateY(20px);
                }
                100% {
                opacity: 1;
                transform: translateY(0);
                }
            }
            .animate-fadeInUp {
                animation: fadeInUp 0.8s ease forwards;
            }
        `}</style>
    </section>
);

export default AboutUs;
