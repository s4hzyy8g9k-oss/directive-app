import Nav from "./components/Nav";
import LaunchBanner from "./components/LaunchBanner";
import Hero from "./components/Hero";
import Traps from "./components/Traps";
import TelemetryEngine from "./components/TelemetryEngine";
import Pillars from "./components/Pillars";
import Shields from "./components/Shields";
import Stations from "./components/Stations";
import EcosystemBridge from "./components/EcosystemBridge";
import Plans from "./components/Plans";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <div className="relative z-10">
        <LaunchBanner />
        <Nav />
        <main>
          <Hero />
          <Traps />
          <TelemetryEngine />
          <Pillars />
          <Shields />
          <Stations />
          <EcosystemBridge />
          <Plans />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </>
  );
}
