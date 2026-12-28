import HeroSlider from "@/components/HeroSlider";
import AboutUsSection from "@/components/AboutUsSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ProductsSection from "@/components/ProductsSection";
import StrategicFocusSection from "@/components/StrategicFocusSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import CtaSection from "@/components/CtaSection";
import { connectDB } from "@/lib/db";
import { HomeContent } from "../../server/models/HomeContent";

export const dynamic = "force-dynamic";

async function getHomeData() {
  try {
    await connectDB();
    const doc = await HomeContent.findOne({ key: "home" }).lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : null;
  } catch (error) {
    console.error("[HomePage] Failed to load dynamic content:", error);
    return null;
  }
}

export default async function HomePage() {
  const home = await getHomeData();
  const isVisible = (section) => section?.isVisible !== false;

  return (
    <>
      {isVisible(home?.hero) && <HeroSlider data={home?.hero} />}
      {isVisible(home?.about) && <AboutUsSection data={home?.about} />}
      {isVisible(home?.capabilities) && <CapabilitiesSection data={home?.capabilities} />}
      {isVisible(home?.productsSection) && <ProductsSection data={home?.productsSection} />}
      {isVisible(home?.strategicFocus) && <StrategicFocusSection data={home?.strategicFocus} />}
      {isVisible(home?.activitiesSection) && <ActivitiesSection data={home?.activitiesSection} />}
      {isVisible(home?.customers) && <CtaSection data={home?.customers} />}
    </>
  );
}
