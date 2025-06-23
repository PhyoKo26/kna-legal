import React from "react";
import {
    // FaPhone,
    FaEnvelope,
    FaLinkedin,
    FaFacebook,
    FaGraduationCap,
    FaBriefcase,
} from "react-icons/fa";

const yearsSince = (startYear: number) => new Date().getFullYear() - startYear;

const team = [
    {
        name: "Kyi Chan Nyein",
        title: "Managing Partner",
        expYear: yearsSince(2005),
        practiceAreas: [
            "Mergers & Acquisitions",
            "Labor & Employment",
            "Licensing & Regulatory",
            "Telecommunications",
            "Logistics",
            "Construction",
            "Finance",
            "Dispute Resolution",
        ],
        bio: [
            "Kyi Chan Nyein is a Myanmar qualified lawyer and founder of K & A Legal Alliance, who provides legal advice in both Japanese and the Myanmar language to mainly Japanese companies that are considering expanding or which have already expanded their businesses into Myanmar.",
            "He specializes in mergers & acquisitions including legal due diligence, drafting, and executing and negotiating joint-venture and share transfer agreements; labor & employment matters including dispute resolution between employers and employees, and redundancy arrangements, etc.; the acquisition of various licenses for various business sectors; negotiations with Myanmar government authorities for various projects; and general legal research relating to Myanmar.",
            "He also has a wide range of experience advising on matters relating to telecommunications, logistics, construction, finance and dispute resolution.",
            "Kyi Chan Nyein has a broad network in Myanmar including with government authorities, through his involvement in various law-reform projects, research on Myanmar’s legal system, and his long-term experience in Myanmar.",
            "He is the recipient of several awards including Asialaw Leading Lawyers 2017 (Rising Star), Asialaw Profiles 2018 (Recommended Individuals), and Chambers Asia-Pacific 2022 (Associates to Watch).",
        ],
        education: [
            "Waseda University Graduate School of Law, Public International Law (LL.M.)",
            "Waseda University (LL.B.)",
            "Center for Japanese Language Waseda University (Japanese Language Advanced Course)",
            "University of Taunggyi (LL.B.)",
        ],
        experience: [
            "2014 – 2025 - Nishimura & Asahi Yangon Office",
            "2006 – 2007 - LEARNERS English & Japanese Centre (Myanmar)",
            "2005 – 2006 - Myat Kaung & Partners Law Firm (Myanmar)",
        ],
        phone: null,
        email: null,
        linkedin: null,
        facebook: null,
        img: "/images/team/kyi-chan-nyein.jpg",
    },
    {
        name: "Saw Nyan Htun",
        title: "Partner",
        expYear: yearsSince(2012),
        practiceAreas: [
            "General Corporate Advisory",
            "Cross-border Transactions",
            "Foreign Direct Investment (FDI)",
            "Mergers and Acquisitions (M&A)",
            "Regulatory Compliance",
            "Employment Law",
            "Dispute Resolution",
        ],
        bio: [
            "Saw Nyan Htun is a Myanmar-qualified lawyer and co-founder of K & A Legal Alliance. He provides legal advice in both English and Myanmar to foreign and local companies that are planning to enter, or have already established operations in, Myanmar.",
            "His practice covers a wide range of legal services, including general corporate advisory, cross-border transactions, foreign direct investment (FDI), mergers and acquisitions (M&A), regulatory compliance, employment law, and dispute resolution.",
            "He has played a key role in assisting international investors with structuring and executing investments in Myanmar, including securing approvals from regulatory bodies such as the Myanmar Investment Commission (MIC) and Special Economic Zone Management Committees.",
            "Saw Nyan Htun is known for his ability to bridge local legal frameworks with international standards, offering strategic guidance on business formation, joint ventures, corporate governance, and shareholder arrangements.",
            "His expertise in cross-border transactions and M&A is backed by a strong track record in legal due diligence, contract negotiation, and post-deal integration.",
            "He also advises clients on regulatory compliance, helping businesses navigate licensing, reporting obligations, and sector-specific regulations.",
            "He supports companies with drafting contracts, developing workplace policies, and resolving labor disputes in employment laws in Myanmar.",
            "He acts as a liaison between foreign investors and local litigators to ensure that legal outcomes align with global expectations.",
        ],
        education: [
            "Yangon University (LL.M.)",
            "Yangon University (LL.B.)",
            "Assumption University (B.S.)",
            "Mawlamyine University (B.A.)",
        ],
        experience: [
            "2018 – 2025 - Associate, Nishimura & Asahi, Yangon Office",
            "2014 – 2016 - Paralegal, Nishimura & Asahi, Yangon Office",
            "2013 – 2014 - Business Development/Knowledge Coordinator, Baker & McKenzie, Yangon",
            "2012 – 2013 - Business Coordinator, Baker & McKenzie, Bangkok",
        ],
        phone: null,
        email: null,
        linkedin: null,
        facebook: null,
        img: "/images/team/saw-nyan-htun.jpg",
    },
];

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

const TeamPortfolio = () => (
    <main className="max-w-7xl mx-auto py-20 px-6 space-y-20">
        <h2 className="text-5xl font-extrabold text-center text-primaryBlue-900 mb-16">
            Meet Our Professionals
        </h2>

        {team.map((member) => (
            <div
                key={member.name}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div
                    className="flex flex-col lg:flex-row">
                    {/* Details Left */}
                    <div className="lg:w-2/3 p-10 flex flex-col justify-center space-y-8">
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

                    {/* Image Right */}
                    <div className="lg:w-1/3 relative">
                        <img
                            src={member.img}
                            alt={member.name}
                            className="w-full h-full object-cover rounded-tr-3xl rounded-br-3xl"
                            loading="lazy"
                        />
                    </div>
                </div>
                <div className="px-10 space-y-8">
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

export default TeamPortfolio;
