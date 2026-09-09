import type { Metadata } from "next";
import { Suspense } from "react";
import { ConfirmationPageClient } from "./ConfirmationPageClient";

export const metadata: Metadata = {
  title: "Confirmation — EBENEZER Recrutement",
  description: "Votre candidature a bien été envoyée.",
};

interface ConfirmationPageProps {
  searchParams: Promise<{ id?: string }>;
}

export default async function ConfirmationPage({ searchParams }: ConfirmationPageProps) {
  const { id } = await searchParams;

  if (!id) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <p className="text-gray-500">Aucune candidature trouvée.</p>
      </main>
    );
  }

  return (
    <Suspense>
      <ConfirmationPageClient id={id} />
    </Suspense>
  );
}
