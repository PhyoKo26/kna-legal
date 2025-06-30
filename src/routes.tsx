import { Link, type RouteObject } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Expertises";
import ServiceDetail from "./pages/ExpertiseDetail";
import Professional from "./pages/Professional";
import ProfessionalDetail from "./pages/ProfessionalDetail";
import Contact from "./pages/Contact";
// import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import { FaExclamationTriangle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Publication from "./pages/Publication";

const NotFound = () => {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col justify-center items-center px-4 py-20">
            <FaExclamationTriangle className="text-primaryGold text-6xl mb-6 animate-pulse" />
            <h1 className="text-5xl sm:text-6xl font-extrabold mb-4 bg-gradient-to-r from-primaryGold via-primaryGold to-primaryBlue bg-clip-text text-transparent animate-float">
                404
            </h1>
            <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-primaryBlue">
                {t("not_found_title") || "Oops! Page Not Found"}
            </h2>
            <p className="text-gray-600 mb-8 max-w-lg text-center">
                {t("not_found_desp") || "The page you are looking for does not exist or has been moved."}

            </p>
            <Link
                to="/"
                className="inline-block px-6 py-3 bg-primaryGold text-primaryBlue font-semibold rounded-md shadow-md hover:bg-[#a07f27] transition"
            >
                {t("not_found_btn") || "Go Back Home"}

            </Link>
        </div>
    )
};

export const routes: RouteObject[] = [
    { path: "/", element: <Home /> },
    { path: "/about", element: <About /> },
    { path: "/expertise", element: <Services /> },
    { path: "/expertise/:id", element: <ServiceDetail /> },
    { path: "/professionals", element: <Professional /> },
    { path: "/professionals/:id", element: <ProfessionalDetail /> },
    { path: "/publication", element: <Publication /> },
    { path: "/contact", element: <Contact /> },
    // { path: "/faq", element: <FAQ /> },
    { path: "/privacy-policy", element: <PrivacyPolicy /> },
    { path: "/terms", element: <Terms /> },
    // ✅ 404 route must be last
    { path: "*", element: <NotFound /> },
];
