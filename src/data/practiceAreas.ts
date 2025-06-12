import type { IconType } from "react-icons";
import { FaBriefcase, FaGavel, FaBalanceScale, FaHandshake, FaLandmark, FaUserShield } from "react-icons/fa";

export interface PracticeArea {
    id: string;
    name: string;
    description: string; // short summary
    icon: IconType;
    slug: string;
    overview: string;
    approach: string;
    whyChooseUs: string[];
}

export const practiceAreas: PracticeArea[] = [
    {
        id: "corporate-law",
        name: "Corporate Law",
        description: "Legal services for businesses, mergers, acquisitions, and compliance.",
        icon: FaBriefcase,
        slug: "corporate-law",
        overview:
            "Our Corporate Law practice helps businesses navigate complex legal landscapes, including mergers, acquisitions, compliance, and governance.",
        approach:
            "We provide strategic advice tailored to your business goals, ensuring legal compliance and risk mitigation.",
        whyChooseUs: [
            "Experienced corporate attorneys",
            "Strong negotiation skills",
            "Comprehensive regulatory knowledge",
            "Client-focused solutions",
        ],
    },
    {
        id: "criminal-defense",
        name: "Criminal Defense",
        description: "Defense representation for criminal charges and investigations.",
        icon: FaGavel,
        slug: "criminal-defense",
        overview:
            "Our Criminal Defense team vigorously defends clients facing criminal charges, safeguarding their rights and freedoms.",
        approach:
            "We build strong cases through thorough investigation and aggressive representation.",
        whyChooseUs: [
            "Proven courtroom experience",
            "Personalized defense strategies",
            "Committed to client confidentiality",
            "Track record of favorable outcomes",
        ],
    },
    {
        id: "family-law",
        name: "Family Law",
        description: "Divorce, custody, adoption, and other family-related legal matters.",
        icon: FaBalanceScale,
        slug: "family-law",
        overview:
            "Our Family Law practice supports clients through sensitive matters such as divorce, child custody, and adoption with compassion and expertise.",
        approach:
            "We prioritize amicable solutions while protecting your rights and interests.",
        whyChooseUs: [
            "Empathetic legal counsel",
            "Strong negotiation and mediation skills",
            "Experienced in complex family cases",
            "Client-centered approach",
        ],
    },
    {
        id: "business-litigation",
        name: "Business Litigation",
        description: "Resolving disputes and litigation involving businesses and commercial contracts.",
        icon: FaHandshake,
        slug: "business-litigation",
        overview:
            "Our Business Litigation team represents clients in disputes ranging from breach of contract to shareholder conflicts, ensuring effective resolution.",
        approach:
            "We combine aggressive litigation tactics with strategic negotiation to protect your business interests.",
        whyChooseUs: [
            "Skilled trial attorneys",
            "Strong track record in complex cases",
            "Client-focused dispute resolution",
            "Comprehensive understanding of commercial law",
        ],
    },
    {
        id: "real-estate-law",
        name: "Real Estate Law",
        description: "Legal services for property transactions, zoning, and land use.",
        icon: FaLandmark,
        slug: "real-estate-law",
        overview:
            "Our Real Estate Law practice advises clients on property acquisitions, sales, zoning issues, and land use regulations.",
        approach:
            "We provide thorough due diligence and clear guidance to facilitate smooth real estate transactions.",
        whyChooseUs: [
            "Expertise in local and state regulations",
            "Attention to detail in contracts",
            "Strong negotiation skills",
            "Dedicated client support",
        ],
    },
    {
        id: "cybersecurity-law",
        name: "Cybersecurity & Data Privacy",
        description: "Protecting businesses from cyber threats and ensuring data privacy compliance.",
        icon: FaUserShield,
        slug: "cybersecurity-law",
        overview:
            "Our Cybersecurity & Data Privacy practice helps clients navigate the complex landscape of data protection laws and cyber risk management.",
        approach:
            "We develop proactive strategies to safeguard your data and ensure regulatory compliance.",
        whyChooseUs: [
            "Up-to-date knowledge of privacy laws",
            "Risk assessment and mitigation expertise",
            "Incident response planning",
            "Client-centered security solutions",
        ],
    },
];
