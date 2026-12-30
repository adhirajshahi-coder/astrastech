import type { Metadata } from "next";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ContactSection } from "@/components/ContactSection";
import { BRAND_INFO } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Work — ${BRAND_INFO.name}`,
  description:
    "Selected case studies across Full-Stack Development, AI & Automation, and Digital Marketing.",
};

export default function WorkPage() {
  return (
    <>
      <WorkShowcase
        showViewToggle={true}
        heading="All Case Studies & Systems"
      />
      <ContactSection />
    </>
  );
}
