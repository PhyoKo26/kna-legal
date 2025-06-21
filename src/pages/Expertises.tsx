// import { Link } from "react-router-dom";
import {
    FaUserShield,
    FaBuilding,
    FaGlobeAsia,
    FaGavel,
    FaHouseUser,
    FaMoneyBillWave,
    // FaBalanceScale,
    // FaHandshake,
    // FaAward,
    // FaUserFriends,
    // FaShieldAlt,
    // FaLightbulb,
} from "react-icons/fa";

// const services = [
//     {
//         id: "criminal-defense",
//         name: "Criminal Defense",
//         icon: <FaUserShield className="text-4xl text-primaryGold-600 mb-4" />,
//         details:
//             "Aggressive defense for all criminal charges, from investigation to trial. We protect your rights and fight for your freedom.",
//     },
//     {
//         id: "family-law",
//         name: "Family Law",
//         icon: <FaBalanceScale className="text-4xl text-primaryGold-600 mb-4" />,
//         details:
//             "Compassionate guidance for divorce, child custody, adoption, and all family matters. Your family's well-being is our priority.",
//     },
//     {
//         id: "corporate-law",
//         name: "Corporate Law",
//         icon: <FaBuilding className="text-4xl text-primaryGold-600 mb-4" />,
//         details:
//             "Comprehensive business counsel, including contracts, compliance, mergers & acquisitions, and dispute resolution.",
//     },
//     {
//         id: "mediation",
//         name: "Mediation & Arbitration",
//         icon: <FaHandshake className="text-4xl text-primaryGold-600 mb-4" />,
//         details:
//             "Efficient, confidential alternative dispute resolution to help you avoid lengthy court battles.",
//     },
// ];

const expertise = [
    {
        icon: <FaBuilding className="text-primaryGold-600 text-2xl mb-2" />,
        title: "Corporate & Commercial Law",
        desc: "Structuring, mergers and acquisitions, joint ventures, and corporate governance.",
    },
    {
        icon: <FaGlobeAsia className="text-primaryGold-600 text-2xl mb-2" />,
        title: "Foreign Investment Advisory",
        desc: "Guiding international clients through Myanmar’s regulatory landscape.",
    },
    {
        icon: <FaUserShield className="text-primaryGold-600 text-2xl mb-2" />,
        title: "Regulatory Compliance",
        desc: "Ensuring businesses meet local and international legal standards.",
    },
    {
        icon: <FaGavel className="text-primaryGold-600 text-2xl mb-2" />,
        title: "Dispute Resolution",
        desc: "Representing clients in litigation, arbitration, and alternative dispute resolution.",
    },
    {
        icon: <FaHouseUser className="text-primaryGold-600 text-2xl mb-2" />,
        title: "Real Estate & Infrastructure",
        desc: "Advising on property transactions, development projects, and land use regulations.",
    },
    {
        icon: <FaMoneyBillWave className="text-primaryGold-600 text-2xl mb-2" />,
        title: "Banking & Finance",
        desc: "Supporting financial institutions and borrowers with transactional and regulatory matters.",
    },
];

// const whyChooseUs = [
//     {
//         icon: <FaAward className="text-3xl text-primaryGold-400 mb-2" />,
//         title: "Award-Winning Expertise",
//         desc: "Recognized for legal excellence and outstanding results.",
//     },
//     {
//         icon: <FaUserFriends className="text-3xl text-primaryGold-600 mb-2" />,
//         title: "Client-First Philosophy",
//         desc: "We listen, understand, and tailor our approach to your needs.",
//     },
//     {
//         icon: <FaShieldAlt className="text-3xl text-primaryGold-700 mb-2" />,
//         title: "Integrity & Trust",
//         desc: "Honest advice and transparent communication at every step.",
//     },
//     {
//         icon: <FaLightbulb className="text-3xl text-primaryGold-400 mb-2" />,
//         title: "Innovative Solutions",
//         desc: "Creative strategies and modern legal technology for your advantage.",
//     },
// ];

const Services = () => (
    <main className="max-w-6xl mx-auto py-16 px-4 sm:px-8">
        <h2 className="text-4xl font-extrabold mb-10 text-center text-primaryBlue-900">
            Our Expertises
        </h2>

        {/* Service Cards */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((s) => (
                <Link
                    key={s.id}
                    to={`/expertises/${s.id}`}
                    className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-8 flex flex-col items-center text-center cursor-pointer border border-transparent hover:border-primaryGold-600 transform hover:-translate-y-1 transition-all"
                >
                    {s.icon}
                    <div className="text-2xl font-semibold text-primaryGold group-hover:text-primaryGold-600 mb-2 transition">
                        {s.name}
                    </div>
                    <p className="text-primaryBlue-700">{s.details}</p>
                </Link>
            ))}
        </div> */}

        {/* Why Choose Us */}
        {/* <section className="mb-16">
            <h3 className="text-3xl font-bold mb-8 text-center text-primaryBlue-900">
                Why Choose <span className="text-primaryBlue-600">K&amp;A Legal</span>?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                {whyChooseUs.map((item, idx) => (
                    <div
                        key={idx}
                        className="bg-primaryBlue-50 rounded-xl shadow-md p-8 flex flex-col items-center text-center hover:bg-primaryBlue-100 transition"
                    >
                        {item.icon}
                        <div className="text-lg font-bold text-primaryBlue-900 mb-2">{item.title}</div>
                        <p className="text-primaryBlue-700">{item.desc}</p>
                    </div>
                ))}
            </div>
        </section> */}

        <section className="mb-20 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-primaryBlue-700">
                {expertise.map((area) => (
                    <div key={area.title} className="bg-primaryBlue-50 p-6 rounded-lg shadow-md hover:scale-105 transition-transform flex flex-col items-center">
                        {area.icon}
                        <h3 className="text-xl font-semibold text-primaryGold-600 mb-2">{area.title}</h3>
                        <p className="text-center">{area.desc}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-20 max-w-3xl mx-auto text-center bg-gradient-to-r from-primaryGold/10 via-white to-primaryBlue-50 rounded-xl p-10 shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-primaryBlue-900">Why Choose Us?</h2>
            <p className="text-primaryBlue-700 text-lg leading-relaxed">
                At <span className="font-semibold text-primaryGold">K &amp; A Legal Alliance</span>, we combine global experience with local expertise to deliver legal solutions that are both practical and strategic. Our team is dedicated to building long-term relationships based on trust, transparency, and results. Whether you're a multinational corporation entering the Myanmar market or a local enterprise seeking legal clarity, we are here to guide you every step of the way.
            </p>
        </section>
    </main>
);

export default Services;
