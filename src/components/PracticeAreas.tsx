import { useTranslation } from "react-i18next";
import { FaUserShield, FaBalanceScale, FaBuilding } from "react-icons/fa";

const areas = [
    {
        name: "Criminal Defense",
        areas_name: "criminal_defense",
        description: "Protecting your rights in criminal matters.",
        areas_description: "criminal_defense_description",
        icon: <FaUserShield className="text-5xl" />,
    },
    {
        name: "Family Law",
        areas_name: "family_law",
        description: "Guiding you through family legal issues.",
        areas_description: "family_law_description",
        icon: <FaBalanceScale className="text-5xl" />,
    },
    {
        name: "Corporate Law",
        areas_name: "corporate_law",
        description: "Supporting your business with expert legal advice.",
        areas_description: "corporate_law_description",
        icon: <FaBuilding className="text-5xl" />,
    },
];

const PracticeAreas = () => {
    const { t } = useTranslation();

    return (
        <section className="py-16 bg-white text-primaryBlue-900">
            <h2 className="text-4xl font-extrabold text-center mb-12 text-primaryGold">
                {t("featured_practice_areas") || "Featured Practice Areas"}
            </h2>
            <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-10">
                {areas.map(({ name, areas_name, description, areas_description, icon }) => (
                    <div
                        key={name}
                        className="w-72 p-8 bg-primaryBlue-50 rounded-2xl shadow-lg hover:shadow-2xl transition cursor-pointer text-center border-t-4 border-primaryGold"
                    >
                        <div className="text-primaryGold mb-4">{icon}</div>
                        <h3 className="text-2xl font-semibold mb-3 text-primaryBlue-900">{t(areas_name) || name}</h3>
                        <p className="text-primaryBlue-900">{t(areas_description) || description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
};

export default PracticeAreas;
