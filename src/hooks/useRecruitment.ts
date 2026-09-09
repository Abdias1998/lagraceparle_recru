"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { recruitmentService } from "@/services/recruitment.service";
import type { RecruitmentFormData } from "@/lib/validations/recruitment.schema";

export function useRecruitment() {
  const router = useRouter();
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: (data: RecruitmentFormData) => recruitmentService.submit(data),
    onSuccess: (data) => {
      setSubmittedId(data._id);
      router.push(`/confirmation?id=${data._id}`);
    },
    onError: (error: unknown) => {
      const err = error as { message?: string };
      toast.error(err?.message || "Impossible d'envoyer votre candidature. Réessayez.");
    },
  });

  return {
    submit: mutation.mutate,
    isSubmitting: mutation.isPending,
    error: mutation.error,
    submittedId,
  };
}
