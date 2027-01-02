import {
  Home,
  Info,
  Users,
  Package,
  CalendarDays,
  Briefcase,
  PhoneCall,
  Globe,
  Mail,
  Shield,
  PanelBottom,
} from "lucide-react";

export const ADMIN_NAV_ITEMS = [
  {
    label: "Home",
    href: "/admin/home",
    icon: Home,
    children: [
      { label: "Hero Section", href: "/admin/home/hero", sectionKey: "hero" },
      { label: "About Us", href: "/admin/home/about", sectionKey: "about" },
      { label: "Capabilities", href: "/admin/home/capabilities", sectionKey: "capabilities" },
      { label: "Our Products", href: "/admin/home/products", sectionKey: "productsSection" },
      { label: "Strategic Focus", href: "/admin/home/strategic-focus", sectionKey: "strategicFocus" },
      { label: "Activities", href: "/admin/home/activities", sectionKey: "activitiesSection" },
      { label: "Customers", href: "/admin/home/customers", sectionKey: "customers" },
    ],
  },
  {
    label: "About",
    href: "/admin/about",
    icon: Info,
    children: [
      { label: "Company Overview", href: "/admin/about/overview", sectionKey: "overview" },
      { label: "Vision, Mission & Values", href: "/admin/about/principles", sectionKey: "principles" },
      { label: "Quality Standards", href: "/admin/about/quality", sectionKey: "quality" },
      { label: "Facilities", href: "/admin/about/facilities", sectionKey: "facilities" },
    ],
  },
  {
    label: "Our Team",
    href: "/admin/OurTeam",
    icon: Users,
    children: [
      { label: "All Members", href: "/admin/OurTeam" },
      { label: "Intro Section", href: "/admin/OurTeam/intro" },
      { label: "Marquee & Bottom", href: "/admin/OurTeam/bottom" },
    ],
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: Package,
    children: [
      { label: "All Products", href: "/admin/products" },
      { label: "Intro Section", href: "/admin/products/intro" },
    ],
  },
  {
    label: "Activities",
    href: "/admin/activities",
    icon: CalendarDays,
    children: [
      { label: "All Activities", href: "/admin/activities" },
      { label: "Intro Section", href: "/admin/activities/intro" },
    ],
  },
  {
    label: "Career",
    href: "/admin/career",
    icon: Briefcase,
    children: [
      { label: "Job Openings", href: "/admin/career" },
      { label: "Intro Section", href: "/admin/career/intro" },
    ],
  },
  {
    label: "Contact",
    href: "/admin/contact",
    icon: PhoneCall,
  },
  {
    label: "Footer",
    href: "/admin/footer",
    icon: PanelBottom,
  },
];

export const ADMIN_SETTING_ITEMS = [
  {
    label: "Meta Details",
    href: "/admin/meta",
    icon: Globe,
  },
];

export const ADMIN_SYSTEM_ITEMS = [
  {
    label: "SMTP",
    href: "/admin/settings/smtp",
    icon: Mail,
  },
  {
    label: "Admin",
    href: "/admin/settings/admin",
    icon: Shield,
  },
];
