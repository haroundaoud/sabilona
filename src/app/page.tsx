"use client";

import FiscalAdvantageSection from "@/components/FiscalAdvantageSection";
import FloatingVoiceHelp from "@/components/FloatingVoiceHelp";
import FMCSection from "@/components/FMCSection";
import Footer from "@/components/footer";
import Navbar from "@/components/Navbar";
import ReportSubmissionSection from "@/components/ReportSubmissionSection";
import Sectionbase from "@/components/Sectionbase";
import ServiceSection from "@/components/ServiceSection";
import WhyChooseUs from "@/components/WhyChooseUs";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      {/* ✅ Navbar */}
      <Navbar />

      {/* ✅ Main Content */}
      <main className="flex-grow">
        <Sectionbase />
        <FloatingVoiceHelp />
        <br />
        <br />
        <WhyChooseUs />
        <br />
        <FiscalAdvantageSection />
        <ServiceSection />

        {/* ✅ New Sections */}
        <FMCSection />
        <ReportSubmissionSection />
      </main>

      {/* ✅ Footer */}
      <Footer />
    </div>
  );
};

export default Home;
