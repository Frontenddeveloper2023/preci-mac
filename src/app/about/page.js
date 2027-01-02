import Link from "next/link";
import AboutPageContent from "@/components/AboutPageContent";
import { withBasePath } from "@/lib/basePath";
import { connectDB } from "@/lib/db";
import { getPageMetadata } from "@/lib/meta";
import { AboutContent } from "../../../server/models/AboutContent";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  return getPageMetadata("about", {
    title: "About Us | PRECI-MAC ENGINEERING ENTERPRISES",
    description:
      "Established in 2001 in Bengaluru, PRECI-MAC Engineering Enterprises is an ISO 9001:2015 certified manufacturer of precision-machined components.",
  });
}

async function getAboutContent() {
  try {
    await connectDB();
    const doc = await AboutContent.findOne({ key: "about" }).lean();
    if (!doc) return { overview: null, principles: null, quality: null, facilities: null };
    const serialized = JSON.parse(JSON.stringify(doc));
    return {
      overview: serialized.overview || null,
      principles: serialized.principles || null,
      quality: serialized.quality || null,
      facilities: serialized.facilities || null,
    };
  } catch (error) {
    console.error("[AboutPage] Failed to load about content:", error);
    return { overview: null, principles: null, quality: null, facilities: null };
  }
}

export default async function AboutPage() {
  const { overview, principles, quality, facilities } = await getAboutContent();

  return (
    <>
      <section className="relative bg-[#0b1120] text-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 overflow-hidden">
        <img
          src={withBasePath("/images/about.png")}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[#0b1120]/75"
          aria-hidden="true"
        />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight">
            About Us
          </h1>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
            <Link href="/" className="hover:text-[#E87817] transition-colors">
              Home
            </Link>
            <span className="text-[#E87817]">/</span>
            <span className="text-white font-medium">About Us</span>
          </div>
        </div>
      </section>
      <AboutPageContent
        overviewData={overview}
        principlesData={principles}
        qualityData={quality}
        facilitiesData={facilities}
      />

    </>
  );
}
