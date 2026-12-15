import React from "react";
import { useTranslation } from "react-i18next";

const TermsAndConditions: React.FC = () => {
    const { t } = useTranslation();

    return (
        <main className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                {t("Terms&Conditions")}
            </h2>

            {/* Introduction */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Introduction")}
                </h3>
                <p className="text-gray-700 mb-2">
                    {t("Terms_Intro_Desc")}
                </p>
            </section>

            {/* User Responsibilities */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Terms_User_Title")}
                </h3>
                <p className="text-gray-700 mb-2">
                    {t("Terms_User_Desc")}
                </p>
                <ul className="list-disc list-inside text-gray-700">
                    <li>{t("Terms_User_Item1")}</li>
                    <li>{t("Terms_User_Item2")}</li>
                    <li>{t("Terms_User_Item3")}</li>
                    <li>{t("Terms_User_Item4")}</li>
                </ul>
            </section>

            {/* Intellectual Property */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Terms_IP_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Terms_IP_Desc")}
                </p>
            </section>

            {/* Limitation of Liability */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Terms_Liability_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Terms_Liability_Desc")}
                </p>
            </section>

            {/* Termination */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Terms_Termination_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Terms_Termination_Desc")}
                </p>
            </section>

            {/* Governing Law */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Terms_Law_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Terms_Law_Desc")}
                </p>
            </section>

            {/* Changes to Terms */}
            <section className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {t("Terms_Changes_Title")}
                </h3>
                <p className="text-gray-700">
                    {t("Terms_Changes_Desc")}
                </p>
            </section>
        </main>
    );
};

export default TermsAndConditions;
