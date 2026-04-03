"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { useLang } from "@/contexts/LanguageContext";
import { usePatientAuth } from "@/contexts/PatientAuthContext";

export default function BookPage() {
  const { tr } = useLang();
  const bp = tr.bookPage;
  const { patient } = usePatientAuth();
  const router = useRouter();

  useEffect(() => {
    if (patient === null) {
      // null means context loaded and no session found
      // undefined would mean context not yet loaded
      router.replace("/login?from=/book");
    }
  }, [patient, router]);

  if (!patient) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-sky-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 mb-3 block">
            {bp.sectionTag}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">{bp.title}</h1>
          <p className="text-slate-500">{bp.subtitle}</p>
        </div>
        <BookingWizard />
      </div>
    </div>
  );
}
