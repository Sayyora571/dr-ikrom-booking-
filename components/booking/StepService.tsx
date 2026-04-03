"use client";

import { UseFormReturn } from "react-hook-form";
import { BookingFormData } from "./BookingWizard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Stethoscope, RefreshCw, Scissors, MessageSquare } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const icons = [Stethoscope, RefreshCw, Scissors, MessageSquare];
const serviceIds = ["initial-consultation", "follow-up", "surgery-prep", "second-opinion"];

interface Props {
  form: UseFormReturn<BookingFormData>;
  onNext: () => void;
}

export function StepService({ form, onNext }: Props) {
  const { tr } = useLang();
  const ss = tr.stepService;
  const selected = form.watch("service");
  const error = form.formState.errors.service;

  const handleNext = () => {
    if (!selected) {
      form.setError("service", { message: ss.error });
      return;
    }
    onNext();
  };

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-1">{ss.title}</h2>
        <p className="text-sm text-slate-500">{ss.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {ss.services.map((service, i) => {
          const Icon = icons[i];
          const id = serviceIds[i];
          const isSelected = selected === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => form.setValue("service", id, { shouldValidate: true })}
              className={cn(
                "text-left p-4 rounded-xl border-2 transition-all duration-200 hover:border-sky-300",
                isSelected
                  ? "border-sky-500 bg-sky-50 shadow-sm"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", isSelected ? "bg-sky-100" : "bg-slate-100")}>
                  <Icon className={cn("w-5 h-5", isSelected ? "text-sky-600" : "text-slate-500")} />
                </div>
                <div className="min-w-0">
                  <p className={cn("font-semibold text-sm", isSelected ? "text-sky-700" : "text-slate-800")}>
                    {service.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{service.description}</p>
                  <p className={cn("text-xs mt-2 font-medium", isSelected ? "text-sky-500" : "text-slate-400")}>
                    ⏱ {service.duration}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error.message}</p>}

      <div className="flex justify-end">
        <Button type="button" onClick={handleNext} className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-8">
          {ss.next}
        </Button>
      </div>
    </div>
  );
}
