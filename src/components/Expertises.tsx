import React from "react";
import { Link } from "react-router-dom";
import {
    FaBuilding,
    FaGlobeAsia,
    FaLightbulb,
    FaHandHoldingUsd,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";

const expertise = [
    {
        id: 1,
        icon: <FaBuilding className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Expertise_Home_Title1",
        desc: "Expertise_Home_Desc1"
    },
    {
        id: 2,
        icon: <FaGlobeAsia className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Expertise_Home_Title2",
        desc: "Expertise_Home_Desc2"
    },
    {
        id: 3,
        icon: <FaHandHoldingUsd className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Expertise_Home_Title3",
        desc: "Expertise_Home_Desc3"
    }
];


const Expertise: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section className="max-w-6xl mx-auto py-16 px-4 sm:px-8">
            <h2 className="text-4xl font-extrabold text-primaryBlue-900 mb-12 text-center">
                <Link
                    to="/expertise"
                    aria-label="See Full Team"
                >
                    {t('Expertise')}
                </Link>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
                {expertise.map(({ id, icon, title, desc }) => (
                    <Link
                        to={`/expertise`}
                        aria-label="See All Expertises"
                        key={id}
                        className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center text-center hover:shadow-xl transition transform hover:-translate-y-1"
                    >
                        {icon}
                        <h3 className="text-xl font-semibold text-primaryGold-600 mb-2">{t(title)}</h3>
                        <p className="text-primaryBlue-700">{t(desc)}</p>
                    </Link>
                ))}

                {/* CTA Card */}
                <Link
                    to="/expertise"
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
                            {t('Expertise_More')}
                        </p>
                        <span className="inline-block mt-2 px-6 py-2 bg-primaryBlue-900 text-white rounded-full font-semibold shadow-md group-hover:bg-primaryGold-700 transition">
                            {t('Discover_More')}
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
};

export default Expertise;
