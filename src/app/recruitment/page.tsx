import type { Metadata } from "next";
import { RecruitmentPageClient } from "./RecruitmentPageClient";

export const metadata: Metadata = {
  title: "Recrutement — EBENEZER",
  description: "Soumettez votre candidature pour rejoindre les équipes de l'événement EBENEZER.",
};

export default function RecruitmentPage() {
  return <RecruitmentPageClient />;
}
