import AboutUs from "../components/About";
import Expertise from "../components/Expertises";
import HeroSection from "../components/HeroSection";
import Professional from "../components/Professional";
import Contact from "./Contact";
// import PracticeAreas from "../components/PracticeAreas";
// import TrustBadges from "../components/TrustBadges";
// import WhyChooseUs from "../components/WhyChooseUs";
// import StatsCounters from "../components/StatsCounters";
// import CallToAction from "../components/CallToAction";

const Home = () => (
    <main className="bg-gradient-to-r from-primaryGold/10 via-white to-primaryBlue/20">
        <HeroSection />
        {/* <StatsCounters /> */}
        <AboutUs />
        <Expertise />
        <Professional />
        {/* <PracticeAreas /> */}
        {/* <WhyChooseUs /> */}
        {/* <TrustBadges /> */}
        {/* <CallToAction /> */}
        <Contact />
    </main>
);

export default Home;
