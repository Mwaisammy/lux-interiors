import AssuranceSection from "@/components/sections/AssuranceSection";
import ListingsSection from "@/components/sections/ListingsSection";
import PromoSection from "@/components/sections/PromoSection";
import ServicesSection from "@/components/sections/ServicesSection";
import SupportSection from "@/components/sections/SupportSection";

const Home = () => {
  return (
    <div>
      <ListingsSection />
      <SupportSection />
      <ServicesSection />
      <PromoSection />
      <AssuranceSection />
    </div>
  );
};

export default Home;
