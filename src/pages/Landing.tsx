
import { useEffect, useState } from "react";
import "../styles/landing.css";
import { SEO } from "@/components/SEO";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingDigitalTwin } from "@/components/landing/LandingDigitalTwin";
import { LandingFeatures } from "@/components/landing/LandingFeatures";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { AccessRequestModal } from "@/components/landing/AccessRequestModal";
import { ChatWidget } from "@/components/chatbot/ChatWidget";
import { useLandingForm } from "@/hooks/useLandingForm";

const Landing = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    formData,
    message,
    messageType,
    isSubmitting,
    handleSubmit,
    handleInputChange
  } = useLandingForm();

  useEffect(() => {
    // Add intersection observer for animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const animatedElements = document.querySelectorAll(".landing-feature");
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing-page">
      <SEO 
        title="Predictive Maintenance for HVAC & Chillers | AssetGuardian.ai"
        description="AssetGuardian watches your HVAC units and chillers, flags a slow refrigerant leak or worn filter, and gets a work order moving before the AC quits on a Saturday."
        keywords="predictive maintenance software, HVAC downtime monitoring, chiller monitoring software, commercial HVAC maintenance, facility maintenance software"
      />
      <LandingHeader />
      <LandingHero onRequestAccess={() => setIsModalOpen(true)} />
      <LandingDigitalTwin />
      <LandingFeatures />
      <LandingFooter />
      <AccessRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formData={formData}
        message={message}
        messageType={messageType}
        isSubmitting={isSubmitting}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
      />
      <ChatWidget />
    </div>
  );
};

export default Landing;
