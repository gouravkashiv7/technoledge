import AudienceCards from "./components/AudienceCards";
import BridgingGap from "./components/BridgingGap";
import CareerPath from "./components/CareerPath";
import ContactSection from "./components/ContactSection";
import FraudAlert from "./components/FraudAlert";
import HeroSection from "./components/HeroSection";
import HiringSection from "./components/HiringSection";
import InnovationLabs from "./components/InnovationLabs";
import LivePlacements from "./components/LivePlacements";
import ProjectOutsourcing from "./components/ProjectOutsourcing";
import ServicesGrid from "./components/ServicesGrid";
import SkillTree from "./components/SkillTree";
import SmartLab from "./components/SmartLab";
import StaffBenefits from "./components/StaffBenefits";
import StatsSection from "./components/StatsSection";
import SuccessGallery from "./components/SuccessGallery";
import Testimonials from "./components/Testimonials";
import Timeline from "./components/Timeline";
import TrainingModules from "./components/TrainingModules";
import TrustedPartners from "./components/TrustedPartners";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FraudAlert />
      <HiringSection />
      <SkillTree />
      <SmartLab />
      <TrainingModules />
      <ProjectOutsourcing />
      <CareerPath />
      <StaffBenefits />
      <LivePlacements />
      <BridgingGap />
      <InnovationLabs />
      <Timeline />
      <ServicesGrid />
      <StatsSection />
      <AudienceCards />
      <SuccessGallery />
      <Testimonials />
      <TrustedPartners />
      <ContactSection />
    </>
  );
}
