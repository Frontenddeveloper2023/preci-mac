import Link from "next/link";
import { withBasePath } from "@/lib/basePath";
import { connectDB } from "@/lib/db";
import { FooterContent } from "../../server/models/FooterContent";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Products", href: "/our-product" },
  { label: "Manufacturing Capabilities", href: "/#capabilities" },
  { label: "Company Activities", href: "/activities" },
  { label: "Contact Us", href: "/contact" },
];

async function getFooterData() {
  try {
    await connectDB();
    const doc = await FooterContent.findOne({ key: "footer" }).lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : null;
  } catch (error) {
    console.error("[Footer] Failed to load footer content:", error);
    return null;
  }
}

export default async function Footer() {
  const data = await getFooterData();

  const description = data?.description || "";
  const capabilitiesTitle = data?.capabilitiesTitle || "Our Capabilities";
  const capabilities = Array.isArray(data?.capabilities)
    ? data.capabilities.filter(Boolean)
    : [];
  const address = data?.address || "";
  const phone = data?.phone || "";
  const phoneHref = phone.replace(/[^\d+]/g, "");
  const emails = Array.isArray(data?.emails) ? data.emails.filter(Boolean) : [];

  return (
    <footer className="w-full bg-gray-800 text-gray-100 pt-14 pb-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-[30px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-3 group w-fit">
              <div className="w-14 h-14 rounded-full bg-[#1e242b] overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={withBasePath("/preci-logo.png")}
                  alt="PRECI-MAC Engineering Enterprises Logo"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div
                className="flex flex-col justify-center leading-none select-none"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                <span className="text-[#E87817] font-semibold uppercase tracking-[0.04em] text-[26px] sm:text-[30px] leading-[0.95]">
                  PRECI-MAC
                </span>
                <span className="text-gray-200 font-medium tracking-[0.04em] text-[12px] sm:text-[14px] leading-[1.15] mt-[2px]">
                  Engineering Enterprises
                </span>
              </div>
            </Link>

            {description && (
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-gray-100 max-w-sm whitespace-pre-line">
                {description}
              </p>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-2">
              Quick Links
            </h4>
            <span className="block w-8 h-0.5 bg-[#E87817] mb-5" aria-hidden="true" />
            <ul className="space-y-2.5 text-xs sm:text-[13.5px]">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-0 hover:gap-2 text-gray-100 hover:text-[#E87817] transition-all duration-300"
                  >
                    <span
                      className="w-0 group-hover:w-1.5 h-1.5 rounded-full bg-[#E87817] shadow-[0_0_8px_#E87817] opacity-0 group-hover:opacity-100 transition-all duration-300 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Capabilities */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-2">
              {capabilitiesTitle}
            </h4>
            <span className="block w-8 h-0.5 bg-[#E87817] mb-5" aria-hidden="true" />
            {capabilities.length > 0 && (
              <ul className="space-y-2.5 text-xs sm:text-[13.5px]">
                {capabilities.map((cap, idx) => (
                  <li key={`${cap}-${idx}`}>
                    <Link
                      href="/#capabilities"
                      className="group inline-flex items-center gap-0 hover:gap-2 text-gray-100 hover:text-[#E87817] transition-all duration-300"
                    >
                      <span
                        className="w-0 group-hover:w-1.5 h-1.5 rounded-full bg-[#E87817] shadow-[0_0_8px_#E87817] opacity-0 group-hover:opacity-100 transition-all duration-300 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Column 4: Get In Touch */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-2">
              Get In Touch
            </h4>
            <span className="block w-8 h-0.5 bg-[#E87817] mb-5" aria-hidden="true" />
            <ul className="space-y-3.5 text-xs sm:text-[13.5px]">
              {address && (
                <li className="flex items-start gap-3 text-gray-100 hover:text-gray-200 transition-colors">
                  <svg
                    className="w-4 h-4 text-gray-100 shrink-0 mt-0.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  <span className="leading-relaxed whitespace-pre-line">
                    {address}
                  </span>
                </li>
              )}

              {phone && (
                <li>
                  <a
                    href={`tel:${phoneHref}`}
                    className="group inline-flex items-center gap-3 text-gray-100 hover:text-[#E87817] hover:translate-x-1 transition-all duration-200"
                  >
                    <svg
                      className="w-4 h-4 text-gray-100 group-hover:text-[#E87817] shrink-0 transition-colors"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>{phone}</span>
                  </a>
                </li>
              )}

              {emails.map((email, idx) => (
                <li key={`${email}-${idx}`}>
                  <a
                    href={`mailto:${email}`}
                    className="group inline-flex items-center gap-3 text-gray-100 hover:text-[#E87817] hover:translate-x-1 transition-all duration-200"
                  >
                    <svg
                      className="w-4 h-4 text-gray-100 group-hover:text-[#E87817] shrink-0 transition-colors"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span>{email}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-200">
          <span>© 2026 PRECI-MAC ENGINEERING ENTERPRISES. All Rights Reserved.</span>
          <span>
            Developed by{" "}
            <a
              href="https://jayamwebsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-[#E87817] transition-colors font-medium"
            >
              Jayam Web Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
