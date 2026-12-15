import { useTranslation } from "react-i18next";

const PrivacyPolicy: React.FC = () => {
    const { t } = useTranslation();

    return (
        <main className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                {t("Privacy_Policy")}
            </h2>

            {/* Introduction */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Introduction")}
                </h3>
                <p className="text-gray-700 mb-2">
                    {t("Privacy_Policy_Intro_P1")}
                </p>
                <p className="text-gray-700">
                    {t("Privacy_Policy_Intro_P2")}
                </p>
            </section>

            {/* What Personal Information We Collect */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Privacy_Policy_Collect_Title")}
                </h3>
                <p className="text-gray-700 mb-2">
                    {t("Privacy_Policy_Collect_Desc")}
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-2">
                    <li>{t("Privacy_Policy_Collect_Item1")}</li>
                    <li>{t("Privacy_Policy_Collect_Item2")}</li>
                    <li>{t("Privacy_Policy_Collect_Item3")}</li>
                    <li>{t("Privacy_Policy_Collect_Item4")}</li>
                    <li>{t("Privacy_Policy_Collect_Item5")}</li>
                </ul>
                <p className="text-gray-700">
                    {t("Privacy_Policy_Collect_When")}
                </p>
                <ul className="list-disc list-inside text-gray-700">
                    <li>{t("Privacy_Policy_Collect_When1")}</li>
                    <li>{t("Privacy_Policy_Collect_When2")}</li>
                    <li>{t("Privacy_Policy_Collect_When3")}</li>
                    <li>{t("Privacy_Policy_Collect_When4")}</li>
                </ul>
            </section>

            {/* How We Use Your Personal Information */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Privacy_Policy_Use_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Privacy_Policy_Use_Desc")}
                </p>
                <ul className="list-disc list-inside text-gray-700">
                    <li>{t("Privacy_Policy_Use_Item1")}</li>
                    <li>{t("Privacy_Policy_Use_Item2")}</li>
                    <li>{t("Privacy_Policy_Use_Item3")}</li>
                    <li>{t("Privacy_Policy_Use_Item4")}</li>
                    <li>{t("Privacy_Policy_Use_Item5")}</li>
                </ul>
            </section>

            {/* Who We Share Your Personal Information With */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Privacy_Policy_Share_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Privacy_Policy_Share_Desc")}
                </p>
                <ul className="list-disc list-inside text-gray-700">
                    <li>{t("Privacy_Policy_Share_Item1")}</li>
                    <li>{t("Privacy_Policy_Share_Item2")}</li>
                    <li>{t("Privacy_Policy_Share_Item3")}</li>
                </ul>
                <p className="text-gray-700 mt-2">
                    {t("Privacy_Policy_Share_Note")}
                </p>
            </section>

            {/* Data Retention */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Privacy_Policy_Retention_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Privacy_Policy_Retention_Desc")}
                </p>
            </section>

            {/* Your Privacy Rights */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Privacy_Policy_Rights_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Privacy_Policy_Rights_Desc")}
                </p>
                <ul className="list-disc list-inside text-gray-700">
                    <li>{t("Privacy_Policy_Rights_Item1")}</li>
                    <li>{t("Privacy_Policy_Rights_Item2")}</li>
                    <li>{t("Privacy_Policy_Rights_Item3")}</li>
                    <li>{t("Privacy_Policy_Rights_Item4")}</li>
                    <li>{t("Privacy_Policy_Rights_Item5")}</li>
                </ul>
                <p className="text-gray-700 mt-2">
                    {t("Privacy_Policy_Rights_Contact")}
                </p>
            </section>

            {/* Security */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Privacy_Policy_Security_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Privacy_Policy_Security_Desc")}
                </p>
            </section>

            {/* Changes to this Privacy Policy */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Privacy_Policy_Changes_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Privacy_Policy_Changes_Desc")}
                </p>
            </section>
        </main>
    );
};

export default PrivacyPolicy;
