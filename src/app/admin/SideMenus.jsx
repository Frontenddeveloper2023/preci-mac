import {
  Home,
  Info,
  Users,
  Package,
  CalendarDays,
  Briefcase,
  PhoneCall,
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
      { label: "Company Overview", href: "/admin/about/overview" },
      { label: "Vision, Mission & Values", href: "/admin/about/principles" },
      { label: "Quality Standards", href: "/admin/about/quality" },
    ],
  },
  {
    label: "Our Team",
    href: "/admin/team",
    icon: Users,
    children: [
      { label: "All Members", href: "/admin/team" },
      { label: "Add Member", href: "/admin/team/add" },
      { label: "Intro Section", href: "/admin/team/intro" },
    ],
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: Package,
    children: [
      { label: "All Products", href: "/admin/products" },
      { label: "Add Product", href: "/admin/products/add" },
      { label: "Intro Section", href: "/admin/products/intro" },
    ],
  },
  {
    label: "Activities",
    href: "/admin/activities",
    icon: CalendarDays,
    children: [
      { label: "All Activities", href: "/admin/activities" },
      { label: "Add Activity", href: "/admin/activities/add" },
      { label: "Intro Section", href: "/admin/activities/intro" },
    ],
  },
  {
    label: "Career",
    href: "/admin/career",
    icon: Briefcase,
    children: [
      { label: "Job Openings", href: "/admin/career" },
      { label: "Add Opening", href: "/admin/career/add" },
      { label: "Applications", href: "/admin/career/applications" },
    ],
  },
  {
    label: "Contact",
    href: "/admin/contact",
    icon: PhoneCall,
    children: [
      { label: "Contact Details", href: "/admin/contact/details" },
      { label: "Enquiries", href: "/admin/contact/enquiries" },
    ],
  },
];
