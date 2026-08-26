import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import PopularServices from "../components/PopularServices";
import StatsBar from "../components/StatsBar";
import WhyChoose from "../components/WhyChoose";
import TechFeatures from "../components/TechFeatures";
import JoinMovement from "../components/JoinMovement";
import Footer from "../components/Footer";
import EmergencyFAB from "../components/EmergencyFAB";

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />
      <Hero />
      <PopularServices />
      <StatsBar />

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12 grid md:grid-cols-3 gap-6">
        <WhyChoose />
        <TechFeatures />
        <JoinMovement />
      </section>

      <Footer />
      <EmergencyFAB />
    </div>
  );
}
