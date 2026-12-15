import React, { useEffect, useState } from "react";
import {
    // FaPhone,
    FaEnvelope,
    FaLinkedin,
    FaFacebook,
    FaGraduationCap,
    FaBriefcase,
    FaLanguage,
    FaAward,
    FaArrowLeft,
} from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";
import { team } from "../data/professional";
import { useTranslation } from "react-i18next";

const SectionTitle = ({
    icon,
    children,
}: {
    icon?: React.ReactNode;
    children: React.ReactNode;
}) => (
    <h4 className="flex items-center gap-2 text-xl font-semibold text-primaryBlue-900 mb-3">
        {icon}
        {children}
    </h4>
);

const languageFlags: any = {
    Myanmar: "🇲🇲",
    Japanese: "🇯🇵",
    English: "🇬🇧",
};

const TeamPortfolioDetail = () => {
    const navigate = useNavigate();
    const { i18n, t } = useTranslation();
    const currentLanguage = i18n.language || "en";
    const { id } = useParams<{ id: string }>();
    const [isLargeScreen, setIsLargeScreen] = useState(() => window.innerWidth >= 1024);

    const [member, setProfile] = useState('') as any;

    useEffect(() => {
        const found = team.find((s) => s.id === id) || null;
        setProfile(found as any);
    }, [id]);

    useEffect(() => {
        const handleResize = () => {
            setIsLargeScreen(window.innerWidth >= 1024);
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    if (!member) {
        return (
            <p className="p-8 text-center text-red-600 font-semibold">
                Profile not found.
            </p>
        );
    }

    const getLocalizedBio = (memberObj: any) => {
        if (currentLanguage === 'my') return memberObj.bio_my || memberObj.bio;
        if (currentLanguage === 'jp') return memberObj.bio_jp || memberObj.bio;
        return memberObj.bio;
    };

    const getLocalizedEducation = (memberObj: any) => {
        if (currentLanguage === 'my') return memberObj.education_my || memberObj.education;
        if (currentLanguage === 'jp') return memberObj.education_jp || memberObj.education;
        return memberObj.education;
    };

    const getLocalizedLanguages = (memberObj: any) => {
        if (currentLanguage === 'my') return memberObj.language_my || memberObj.language;
        if (currentLanguage === 'jp') return memberObj.language_jp || memberObj.language;
        return memberObj.language;
    };
    const getLocalizedExperience = (memberObj: any) => {
        if (currentLanguage === 'my') return memberObj.experience_my || memberObj.experience;
        if (currentLanguage === 'jp') return memberObj.experience_jp || memberObj.experience;
        return memberObj.experience;
    };
    const getLocalizedAwards = (memberObj: any) => {
        if (currentLanguage === 'my') return memberObj.awards_my || memberObj.awards;
        if (currentLanguage === 'jp') return memberObj.awards_jp || memberObj.awards;
        return memberObj.awards;
    };

    return (
        <main className="max-w-7xl mx-auto py-20 px-6 space-y-20">
            {/* Go Back Button */}
            <div className="mb-10">
                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-primaryGold font-semibold bg-primaryBlue-700 hover:bg-primaryGold hover:text-primaryBlue-900 transition px-4 py-2 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-primaryGold"
                    aria-label="Go back"
                >
                    <FaArrowLeft />
                    {t('Go_Back')}
                </button>
            </div>

            {/* {team.map((member) => ( */}
            <div
                // key={member.name}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="flex flex-col-reverse md:flex-row bg-cover bg-top bg-no-repeat"
                    style={{ backgroundImage: isLargeScreen ? "none" : "none" }} // `url(${member.bgimg})`
                    aria-hidden="true"
                >
                    {/* Details Left */}
                    <div className="md:w-2/3 p-10 flex flex-col justify-center space-y-8">
                        <div>
                            <h3 className="text-4xl font-bold text-primaryBlue-900">
                                {currentLanguage === 'my'
                                    ? (member.name_my || member.name)
                                    : currentLanguage === 'jp'
                                        ? (member.name_jp || member.name)
                                        : member.name
                                }
                            </h3>
                            <p className="text-primaryGold-700 font-semibold text-2xl mt-1">
                                {currentLanguage === 'my'
                                    ? (member.title_my || member.title)
                                    : currentLanguage === 'jp'
                                        ? (member.title_jp || member.title)
                                        : member.title
                                }
                                {' '}&middot;{' '}{member.expYear} {t('years_experience')}
                            </p>
                            <p className="text-primaryBlue-700 mt-3 max-w-xl">
                                <strong>{t('Practice_Areas')}:</strong>{' '}
                                {
                                    (currentLanguage === 'my'
                                        ? (member.practiceAreas_my || member.practiceAreas)
                                        : currentLanguage === 'jp'
                                            ? (member.practiceAreas_jp || member.practiceAreas)
                                            : member.practiceAreas
                                    ).join(", ")
                                }
                            </p>
                        </div>

                        {/* Biography paragraphs */}
                        <section className="text-primaryBlue-700 space-y-4 max-w-xl">
                            {getLocalizedBio(member)?.map((paragraph: string, i: number) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </section>
                    </div>

                    {/* Image Right lg:hidden*/}
                    <div className="md:w-1/2 relative ">
                        <img
                            src={member.img}
                            alt={member.name}
                            className="w-full md:h-3/4 object-cover rounded-tr-3xl"
                            loading="lazy"
                        />
                    </div>
                </div>
                <div className="px-10 space-y-8">
                    {/* Education */}
                    <section>
                        <SectionTitle icon={<FaGraduationCap className="text-primaryGold" />}>{t('Education')}</SectionTitle>
                        <ul className="list-disc list-inside text-primaryBlue-700 space-y-1">
                            {getLocalizedEducation(member)?.map((edu: string, i: number) => (
                                <li key={i}>{edu}</li>
                            ))}
                        </ul>
                    </section>

                    {/* Language */}
                    <section className="mt-8">
                        <SectionTitle icon={<FaLanguage className="text-primaryGold" />}>{t('Languages')}</SectionTitle>
                        {/* <div className="flex flex-wrap gap-3 mt-2">
                            {member.language.map((lang: any, i: any) => (
                                <span
                                    key={i}
                                    className="bg-primaryBlue text-primaryGold px-3 py-1 rounded-full font-semibold shadow-sm"
                                >
                                    {languageFlags[lang] || "🏳️"} {lang}
                                </span>
                            ))}
                        </div> */}
                        <div className="flex flex-wrap gap-3 mt-2">
                            {getLocalizedLanguages(member)?.map((lang: string, i: number) => {
                                // Fall back to the original English array at index `i` for flag lookup
                                const baseLang = member.language?.[i] || lang;

                                return (
                                    <span
                                        key={i}
                                        className="bg-primaryBlue text-primaryGold px-3 py-1 rounded-full font-semibold shadow-sm"
                                    >
                                        {languageFlags[baseLang] || "🏳️"} {lang}
                                    </span>
                                );
                            })}
                        </div>
                    </section>

                    {/* Professional Experience */}
                    <section className="mt-8">
                        <SectionTitle icon={<FaBriefcase className="text-primaryGold" />}>{t('Professional_Experience')}</SectionTitle>
                        <ul className="list-disc list-inside text-primaryBlue-700 space-y-1">
                            {getLocalizedExperience(member)?.map((exp: string, i: number) => (
                                <li key={i}>{exp}</li>
                            ))}
                        </ul>
                    </section>

                    {/* Awards and Recognition */}
                    {member.awards && member.awards.length > 0 && (
                        <section className="mt-8">
                            <SectionTitle icon={<FaAward className="text-primaryGold" />}>
                                {t('Awards&Recognition')}
                            </SectionTitle>
                            <div className="bg-gradient-to-r from-primaryGold/10 via-primaryGold/0 to-primaryBlue-100/30 border-l-8 border-primaryGold p-8 rounded-2xl shadow-lg space-y-8">
                                <p className="text-primaryBlue-900 text-lg leading-relaxed font-semibold">
                                    {t('AwardsDesc1')}
                                </p>
                                <ul className="list-disc list-inside text-primaryBlue-700 space-y-2 mb-6 pl-5">
                                    {getLocalizedAwards(member)?.map((award: any, i: number) => (
                                        <li key={i}>{award.title}</li>
                                    ))}
                                </ul>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
                                    {member.awardImages.map(({ imageUrl }: any, index: any) => (
                                        <div key={index} className="flex justify-center">
                                            {imageUrl && (
                                                <img
                                                    src={imageUrl}
                                                    alt={`Award ${index + 1}`}
                                                    className="w-3/4 aspect-square rounded-lg object-contain"
                                                    loading="lazy"
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <p className="text-primaryBlue-700 text-base leading-relaxed mt-4">
                                    {t('AwardsDesc2')}
                                </p>
                            </div>
                        </section>
                    )}

                    {/* Contact */}
                    <div className="flex flex-wrap gap-6 mt-6 text-primaryBlue-700">
                        {/* {member.phone && (
                            <a
                                href={`tel:${member?.phone?.replace(/[^+\d]/g, "")}`}
                                className="flex items-center gap-2 hover:text-primaryGold-600 transition"
                                aria-label={`Call ${member.name}`}
                            >
                                <FaPhone size={20} className="text-primaryGold" /> {member.phone}
                            </a>
                        )} */}
                        {/* {member.email && (
                            <a
                                href={`mailto:${member.email}`}
                                className="flex items-center gap-2 hover:text-primaryGold-600 transition"
                                aria-label={`Email ${member.name}`}
                            >
                                <FaEnvelope size={20} className="text-primaryGold" /> {member.email}
                            </a>
                        )} */}
                        {/* {member.linkedin && (
                            <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-primaryGold-600 transition"
                                aria-label={`LinkedIn profile of ${member.name}`}
                            >
                                <FaLinkedin size={20} className="text-primaryGold" /> LinkedIn
                            </a>
                        )} */}
                        {/* {member.facebook && (
                            <a
                                href={member.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-primaryGold-600 transition"
                                aria-label={`Facebook profile of ${member.name}`}
                            >
                                <FaFacebook size={20} className="text-primaryGold" /> Facebook
                            </a>
                        )} */}
                    </div>
                </div>
            </div>
            {/* ))} */}
        </main>
    );
};

export default TeamPortfolioDetail;
