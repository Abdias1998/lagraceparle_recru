"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  User,
  GraduationCap,
  Briefcase,
  Church,
  HeartHandshake,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { recruitmentSchema, type RecruitmentFormData } from "@/lib/validations/recruitment.schema";
import { useRecruitment } from "@/hooks/useRecruitment";

const EDUCATION_LEVELS = ["CEPE", "BEPC", "BAC", "BTS", "LICENCE", "MASTER", "DOCTORAT", "AUTRE"];

const ERROR_CLASS = "text-xs text-red-500 mt-1";
const INPUT_CLASS = (hasError: boolean) =>
  hasError ? "border-red-400 ring-red-400" : "";

export function RecruitmentForm() {
  const { submit, isSubmitting } = useRecruitment();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RecruitmentFormData>({
    resolver: zodResolver(recruitmentSchema),
  });

  const gender = watch("gender");
  const educationLevel = watch("educationLevel");

  const onSubmit = (data: RecruitmentFormData) => {
    submit(data);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {/* ── Informations personnelles ── */}
      <div className="form-section">
        <h2 className="section-title">
          <span className="section-title-icon bg-royal-600">
            <User className="w-5 h-5" />
          </span>
          Informations personnelles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <Label htmlFor="firstName" className="field-label">
              Prénom<span className="required-star">*</span>
            </Label>
            <Input
              id="firstName"
              {...register("firstName")}
              placeholder="Ex : Jean"
              className={INPUT_CLASS(!!errors.firstName)}
            />
            {errors.firstName && <p className={ERROR_CLASS}>{errors.firstName.message}</p>}
          </div>

          <div>
            <Label htmlFor="lastName" className="field-label">
              Nom<span className="required-star">*</span>
            </Label>
            <Input
              id="lastName"
              {...register("lastName")}
              placeholder="Ex : Dupont"
              className={INPUT_CLASS(!!errors.lastName)}
            />
            {errors.lastName && <p className={ERROR_CLASS}>{errors.lastName.message}</p>}
          </div>

          <div>
            <Label htmlFor="gender" className="field-label">
              Sexe<span className="required-star">*</span>
            </Label>
            <Select
              value={gender}
              onValueChange={(v) => setValue("gender", v as "M" | "F", { shouldValidate: true })}
            >
              <SelectTrigger error={!!errors.gender}>
                <SelectValue placeholder="Sélectionnez votre sexe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="M">Masculin</SelectItem>
                <SelectItem value="F">Féminin</SelectItem>
              </SelectContent>
            </Select>
            {errors.gender && <p className={ERROR_CLASS}>{errors.gender.message}</p>}
          </div>

          <div>
            <Label htmlFor="dateOfBirth" className="field-label">
              Date de naissance<span className="required-star">*</span>
            </Label>
            <Input
              id="dateOfBirth"
              type="date"
              {...register("dateOfBirth")}
              className={INPUT_CLASS(!!errors.dateOfBirth)}
            />
            {errors.dateOfBirth && <p className={ERROR_CLASS}>{errors.dateOfBirth.message}</p>}
          </div>

          <div>
            <Label htmlFor="phone" className="field-label">
              Téléphone<span className="required-star">*</span>
            </Label>
            <Input
              id="phone"
              {...register("phone")}
              placeholder="Ex : +229 97 00 00 00"
              className={INPUT_CLASS(!!errors.phone)}
            />
            {errors.phone && <p className={ERROR_CLASS}>{errors.phone.message}</p>}
          </div>

          <div>
            <Label htmlFor="whatsapp" className="field-label">
              WhatsApp
            </Label>
            <Input
              id="whatsapp"
              {...register("whatsapp")}
              placeholder="Si différent du téléphone"
            />
            {errors.whatsapp && <p className={ERROR_CLASS}>{errors.whatsapp.message}</p>}
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="email" className="field-label">
              Email<span className="required-star">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="Ex : jean.dupont@example.com"
              className={INPUT_CLASS(!!errors.email)}
            />
            {errors.email && <p className={ERROR_CLASS}>{errors.email.message}</p>}
          </div>

          <div>
            <Label htmlFor="address" className="field-label">
              Adresse
            </Label>
            <Input
              id="address"
              {...register("address")}
              placeholder="Quartier, rue..."
            />
          </div>

          <div>
            <Label htmlFor="city" className="field-label">
              Ville
            </Label>
            <Input
              id="city"
              {...register("city")}
              placeholder="Ex : Cotonou"
            />
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="country" className="field-label">
              Pays
            </Label>
            <Input
              id="country"
              {...register("country")}
              placeholder="Ex : Bénin"
              defaultValue="Bénin"
            />
          </div>
        </div>
      </div>

      {/* ── Formation ── */}
      <div className="form-section">
        <h2 className="section-title">
          <span className="section-title-icon bg-royal-600">
            <GraduationCap className="w-5 h-5" />
          </span>
          Formation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <Label htmlFor="educationLevel" className="field-label">
              Niveau d'études<span className="required-star">*</span>
            </Label>
            <Select
              value={educationLevel}
              onValueChange={(v) => setValue("educationLevel", v, { shouldValidate: true })}
            >
              <SelectTrigger error={!!errors.educationLevel}>
                <SelectValue placeholder="Sélectionnez votre niveau" />
              </SelectTrigger>
              <SelectContent>
                {EDUCATION_LEVELS.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.educationLevel && <p className={ERROR_CLASS}>{errors.educationLevel.message}</p>}
          </div>

          <div>
            <Label htmlFor="school" className="field-label">
              École / Université
            </Label>
            <Input
              id="school"
              {...register("school")}
              placeholder="Ex : Université d'Abomey-Calavi"
            />
          </div>

          <div>
            <Label htmlFor="fieldOfStudy" className="field-label">
              Domaine d'études
            </Label>
            <Input
              id="fieldOfStudy"
              {...register("fieldOfStudy")}
              placeholder="Ex : Comptabilité, Informatique..."
            />
          </div>

          <div>
            <Label htmlFor="graduationYear" className="field-label">
              Année d'obtention
            </Label>
            <Input
              id="graduationYear"
              type="number"
              min={1950}
              max={new Date().getFullYear()}
              {...register("graduationYear")}
              placeholder="Ex : 2020"
            />
            {errors.graduationYear && <p className={ERROR_CLASS}>{errors.graduationYear.message}</p>}
          </div>
        </div>
      </div>

      {/* ── Expérience professionnelle ── */}
      <div className="form-section">
        <h2 className="section-title">
          <span className="section-title-icon bg-royal-600">
            <Briefcase className="w-5 h-5" />
          </span>
          Expérience professionnelle
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <Label htmlFor="previousJob" className="field-label">
              Poste occupé
            </Label>
            <Input
              id="previousJob"
              {...register("previousJob")}
              placeholder="Ex : Caissier"
            />
          </div>

          <div>
            <Label htmlFor="company" className="field-label">
              Entreprise / Structure
            </Label>
            <Input
              id="company"
              {...register("company")}
              placeholder="Ex : ABC SA"
            />
          </div>

          <div>
            <Label htmlFor="duration" className="field-label">
              Durée d'expérience
            </Label>
            <Input
              id="duration"
              {...register("duration")}
              placeholder="Ex : 3 ans"
            />
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="skills" className="field-label">
              Compétences
            </Label>
            <Input
              id="skills"
              {...register("skills")}
              placeholder="Séparez vos compétences par des virgules — Ex : Word, Excel, Comptabilité, Management..."
            />
          </div>
        </div>
      </div>

      {/* ── Informations ecclésiales ── */}
      <div className="form-section">
        <h2 className="section-title">
          <span className="section-title-icon bg-royal-600">
            <Church className="w-5 h-5" />
          </span>
          Informations ecclésiales
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <Label htmlFor="churchName" className="field-label">
              Nom de l'église<span className="required-star">*</span>
            </Label>
            <Input
              id="churchName"
              {...register("churchName")}
              placeholder="Ex : Église Cénacle de la Foi"
              className={INPUT_CLASS(!!errors.churchName)}
            />
            {errors.churchName && <p className={ERROR_CLASS}>{errors.churchName.message}</p>}
          </div>

          <div>
            <Label htmlFor="pastorName" className="field-label">
              Nom du pasteur / responsable
            </Label>
            <Input
              id="pastorName"
              {...register("pastorName")}
              placeholder="Ex : Pasteur Jean-Baptiste"
            />
          </div>

          <div>
            <Label htmlFor="yearsInChurch" className="field-label">
              Années à l'église
            </Label>
            <Input
              id="yearsInChurch"
              type="number"
              min={0}
              {...register("yearsInChurch")}
              placeholder="Ex : 5"
            />
            {errors.yearsInChurch && <p className={ERROR_CLASS}>{errors.yearsInChurch.message}</p>}
          </div>

          <div>
            <Label htmlFor="currentMinistry" className="field-label">
              Ministère / Département actuel
            </Label>
            <Input
              id="currentMinistry"
              {...register("currentMinistry")}
              placeholder="Ex : Louange, Intercession, Jeunesse..."
            />
          </div>
        </div>
      </div>

      {/* ── Motivation ── */}
      <div className="form-section">
        <h2 className="section-title">
          <span className="section-title-icon bg-royal-600">
            <HeartHandshake className="w-5 h-5" />
          </span>
          Motivation & engagement
        </h2>

        <div className="grid grid-cols-1 gap-5">
          <div>
            <Label htmlFor="desiredPosition" className="field-label">
              Poste souhaité<span className="required-star">*</span>
            </Label>
            <Input
              id="desiredPosition"
              {...register("desiredPosition")}
              placeholder="Ex : Responsable de la louange, Bénévole à l'accueil..."
              className={INPUT_CLASS(!!errors.desiredPosition)}
            />
            {errors.desiredPosition && <p className={ERROR_CLASS}>{errors.desiredPosition.message}</p>}
          </div>

          <div>
            <Label htmlFor="motivation" className="field-label">
              Pourquoi souhaitez-vous vous engager ?<span className="required-star">*</span>
            </Label>
            <Textarea
              id="motivation"
              {...register("motivation")}
              error={!!errors.motivation}
              placeholder="Décrivez votre motivation à servir dans le cadre de l'événement EBENEZER..."
              rows={6}
            />
            {errors.motivation && <p className={ERROR_CLASS}>{errors.motivation.message}</p>}
          </div>

          <div>
            <Label htmlFor="availability" className="field-label">
              Disponibilité
            </Label>
            <Input
              id="availability"
              {...register("availability")}
              placeholder="Ex : Immédiatement, weekend, tout le temps..."
            />
          </div>

          <div>
            <Label htmlFor="additionalInfo" className="field-label">
              Informations complémentaires
            </Label>
            <Textarea
              id="additionalInfo"
              {...register("additionalInfo")}
              error={!!errors.additionalInfo}
              placeholder="Toute autre information utile (références, situation particulière...)"
              rows={4}
            />
            {errors.additionalInfo && <p className={ERROR_CLASS}>{errors.additionalInfo.message}</p>}
          </div>

          <Button type="submit" variant="royal" size="lg" className="w-full gap-2" loading={isSubmitting}>
            <Send className="w-4 h-4" />
            Envoyer ma candidature
          </Button>
        </div>
      </div>
    </motion.form>
  );
}
