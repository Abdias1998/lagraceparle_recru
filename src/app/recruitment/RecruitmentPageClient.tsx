"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { UserPlus, ClipboardList, HeartHandshake, ShieldCheck } from "lucide-react";
import { RecruitmentForm } from "@/components/features/RecruitmentForm";

const FEATURES = [
  {
    icon: ClipboardList,
    title: "Formulaire complet",
    desc: "Toutes vos informations en un seul endroit.",
  },
  {
    icon: HeartHandshake,
    title: "Service avec amour",
    desc: "Rejoignez une équipe passionnée au service de Dieu.",
  },
  {
    icon: ShieldCheck,
    title: "Données protégées",
    desc: "Vos informations restent confidentielles.",
  },
];

export function RecruitmentPageClient() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="relative overflow-hidden py-16 px-4">
        <div className="absolute inset-0">
          <Image
            src="/image.png"
            alt=""
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 hero-gradient opacity-80" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-400/20 border-4 border-gold-400/40 mb-5">
            <UserPlus className="w-8 h-8 text-gold-300" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Formulaire de recrutement
          </h1>
          {/* <p className="text-blue-200 max-w-2xl mx-auto">
            Nous sommes à la recherche de personnes engagées pour servir au sein des
            différentes équipes de l'événement EBENEZER. Merci de remplir ce formulaire
            afin que nous puissions mieux vous connaître.
          </p> */}

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="glass-card p-4 text-left">
                <f.icon className="w-6 h-6 text-gold-300 mb-2" />
                <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                <p className="text-xs text-blue-200 mt-1">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        <RecruitmentForm />
      </div>
    </main>
  );
}
