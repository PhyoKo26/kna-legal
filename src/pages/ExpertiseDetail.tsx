import React, { useEffect, useState, type JSX } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
    FaUserShield,
    FaBalanceScale,
    FaBuilding,
    FaHandshake,
    FaChevronDown,
    FaArrowLeft,
} from "react-icons/fa";

interface FAQItemProps {
    question: string;
    answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className={`border rounded-lg mb-4 overflow-hidden transition-shadow duration-300 ${isOpen ? "shadow-lg bg-primaryGold-50 border-primaryGold-400" : "border-primaryBlue-300"
                }`}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between p-5 focus:outline-none focus-visible:ring focus-visible:ring-primaryGold"
            >
                <span className="text-lg font-semibold text-primaryBlue-900">{question}</span>
                <FaChevronDown
                    className={`text-primaryGold transform transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"
                        }`}
                    size={20}
                    aria-hidden="true"
                />
            </button>

            <div
                style={{
                    maxHeight: isOpen ? "1000px" : "0",
                    opacity: isOpen ? 1 : 0,
                    transition: "max-height 0.5s ease, opacity 0.4s ease 0.1s",
                }}
                className="px-5 text-primaryBlue-800"
                aria-hidden={!isOpen}
            >
                <p className="pb-6">{answer}</p>
            </div>
        </div>
    );
};

interface Service {
    id: string;
    name: string;
    description: string;
    details: string;
    faqs: { question: string; answer: string }[];
    icon: JSX.Element;
}

const services: Service[] = [
    {
        id: "criminal-defense",
        name: "Criminal Defense",
        icon: <FaUserShield className="text-6xl text-primaryGold-600 mb-6" />,
        description: "Protecting your rights in criminal matters.",
        details: `
Our criminal defense team has extensive experience defending clients against all types of criminal charges, including DUI, assault, theft, and white-collar crimes. We work tirelessly to protect your rights, negotiate plea bargains, and provide aggressive representation at trial.

We understand the stress and uncertainty you face and provide personalized strategies tailored to your case. Our attorneys stay current with the latest legal developments to ensure the best possible defense.

Our services include:
- Case evaluation and investigation
- Negotiation with prosecutors
- Trial representation
- Post-conviction relief

We are committed to safeguarding your freedom and reputation throughout the legal process.
    `,
        faqs: [
            {
                question: "What should I do if I am arrested?",
                answer:
                    "Remain calm, ask for an attorney immediately, and do not answer questions without legal representation.",
            },
            {
                question: "Can I get bail?",
                answer:
                    "Bail depends on the charges and jurisdiction; we can help you request bail and prepare for hearings.",
            },
            {
                question: "How long does a criminal case take?",
                answer:
                    "The duration varies widely depending on the complexity of the case and court schedules. We keep you informed every step of the way.",
            },
        ],
    },
    {
        id: "family-law",
        name: "Family Law",
        icon: <FaBalanceScale className="text-6xl text-primaryGold-600 mb-6" />,
        description: "Guiding you through family legal issues.",
        details: `
Our family law practice is dedicated to helping clients navigate sensitive matters such as divorce, child custody, adoption, and spousal support.

We provide compassionate, clear guidance to resolve conflicts amicably whenever possible. Our attorneys advocate fiercely for your rights and the best interests of your family.

Our services include:
- Divorce and separation agreements
- Child custody and visitation arrangements
- Adoption and guardianship
- Domestic violence protection orders
- Mediation and collaborative law

We strive to minimize stress and protect your family’s future.
    `,
        faqs: [
            {
                question: "How is child custody decided?",
                answer:
                    "Custody decisions are based on the best interests of the child, considering parental involvement, stability, and safety.",
            },
            {
                question: "Can we avoid court with mediation?",
                answer:
                    "Yes, mediation is encouraged to reach amicable agreements and reduce litigation costs and emotional strain.",
            },
            {
                question: "What is the process for adoption?",
                answer:
                    "We guide you through legal requirements, paperwork, home studies, and court hearings to complete the adoption smoothly.",
            },
        ],
    },
    {
        id: "corporate-law",
        name: "Corporate Law",
        icon: <FaBuilding className="text-6xl text-primaryGold-600 mb-6" />,
        description: "Supporting your business with expert legal advice.",
        details: `
Our corporate law team partners with businesses of all sizes to provide comprehensive legal support. From startup formation to complex mergers, we ensure your business operates legally and efficiently.

Our services include:
- Business formation and structuring
- Contract drafting and negotiation
- Mergers and acquisitions
- Corporate compliance and governance
- Intellectual property protection
- Dispute resolution and litigation support

We focus on proactive legal strategies to help your business grow and thrive.
    `,
        faqs: [
            {
                question: "Do you help with startup formation?",
                answer:
                    "Yes, we assist with entity selection, registration, and compliance to get your business off the ground legally.",
            },
            {
                question: "How do you handle contract disputes?",
                answer:
                    "We prioritize negotiation and mediation but are prepared to litigate to protect your interests.",
            },
            {
                question: "What compliance services do you offer?",
                answer:
                    "We help ensure your business meets all regulatory requirements to avoid penalties and risks.",
            },
        ],
    },
    {
        id: "mediation",
        name: "Mediation & Arbitration",
        icon: <FaHandshake className="text-6xl text-primaryGold-600 mb-6" />,
        description:
            "Efficient, confidential alternative dispute resolution to help you avoid lengthy court battles.",
        details: `
Our mediation and arbitration services provide cost-effective and confidential alternatives to traditional litigation. We help parties reach mutually acceptable agreements with less stress and delay.

Our certified mediators facilitate discussions to explore options and resolve disputes in:
- Family law
- Business conflicts
- Contract disputes
- Employment matters

We guide you through the process and advocate for fair outcomes.
    `,
        faqs: [
            {
                question: "What is the difference between mediation and arbitration?",
                answer:
                    "Mediation is a facilitated negotiation where parties work together to agree, while arbitration involves a neutral arbitrator making a binding decision.",
            },
            {
                question: "Are mediation sessions confidential?",
                answer:
                    "Yes, mediation is confidential and encourages open communication without fear of public exposure.",
            },
            {
                question: "Can mediation be used for all disputes?",
                answer:
                    "Most civil disputes can benefit from mediation, but some cases may require litigation depending on complexity and parties involved.",
            },
        ],
    },
];

const ServiceDetail: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [service, setService] = useState<Service | null>(null);

    useEffect(() => {
        const found = services.find((s) => s.id === id) || null;
        setService(found);
    }, [id]);

    if (!service) {
        return (
            <p className="p-8 text-center text-red-600 font-semibold">
                Service not found.
            </p>
        );
    }

    return (
        <main className="max-w-6xl mx-auto py-16 px-6 sm:px-12">
            {/* Go Back Button */}
            <div className="mb-10">
                <button
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-primaryGold font-semibold bg-primaryBlue-600 hover:bg-primaryGold hover:text-primaryBlue-900 transition px-4 py-2 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-primaryGold"
                    aria-label="Go back"
                >
                    <FaArrowLeft />
                    Go Back
                </button>
            </div>

            <article className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <section className="lg:col-span-2 prose max-w-none" style={{ color: 'var(--color-primaryBlue-900)' }}>
                    <div className="flex items-center gap-6 mb-8 text-primaryGold">
                        {service.icon}
                        <h1 className="text-5xl font-extrabold">{service.name}</h1>
                    </div>
                    <p className="text-xl text-primaryBlue-700 mb-8">{service.description}</p>
                    <div className="whitespace-pre-line leading-relaxed text-primaryBlue-800">
                        {service.details}
                    </div>

                    {/* FAQs */}
                    {service.faqs && service.faqs.length > 0 && (
                        <section className="mt-16">
                            <h2 className="text-3xl font-bold mb-6 text-primaryBlue-900">Frequently Asked Questions</h2>
                            <div>
                                {service.faqs.map(({ question, answer }, idx) => (
                                    <FAQItem key={idx} question={question} answer={answer} />
                                ))}
                            </div>
                        </section>
                    )}
                </section>

                {/* Sidebar */}
                <aside className="h-fit bg-primaryBlue-50 rounded-xl p-8 shadow-lg">
                    <h2 className="text-2xl font-semibold mb-6 text-primaryBlue-900">Quick Facts</h2>
                    <ul className="list-disc list-inside text-primaryBlue-800 space-y-3">
                        {service.details
                            .split("\n")
                            .filter((line) => line.trim().startsWith("-"))
                            .map((fact, idx) => (
                                <li key={idx}>{fact.replace(/^- /, "")}</li>
                            ))}
                    </ul>

                    <Link
                        to="/contact"
                        className="mt-10 inline-flex items-center justify-center w-full bg-primaryBlue-600 text-primaryGold font-semibold py-3 rounded-lg shadow-md hover:bg-primaryGold hover:text-primaryBlue-900 transition"
                    >
                        Contact Us
                    </Link>
                </aside>
            </article>
        </main>
    );
};

export default ServiceDetail;
