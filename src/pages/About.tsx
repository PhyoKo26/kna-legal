import React from "react";
import {
    FaAward,
    FaHandshake,
    FaLightbulb,
    FaUserShield,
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

const About: React.FC = () => (
    <main className="max-w-5xl mx-auto py-16 px-6 sm:px-12">
        {/* Hero Section */}
        <section className="relative mb-20">
            <div className="absolute inset-0 bg-gradient-to-r from-primaryGold/10 via-primaryGold/0 to-primaryBlue-100/30 pointer-events-none rounded-3xl blur-md" />
            <h1 className="relative text-5xl font-extrabold text-center text-primaryBlue-900 mb-12 drop-shadow-lg tracking-tight">
                About Us
            </h1>
            <p className="relative text-lg text-primaryBlue-700 max-w-3xl mx-auto">
                <span className="font-semibold text-primaryGold">K & A Legal Alliance </span>
                is a Myanmar-based law firm founded by
                <span className="font-semibold"> Kyi Chan Nyein </span> and
                <span className="font-semibold"> Saw Nyan Htun</span>, two distinguished former legal
                professionals from Nishimura & Asahi, who share a vision of delivering international-standard legal services in Myanmar.
                <span className="font-semibold text-primaryGold"> K & A Legal Alliance </span>
                offers comprehensive, solution-oriented, and tailored legal services grounded in the local context. We
                specialize in all areas of Myanmar law, including corporate law, cross-border transactions, foreign
                direct investment, mergers and acquisitions, regulatory compliance, employment, and dispute
                resolution. Drawing on our deep understanding of both Myanmar’s legal framework and
                international best practices, and the team consisting of attorneys who are fluent in Japanese and
                English, we envisioned a firm that bridges global standards and local insight.
            </p>
            <p className="relative text-lg text-primaryBlue-700 max-w-3xl mx-auto mt-4">
                <span className="font-semibold text-primaryGold">K &amp; A Legal Alliance </span>
                is proud to announce its strategic alliance with Nishimura & Asahi, Japan’s
                largest international law firm. This association marks a significant step in enhancing our crossborder legal capabilities, particularly in supporting Japanese investments and multinational
                operations in Myanmar. Through this alliance, we bring together deep local expertise and global
                legal standards to offer solution-oriented, and high-quality legal services across a wide range of
                corporate practice sectors in Myanmar.
            </p>
            <p className="relative text-lg text-primaryBlue-700 max-w-3xl mx-auto mt-4">
                Nishimura & Asahi is Japan’s largest and most prominent international law firm, covering all
                aspects of both domestic and international markets. Nishimura & Asahi is headquartered in Tokyo,
                and operates over 20 offices worldwide, including key locations in Asia, Europe, the Middle East
                and North America with more than 900 professionals.
            </p>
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
    </main>
);

export default About;
