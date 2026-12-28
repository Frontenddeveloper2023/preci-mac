import Link from "next/link";
import AboutPageContent from "@/components/AboutPageContent";
import { withBasePath } from "@/lib/basePath";

export const metadata = {
  title: "About Us | PRECI-MAC ENGINEERING ENTERPRISES",
  description:
    "Established in 2001 in Bengaluru, PRECI-MAC Engineering Enterprises is an ISO 9001:2015 certified manufacturer of precision-machined components.",
};

export default function AboutPage() {
  return (
    <>
      <section
        className="relative bg-cover bg-center bg-no-repeat text-white pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-10 lg:pb-12 overflow-hidden"
        style={{ backgroundImage: `url('${withBasePath("/images/about.png")}')` }}
      >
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
      <AboutPageContent />

    </>
  );
}
