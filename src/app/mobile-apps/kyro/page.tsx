import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MobileAppDetailView from "@/components/MobileAppDetailView";
import { getMobileAppBySlug } from "@/data/mobileApps";

export const metadata: Metadata = {
  title: "KYRO — Cards & Payments UI/UX Case Study | Chaithanya",
  description:
    "Full mobile UI/UX case study for KYRO: virtual card issuance, biometric & channel security controls, ISO card geometry, and dark/light design tokens.",
};

export default function KyroCaseStudyPage() {
  const app = getMobileAppBySlug("kyro");
  const nextApp = getMobileAppBySlug("crave");

  if (!app || !nextApp) {
    notFound();
  }

  return <MobileAppDetailView app={app} nextApp={nextApp} />;
}
