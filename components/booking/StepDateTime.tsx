"use client";

import { UseFormReturn } from "react-hook-form";
import { BookingFormData } from "./BookingWizard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { useAvailability } from "@/contexts/AvailabilityContext";

function generateCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days: (number | null)[] = Array(firstDay).fill(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);
  return days;
}

const dayLabelsUz = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"];
const dayLabelsRu = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

interface Props {
  form: UseFormReturn<BookingFormData>;
  onNext: () => void;
  onBack: () => void;
}

export function StepDateTime({ form, onNext, onBack }: Props) {
  const { tr, lang } = useLang();
  const sd = tr.stepDateTime;
  const { availability } = useAvailability();

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const selectedDate = form.watch("date");
  const selectedSlot = form.watch("timeSlot");
  const selectedService = form.watch("service");
  const dateError = form.formState.errors.date;
  const slotError = form.formState.errors.timeSlot;

  const days = generateCalendarDays(viewYear, viewMonth);
  const dlabels = lang === "ru" ? dayLabelsRu : dayLabelsUz;

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const getIso = (day: number) =>
    `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const isAvailableDay = (day: number) => {
    const iso = getIso(day);
    const dayData = availability[iso];
    if (!dayData) return false;
    if (dayData.services.length > 0 && !dayData.services.includes(selectedService)) return false;
    return dayData.slots.length > 0;
  };

  const selectDay = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    if (d < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return;
    if (!isAvailableDay(day)) return;
    const iso = getIso(day);
    form.setValue("date", iso, { shouldValidate: true });
    form.setValue("timeSlot", "");
  };

  const handleNext = () => {
    if (!selectedDate) { form.setError("date", { message: sd.dateError }); return; }
    if (!selectedSlot) { form.setError("timeSlot", { message: sd.slotError }); return; }
    onNext();
  };

  const isPast = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    return d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };

  const isToday = (day: number) =>
    viewYear === today.getFullYear() && viewMonth === today.getMonth() && day === today.getDate();

  const formatSelected = (iso: string) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(lang === "ru" ? "ru-RU" : "uz-Latn-UZ", {
      weekday: "long", month: "long", day: "numeric", year: "numeric",
    });
  };

  // Get available slots for selected date filtered by service
  const availableSlots = selectedDate
    ? (availability[selectedDate]?.slots ?? [])
    : [];

  const morningSlots = availableSlots.filter(s => {
    const h = parseInt(s.split(":")[0]);
    return h < 12;
  });
  const afternoonSlots = availableSlots.filter(s => {
    const h = parseInt(s.split(":")[0]);
    return h >= 12;
  });

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 mb-1">{sd.title}</h2>
        <p className="text-sm text-slate-500">{sd.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Calendar */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <button type="button" onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-slate-200 transition-colors">
              <ChevronLeft className="w-4 h-4 text-slate-600" />
            </button>
            <span className="text-sm font-semibold text-slate-800">
              {sd.monthNames[viewMonth]} {viewYear}
            </span>
            <button type="button" onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-slate-200 transition-colors">
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </button>
          </div>

          <div className="grid grid-cols-7 mb-2">
            {dlabels.map((d) => (
              <div key={d} className="text-center text-xs font-medium text-slate-400 py-1">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day, i) => {
              if (!day) return <div key={`e-${i}`} />;
              const iso = getIso(day);
              const isSelected = selectedDate === iso;
              const past = isPast(day);
              const tod = isToday(day);
              const avail = !past && isAvailableDay(day);
              return (
                <button
                  key={day}
                  type="button"
                  disabled={past || !avail}
                  onClick={() => selectDay(day)}
                  className={cn(
                    "aspect-square rounded-lg text-xs font-medium transition-all",
                    past || !avail
                      ? "text-slate-300 cursor-not-allowed"
                      : isSelected
                      ? "bg-sky-600 text-white shadow-sm"
                      : tod
                      ? "bg-sky-100 text-sky-700 font-bold ring-2 ring-sky-300"
                      : "text-slate-700 hover:bg-sky-50 hover:text-sky-700 border border-sky-200 bg-sky-50/50"
                  )}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {selectedDate && (
            <p className="mt-3 text-xs text-sky-600 font-medium text-center capitalize">
              {formatSelected(selectedDate)}
            </p>
          )}
          {dateError && <p className="text-xs text-red-500 mt-2 text-center">{dateError.message}</p>}

          <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm border border-sky-200 bg-sky-50/50" />
              {lang === "ru" ? "Доступен" : "Mavjud"}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm text-slate-300 bg-slate-100 border border-slate-200" />
              {lang === "ru" ? "Недоступен" : "Band"}
            </span>
          </div>
        </div>

        {/* Time slots */}
        <div>
          {!selectedDate ? (
            <div className="h-full flex items-center justify-center">
              <p className="text-sm text-slate-400 italic">{sd.dateFirst}</p>
            </div>
          ) : availableSlots.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <p className="text-sm text-slate-400 italic">
                {lang === "ru" ? "Нет доступных слотов на этот день" : "Bu kun uchun mavjud vaqt yo'q"}
              </p>
            </div>
          ) : (
            <>
              {morningSlots.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{sd.morning}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {morningSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => form.setValue("timeSlot", slot, { shouldValidate: true })}
                        className={cn(
                          "py-2 rounded-lg text-xs font-medium border transition-all",
                          selectedSlot === slot
                            ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200 hover:border-sky-400 hover:text-sky-600"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {afternoonSlots.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{sd.afternoon}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {afternoonSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => form.setValue("timeSlot", slot, { shouldValidate: true })}
                        className={cn(
                          "py-2 rounded-lg text-xs font-medium border transition-all",
                          selectedSlot === slot
                            ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200 hover:border-sky-400 hover:text-sky-600"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
          {slotError && <p className="text-xs text-red-500 mt-2">{slotError.message}</p>}
        </div>
      </div>

      <div className="flex justify-between">
        <Button type="button" variant="outline" onClick={onBack} className="rounded-full px-6">
          <ChevronLeft className="w-4 h-4 mr-1" /> {sd.back}
        </Button>
        <Button type="button" onClick={handleNext} className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-8">
          {sd.next}
        </Button>
      </div>
    </div>
  );
}
