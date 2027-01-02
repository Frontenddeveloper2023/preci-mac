import HeroSlider from "@/components/HeroSlider";
import AboutUsSection from "@/components/AboutUsSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ProductsSection from "@/components/ProductsSection";
import StrategicFocusSection from "@/components/StrategicFocusSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import CtaSection from "@/components/CtaSection";
import { connectDB } from "@/lib/db";
import { getPageMetadata } from "@/lib/meta";
import { HomeContent } from "../../server/models/HomeContent";
import { Product } from "../../server/models/Product";
import { Activity } from "../../server/models/Activity";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  return getPageMetadata("home", {
    title: "PRECI-MAC ENGINEERING ENTERPRISES",
    description:
      "ISO 9001:2015 certified manufacturer of precision-machined components, hydraulic gear pump end covers, castings, and forgings in Bengaluru.",
  });
}

async function getHomeData() {
  try {
    await connectDB();
    const [doc, productDocs, activityDocs] = await Promise.all([
      HomeContent.findOne({ key: "home" }).lean(),
      Product.find({ isActive: { $ne: false } })
        .select("name image sortOrder isActive")
        .sort({ sortOrder: 1, createdAt: -1 })
        .lean(),
      Activity.find({ isActive: { $ne: false } })
        .select("title date coverImage description")
        .sort({ date: -1, createdAt: -1 })
        .lean(),
    ]);
    return {
      home: doc ? JSON.parse(JSON.stringify(doc)) : null,
      products: productDocs ? JSON.parse(JSON.stringify(productDocs)) : [],
      activities: activityDocs ? JSON.parse(JSON.stringify(activityDocs)) : [],
    };
  } catch (error) {
    console.error("[HomePage] Failed to load dynamic content:", error);
    return { home: null, products: [], activities: [] };
  }
}

export default async function HomePage() {
  const { home, products, activities } = await getHomeData();
  const isVisible = (section) => section?.isVisible !== false;

  return (
    <>
      {isVisible(home?.hero) && <HeroSlider data={home?.hero} />}
      {isVisible(home?.about) && <AboutUsSection data={home?.about} />}
      {isVisible(home?.capabilities) && <CapabilitiesSection data={home?.capabilities} />}
      {isVisible(home?.productsSection) && (
        <ProductsSection data={home?.productsSection} products={products} />
      )}
      {isVisible(home?.strategicFocus) && <StrategicFocusSection data={home?.strategicFocus} />}
      {isVisible(home?.activitiesSection) && (
        <ActivitiesSection data={home?.activitiesSection} activities={activities} />
      )}
      {isVisible(home?.customers) && <CtaSection data={home?.customers} />}
    </>
  );
}
