"use client";

import { UseFormReturn } from "react-hook-form";
import { BookingFormData } from "./BookingWizard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ChevronLeft } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

interface Props {
  form: UseFormReturn<BookingFormData>;
  onNext: () => void;
  onBack: () => void;
}

export function StepPatientDetails({ form, onNext, onBack }: Props) {
  const { tr } = useLang();
  const sp = tr.stepPatient;
  const { register, formState: { errors }, trigger } = form;

  const handleNext = () => {
    trigger(["firstName", "lastName", "email", "phone", "dateOfBirth"]).then((valid) => {
      if (valid) onNext();
    });
  };

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-1">{sp.title}</h2>
        <p className="text-sm text-slate-500">{sp.subtitle}</p>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="firstName" className="text-sm font-medium text-slate-700">
              {sp.firstName} <span className="text-red-500">*</span>
            </Label>
            <Input
              id="firstName"
              placeholder={sp.firstName}
              {...register("firstName")}
              className={errors.firstName ? "border-red-400 focus-visible:ring-red-400" : ""}
            />
            {errors.firstName && <p className="text-xs text-red-500">{sp.required}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="lastName" className="text-sm font-medium text-slate-700">
              {sp.lastName} <span className="text-red-500">*</span>
            </Label>
            <Input
              id="lastName"
              placeholder={sp.lastName}
              {...register("lastName")}
              className={errors.lastName ? "border-red-400 focus-visible:ring-red-400" : ""}
            />
            {errors.lastName && <p className="text-xs text-red-500">{sp.required}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-sm font-medium text-slate-700">
            {sp.email} <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            {...register("email")}
            className={errors.email ? "border-red-400 focus-visible:ring-red-400" : ""}
          />
          {errors.email && <p className="text-xs text-red-500">{sp.required}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="phone" className="text-sm font-medium text-slate-700">
              {sp.phone} <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+998 90 000 00 00"
              {...register("phone")}
              className={errors.phone ? "border-red-400 focus-visible:ring-red-400" : ""}
            />
            {errors.phone && <p className="text-xs text-red-500">{sp.required}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dateOfBirth" className="text-sm font-medium text-slate-700">
              {sp.dob} <span className="text-red-500">*</span>
            </Label>
            <Input
              id="dateOfBirth"
              type="date"
              {...register("dateOfBirth")}
              className={errors.dateOfBirth ? "border-red-400 focus-visible:ring-red-400" : ""}
            />
            {errors.dateOfBirth && <p className="text-xs text-red-500">{sp.required}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="notes" className="text-sm font-medium text-slate-700">
            {sp.notes}{" "}
            <span className="text-slate-400 font-normal">{sp.notesOptional}</span>
          </Label>
          <Textarea
            id="notes"
            placeholder={sp.notesPlaceholder}
            rows={4}
            {...register("notes")}
            className="resize-none"
          />
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <Button type="button" variant="outline" onClick={onBack} className="rounded-full px-6">
          <ChevronLeft className="w-4 h-4 mr-1" /> {sp.back}
        </Button>
        <Button type="button" onClick={handleNext} className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-8">
          {sp.next}
        </Button>
      </div>
    </div>
  );
}
