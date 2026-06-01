import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import IntroScreen from "../components/IntroScreen";

const PublicLayout = () => (
  <div className="min-h-screen bg-luxe">
    <IntroScreen />
    <div className="overflow-hidden bg-[#d6b86a] py-3">
      <div
        className="whitespace-nowrap text-sm font-semibold tracking-[0.08em] text-slate-900"
        style={{ animation: "marquee 20s linear infinite" }}
      >
        <span className="mr-10">We deliver high-quality construction</span>
        <span className="mr-10">On-time completion</span>
        <span className="mr-10">Trusted by clients</span>
        <span className="mr-10">Zentrax Construction Excellence</span>
        <span className="mr-10">We deliver high-quality construction</span>
        <span className="mr-10">On-time completion</span>
      </div>
    </div>
    <Navbar />
    <Outlet />
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default PublicLayout;
