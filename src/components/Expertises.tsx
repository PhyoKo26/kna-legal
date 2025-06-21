import React from "react";
import { Link } from "react-router-dom";
import {
    FaBuilding,
    FaGlobeAsia,
    FaUserShield,
    FaLightbulb,
} from "react-icons/fa";

const expertise = [
    {
        id: "corporate-commercial-law",
        icon: <FaBuilding className="text-primaryGold-600 text-3xl mb-3" />,
        title: "Corporate & Commercial Law",
        desc: "Structuring, mergers and acquisitions, joint ventures, and corporate governance.",
    },
    {
        id: "foreign-investment-advisory",
        icon: <FaGlobeAsia className="text-primaryGold-600 text-3xl mb-3" />,
        title: "Foreign Investment Advisory",
        desc: "Guiding international clients through Myanmar’s regulatory landscape.",
    },
    {
        id: "regulatory-compliance",
        icon: <FaUserShield className="text-primaryGold-600 text-3xl mb-3" />,
        title: "Regulatory Compliance",
        desc: "Ensuring businesses meet local and international legal standards.",
    },
];

const Expertise: React.FC = () => (
    <section className="max-w-6xl mx-auto py-16 px-4 sm:px-8">
        <h2 className="text-4xl font-extrabold text-primaryBlue-900 mb-12 text-center">
            Expertise
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
            {expertise.map(({ id, icon, title, desc }) => (
                <div
                    key={id}
                    // to={`/expertises`}
                    className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center text-center hover:shadow-xl transition transform hover:-translate-y-1"
                >
                    {icon}
                    <h3 className="text-xl font-semibold text-primaryGold-600 mb-2">{title}</h3>
                    <p className="text-primaryBlue-700">{desc}</p>
                </div>
            ))}

            {/* CTA Card */}
            <Link
                to="/expertises"
                className="relative bg-gradient-to-br from-primaryGold-200 via-white/80 to-primaryBlue-100 rounded-2xl shadow-xl flex flex-col items-center justify-center text-center p-8 hover:scale-105 transform transition-all duration-300 border-2 border-dashed border-primaryGold-400 overflow-hidden group"
                aria-label="See All Expertises"
            >
                {/* Glassmorphism effect */}
                <div className="absolute inset-0 bg-white/60 backdrop-blur-md animate-pulse pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center">
                    <FaLightbulb className="text-primaryGold-600 text-5xl mb-4 animate-float" />
                    {/* <h3 className="text-2xl font-extrabold text-primaryBlue-900 mb-2">
                        See All Expertises
                    </h3> */}
                    <p className="text-primaryBlue-800 text-base mb-2">
                        Explore our full range of legal services and industry solutions.
                    </p>
                    <span className="inline-block mt-2 px-6 py-2 bg-primaryBlue-900 text-white rounded-full font-semibold shadow-md group-hover:bg-primaryGold-700 transition">
                        Discover More
                    </span>
                </div>
            </Link>
        </div>
        {/* Custom animation for floating icon */}
        <style>{`
            @keyframes float {
                0% { transform: translateY(0);}
                50% { transform: translateY(-10px);}
                100% { transform: translateY(0);}
            }
            .animate-float { animation: float 2.5s ease-in-out infinite; }
        `}</style>
    </section>
);

export default Expertise;
