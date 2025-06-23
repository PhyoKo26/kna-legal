import {
    FaBuilding,
    FaGlobeAsia,
    FaHandHoldingUsd,
    FaHandshake,
    FaClipboardCheck,
    FaUserTie,
    FaPeace,
} from "react-icons/fa";

const expertise = [
    {
        icon: <FaBuilding className="text-primaryGold-600 text-4xl mb-2" />,
        title: "General Corporate",
        desc: "We offer all aspects of corporate legal assistance in Myanmar combined with international standard practices for investors and companies doing business in Myanmar, including business formation, structuring, company incorporation, joint ventures, and overseas corporation setups. We assist with governance frameworks, board structures, shareholder agreements, and internal policies aligned with local laws and international best practices.",
    },
    {
        icon: <FaGlobeAsia className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Cross-Border Transactions",
        desc: "Specializing in complex cross-border transactions involving Myanmar and international jurisdictions, our team combines deep local legal knowledge with international transactional expertise to support foreign investors, multinational corporations, and local businesses engaged in global activities.",
    },
    {
        icon: <FaHandHoldingUsd className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Foreign Direct Investment (FDI)",
        desc: "We assist international investors in structuring and executing investments in Myanmar, including obtaining approvals from the Myanmar Investment Commission (MIC), Special Economic Zone Management Committee, and other regulatory bodies. We also advise on investor exit approvals and assist with negotiation and documentation.",
    },
    {
        icon: <FaHandshake className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Mergers and Acquisitions (M&A)",
        desc: "Providing comprehensive legal support for cross-border and domestic M&A transactions, including legal due diligence, transaction structuring, contract negotiation, and post-transaction integration, leveraging our extensive experience.",
    },
    {
        icon: <FaClipboardCheck className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Regulatory Compliance",
        desc: "Offering advisory services to help businesses maintain full compliance with Myanmar’s regulatory framework, including obtaining licenses and permits, corporate governance, reporting obligations, and industry-specific regulations.",
    },
    {
        icon: <FaUserTie className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Employment",
        desc: "Providing legal support on employment and labor law matters, including drafting contracts, advising on workplace policies, ensuring labor regulation compliance, and assisting with disputes and terminations to maintain fair and lawful workplace practices.",
    },
    {
        icon: <FaPeace className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Dispute Resolution",
        desc: "Helping clients resolve legal disputes efficiently through negotiation, mediation, and litigation. We provide strategic advice and representation in commercial, corporate, employment, and regulatory disputes, acting as a bridge between foreign investors and local litigators to meet international standards.",
    },
];

const Services = () => (
    <main className="max-w-6xl mx-auto py-16 px-4 sm:px-8">
        <h2 className="text-4xl font-extrabold mb-10 text-center text-primaryBlue-900">
            Our Expertise
        </h2>

        <section className="mb-20 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-primaryBlue-700">
                {expertise.map((area) => (
                    <div
                        key={area.title}
                        className="bg-primaryBlue-50 p-6 rounded-lg shadow-md hover:scale-105 transition-transform flex flex-col items-center"
                    >
                        {area.icon}
                        <h3 className="text-xl font-semibold text-primaryGold-600 mb-2 text-center">
                            {area.title}
                        </h3>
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
