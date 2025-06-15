import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const CallToAction = () => {
    const { t } = useTranslation();

    return (
        <section className="py-16 bg-gradient-to-r from-primaryBlue-600 to-primaryBlue-800 text-white text-center rounded-t-3xl shadow-lg">
            <h2 className="text-4xl font-extrabold mb-6">
                {t("call_to_action_title") || "Ready to Protect Your Rights?"}
            </h2>
            <p className="text-lg mb-8 max-w-xl mx-auto">
                {t("call_to_action_desp") || `Contact K&A Legal today for a free consultation and personalized legal advice.`}
            </p>
            <Link
                to="/contact"
                className="inline-block bg-primaryGold text-primaryBlue-900 font-semibold px-10 py-4 rounded-full shadow-lg hover:bg-primaryGold-700 transition"
            >
                {t("call_to_action_btn") || "Book a Consultation"}
            </Link>
        </section>
    )
};

export default CallToAction;
