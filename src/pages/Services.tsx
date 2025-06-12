import { Link } from "react-router-dom";
import {
    FaBalanceScale,
    FaUserShield,
    FaBuilding,
    FaHandshake,
    FaAward,
    FaUserFriends,
    FaShieldAlt,
    FaLightbulb,
} from "react-icons/fa";

const services = [
    {
        id: "criminal-defense",
        name: "Criminal Defense",
        icon: <FaUserShield className="text-4xl text-primaryGold-600 mb-4" />,
        details:
            "Aggressive defense for all criminal charges, from investigation to trial. We protect your rights and fight for your freedom.",
    },
    {
        id: "family-law",
        name: "Family Law",
        icon: <FaBalanceScale className="text-4xl text-primaryGold-600 mb-4" />,
        details:
            "Compassionate guidance for divorce, child custody, adoption, and all family matters. Your family's well-being is our priority.",
    },
    {
        id: "corporate-law",
        name: "Corporate Law",
        icon: <FaBuilding className="text-4xl text-primaryGold-600 mb-4" />,
        details:
            "Comprehensive business counsel, including contracts, compliance, mergers & acquisitions, and dispute resolution.",
    },
    {
        id: "mediation",
        name: "Mediation & Arbitration",
        icon: <FaHandshake className="text-4xl text-primaryGold-600 mb-4" />,
        details:
            "Efficient, confidential alternative dispute resolution to help you avoid lengthy court battles.",
    },
];

const whyChooseUs = [
    {
        icon: <FaAward className="text-3xl text-primaryGold-400 mb-2" />,
        title: "Award-Winning Expertise",
        desc: "Recognized for legal excellence and outstanding results.",
    },
    {
        icon: <FaUserFriends className="text-3xl text-primaryGold-600 mb-2" />,
        title: "Client-First Philosophy",
        desc: "We listen, understand, and tailor our approach to your needs.",
    },
    {
        icon: <FaShieldAlt className="text-3xl text-primaryGold-700 mb-2" />,
        title: "Integrity & Trust",
        desc: "Honest advice and transparent communication at every step.",
    },
    {
        icon: <FaLightbulb className="text-3xl text-primaryGold-400 mb-2" />,
        title: "Innovative Solutions",
        desc: "Creative strategies and modern legal technology for your advantage.",
    },
];

const Services = () => (
    <main className="max-w-6xl mx-auto py-16 px-4 sm:px-8">
        <h2 className="text-4xl font-extrabold mb-10 text-center text-primaryBlue-900">
            Our Services
        </h2>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((s) => (
                <Link
                    key={s.id}
                    to={`/services/${s.id}`}
                    className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-8 flex flex-col items-center text-center cursor-pointer border border-transparent hover:border-primaryGold-600 transform hover:-translate-y-1 transition-all"
                >
                    {s.icon}
                    <div className="text-2xl font-semibold text-primaryGold group-hover:text-primaryGold-600 mb-2 transition">
                        {s.name}
                    </div>
                    <p className="text-primaryBlue-700">{s.details}</p>
                </Link>
            ))}
        </div>

        {/* Why Choose Us */}
        <section className="mb-16">
            <h3 className="text-3xl font-bold mb-8 text-center text-primaryBlue-900">
                Why Choose <span className="text-primaryBlue-600">K&amp;A Law Firm</span>?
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
        </section>
    </main>
);

export default Services;
