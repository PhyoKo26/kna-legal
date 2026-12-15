import React from "react";
import { Link } from "react-router-dom";
import { team } from "../data/professional";
import { useTranslation } from "react-i18next";

const Professional: React.FC = () => {
    const { i18n, t } = useTranslation();
    const currentLanguage = i18n.language || "en";

    return (
        <section className="max-w-5xl mx-auto pb-20 px-4 sm:px-8">
            <h2 className="text-4xl font-extrabold text-primaryBlue-900 mb-12 text-center">
                <Link
                    to="/professionals"
                    aria-label="See Full Team"
                >
                    {t('Professionals')}
                </Link>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
                {team.map((member) => (
                    <Link
                        to={`/professionals/${member.id}`}
                        aria-label="See Full Team"
                        key={member.name}
                        className="relative bg-white/70 backdrop-blur-md rounded-3xl shadow-xl p-8 flex flex-col items-center text-center hover:shadow-2xl transition-all duration-300 border border-primaryGold-100 group"
                    >
                        {/* Animated gradient border */}
                        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-primaryGold-200 via-white/30 to-primaryBlue-200 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none z-0" />
                        {/* Profile image */}
                        <img
                            src={member.img}
                            alt={member.name}
                            className="w-28 h-28 object-cover rounded-full mb-4 shadow-lg border-4 border-primaryGold-100 group-hover:scale-105 transition-transform duration-300 z-10"
                            loading="lazy"
                        />
                        <h3 className="text-xl font-bold text-primaryBlue-900 z-10">
                            {currentLanguage === 'my'
                                ? (member.name_my || member.name)
                                : currentLanguage === 'jp'
                                    ? (member.name_jp || member.name)
                                    : member.name
                            }
                        </h3>
                        <p className="text-primaryGold-700 font-semibold z-10">
                            {currentLanguage === 'my'
                                ? (member.title_my || member.title)
                                : currentLanguage === 'jp'
                                    ? (member.title_jp || member.title)
                                    : member.title
                            }
                        </p>
                        <p className="text-primaryBlue-700 text-sm mt-2 z-10">
                            {member.expYear} {t('years_experience')}
                        </p>
                        {/* <p className="text-primaryBlue-700 text-sm mt-1 z-10">
                        <strong>Practice Areas:</strong> {member.practiceAreas.join(", ")}
                    </p> */}
                    </Link>
                ))}

                {/* Innovative CTA Card */}
                <Link
                    to="/professionals"
                    className="relative bg-gradient-to-br from-primaryGold-200 via-primaryBlue-50 to-primaryBlue-200 rounded-3xl shadow-2xl flex flex-col items-center justify-center text-center p-8 hover:scale-105 transform transition-all duration-500 border-2 border-dashed border-primaryGold-400 overflow-hidden group"
                    aria-label="See Full Team"
                >
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-md animate-pulse pointer-events-none" />
                    <div className="relative z-10 flex flex-col items-center">
                        <svg
                            className="w-16 h-16 mb-4 animate-float"
                            viewBox="0 0 64 64"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {/* Central figure */}
                            <circle cx="32" cy="28" r="10" fill="#FFD700" opacity="0.95" />
                            <ellipse cx="32" cy="46" rx="11" ry="6" fill="#FFD700" opacity="0.7" />
                            {/* Left figure */}
                            <circle cx="18" cy="36" r="7" fill="#2563eb" opacity="0.85" />
                            <ellipse cx="18" cy="48" rx="7" ry="4" fill="#2563eb" opacity="0.5" />
                            {/* Right figure */}
                            <circle cx="46" cy="36" r="7" fill="#2563eb" opacity="0.85" />
                            <ellipse cx="46" cy="48" rx="7" ry="4" fill="#2563eb" opacity="0.5" />
                            {/* Abstract connection lines */}
                            <path d="M25 35 Q32 40 39 35" stroke="#1e293b" strokeWidth="1.5" opacity="0.3" fill="none" />
                            {/* Subtle shadow for depth */}
                            <ellipse cx="32" cy="56" rx="24" ry="4" fill="#000" opacity="0.07" />
                        </svg>
                        {/* <h3 className="text-2xl font-extrabold text-primaryBlue-900 mb-2">
                        See Our Professionals
                    </h3> */}
                        <p className="text-primaryBlue-800 text-base mb-2">
                            {t('Professionals_More')}
                        </p>
                        <span className="inline-block mt-2 px-6 py-2 bg-primaryBlue-900 text-white rounded-full font-semibold shadow-md group-hover:bg-primaryGold-700 transition">
                            {t('Explore_More')}
                        </span>
                    </div>
                </Link>
            </div>
            {/* Custom animation for floating SVG */}
            <style>{`
            @keyframes float {
                0% { transform: translateY(0);}
                50% { transform: translateY(-12px);}
                100% { transform: translateY(0);}
            }
            .animate-float { animation: float 2.5s ease-in-out infinite; }
        `}</style>
        </section>
    );
};

export default Professional;
