import React from "react";
import {
    FaAward,
    FaHandshake,
    FaLightbulb,
    FaUserShield,
    // FaBuilding,
    // FaGavel,
    // FaGlobeAsia,
    // FaHouseUser,
    // FaMoneyBillWave
} from "react-icons/fa";

const values = [
    {
        icon: <FaUserShield className="text-primaryGold text-3xl mb-2" />,
        title: "Integrity",
        desc: "We uphold the highest ethical standards in every aspect of our work.",
    },
    {
        icon: <FaAward className="text-primaryGold text-3xl mb-2" />,
        title: "Excellence",
        desc: "We strive for legal precision and strategic insight in all our services.",
    },
    {
        icon: <FaHandshake className="text-primaryGold text-3xl mb-2" />,
        title: "Client-Centricity",
        desc: "We prioritize our clients’ goals and tailor our approach to meet their unique needs.",
    },
    {
        icon: <FaLightbulb className="text-primaryGold text-3xl mb-2" />,
        title: "Innovation",
        desc: "We embrace modern legal tools and thinking to stay ahead in a rapidly changing world.",
    },
];

// const expertise = [
//     {
//         icon: <FaBuilding className="text-primaryBlue-700 text-2xl mb-2" />,
//         title: "Corporate & Commercial Law",
//         desc: "Structuring, mergers and acquisitions, joint ventures, and corporate governance.",
//     },
//     {
//         icon: <FaGlobeAsia className="text-primaryBlue-700 text-2xl mb-2" />,
//         title: "Foreign Investment Advisory",
//         desc: "Guiding international clients through Myanmar’s regulatory landscape.",
//     },
//     {
//         icon: <FaUserShield className="text-primaryBlue-700 text-2xl mb-2" />,
//         title: "Regulatory Compliance",
//         desc: "Ensuring businesses meet local and international legal standards.",
//     },
//     {
//         icon: <FaGavel className="text-primaryBlue-700 text-2xl mb-2" />,
//         title: "Dispute Resolution",
//         desc: "Representing clients in litigation, arbitration, and alternative dispute resolution.",
//     },
//     {
//         icon: <FaHouseUser className="text-primaryBlue-700 text-2xl mb-2" />,
//         title: "Real Estate & Infrastructure",
//         desc: "Advising on property transactions, development projects, and land use regulations.",
//     },
//     {
//         icon: <FaMoneyBillWave className="text-primaryBlue-700 text-2xl mb-2" />,
//         title: "Banking & Finance",
//         desc: "Supporting financial institutions and borrowers with transactional and regulatory matters.",
//     },
// ];

const About: React.FC = () => (
    <main className="max-w-5xl mx-auto py-16 px-6 sm:px-12">
        {/* Hero Section */}
        <section className="relative text-center mb-20">
            <div className="absolute inset-0 bg-gradient-to-r from-primaryGold/10 via-primaryGold/0 to-primaryBlue-100/30 pointer-events-none rounded-3xl blur-md" />
            <h1 className="relative text-5xl font-extrabold text-primaryBlue-900 mb-4 drop-shadow-lg tracking-tight">
                About Us
            </h1>
            {/* <p className="relative text-xl text-primaryBlue-700 max-w-3xl mx-auto font-medium">
                <span className="font-semibold text-primaryGold">K &amp; A Legal Alliance Limited</span> is a dynamic and forward-thinking law firm founded by <span className="font-semibold">Kyi Chan Nyein</span> and <span className="font-semibold">Saw Nyan Htun</span>, two seasoned legal professionals with extensive experience in international and domestic legal practice.
            </p> */}
        </section>

        {/* Founders */}
        <section className="mb-16 w-full bg-gradient-to-b from-primaryGold/20 to-primaryBlue-50 rounded-3xl shadow-xl p-10 overflow-hidden flex flex-col md:flex-row">
            {/* Bio and Narrative Column */}
            <div className="flex-grow max-w-7xl mx-auto md:w-2/3 flex flex-col justify-center">
                <h2 className="text-3xl font-extrabold text-primaryBlue-900 mb-4">Founders</h2>
                <p className="text-primaryBlue-800 text-lg leading-relaxed mb-4">
                    <span className="font-semibold text-primaryGold">K &amp; A Legal Alliance Limited</span> is a dynamic and forward-thinking law firm founded by <span className="font-semibold">Kyi Chan Nyein</span> and <span className="font-semibold">Saw Nyan Htun</span>, two seasoned legal professionals with extensive experience in international and domestic legal practice.
                </p>
                <p className="text-primaryBlue-700 text-base mb-3">
                    Prior to establishing K &amp; A, both founders served as lawyers at <span className="font-semibold text-primaryBlue-900">Nishimura &amp; Asahi</span>, one of Asia’s most prestigious law firms, where they gained invaluable exposure to high-stakes legal matters and complex cross-border transactions.
                </p>
                <p className="text-primaryBlue-700 text-base">
                    Drawing on their deep understanding of both Myanmar’s legal framework and international best practices, Kyi Chan Nyein and Saw Nyan Htun envisioned a firm that bridges global standards with local insight. <span className="font-semibold text-primaryGold">K &amp; A Legal Alliance</span> was born out of this vision—to provide sophisticated, reliable, and client-centric legal services that meet the evolving needs of businesses and individuals in Myanmar and beyond.
                </p>
            </div>
        </section>


        {/* Mission */}
        <section className="mb-16 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4 text-primaryBlue-900">Our Mission</h2>
            <blockquote className="text-primaryBlue-700 text-lg leading-relaxed italic border-l-4 border-primaryGold pl-6 bg-primaryBlue-50 rounded-md py-4 shadow-sm">
                Our mission is to deliver exceptional legal counsel with integrity, precision, and a commitment to excellence. We aim to be a trusted partner to our clients, helping them navigate legal complexities with confidence and clarity.
            </blockquote>
        </section>

        {/* Values */}
        <section className="mb-20 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center text-primaryBlue-900">Our Values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {values.map((v) => (
                    <div key={v.title} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition group border-l-4 border-primaryGold">
                        <div className="flex flex-col items-center">
                            {v.icon}
                            <h3 className="font-semibold mb-2 text-primaryGold text-xl">{v.title}</h3>
                        </div>
                        <p className="text-primaryBlue-700 text-center">{v.desc}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* Expertise */}
        {/* <section className="mb-20 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center text-primaryBlue-900">Our Expertise</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-primaryBlue-700">
                {expertise.map((area) => (
                    <div key={area.title} className="bg-primaryBlue-50 p-6 rounded-lg shadow-md hover:scale-105 transition-transform flex flex-col items-center">
                        {area.icon}
                        <h3 className="font-semibold mb-2 text-primaryBlue-900 text-center">{area.title}</h3>
                        <p className="text-center">{area.desc}</p>
                    </div>
                ))}
            </div>
        </section> */}

        {/* Why Choose Us */}
        {/* <section className="mb-20 max-w-3xl mx-auto text-center bg-gradient-to-r from-primaryGold/10 via-white to-primaryBlue-50 rounded-xl p-10 shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-primaryBlue-900">Why Choose Us?</h2>
            <p className="text-primaryBlue-700 text-lg leading-relaxed">
                At <span className="font-semibold text-primaryGold">K &amp; A Legal Alliance</span>, we combine global experience with local expertise to deliver legal solutions that are both practical and strategic. Our team is dedicated to building long-term relationships based on trust, transparency, and results. Whether you're a multinational corporation entering the Myanmar market or a local enterprise seeking legal clarity, we are here to guide you every step of the way.
            </p>
        </section> */}
    </main>
);

export default About;
