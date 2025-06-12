import React from "react";
import { useRoutes } from "react-router-dom";
import { routes } from "./routes";
import Navbar from "./components/Navbar";
import ScrollToTop from "./commom/ScrollToTop";
import { useTranslation } from "react-i18next";
import Footer from "./components/Footer";

function AppRoutes() {
  return useRoutes(routes);
}

const App: React.FC = () => {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  return (
    <div className={`flex flex-col min-h-screen ${currentLanguage === "my" ? "mm-line-height" : ""}`}>
      <Navbar />
      <ScrollToTop />

      {/* Main content */}
      <main className="flex-grow">
        <AppRoutes />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
