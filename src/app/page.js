import HeroSlider from "@/components/HeroSlider";
import AboutUsSection from "@/components/AboutUsSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ProductsSection from "@/components/ProductsSection";
import StrategicFocusSection from "@/components/StrategicFocusSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import CtaSection from "@/components/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <AboutUsSection />
      <CapabilitiesSection />
      <ProductsSection />
      <StrategicFocusSection />
      <ActivitiesSection />
      <CtaSection />
    </>
  );
}
