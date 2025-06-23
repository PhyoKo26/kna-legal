import React, { useEffect, useState } from "react";
import {
    // FaPhone,
    FaEnvelope,
    FaLinkedin,
    FaFacebook,
    FaGraduationCap,
    FaBriefcase,
} from "react-icons/fa";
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


const TeamPortfolio = () => {
    const [isLargeScreen, setIsLargeScreen] = useState(() => window.innerWidth >= 1024);

    useEffect(() => {
        const handleResize = () => {
            setIsLargeScreen(window.innerWidth >= 1024);
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <main className="max-w-7xl mx-auto py-20 px-6 space-y-20">
            <h2 className="text-5xl font-extrabold text-center text-primaryBlue-900 mb-16">
                Meet Our Professionals
            </h2>

            {team.map((member) => (
                <div
                    key={member.name}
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
                                {member.bio.map((paragraph, i) => (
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
                    <div className="px-10 pt-10 space-y-8">
                        {/* Education */}
                        <section>
                            <SectionTitle icon={<FaGraduationCap className="text-primaryGold" />}>Education</SectionTitle>
                            <ul className="list-disc list-inside text-primaryBlue-700 space-y-1">
                                {member.education.map((edu, i) => (
                                    <li key={i}>{edu}</li>
                                ))}
                            </ul>
                        </section>

                        {/* Professional Experience */}
                        <section>
                            <SectionTitle icon={<FaBriefcase className="text-primaryGold" />}>Professional Experience</SectionTitle>
                            <ul className="list-disc list-inside text-primaryBlue-700 space-y-1">
                                {member.experience.map((exp, i) => (
                                    <li key={i}>{exp}</li>
                                ))}
                            </ul>
                        </section>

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
            ))}
        </main>
    );
};

export default TeamPortfolio;
