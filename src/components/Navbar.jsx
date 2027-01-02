"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { withBasePath } from "@/lib/basePath";
import preciLogo from "../../public/preci-logo.png";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Team", href: "/our-team" },
  { label: "Products", href: "/our-product" },
  { label: "Activities", href: "/activities" },
  { label: "Career", href: "/career" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const brandRef = useRef(null);
  const navListRef = useRef(null);
  const contactRef = useRef(null);
  const contactIconRef = useRef(null);
  const mobileNavRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-nav-brand", {
        x: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      });
      gsap.from(".gsap-nav-item", {
        y: -12,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        delay: 0.1,
      });

      let isCompressed = null;

      const applyHeaderState = (shouldCompress, immediate = false) => {
        if (shouldCompress === isCompressed) return;
        isCompressed = shouldCompress;

        const duration = immediate ? 0 : 0.45;

        gsap.to(innerRef.current, {
          maxWidth: shouldCompress ? "1360px" : "1500px",
          borderRadius: shouldCompress ? "9999px" : "0px",
          backgroundColor: shouldCompress ? "rgba(25, 28, 32, 0.55)" : "rgba(0, 0, 0, 0)",
          backdropFilter: shouldCompress ? "blur(30px)" : "blur(0px)",
          borderColor: shouldCompress ? "rgba(255, 255, 255, 0.22)" : "rgba(255, 255, 255, 0)",
          boxShadow: shouldCompress ? "0 12px 32px rgba(0, 0, 0, 0.28)" : "0 0 0 rgba(0, 0, 0, 0)",
          paddingTop: shouldCompress ? 10 : 16,
          paddingBottom: shouldCompress ? 10 : 16,
          y: shouldCompress ? 12 : 0,
          duration,
          ease: "power3.out",
          overwrite: "auto",
        });

        if (navListRef.current) {
          gsap.to(navListRef.current, {
            gap: shouldCompress ? "0.75rem" : "1.5rem",
            duration,
            ease: "power3.out",
            overwrite: "auto",
          });
        }

        if (contactRef.current) {
          gsap.to(contactRef.current, {
            backgroundColor: shouldCompress ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.95)",
            boxShadow: shouldCompress
              ? "0 6px 22px rgba(255, 255, 255, 0.3)"
              : "0 4px 16px rgba(255, 255, 255, 0.2)",
            duration,
            ease: "power3.out",
            overwrite: "auto",
          });
        }

        if (contactIconRef.current) {
          if (shouldCompress) {
            if (immediate) {
              gsap.set(contactIconRef.current, { width: 16, marginRight: 8, y: 0, opacity: 1 });
            } else {
              gsap.fromTo(
                contactIconRef.current,
                { width: 16, marginRight: 8, y: -26, opacity: 0 },
                { width: 16, marginRight: 8, y: 0, opacity: 1, duration: 0.6, ease: "bounce.out", overwrite: "auto" }
              );
            }
          } else {
            gsap.to(contactIconRef.current, {
              width: 0,
              marginRight: 0,
              opacity: 0,
              duration: immediate ? 0 : 0.25,
              ease: "power2.in",
              overwrite: "auto",
            });
          }
        }
      };

      const handleScroll = () => {
        applyHeaderState(window.scrollY > 24, false);
      };

      // Sync immediately on mount (handles refresh/back-button mid-page)
      applyHeaderState(window.scrollY > 24, true);

      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("resize", handleScroll, { passive: true });

      return () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
      };
    }, headerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileNavRef.current) return;
    const ctx = gsap.context(() => {
      if (menuOpen) {
        gsap.to(mobileNavRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power3.out",
          pointerEvents: "auto",
        });
        gsap.fromTo(
          ".gsap-mobile-item",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: "power3.out",
            delay: 0.12,
          }
        );
      } else {
        gsap.to(mobileNavRef.current, {
          y: "-100%",
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
          pointerEvents: "none",
        });
      }
    }, mobileNavRef);

    return () => ctx.revert();
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed top-[2px] left-0 right-0 z-50 px-3 sm:px-6"
    >
      <div
        ref={innerRef}
        className="max-w-[1500px] z-[1] items-center flex justify-between text-white relative box-border mx-auto px-4 sm:px-8 lg:px-10 py-2 sm:py-4 border border-transparent"
      >
        {/* Brand Logo */}
        <div ref={brandRef} className="relative z-[999] box-border origin-left h-[36px] sm:h-[52px] flex items-center shrink-0">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="gsap-nav-brand no-underline text-white relative box-border flex items-center gap-2 sm:gap-2.5 group h-full"
          >
            <div className="w-9 h-9 sm:w-[50px] sm:h-[50px] rounded-full overflow-hidden shrink-0">
              <Image
                src={preciLogo}
                alt="PRECI-MAC icon"
                width={56}
                height={56}
                loading="eager"
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <div
              className="flex flex-col justify-center leading-none select-none"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              <span className="text-[#E87817] font-semibold uppercase tracking-[0.04em] text-[20px] sm:text-[28px] leading-[0.95]">
                PRECI-MAC
              </span>
              <span className="text-gray-200 font-medium tracking-[0.04em] text-[10px] sm:text-[13px] leading-[1.15] mt-[1px]">
                Engineering Enterprises
              </span>
            </div>
          </Link>
        </div>

        {/* Right Nav + Mobile Toggle */}
        <div className="items-center flex h-full text-white relative box-border">
          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label="Menu"
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden h-[25px] w-[25px] appearance-none bg-transparent text-white relative z-[999] box-border border-none cursor-pointer"
          >
            <span
              className={`bg-white block h-[2px] absolute transition-transform duration-300 w-[23px] right-0 top-2/4 ${
                menuOpen ? "rotate-45 translate-y-0" : "-translate-y-[8px]"
              }`}
            />
            <span
              className={`bg-white block h-[2px] absolute transition-opacity duration-200 w-[23px] right-0 top-2/4 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`bg-white block h-[2px] absolute transition-transform duration-300 w-[23px] right-0 top-2/4 ${
                menuOpen ? "-rotate-45 translate-y-0" : "translate-y-[8px]"
              }`}
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:block text-white relative box-border">
            <ul
              ref={navListRef}
              className="items-center flex gap-4 xl:gap-6 text-white relative box-border"
            >
              {NAV_ITEMS.map((item) => {
                const targetHref = withBasePath(item.href === "/" ? "/" : `${item.href}/`);
                const isActive = pathname === item.href;
                return (
                  <li key={item.href} className="gsap-nav-item cursor-pointer relative text-white box-border">
                    <a
                      href={targetHref}
                      onClick={(e) => {
                        e.preventDefault();
                        window.location.assign(targetHref);
                      }}
                      className={`group relative overflow-hidden rounded-full whitespace-nowrap no-underline items-center flex gap-2 text-sm xl:text-base font-medium tracking-wide px-3 xl:px-4 py-1.5 transition-colors duration-300 ${
                        isActive ? "text-[#E87817] hover:text-[#111418]" : "text-white/90 hover:text-[#111418]"
                      }`}
                    >
                      <span
                        className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-[140%] aspect-square rounded-full bg-white scale-0 group-hover:scale-125 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                        aria-hidden="true"
                      />
                      <span className="relative z-10 inline-block transition-transform duration-200 group-hover:-translate-y-0.5">
                        {item.label}
                      </span>
                      {isActive && (
                        <span
                          className="absolute bottom-0 left-3 right-3 h-[3px] bg-[#E87817] rounded-full shadow-[0_0_8px_rgba(232,120,23,0.75)] z-20"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}

              {/* Pill Contact CTA */}
              <li
                ref={contactRef}
                onMouseEnter={() => {
                  if (!contactRef.current) return;
                  gsap.to(contactRef.current, {
                    boxShadow: "0 8px 24px rgba(232, 120, 23, 0.5)",
                    duration: 0.35,
                    ease: "power2.out",
                    overwrite: "auto",
                  });
                }}
                onMouseLeave={() => {
                  if (!contactRef.current) return;
                  const isScrolled = window.scrollY > 24;
                  gsap.to(contactRef.current, {
                    boxShadow: isScrolled
                      ? "0 6px 22px rgba(255, 255, 255, 0.3)"
                      : "0 4px 16px rgba(255, 255, 255, 0.2)",
                    duration: 0.35,
                    ease: "power2.out",
                    overwrite: "auto",
                  });
                }}
                className="gsap-nav-item cursor-pointer relative text-[#111418] inline-flex h-fit overflow-hidden whitespace-nowrap w-fit box-border rounded-[3rem] bg-white shadow-[0_4px_16px_rgba(255,255,255,0.2)]"
              >
                <a
                  href={withBasePath("/contact/")}
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.assign(withBasePath("/contact/"));
                  }}
                  className="group relative whitespace-nowrap no-underline box-border px-7 py-2.5 text-base font-semibold tracking-wide inline-flex items-center hover:text-white transition-colors duration-500 cursor-pointer"
                >
                  <span
                    className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-[140%] aspect-square rounded-full bg-[#E87817] scale-0 group-hover:scale-125 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 inline-flex items-center">
                    <svg
                      ref={contactIconRef}
                      className="h-4 w-0 opacity-0 shrink-0 overflow-hidden"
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
                    <span>Contact</span>
                  </span>
                </a>
              </li>
            </ul>
          </nav>

          {/* Fullscreen Mobile Navigation */}
          <nav
            id="mobile-navigation"
            ref={mobileNavRef}
            aria-hidden={!menuOpen}
            className="lg:hidden items-center backdrop-blur-[30px] bg-[#111418]/90 flex h-screen justify-center opacity-0 fixed -translate-y-full pointer-events-none w-full z-[995] text-white box-border mx-auto my-0 left-0 top-0"
          >
            <ul className="items-center flex flex-col text-white relative box-border">
              {NAV_ITEMS.map((item) => {
                const targetHref = withBasePath(item.href === "/" ? "/" : `${item.href}/`);
                const isActive = pathname === item.href;
                return (
                  <li
                    key={item.href}
                    className="gsap-mobile-item items-center flex flex-col overflow-hidden relative text-white box-border mb-4"
                  >
                    <a
                      href={targetHref}
                      onClick={() => setMenuOpen(false)}
                      className={`flex justify-center w-fit no-underline items-center text-base font-medium tracking-wide transition-colors ${
                        isActive ? "text-[#E87817]" : "text-white hover:text-[#E87817]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className="gsap-mobile-item items-center flex flex-col overflow-hidden relative backdrop-blur-[30px] border text-white h-fit whitespace-nowrap w-fit box-border mt-2 px-8 py-2.5 rounded-[3rem] border-solid border-[#E87817] bg-[#E87817]/90 hover:bg-[#cf6710] shadow-[0_4px_16px_rgba(232,120,23,0.35)] transition-colors">
                <a
                  href={withBasePath("/contact/")}
                  onClick={() => setMenuOpen(false)}
                  className="flex justify-center w-fit no-underline relative text-sm font-medium text-white"
                > 
                  Contact 
                </a>
              </li>

            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
