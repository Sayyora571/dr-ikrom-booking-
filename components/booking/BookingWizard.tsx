"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { StepService } from "./StepService";
import { StepDateTime } from "./StepDateTime";
import { StepPatientDetails } from "./StepPatientDetails";
import { StepConfirmation } from "./StepConfirmation";
import { StepSuccess } from "./StepSuccess";
import { CheckCircle2 } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { useAvailability } from "@/contexts/AvailabilityContext";
import { usePatientAuth } from "@/contexts/PatientAuthContext";

export const bookingSchema = z.object({
  service: z.string().min(1),
  date: z.string().min(1),
  timeSlot: z.string().min(1),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  dateOfBirth: z.string().min(1),
  notes: z.string().optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

export function BookingWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const { tr } = useLang();
  const { addAppointment } = useAvailability();
  const { patient } = usePatientAuth();
  const steps = tr.wizard.steps;

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service: "", date: "", timeSlot: "",
      firstName: patient?.firstName ?? "",
      lastName: patient?.lastName ?? "",
      email: patient?.email ?? "",
      phone: patient?.phone ?? "",
      dateOfBirth: "", notes: "",
    },
    mode: "onChange",
  });

  const goNext = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
  const goBack = () => setCurrentStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async (data: BookingFormData) => {
    await new Promise((res) => setTimeout(res, 1200));
    addAppointment({
      service: data.service,
      date: data.date,
      timeSlot: data.timeSlot,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      dateOfBirth: data.dateOfBirth,
      notes: data.notes,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return <StepSuccess formData={form.getValues()} />;
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center justify-center mb-8">
        {steps.map((label, i) => (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  i < currentStep
                    ? "bg-sky-600 text-white"
                    : i === currentStep
                    ? "bg-sky-600 text-white ring-4 ring-sky-100"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {i < currentStep ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs mt-1.5 hidden sm:block font-medium transition-colors ${i <= currentStep ? "text-sky-600" : "text-slate-400"}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-12 sm:w-20 h-0.5 mx-1 transition-all duration-300 ${i < currentStep ? "bg-sky-600" : "bg-slate-200"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            {currentStep === 0 && <StepService form={form} onNext={goNext} />}
            {currentStep === 1 && <StepDateTime form={form} onNext={goNext} onBack={goBack} />}
            {currentStep === 2 && <StepPatientDetails form={form} onNext={goNext} onBack={goBack} />}
            {currentStep === 3 && (
              <StepConfirmation
                form={form}
                onBack={goBack}
                onSubmit={form.handleSubmit(handleSubmit)}
                isSubmitting={form.formState.isSubmitting}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
