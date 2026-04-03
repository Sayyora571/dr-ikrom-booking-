"use client";

import { motion } from "framer-motion";
import { BookingFormData } from "./BookingWizard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle2, Calendar, Clock, Stethoscope } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

interface Props {
  formData: BookingFormData;
}

export function StepSuccess({ formData }: Props) {
  const { tr, lang } = useLang();
  const ss = tr.stepSuccess;

  const formatDate = (iso: string) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(lang === "ru" ? "ru-RU" : "uz-Latn-UZ", {
      weekday: "long", month: "long", day: "numeric", year: "numeric",
    });
  };

  const serviceLabel = tr.serviceLabels[formData.service as keyof typeof tr.serviceLabels] ?? formData.service;

  const subtitle = ss.subtitle
    .replace("**{name}**", formData.firstName)
    .replace("**{email}**", formData.email);

  return (
    <div className="p-8 md:p-12 text-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <CheckCircle2 className="w-10 h-10 text-emerald-500" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <h2 className="text-2xl font-bold text-slate-900 mb-2">{ss.title}</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">{subtitle}</p>

        <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6 mb-8 text-left max-w-sm mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-600 mb-4">{ss.summaryTitle}</p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Stethoscope className="w-4 h-4 text-sky-500 shrink-0" />
              <span className="text-sm text-slate-700">{serviceLabel}</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-sky-500 shrink-0" />
              <span className="text-sm text-slate-700 capitalize">{formatDate(formData.date)}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-sky-500 shrink-0" />
              <span className="text-sm text-slate-700">{formData.timeSlot}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button variant="outline" className="rounded-full px-8">{ss.backHome}</Button>
          </Link>
          <Link href="/book">
            <Button className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-8">{ss.bookAnother}</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
