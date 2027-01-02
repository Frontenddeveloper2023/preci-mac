import ContactPageContent from "@/components/ContactPageContent";
import { connectDB } from "@/lib/db";
import { getPageMetadata } from "@/lib/meta";
import { ContactInfo } from "../../../server/models/ContactInfo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  return getPageMetadata("contact", {
    title: "Contact Us | PRECI-MAC ENGINEERING ENTERPRISES",
    description:
      "Contact PRECI-MAC ENGINEERING ENTERPRISES in Bengaluru for precision CNC & VMC machined components, castings, forgings, and custom engineering.",
  });
}

async function getContactData() {
  try {
    await connectDB();
    const doc = await ContactInfo.findOne({ key: "contact-info" }).lean();
    return doc ? JSON.parse(JSON.stringify(doc)) : null;
  } catch (error) {
    console.error("[ContactPage] Failed to load contact details:", error);
    return null;
  }
}

export default async function ContactPage() {
  const contactData = await getContactData();
  return <ContactPageContent contactData={contactData} />;
}
