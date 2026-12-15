import { useTranslation } from "react-i18next";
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
        title: "Expertise_Title1",
        desc: "Expertise_Desc1",
    },
    {
        icon: <FaGlobeAsia className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Expertise_Title2",
        desc: "Expertise_Desc2",
    },
    {
        icon: <FaHandHoldingUsd className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Expertise_Title3",
        desc: "Expertise_Desc3",
    },
    {
        icon: <FaHandshake className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Expertise_Title4",
        desc: "Expertise_Desc4",
    },
    {
        icon: <FaClipboardCheck className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Expertise_Title5",
        desc: "Expertise_Desc5",
    },
    {
        icon: <FaUserTie className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Expertise_Title6",
        desc: "Expertise_Desc6",
    },
    {
        icon: <FaPeace className="text-primaryGold-600 text-4xl mb-2" />,
        title: "Expertise_Title7",
        desc: "Expertise_Desc7",
    },
];

const Services = () => {
    const { t } = useTranslation();

    return (
        <main className="max-w-6xl mx-auto py-16 px-4 sm:px-8">
            <h2 className="text-4xl font-extrabold mb-10 text-center text-primaryBlue-900">
                {t('Our_Expertise')}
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
                                {t(area.title)}
                            </h3>
                            <p className="">{t(area.desc)}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="mb-20 max-w-3xl mx-auto text-center bg-gradient-to-r from-primaryGold/10 via-white to-primaryBlue-50 rounded-xl p-10 shadow-lg">
                <h2 className="text-3xl font-bold mb-6 text-primaryBlue-900">{t('Why_Choose_Us')}</h2>
                <p className="text-primaryBlue-700 text-lg leading-relaxed">
                    <span className="font-semibold text-primaryGold">{t('K&A')}</span>{' '}{t('Why_Choose_Us_Desc')}
                </p>
            </section>
        </main>
    );
};

export default Services;
