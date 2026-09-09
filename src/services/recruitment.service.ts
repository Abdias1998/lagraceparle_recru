import apiClient from "@/lib/axios";
import type { RecruitmentFormData } from "@/lib/validations/recruitment.schema";
import type { Recruitment, PaginatedRecruitments } from "@/types/recruitment.types";

export interface RecruitmentSubmitResponse {
  _id: string;
}

export const recruitmentService = {
  async submit(data: RecruitmentFormData): Promise<RecruitmentSubmitResponse> {
    const payload = {
      ...data,
      skills: data.skills
        ? data.skills.split(",").map((s) => s.trim()).filter(Boolean)
        : [],
      graduationYear: data.graduationYear ? Number(data.graduationYear) : undefined,
      yearsInChurch: data.yearsInChurch ? Number(data.yearsInChurch) : undefined,
    };
    const response = await apiClient.post<{ data: Recruitment }>("/recruitments", payload);
    return response.data.data;
  },

  async list(page = 1, limit = 20): Promise<PaginatedRecruitments> {
    const response = await apiClient.get<{
      data: PaginatedRecruitments["items"];
      meta: PaginatedRecruitments["meta"];
    }>("/recruitments", { params: { page, limit } });
    return { items: response.data.data, meta: response.data.meta };
  },

  async getById(id: string): Promise<Recruitment> {
    const response = await apiClient.get<{ data: Recruitment }>(`/recruitments/${id}`);
    return response.data.data;
  },

  async updateStatus(id: string, status: string): Promise<void> {
    await apiClient.patch(`/recruitments/${id}/status`, { status });
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/recruitments/${id}`);
  },
};
