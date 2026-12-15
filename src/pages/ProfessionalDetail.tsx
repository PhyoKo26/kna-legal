import React, { useEffect, useState } from "react";
import {
    // FaPhone,
    FaEnvelope,
    FaLinkedin,
    FaFacebook,
    FaGraduationCap,
    FaBriefcase,
    FaLanguage,
    // FaAward,
    FaArrowLeft,
} from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";
import { team } from "../data/professional";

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
                    Go Back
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
                            <h3 className="text-4xl font-bold text-primaryBlue-900">{member.name}</h3>
                            <p className="text-primaryGold-700 font-semibold text-2xl mt-1">
                                {member.title} &middot; {member.expYear} yrs experience
                            </p>
                            <p className="text-primaryBlue-700 mt-3 max-w-xl">
                                <strong>Practice Areas:</strong> {member.practiceAreas.join(", ")}
                            </p>
                        </div>

                        {/* Biography paragraphs */}
                        <section className="text-primaryBlue-700 space-y-4 max-w-xl">
                            {member.bio.map((paragraph: any, i: any) => (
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
                        <SectionTitle icon={<FaGraduationCap className="text-primaryGold" />}>Education</SectionTitle>
                        <ul className="list-disc list-inside text-primaryBlue-700 space-y-1">
                            {member.education.map((edu: any, i: any) => (
                                <li key={i}>{edu}</li>
                            ))}
                        </ul>
                    </section>

                    {/* Language */}
                    <section className="mt-8">
                        <SectionTitle icon={<FaLanguage className="text-primaryGold" />}>Languages</SectionTitle>
                        <div className="flex flex-wrap gap-3 mt-2">
                            {member.language.map((lang: any, i: any) => (
                                <span
                                    key={i}
                                    className="bg-primaryBlue text-primaryGold px-3 py-1 rounded-full font-semibold shadow-sm"
                                >
                                    {languageFlags[lang] || "🏳️"} {lang}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* Professional Experience */}
                    <section className="mt-8">
                        <SectionTitle icon={<FaBriefcase className="text-primaryGold" />}>Professional Experience</SectionTitle>
                        <ul className="list-disc list-inside text-primaryBlue-700 space-y-1">
                            {member.experience.map((exp: any, i: any) => (
                                <li key={i}>{exp}</li>
                            ))}
                        </ul>
                    </section>

                    {/* Awards and Recognition */}
                    {/* {member.awards && member.awards.length > 0 && (
                        <section className="mt-8">
                            <SectionTitle icon={<FaAward className="text-primaryGold" />}>
                                Awards and Recognition
                            </SectionTitle>
                            <div className="bg-gradient-to-r from-primaryGold/10 via-primaryGold/0 to-primaryBlue-100/30 border-l-8 border-primaryGold p-8 rounded-2xl shadow-lg space-y-8">
                                <p className="text-primaryBlue-900 text-lg leading-relaxed font-semibold">
                                    Kyi Chan Nyein has been recognized for his outstanding legal expertise and contributions to the profession through numerous prestigious awards. His accolades include:
                                </p>
                                <ul className="list-disc list-inside text-primaryBlue-700 space-y-2 mb-6 pl-5">
                                    {member.awards.map(({ title }: any) => (
                                        <li>{title}</li>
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
                                    These recognitions underscore his commitment to excellence and his growing influence in the field of international and corporate law.
                                </p>
                            </div>
                        </section>
                    )} */}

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
                        {member.email && (
                            <a
                                href={`mailto:${member.email}`}
                                className="flex items-center gap-2 hover:text-primaryGold-600 transition"
                                aria-label={`Email ${member.name}`}
                            >
                                <FaEnvelope size={20} className="text-primaryGold" /> {member.email}
                            </a>
                        )}
                        {member.linkedin && (
                            <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-primaryGold-600 transition"
                                aria-label={`LinkedIn profile of ${member.name}`}
                            >
                                <FaLinkedin size={20} className="text-primaryGold" /> LinkedIn
                            </a>
                        )}
                        {member.facebook && (
                            <a
                                href={member.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 hover:text-primaryGold-600 transition"
                                aria-label={`Facebook profile of ${member.name}`}
                            >
                                <FaFacebook size={20} className="text-primaryGold" /> Facebook
                            </a>
                        )}
                    </div>
                </div>
            </div>
            {/* ))} */}
        </main>
    );
};

export default TeamPortfolioDetail;
