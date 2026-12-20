import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MobileAppDetailView from "@/components/MobileAppDetailView";
import { getMobileAppBySlug } from "@/data/mobileApps";

export const metadata: Metadata = {
  title: "Crave — Food Delivery & Live Tracking UI/UX Case Study | Chaithanya",
  description:
    "Full mobile UI/UX case study for Crave: culinary discovery filters, dish customization, coupon checkout engine, and 4-stage live delivery tracking.",
};

export default function CraveCaseStudyPage() {
  const app = getMobileAppBySlug("crave");
  const nextApp = getMobileAppBySlug("kyro");

  if (!app || !nextApp) {
    notFound();
  }

  return <MobileAppDetailView app={app} nextApp={nextApp} />;
}
