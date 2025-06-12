import HeroSection from "../components/HeroSection";
import PracticeAreas from "../components/PracticeAreas";
import TrustBadges from "../components/TrustBadges";
// import WhyChooseUs from "../components/WhyChooseUs";
import StatsCounters from "../components/StatsCounters";
import CallToAction from "../components/CallToAction";

const Home = () => (
    <main className="bg-primaryBlue-50">
        <HeroSection />
        <StatsCounters />
        <PracticeAreas />
        {/* <WhyChooseUs /> */}
        <TrustBadges />
        <CallToAction />
    </main>
);

export default Home;
