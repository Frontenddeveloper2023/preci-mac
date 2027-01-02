import ActivitiesPageContent from "@/components/ActivitiesPageContent";
import { connectDB } from "@/lib/db";
import { getPageMetadata } from "@/lib/meta";
import { Activity } from "../../../server/models/Activity";
import { ActivityIntro } from "../../../server/models/ActivityIntro";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  return getPageMetadata("activities", {
    title: "Company Activities | PRECI-MAC ENGINEERING ENTERPRISES",
    description:
      "Milestones, Export Excellence Award, ISO 9001:2015 certification, and manufacturing advancements.",
  });
}

async function getActivitiesPageData() {
  try {
    await connectDB();
    const [introDoc, activityDocs] = await Promise.all([
      ActivityIntro.findOne({ key: "activity-intro" }).lean(),
      Activity.find({ isActive: { $ne: false } })
        .sort({ date: -1, createdAt: -1 })
        .lean(),
    ]);

    return {
      intro: introDoc ? JSON.parse(JSON.stringify(introDoc)) : null,
      activities: activityDocs ? JSON.parse(JSON.stringify(activityDocs)) : [],
    };
  } catch (error) {
    console.error("[ActivitiesPage] Failed to load activities data:", error);
    return { intro: null, activities: [] };
  }
}

export default async function ActivitiesPage() {
  const { intro, activities } = await getActivitiesPageData();
  return <ActivitiesPageContent introData={intro} activitiesData={activities} />;
}
