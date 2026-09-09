"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { recruitmentService } from "@/services/recruitment.service";
import type { Recruitment } from "@/types/recruitment.types";

export function ConfirmationPageClient({ id }: { id: string }) {
  const [recruitment, setRecruitment] = useState<Recruitment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await recruitmentService.getById(id);
        setRecruitment(data);
      } catch {
        // eslint-disable-next-line no-console
        console.error("Impossible de charger la candidature");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center py-20">
          <div className="w-12 h-12 border-4 border-royal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Chargement...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="form-section text-center max-w-lg w-full py-12"
      >
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-5" />
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Candidature envoyée !
        </h1>

        <p className="text-gray-600 mb-6">
          Merci {recruitment?.firstName || ""} pour votre engagement.           Votre candidature
          a bien été reçue et sera étudiée par notre équipe.
        </p>

        <div className="glass-card bg-gray-50 border border-gray-100 rounded-xl p-4 mb-6 text-left">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">Récapitulatif</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Poste souhaité</dt>
              <dd className="font-medium text-gray-900 truncate ml-4">
                {recruitment?.desiredPosition}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Nom complet</dt>
              <dd className="font-medium text-gray-900 truncate ml-4">
                {recruitment?.firstName} {recruitment?.lastName}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Église</dt>
              <dd className="font-medium text-gray-900 truncate ml-4">
                {recruitment?.churchName}
              </dd>
            </div>
          </dl>
        </div>

        <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5 mb-6">
          <Mail className="w-3.5 h-3.5" />
          Vous serez contacté(e) par email à l'adresse : {recruitment?.email}
        </p>

        <Button
          variant="outline"
          onClick={() => (window.location.href = "/recruitment")}
        >
          Retour au formulaire
        </Button>
      </motion.div>
    </main>
  );
}
