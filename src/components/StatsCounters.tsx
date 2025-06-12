import { useTranslation } from "react-i18next";

const StatsCounters = () => {
    const { t } = useTranslation();

    return (
        <section className="py-16 bg-primaryBlue-700 text-center">
            <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-12">
                {[
                    { label: t("years_of_exp") || "Years of Experience", value: "25+" },
                    { label: t("cases_won") || "Cases Won", value: "1200+" },
                    { label: t("satisfied_clients") || "Satisfied Clients", value: "900+" },
                    { label: t("legal_experts") || "Legal Experts", value: "15" },
                ].map(({ label, value }) => (
                    <div key={label}>
                        <p className="text-5xl font-extrabold text-primaryGold-600">{value}</p>
                        <p className="uppercase tracking-widest font-semibold text-primaryGold-700">{label}</p>
                    </div>
                ))}
            </div>
        </section>
    )
};

export default StatsCounters;
