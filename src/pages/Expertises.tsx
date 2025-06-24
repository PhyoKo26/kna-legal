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
        desc: "We offer all aspects of corporate legal assistance in Myanmar combination with international standard practices for investors and/or companies doing business in Myanmar including existing from Myanmar. We provide business formation and structuring on the most suitable legal entity for your operations in Myanmar, including company incorporation, joint ventures, and overseas corporation setups. We are assisting with the development and implementation of governance frameworks, board structures, shareholder agreements, and internal policies that align with both local laws and international best practices.",
    },
    {
        icon: <FaGlobeAsia className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Cross-Border Transactions",
        desc: "We specialize in advising clients on complex cross-border transactions involving Myanmar and international jurisdictions. Our team brings together deep local legal knowledge and international transactional expertise to support foreign investors, multinational corporations, and local businesses engaging in global business activities.",
    },
    {
        icon: <FaHandHoldingUsd className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Foreign Direct Investment (FDI)",
        desc: "We assist international investors with structuring and executing investments in Myanmar, including obtaining necessary approvals from the Myanmar Investment Commission (MIC), Special Economic Zone Management Committee, and other regulatory bodies. We also advise investors exiting Myanmar on obtaining the necessary approvals from various regulatory authorities including assistance with negotiation, the preparation and submission of required documentation.",
    },
    {
        icon: <FaHandshake className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Mergers and Acquisitions (M&A)",
        desc: "We provide comprehensive legal support for both cross-border and domestic M&A transactions, including legal due diligence, transaction structuring, contract negotiation, and post-transaction integration, drawing on our extensive experience in the field.",
    },
    {
        icon: <FaClipboardCheck className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Regulatory Compliance",
        desc: "We offer comprehensive legal advisory services to help businesses maintain full compliance with Myanmar’s regulatory framework. Our support includes obtaining necessary licenses and permits, ensuring ongoing compliance with corporate governance and reporting obligations, and providing guidance on industry-specific regulations.",
    },
    {
        icon: <FaUserTie className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Employment",
        desc: "We provide legal support on all aspects of employment and labor law in Myanmar, including drafting employment contracts, advising on workplace policies, ensuring compliance with labor regulations, and assisting with employee disputes and terminations. Our goal is to help employers maintain fair, lawful, and efficient workplace practices in Myanmar.",
    },
    {
        icon: <FaPeace className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Dispute Resolution",
        desc: "We assist clients in resolving legal disputes efficiently and effectively through negotiation, mediation, and litigation. Our team provides strategic advice and representation in commercial, corporate, employment, and regulatory disputes, ensuring that our clients’ interests are protected under Myanmar law. We act as a liaison between foreign investors and local litigators in Myanmar, serving as a bridge to ensure that legal dispute resolutions meet international standards.",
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
                        <p className="">{area.desc}</p>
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
