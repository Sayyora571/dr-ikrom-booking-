"use client";

import { UseFormReturn } from "react-hook-form";
import { BookingFormData } from "./BookingWizard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, Loader2, Calendar, Clock, User, Mail, Phone, Stethoscope } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

interface Props {
  form: UseFormReturn<BookingFormData>;
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

function Row({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center shrink-0 mt-0.5">
        <Icon className="w-4 h-4 text-sky-600" />
      </div>
      <div>
        <p className="text-xs text-slate-400 font-medium">{label}</p>
        <p className="text-sm text-slate-800 font-semibold">{value}</p>
      </div>
    </div>
  );
}

export function StepConfirmation({ form, onBack, onSubmit, isSubmitting }: Props) {
  const { tr, lang } = useLang();
  const sc = tr.stepConfirm;
  const data = form.getValues();

  const formatDate = (iso: string) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(lang === "ru" ? "ru-RU" : "uz-Latn-UZ", {
      weekday: "long", month: "long", day: "numeric", year: "numeric",
    });
  };

  const serviceLabel = tr.serviceLabels[data.service as keyof typeof tr.serviceLabels] ?? data.service;

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-1">{sc.title}</h2>
        <p className="text-sm text-slate-500">{sc.subtitle}</p>
      </div>

      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 mb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{sc.apptSection}</p>
        <Separator className="mb-1" />
        <Row icon={Stethoscope} label={sc.serviceLabel} value={serviceLabel} />
        <Separator />
        <Row icon={Calendar} label={sc.dateLabel} value={formatDate(data.date)} />
        <Separator />
        <Row icon={Clock} label={sc.timeLabel} value={data.timeSlot} />
      </div>

      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{sc.patientSection}</p>
        <Separator className="mb-1" />
        <Row icon={User} label={sc.nameLabel} value={`${data.firstName} ${data.lastName}`} />
        <Separator />
        <Row icon={Mail} label={sc.emailLabel} value={data.email} />
        <Separator />
        <Row icon={Phone} label={sc.phoneLabel} value={data.phone} />
        {data.notes && (
          <>
            <Separator />
            <div className="py-3">
              <p className="text-xs text-slate-400 font-medium mb-1">{sc.notesLabel}</p>
              <p className="text-sm text-slate-700 leading-relaxed">{data.notes}</p>
            </div>
          </>
        )}
      </div>

      <p className="text-xs text-slate-400 text-center mb-6">{sc.disclaimer}</p>

      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting} className="rounded-full px-6">
          <ChevronLeft className="w-4 h-4 mr-1" /> {sc.back}
        </Button>
        <Button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-8"
        >
          {isSubmitting ? (
            <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{sc.submitting}</>
          ) : (
            sc.submit
          )}
        </Button>
      </div>
    </div>
  );
}
