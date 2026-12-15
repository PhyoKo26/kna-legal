import React from "react";
import { useTranslation } from "react-i18next";
import {
    FaAward,
    FaHandshake,
    FaLightbulb,
    FaUserShield,
} from "react-icons/fa";

const About: React.FC = () => {
    const { t } = useTranslation();

    const values = [
        {
            icon: <FaUserShield className="text-primaryGold text-3xl mb-2" />,
            title: t("Value_Integrity_Title"),
            desc: t("Value_Integrity_Desc"),
        },
        {
            icon: <FaAward className="text-primaryGold text-3xl mb-2" />,
            title: t("Value_Excellence_Title"),
            desc: t("Value_Excellence_Desc"),
        },
        {
            icon: <FaHandshake className="text-primaryGold text-3xl mb-2" />,
            title: t("Value_Client_Title"),
            desc: t("Value_Client_Desc"),
        },
        {
            icon: <FaLightbulb className="text-primaryGold text-3xl mb-2" />,
            title: t("Value_Innovation_Title"),
            desc: t("Value_Innovation_Desc"),
        },
    ];

    return (
        <main className="max-w-5xl mx-auto py-16 px-6 sm:px-12">
            {/* Hero Section */}
            <section className="relative mb-20">
                <div className="absolute inset-0 bg-gradient-to-r from-primaryGold/10 via-primaryGold/0 to-primaryBlue-100/30 pointer-events-none rounded-3xl blur-md" />
                <h1 className="relative text-5xl font-extrabold text-center text-primaryBlue-900 mb-12 drop-shadow-lg tracking-tight">
                    {t("About_Us")}
                </h1>
                <p className="relative text-lg text-primaryBlue-700 max-w-3xl mx-auto">
                    <span className="font-semibold text-primaryGold">{t("K&A")} </span>
                    {t("About_Us_P1_1")}{" "}
                    <span className="font-semibold">{t("About_Us_P1_2")}</span>{" "}
                    {t("About_Us_P1_3")}{" "}
                    <span className="font-semibold">{t("About_Us_P1_4")}</span>
                    {t("About_Us_P1_5")}{" "}
                    <span className="font-semibold text-primaryGold">{t("K&A")} </span>
                    {t("About_Us_P1_6")}
                </p>
                <p className="relative text-lg text-primaryBlue-700 max-w-3xl mx-auto mt-4">
                    <span className="font-semibold text-primaryGold">{t("K&A")} </span>
                    {t("About_Us_P2_1")}{" "}
                    <span className="font-semibold">{t("Nishimura&Asahi")}</span>
                    {t("About_Us_P2_2")}
                </p>
                <p className="relative text-lg text-primaryBlue-700 max-w-3xl mx-auto mt-4">
                    <span className="font-semibold">{t("Nishimura&Asahi")} </span>
                    {t("About_Us_P3_1")}
                </p>
            </section>

            {/* Mission */}
            <section className="mb-16 max-w-3xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4 text-primaryBlue-900">
                    {t("Our_Mission_Title")}
                </h2>
                <blockquote className="text-primaryBlue-700 text-lg leading-relaxed italic border-l-4 border-primaryGold pl-6 bg-primaryBlue-50 rounded-md py-4 shadow-sm">
                    {t("Our_Mission_Quote")}
                </blockquote>
            </section>

            {/* Values */}
            <section className="mb-20 max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 text-center text-primaryBlue-900">
                    {t("Our_Values_Title")}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {values.map((v) => (
                        <div
                            key={v.title}
                            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition group border-l-4 border-primaryGold"
                        >
                            <div className="flex flex-col items-center">
                                {v.icon}
                                <h3 className="font-semibold mb-2 text-primaryGold text-xl">
                                    {v.title}
                                </h3>
                            </div>
                            <p className="text-primaryBlue-700 text-center">{v.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default About;
