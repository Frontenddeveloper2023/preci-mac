import CareerPageContent from "@/components/CareerPageContent";
import { connectDB } from "@/lib/db";
import { getPageMetadata } from "@/lib/meta";
import { Career } from "../../../server/models/Career";
import { CareerIntro } from "../../../server/models/CareerIntro";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  return getPageMetadata("career", {
    title: "Career | PRECI-MAC ENGINEERING ENTERPRISES",
    description:
      "Explore career opportunities at PRECI-MAC Engineering Enterprises in Bengaluru.",
  });
}

async function getCareerPageData() {
  try {
    await connectDB();
    const [introDoc, jobDocs] = await Promise.all([
      CareerIntro.findOne({ key: "career-intro" }).lean(),
      Career.find({ isActive: { $ne: false } }).sort({ createdAt: -1 }).lean(),
    ]);

    return {
      intro: introDoc ? JSON.parse(JSON.stringify(introDoc)) : null,
      jobs: jobDocs ? JSON.parse(JSON.stringify(jobDocs)) : [],
    };
  } catch (error) {
    console.error("[CareerPage] Failed to load career data:", error);
    return { intro: null, jobs: [] };
  }
}

export default async function CareerPage() {
  const { intro, jobs } = await getCareerPageData();
  return <CareerPageContent introData={intro} jobsData={jobs} />;
}
