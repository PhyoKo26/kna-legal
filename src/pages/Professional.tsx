import { FaLinkedin, FaAward, FaNewspaper, FaPhone, FaEnvelope, FaFacebook } from "react-icons/fa";

const team = [
    {
        name: "Jane Doe",
        title: "Partner",
        experience: 15,
        practiceAreas: ["Criminal Law", "Civil Rights"],
        notableCases: [
            "Successfully defended landmark case X vs. Y",
            "Pioneered reform in Z legislation",
        ],
        certifications: ["Bar Admission - NY", "Certified Criminal Law Specialist"],
        awards: ["Top Lawyer Award 2023", "Client Choice Award 2022"],
        testimonials: [
            {
                quote:
                    "Jane's expertise and dedication saved my case. Highly recommend!",
                client: "A. Johnson",
            },
        ],
        media: [
            {
                type: "Article",
                title: "Legal Insights on Reforming Criminal Law",
                url: "#",
            },
            {
                type: "Speaking Engagement",
                title: "Keynote at National Law Conference 2024",
                url: "#",
            },
        ],
        img: "/images/team/member-1.jpg",
        phone: "+1 (555) 123-4567",
        email: "jane.doe@example.com",
        linkedin: "https://linkedin.com/in/janedoe",
        facebook: "https://facebook.com/janedoe",
    },
    {
        name: "John Smith",
        title: "Associate",
        experience: 7,
        practiceAreas: ["Family Law", "Estate Planning"],
        notableCases: [
            "Handled high-profile custody case ABC",
            "Led successful estate settlement for XYZ family",
        ],
        certifications: ["Bar Admission - CA"],
        awards: ["Rising Star Award 2023"],
        testimonials: [
            {
                quote:
                    "John was compassionate and professional throughout our case.",
                client: "M. Lee",
            },
        ],
        media: [
            {
                type: "Press Mention",
                title: "Featured in Family Law Today Magazine",
                url: "#",
            },
        ],
        img: "/images/team/member-2.jpg",
        phone: "+1 (555) 123-4567",
        email: "jane.doe@example.com",
        linkedin: "https://linkedin.com/in/janedoe",
        facebook: "https://facebook.com/janedoe",
    },
    // {
    //     name: "Emily Clark",
    //     title: "Senior Counsel",
    //     experience: 12,
    //     practiceAreas: ["Corporate Law", "Mergers & Acquisitions"],
    //     notableCases: [
    //         "Led merger negotiations for Fortune 500 company",
    //         "Advised on international corporate compliance",
    //     ],
    //     certifications: ["Bar Admission - NY", "Certified Corporate Lawyer"],
    //     awards: ["Corporate Excellence Award 2022"],
    //     testimonials: [
    //         {
    //             quote:
    //                 "Emily’s strategic advice was invaluable to our business success.",
    //             client: "Global Tech Inc.",
    //         },
    //     ],
    //     media: [
    //         {
    //             type: "Article",
    //             title: "Navigating M&A in a Global Market",
    //             url: "#",
    //         },
    //         {
    //             type: "Speaking Engagement",
    //             title: "Panelist at International Business Law Summit 2023",
    //             url: "#",
    //         },
    //     ],
    //     img: "/images/team/member-3.jpg",
    //     phone: "+1 (555) 123-4567",
    //     email: "jane.doe@example.com",
    //     linkedin: "https://linkedin.com/in/janedoe",
    //     facebook: "https://facebook.com/janedoe",
    // },
];

const SectionTitle = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
    <h4 className="flex items-center gap-2 text-xl font-semibold text-primaryBlue-900 mb-3">
        {icon}
        {children}
    </h4>
);

const TeamPortfolio = () => (
    <main className="max-w-7xl mx-auto py-20 px-6 space-y-20">
        <h2 className="text-5xl font-extrabold text-center text-primaryBlue-900 mb-16">Meet Our Professional</h2>

        {team.map((member) => (
            <div
                key={member.name}
                className="flex flex-col lg:flex-row bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
                {/* Details Left */}
                <div className="lg:w-2/3 p-10 flex flex-col justify-center space-y-8">
                    <div>
                        <h3 className="text-4xl font-bold text-primaryBlue-900">{member.name}</h3>
                        <p className="text-primaryGold-700 font-semibold text-2xl mt-1">
                            {member.title} &middot; {member.experience} yrs experience
                        </p>
                        <p className="text-primaryBlue-700 mt-3 max-w-xl">
                            <strong>Practice Areas:</strong> {member.practiceAreas.join(", ")}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Achievements */}
                        <section>
                            <SectionTitle icon={<FaAward className="text-primaryGold" />}>Achievements</SectionTitle>
                            <ul className="list-disc list-inside text-primaryBlue-700 space-y-1">
                                {member.notableCases.map((c, i) => (
                                    <li key={i}>{c}</li>
                                ))}
                                {member.certifications.map((c, i) => (
                                    <li key={`cert-${i}`}>{c}</li>
                                ))}
                                {member.awards.map((a, i) => (
                                    <li key={`award-${i}`}>{a}</li>
                                ))}
                            </ul>
                        </section>

                        {/* Client Testimonials (uncomment if needed) */}
                        {/* <section>
                            <SectionTitle icon={<FaQuoteLeft className="text-primaryGold-600" />}>Client Testimonials</SectionTitle>
                            {member.testimonials.map(({ quote, client }, i) => (
                                <blockquote key={i} className="italic text-primaryBlue-600 border-l-4 border-primaryGold-400 pl-4 mb-4">
                                    “{quote}” <br />
                                    <span className="font-semibold">- {client}</span>
                                </blockquote>
                            ))}
                        </section> */}

                        {/* Media & Publications */}
                        <section className="md:col-span-2">
                            <SectionTitle icon={<FaNewspaper className="text-primaryGold" />}>Media & Publications</SectionTitle>
                            <ul className="list-disc list-inside text-primaryBlue-700 space-y-1 max-w-xl">
                                {member.media.map(({ type, title }, i) => (
                                    <li key={i}>
                                        <a
                                            // href={url}
                                            // target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primaryBlue-700 hover:text-primaryGold-600 transition"
                                        >
                                            {type}: {title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-wrap gap-6 mt-6 text-primaryBlue-700">
                        {/* Phone */}
                        {member.phone && (
                            <a
                                href={`tel:${member.phone.replace(/[^+\d]/g, "")}`}
                                className="flex items-center gap-2 hover:text-primaryGold-600 transition"
                                aria-label={`Call ${member.name}`}
                            >
                                <FaPhone size={20} className="text-primaryGold" /> {member.phone}
                            </a>
                        )}

                        {/* Email */}
                        {member.email && (
                            <a
                                href={`mailto:${member.email}`}
                                className="flex items-center gap-2 hover:text-primaryGold-600 transition"
                                aria-label={`Email ${member.name}`}
                            >
                                <FaEnvelope size={20} className="text-primaryGold" /> {member.email}
                            </a>
                        )}

                        {/* LinkedIn */}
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

                        {/* Facebook */}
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
        ))}
    </main>
);

export default TeamPortfolio;
