import Link from "next/link";
import TeamPageContent from "@/components/TeamPageContent";
import { withBasePath } from "@/lib/basePath";
import { connectDB } from "@/lib/db";
import { getPageMetadata } from "@/lib/meta";
import { TeamIntro } from "../../../server/models/TeamIntro";
import { TeamMember } from "../../../server/models/TeamMember";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  return getPageMetadata("ourTeam", {
    title: "Our Team | PRECI-MAC ENGINEERING ENTERPRISES",
    description:
      "Meet the experienced engineering, quality, and manufacturing team at PRECI-MAC Engineering Enterprises.",
  });
}

async function getTeamPageData() {
  try {
    await connectDB();
    const [introDoc, memberDocs] = await Promise.all([
      TeamIntro.findOne({ key: "team-intro" }).lean(),
      TeamMember.find({ isActive: { $ne: false } })
        .sort({ sortOrder: 1, createdAt: 1 })
        .lean(),
    ]);

    return {
      intro: introDoc ? JSON.parse(JSON.stringify(introDoc)) : null,
      members: memberDocs ? JSON.parse(JSON.stringify(memberDocs)) : [],
    };
  } catch (error) {
    console.error("[OurTeamPage] Failed to load team data:", error);
    return { intro: null, members: [] };
  }
}

export default async function OurTeamPage() {
  const { intro, members } = await getTeamPageData();

  return (
    <>
      <section className="relative bg-[#0b1120] text-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 overflow-hidden">
        <img
          src={withBasePath("/images/ourTeam.jpg")}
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
            Our Team
          </h1>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
            <Link href="/" className="hover:text-[#E87817] transition-colors">
              Home
            </Link>
            <span className="text-[#E87817]">/</span>
            <span className="text-white font-medium">Our Team</span>
          </div>
        </div>
      </section>
      <TeamPageContent introData={intro} membersData={members} />
    </>
  );
}
