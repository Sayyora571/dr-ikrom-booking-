"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { useLang } from "@/contexts/LanguageContext";
import { adminT } from "@/lib/translations";
import { useAvailability, DayAvailability } from "@/contexts/AvailabilityContext";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Save, Trash2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const ALL_SLOTS = {
  morning: ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30"],
  afternoon: ["13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00"],
};
const ALL_SERVICES = ["initial-consultation", "follow-up", "surgery-prep", "second-opinion"];
const MONTH_NAMES_UZ = ["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"];
const MONTH_NAMES_RU = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
const DAY_UZ = ["Ya","Du","Se","Ch","Pa","Ju","Sh"];
const DAY_RU = ["Вс","Пн","Вт","Ср","Чт","Пт","Сб"];

function buildCalendar(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const total = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(first).fill(null);
  for (let d = 1; d <= total; d++) cells.push(d);
  return cells;
}

export default function AvailabilityPage() {
  const { lang } = useLang();
  const tr = adminT[lang].availability;
  const { availability, setDayAvailability, clearDayAvailability } = useAvailability();

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [draftSlots, setDraftSlots] = useState<string[]>([]);
  const [draftServices, setDraftServices] = useState<string[]>([]);
  const [toast, setToast] = useState<"saved" | "cleared" | null>(null);

  const monthNames = lang === "ru" ? MONTH_NAMES_RU : MONTH_NAMES_UZ;
  const dayLabels = lang === "ru" ? DAY_RU : DAY_UZ;
  const cells = buildCalendar(viewYear, viewMonth);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const selectDate = (day: number) => {
    const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(iso);
    const existing = availability[iso];
    setDraftSlots(existing?.slots ?? []);
    setDraftServices(existing?.services ?? []);
  };

  const isPast = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    return d < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };

  const toggleSlot = (slot: string) => {
    setDraftSlots(prev => prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot]);
  };

  const toggleService = (svc: string) => {
    setDraftServices(prev => prev.includes(svc) ? prev.filter(s => s !== svc) : [...prev, svc]);
  };

  const toggleAllSlots = (group: string[]) => {
    const allOn = group.every(s => draftSlots.includes(s));
    if (allOn) setDraftSlots(prev => prev.filter(s => !group.includes(s)));
    else setDraftSlots(prev => Array.from(new Set([...prev, ...group])));
  };

  const showToast = (type: "saved" | "cleared") => {
    setToast(type);
    setTimeout(() => setToast(null), 2000);
  };

  const handleSave = () => {
    if (!selectedDate) return;
    setDayAvailability(selectedDate, { slots: draftSlots, services: draftServices });
    showToast("saved");
  };

  const handleClear = () => {
    if (!selectedDate) return;
    clearDayAvailability(selectedDate);
    setDraftSlots([]);
    setDraftServices([]);
    showToast("cleared");
  };

  const isConfigured = (day: number) => {
    const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return !!availability[iso];
  };

  const managedDates = Object.keys(availability).sort();

  return (
    <AdminShell>
      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-emerald-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg"
        >
          <CheckCircle2 className="w-4 h-4" />
          {toast === "saved" ? tr.saved : tr.cleared}
        </motion.div>
      )}

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">{tr.title}</h1>
        <p className="text-sm text-slate-400 mt-1">{tr.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* ── Calendar ── */}
        <div className="xl:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-semibold text-white">{monthNames[viewMonth]} {viewYear}</span>
            <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 mb-2">
            {dayLabels.map(d => (
              <div key={d} className="text-center text-xs font-medium text-slate-600 py-1">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((day, i) => {
              if (!day) return <div key={`e-${i}`} />;
              const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const past = isPast(day);
              const configured = isConfigured(day);
              const isSelected = selectedDate === iso;
              return (
                <button
                  key={day}
                  disabled={past}
                  onClick={() => selectDate(day)}
                  className={cn(
                    "aspect-square rounded-lg text-xs font-medium relative transition-all",
                    past ? "text-slate-700 cursor-not-allowed" :
                    isSelected ? "bg-sky-600 text-white shadow-sm" :
                    configured ? "bg-sky-900/60 text-sky-300 border border-sky-700/50 hover:bg-sky-800/60" :
                    "text-slate-400 hover:bg-slate-800 hover:text-white"
                  )}
                >
                  {day}
                  {configured && !isSelected && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-sky-400" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-sky-900/60 border border-sky-700/50" /> {lang === "ru" ? "Настроен" : "Belgilangan"}</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-sky-600" /> {lang === "ru" ? "Выбран" : "Tanlangan"}</span>
          </div>
        </div>

        {/* ── Editor ── */}
        <div className="xl:col-span-2 space-y-5">
          {selectedDate ? (
            <>
              {/* Services */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-white mb-4">{tr.servicesTitle}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ALL_SERVICES.map(svc => {
                    const on = draftServices.length === 0 || draftServices.includes(svc);
                    const explicitly = draftServices.includes(svc);
                    const isAll = draftServices.length === 0;
                    return (
                      <button
                        key={svc}
                        onClick={() => {
                          if (isAll) {
                            // turn off all others, keep only this
                            setDraftServices(ALL_SERVICES.filter(s => s !== svc));
                          } else {
                            toggleService(svc);
                          }
                        }}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all",
                          (isAll || explicitly)
                            ? "border-sky-500/50 bg-sky-500/10 text-sky-300"
                            : "border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600"
                        )}
                      >
                        <div className={cn("w-2 h-2 rounded-full shrink-0", (isAll || explicitly) ? "bg-sky-400" : "bg-slate-600")} />
                        {tr.services[svc as keyof typeof tr.services]}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setDraftServices([])}
                  className="mt-3 text-xs text-slate-500 hover:text-sky-400 transition-colors"
                >
                  {tr.allServices} →
                </button>
              </div>

              {/* Time slots */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-white mb-4">{tr.slotsTitle}</h3>

                {(["morning", "afternoon"] as const).map(period => (
                  <div key={period} className="mb-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        {period === "morning" ? tr.morning : tr.afternoon}
                      </span>
                      <button
                        onClick={() => toggleAllSlots(ALL_SLOTS[period])}
                        className="text-xs text-sky-500 hover:text-sky-400 transition-colors"
                      >
                        {ALL_SLOTS[period].every(s => draftSlots.includes(s))
                          ? (lang === "ru" ? "Снять все" : "Barchasini olib tashlash")
                          : (lang === "ru" ? "Выбрать все" : "Barchasini belgilash")}
                      </button>
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {ALL_SLOTS[period].map(slot => {
                        const on = draftSlots.includes(slot);
                        return (
                          <button
                            key={slot}
                            onClick={() => toggleSlot(slot)}
                            className={cn(
                              "py-2 rounded-lg text-xs font-medium border transition-all",
                              on
                                ? "bg-sky-600 text-white border-sky-600 shadow-sm shadow-sky-600/20"
                                : "bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-white"
                            )}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  onClick={handleSave}
                  disabled={draftSlots.length === 0}
                  className="bg-sky-600 hover:bg-sky-500 text-white rounded-xl flex-1 gap-2"
                >
                  <Save className="w-4 h-4" /> {tr.saveBtn}
                </Button>
                <Button
                  onClick={handleClear}
                  variant="outline"
                  className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl gap-2 bg-transparent"
                >
                  <Trash2 className="w-4 h-4" /> {tr.clearBtn}
                </Button>
              </div>
            </>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">
              <p className="text-slate-500 text-sm">{tr.noneSelected}</p>
              <p className="text-slate-600 text-xs mt-1">{tr.selectDate}</p>
            </div>
          )}

          {/* Managed dates list */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800">
              <h3 className="text-sm font-semibold text-white">{tr.managedDates}</h3>
            </div>
            {managedDates.length === 0 ? (
              <p className="px-5 py-8 text-center text-slate-500 text-sm">{tr.noManagedDates}</p>
            ) : (
              <div className="divide-y divide-slate-800 max-h-64 overflow-y-auto">
                {managedDates.map(iso => {
                  const day = availability[iso];
                  return (
                    <div key={iso} className="flex items-center gap-4 px-5 py-3 hover:bg-slate-800/40 transition-colors">
                      <button
                        onClick={() => {
                          const [y, m, d] = iso.split("-").map(Number);
                          setViewYear(y); setViewMonth(m - 1);
                          setSelectedDate(iso);
                          setDraftSlots(day.slots);
                          setDraftServices(day.services);
                        }}
                        className="flex-1 text-left"
                      >
                        <p className="text-sm text-white font-medium">{iso}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {day.slots.length} {lang === "ru" ? "слотов" : "uyalar"} ·{" "}
                          {day.services.length === 0 ? tr.allServices : `${day.services.length} xizmat`}
                        </p>
                      </button>
                      <button
                        onClick={() => {
                          clearDayAvailability(iso);
                          if (selectedDate === iso) { setSelectedDate(null); setDraftSlots([]); setDraftServices([]); }
                        }}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
